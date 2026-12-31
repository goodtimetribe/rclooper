param(
  [string[]]$Targets = @()
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
Add-Type -AssemblyName System.IO.Compression.FileSystem

if ($Targets.Count -eq 0) {
  $Targets = @('windows-x64', 'macos-x64', 'macos-arm64', 'linux-x64', 'linux-arm64')
}

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$package = Get-Content (Join-Path $repoRoot 'package.json') -Raw | ConvertFrom-Json
$distDirectory = Join-Path $repoRoot 'dist'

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

function Verify-WindowsPackage {
  param([string]$ZipPath)

  $tempRoot = Join-Path ([IO.Path]::GetTempPath()) "rclooper-verify-$([guid]::NewGuid())"
  $process = $null
  try {
    [IO.Compression.ZipFile]::ExtractToDirectory($ZipPath, $tempRoot)
    $appRoot = Get-ChildItem $tempRoot -Directory | Select-Object -First 1
    $requiredFiles = @(
      'Start-RCLooper.cmd',
      'WINDOWS-QUICK-START.txt',
      'server.js',
      'index.html',
      'app.js',
      'styles.css',
      'runtime\node.exe',
      'runtime\LICENSE'
    )
    foreach ($file in $requiredFiles) {
      if (-not (Test-Path (Join-Path $appRoot.FullName $file))) {
        throw "Release is missing $file."
      }
    }

    $node = Join-Path $appRoot.FullName 'runtime\node.exe'
    & $node --version | Out-Null
    $process = Start-Process $node -ArgumentList (Join-Path $appRoot.FullName 'server.js') -WorkingDirectory $appRoot.FullName -PassThru -WindowStyle Hidden
    $baseUrl = 'http://localhost:3000'
    $ready = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
      Start-Sleep -Milliseconds 200
      try {
        $response = Invoke-WebRequest -UseBasicParsing $baseUrl
        if ($response.StatusCode -eq 200 -and $response.Content -match 'RCLooper') {
          $ready = $true
          break
        }
      } catch {
      }
    }
    if (-not $ready) {
      throw 'The extracted Windows release did not serve the application on localhost.'
    }
    foreach ($asset in @('app.js', 'styles.css')) {
      $response = Invoke-WebRequest -UseBasicParsing "$baseUrl/$asset"
      if ($response.StatusCode -ne 200 -or $response.Content.Length -eq 0) {
        throw "The extracted Windows release did not serve $asset."
      }
    }
    Write-Host "Verified $ZipPath from a clean extraction."
  } finally {
    if ($process -and -not $process.HasExited) {
      Stop-Process -Id $process.Id
      $process.WaitForExit()
    }
    if (Test-Path $tempRoot) {
      Remove-Item $tempRoot -Recurse -Force
    }
  }
}

foreach ($target in $Targets) {
  $extension = if ($target -eq 'windows-x64') { '.zip' } else { '.tar.gz' }
  $archivePath = Join-Path $distDirectory "rclooper-$($package.version)-$target$extension"
  if (-not (Test-Path $archivePath) -or -not (Test-Path "$archivePath.sha256")) {
    throw "Missing package or checksum for $target."
  }
  $expectedHash = (Get-Content "$archivePath.sha256" -Raw).Trim().Split()[0]
  $actualHash = Get-Sha256 $archivePath
  if ($actualHash -ne $expectedHash) {
    throw "Checksum mismatch for $target."
  }

  if ($target -eq 'windows-x64') {
    Verify-WindowsPackage $archivePath
  } else {
    & node (Join-Path $PSScriptRoot 'verify-unix-package.js') $archivePath $target
    if ($LASTEXITCODE -ne 0) {
      throw "Unix package verification failed for $target."
    }
  }
}
