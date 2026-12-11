$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$cli=Join-Path $root 'tools\arduino-cli\arduino-cli.exe'
$config=Join-Path $root 'tools\arduino-cli.yaml'
$location=$root.Replace('\','/').Replace("'","''")
$yaml=@"
directories:
  data: '$location/tools/arduino-data'
  downloads: '$location/tools/arduino-downloads'
  user: '$location'
"@
[IO.File]::WriteAllText($config,$yaml,(New-Object System.Text.UTF8Encoding($false)))
& $cli core update-index --config-file $config
if($LASTEXITCODE){throw 'Could not download Arduino board index'}
& $cli core install arduino:avr@1.8.8 --config-file $config
if($LASTEXITCODE){throw 'Could not install Arduino AVR Boards 1.8.8'}
Write-Host 'Ready. Run scripts\compile.ps1. This script does not upload firmware.'
