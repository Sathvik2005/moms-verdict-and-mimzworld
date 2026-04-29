import { NextRequest, NextResponse } from "next/server";
import {
  VerdictRequestSchema,
  VerdictResponseSchema,
  VerdictResponse,
} from "@/lib/schemas";
import {
  MASTER_SYSTEM_PROMPT,
  USER_PROMPT_TEMPLATE,
} from "@/lib/prompts";
import {
  callInferenceAPI,
  parseJSONResponse,
  formatReviewsForPrompt,
} from "@/lib/inference";
import { buildSpokenSummary } from "@/lib/voice";
import { buildAspectAnalysis } from "@/lib/aspects";
import { buildLocalVerdictResponse } from "@/lib/local-verdict";

/**
 * POST /api/verdict
 * Main endpoint for generating Moms Verdict from reviews
 *
 * Request body:
 * {
 *   "reviews": ["review 1", "review 2", ...],
 *   "productName": "optional product name"
 * }
 *
 * Response: VerdictResponse with English and Arabic outputs
 */
export async function POST(request: NextRequest) {
  let validatedRequest: { reviews: string[]; productName?: string } | null = null;
  try {
    // Parse and validate request
    const body = await request.json();

    // If reviews are missing or empty, return a valid verdict response
    // with `verdict: null` and low input quality (no provider call).
    if (!Array.isArray(body.reviews) || body.reviews.length === 0) {
      const emptyResponse = {
        english: {
          verdict: null,
          confidence: 0,
          pros: [],
          cons: [],
          safety_concerns: [],
          contradictions: [],
          recommendation: { decision: 'depends', reason: 'Insufficient meaningful data' },
          uncertainty_note: 'Insufficient meaningful reviews',
        },
        arabic: {
          verdict: null,
          confidence: 0,
          pros: [],
          cons: [],
          safety_concerns: [],
          contradictions: [],
          recommendation: { decision: 'يعتمد', reason: 'لا توجد معلومات كافية' },
          uncertainty_note: 'لا توجد مراجعات مفيدة',
        },
        spoken_summary: {
          english: "There is not enough usable review detail to give a confident verdict.",
          arabic: "لا توجد مراجعات كافية لإعطاء حكم موثوق.",
        },
        aspect_analysis: [],
        meta: { input_quality: 'low', notes: 'Input contained insufficient or irrelevant data' },
      };

      // Validate shape before returning to ensure it matches schema
      const validatedEmpty = VerdictResponseSchema.parse(emptyResponse);
      return NextResponse.json(validatedEmpty, { status: 200 });
    }

    validatedRequest = VerdictRequestSchema.parse(body);
  const aspectAnalysis = buildAspectAnalysis(validatedRequest.reviews);

    // Format reviews for prompt injection
    const formattedReviews = formatReviewsForPrompt(validatedRequest.reviews);
    const productContext = validatedRequest.productName
      ? `Product name: ${validatedRequest.productName}\n\n`
      : "";
    const userPrompt = USER_PROMPT_TEMPLATE.replace(
      "{REVIEWS}",
      `${productContext}${formattedReviews}`
    );

    // Call inference API
    const useGroq = Boolean(process.env.GROQ_API_KEY);
    const response = await callInferenceAPI(
      MASTER_SYSTEM_PROMPT,
      userPrompt,
      {
        model: useGroq ? "llama-3.1-70b-versatile" : (process.env.OPENROUTER_MODEL || "gpt-3.5-turbo"),
        temperature: 0.7,
        maxTokens: 1200,
        provider: useGroq ? "groq" : "openrouter",
      }
    );

    // Parse and validate response
    const parsedResponse = parseJSONResponse(response) as {
      english: VerdictResponse["english"];
      arabic: VerdictResponse["arabic"];
      spoken_summary?: {
        english?: string;
        arabic?: string;
      };
      meta?: VerdictResponse["meta"];
    };

    const validatedResponse = VerdictResponseSchema.parse({
      english: parsedResponse.english,
      arabic: parsedResponse.arabic,
      spoken_summary: {
        english: parsedResponse.spoken_summary?.english?.trim() || buildSpokenSummary(parsedResponse.english),
        arabic: parsedResponse.spoken_summary?.arabic?.trim() || buildSpokenSummary(parsedResponse.arabic),
      },
      aspect_analysis: aspectAnalysis,
      meta: parsedResponse.meta ?? {
        input_quality: "medium",
        notes: "Model response omitted metadata; fallback metadata applied.",
      },
    });

    return NextResponse.json(validatedResponse, { status: 200 });
  } catch (error: unknown) {
    const err = error as Error;

    console.error("Verdict API error:", err);

    // Handle validation errors
    if (err.name === "ZodError") {
      return NextResponse.json(
        {
          error: "Validation error",
          details: err.message,
        },
        { status: 400 }
      );
    }

    // Handle API errors
    if (err.message.includes("API")) {
      if (validatedRequest?.reviews?.length) {
        const fallback = buildLocalVerdictResponse(validatedRequest.reviews, validatedRequest.productName);
        return NextResponse.json(fallback, { status: 200 });
      }

      return NextResponse.json(
        {
          error: "Inference API error",
          details: err.message,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error: "Internal server error",
        details: err.message,
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/verdict
 * Returns example verdict for testing
 */
export async function GET() {
  const exampleVerdict: VerdictResponse = {
    english: {
      verdict: "positive",
      confidence: 0.85,
      pros: [
        {
          point: "Excellent softness and comfort for sensitive skin",
          evidence: "Very soft and gentle on my baby's sensitive skin. No rashes or irritation.",
        },
        {
          point: "Durable through multiple washes",
          evidence: "Maintains softness even after multiple washes. Very durable.",
        },
      ],
      cons: [
        {
          point: "Stitching quality concerns reported",
          evidence: "Stitching started coming loose after just two months.",
        },
        {
          point: "Price point may be high for budget-conscious buyers",
          evidence: "Not worth the price. You can find similar products for half the cost.",
        },
      ],
      safety_concerns: [
        {
          issue: "Potential allergen for some babies",
          evidence: "My baby developed dermatitis after using for 3 days.",
        },
      ],
      contradictions: [
        "Some users report excellent durability while others report stitching failures",
        "Some babies with eczema respond positively while others have allergic reactions",
      ],
      recommendation: {
        decision: "yes",
        reason: "Overall positive reviews suggest this is a good product for most babies with sensitive skin, though patch testing is recommended.",
      },
      uncertainty_note: "High confidence based on 30+ reviews with consistent themes",
    },
    arabic: {
      verdict: "إيجابي",
      confidence: 0.85,
      pros: [
        {
          point: "ناعم جداً ولطيف على البشرة الحساسة للطفل",
          evidence: "لطيف جداً على بشرة طفلي الحساسة، لم أرى أي التهاب أو احمرار.",
        },
        {
          point: "متين ويحافظ على الجودة بعد الغسيل المتكرر",
          evidence: "يحافظ على النعومة حتى بعد غسيل متكرر جداً، منتج متين جداً.",
        },
      ],
      cons: [
        {
          point: "مشاكل في جودة الخيط والتفصيل",
          evidence: "بدأ الخيط بالانفكاك بعد شهرين فقط من الاستخدام.",
        },
        {
          point: "السعر قد يكون مرتفعاً بالنسبة للبعض",
          evidence: "ليس بالسعر المناسب، يمكن إيجاد منتجات مشابهة بنصف السعر.",
        },
      ],
      safety_concerns: [
        {
          issue: "قد يسبب حساسية لبعض الأطفال",
          evidence: "طفلي أصيب بالتهاب جلدي بعد استخدام المنتج لمدة 3 أيام.",
        },
      ],
      contradictions: [
        "البعض يشيد بمتانة المنتج بينما البعض الآخر يشتكي من مشاكل في الخيط",
        "بعض الأطفال المصابين بالإكزيما يستجيبون بشكل إيجابي بينما البعض الآخر يعانون من حساسية",
      ],
      recommendation: {
        decision: "نعم",
        reason: "التقييمات الإيجابية الشاملة تشير إلى أن هذا منتج جيد لمعظم الأطفال ذوي البشرة الحساسة، لكن يُنصح باختباره أولاً.",
      },
      uncertainty_note: "ثقة عالية بناءً على أكثر من 30 تقييم مع مواضيع متسقة",
    },
    spoken_summary: {
      english: "The reviews are mostly positive, with a few durability concerns, so it looks like a solid choice for sensitive skin.",
      arabic: "الآراء إيجابية غالبًا مع بعض الملاحظات على المتانة، لذلك يبدو خيارًا جيدًا للبشرة الحساسة.",
    },
    aspect_analysis: buildAspectAnalysis([
      "Very soft and gentle on my baby's sensitive skin. No rashes or irritation.",
      "Material feels cheap after washing. The stitching started coming loose after just two months.",
      "My baby developed dermatitis after using for 3 days. Stopped immediately and rash disappeared.",
      "Best investment for my baby. No rashes, no irritation, wonderful quality. Highly satisfied.",
    ]),
    meta: {
      input_quality: "high",
      notes: "Example verdict showing balanced analysis with multilingual output",
    },
  };

  return NextResponse.json(exampleVerdict);
}
