param([string]$APort='', [string]$BPort='', [int]$Port=8010, [string]$VoicePort=$env:SMART_HOME_SERIAL_VOICE_PORT, [string]$BindAddress='127.0.0.1')
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$python=Join-Path $root '.venv\Scripts\python.exe'
if(-not(Test-Path -LiteralPath $python)){throw 'Run scripts\setup_pc.ps1 first'}
$env:SMART_HOME_HARDWARE_BACKEND='arduino'
$env:SMART_HOME_CAMERA_BACKEND='arduino'
$env:SMART_HOME_SERIAL_A_PORT=$APort
$env:SMART_HOME_SERIAL_B_PORT=$BPort
$env:SMART_HOME_SERIAL_VOICE_PORT=$VoicePort
$env:SMART_HOME_SERIAL_A_BAUD='115200'
$env:SMART_HOME_SERIAL_B_BAUD='2000000'
$env:SMART_HOME_DB_PATH=Join-Path $root 'smart_home.db'
$env:SMART_HOME_UPLOAD_DIR=Join-Path $root 'uploads'
$env:SMART_HOME_RUNTIME_DIR=Join-Path $root '.runtime'
$env:SMART_HOME_FACE_MODEL_CACHE_DIR=Join-Path $root '.runtime\face-models'
$env:SMART_HOME_PRELOAD_YOLO='0'
Push-Location -LiteralPath $root
try { & $python -m uvicorn app.main:app --host $BindAddress --port $Port }
finally { Pop-Location }
