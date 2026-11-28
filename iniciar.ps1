# Sobe tudo de uma vez, cada parte na sua janela:
#   1) MongoDB (porta 27017)  2) API Node (porta 3000)  3) Angular ng serve (porta 4200)
$raiz = $PSScriptRoot

# Primeira execução: instala dependências e cria o .env
foreach ($pasta in 'backend', 'frontend') {
  if (-not (Test-Path "$raiz\$pasta\node_modules")) {
    Write-Host "Instalando dependências de $pasta..."
    Push-Location "$raiz\$pasta"; npm.cmd install; Pop-Location
  }
}
if (-not (Test-Path "$raiz\backend\.env")) {
  Copy-Item "$raiz\backend\.env.example" "$raiz\backend\.env"
}

Start-Process powershell -ArgumentList '-NoExit', '-ExecutionPolicy', 'Bypass', '-File', "`"$raiz\iniciar-mongodb.ps1`""
Start-Sleep -Seconds 3
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$raiz\backend'; npm.cmd start"
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$raiz\frontend'; npm.cmd start"

Write-Host 'Aguarde alguns segundos e abra http://localhost:4200'
