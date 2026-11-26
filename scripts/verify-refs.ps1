# Verifica se todos os caminhos Imagens/ referenciados no codigo existem em public/
$ErrorActionPreference = 'Continue'
$pattern = 'Imagens/[^"''\\]+\.webp'
$refs = @()
Get-ChildItem 'src' -Recurse -Include *.jsx, *.ts, *.tsx, *.js, *.json -File | ForEach-Object {
    $content = Get-Content $_.FullName -Raw -Encoding UTF8
    [regex]::Matches($content, $pattern) | ForEach-Object {
        $refs += $_.Value
    }
}
$refs = $refs | Sort-Object -Unique
Write-Output "Referencias unicas no codigo: $($refs.Count)"

$missing = 0
foreach ($r in $refs) {
    $local = Join-Path 'public' ($r -replace '/', [IO.Path]::DirectorySeparatorChar)
    if (-not (Test-Path $local)) {
        $missing++
        Write-Output "AUSENTE: $r"
    }
}
Write-Output "Ausentes: $missing"
