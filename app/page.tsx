"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Header } from "./components/Header";
import { InputCard } from "./components/InputCard";
import { LanguageToggle } from "./components/LanguageToggle";
import { VoiceInput } from "./components/VoiceInput";
import { VerdictCard } from "./components/VerdictCard";
import { SoftButton, Surface } from "./components/Primitives";
import { VoiceProcessResponse, VerdictResponse } from "@/lib/schemas";
import { type VoiceStatus } from "@/lib/voice";
import { speak } from "@/lib/tts";

export default function Home() {
  const [verdict, setVerdict] = useState<VerdictResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<"english" | "arabic">("english");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle");
  const [autoPlayReply, setAutoPlayReply] = useState(true);

  const speakSummary = async (nextVerdict: VerdictResponse, targetLanguage: "english" | "arabic") => {
    if (!autoPlayReply) {
      return;
    }

    setVoiceStatus("speaking");
    await speak(targetLanguage === "arabic" ? nextVerdict.spoken_summary.arabic : nextVerdict.spoken_summary.english, targetLanguage === "arabic" ? "ar" : "en");
    setVoiceStatus("idle");
  };

  const handleSubmitReviews = async ({
    reviews,
    productName,
  }: {
    reviews: string[];
    productName?: string;
  }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/verdict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews, productName }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || "Failed to generate verdict");
      }

      const data = await response.json();
      setVerdict(data);
      await speakSummary(data, language);
    } catch (submissionError: unknown) {
      const errorObject = submissionError as Error;
      setError(errorObject.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!verdict) return;

    try {
      await navigator.clipboard.writeText(JSON.stringify(verdict, null, 2));
      setError(null);
    } catch {
      setError("Copying the verdict is not available in this browser context.");
    }
  };

  const handleAnalyzeVoiceTranscript = async (transcript: string) => {
    const trimmedTranscript = transcript.trim();
    if (!trimmedTranscript) {
      return;
    }

    setVoiceTranscript(trimmedTranscript);
    setLoading(true);
    setError(null);
    setVoiceStatus("thinking");

    try {
      const response = await fetch("/api/voice-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: trimmedTranscript, autoPlayReply }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || "Failed to process voice transcript");
      }

      const data: VoiceProcessResponse = await response.json();
      setVoiceTranscript(data.transcript);
      setVerdict(data.verdict);

      const detectedLanguage = data.detected_language === "arabic" ? "arabic" : "english";
      if (data.detected_language !== "mixed") {
        setLanguage(detectedLanguage);
      }

      await speakSummary(data.verdict, data.detected_language === "arabic" ? "arabic" : detectedLanguage);
    } catch (submissionError: unknown) {
      const errorObject = submissionError as Error;
      setError(errorObject.message || "An error occurred");
    } finally {
      setLoading(false);
      setVoiceStatus("idle");
    }
  };

  return (
    <div className="page-shell min-h-screen text-[var(--text)]">
      <Header />

      <main className="mx-auto flex w-full max-w-[960px] flex-col gap-6 px-6 pb-16">
        <VoiceInput
          transcript={voiceTranscript}
          onTranscriptChange={setVoiceTranscript}
          onAnalyzeTranscript={handleAnalyzeVoiceTranscript}
          status={voiceStatus}
          setStatus={setVoiceStatus}
          language={language}
          autoPlayReply={autoPlayReply}
          setAutoPlayReply={setAutoPlayReply}
        />

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="space-y-6"
        >
          <InputCard onSubmit={handleSubmitReviews} isLoading={loading} />

          <AnimatePresence>
            {error ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Surface tone="danger" className="px-6 py-5 sm:px-8">
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--text)]">
                    Something needs attention
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">{error}</p>
                </Surface>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.section>

        <AnimatePresence>
          {(loading || verdict) ? (
            <motion.section
              key="verdict-section"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="flex justify-center">
                <LanguageToggle value={language} onChange={setLanguage} />
              </div>

              <VerdictCard verdict={verdict} language={language} isLoading={loading && !verdict} />

              {verdict ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <SoftButton
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setVerdict(null);
                      setError(null);
                    }}
                  >
                    Analyze another product
                  </SoftButton>
                  <SoftButton type="button" variant="ghost" onClick={handleCopy}>
                    Copy verdict
                  </SoftButton>
                </div>
              ) : null}
            </motion.section>
          ) : null}
        </AnimatePresence>

        <motion.footer
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pt-6"
        >
          <Surface tone="plain" className="px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-2 text-sm leading-relaxed text-[var(--subtle)] sm:flex-row sm:items-center sm:justify-between">
              <p>Built for calm, evidence-based parenting decisions.</p>
              <p>English and Arabic output, with confidence and source transparency.</p>
            </div>
          </Surface>
        </motion.footer>
      </main>
    </div>
  );
}
