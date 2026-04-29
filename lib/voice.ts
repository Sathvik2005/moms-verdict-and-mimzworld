import type { VerdictResponse } from "@/lib/schemas";

export type VoiceLanguage = "english" | "arabic" | "mixed";

export type VoiceStatus = "idle" | "listening" | "thinking" | "speaking";

const ARABIC_RANGE = /[\u0600-\u06FF]/g;
const LATIN_RANGE = /[A-Za-z]/g;

export function detectTranscriptLanguage(text: string): VoiceLanguage {
  const arabicMatches = text.match(ARABIC_RANGE)?.length ?? 0;
  const latinMatches = text.match(LATIN_RANGE)?.length ?? 0;

  if (arabicMatches === 0 && latinMatches === 0) {
    return "mixed";
  }

  if (arabicMatches === 0) {
    return "english";
  }

  if (latinMatches === 0) {
    return "arabic";
  }

  const total = arabicMatches + latinMatches;
  const arabicShare = arabicMatches / total;

  if (arabicShare > 0.8) {
    return "arabic";
  }

  if (arabicShare < 0.2) {
    return "english";
  }

  return "mixed";
}

export function buildSpokenSummary(text: {
  recommendation: { reason: string };
  uncertainty_note: string;
}): string {
  const parts = [text.recommendation.reason.trim(), text.uncertainty_note.trim()].filter(Boolean);
  if (!parts.length) {
    return "";
  }

  return parts.join(" ").replace(/\s+/g, " ").trim();
}

export function normalizeVerdictSpokenSummary(
  verdict: VerdictResponse
): VerdictResponse {
  const english = {
    ...verdict.english,
  };
  const arabic = {
    ...verdict.arabic,
  };

  const spokenSummary = {
    english: verdict.spoken_summary.english?.trim() || buildSpokenSummary(english),
    arabic: verdict.spoken_summary.arabic?.trim() || buildSpokenSummary(arabic),
  };

  return {
    ...verdict,
    spoken_summary: spokenSummary,
  };
}