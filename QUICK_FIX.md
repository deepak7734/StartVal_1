# 🚨 QUICK FIX - Get It Working NOW!

## Option 1: Automatic Fix (Recommended)

**Run this ONE command in PowerShell:**

```powershell
.\fix-setup.ps1
```

Then:
```powershell
npm run dev
```

---

## Option 2: Manual Fix (If Option 1 doesn't work)

### Step 1: Create .env.local

Copy and paste this ENTIRE command:

```powershell
@"
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
"@ | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline
```

### Step 2: Verify it worked

```powershell
Get-Content .env.local
```

You should see:
```
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
```

### Step 3: Restart server

Press `Ctrl+C` to stop the current server, then:

```powershell
npm run dev
```

Look for this line:
```
- Environments: .env.local
```

---

## How to Test

1. **Open browser:** http://localhost:3000
2. **Click:** "Start Now"
3. **Fill ALL fields** in the form (don't skip any!)
4. **Click:** "Generate Questionnaire"
5. **Watch the terminal** - you should see logs like:
   ```
   === API Route Called ===
   API key exists: true
   ✅ All validations passed
   Calling Gemini API...
   ✅ Gemini response received
   ✅ Returning 10 questions
   ```

---

## Still Not Working?

### Check 1: Is .env.local in the right place?

Run:
```powershell
ls .env.local
```

It should be in the same folder as `package.json`.

### Check 2: Did you fill ALL form fields?

You MUST fill in:
- Step 1: Idea Overview + Motivation
- Step 2: Problem + Problem Importance  
- Step 3: Target User
- Step 4: Solution + Uniqueness
- Step 5: Select a Stage (click one of the buttons)
- Step 6: Select at least 1 Goal (click at least one button)
- Step 7: Select Industry, Tone, AND Depth (all 3!)
- Step 8: Optional checkboxes

### Check 3: Look at the terminal logs

When you click "Generate Questionnaire", check the terminal for:

**If you see:** `❌ No API key found`
**Fix:** Run the command from Step 1 again and restart server

**If you see:** `❌ Missing required fields`
**Fix:** Fill in ALL form fields

**If you see:** `❌ Invalid API key`
**Fix:** Get a new API key from https://makersuite.google.com/app/apikey

### Check 4: Browser Console

Press `F12` in your browser, go to Console tab, and look for error messages.

---

## Emergency: Start Fresh

If nothing works, run these commands:

```powershell
# Stop the server (Ctrl+C)

# Remove old env file
Remove-Item .env.local -ErrorAction SilentlyContinue

# Create new one
@"
GEMINI_API_KEY=AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g
"@ | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline

# Verify
Get-Content .env.local

# Restart
npm run dev
```

---

## What the Logs Mean

### ✅ Good Logs (It's working!):
```
=== API Route Called ===
API key exists: true
API key length: 39
✅ All validations passed
Calling Gemini API...
✅ Gemini response received
✅ Returning 10 questions
```

### ❌ Bad Logs (Something's wrong):
```
❌ No API key found
```
→ .env.local is missing or not loaded. Run fix-setup.ps1

```
❌ Missing required fields
```
→ Fill in ALL form fields

```
❌ Invalid API key
```
→ API key is wrong. Get a new one from Google AI Studio

---

## Contact Info

If you're still stuck:
1. Check the terminal logs
2. Check browser console (F12)
3. Share the exact error message

The logs will tell us exactly what's wrong!
