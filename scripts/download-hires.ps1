# Baixa imagens originais em alta resolucao do CDN da Tray
# Mantem os nomes locais, apenas remove o prefixo 90_ (thumbnail) e troca a extensao
$ErrorActionPreference = 'Continue'
$srcRoot = Join-Path $PWD 'Imagens'
$cdnBase = 'https://images.tcdn.com.br/img/img_prod/755089'
$dlRoot = Join-Path $env:TEMP 'cs_hires'
New-Item -ItemType Directory -Force -Path $dlRoot | Out-Null

$files = Get-ChildItem $srcRoot -Recurse -File -Filter '*.webp'
$ok = 0
$fail = @()

foreach ($f in $files) {
    $rel = $f.FullName.Substring($srcRoot.Length + 1)
    $base = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
    $cdnName = $base -replace '^90_', ''
    $dst = Join-Path $dlRoot ($rel -replace '\.webp$', '.orig')
    $dstDir = Split-Path $dst -Parent
    New-Item -ItemType Directory -Force -Path $dstDir | Out-Null

    $downloaded = $false
    foreach ($ext in @('.png', '.jpg', '.jpeg')) {
        $code = curl.exe -sL --max-time 40 -o $dst -w '%{http_code}' "$cdnBase/$cdnName$ext"
        if ($code -eq '200' -and (Test-Path $dst) -and ((Get-Item $dst).Length -gt 20000)) {
            $downloaded = $true
            break
        }
    }

    if ($downloaded) {
        $ok++
        Write-Output "OK  $rel"
    } else {
        $fail += $rel
        Remove-Item $dst -ErrorAction SilentlyContinue
        Write-Output "FAIL $rel"
    }
}

Write-Output ""
Write-Output "RESULTADO: $ok de $($files.Count) baixadas com sucesso"
if ($fail.Count -gt 0) {
    Write-Output "FALHARAM ($($fail.Count)):"
    $fail | ForEach-Object { Write-Output "  - $_" }
}
