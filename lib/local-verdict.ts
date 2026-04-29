import { buildAspectAnalysis } from "@/lib/aspects";
import { extractQuote } from "@/lib/inference";
import { VerdictResponseSchema, type VerdictResponse, type VoiceReview } from "@/lib/schemas";

const POSITIVE_HINTS = [
  "soft",
  "gentle",
  "comfortable",
  "love",
  "loved",
  "great",
  "excellent",
  "amazing",
  "perfect",
  "safe",
  "durable",
  "worth",
  "helpful",
  "easy",
];

const NEGATIVE_HINTS = [
  "rough",
  "scratchy",
  "itchy",
  "bad",
  "terrible",
  "poor",
  "awful",
  "worst",
  "issue",
  "problem",
  "broke",
  "broken",
  "rash",
  "irritation",
  "allergic",
  "expensive",
  "overpriced",
  "damaged",
  "weak",
];

const SAFETY_HINTS = ["rash", "irritation", "allergic", "dermatitis", "chemical", "hurt", "burn"];

function scoreText(text: string): number {
  const lower = text.toLowerCase();
  const positiveScore = POSITIVE_HINTS.reduce((score, hint) => score + (lower.includes(hint) ? 1 : 0), 0);
  const negativeScore = NEGATIVE_HINTS.reduce((score, hint) => score + (lower.includes(hint) ? 1 : 0), 0);
  return positiveScore - negativeScore;
}

function cleanReview(review: string): string {
  return review.trim().replace(/\s+/g, " ");
}

function classifyReviews(reviews: string[]) {
  const scored = reviews.map((review) => ({ review: cleanReview(review), score: scoreText(review) }));
  return {
    positives: scored.filter((item) => item.score > 0),
    negatives: scored.filter((item) => item.score < 0),
    neutral: scored.filter((item) => item.score === 0),
  };
}

function buildRecommendation(verdict: "positive" | "mixed" | "negative" | null, confidence: number) {
  if (verdict === "positive") {
    return {
      decision: "yes" as const,
      reason: confidence > 0.7 ? "Local analysis found mostly positive feedback with limited concern signals." : "Local analysis leans positive, but confidence is moderate.",
    };
  }

  if (verdict === "negative") {
    return {
      decision: "no" as const,
      reason: "Local analysis found more negative than positive feedback, so caution is advised.",
    };
  }

  return {
    decision: "depends" as const,
    reason: "Local analysis found mixed signals, so the recommendation depends on your priorities.",
  };
}

function buildSpokenSummary(verdict: "positive" | "mixed" | "negative" | null, safetyCount: number) {
  if (verdict === "positive") {
    return {
      english: safetyCount
        ? "The reviews are mostly positive, but there are a few safety-related concerns to check first."
        : "The reviews are mostly positive, so this looks like a reassuring choice.",
      arabic: safetyCount
        ? "الآراء إيجابية غالباً، لكن هناك بعض ملاحظات السلامة التي يجب التحقق منها أولاً."
        : "الآراء إيجابية غالباً، ويبدو أنه خيار مطمئن.",
    };
  }

  if (verdict === "negative") {
    return {
      english: "The reviews lean negative, so caution is the safer choice here.",
      arabic: "الآراء تميل إلى السلبية، لذا فالحذر هو الخيار الأكثر أماناً هنا.",
    };
  }

  return {
    english: "The reviews are mixed, so the product may fit some families better than others.",
    arabic: "الآراء مختلطة، لذلك قد يناسب المنتج بعض العائلات أكثر من غيرها.",
  };
}

function buildEntryPoint(review: string, label: string) {
  const quote = extractQuote(review);
  return {
    point: label,
    evidence: quote,
  };
}

export function buildLocalVerdictResponse(reviews: string[], productName?: string): VerdictResponse {
  const normalizedReviews = reviews.map(cleanReview).filter(Boolean);
  const { positives, negatives, neutral } = classifyReviews(normalizedReviews);
  const totalSignals = positives.length + negatives.length;
  const safetyReviews = normalizedReviews.filter((review) => SAFETY_HINTS.some((hint) => review.toLowerCase().includes(hint)));

  let verdict: "positive" | "mixed" | "negative" | null = null;
  if (totalSignals === 0) {
    verdict = null;
  } else if (positives.length > 0 && negatives.length === 0) {
    verdict = "positive";
  } else if (negatives.length > 0 && positives.length === 0) {
    verdict = "negative";
  } else if (safetyReviews.length > 0 && negatives.length >= positives.length) {
    verdict = "negative";
  } else if (negatives.length >= positives.length + 2) {
    verdict = "negative";
  } else if (positives.length >= negatives.length + 2) {
    verdict = "positive";
  } else {
    verdict = "mixed";
  }

  const confidence = verdict === null
    ? 0
    : Math.max(0.28, Math.min(0.78, 0.38 + Math.min(0.16, totalSignals * 0.05) + Math.min(0.18, Math.abs(positives.length - negatives.length) * 0.05)));

  const title = productName ? `${productName}` : "the product";
  const pros = positives.slice(0, 3).map((item) => buildEntryPoint(item.review, `Positive feedback about ${title}`));
  const cons = negatives.slice(0, 3).map((item) => buildEntryPoint(item.review, `Negative feedback about ${title}`));
  const safety_concerns = safetyReviews.slice(0, 3).map((review) => ({
    issue: "Safety-related concern mentioned in the reviews",
    evidence: extractQuote(review),
  }));

  const aspect_analysis = buildAspectAnalysis(normalizedReviews);
  const spoken_summary = buildSpokenSummary(verdict, safety_concerns.length);
  const recommendation = buildRecommendation(verdict, confidence);

  const response = VerdictResponseSchema.parse({
    english: {
      verdict,
      confidence,
      pros,
      cons,
      safety_concerns,
      contradictions:
        pros.length > 0 && cons.length > 0
          ? ["The reviews contain both positive and negative experiences."]
          : [],
      recommendation,
      uncertainty_note:
        verdict === null
          ? "Insufficient meaningful reviews for a local verdict."
          : "Local fallback used because the API was unavailable or quota-limited.",
    },
    arabic: {
      verdict: verdict === null ? null : verdict === "positive" ? "إيجابي" : verdict === "negative" ? "سلبي" : "مختلط",
      confidence,
      pros: pros.map((item) => ({ point: item.point, evidence: item.evidence })),
      cons: cons.map((item) => ({ point: item.point, evidence: item.evidence })),
      safety_concerns,
      contradictions:
        pros.length > 0 && cons.length > 0
          ? ["توجد تجارب إيجابية وسلبية في المراجعات."]
          : [],
      recommendation: {
        decision: recommendation.decision === "yes" ? "نعم" : recommendation.decision === "no" ? "لا" : "يعتمد",
        reason:
          verdict === "positive"
            ? "الآراء المحلية تميل إلى الإيجابية مع بعض الملاحظات البسيطة."
            : verdict === "negative"
            ? "الآراء المحلية تميل إلى السلبية، لذا يُنصح بالحذر."
            : "الآراء المحلية مختلطة، لذا يعتمد القرار على أولوياتك.",
      },
      uncertainty_note:
        verdict === null
          ? "لا توجد مراجعات كافية لإصدار حكم محلي موثوق."
          : "تم استخدام تحليل محلي عند تعذر الاتصال بمزود الذكاء الاصطناعي.",
    },
    spoken_summary,
    aspect_analysis,
    meta: {
      input_quality: verdict === null ? "low" : totalSignals >= 4 ? "high" : "medium",
      notes: "Local fallback verdict generated because the provider quota or API was unavailable.",
    },
  });

  return response;
}

export function buildLocalVoiceExtraction(transcript: string): { reviews: VoiceReview[]; notes: string } {
  const fragments = transcript
    .split(/(?:\.|\!|\?|\n|\bbut\b|\band\b)/i)
    .map((fragment) => cleanReview(fragment))
    .filter((fragment) => fragment.length > 12);

  const reviews = (fragments.length > 0 ? fragments : [cleanReview(transcript)])
    .slice(0, 5)
    .map((review) => {
      const score = scoreText(review);
      return {
        review,
        sentiment: score > 0 ? ("positive" as const) : score < 0 ? ("negative" as const) : ("neutral" as const),
        confidence: Math.max(0.25, Math.min(0.9, 0.45 + Math.abs(score) * 0.08)),
      } satisfies VoiceReview;
    });

  return {
    reviews,
    notes: reviews.length ? "Local transcript extraction used because the provider was unavailable." : "No usable product-related content found.",
  };
}