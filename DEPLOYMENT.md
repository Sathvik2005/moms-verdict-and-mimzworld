# 🚀 Deployment Guide - Moms Verdict Engine

## Quick Deployment to Vercel

### Prerequisites
- GitHub account
- Vercel account (free)
- API key from OpenRouter or Groq

---

## Step 1: Prepare Code

```bash
cd moms-verdict-engine
git init
git add .
git commit -m "Initial commit: Moms Verdict Engine"
```

---

## Step 2: Push to GitHub

```bash
# Create repository on GitHub (moms-verdict-engine)
git remote add origin https://github.com/YOUR_USERNAME/moms-verdict-engine.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### Option A: Via Web UI (Easiest)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import from Git"
3. Select your GitHub repository
4. Vercel auto-detects Next.js settings
5. Click "Deploy"

### Option B: Via CLI

```bash
npm i -g vercel
vercel
# Follow prompts
```

---

## Step 4: Add Environment Variables

In Vercel Dashboard:

1. Go to your project
2. Settings → Environment Variables
3. Add one of:
   ```
   OPENROUTER_API_KEY = sk-or-v1-...
   ```
   OR
   ```
   GROQ_API_KEY = gsk_...
   ```
4. Add:
   ```
   NEXT_PUBLIC_SITE_URL = https://your-project.vercel.app
   ```
5. Redeploy

---

## Step 5: Test Deployment

```bash
# Your site is live at:
https://your-project.vercel.app

# Test API:
curl https://your-project.vercel.app/api/verdict
```

---

## Environment Variables

### Required

**Choose ONE:**

- **OpenRouter** (recommended):
  ```
  OPENROUTER_API_KEY=sk-or-v1-paste-your-key
  ```

- **Groq** (faster):
  ```
  GROQ_API_KEY=gsk_paste-your-key
  ```

### Optional but recommended for voice mode

```
OPENROUTER_MODEL=gpt-3.5-turbo
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
```

The voice route prefers Groq when `GROQ_API_KEY` is present and falls back to OpenRouter otherwise.

---

## Getting API Keys

### OpenRouter

1. Visit [openrouter.ai](https://openrouter.ai)
2. Sign up (free tier available)
3. Go to Settings → API Key
4. Copy key starting with `sk-or-v1-`
5. Keep safe (don't commit)

### Groq

1. Visit [groq.com](https://groq.com)
2. Sign up (free tier available)
3. Go to API keys
4. Create new key
5. Copy key starting with `gsk_`
6. Keep safe (don't commit)

---

## Monitoring & Debugging

### View Logs

```bash
# In Vercel Dashboard
Project → Deployments → View Logs
```

### Check Build

```bash
# Build should take ~1-2 minutes
```

### Common Issues

**Issue:** "API key not found"
- ✅ Check Environment Variables in Vercel
- ✅ Ensure key is not expired
- ✅ Redeploy after adding key

**Issue:** "Timeout after 60 seconds"
- ✅ Inference API is slow
- ✅ Try with fewer reviews
- ✅ Use Groq for speed

**Issue:** "JSON parse error"
- ✅ LLM response format issue
- ✅ Check API provider status
- ✅ Try different model

---

## Performance Optimization

### Caching

- ✅ Vercel auto-caches static files
- ✅ API responses not cached (real-time)

### CDN

- ✅ Vercel global CDN included
- ✅ No extra configuration needed

### Monitoring

View in Vercel Dashboard:
- Response times
- Error rates
- Bandwidth usage
- Cost estimates

---

## Custom Domain

1. In Vercel Dashboard → Settings → Domains
2. Add your domain
3. Update DNS records
4. Vercel provides instructions

Example:
```
moms-verdict.com → vercel project
```

---

## Scaling Considerations

**Current Setup:**
- Handles ~100 requests/minute
- ~2-3 seconds per request
- Auto-scales automatically

**For Higher Traffic:**
- Vercel auto-scales (no action needed)
- API costs scale with usage
- Monitor in Vercel Analytics

---

## Cost Estimates

### Monthly

| Requests | OpenRouter | Groq | Vercel |
|----------|-----------|------|--------|
| 100 | $0.50 | $0.01 | Free |
| 1,000 | $5 | $0.10 | Free |
| 10,000 | $50 | $1 | Free |

**Vercel:** Free tier covers most needs

---

## Alternative Deployments

### Railway

```bash
railway login
railway init
```

### Render

```bash
render deploy
```

### AWS Lambda

```bash
serverless deploy
```

---

## Local Testing Before Deploy

```bash
# Build
npm run build

# Test build
npm start

# Should run on http://localhost:3000
```

---

## Rollback

If deployment fails:

1. In Vercel Dashboard → Deployments
2. Find previous successful deployment
3. Click → "Promote to Production"
4. Instant rollback

---

## Monitoring API Usage

### OpenRouter

- Dashboard shows token usage
- Set spending limits
- Monitor costs

### Groq

- Free tier: unlimited (reasonable limits)
- No billing needed for free tier

---

## CI/CD Setup

Vercel auto-deploys on push to main:

```bash
# Push to trigger deploy
git push origin main
# ✅ Vercel automatically deploys
```

---

## Post-Deployment Checklist

- ✅ Environment variables set
- ✅ Site loads at custom domain
- ✅ API responds to requests
- ✅ Test with sample reviews
- ✅ Check logs for errors
- ✅ Monitor for 24 hours
- ✅ Share with users

---

## Useful Commands

```bash
# View live logs
vercel logs

# Check build status
vercel status

# Redeploy current
vercel deploy --prod

# Rollback
# (Use Vercel Dashboard)
```

---

## Security Best Practices

1. ✅ API keys in environment variables (not in code)
2. ✅ Use Vercel's secure environment storage
3. ✅ Don't commit `.env.local`
4. ✅ Rotate keys periodically
5. ✅ Use HTTPS only
6. ✅ Set spending limits on APIs

---

## Support Resources

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [OpenRouter Docs](https://openrouter.ai/docs)
- [Groq Docs](https://groq.com)

---

**Your Moms Verdict Engine is now live!** 🚀
