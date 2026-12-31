[CmdletBinding()]
param(
    [string]$TargetDir = "$env:APPDATA\.minecraft\versions\Seals of Malakor"
)

$ErrorActionPreference = "Stop"
$packRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$srcBook = Join-Path $packRoot "overrides\patchouli_books\field_guide"
$modsDir = Join-Path $TargetDir "mods"

if (-not (Test-Path -LiteralPath $srcBook)) {
    throw "Missing Field Guide source directory: $srcBook"
}
if (-not (Test-Path -LiteralPath $modsDir)) {
    New-Item -ItemType Directory -Force -Path $modsDir | Out-Null
}

$stage = Join-Path $env:TEMP "seals_field_guide_build"
if (Test-Path -LiteralPath $stage) { Remove-Item -Recurse -Force -LiteralPath $stage }
New-Item -ItemType Directory -Force -Path "$stage\META-INF" | Out-Null
New-Item -ItemType Directory -Force -Path "$stage\data\seals_field_guide\patchouli_books\field_guide" | Out-Null
New-Item -ItemType Directory -Force -Path "$stage\assets\seals_field_guide\patchouli_books\field_guide" | Out-Null

# NeoForge mod manifest (zero-code resource/data mod; works on ANY launcher regardless of CWD)
$modsToml = @'
modLoader="javafml"
loaderVersion="[1,)"
license="MIT"
showAsResourcePack=false

[[mods]]
modId="seals_field_guide"
version="1.0.0"
displayName="Seals of Malakor Field Guide"
description="Bundles the Seals of Malakor Patchouli Field Guide inside a launcher-independent mod JAR."

[[dependencies.seals_field_guide]]
modId="patchouli"
type="required"
versionRange="[1.21.1-85,)"
ordering="AFTER"
side="BOTH"
'@
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("$stage\META-INF\neoforge.mods.toml", $modsToml, $utf8NoBom)

# pack.mcmeta (1.21.1 pack format 34)
$packMcmeta = '{"pack":{"pack_format":34,"description":"Seals of Malakor Field Guide"}}'
[System.IO.File]::WriteAllText("$stage\pack.mcmeta", $packMcmeta, $utf8NoBom)

# book.json -> data/seals_field_guide/patchouli_books/field_guide/book.json with use_resource_pack=true
$bookObj = Get-Content -LiteralPath (Join-Path $srcBook "book.json") -Raw | ConvertFrom-Json
$bookObj | Add-Member -NotePropertyName "use_resource_pack" -NotePropertyValue $true -Force
$bookJson = $bookObj | ConvertTo-Json -Depth 10
[System.IO.File]::WriteAllText("$stage\data\seals_field_guide\patchouli_books\field_guide\book.json", $bookJson, $utf8NoBom)

# en_us/* -> assets/seals_field_guide/patchouli_books/field_guide/en_us/*
$srcEn = Join-Path $srcBook "en_us"
$dstEn = "$stage\assets\seals_field_guide\patchouli_books\field_guide\en_us"
Get-ChildItem -LiteralPath $srcEn -File -Recurse | ForEach-Object {
    $rel = $_.FullName.Substring($srcEn.Length).TrimStart('\', '/')
    $dst = Join-Path $dstEn $rel
    $dir = Split-Path -Parent $dst
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
    $txt = Get-Content -LiteralPath $_.FullName -Raw
    # Rewrite external patchouli:<category> references to seals_field_guide:<category>
    $txt = $txt -replace '"category"\s*:\s*"patchouli:', '"category": "seals_field_guide:'
    [System.IO.File]::WriteAllText($dst, $txt, $utf8NoBom)
}

# Create JAR with guaranteed POSIX forward-slash entry paths
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$outJar = Join-Path $modsDir "seals_field_guide-1.0.0.jar"
if (Test-Path -LiteralPath $outJar) { Remove-Item -LiteralPath $outJar -Force }

$zip = [System.IO.Compression.ZipFile]::Open($outJar, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    Get-ChildItem -LiteralPath $stage -File -Recurse | ForEach-Object {
        $entryPath = $_.FullName.Substring($stage.Length).TrimStart('\', '/').Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $entryPath, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally {
    $zip.Dispose()
}

Remove-Item -Recurse -Force -LiteralPath $stage
Write-Host "[OK] Built and installed $outJar ($((Get-Item -LiteralPath $outJar).Length) bytes)" -ForegroundColor Green
