$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$python=Join-Path $root '.venv\Scripts\python.exe'
if(Test-Path -LiteralPath (Join-Path $root '.venv\Lib\site-packages\original_dependencies.pth')) {
  throw 'Create a fresh local environment; do not copy a virtual environment from another project'
}
if(-not(Test-Path -LiteralPath $python)) {
  if(Get-Command py -ErrorAction SilentlyContinue) {
    py -3.12 -m venv (Join-Path $root '.venv')
  } else {
    python -c "import sys; assert sys.version_info[:2] == (3,12), 'Install Python 3.12'"
    if($LASTEXITCODE){throw 'Python 3.12 is required'}
    python -m venv (Join-Path $root '.venv')
  }
  if($LASTEXITCODE){throw 'Environment creation failed'}
}
& $python -c "import sys,struct; assert sys.version_info[:2] == (3,12) and struct.calcsize('P') == 8, 'Use Python 3.12 x64'"
if($LASTEXITCODE){throw 'Incorrect Python environment'}
& $python -m pip install -r (Join-Path $root 'requirements.txt')
if($LASTEXITCODE){throw 'Dependency installation failed'}
Write-Host 'Ready. Run scripts\run_arduino.ps1 with actual A/B COM ports.'
