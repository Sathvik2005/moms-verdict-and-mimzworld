# 🚀 Quick Start - Moms Verdict Engine

## Get Running in 5 Minutes

### 1. Setup Environment

```bash
cd moms-verdict-engine
npm install
cp .env.example .env.local
```

### 2. Add API Key

Edit `.env.local`:

**Option A: OpenRouter (Recommended)**
```env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Option B: Groq (Faster)**
```env
GROQ_API_KEY=gsk_your-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Get free keys:
- [OpenRouter API Key](https://openrouter.ai) (free tier available)
- [Groq API Key](https://groq.com) (free tier available)

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

```
http://localhost:3000
```

### 5. Try It!

1. **Paste reviews:**
   - Copy 5-10 customer reviews (English, Arabic, or mixed)
   - Paste into form

2. **Generate verdict:**
   - Click "Generate Verdict"
   - Wait 3-10 seconds

3. **View results:**
   - See verdict (positive/mixed/negative)
   - Check confidence score
   - Read pros/cons with evidence
   - Toggle language (EN/AR)

---

## Next Steps

### Test Evaluation Framework

```bash
# In another terminal
curl -X POST http://localhost:3000/api/eval
```

### Generate Sample Reviews

```bash
npm run generate-reviews "baby blanket" 100
```

### API Integration

```bash
curl -X POST http://localhost:3000/api/verdict \
  -H "Content-Type: application/json" \
  -d '{
    "reviews": [
      "Very soft and gentle",
      "Not worth the price",
      "Perfect for sensitive skin"
    ]
  }'
```

### Deploy to Production

See [DEPLOYMENT.md](DEPLOYMENT.md)

---

## File Structure

```
moms-verdict-engine/
├── app/
│   ├── api/verdict/route.ts      ← Main API
│   ├── api/eval/route.ts         ← Tests
│   ├── components/               ← UI Components
│   └── page.tsx                  ← Home page
├── lib/
│   ├── schemas.ts                ← Data validation
│   ├── prompts.ts                ← LLM prompts
│   └── inference.ts              ← API client
├── data/
│   └── reviews.json              ← Sample data
├── evals/
│   └── test_cases.json           ← Tests
├── scripts/
│   └── generate-reviews.mjs      ← Data generator
└── README.md                     ← Full docs
```

---

## Key Features

- ✅ Multilingual (English + Arabic)
- ✅ Evidence-based analysis
- ✅ Contradiction detection
- ✅ Confidence scoring
- ✅ Type-safe (TypeScript + Zod)
- ✅ 10+ test cases included
- ✅ Production-ready

---

## Troubleshooting

**"API key not found"**
- ✅ Check `.env.local` file
- ✅ Ensure key is correct
- ✅ Restart dev server: `Ctrl+C` then `npm run dev`

**"Timeout or slow response"**
- ✅ First request is slower (cold start)
- ✅ Try with fewer reviews
- ✅ Use Groq for faster inference

**"JSON parse error"**
- ✅ Check API provider status
- ✅ Try with different reviews
- ✅ Check browser console for details

---

## Example Reviews to Try

### Positive
```
"Very soft and gentle on my baby's sensitive skin. No rashes."
"Excellent quality, still looks new after 50+ washes."
"Best purchase for my baby with eczema."
"Worth every penny, my daughter loves it."
```

### Negative
```
"Fell apart after just a few washes."
"Not worth the price, better options available."
"My baby developed a rash from this."
"Stitching is weak and started coming loose."
```

### Arabic
```
"ناعم جداً وآمن على جلد طفلي الحساس"
"منتج ممتاز جودة عالية جداً"
"لطيف جداً لكن السعر غالي"
```

---

## What Happens Behind the Scenes

1. **Filter** → Remove noise and spam
2. **Select** → Choose representative reviews
3. **Analyze** → Generate structured verdict
4. **Validate** → Check for hallucinations
5. **Format** → Create EN + AR output
6. **Display** → Show in beautiful UI

All in 3-10 seconds! ⚡

---

## Learn More

- [Full README](README.md) - Complete documentation
- [Architecture](ARCHITECTURE.md) - Technical deep dive
- [Deployment](DEPLOYMENT.md) - Deploy to production
- [Code Docs](app/api/verdict/route.ts) - Implementation details

---

## API Reference

### POST /api/verdict

**Request:**
```json
{
  "reviews": ["review 1", "review 2"],
  "productName": "optional"
}
```

**Response:**
```json
{
  "english": {
    "verdict": "positive|mixed|negative",
    "confidence": 0.85,
    "pros": [{"point": "...", "evidence": "..."}],
    "cons": [...],
    "safety_concerns": [...],
    "contradictions": [...],
    "recommendation": {...},
    "uncertainty_note": "..."
  },
  "arabic": { ... },
  "meta": { ... }
}
```

---

## Pro Tips

1. **Use 5-10 reviews** for best results
2. **Mix sentiments** (positive, negative, neutral)
3. **Include Arabic** reviews for better multilingual output
4. **Use Groq** for fastest inference
5. **Copy JSON** to integrate with other tools

---

## Performance

- API response: 3-10 seconds
- UI renders instantly
- Confidence scores calibrated
- Handles 100+ reviews efficiently

---

**Ready to transform reviews into trusted verdicts?** 🧠

Start at [http://localhost:3000](http://localhost:3000)
