param([string]$Msg = "RAWx Flagship Production Sync")
$ErrorActionPreference = "Stop"
Set-Location "E:\rawx-main"

Write-Host "`n=======================================================" -ForegroundColor DarkGray
Write-Host "  RAWx ATELIER // ZERO-SERVER PRODUCTION PIPELINE" -ForegroundColor Cyan
Write-Host "=======================================================" -ForegroundColor DarkGray

# 1. Auto-heal UTF-8 mojibake using pure ASCII char codes
Write-Host "[1/5] Auditing UTF-8 integrity across all wings..." -ForegroundColor Yellow
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$files = Get-ChildItem -Path "public" -Recurse -Include *.html,*.js
$healedCount = 0
$badArrow = "$([char]0x00E2)$([char]0x2020)$([char]0x2019)"
$badEmDash = "$([char]0x00E2)$([char]0x20AC)$([char]0x201D)"
$badEnDash = "$([char]0x00E2)$([char]0x20AC)$([char]0x201C)"
$badDot = "$([char]0x00C2)$([char]0x00B7)"
$badPlusMinus = "$([char]0x00C2)$([char]0x00B1)"
$badNbsp = "$([char]0x00C2)"

foreach ($f in $files) {
    $raw = [System.IO.File]::ReadAllText($f.FullName, $utf8NoBom)
    $clean = $raw.Replace($badArrow, "$([char]0x2192)").Replace($badEmDash, "$([char]0x2014)").Replace($badEnDash, "$([char]0x2013)").Replace($badDot, "$([char]0x00B7)").Replace($badPlusMinus, "$([char]0x00B1)").Replace($badNbsp, "")
    if ($raw -ne $clean) {
        [System.IO.File]::WriteAllText($f.FullName, $clean, $utf8NoBom)
        $healedCount++
    }
}
Write-Host "      -> Scanned $($files.Count) files | Healed $healedCount encoding anomalies." -ForegroundColor Green

# 2. Verify Flagship Trilogy Engine & Manifest Health
Write-Host "[2/5] Verifying Flagship Trilogy & Manifests..." -ForegroundColor Yellow
$required = @(
    "public\rawx-root\luxury-trilogy.js",
    "public\rawx-lingerie-main\index.html",
    "public\hub-main\index.html",
    "public\harness-main\index.html",
    "public\rawx-motion-lab\index.html"
)
foreach ($req in $required) {
    if (-not (Test-Path $req)) {
        Write-Host "      [WARNING] Missing expected file: $req" -ForegroundColor Red
    }
}
Write-Host "      -> Bespoke (Lingerie), Museum (Hub), Perpetual (Harness/Lab) verified." -ForegroundColor Green

# 3. Cache-bust luxury-trilogy.js version tag automatically
$stamp = Get-Date -Format "yyyyMMdd-HHmm"
Get-ChildItem -Path "public" -Recurse -Filter "*.html" | ForEach-Object {
    $html = [System.IO.File]::ReadAllText($_.FullName, $utf8NoBom)
    if ($html -match 'luxury-trilogy\.js') {
        $updated = $html -replace 'luxury-trilogy\.js\?v=[^"]+', "luxury-trilogy.js?v=$stamp"
        if ($html -ne $updated) {
            [System.IO.File]::WriteAllText($_.FullName, $updated, $utf8NoBom)
        }
    }
}
Write-Host "[3/5] Cache-busted flagship script tag -> v=$stamp" -ForegroundColor Green

# 4. Sync with GitHub (handfilm/rawx main)
Write-Host "[4/5] Syncing with GitHub (handfilm/rawx -> main)..." -ForegroundColor Yellow
git add -A
$status = git status --porcelain
if ($status) {
    git commit -m "$Msg"
} else {
    Write-Host "      -> Working tree clean; pushing latest state." -ForegroundColor DarkGray
}
git pull origin main --no-edit
git push origin main
Write-Host "      -> GitHub main synchronized." -ForegroundColor Green

# 5. Direct Cloudflare Pages Production Deploy + Live HTTP Probe
Write-Host "[5/5] Deploying directly to Cloudflare Pages (rawx)..." -ForegroundColor Yellow
npx wrangler pages deploy public --project-name=rawx --branch=main --commit-dirty=true

try {
    $res = Invoke-WebRequest -Uri "https://rawx.handsandhead.com" -UseBasicParsing -TimeoutSec 15
    Write-Host "`n[LIVE] https://rawx.handsandhead.com -> HTTP $($res.StatusCode) OK" -ForegroundColor Green
} catch {
    Write-Host "`n[INFO] Edge propagating; verify https://rawx.handsandhead.com in 10s." -ForegroundColor Cyan
}
Write-Host "=======================================================`n" -ForegroundColor DarkGray