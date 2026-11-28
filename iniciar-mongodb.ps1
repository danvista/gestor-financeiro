# Inicia um MongoDB local na porta 27017, gravando os dados em .\mongo-data
# Usa o mongod instalado no PATH; se não houver, usa o que foi baixado em ~/.cache/mongodb-binaries
$dados = Join-Path $PSScriptRoot 'mongo-data'
New-Item -ItemType Directory -Force $dados | Out-Null

$mongod = (Get-Command mongod -ErrorAction SilentlyContinue).Source
if (-not $mongod) {
  $mongod = Get-ChildItem "$env:USERPROFILE\.cache\mongodb-binaries" -Filter 'mongod*.exe' -ErrorAction SilentlyContinue |
    Select-Object -First 1 -ExpandProperty FullName
}
if (-not $mongod) {
  Write-Error 'mongod não encontrado. Instale o MongoDB Community Server ou use o MongoDB Atlas.'
  exit 1
}

Write-Host "Usando $mongod"
& $mongod --dbpath $dados --port 27017 --bind_ip 127.0.0.1
