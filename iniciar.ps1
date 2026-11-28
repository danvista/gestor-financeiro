# Sobe tudo de uma vez, cada parte na sua janela:
#   1) MongoDB (porta 27017)  2) API Node (porta 3000)  3) Angular ng serve (porta 4200)
$raiz = $PSScriptRoot

Start-Process powershell -ArgumentList '-NoExit', '-ExecutionPolicy', 'Bypass', '-File', "`"$raiz\iniciar-mongodb.ps1`""
Start-Sleep -Seconds 3
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$raiz\backend'; npm start"
Start-Process powershell -ArgumentList '-NoExit', '-Command', "Set-Location '$raiz\frontend'; npm start"

Write-Host 'Aguarde alguns segundos e abra http://localhost:4200'
