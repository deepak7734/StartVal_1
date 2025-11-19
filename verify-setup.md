# 🔍 Setup Verification Guide

## Step 1: Check if .env.local exists

Open PowerShell in your project folder and run:
```powershell
Test-Path .env.local
```

**Expected:** `True`
**If False:** Create the file with this command:
```powershell
@"
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
"@ | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline
```

## Step 2: Verify .env.local content

```powershell
Get-Content .env.local
```

**Expected output:**
```
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
```

**If different:** Recreate it with the command from Step 1.

## Step 3: Restart the dev server

1. **Stop the current server:** Press `Ctrl+C` in the terminal
2. **Start it again:**
```powershell
npm run dev
```

3. **Look for this line in the output:**
```
- Environments: .env.local
```

This confirms the environment file is loaded!

## Step 4: Check the browser console

1. Open your website: http://localhost:3000
2. Press `F12` to open Developer Tools
3. Go to the **Console** tab
4. Fill out the form and click "Generate Questionnaire"
5. Look for these logs:
   - `=== API Route Called ===`
   - `API key exists: true`
   - `✅ All validations passed`
   - `✅ Gemini response received`

## Step 5: Check the terminal logs

When you click "Generate Questionnaire", your terminal should show:
```
=== API Route Called ===
Request body received: [...]
Checking API key...
API key exists: true
API key length: 39
Validating fields...
✅ All validations passed
Initializing Gemini model...
Calling Gemini API...
✅ Gemini response received
Response length: [some number]
✅ Returning 10 questions
```

## Common Issues & Fixes

### Issue 1: "Gemini API key not configured"
**Fix:** 
```powershell
@"
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
"@ | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline
```
Then restart the server.

### Issue 2: "Invalid Gemini API key"
**Fix:** Get a new API key from https://makersuite.google.com/app/apikey

### Issue 3: "Please fill in all required fields"
**Fix:** Make sure you filled in ALL fields in the form (Steps 1-7)

### Issue 4: No logs in terminal
**Fix:** 
1. Stop the server (Ctrl+C)
2. Clear the terminal
3. Run `npm run dev` again
4. Try generating questions again

### Issue 5: Server not loading .env.local
**Fix:**
1. Make sure the file is named exactly `.env.local` (not `.env.local.txt`)
2. Make sure it's in the project root folder (same folder as `package.json`)
3. Restart the server

## Quick Fix Command (Run All at Once)

```powershell
# Stop server (Ctrl+C first), then run:
@"
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
"@ | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline; npm run dev
```

This will:
1. Create/update .env.local
2. Start the dev server

---

## ✅ Success Checklist

- [ ] `.env.local` file exists
- [ ] File contains the API key
- [ ] Server shows "Environments: .env.local" when starting
- [ ] Terminal shows logs when generating questions
- [ ] Questions are generated successfully

---

**If you still have issues after following all steps, check the terminal and browser console for the exact error message.**
