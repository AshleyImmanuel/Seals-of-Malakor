[CmdletBinding()]
param(
    [string]$TargetDir = "$env:APPDATA\.minecraft\versions\Seals of Malakor"
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$mcRoot = Join-Path $env:APPDATA ".minecraft"
$modsDir = Join-Path $TargetDir "mods"
$aoaJar = Get-ChildItem -LiteralPath $modsDir -Filter "AoA3-*.jar" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $aoaJar) {
    Write-Warning "AoA3 JAR not found in $modsDir; skipping seals_aoa_fix build."
    exit 0
}

$javac = Get-ChildItem (Join-Path $mcRoot "runtime") -Recurse -Filter "javac.exe" -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -match "delta|21" } | Select-Object -First 1 -ExpandProperty FullName
$jarTool = if ($javac) { Join-Path (Split-Path -Parent $javac) "jar.exe" } else { $null }
if (-not $javac -or -not (Test-Path -LiteralPath $jarTool)) {
    Write-Warning "JDK 21 javac/jar not found in TLauncher runtime; skipping seals_aoa_fix build."
    exit 0
}

$libs = @(
    "$mcRoot\libraries\net\fabricmc\sponge-mixin\0.16.4+mixin.0.8.7\sponge-mixin-0.16.4+mixin.0.8.7.jar",
    "$mcRoot\libraries\net\neoforged\neoforge\21.1.269\neoforge-21.1.269-universal.jar",
    "$mcRoot\libraries\net\neoforged\neoforge\21.1.269\neoforge-21.1.269-client.jar",
    "$mcRoot\libraries\net\neoforged\fancymodloader\loader\4.0.46\loader-4.0.46.jar",
    "$mcRoot\libraries\net\neoforged\bus\8.0.5\bus-8.0.5.jar",
    "$mcRoot\libraries\net\minecraft\client\1.21.1-20240808.144430\client-1.21.1-20240808.144430-srg.jar",
    $aoaJar.FullName
) | Where-Object { Test-Path -LiteralPath $_ }

$cp = $libs -join ";"
$outClasses = Join-Path $env:TEMP "seals_aoa_fix_build"
if (Test-Path -LiteralPath $outClasses) { Remove-Item -Recurse -Force -LiteralPath $outClasses }
New-Item -ItemType Directory -Force -Path $outClasses | Out-Null

$srcs = Get-ChildItem -LiteralPath (Join-Path $root "src") -Filter "*.java" -Recurse | ForEach-Object { $_.FullName }
& $javac --release 21 -proc:none -cp $cp -d $outClasses $srcs
if ($LASTEXITCODE -ne 0) { throw "javac failed for seals_aoa_fix (exit $LASTEXITCODE)" }

Copy-Item -Path (Join-Path $root "resources\*") -Destination $outClasses -Recurse -Force
$outJar = Join-Path $modsDir "seals_aoa_fix-1.0.0.jar"
& $jarTool --create --file $outJar -C $outClasses .
if ($LASTEXITCODE -ne 0) { throw "jar packaging failed for seals_aoa_fix (exit $LASTEXITCODE)" }

Remove-Item -Recurse -Force -LiteralPath $outClasses
Write-Host "[OK] Built and installed $outJar ($((Get-Item -LiteralPath $outJar).Length) bytes)" -ForegroundColor Green
