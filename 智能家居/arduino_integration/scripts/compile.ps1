param([switch]$Original)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$cli=Join-Path $root 'tools\arduino-cli\arduino-cli.exe'
$config=Join-Path $root 'tools\arduino-cli.yaml'
$tree=if($Original){'original'}else{'firmware'}
foreach($board in @('A','B')) {
  $name="${board}_System3"
  $build=Join-Path $root "build\$tree-$board"
  $log=Join-Path $root "build\$tree-$board.log"
  & $cli compile --fqbn arduino:avr:uno --config-file $config --build-path $build (Join-Path $root "$tree\$name") *> $log
  Get-Content -LiteralPath $log
  if($LASTEXITCODE){throw "$name compile failed; see $log"}
}
