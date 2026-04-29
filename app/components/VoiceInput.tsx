"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading, SoftButton, SoftPill, Surface } from "./Primitives";
import type { VoiceStatus } from "@/lib/voice";

interface VoiceInputProps {
  transcript: string;
  onTranscriptChange: (value: string) => void;
  onAnalyzeTranscript: (value: string) => void;
  status: VoiceStatus;
  setStatus: (value: VoiceStatus) => void;
  language: "english" | "arabic";
  autoPlayReply: boolean;
  setAutoPlayReply: (value: boolean) => void;
}

type RecognitionResultLike = { 0?: { transcript?: string }; isFinal?: boolean };
type RecognitionEventLike = { results: ArrayLike<RecognitionResultLike> };
type RecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart: (() => void) | null;
  onresult: ((event: RecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};
type RecognitionCtor = new () => RecognitionLike;

export function VoiceInput({
  transcript,
  onTranscriptChange,
  onAnalyzeTranscript,
  status,
  setStatus,
  language,
  autoPlayReply,
  setAutoPlayReply,
}: VoiceInputProps) {
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const interimTranscriptRef = useRef("");
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    // Detect speech recognition support on client after hydration to avoid mismatch
    const hasSupport = Boolean(
      (window as Window & {
        SpeechRecognition?: RecognitionCtor;
        webkitSpeechRecognition?: RecognitionCtor;
      }).SpeechRecognition ||
        (window as Window & {
          SpeechRecognition?: RecognitionCtor;
          webkitSpeechRecognition?: RecognitionCtor;
        }).webkitSpeechRecognition
    );
    setSupported(hasSupport);
  }, []);

  useEffect(() => {
    const speechWindow = window as Window & {
      SpeechRecognition?: RecognitionCtor;
      webkitSpeechRecognition?: RecognitionCtor;
    };

    const SpeechRecognitionImpl = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SpeechRecognitionImpl) {
      return;
    }

    const recognition = new SpeechRecognitionImpl();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = language === "arabic" ? "ar-SA" : "en-US";

    recognition.onstart = () => {
      setRecordingError(null);
      setStatus("listening");
    };

    recognition.onresult = (event: RecognitionEventLike) => {
      const nextTranscript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .map((transcript) => transcript.trim())
        .filter(Boolean)
        .join(" ")
        .trim();

      interimTranscriptRef.current = nextTranscript;
      onTranscriptChange(nextTranscript);
    };

    recognition.onend = () => {
      setStatus("idle");
      if (interimTranscriptRef.current.trim()) {
        onAnalyzeTranscript(interimTranscriptRef.current.trim());
      }
    };

    recognition.onerror = () => {
      setStatus("idle");
      setRecordingError("Voice recording could not start or was interrupted. Check microphone permissions and try Chrome or Edge.");
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [language, onAnalyzeTranscript, onTranscriptChange, setStatus]);

  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition || !supported) {
      setRecordingError("Voice input is not available in this browser. Paste a transcript manually to analyze it.");
      return;
    }

    if (status === "listening") {
      recognition.stop();
      setStatus("idle");
      return;
    }

    interimTranscriptRef.current = transcript;
    recognition.lang = language === "arabic" ? "ar-SA" : "en-US";
    try {
      recognition.start();
    } catch {
      setStatus("idle");
      setRecordingError("Recording could not start. Your browser may block microphone access.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <Surface tone="plain" className="overflow-hidden p-6 sm:p-8">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Voice"
            title="Tell us what moms are saying"
            description="Tap once to speak, then review the transcript before the verdict runs."
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SoftButton
              type="button"
              variant={status === "listening" ? "danger" : "primary"}
              onClick={toggleListening}
              disabled={!supported}
              className="min-w-40"
            >
              {status === "listening" ? "Stop recording" : "Press to talk"}
            </SoftButton>

            <SoftPill active={status !== "idle"}>
              {status === "listening"
                ? "Listening"
                : status === "thinking"
                  ? "Thinking"
                  : status === "speaking"
                    ? "Speaking"
                    : "Ready"}
            </SoftPill>
          </div>

          {!supported ? (
            <p className="rounded-2xl bg-[rgba(245,183,177,0.35)] px-4 py-3 text-sm text-[var(--text)]">
              Voice input is not supported in this browser. You can still paste a transcript below and run the analysis.
            </p>
          ) : null}

          {recordingError ? (
            <p className="rounded-2xl bg-[rgba(245,183,177,0.35)] px-4 py-3 text-sm text-[var(--text)]">
              {recordingError}
            </p>
          ) : null}

          <label className="space-y-2 block">
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
              Transcript
            </span>
            <textarea
              value={transcript}
              onChange={(event) => onTranscriptChange(event.target.value)}
              placeholder="Your transcript will appear here. You can edit it before analyzing."
              rows={6}
              className="soft-input min-h-40 w-full resize-y rounded-2xl px-4 py-3 text-sm leading-relaxed"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setAutoPlayReply(!autoPlayReply)}
              className="text-left text-sm text-[var(--text)]"
            >
              Auto-play calm reply: {autoPlayReply ? "On" : "Off"}
            </button>

            <SoftButton
              type="button"
              variant="secondary"
              onClick={() => onAnalyzeTranscript(transcript)}
              disabled={!transcript.trim() || status === "listening"}
              className="w-full sm:w-auto"
            >
              Analyze transcript
            </SoftButton>
          </div>
        </div>
      </Surface>
    </motion.div>
  );
}