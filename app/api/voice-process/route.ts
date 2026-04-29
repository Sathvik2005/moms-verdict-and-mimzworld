import { NextRequest, NextResponse } from "next/server";
import {
  VoiceProcessRequestSchema,
  VoiceProcessResponseSchema,
  VoiceReviewExtractionSchema,
  VerdictResponseSchema,
} from "@/lib/schemas";
import {
  MASTER_SYSTEM_PROMPT,
  USER_PROMPT_TEMPLATE,
  VOICE_REVIEW_EXTRACTION_SYSTEM_PROMPT,
  VOICE_REVIEW_EXTRACTION_USER_TEMPLATE,
} from "@/lib/prompts";
import {
  callInferenceAPI,
  formatReviewsForPrompt,
  parseJSONResponse,
} from "@/lib/inference";
import { buildSpokenSummary, detectTranscriptLanguage } from "@/lib/voice";
import type { VerdictResponse } from "@/lib/schemas";
import { buildAspectAnalysis } from "@/lib/aspects";
import { buildLocalVerdictResponse, buildLocalVoiceExtraction } from "@/lib/local-verdict";

function emptyVerdictResponse() {
  return VerdictResponseSchema.parse({
    english: {
      verdict: null,
      confidence: 0,
      pros: [],
      cons: [],
      safety_concerns: [],
      contradictions: [],
      recommendation: { decision: "depends", reason: "Insufficient meaningful data" },
      uncertainty_note: "Insufficient meaningful reviews",
    },
    arabic: {
      verdict: null,
      confidence: 0,
      pros: [],
      cons: [],
      safety_concerns: [],
      contradictions: [],
      recommendation: { decision: "depends", reason: "لا توجد معلومات كافية" },
      uncertainty_note: "لا توجد مراجعات مفيدة",
    },
    spoken_summary: {
      english: "There is not enough usable review detail to give a confident verdict.",
      arabic: "لا توجد مراجعات كافية لإعطاء حكم موثوق.",
    },
    aspect_analysis: [],
    meta: { input_quality: "low", notes: "Voice input contained insufficient or irrelevant data" },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedRequest = VoiceProcessRequestSchema.parse(body);
    const transcript = validatedRequest.transcript.trim();
    const detectedLanguage = detectTranscriptLanguage(transcript);
    const useGroq = Boolean(process.env.GROQ_API_KEY);
    const provider = useGroq ? "groq" : "openrouter";
    const model = useGroq
      ? "llama-3.1-70b-versatile"
      : process.env.OPENROUTER_MODEL || "gpt-3.5-turbo";

    let extractedPayload;
    try {
      const extractedResponse = await callInferenceAPI(
        VOICE_REVIEW_EXTRACTION_SYSTEM_PROMPT,
        VOICE_REVIEW_EXTRACTION_USER_TEMPLATE.replace("{TRANSCRIPT}", transcript),
        {
          provider,
          model,
          temperature: 0.2,
          maxTokens: 300,
        }
      );

      extractedPayload = VoiceReviewExtractionSchema.parse(parseJSONResponse(extractedResponse));
    } catch {
      extractedPayload = buildLocalVoiceExtraction(transcript);
    }
    const reviews = extractedPayload.reviews.map((item) => item.review.trim()).filter(Boolean);
    const aspectAnalysis = buildAspectAnalysis(reviews);

    if (reviews.length === 0) {
      const verdict = emptyVerdictResponse();
      const response = VoiceProcessResponseSchema.parse({
        transcript,
        detected_language: detectedLanguage,
        extracted_reviews: extractedPayload.reviews,
        verdict,
        notes: extractedPayload.notes,
      });

      return NextResponse.json(response, { status: 200 });
    }

    let verdict: VerdictResponse;
    try {
      const verdictResponse = await callInferenceAPI(
        MASTER_SYSTEM_PROMPT,
        USER_PROMPT_TEMPLATE.replace("{REVIEWS}", formatReviewsForPrompt(reviews)),
        {
          provider,
          model,
          temperature: 0.4,
          maxTokens: 400,
        }
      );

      const parsedVerdict = parseJSONResponse(verdictResponse) as {
        english: VerdictResponse["english"];
        arabic: VerdictResponse["arabic"];
        spoken_summary?: {
          english?: string;
          arabic?: string;
        };
        meta?: VerdictResponse["meta"];
      };

      verdict = VerdictResponseSchema.parse({
        english: parsedVerdict.english,
        arabic: parsedVerdict.arabic,
        spoken_summary: {
          english: parsedVerdict.spoken_summary?.english?.trim() || buildSpokenSummary(parsedVerdict.english),
          arabic: parsedVerdict.spoken_summary?.arabic?.trim() || buildSpokenSummary(parsedVerdict.arabic),
        },
        aspect_analysis: aspectAnalysis,
        meta: parsedVerdict.meta ?? {
          input_quality: "medium",
          notes: "Model response omitted metadata; fallback metadata applied.",
        },
      });
    } catch {
      verdict = buildLocalVerdictResponse(reviews);
    }

    const response = VoiceProcessResponseSchema.parse({
      transcript,
      detected_language: detectedLanguage,
      extracted_reviews: extractedPayload.reviews,
      verdict,
      notes: extractedPayload.notes,
    });

    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Voice process API error:", err);

    if (err.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: err.message },
        { status: 400 }
      );
    }

    if (err.message.includes("API")) {
      return NextResponse.json(
        { error: "Inference API error", details: err.message },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error", details: err.message },
      { status: 500 }
    );
  }
}