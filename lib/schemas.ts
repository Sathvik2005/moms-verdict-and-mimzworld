import { z } from "zod";

/**
 * Zod Schema for Moms Verdict Engine - Production Grade
 * Validates all structured outputs and ensures type safety
 */

// Individual verdict component schemas
export const ProConSchema = z.object({
  point: z.string().min(1, "Point cannot be empty"),
  evidence: z.string().min(1, "Evidence quote required"),
});

export const SafetyConcernSchema = z.object({
  issue: z.string().min(1, "Safety issue cannot be empty"),
  evidence: z.string().min(1, "Evidence required"),
});

export const RecommendationSchema = z.object({
  decision: z.enum(["yes", "no", "depends"]),
  reason: z.string().min(1, "Reason required"),
});

export const SpokenSummarySchema = z.object({
  english: z.string().min(1, "English spoken summary required"),
  arabic: z.string().min(1, "Arabic spoken summary required"),
});

export const AspectAnalysisSchema = z.object({
  aspect: z.string().min(1, "Aspect name required"),
  aspect_ar: z.string().min(1, "Arabic aspect name required"),
  sentiment: z.enum(["positive", "mixed", "negative", "neutral"]),
  confidence: z.number().min(0).max(1),
  evidence: z.string().min(1, "Aspect evidence required"),
  summary: z.string().min(1, "Aspect summary required"),
  summary_ar: z.string().min(1, "Arabic aspect summary required"),
  mentions: z.number().int().min(1),
});

// Core Verdict Schema (English)
export const EnglishVerdictSchema = z.object({
  verdict: z.enum(["positive", "mixed", "negative"]).nullable(),
  confidence: z.number().min(0).max(1),
  pros: z.array(ProConSchema),
  cons: z.array(ProConSchema),
  safety_concerns: z.array(SafetyConcernSchema),
  contradictions: z.array(z.string()),
  recommendation: RecommendationSchema,
  uncertainty_note: z.string(),
});

// Arabic Verdict Schema (allows any string for verdict field for flexibility)
export const ArabicVerdictSchema = z.object({
  verdict: z.string().nullable(), // Allow any string for Arabic flexibility
  confidence: z.number().min(0).max(1),
  pros: z.array(ProConSchema),
  cons: z.array(ProConSchema),
  safety_concerns: z.array(SafetyConcernSchema),
  contradictions: z.array(z.string()),
  recommendation: z.object({
    decision: z.string(),
    reason: z.string(),
  }),
  uncertainty_note: z.string(),
});

// Complete Verdict Response
export const VerdictResponseSchema = z.object({
  english: EnglishVerdictSchema,
  arabic: ArabicVerdictSchema,
  spoken_summary: SpokenSummarySchema,
  aspect_analysis: z.array(AspectAnalysisSchema),
  meta: z.object({
    input_quality: z.enum(["high", "medium", "low"]),
    notes: z.string(),
  }),
});

// Request schema
export const VerdictRequestSchema = z.object({
  reviews: z.array(z.string()).min(1, "At least one review required"),
  productName: z.string().optional(),
});

// Dataset review schema
export const ReviewSchema = z.object({
  review: z.string(),
  rating: z.number().min(1).max(5),
});

export const ReviewsDatasetSchema = z.array(ReviewSchema);

// Test case schema
export const TestCaseSchema = z.object({
  name: z.string(),
  input: z.array(z.string()),
  expected: z.enum([
    "positive",
    "mixed",
    "negative",
    "fail",
    "low_confidence",
  ]),
  description: z.string().optional(),
});

export const TestSuiteSchema = z.array(TestCaseSchema);

export const VoiceReviewSchema = z.object({
  review: z.string().min(1),
  sentiment: z.enum(["positive", "negative", "mixed", "neutral"]),
  confidence: z.number().min(0).max(1),
});

export const VoiceReviewExtractionSchema = z.object({
  reviews: z.array(VoiceReviewSchema),
  notes: z.string(),
});

export const VoiceProcessRequestSchema = z.object({
  transcript: z.string().min(1, "Transcript required").max(5000, "Transcript too long"),
  preferredLanguage: z.enum(["english", "arabic"]).optional(),
  autoPlayReply: z.boolean().optional(),
});

export const VoiceProcessResponseSchema = z.object({
  transcript: z.string(),
  detected_language: z.enum(["english", "arabic", "mixed"]),
  extracted_reviews: z.array(VoiceReviewSchema),
  verdict: VerdictResponseSchema,
  notes: z.string(),
});

// Type exports for TypeScript
export type ProCon = z.infer<typeof ProConSchema>;
export type SafetyConcern = z.infer<typeof SafetyConcernSchema>;
export type Recommendation = z.infer<typeof RecommendationSchema>;
export type SpokenSummary = z.infer<typeof SpokenSummarySchema>;
export type EnglishVerdict = z.infer<typeof EnglishVerdictSchema>;
export type ArabicVerdict = z.infer<typeof ArabicVerdictSchema>;
export type VerdictResponse = z.infer<typeof VerdictResponseSchema>;
export type VerdictRequest = z.infer<typeof VerdictRequestSchema>;
export type Review = z.infer<typeof ReviewSchema>;
export type ReviewsDataset = z.infer<typeof ReviewsDatasetSchema>;
export type TestCase = z.infer<typeof TestCaseSchema>;
export type TestSuite = z.infer<typeof TestSuiteSchema>;
export type VoiceReview = z.infer<typeof VoiceReviewSchema>;
export type VoiceReviewExtraction = z.infer<typeof VoiceReviewExtractionSchema>;
export type VoiceProcessRequest = z.infer<typeof VoiceProcessRequestSchema>;
export type VoiceProcessResponse = z.infer<typeof VoiceProcessResponseSchema>;
export type AspectAnalysis = z.infer<typeof AspectAnalysisSchema>;
