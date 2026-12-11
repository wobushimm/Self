$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
Push-Location -LiteralPath (Join-Path $root 'smart_home')
try {
  & .\.venv\Scripts\python.exe -m unittest discover -s tests *> ..\build\python-tests.log
  Get-Content ..\build\python-tests.log
  if($LASTEXITCODE){throw 'Python tests failed'}
  node --test tests/test_mjpeg.cjs tests/test_frontend.cjs tests/test_serial_frontend.cjs *> ..\build\frontend-tests.log
  Get-Content ..\build\frontend-tests.log
  if($LASTEXITCODE){throw 'Frontend tests failed'}
} finally { Pop-Location }
Push-Location -LiteralPath $root
try {
  g++ -std=c++17 -I tests/stubs tests/firmware_harness.cpp -o build/firmware-tests.exe
  if($LASTEXITCODE){throw 'Firmware host harness did not compile'}
  & .\build\firmware-tests.exe *> build\firmware-behavior.log
  Get-Content build\firmware-behavior.log
  if($LASTEXITCODE){throw 'Firmware behavior regression failed'}
} finally { Pop-Location }
