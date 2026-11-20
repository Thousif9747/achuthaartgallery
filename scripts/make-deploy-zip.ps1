# Build a Netlify-ready zip of the out/ folder with FORWARD-SLASH entry names.
# (System.IO.Compression.ZipFile.CreateFromDirectory on Windows PowerShell 5.1
#  writes '\' separators, which Netlify's zip extractor does not unpack into
#  folders — so we create entries manually with proper '/' names.)

# 4. zip contents are read from out/ (freshly built), not the stale stage dir
param(
    [string]$Source = "$env:TEMP\opencode\aag-deploy",
    [string]$Destination = "$env:USERPROFILE\OneDrive\Desktop\achyutha-art-gallery-v2.zip"
)

# always stage straight from the freshly-built out/ folder
if (Test-Path $Source) { Remove-Item $Source -Recurse -Force }
robocopy out $Source /E /NFL /NDL /NJH /NJS /MT:8 | Out-Null
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $Destination) { Remove-Item $Destination -Force }

$files = Get-ChildItem $Source -Recurse -File | ForEach-Object {
    # relative path with forward slashes
    $_.FullName.Substring($Source.Length + 1).Replace('\', '/')
}

$fs = [System.IO.File]::Open($Destination, [System.IO.FileMode]::Create)
try {
    $archive = New-Object System.IO.Compression.ZipArchive($fs, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        foreach ($rel in $files) {
            $entry = $archive.CreateEntry($rel, [System.IO.Compression.CompressionLevel]::Optimal)
            $entryStream = $entry.Open()
            $fileStream = [System.IO.File]::OpenRead((Join-Path $Source ($rel.Replace('/', '\'))))
            try { $fileStream.CopyTo($entryStream) } finally { $fileStream.Dispose(); $entryStream.Dispose() }
        }
    } finally { $archive.Dispose() }
} finally { $fs.Dispose() }

# ── verification: every required path must exist with '/' separators ──
$zip = [System.IO.Compression.ZipFile]::OpenRead($Destination)
try {
    $names = $zip.Entries.FullName
    "Entries total: $($zip.Entries.Count)"

    # dynamically pick up the CSS file(s) the fresh build actually produced
    $cssFiles = Get-ChildItem "$stage\_next\static\css" -Filter *.css -ErrorAction SilentlyContinue
    $mustHave = @('index.html','404.html','sitemap.xml','shop.html','admin/index.html','products/hero-1.jpg')
    $mustHave += $cssFiles | ForEach-Object { "_next/static/css/$($_.Name)" }
    $allOk = $true
    foreach ($m in $mustHave) {
        $ok = $names -contains $m
        if (-not $ok) { $allOk = $false }
        ("{0,-45} {1}" -f $m, $(if ($ok) { 'OK' } else { 'MISSING!' }))
    }
    $backslash = ($names | Where-Object { $_.Contains('\') }).Count
    "Entries containing a backslash: $backslash (must be 0)"
    ""
    ("{0:N2} MB" -f ((Get-Item $Destination).Length / 1MB))
    if ($allOk -and $backslash -eq 0) { 'RESULT: ZIP IS VALID FOR NETLIFY' } else { 'RESULT: ZIP FAILED CHECKS' }
} finally { $zip.Dispose() }
