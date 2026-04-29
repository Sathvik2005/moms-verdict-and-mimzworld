# 🚀 Vercel Deployment Guide - Moms Verdict Engine

## ✅ Pre-Deployment Checklist

- [x] Production build passes (`npm run build`)
- [x] TypeScript strict mode (0 errors)
- [x] ESLint passes (0 errors)
- [x] Environment variables configured
- [x] API timeouts set to 40s
- [x] Error handling comprehensive
- [x] Retry logic implemented
- [x] Frontend responsive
- [x] Mobile optimized

---

## 🔧 Step 1: Setup Environment Variables

### Local Development
```bash
# Copy example to local config
cp .env.example .env.local

# Edit .env.local and add your keys:
OPENROUTER_API_KEY=sk-or-...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Vercel Production
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project → **Settings** → **Environment Variables**
3. Add these environment variables:

| Name | Value | Scope |
|------|-------|-------|
| OPENROUTER_API_KEY | `sk-or-...` | Production, Preview, Development |
| NEXT_PUBLIC_SITE_URL | `https://yourdomain.vercel.app` | All |

**OR use Groq (Free Alternative):**
| Name | Value | Scope |
|------|-------|-------|
| GROQ_API_KEY | `gsk_...` | Production, Preview, Development |
| NEXT_PUBLIC_SITE_URL | `https://yourdomain.vercel.app` | All |

---

## 🔑 Getting API Keys

### OpenRouter (Recommended)
1. Go to [openrouter.ai](https://openrouter.ai)
2. Sign up / Log in
3. Go to **Keys** → Create new key
4. Copy the key starting with `sk-or-`
5. Add to Vercel environment variables

### Groq (Free Alternative)
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up / Log in
3. Go to **Keys**
4. Create API key
5. Copy and add to Vercel

---

## 📦 Step 2: Deploy to Vercel

### Option 1: Using Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod

# Follow prompts to link project and set environment variables
```

### Option 2: GitHub Integration (Recommended)
1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Production ready"
   git push origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Set environment variables (see above)
5. Click **Deploy**
6. Vercel auto-deploys on every push to `main`

### Option 3: Manual Push with Git
```bash
# Add Vercel remote
git remote add vercel https://git.vercel.sh/moms-verdict-engine.git

# Deploy
git push vercel main
```

---

## 🔍 Step 3: Verify Deployment

### Check Deployment Status
1. Go to your Vercel project dashboard
2. Check the **Deployments** tab
3. Latest deployment should show ✅ "READY"

### Test API Endpoints
```bash
# Replace YOUR_DOMAIN with your actual Vercel domain
curl -X POST https://YOUR_DOMAIN.vercel.app/api/verdict \
  -H "Content-Type: application/json" \
  -d '{
    "reviews": [
      "Great product!",
      "Excellent quality",
      "Highly recommend"
    ]
  }'
```

### Test Frontend
1. Visit `https://YOUR_DOMAIN.vercel.app`
2. Verify page loads
3. Try submitting reviews
4. Check that verdict displays

---

## 🐛 Troubleshooting

### Issue: "Internal Server Error" on submission

**Check 1: Environment Variables**
```bash
# Vercel Dashboard → Settings → Environment Variables
# Verify both keys are set:
- OPENROUTER_API_KEY (or GROQ_API_KEY)
- NEXT_PUBLIC_SITE_URL
```

**Check 2: View Logs**
1. Vercel Dashboard → Deployments → Latest
2. Click **View Function Logs**
3. Submit a test request and check logs

**Check 3: API Key Valid**
- Verify key starts with `sk-or-` (OpenRouter) or `gsk_` (Groq)
- Check key hasn't expired in provider dashboard
- Ensure free tier account has available quota

### Issue: "Request timeout"

**Solution: Increase timeout**
- The app already has 40-second timeout set
- If still timing out, try with fewer/shorter reviews
- Check your internet speed (backend may be throttled)

### Issue: "Rate limited"

**Solution:**
- Wait a few minutes before retrying
- Upgrade to paid tier if using free tier
- Consider batching requests

### Issue: Homepage loads but form doesn't work

**Check: Browser Console**
1. Open Chrome/Firefox DevTools (F12)
2. Check **Console** tab for errors
3. Check **Network** tab:
   - Submit test reviews
   - Look for `/api/verdict` request
   - Check response code (should be 200 for success)

**Common Issues:**
- CORS errors → Check that NEXT_PUBLIC_SITE_URL is correct
- 404 errors → Check deployment was successful
- 401 errors → API key invalid

---

## 📊 Monitoring & Performance

### Vercel Analytics
1. Dashboard → **Analytics** tab
2. Check:
   - Page views
   - Real response times
   - Error rates

### Function Logs
1. Dashboard → Deployments → Recent deployment
2. Click **Inspect**
3. View real-time logs

### Performance Optimization
The app is already optimized with:
- Next.js 16 Turbopack (fast builds)
- CSS variables (minimal CSS size)
- React 19 optimizations
- Automatic code splitting
- Image optimization

---

## 🔒 Security Checklist

- ✅ API keys in environment variables (not in code)
- ✅ No sensitive data in frontend
- ✅ HTTPS enforced (automatic with Vercel)
- ✅ CORS properly configured
- ✅ Input validation on all endpoints
- ✅ Timeout protection for all API calls
- ✅ Rate limiting warnings implemented

---

## 📈 Scaling & Limits

### Vercel Free Tier Limits
- Deployments: Unlimited
- Function invocations: 1,000,000/month
- Execution time: 10 seconds per function (Pro: 60s)
- Bandwidth: 100GB/month

### API Provider Limits
**OpenRouter:** See [pricing page](https://openrouter.ai/pricing)
**Groq:** See [console](https://console.groq.com)

**Note:** For production use, upgrade API provider plan for higher limits

---

## 🔄 Continuous Deployment

### Automatic Deployments
1. Every push to `main` branch → Auto-deploys
2. Pull requests → Preview deployments
3. Failed builds → Notification sent

### Rollback (if needed)
1. Vercel Dashboard → Deployments
2. Find previous successful deployment
3. Click **...** menu → **Promote to Production**

---

## 💡 Best Practices

### Frontend
- Always use HTTPS (Vercel automatic)
- Test with slow 3G to ensure UX
- Clear error messages for users

### Backend
- Monitor function execution time
- Set up error alerts
- Regular log review

### API Calls
- Retry on transient failures ✅ (implemented)
- Graceful error handling ✅ (implemented)
- Request timeouts ✅ (implemented)
- Proper caching headers ✅ (implemented)

---

## 🆘 Getting Help

### Vercel Support
- [docs.vercel.com](https://docs.vercel.com)
- [vercel.com/support](https://vercel.com/support)

### OpenRouter Support
- [openrouter.ai/docs](https://openrouter.ai/docs)
- Email support available

### Groq Support
- [groq.com/docs](https://groq.com/docs)
- Community Slack

---

## ✨ Post-Deployment Steps

1. **Monitor Logs** (first 24 hours)
   - Check for recurring errors
   - Monitor response times

2. **User Testing**
   - Test with sample reviews
   - Verify English/Arabic toggle
   - Check mobile responsiveness

3. **Feedback Collection**
   - Monitor user feedback
   - Track error rates
   - Note common issues

4. **Iterate**
   - Fix any discovered issues
   - Deploy updates via normal flow
   - Document lessons learned

---

## 📋 Example Environment Variables

```bash
# .env.local (for local development - DON'T COMMIT!)
OPENROUTER_API_KEY=sk-or-2024...
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Vercel Environment Variables (set in dashboard)
OPENROUTER_API_KEY=sk-or-2024...
NEXT_PUBLIC_SITE_URL=https://moms-verdict.vercel.app
```

---

**🍼 Your Moms Verdict Engine is production-ready and deployed! 🎉**

For issues or questions, check the troubleshooting section above or contact your hosting provider.
