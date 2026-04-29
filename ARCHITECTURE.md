# 🧠 Moms Verdict Engine - Technical Architecture

## System Overview

The Moms Verdict Engine is a production-grade AI system that transforms product reviews into structured, evidence-based verdicts using multi-stage prompt engineering and AI-powered analysis.

---

## 🏗️ Core Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interface (React)                   │
│              VerdictDisplay + ReviewInput                   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│              Next.js API Routes (TypeScript)                │
│         POST /api/verdict  │  GET /api/eval                 │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│          Inference Engine (lib/inference.ts)                │
│    Groq API / OpenRouter with Prompt Management             │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│           Multi-Stage Pipeline (lib/prompts.ts)             │
│  1. Filter  │ 2. Retrieve  │ 3. Analyze  │ 4. Validate     │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│         Structured Output (Zod Schemas)                     │
│      Validation + Type Safety (lib/schemas.ts)              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Key Components

### 1. Frontend Layer

**Files:**
- `app/page.tsx` - Main application page
- `app/components/ReviewInput.tsx` - Review input form
- `app/components/VerdictDisplay.tsx` - Verdict display component

**Features:**
- React hooks for state management
- Tailwind CSS styling
- Real-time feedback
- Multilingual display (EN/AR toggle)
- Evidence quote toggling

### 2. API Layer

**Files:**
- `app/api/verdict/route.ts` - Verdict generation endpoint
- `app/api/eval/route.ts` - Evaluation framework endpoint

**Endpoints:**
```
POST   /api/verdict     Generate verdict from reviews
GET    /api/verdict     Get example verdict
POST   /api/eval        Run evaluation suite
GET    /api/eval        Get test cases
```

### 3. Inference Engine

**File:** `lib/inference.ts`

**Functions:**
- `callInferenceAPI()` - Main LLM call handler
- `callGroq()` - Groq-specific implementation
- `callOpenRouter()` - OpenRouter-specific implementation
- `parseJSONResponse()` - Safe JSON parsing
- `formatReviewsForPrompt()` - Format reviews for injection
- `extractQuote()` - Extract 12-word quotes

**Features:**
- Multi-provider support (Groq, OpenRouter)
- Error handling and retries
- Response parsing with validation
- Evidence extraction

### 4. Prompt Engineering

**File:** `lib/prompts.ts`

**Prompts:**
1. **Master System Prompt** - Main instruction
2. **User Prompt Template** - Input format
3. **Filter Prompt** - Remove noise
4. **Retrieval Prompt** - Select reviews
5. **Validation Prompt** - Self-check
6. **English Refinement** - Improve readability
7. **Arabic Naturalization** - Native output
8. **Language Detection** - Identify language
9. **Normalization** - Convert to English

### 5. Schema & Validation

**File:** `lib/schemas.ts`

**Schemas:**
```typescript
ProConSchema         // Pro/con points with evidence
SafetyConcernSchema  // Safety issue + evidence
RecommendationSchema // Decision + reason
EnglishVerdictSchema // Complete English verdict
ArabicVerdictSchema  // Complete Arabic verdict
VerdictResponseSchema // Full API response
VerdictRequestSchema  // API request format
```

**Types:**
- Type-safe exports for all schemas
- Runtime validation with Zod
- Full TypeScript support

---

## 🔄 Data Flow

### Request Flow

```
1. User Input
   └─→ ReviewInput component
       └─→ POST /api/verdict
           └─→ VerdictRequestSchema validation
               └─→ Inference Engine call
                   └─→ LLM processing
                       └─→ Response parsing
                           └─→ VerdictResponseSchema validation
                               └─→ JSON response
                                   └─→ UI display
```

### Verdict Generation Pipeline

```
Raw Reviews
    │
    ├─→ Filter & Clean
    │   Remove noise, spam, irrelevant content
    │
    ├─→ Retrieval & Selection
    │   Choose top-K diverse reviews
    │
    ├─→ Core Analysis
    │   Generate structured verdict with:
    │   - Pros/Cons extraction
    │   - Safety concern identification
    │   - Contradiction detection
    │   - Confidence calibration
    │
    ├─→ Self-Validation
    │   Check for hallucinations
    │   Verify evidence presence
    │
    ├─→ English Refinement
    │   Improve readability
    │   Ensure clarity
    │
    ├─→ Arabic Naturalization
    │   Rewrite for cultural fit
    │   Avoid literal translation
    │
    └─→ Structured Output
        Valid JSON with English + Arabic
```

---

## 🎓 Prompt Engineering Strategy

### Multi-Stage Approach

Instead of one massive prompt:
```
❌ Single Prompt (error-prone, hallucination-prone)
✅ 4-Stage Pipeline (controlled, grounded, validated)
```

### Stage 1: Filter & Clean

**Goal:** Remove noise
**Output:** Array of clean reviews

```
"asdf" → REMOVED
"😂😂😂" → REMOVED
"This is great" → KEPT
```

### Stage 2: Retrieval

**Goal:** Select representative reviews
**Output:** Top-K diverse reviews

Criteria:
- Cover positive & negative opinions
- Include contradictions
- Include safety mentions
- Avoid redundancy

### Stage 3: Core Analysis

**Goal:** Generate structured verdict
**Output:** Complete verdict with evidence

**Rules Enforced:**
- Grounding (only use provided reviews)
- Evidence (max 12 words per quote)
- Contradiction handling
- Confidence calibration
- No hallucination

### Stage 4: Validation

**Goal:** Self-check output
**Output:** Valid JSON or errors

Checks:
- JSON validity
- Evidence presence
- Hallucination detection
- Field completeness

### Stage 5: English + Arabic

**English Refinement:**
- Improve readability
- Enhance clarity
- No new information

**Arabic Naturalization:**
- Adapt tone for GCC mothers
- Culturally appropriate phrasing
- No literal translation
- Same semantic meaning

---

## 🔐 Safety & Validation

### Input Validation

```typescript
VerdictRequestSchema.parse(body)
// Ensures:
// - reviews: string[]
// - reviews.length >= 1
// - productName?: string (optional)
```

### Output Validation

```typescript
VerdictResponseSchema.parse(response)
// Ensures:
// - Valid structure
// - Correct types
// - No missing fields
// - Confidence in [0, 1]
```

### Error Handling

```
API Error
    ├─→ Try/catch block
    ├─→ Detailed logging
    ├─→ User-friendly response
    └─→ Graceful degradation
```

### Failure Modes

**Empty Input:**
```json
{
  "verdict": null,
  "confidence": 0,
  "uncertainty_note": "Insufficient meaningful reviews"
}
```

**Noisy Input:**
```json
{
  "confidence": 0.1,
  "uncertainty_note": "Low input quality detected"
}
```

---

## 📊 Evaluation Framework

**File:** `evals/test_cases.json`

### Test Suite Structure

```
{
  "name": "Test name",
  "input": ["review 1", "review 2"],
  "expected": "positive|mixed|negative|fail|low_confidence",
  "description": "what this tests"
}
```

### Test Categories

1. **Classification**: Positive/Negative/Mixed
2. **Edge Cases**: Empty, Noise, Ambiguous
3. **Multilingual**: EN, AR, Mixed
4. **Failure Modes**: Invalid input
5. **Quality**: High-quality, Low-quality

### Evaluation Metrics

```
✅ JSON validity
✅ Verdict correctness
✅ Confidence reasonableness
✅ Evidence presence
✅ No hallucination
```

---

## 🌍 Multilingual Architecture

### Language Detection

```
Input (EN/AR/Mixed)
    ↓
Language Detection
    ├─→ English
    ├─→ Arabic
    └─→ Mixed

Result: language code
```

### Normalization Pipeline

```
Arabic Input
    ↓
Translate to English
    ↓
Analyze in English
    ↓
Generate English verdict
    ↓
Rewrite as native Arabic
```

**Why?**
- English as "pivot language" for analysis
- Prevents translation errors
- Ensures consistent logic
- Separate generation for each language

### Arabic Quality Control

**Avoid:**
- Literal word-for-word translation
- Robotic phrasing
- Direct English structure
- Formal/academic tone

**Prefer:**
- Conversational, warm tone
- Culturally appropriate phrases
- Natural Arabic flow
- Mother-to-mother voice

---

## 🚀 Performance Considerations

### Inference Speed

- **Groq**: ~3-5 seconds (LPU inference)
- **OpenRouter Llama**: ~5-10 seconds
- **OpenRouter Mixtral**: ~8-15 seconds

### Token Usage

Typical request:
- System prompt: ~500 tokens
- User prompt: ~1,000 tokens
- Response: ~800 tokens
- **Total: ~2,300 tokens**

### Cost Estimates

- OpenRouter: ~$0.005 per request
- Groq: ~$0.0001 per request (free tier available)

### Scaling

API runs as Next.js serverless functions:
- Auto-scaling on Vercel
- No cold start penalty (Node.js)
- 60-second timeout (sufficient)

---

## 🔧 Configuration Options

### Model Selection

```typescript
// Use different models
callInferenceAPI(system, user, {
  model: "meta-llama/llama-3.1-70b-versatile",
  temperature: 0.7,
  maxTokens: 2048,
  provider: "openrouter"
})
```

Available Models:
- `meta-llama/llama-3.1-70b-versatile`
- `meta-llama/llama-3.1-8b-instruct`
- `mistralai/mixtral-8x7b-instruct`
- `qwen/qwen-2-72b-instruct`

### Temperature Tuning

- **0.3-0.5**: Consistent, factual (recommended)
- **0.7-0.8**: Balanced
- **0.9-1.0**: Creative, varied

---

## 📈 Monitoring & Debugging

### Logging

```typescript
console.error("Inference API error:", error);
```

### Debug Info

- Request/response pairs
- Token usage
- Model selection
- Processing time
- Validation errors

### Metrics to Track

- Success rate
- Average confidence score
- Processing time
- Token efficiency
- Cost per request

---

## 🔄 Update & Iteration

### Prompt Tuning

1. Identify failure case
2. Update relevant prompt
3. Re-test with eval suite
4. Measure improvement
5. Deploy

### Schema Updates

```typescript
// Add new field to schema
export const VerdictSchema = z.object({
  // ... existing fields
  new_field: z.string() // Added
});
```

### Test Addition

```json
{
  "name": "New test",
  "input": [...],
  "expected": "positive",
  "description": "What we're testing"
}
```

---

## 📚 Technology Stack Rationale

| Technology | Why | Alternative |
|------------|-----|-------------|
| Next.js | Type-safe, serverless, fast | Express + React |
| TypeScript | Catches errors early | JavaScript |
| Zod | Runtime validation | TypeScript only |
| Tailwind | Utility-first, responsive | Bootstrap |
| OpenRouter | Multi-model, cost-effective | OpenAI only |
| Groq | Fastest inference | Other LPU providers |

---

## 🎯 Future Enhancements

- [ ] Caching layer for repeated products
- [ ] Vector embeddings for semantic search
- [ ] Fine-tuned models for domain-specific analysis
- [ ] Sentiment analysis visualization
- [ ] Historical tracking
- [ ] A/B testing framework
- [ ] Custom prompt templates
- [ ] Multi-product comparison

---

## 📞 Support & Documentation

**Docs:**
- README.md - Quick start
- ARCHITECTURE.md - This file
- Code comments - Implementation details
- Schemas - Data structure reference

**Examples:**
- `data/reviews.json` - Sample dataset
- `evals/test_cases.json` - Test examples
- `app/api/verdict/route.ts` - API usage

---

**Built with production-grade engineering practices** ⭐
