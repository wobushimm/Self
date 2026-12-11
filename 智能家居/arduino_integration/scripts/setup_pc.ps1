$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$project=Join-Path $root 'smart_home'
$python=Join-Path $project '.venv\Scripts\python.exe'
if(Test-Path -LiteralPath (Join-Path $project '.venv\Lib\site-packages\original_dependencies.pth')) {
  throw 'Use a fresh extraction of the handoff ZIP. Do not copy a virtual environment from another PC.'
}
if(-not (Test-Path -LiteralPath $python)) {
  if(Get-Command py -ErrorAction SilentlyContinue) {
    py -3.12 -m venv (Join-Path $project '.venv')
  } else {
    python -c "import sys; assert sys.version_info[:2] == (3,12), 'Install Python 3.12 first'"
    if($LASTEXITCODE){throw 'Python 3.12 is required'}
    python -m venv (Join-Path $project '.venv')
  }
  if($LASTEXITCODE){throw 'Could not create Python 3.12 environment'}
}
& $python -c "import sys; assert sys.version_info[:2] == (3,12), 'Use a Python 3.12 environment'"
if($LASTEXITCODE){throw 'Incorrect Python environment'}
& $python -m pip install -r (Join-Path $project 'requirements.txt')
if($LASTEXITCODE){throw 'Dependency installation failed; check the download error and retry'}
& $python -c "import fastapi,serial,cv2,PIL,ultralytics; print('PC dependencies ready')"
if($LASTEXITCODE){throw 'Dependency import check failed'}
Write-Host 'Ready. Run scripts\run_pc.ps1 with the actual A/B COM ports.'
