# 🚀 Google Gemini API Setup Guide

This guide will help you set up the **free** Google Gemini API for AI-powered question generation in your StartVal application.

## ✨ Why Gemini?

- **Completely FREE** with generous limits
- 60 requests per minute
- 1,500 requests per day
- 1 million requests per month
- No credit card required
- Production-ready

---

## 📝 Step-by-Step Setup

### 1. Get Your Free API Key

1. Visit **[Google AI Studio](https://makersuite.google.com/app/apikey)**
2. Sign in with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Click **"Create API key in new project"** (or select an existing project)
5. Copy your API key (it will look like: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`)

### 2. Add API Key to Your Project

1. In your project root directory, create a file named `.env.local`
2. Add the following line:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

3. Replace `your_actual_api_key_here` with the API key you copied

**Example:**
```env
GEMINI_API_KEY=AIzaSyABCDEFGHIJKLMNOPQRSTUVWXYZ1234567
```

### 3. Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart it
npm run dev
```

---

## ✅ Verify It's Working

1. Go to your website (usually `http://localhost:3000`)
2. Click **"Start Now"**
3. Fill out the form (all 8 steps)
4. Click **"Generate Questionnaire"**
5. You should see AI-generated questions appear!

---

## 🔒 Security Notes

- **Never commit `.env.local` to Git** (it's already in `.gitignore`)
- Keep your API key secret
- Don't share it publicly
- For production, use environment variables in your hosting platform

---

## 🐛 Troubleshooting

### Error: "Gemini API key not configured"
- Make sure you created `.env.local` in the project root
- Check that the file name is exactly `.env.local` (not `.env` or `.env.local.txt`)
- Verify the API key is on a line starting with `GEMINI_API_KEY=`
- Restart your dev server after adding the key

### Error: "Invalid Gemini API key"
- Double-check you copied the entire API key
- Make sure there are no extra spaces before or after the key
- Verify the key is active in [Google AI Studio](https://makersuite.google.com/app/apikey)

### Questions not generating
- Check browser console for errors (F12 → Console tab)
- Verify your internet connection
- Check if you've exceeded the free tier limits (unlikely for testing)

---

## 📊 Free Tier Limits

| Limit Type | Free Tier |
|------------|-----------|
| Requests per minute | 60 |
| Requests per day | 1,500 |
| Requests per month | 1,000,000 |

These limits are **very generous** for a startup validation tool!

---

## 🎯 What Happens Now?

When users fill out your form and click "Generate Questionnaire":

1. Form data is sent to `/api/generate-questions`
2. The API calls Google Gemini with a detailed prompt
3. Gemini analyzes the startup idea and generates tailored questions
4. Questions are returned and displayed to the user
5. All in **2-5 seconds**! ⚡

---

## 🔗 Useful Links

- [Get API Key](https://makersuite.google.com/app/apikey)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Pricing & Limits](https://ai.google.dev/pricing)

---

## 💡 Need Help?

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify your API key in Google AI Studio
3. Check the browser console for error messages
4. Ensure `.env.local` is in the correct location

Happy validating! 🚀
