[CmdletBinding()]
param(
    [string]$TargetDir = (Join-Path $PSScriptRoot "dist\instance"),
    [switch]$IncludeShaders,
    [switch]$ForceConfig,
    [switch]$DryRun,
    [switch]$SkipVerify
)

$ErrorActionPreference = "Stop"

$manifestPath = Join-Path $PSScriptRoot "modpack-manifest.json"
if (-not (Test-Path $manifestPath)) {
    throw "Missing manifest: $manifestPath"
}

$manifest = Get-Content -Path $manifestPath -Raw | ConvertFrom-Json
$mcVersion = $manifest.minecraftVersion
$loader = $manifest.loader

$modsDir = Join-Path $TargetDir "mods"
$configDir = Join-Path $TargetDir "config"
$overridesDir = Join-Path $PSScriptRoot "overrides"
$headers = @{ "User-Agent" = "MythicRealmsAndChaos-PackInstaller/1.0" }

if (-not $DryRun) {
    New-Item -ItemType Directory -Force -Path $modsDir | Out-Null
    New-Item -ItemType Directory -Force -Path $configDir | Out-Null
}

$projectCache = @{}
$downloadedProjects = @{}
$failedSlugs = New-Object System.Collections.Generic.List[string]
$skippedOptional = New-Object System.Collections.Generic.List[string]

function Get-ModrinthProject {
    param([string]$IdOrSlug)
    if ($projectCache.ContainsKey($IdOrSlug)) {
        return $projectCache[$IdOrSlug]
    }
    $url = "https://api.modrinth.com/v2/project/$IdOrSlug"
    $project = Invoke-RestMethod -Uri $url -Headers $headers -Method Get
    $projectCache[$IdOrSlug] = $project
    $projectCache[$project.id] = $project
    $projectCache[$project.slug] = $project
    return $project
}

function Select-BestModrinthVersion {
    param([string]$IdOrSlug)
    $gvParam = [uri]::EscapeDataString('["' + $mcVersion + '"]')
    $ldParam = [uri]::EscapeDataString('["' + $loader + '"]')
    $url = "https://api.modrinth.com/v2/project/$IdOrSlug/version?game_versions=$gvParam&loaders=$ldParam"
    $versions = Invoke-RestMethod -Uri $url -Headers $headers -Method Get
    if (-not $versions -or $versions.Count -eq 0) {
        return $null
    }
    foreach ($tier in @("release", "beta", "alpha")) {
        $match = $versions | Where-Object { $_.version_type -eq $tier } | Select-Object -First 1
        if ($match) {
            return $match
        }
    }
    return ($versions | Select-Object -First 1)
}

function Install-ModrinthProjectRecursive {
    param(
        [string]$IdOrSlug,
        [bool]$IsOptional = $false,
        [string]$RequestedBy = "manifest"
    )

    if ($downloadedProjects.ContainsKey($IdOrSlug)) {
        return
    }

    try {
        $project = Get-ModrinthProject -IdOrSlug $IdOrSlug
    } catch {
        if ($IsOptional) {
            $skippedOptional.Add("$IdOrSlug (not found)") | Out-Null
            return
        }
        Write-Warning "Failed to fetch project metadata for '$IdOrSlug' (from $RequestedBy): $($_.Exception.Message)"
        $failedSlugs.Add($IdOrSlug) | Out-Null
        return
    }

    if ($downloadedProjects.ContainsKey($project.id)) {
        return
    }

    # Skip client-side optional Iris unless requested
    if ($project.slug -eq "iris" -and -not $IncludeShaders) {
        Write-Host "[SKIP] $($project.title) (optional shaders; pass -IncludeShaders to enable)" -ForegroundColor DarkGray
        $downloadedProjects[$project.id] = $true
        return
    }

    $version = Select-BestModrinthVersion -IdOrSlug $project.id
    if (-not $version) {
        if ($IsOptional) {
            $skippedOptional.Add("$($project.slug) (no $mcVersion $loader build)") | Out-Null
            return
        }
        Write-Warning "No $mcVersion $loader build found for '$($project.slug)' (from $RequestedBy)."
        $failedSlugs.Add($project.slug) | Out-Null
        return
    }

    $file = $version.files | Where-Object { $_.primary -eq $true } | Select-Object -First 1
    if (-not $file) {
        $file = $version.files | Select-Object -First 1
    }
    if (-not $file) {
        Write-Warning "No downloadable file found for '$($project.slug)' version '$($version.version_number)'."
        $failedSlugs.Add($project.slug) | Out-Null
        return
    }

    $downloadedProjects[$project.id] = $true
    $downloadedProjects[$project.slug] = $true

    $destPath = Join-Path $modsDir $file.filename
    $tag = if ($version.version_type -ne "release") { " [$($version.version_type)]" } else { "" }

    if ($DryRun) {
        Write-Host "[DRY] $($project.slug) -> $($file.filename)$tag (via $RequestedBy)" -ForegroundColor Cyan
    } else {
        $needsDownload = $true
        if (Test-Path -LiteralPath $destPath) {
            $existingHashObj = Get-FileHash -LiteralPath $destPath -Algorithm SHA512 -ErrorAction SilentlyContinue
            if ($existingHashObj -and $file.hashes.sha512 -and $existingHashObj.Hash.ToLowerInvariant() -eq $file.hashes.sha512.ToLowerInvariant()) {
                Write-Host "[OK]  $($file.filename) (already verified)" -ForegroundColor Green
                $needsDownload = $false
            }
        }
        if ($needsDownload) {
            Write-Host "[GET] $($file.filename)$tag" -ForegroundColor White
            Invoke-WebRequest -Uri $file.url -Headers $headers -OutFile $destPath -UseBasicParsing
            if ($file.hashes.sha512) {
                $actualHashObj = Get-FileHash -LiteralPath $destPath -Algorithm SHA512
                if ($actualHashObj.Hash.ToLowerInvariant() -ne $file.hashes.sha512.ToLowerInvariant()) {
                    Remove-Item -LiteralPath $destPath -Force -ErrorAction SilentlyContinue
                    Write-Warning "SHA-512 mismatch for $($file.filename)! Removed corrupted file."
                    $failedSlugs.Add($project.slug) | Out-Null
                    return
                }
            }
        }
    }

    if ($version.dependencies) {
        foreach ($dep in $version.dependencies) {
            if ($dep.dependency_type -eq "required" -and $dep.project_id) {
                Install-ModrinthProjectRecursive -IdOrSlug $dep.project_id -IsOptional $false -RequestedBy $project.slug
            }
        }
    }
}

Write-Host "=== $($manifest.name) Installer ($mcVersion $loader) ===" -ForegroundColor Yellow
Write-Host "Target directory: $TargetDir" -ForegroundColor Gray

foreach ($entry in $manifest.mods.modrinth) {
    $isOpt = $false
    if ($entry.PSObject.Properties.Name -contains "optional") {
        $isOpt = [bool]$entry.optional
    }
    Install-ModrinthProjectRecursive -IdOrSlug $entry.slug -IsOptional $isOpt -RequestedBy "manifest"
}

# Download optional low-end Iris shaderpacks into shaderpacks/ (kept OFF by default via iris.properties)
if ($IncludeShaders -and $manifest.mods.shaders -and $manifest.mods.shaders.modrinth) {
    $shaderDir = Join-Path $TargetDir "shaderpacks"
    if (-not $DryRun) {
        New-Item -ItemType Directory -Force -Path $shaderDir | Out-Null
    }
    Write-Host ""
    Write-Host "=== Downloading Low-End Shaders (OFF by default) ===" -ForegroundColor Yellow
    foreach ($sh in $manifest.mods.shaders.modrinth) {
        try {
            $gvParam = [uri]::EscapeDataString('["' + $mcVersion + '"]')
            $ldParam = [uri]::EscapeDataString('["iris"]')
            $sUrl = "https://api.modrinth.com/v2/project/$($sh.slug)/version?game_versions=$gvParam&loaders=$ldParam"
            $sVersions = Invoke-RestMethod -Uri $sUrl -Headers $headers -Method Get
            if (-not $sVersions -or $sVersions.Count -eq 0) {
                Write-Warning "No Iris $mcVersion shader found for '$($sh.slug)'."
                continue
            }
            $sv = $sVersions | Where-Object { $_.version_type -eq "release" } | Select-Object -First 1
            if (-not $sv) { $sv = $sVersions[0] }
            $sf = $sv.files | Where-Object { $_.primary -eq $true } | Select-Object -First 1
            if (-not $sf) { $sf = $sv.files[0] }
            $sDest = Join-Path $shaderDir $sf.filename
            if ($DryRun) {
                Write-Host "[DRY] shaderpacks/$($sf.filename) ($($sh.tier))" -ForegroundColor Cyan
                continue
            }
            $needsSh = $true
            if (Test-Path -LiteralPath $sDest) {
                $eh = Get-FileHash -LiteralPath $sDest -Algorithm SHA512 -ErrorAction SilentlyContinue
                if ($eh -and $sf.hashes.sha512 -and $eh.Hash.ToLowerInvariant() -eq $sf.hashes.sha512.ToLowerInvariant()) {
                    Write-Host "[OK]  shaderpacks/$($sf.filename) (already verified)" -ForegroundColor Green
                    $needsSh = $false
                }
            }
            if ($needsSh) {
                Write-Host "[GET] shaderpacks/$($sf.filename) ($($sh.tier))" -ForegroundColor White
                Invoke-WebRequest -Uri $sf.url -Headers $headers -OutFile $sDest -UseBasicParsing
            }
        } catch {
            Write-Warning "Failed to download shader '$($sh.slug)': $($_.Exception.Message)"
        }
    }
}

# Copy conflict-free starter overrides (config/, kubejs/, etc.)
if (Test-Path $overridesDir) {
    $overrideFiles = Get-ChildItem -Path $overridesDir -File -Recurse
    foreach ($cf in $overrideFiles) {
        $relative = $cf.FullName.Substring($overridesDir.Length).TrimStart('\', '/')
        $destCf = Join-Path $TargetDir $relative
        $destParent = Split-Path -Parent $destCf
        if ($DryRun) {
            Write-Host "[DRY] $relative" -ForegroundColor Cyan
            continue
        }
        if (-not (Test-Path $destParent)) {
            New-Item -ItemType Directory -Force -Path $destParent | Out-Null
        }
        if ((Test-Path $destCf) -and -not $ForceConfig) {
            $srcHash = (Get-FileHash -Path $cf.FullName -Algorithm SHA256).Hash
            $dstHash = (Get-FileHash -Path $destCf -Algorithm SHA256).Hash
            if ($srcHash -ne $dstHash) {
                $backupPath = "$destCf.bak-$(Get-Date -Format 'yyyyMMddHHmmss')"
                Copy-Item -Path $destCf -Destination $backupPath -Force
                Write-Host "[BAK] Backed up existing $relative -> $(Split-Path -Leaf $backupPath)" -ForegroundColor DarkYellow
            }
        }
        Copy-Item -Path $cf.FullName -Destination $destCf -Force
        Write-Host "[OVR] Installed $relative" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "=== CurseForge Manual Downloads Required (1.21.1 NeoForge) ===" -ForegroundColor Yellow
foreach ($cfMod in $manifest.mods.curseforgeManual) {
    Write-Host " - $($cfMod.name) [$($cfMod.requiredFileFilter)]" -ForegroundColor White
    Write-Host "   URL: $($cfMod.url)" -ForegroundColor Cyan
    Write-Host "   Why: $($cfMod.note)" -ForegroundColor Gray
}
Write-Host "Drop those JARs into: $modsDir" -ForegroundColor Yellow

if ($failedSlugs.Count -gt 0) {
    Write-Host ""
    Write-Warning "Failed or missing Modrinth slugs ($($failedSlugs.Count)):"
    $failedSlugs | Sort-Object -Unique | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }
}

if ($skippedOptional.Count -gt 0) {
    Write-Host ""
    Write-Host "Skipped optional mods:" -ForegroundColor DarkGray
    $skippedOptional | ForEach-Object { Write-Host " - $_" -ForegroundColor DarkGray }
}

if (-not $DryRun -and -not $SkipVerify) {
    $verifyScript = Join-Path $PSScriptRoot "verify-pack.ps1"
    if (Test-Path $verifyScript) {
        Write-Host ""
        & $verifyScript -TargetDir $TargetDir
    }
}
