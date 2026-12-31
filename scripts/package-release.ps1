param(
  [string]$NodeVersion = '22.14.0',
  [string[]]$Targets = @()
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

if ($Targets.Count -eq 0) {
  $Targets = @('windows-x64', 'macos-x64', 'macos-arm64', 'linux-x64', 'linux-arm64')
}

$targetDefinitions = @{
  'windows-x64' = @{
    NodeArchive = "node-v$NodeVersion-win-x64.zip"
    RuntimeFile = 'node.exe'
    RuntimeSource = 'node.exe'
    QuickStart = 'WINDOWS-QUICK-START.txt'
    Launcher = 'Start-RCLooper.cmd'
    ArchiveExtension = '.zip'
  }
  'macos-x64' = @{
    NodeArchive = "node-v$NodeVersion-darwin-x64.tar.gz"
    RuntimeFile = 'node'
    RuntimeSource = 'bin/node'
    QuickStart = 'MACOS-QUICK-START.txt'
    Launcher = 'Start-RCLooper.command'
    ArchiveExtension = '.tar.gz'
  }
  'macos-arm64' = @{
    NodeArchive = "node-v$NodeVersion-darwin-arm64.tar.gz"
    RuntimeFile = 'node'
    RuntimeSource = 'bin/node'
    QuickStart = 'MACOS-QUICK-START.txt'
    Launcher = 'Start-RCLooper.command'
    ArchiveExtension = '.tar.gz'
  }
  'linux-x64' = @{
    NodeArchive = "node-v$NodeVersion-linux-x64.tar.xz"
    RuntimeFile = 'node'
    RuntimeSource = 'bin/node'
    QuickStart = 'LINUX-QUICK-START.txt'
    Launcher = 'Start-RCLooper.sh'
    ArchiveExtension = '.tar.gz'
  }
  'linux-arm64' = @{
    NodeArchive = "node-v$NodeVersion-linux-arm64.tar.xz"
    RuntimeFile = 'node'
    RuntimeSource = 'bin/node'
    QuickStart = 'LINUX-QUICK-START.txt'
    Launcher = 'Start-RCLooper.sh'
    ArchiveExtension = '.tar.gz'
  }
}

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$package = Get-Content (Join-Path $repoRoot 'package.json') -Raw | ConvertFrom-Json
$version = $package.version
$cacheDirectory = Join-Path ([IO.Path]::GetTempPath()) 'rclooper-release'
$distDirectory = Join-Path $repoRoot 'dist'
$checksums = (Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/v$NodeVersion/SHASUMS256.txt").Content

New-Item -ItemType Directory -Force -Path $cacheDirectory | Out-Null
New-Item -ItemType Directory -Force -Path $distDirectory | Out-Null

foreach ($target in $Targets) {
  if (-not $targetDefinitions.ContainsKey($target)) {
    throw "Unknown package target '$target'."
  }
  $definition = $targetDefinitions[$target]
  $nodeArchiveName = $definition.NodeArchive
  $nodeArchive = Join-Path $cacheDirectory $nodeArchiveName
  $checksumLine = $checksums -split "`n" | Where-Object { $_ -match "\s+$([regex]::Escape($nodeArchiveName))$" }
  if (-not $checksumLine) {
    throw "Could not find $nodeArchiveName in the official Node.js checksums."
  }
  $expectedHash = ($checksumLine -split '\s+')[0].ToLowerInvariant()

  if (-not (Test-Path $nodeArchive) -or (Get-Sha256 $nodeArchive) -ne $expectedHash) {
    Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/v$NodeVersion/$nodeArchiveName" -OutFile $nodeArchive
  }
  $actualHash = Get-Sha256 $nodeArchive
  if ($actualHash -ne $expectedHash) {
    throw "Node.js archive checksum mismatch for $nodeArchiveName."
  }

  $runtimeExtract = Join-Path $cacheDirectory "extract-$target"
  $stagingRoot = Join-Path $distDirectory "rclooper-$version-$target"
  $archivePath = Join-Path $distDirectory "rclooper-$version-$target$($definition.ArchiveExtension)"
  $checksumPath = "$archivePath.sha256"
  foreach ($directory in @($runtimeExtract, $stagingRoot)) {
    if (Test-Path $directory) {
      Remove-Item $directory -Recurse -Force
    }
    New-Item -ItemType Directory -Force -Path $directory | Out-Null
  }

  if ($definition.ArchiveExtension -eq '.zip') {
    [IO.Compression.ZipFile]::ExtractToDirectory($nodeArchive, $runtimeExtract)
  } else {
    $nodeRootName = "node-v$NodeVersion-$($target -replace '^macos-', 'darwin-' -replace '^linux-', 'linux-')"
    & tar -xf $nodeArchive -C $runtimeExtract "$nodeRootName/$($definition.RuntimeSource)" "$nodeRootName/LICENSE"
    if ($LASTEXITCODE -ne 0) {
      throw "Failed to extract official Node.js archive $nodeArchiveName."
    }
  }

  $nodeRoot = Get-ChildItem $runtimeExtract -Directory | Select-Object -First 1
  $runtimeDirectory = Join-Path $stagingRoot 'runtime'
  New-Item -ItemType Directory -Force -Path $runtimeDirectory | Out-Null
  Copy-Item (Join-Path $nodeRoot.FullName $definition.RuntimeSource) (Join-Path $runtimeDirectory $definition.RuntimeFile)
  Copy-Item (Join-Path $nodeRoot.FullName 'LICENSE') (Join-Path $runtimeDirectory 'LICENSE')
  Copy-Item (Join-Path $repoRoot 'index.html') $stagingRoot
  Copy-Item (Join-Path $repoRoot 'app.js') $stagingRoot
  Copy-Item (Join-Path $repoRoot 'styles.css') $stagingRoot
  Copy-Item (Join-Path $repoRoot 'server.js') $stagingRoot
  Copy-Item (Join-Path $repoRoot 'LICENSE') $stagingRoot
  Copy-Item (Join-Path $repoRoot $definition.QuickStart) $stagingRoot
  Copy-Item (Join-Path $PSScriptRoot $definition.Launcher) $stagingRoot

  if (Test-Path $archivePath) {
    Remove-Item $archivePath -Force
  }
  if ($definition.ArchiveExtension -eq '.zip') {
    [IO.Compression.ZipFile]::CreateFromDirectory(
      $stagingRoot,
      $archivePath,
      [IO.Compression.CompressionLevel]::Optimal,
      $true
    )
  } else {
    & node (Join-Path $PSScriptRoot 'write-unix-archive.js') $stagingRoot $archivePath
    if ($LASTEXITCODE -ne 0) {
      throw "Failed to create Unix package $archivePath."
    }
  }

  $releaseHash = Get-Sha256 $archivePath
  Set-Content -Path $checksumPath -Value "$releaseHash  $(Split-Path $archivePath -Leaf)" -Encoding ascii
  Write-Host "Created $archivePath"
  Write-Host "SHA256: $releaseHash"
}
