import type { AspectAnalysis } from "@/lib/schemas";

type AspectDefinition = {
  aspect: string;
  aspect_ar: string;
  positive: string[];
  negative: string[];
  positiveSummary: string;
  positiveSummaryAr: string;
  negativeSummary: string;
  negativeSummaryAr: string;
  mixedSummary: string;
  mixedSummaryAr: string;
};

const ASPECTS: AspectDefinition[] = [
  {
    aspect: "comfort",
    aspect_ar: "الراحة",
    positive: ["soft", "gentle", "comfortable", "cozy", "smooth"],
    negative: ["rough", "scratchy", "hard", "itchy", "uncomfortable"],
    positiveSummary: "Moms describe it as soft and comfortable.",
    positiveSummaryAr: "تصفه الأمهات بأنه ناعم ومريح.",
    negativeSummary: "Moms say the product feels rough or uncomfortable.",
    negativeSummaryAr: "تذكر الأمهات أن المنتج يبدو خشناً أو غير مريح.",
    mixedSummary: "Comfort feedback is split between softness and roughness.",
    mixedSummaryAr: "الآراء منقسمة بين النعومة والخشونة.",
  },
  {
    aspect: "safety",
    aspect_ar: "السلامة",
    positive: ["safe", "sensitive skin", "hypoallergenic", "gentle", "non-toxic"],
    negative: ["rash", "irritation", "allergic", "dermatitis", "chemical", "hurt"],
    positiveSummary: "Safety feedback is mostly reassuring.",
    positiveSummaryAr: "ملاحظات السلامة مطمئنة غالباً.",
    negativeSummary: "Safety concerns show up in the reviews.",
    negativeSummaryAr: "تظهر في المراجعات ملاحظات سلامة مقلقة.",
    mixedSummary: "Safety reactions are mixed across families.",
    mixedSummaryAr: "تتباين آراء السلامة بين العائلات.",
  },
  {
    aspect: "durability",
    aspect_ar: "المتانة",
    positive: ["durable", "lasting", "holds up", "strong", "sturdy", "quality"],
    negative: ["fell apart", "broke", "weak", "loose", "tear", "wore out"],
    positiveSummary: "Durability looks solid in the positive reviews.",
    positiveSummaryAr: "تبدو المتانة جيدة في المراجعات الإيجابية.",
    negativeSummary: "Durability concerns appear repeatedly.",
    negativeSummaryAr: "تتكرر مخاوف المتانة في المراجعات.",
    mixedSummary: "Durability is one of the main tradeoffs.",
    mixedSummaryAr: "المتانة من أبرز نقاط القوة والضعف معاً.",
  },
  {
    aspect: "price",
    aspect_ar: "السعر",
    positive: ["worth", "value", "affordable", "fair price", "deal"],
    negative: ["expensive", "overpriced", "costly", "pricey", "not worth"],
    positiveSummary: "Value for money is considered good by some reviewers.",
    positiveSummaryAr: "يرى بعض المراجعين أن القيمة مقابل السعر جيدة.",
    negativeSummary: "Many reviewers feel the product is overpriced.",
    negativeSummaryAr: "يرى كثير من المراجعين أن المنتج غالٍ أكثر من اللازم.",
    mixedSummary: "Price is a clear tradeoff in the feedback.",
    mixedSummaryAr: "السعر يظهر كعامل مهم ومتباين في الآراء.",
  },
  {
    aspect: "ease_of_use",
    aspect_ar: "سهولة الاستخدام",
    positive: ["easy", "simple", "convenient", "quick", "straightforward"],
    negative: ["hard to use", "complicated", "annoying", "difficult", "tricky"],
    positiveSummary: "The product seems easy to use.",
    positiveSummaryAr: "يبدو المنتج سهل الاستخدام.",
    negativeSummary: "Some reviewers find it harder to use than expected.",
    negativeSummaryAr: "يجد بعض المراجعين أنه أصعب استخداماً من المتوقع.",
    mixedSummary: "Ease of use depends on the reviewer.",
    mixedSummaryAr: "سهولة الاستخدام تختلف حسب تجربة كل شخص.",
  },
  {
    aspect: "packaging",
    aspect_ar: "التغليف والشحن",
    positive: ["packaging", "shipped well", "arrived intact", "packed", "delivery"],
    negative: ["damaged", "broken", "late", "shipping", "leaked", "arrived damaged"],
    positiveSummary: "Packaging and delivery are mentioned positively.",
    positiveSummaryAr: "يأتي ذكر التغليف والتوصيل بشكل إيجابي.",
    negativeSummary: "Packaging or shipping issues appear in the reviews.",
    negativeSummaryAr: "تظهر في المراجعات مشكلات في التغليف أو الشحن.",
    mixedSummary: "Shipping quality is mixed.",
    mixedSummaryAr: "جودة الشحن مختلطة في الآراء.",
  },
  {
    aspect: "support",
    aspect_ar: "خدمة العملاء",
    positive: ["helpful", "responsive", "refund", "support", "customer service"],
    negative: ["ignored", "unhelpful", "no response", "refund issue", "bad service"],
    positiveSummary: "Customer support gets some positive mentions.",
    positiveSummaryAr: "تحصل خدمة العملاء على بعض الذكر الإيجابي.",
    negativeSummary: "Customer support is a pain point for some buyers.",
    negativeSummaryAr: "تشكل خدمة العملاء نقطة إزعاج لبعض المشترين.",
    mixedSummary: "Support experiences are mixed.",
    mixedSummaryAr: "تجارب الدعم متباينة.",
  },
];

const POSITIVE_HINTS = ["good", "great", "excellent", "love", "loved", "amazing", "nice", "best", "perfect"];
const NEGATIVE_HINTS = ["bad", "terrible", "poor", "hate", "hated", "awful", "worst", "disappointed", "issue"];

function countMatches(text: string, phrases: string[]): number {
  const lower = text.toLowerCase();
  return phrases.reduce((count, phrase) => (lower.includes(phrase) ? count + 1 : count), 0);
}

function buildEvidence(reviews: string[], positive: string[], negative: string[]): string {
  const allKeywords = [...positive, ...negative];
  const match = reviews.find((review) => {
    const lower = review.toLowerCase();
    return allKeywords.some((keyword) => lower.includes(keyword));
  });

  if (!match) {
    return reviews[0]?.trim() || "";
  }

  return match.trim().split(/\s+/).slice(0, 14).join(" ");
}

function buildSummary(definition: AspectDefinition, sentiment: AspectAnalysis["sentiment"]): { english: string; arabic: string } {
  if (sentiment === "positive") {
    return { english: definition.positiveSummary, arabic: definition.positiveSummaryAr };
  }

  if (sentiment === "negative") {
    return { english: definition.negativeSummary, arabic: definition.negativeSummaryAr };
  }

  if (sentiment === "mixed") {
    return { english: definition.mixedSummary, arabic: definition.mixedSummaryAr };
  }

  return {
    english: `The ${definition.aspect} signal is neutral.`,
    arabic: `إشارة ${definition.aspect_ar} محايدة.`,
  };
}

export function buildAspectAnalysis(reviews: string[]): AspectAnalysis[] {
  const scored = ASPECTS.map((definition) => {
    let positiveScore = 0;
    let negativeScore = 0;
    let mentions = 0;

    for (const review of reviews) {
      const lower = review.toLowerCase();
      const positiveHits = countMatches(lower, definition.positive);
      const negativeHits = countMatches(lower, definition.negative);
      const reviewSignal = positiveHits + negativeHits;

      if (reviewSignal === 0) {
        continue;
      }

      mentions += 1;
      positiveScore += positiveHits + countMatches(lower, POSITIVE_HINTS) * 0.25;
      negativeScore += negativeHits + countMatches(lower, NEGATIVE_HINTS) * 0.25;
    }

    if (mentions === 0) {
      return null;
    }

    const balance = positiveScore - negativeScore;
    const sentiment: AspectAnalysis["sentiment"] = balance > 0.6 ? "positive" : balance < -0.6 ? "negative" : Math.abs(balance) <= 0.3 ? "neutral" : "mixed";
    const confidence = Math.max(0.25, Math.min(0.98, 0.35 + Math.min(0.45, mentions * 0.08) + Math.min(0.18, Math.abs(balance) * 0.08)));
    const evidence = buildEvidence(reviews, definition.positive, definition.negative);
    const summary = buildSummary(definition, sentiment);

    return {
      aspect: definition.aspect,
      aspect_ar: definition.aspect_ar,
      sentiment,
      confidence: Number(confidence.toFixed(2)),
      evidence,
      summary: summary.english,
      summary_ar: summary.arabic,
      mentions,
    } satisfies AspectAnalysis;
  });

  return scored
    .filter((item): item is AspectAnalysis => item !== null)
    .sort((left, right) => right.confidence - left.confidence)
    .slice(0, 6);
}