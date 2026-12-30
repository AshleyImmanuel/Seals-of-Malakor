[CmdletBinding()]
param(
    [string]$TargetDir = (Join-Path $PSScriptRoot "dist\instance"),
    [switch]$Strict
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$manifestPath = Join-Path $PSScriptRoot "modpack-manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "Missing manifest: $manifestPath"
}
$manifest = Get-Content -Path $manifestPath -Raw | ConvertFrom-Json

$modsDir = Join-Path $TargetDir "mods"
if (-not (Test-Path $modsDir)) {
    throw "Mods directory not found: $modsDir"
}

$jars = Get-ChildItem -Path $modsDir -Filter "*.jar" -File
Write-Host "=== Verifying Modpack in $TargetDir ===" -ForegroundColor Yellow
Write-Host "Found $($jars.Count) JAR file(s)." -ForegroundColor Gray

$ignoredDeps = @("minecraft", "neoforge", "forge", "javafml", "lowcodefml", "fml")
$installedIds = @{}
$embeddedIds = @{}
$requiredDeps = New-Object System.Collections.Generic.List[object]
$corruptJars = New-Object System.Collections.Generic.List[string]
$duplicateIds = New-Object System.Collections.Generic.List[string]
$bannedFound = New-Object System.Collections.Generic.List[string]
$configIssues = New-Object System.Collections.Generic.List[string]

function Get-TomlEntryText {
    param([System.IO.Compression.ZipArchive]$Zip)
    foreach ($candidate in @("META-INF/neoforge.mods.toml", "META-INF/mods.toml")) {
        $entry = $Zip.Entries | Where-Object { $_.FullName -eq $candidate } | Select-Object -First 1
        if ($entry) {
            $stream = $entry.Open()
            try {
                $reader = New-Object System.IO.StreamReader($stream)
                return $reader.ReadToEnd()
            } finally {
                $stream.Dispose()
            }
        }
    }
    return $null
}

foreach ($jar in $jars) {
    if ($jar.Length -eq 0) {
        $corruptJars.Add("$($jar.Name) (0 bytes)") | Out-Null
        continue
    }

    $zip = $null
    try {
        $zip = [System.IO.Compression.ZipFile]::OpenRead($jar.FullName)
        # Also record embedded Jar-in-Jar mod IDs (e.g., apollib, xaerolib, kotlinforforge)
        $embeddedEntries = $zip.Entries | Where-Object { $_.FullName -like 'META-INF/jarjar/*.jar' -or $_.FullName -like 'META-INF/jars/*.jar' }
        foreach ($emb in $embeddedEntries) {
            try {
                $es = $emb.Open()
                $ms = New-Object System.IO.MemoryStream
                $es.CopyTo($ms)
                $es.Dispose()
                $ms.Position = 0
                $ez = New-Object System.IO.Compression.ZipArchive($ms, [System.IO.Compression.ZipArchiveMode]::Read)
                $et = Get-TomlEntryText -Zip $ez
                if ($et) {
                    foreach ($embBlock in [regex]::Matches($et, '(?ms)^\s*\[\[mods\]\]\s*(.*?)(?=^\s*\[|\z)')) {
                        $eidMatch = [regex]::Match($embBlock.Groups[1].Value, '(?m)^\s*modId\s*=\s*"([^"]+)"')
                        if ($eidMatch.Success) {
                            $embeddedIds[$eidMatch.Groups[1].Value.ToLowerInvariant()] = "$($jar.Name):$($emb.Name)"
                        }
                    }
                }
                # Fallback by jar filename prefix for kotlinforforge bundles
                if ($emb.Name -like '*kffmod*') { $embeddedIds['kotlinforforge'] = "$($jar.Name):$($emb.Name)" }
                $ez.Dispose()
                $ms.Dispose()
            } catch { }
        }
        $toml = Get-TomlEntryText -Zip $zip
        if (-not $toml) {
            continue
        }

        # Parse [[mods]] blocks for modId
        $modBlocks = [regex]::Matches($toml, '(?ms)^\s*\[\[mods\]\]\s*(.*?)(?=^\s*\[|\z)')
        foreach ($mb in $modBlocks) {
            $idMatch = [regex]::Match($mb.Groups[1].Value, '(?m)^\s*modId\s*=\s*"([^"]+)"')
            if ($idMatch.Success) {
                $modId = $idMatch.Groups[1].Value.ToLowerInvariant()
                if ($installedIds.ContainsKey($modId)) {
                    $duplicateIds.Add("$modId ($($installedIds[$modId]) AND $($jar.Name))") | Out-Null
                } else {
                    $installedIds[$modId] = $jar.Name
                }
            }
        }

        # Parse [[dependencies.*]] blocks for required dependencies
        $depBlocks = [regex]::Matches($toml, '(?ms)^\s*\[\[dependencies\.[^\]]+\]\]\s*(.*?)(?=^\s*\[|\z)')
        foreach ($db in $depBlocks) {
            $body = $db.Groups[1].Value
            $depIdMatch = [regex]::Match($body, '(?m)^\s*modId\s*=\s*"([^"]+)"')
            if (-not $depIdMatch.Success) { continue }
            $depId = $depIdMatch.Groups[1].Value.ToLowerInvariant()
            if ($ignoredDeps -contains $depId) { continue }

            $isReq = $false
            if ($body -match '(?m)^\s*type\s*=\s*"required"') { $isReq = $true }
            if ($body -match '(?m)^\s*mandatory\s*=\s*true') { $isReq = $true }
            if ($isReq) {
                $requiredDeps.Add([pscustomobject]@{
                    Source = $jar.Name
                    DepId  = $depId
                }) | Out-Null
            }
        }
    } catch {
        $corruptJars.Add("$($jar.Name) ($($_.Exception.Message))") | Out-Null
    } finally {
        if ($zip) { $zip.Dispose() }
    }
}

# Check banned clashes
foreach ($banned in $manifest.bannedModIds) {
    $bid = $banned.id.ToLowerInvariant()
    if ($installedIds.ContainsKey($bid)) {
        $bannedFound.Add("$bid ($($installedIds[$bid])): $($banned.reason)") | Out-Null
    }
}

# Check missing required dependencies
$missingDeps = New-Object System.Collections.Generic.List[string]
foreach ($req in $requiredDeps) {
    if (-not $installedIds.ContainsKey($req.DepId) -and -not $embeddedIds.ContainsKey($req.DepId)) {
        $missingDeps.Add("$($req.Source) requires '$($req.DepId)'") | Out-Null
    }
}

# Check manual CurseForge mods presence (warn only unless -Strict)
$missingManual = New-Object System.Collections.Generic.List[string]
foreach ($cfMod in $manifest.mods.curseforgeManual) {
    $mid = $cfMod.modId.ToLowerInvariant()
    if (-not $installedIds.ContainsKey($mid)) {
        $missingManual.Add("$($cfMod.name) ($($cfMod.url))") | Out-Null
    }
}

# Check tuned config overrides
foreach ($check in $manifest.configChecks) {
    $cfgPath = Join-Path $TargetDir $check.path
    if (-not (Test-Path $cfgPath)) {
        $configIssues.Add("Missing $($check.path): $($check.description)") | Out-Null
        continue
    }
    $content = Get-Content -Path $cfgPath -Raw
    if ($content -notmatch $check.pattern) {
        $configIssues.Add("Failed check in $($check.path): $($check.description)") | Out-Null
    }
}

$hasErrors = $false

if ($corruptJars.Count -gt 0) {
    $hasErrors = $true
    Write-Host "[FAIL] Corrupt JARs:" -ForegroundColor Red
    $corruptJars | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}
if ($duplicateIds.Count -gt 0) {
    $hasErrors = $true
    Write-Host "[FAIL] Duplicate mod IDs:" -ForegroundColor Red
    $duplicateIds | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}
if ($bannedFound.Count -gt 0) {
    $hasErrors = $true
    Write-Host "[FAIL] Banned conflicting mods detected:" -ForegroundColor Red
    $bannedFound | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}
if ($missingDeps.Count -gt 0) {
    $hasErrors = $true
    Write-Host "[FAIL] Missing required dependencies:" -ForegroundColor Red
    $missingDeps | Sort-Object -Unique | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}
if ($configIssues.Count -gt 0) {
    $hasErrors = $true
    Write-Host "[FAIL] Config safeguard checks failed:" -ForegroundColor Red
    $configIssues | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}
if ($missingManual.Count -gt 0) {
    if ($Strict) { $hasErrors = $true }
    $color = if ($Strict) { "Red" } else { "Yellow" }
    $label = if ($Strict) { "FAIL" } else { "WARN" }
    Write-Host "[$label] CurseForge manual mods not yet added:" -ForegroundColor $color
    $missingManual | ForEach-Object { Write-Host "  - $_" -ForegroundColor $color }
}

if (-not $hasErrors) {
    Write-Host "[PASS] Detected $($installedIds.Count) unique mod IDs with zero duplicates, clashes, or missing required dependencies." -ForegroundColor Green
    exit 0
} else {
    Write-Host "[FAIL] Fix the issues above before launching Minecraft." -ForegroundColor Red
    exit 1
}
