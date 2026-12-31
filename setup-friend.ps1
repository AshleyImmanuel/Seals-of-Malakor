[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"
$packRoot = $PSScriptRoot
$mcRoot = Join-Path $env:APPDATA ".minecraft"
$tlProps = Join-Path $env:APPDATA ".tlauncher\tlauncher-2.0.properties"
$dstDir = Join-Path $mcRoot "versions\Seals of Malakor"
$modsDir = Join-Path $dstDir "mods"
$neoVer = "21.1.269"
$fmlVer = "4.0.46"
$hdr = @{ "User-Agent" = "SealsOfMalakor-FriendSetup/1.0" }

Write-Host "=== Seals of Malakor One-Click Friend Setup ===" -ForegroundColor Yellow

# 1. Detect PC RAM and pick safe TLauncher allocation automatically
$totalRamGb = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)
$allocMb = if ($totalRamGb -ge 15) { 8192 } elseif ($totalRamGb -ge 10) { 6144 } else { 5632 }
Write-Host "[RAM] Detected ${totalRamGb} GB PC RAM -> allocating ${allocMb} MB to Minecraft" -ForegroundColor Cyan

# 2. Ensure vanilla 1.21.1 + NeoForge 21.1.269 exist
$nfDir = Join-Path $mcRoot "versions\neoforge-$neoVer"
if (-not (Test-Path -LiteralPath (Join-Path $nfDir "neoforge-$neoVer.json"))) {
    Write-Host "[GET] Installing official NeoForge $neoVer..." -ForegroundColor White
    $instUrl = "https://maven.neoforged.net/releases/net/neoforged/neoforge/$neoVer/neoforge-$neoVer-installer.jar"
    $instPath = Join-Path $env:TEMP "neoforge-$neoVer-installer.jar"
    Invoke-WebRequest -Uri $instUrl -OutFile $instPath -UseBasicParsing
    $java = Get-ChildItem (Join-Path $mcRoot "runtime") -Recurse -Filter "java.exe" -ErrorAction SilentlyContinue |
        Where-Object { $_.FullName -match "delta|21" } | Select-Object -First 1 -ExpandProperty FullName
    if (-not $java) { $java = "java" }
    & $java -jar $instPath --installClient $mcRoot
    if ($LASTEXITCODE -ne 0) { throw "NeoForge installer failed (exit $LASTEXITCODE)" }
    Remove-Item -LiteralPath $instPath -Force -ErrorAction SilentlyContinue
}

# 3. Create isolated TLauncher Seals of Malakor profile
New-Item -ItemType Directory -Force -Path $dstDir, $modsDir, (Join-Path $dstDir "config"), (Join-Path $dstDir "saves"), (Join-Path $dstDir "resourcepacks"), (Join-Path $dstDir "shaderpacks") | Out-Null

$tlAdd = @{
    activateSkinCapeForUserVersion = $true
    skipHashsumValidation          = $false
    tlauncherVersion               = 0
    source                         = "local_version_repo"
    jar                            = "1.21.1"
    skinVersion                    = $true
} | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText((Join-Path $dstDir "TLauncherAdditional.json"), $tlAdd, (New-Object System.Text.UTF8Encoding($false)))

# Build standalone Seals of Malakor.json from 1.21.1.json + neoforge-21.1.269.json if missing
$cbJsonPath = Join-Path $dstDir "Seals of Malakor.json"
$vanillaJar = Join-Path $mcRoot "versions\1.21.1\1.21.1.jar"
$cbJar = Join-Path $dstDir "Seals of Malakor.jar"
if ((Test-Path -LiteralPath $vanillaJar) -and -not (Test-Path -LiteralPath $cbJar)) {
    Copy-Item -LiteralPath $vanillaJar -Destination $cbJar -Force
}

if (-not (Test-Path -LiteralPath $cbJsonPath)) {
    $vPath = Join-Path $mcRoot "versions\1.21.1\1.21.1.json"
    $nfPath = Join-Path $nfDir "neoforge-$neoVer.json"
    if (-not (Test-Path -LiteralPath $vPath)) {
        Write-Warning "Vanilla 1.21.1 not launched yet. Open TLauncher and launch NeoForge 1.21.1 once, then re-run this script."
        exit 1
    }
    $vObj = Get-Content -LiteralPath $vPath -Raw | ConvertFrom-Json
    $nfObj = Get-Content -LiteralPath $nfPath -Raw | ConvertFrom-Json
    $dstForward = ($dstDir -replace '\\', '/')
    $vObj.id = "Seals of Malakor"
    $vObj.type = "release"
    $vObj.mainClass = $nfObj.mainClass
    $vObj.arguments.game = @($vObj.arguments.game + $nfObj.arguments.game)
    $vObj.arguments.jvm = @($vObj.arguments.jvm + $nfObj.arguments.jvm)
    # Inject isolated --gameDir pointing to versions/Seals of Malakor
    $gArgs = New-Object System.Collections.Generic.List[object]
    $skipNext = $false
    foreach ($item in @($vObj.arguments.game + $nfObj.arguments.game)) {
        if ($skipNext) { $skipNext = $false; continue }
        if ($item -eq "--gameDir") {
            $gArgs.Add("--gameDir")
            $gArgs.Add($dstForward)
            $skipNext = $true
        } else {
            $gArgs.Add($item)
        }
    }
    if (-not ($gArgs -contains "--gameDir")) {
        $gArgs.Add("--gameDir")
        $gArgs.Add($dstForward)
    }
    $vObj.arguments.game = @($gArgs)
    $libMap = New-Object System.Collections.Specialized.OrderedDictionary
    foreach ($lib in @($vObj.libraries + $nfObj.libraries)) {
        $parts = $lib.name -split ":"
        $k = if ($parts.Count -ge 4) { "$($parts[0]):$($parts[1]):$($parts[3])" } else { "$($parts[0]):$($parts[1])" }
        $libMap[$k] = $lib
    }
    $vObj.libraries = @($libMap.Values)
    [System.IO.File]::WriteAllText($cbJsonPath, ($vObj | ConvertTo-Json -Depth 100), (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "[OK] Created Seals of Malakor.json (NeoForge $neoVer, isolated gameDir)" -ForegroundColor Green
}

# 4. Install all Modrinth mods + safe overrides (options.txt, config/, kubejs/, FTB Quests, Patchouli)
& (Join-Path $packRoot "install-pack.ps1") -TargetDir $dstDir -IncludeShaders -SkipVerify

# 5. Download all 11 CurseForge / FTB JARs directly from official CDNs
function Get-CFFile {
    param([string]$FileId, [string]$FileName)
    $split = $FileId.Length - 3
    $p1 = $FileId.Substring(0, $split)
    $p2 = $FileId.Substring($split).TrimStart('0')
    if (-not $p2) { $p2 = '0' }
    $dest = Join-Path $modsDir $FileName
    if ((Test-Path -LiteralPath $dest) -and ((Get-Item -LiteralPath $dest).Length -gt 1024)) {
        Write-Host "[OK]  $FileName (exists)" -ForegroundColor Green
        return
    }
    $url = "https://edge.forgecdn.net/files/$p1/$p2/$([uri]::EscapeDataString($FileName))"
    Write-Host "[GET] $FileName" -ForegroundColor White
    Invoke-WebRequest -Uri $url -Headers $hdr -OutFile $dest -UseBasicParsing
}

@(
    @('10372934', 'mineupdate-1.0.0.jar'),
    @('7797302',  'twilightforest-1.21.1-4.8.3345-universal.jar'),
    @('10680262', 'IceAndFireCE-1.21.1-neoforge-2.2.4.jar'),
    @('10400162', 'uranus-3.0-1.21.1-neoforge.jar'),
    @('7738312',  'jupiter-2.3.7-1.21.1-neoforge.jar'),
    @('7424722',  'AoA3-1.21.1-3.7.16.1.jar'),
    @('10553995', 'divinerpg-1.10.10.1.jar'),
    @('10671851', 'alltheleaks-2.0.0-1.21.1-neoforge.jar')
) | ForEach-Object { Get-CFFile -FileId $_[0] -FileName $_[1] }

@(
    @('ftb-quests-neoforge',  '2101.1.42'),
    @('ftb-library-neoforge', '2101.1.41'),
    @('ftb-teams-neoforge',   '2101.1.12')
) | ForEach-Object {
    $fn = "$($_[0])-$($_[1]).jar"
    $dest = Join-Path $modsDir $fn
    if ((Test-Path -LiteralPath $dest) -and ((Get-Item -LiteralPath $dest).Length -gt 1024)) {
        Write-Host "[OK]  $fn (exists)" -ForegroundColor Green
    } else {
        $url = "https://maven.ftb.dev/releases/dev/ftb/mods/$($_[0])/$($_[1])/$fn"
        Write-Host "[GET] $fn" -ForegroundColor White
        Invoke-WebRequest -Uri $url -Headers $hdr -OutFile $dest -UseBasicParsing
    }
}

# 6. Build and install AoA3 keybind NPE Mixin fix & Field Guide mod JAR from source
$aoaFixBuild = Join-Path $packRoot "tools\seals_aoa_fix\build.ps1"
if (Test-Path -LiteralPath $aoaFixBuild) {
    & $aoaFixBuild -TargetDir $dstDir
}
$fieldGuideBuild = Join-Path $packRoot "tools\seals_field_guide\build.ps1"
if (Test-Path -LiteralPath $fieldGuideBuild) {
    & $fieldGuideBuild -TargetDir $dstDir
}

# 7. Auto-configure TLauncher RAM & pre-select Seals of Malakor (only if TLauncher is closed)
$tlRunning = Get-CimInstance Win32_Process -Filter "Name = 'java.exe' OR Name = 'javaw.exe' OR Name = 'TLauncher.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -match 'tlauncher' }
if ((Test-Path -LiteralPath $tlProps) -and -not $tlRunning) {
    Copy-Item -LiteralPath $tlProps -Destination "$tlProps.bak" -Force
    $lines = Get-Content -LiteralPath $tlProps | ForEach-Object {
        if ($_ -match '^minecraft\.memory\.ram3=') { "minecraft.memory.ram3=$allocMb" }
        elseif ($_ -match '^login\.version\.game=') { "login.version.game=Seals of Malakor" }
        else { $_ }
    }
    [System.IO.File]::WriteAllLines($tlProps, $lines, (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "[OK] TLauncher set to Seals of Malakor (${allocMb} MB RAM)" -ForegroundColor Green
} else {
    Write-Host "[NOTE] Close TLauncher and re-run to auto-set RAM (${allocMb} MB) & selection." -ForegroundColor Yellow
}

# 7. Strict verification
& (Join-Path $packRoot "verify-pack.ps1") -TargetDir $dstDir -Strict
if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "=== READY TO PLAY! Open TLauncher and click Enter the game on 'Release Seals of Malakor' ===" -ForegroundColor Green
}
