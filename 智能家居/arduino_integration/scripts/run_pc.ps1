param([string]$APort='', [string]$BPort='', [int]$Port=8010)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$project=Join-Path $root 'smart_home'
$env:SMART_HOME_HARDWARE_BACKEND='arduino'
$env:SMART_HOME_CAMERA_BACKEND='arduino'
$env:SMART_HOME_SERIAL_A_PORT=$APort
$env:SMART_HOME_SERIAL_B_PORT=$BPort
$env:SMART_HOME_SERIAL_A_BAUD='115200'
$env:SMART_HOME_SERIAL_B_BAUD='500000'
$env:SMART_HOME_DB_PATH=Join-Path $project 'smart_home.db'
$env:SMART_HOME_UPLOAD_DIR=Join-Path $project 'uploads'
$env:SMART_HOME_RUNTIME_DIR=Join-Path $project '.runtime'
$env:SMART_HOME_FACE_MODEL_CACHE_DIR=Join-Path $project '.runtime\face-models'
$env:SMART_HOME_PRELOAD_YOLO='0'
Push-Location -LiteralPath $project
try { & .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port $Port }
finally { Pop-Location }
