@echo off
setlocal
cd /d "%~dp0"
set "RCLOOPER_OPEN_BROWSER=1"

echo Starting RCLooper...
echo.
"%~dp0runtime\node.exe" "%~dp0server.js"

if errorlevel 1 (
  echo.
  echo RCLooper stopped because of an error.
  echo If another copy is already running, close it and try again.
  pause
)
