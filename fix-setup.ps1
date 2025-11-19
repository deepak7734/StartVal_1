# Fix Setup Script
Write-Host "🔧 Fixing StartVal Setup..." -ForegroundColor Cyan
Write-Host ""

# Step 1: Create .env.local
Write-Host "Step 1: Creating .env.local file..." -ForegroundColor Yellow
$envContent = "GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g"
$envContent | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline

if (Test-Path ".env.local") {
    Write-Host "✅ .env.local created successfully" -ForegroundColor Green
    Write-Host "Content:" -ForegroundColor Gray
    Get-Content ".env.local" | Write-Host -ForegroundColor Gray
} else {
    Write-Host "❌ Failed to create .env.local" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 2: Verifying package installation..." -ForegroundColor Yellow
if (Test-Path "node_modules/@google/generative-ai") {
    Write-Host "✅ @google/generative-ai is installed" -ForegroundColor Green
} else {
    Write-Host "⚠️  Installing @google/generative-ai..." -ForegroundColor Yellow
    npm install @google/generative-ai
}

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Run: npm run dev" -ForegroundColor White
Write-Host "2. Open: http://localhost:3000" -ForegroundColor White
Write-Host "3. Fill out the form and click 'Generate Questionnaire'" -ForegroundColor White
Write-Host ""
Write-Host "Check the terminal for logs starting with '=== API Route Called ==='" -ForegroundColor Gray
Write-Host ""
