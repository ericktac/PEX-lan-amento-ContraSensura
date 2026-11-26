# Converte imagens originais (alta resolucao) para WebP otimizado
# Coloca em public/Imagens/<pasta do produto>/<nome original webp>
$ErrorActionPreference = 'Continue'
$ff = 'C:\Users\erick\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe'
$srcRoot = Join-Path $PWD 'Imagens'
$dlRoot = Join-Path $env:TEMP 'cs_hires'
$dstRoot = Join-Path $PWD 'public\Imagens'

$files = Get-ChildItem $srcRoot -Recurse -File -Filter '*.webp'
$ok = 0
$fallback = 0
$fail = @()

foreach ($f in $files) {
    $rel = $f.FullName.Substring($srcRoot.Length + 1)
    $dst = Join-Path $dstRoot $rel
    $dstDir = Split-Path $dst -Parent
    New-Item -ItemType Directory -Force -Path $dstDir | Out-Null

    $orig = Join-Path $dlRoot ($rel -replace '\.webp$', '.orig')

    if (Test-Path $orig) {
        & $ff -y -loglevel error -i $orig -frames:v 1 -c:v libwebp -q:v 90 -compression_level 6 $dst 2>$null
        if ((Test-Path $dst) -and ((Get-Item $dst).Length -gt 5000)) {
            $ok++
            continue
        }
    }

    # Fallback: usa a thumbnail 300x300 local (melhor que nada)
    Copy-Item $f.FullName $dst -Force
    if (Test-Path $dst) {
        $fallback++
        Write-Output "FALLBACK (thumbnail local) $rel"
    } else {
        $fail += $rel
        Write-Output "FAIL $rel"
    }
}

Write-Output ""
Write-Output "CONVERSAO: $ok em alta resolucao | $fallback fallback | $($fail.Count) falhas"
if ($fail.Count -gt 0) { $fail | ForEach-Object { Write-Output "  - $_" } }

# Resumo de tamanho
$dstFiles = Get-ChildItem $dstRoot -Recurse -File -Filter '*.webp'
$totalKB = [math]::Round(($dstFiles | Measure-Object -Property Length -Sum).Sum / 1KB, 0)
Write-Output "Total em public/Imagens: $($dstFiles.Count) arquivos, $totalKB KB"
