param(
  [string]$ZipPath
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
Add-Type -AssemblyName System.IO.Compression.FileSystem

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if (-not $ZipPath) {
  $package = Get-Content (Join-Path $repoRoot 'package.json') -Raw | ConvertFrom-Json
  $ZipPath = Join-Path $repoRoot "dist\rclooper-$($package.version)-windows-x64.zip"
}
$ZipPath = (Resolve-Path $ZipPath).Path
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
    'runtime\node.exe'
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
    throw 'The extracted release did not serve the application on localhost.'
  }

  foreach ($asset in @('app.js', 'styles.css')) {
    $response = Invoke-WebRequest -UseBasicParsing "$baseUrl/$asset"
    if ($response.StatusCode -ne 200 -or $response.Content.Length -eq 0) {
      throw "The extracted release did not serve $asset."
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
