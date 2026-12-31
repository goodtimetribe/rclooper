param(
  [string]$NodeVersion = '22.14.0'
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Get-Sha256 {
  param([string]$Path)

  $stream = [IO.File]::OpenRead($Path)
  $sha = [Security.Cryptography.SHA256]::Create()
  try {
    return ([BitConverter]::ToString($sha.ComputeHash($stream))).Replace('-', '').ToLowerInvariant()
  } finally {
    $stream.Dispose()
    $sha.Dispose()
  }
}

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$package = Get-Content (Join-Path $repoRoot 'package.json') -Raw | ConvertFrom-Json
$version = $package.version
$nodeArchiveName = "node-v$NodeVersion-win-x64.zip"
$nodeUrl = "https://nodejs.org/dist/v$NodeVersion/$nodeArchiveName"
$cacheDirectory = Join-Path ([IO.Path]::GetTempPath()) 'rclooper-release'
$nodeArchive = Join-Path $cacheDirectory $nodeArchiveName

New-Item -ItemType Directory -Force -Path $cacheDirectory | Out-Null

$checksums = (Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/v$NodeVersion/SHASUMS256.txt").Content
$checksumLine = $checksums -split "`n" | Where-Object { $_ -match "\s+$([regex]::Escape($nodeArchiveName))$" }
if (-not $checksumLine) {
  throw "Could not find $nodeArchiveName in the official Node.js checksums."
}
$expectedHash = ($checksumLine -split '\s+')[0].ToLowerInvariant()

if (-not (Test-Path $nodeArchive) -or (Get-Sha256 $nodeArchive) -ne $expectedHash) {
  Invoke-WebRequest -UseBasicParsing $nodeUrl -OutFile $nodeArchive
}
$actualHash = Get-Sha256 $nodeArchive
if ($actualHash -ne $expectedHash) {
  throw "Node.js archive checksum mismatch. Expected $expectedHash but received $actualHash."
}

$distDirectory = Join-Path $repoRoot 'dist'
$stagingRoot = Join-Path $distDirectory "rclooper-$version-windows-x64"
$runtimeExtract = Join-Path $cacheDirectory "node-v$NodeVersion-win-x64"
$zipPath = Join-Path $distDirectory "rclooper-$version-windows-x64.zip"
$checksumPath = "$zipPath.sha256"

if (Test-Path $stagingRoot) {
  Remove-Item $stagingRoot -Recurse -Force
}
if (Test-Path $runtimeExtract) {
  Remove-Item $runtimeExtract -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $stagingRoot | Out-Null
[IO.Compression.ZipFile]::ExtractToDirectory($nodeArchive, $cacheDirectory)

New-Item -ItemType Directory -Force -Path (Join-Path $stagingRoot 'runtime') | Out-Null
Copy-Item (Join-Path $runtimeExtract 'node.exe') (Join-Path $stagingRoot 'runtime\node.exe')
Copy-Item (Join-Path $repoRoot 'index.html') $stagingRoot
Copy-Item (Join-Path $repoRoot 'app.js') $stagingRoot
Copy-Item (Join-Path $repoRoot 'styles.css') $stagingRoot
Copy-Item (Join-Path $repoRoot 'server.js') $stagingRoot
Copy-Item (Join-Path $repoRoot 'LICENSE') $stagingRoot
Copy-Item (Join-Path $repoRoot 'WINDOWS-QUICK-START.txt') $stagingRoot
Copy-Item (Join-Path $PSScriptRoot 'Start-RCLooper.cmd') $stagingRoot

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}
[IO.Compression.ZipFile]::CreateFromDirectory(
  $stagingRoot,
  $zipPath,
  [IO.Compression.CompressionLevel]::Optimal,
  $true
)
$releaseHash = Get-Sha256 $zipPath
Set-Content -Path $checksumPath -Value "$releaseHash  $(Split-Path $zipPath -Leaf)" -Encoding ascii

Write-Host "Created $zipPath"
Write-Host "SHA256: $releaseHash"
