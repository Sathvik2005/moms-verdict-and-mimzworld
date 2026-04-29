# Moms Verdict — Voice-First Multilingual AI Review Intelligence

A production-ready AI system that converts real moms’ spoken experiences into structured, trustworthy product insights in English and Arabic.
**Grounded Review Intelligence System**

Transform messy, contradictory product reviews into structured, evidence-based verdicts that moms trust. Multilingual support (English & Arabic) with confidence scores and comprehensive analysis.

The app also supports a voice-first flow: speak naturally, transcribe, extract review signals with Groq, and hear a calm spoken reply while the same structured verdict drives the UI.

Built for Mumzworld to bridge the gap between raw, emotional feedback and confident purchase decisions.
---

## 🎯 Core Idea

**Moms trust real experiences, not product descriptions.**

This system converts 50–200 messy, contradictory reviews into a structured "Moms Verdict" with:
- ✅ Evidence-based analysis
- ✅ Explicit contradiction detection
- ✅ Safety concern extraction
- ✅ Confidence scoring
- ✅ Natural multilingual output (English + Arabic)

---

## 🏗️ System Architecture

```
Input: Reviews (50–200)
   ↓
Chunking & Filtering
   ↓
Embedding & Retrieval (Top-K relevant reviews)
   ↓
LLM Analyzer (Context-engineered prompt)
   ↓
Structured JSON Output (Zod validation)
   ↓
EN + AR formatter
   ↓
UI (cards + confidence + evidence)
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- API key from [OpenRouter](https://openrouter.ai) or [Groq](https://groq.com)

### Installation

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your API key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📊 Features

✅ **Grounded Output** - Every claim backed by evidence  
✅ **Contradiction Detection** - Explicitly identifies conflicting opinions  
✅ **Multilingual** - Natural English + Arabic (not literal translation)  
✅ **Confidence Scoring** - 0-1 scale based on consistency & volume  
✅ **Safety Extraction** - Identifies potential safety concerns  
✅ **Voice-First Mode** - Speech input, transcript review, calm spoken reply  
✅ **Evidence Quotes** - Short quotes (≤12 words) from reviews  
✅ **Zod Validation** - Type-safe, runtime validated  
✅ **Evaluation Framework** - 10+ test cases included  
✅ **Failure Handling** - Graceful degradation for noisy input  

---

## 📦 Project Structure

```
moms-verdict-engine/
├── app/
│   ├── api/
│   │   ├── verdict/route.ts      # Main verdict endpoint
│   │   └── eval/route.ts         # Evaluation endpoint
│   ├── components/
│   │   ├── VerdictDisplay.tsx    # Display component
│   │   └── ReviewInput.tsx       # Input form
│   └── page.tsx                   # Home page
├── lib/
│   ├── schemas.ts                 # Zod schemas
│   ├── prompts.ts                 # All LLM prompts
│   └── inference.ts               # API client
├── data/
│   └── reviews.json               # Sample dataset
├── evals/
│   └── test_cases.json            # Test suite
└── README.md
```

---

## 🔧 API Endpoints

### POST /api/verdict
Generate verdict from reviews.

**Request:**
```json
{
  "reviews": [
    "Very soft and gentle...",
    "Material feels cheap..."
  ]
}
```

### POST /api/voice-process
Process a transcript from the microphone flow, extract review-grade signals, generate the verdict, and return the calm spoken summary used for text-to-speech.

**Response:**
```json
{
  "english": {
    "verdict": "positive|mixed|negative",
    "confidence": 0.85,
    "pros": [...],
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

### GET /api/verdict
Returns example verdict.

### POST /api/eval
Run evaluation test suite.

### GET /api/eval
Get test cases.

---

## 🌍 Multilingual Support

**Key Principle**: Generate native-quality verdicts, don't translate.

### Arabic Quality

❌ **Avoid**: Literal translation
✅ **Prefer**: Culturally adapted tone

Example:
- **EN**: "Good for sensitive skin"
- **AR** (natural): "مناسب جداً للبشرة الحساسة والملتهبة"

---

## 📈 Confidence Scoring

**Decreases if:**
- Reviews inconsistent
- Few reviews on topic
- High noise level

**Increases if:**
- Consistent themes
- Large sample
- Specific feedback

---

## 🧪 Test Suite

10+ test cases covering:
- All positive/negative reviews
- Mixed contradictions
- Random noise
- Empty input
- Safety concerns
- Multilingual inputs
- Failure modes

Run:
```bash
curl -X POST http://localhost:3000/api/eval
```

---

## 🔥 Why This Matters

| Aspect | Why |
|--------|-----|
| Grounded | Evidence-backed reduces hallucinations |
| Structured | Machine-readable, validated |
| Multilingual | Native quality > translation |
| Contradiction-aware | Shows balanced perspective |
| Confidence-scored | Honest about uncertainty |

---

## 🚢 Deployment

### Vercel

```bash
vercel deploy
```

Set environment variables:
- `OPENROUTER_API_KEY` or `GROQ_API_KEY`
- `NEXT_PUBLIC_SITE_URL`

---

## 📚 Tech Stack

- **Next.js** - React framework
- **Zod** - TypeScript validation
- **OpenRouter** - Multi-model API access
- **Groq** - Fast inference
- **Tailwind** - Styling

---

## 🎓 Prompt Architecture

### 4-Stage Pipeline

1. **Filter & Clean** - Remove noise
2. **Retrieval** - Select representative reviews
3. **Core Analysis** - Generate structured verdict
4. **Self-Validation** - Check for hallucinations

Plus:
- English refinement for readability
- Arabic naturalization for cultural fit

---

## ⚠️ Failure Mode

**Input**: `["asdf random", "😂😂😂"]`

**Output**:
```json
{
  "verdict": null,
  "confidence": 0,
  "uncertainty_note": "Insufficient meaningful reviews"
}
```

Explicit failure handling prevents hallucinations and builds trust.

---

## 🛠️ Environment Setup

```bash
# .env.local
OPENROUTER_API_KEY=your_key_here
# OR
GROQ_API_KEY=your_key_here

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📖 Usage Examples

### Web UI
1. Paste 5-10+ reviews
2. Click "Generate Verdict"
3. View in English or Arabic
4. Toggle evidence
5. Copy JSON

### API Call
```bash
curl -X POST http://localhost:3000/api/verdict \
  -H "Content-Type: application/json" \
  -d '{"reviews":["Great product","Not good"]}'
```

---

## 🎯 Production Checklist

- ✅ Type-safe (TypeScript + Zod)
- ✅ Validated outputs
- ✅ Error handling
- ✅ Test coverage
- ✅ Deployment-ready
- ✅ API documented
- ✅ UI polished
- ✅ Multilingual

---

## 📝 License

MIT

---

Built with Next.js, TypeScript, Zod, and AI-powered grounding. 🚀
