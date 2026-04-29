"use client";

import { motion } from "framer-motion";
import { VerdictResponse } from "@/lib/schemas";
import { ConfidenceBar } from "./ConfidenceBar";
import { InsightCard } from "./InsightCard";
import { SkeletonBlock, SoftButton, Surface } from "./Primitives";

interface VerdictCardProps {
  verdict: VerdictResponse | null;
  language?: "english" | "arabic";
  isLoading?: boolean;
}

type VerdictTone = "success" | "warning" | "danger" | "plain";

function getVerdictConfig(verdict: VerdictResponse["english"]["verdict"]): {
  tone: VerdictTone;
  label: string;
  title: string;
  description: string;
} {
  if (verdict === "positive") {
    return {
      tone: "success",
      label: "Positive",
      title: "The reviews lean favorable.",
      description: "Most signals point to a reassuring experience with this product.",
    };
  }

  if (verdict === "mixed") {
    return {
      tone: "warning",
      label: "Mixed",
      title: "The signal is balanced.",
      description: "There are clear strengths, but the concerns deserve a close read.",
    };
  }

  if (verdict === "negative") {
    return {
      tone: "danger",
      label: "Negative",
      title: "The reviews point to caution.",
      description: "The caution signals outweigh the positive feedback here.",
    };
  }

  return {
    tone: "plain",
    label: "Insufficient data",
    title: "We need more reviews.",
    description: "This sample does not contain enough meaningful signal for a confident verdict.",
  };
}

function SourceItem({
  point,
  evidence,
  showEvidence,
}: {
  point: string;
  evidence?: string;
  showEvidence: boolean;
}) {
  return (
    <div className="rounded-xl border border-[rgba(44,62,80,0.08)] bg-white/75 p-4 shadow-sm">
      <p className="text-sm font-medium leading-relaxed text-[var(--text)]">{point}</p>
      {showEvidence && evidence ? (
        <p className="mt-2 text-xs leading-relaxed text-[var(--subtle)]">Source: {evidence}</p>
      ) : null}
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-[rgba(44,62,80,0.12)] px-4 py-5 text-sm text-[var(--subtle)]">
      {children}
    </p>
  );
}

function AspectSentimentPill({ sentiment }: { sentiment: VerdictResponse["aspect_analysis"][number]["sentiment"] }) {
  const styles: Record<string, string> = {
    positive: "bg-[rgba(212,239,223,0.85)]",
    mixed: "bg-[rgba(255,244,230,0.92)]",
    negative: "bg-[rgba(245,183,177,0.85)]",
    neutral: "bg-[rgba(214,234,248,0.85)]",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${styles[sentiment]}`}>
      {sentiment}
    </span>
  );
}

function LoadingSkeleton() {
  return (
    <Surface tone="plain" className="overflow-hidden p-6 sm:p-8">
      <div className="space-y-6">
        <div className="space-y-3">
          <SkeletonBlock className="h-3 w-24" />
          <SkeletonBlock className="h-8 w-2/3" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-5/6" />
        </div>

        <div className="grid gap-3 rounded-2xl bg-white/45 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-2">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-2 w-full" />
          </div>
          <SkeletonBlock className="h-9 w-28 rounded-full" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <SkeletonBlock className="h-6 w-32" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full" />
          </div>
          <div className="space-y-4">
            <SkeletonBlock className="h-6 w-40" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full" />
          </div>
        </div>
      </div>
    </Surface>
  );
}

export function VerdictCard({ verdict, language = "english", isLoading = false }: VerdictCardProps) {
  if (isLoading && !verdict) {
    return <LoadingSkeleton />;
  }

  if (!verdict) {
    return null;
  }

  const data = language === "english" ? verdict.english : verdict.arabic;
  const config = getVerdictConfig(verdict.english.verdict);
  const showEvidence = Boolean(data.pros.length || data.cons.length || data.safety_concerns.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: "easeOut" }}
      className="space-y-6"
    >
      <Surface tone={config.tone} className="overflow-hidden">
        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-5">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--subtle)]">
                Verdict
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-[2.6rem]">
                    {config.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-relaxed text-[var(--text)] sm:text-base">
                    {data.recommendation.reason}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full bg-white/70 px-4 py-2 text-xs font-medium tracking-[0.18em] uppercase text-[var(--text)]">
                  {config.label}
                </span>
              </div>
            </div>

            <Surface tone="info" className="px-4 py-4">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
                Short reply
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text)] sm:text-base">
                {language === "arabic" ? verdict.spoken_summary.arabic : verdict.spoken_summary.english}
              </p>
            </Surface>

            <div className="grid gap-3 rounded-2xl bg-white/45 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
                  Confidence
                </p>
                <ConfidenceBar confidence={data.confidence} />
              </div>
              <div className="text-sm text-[var(--subtle)] sm:text-right">
                {data.uncertainty_note || "Review evidence to understand the nuance."}
              </div>
            </div>
          </div>
        </div>
      </Surface>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <InsightCard
            eyebrow="Strengths"
            title="Pros"
            count={data.pros.length}
            tone="success"
          >
            {data.pros.length ? (
              data.pros.map((item, index) => (
                <SourceItem
                  key={`${item.point}-${index}`}
                  point={item.point}
                  evidence={item.evidence}
                  showEvidence={showEvidence}
                />
              ))
            ) : (
              <EmptyState>No clear strengths were extracted from the review set.</EmptyState>
            )}
          </InsightCard>

          <InsightCard
            eyebrow="Concerns"
            title="Cons"
            count={data.cons.length}
            tone="danger"
          >
            {data.cons.length ? (
              data.cons.map((item, index) => (
                <SourceItem
                  key={`${item.point}-${index}`}
                  point={item.point}
                  evidence={item.evidence}
                  showEvidence={showEvidence}
                />
              ))
            ) : (
              <EmptyState>No major concerns were extracted from the review set.</EmptyState>
            )}
          </InsightCard>
        </div>

        <div className="space-y-5">
          <InsightCard
            eyebrow="Safety"
            title="Safety notes"
            count={data.safety_concerns.length}
            tone="warning"
          >
            {data.safety_concerns.length ? (
              data.safety_concerns.map((item, index) => (
                <div key={`${item.issue}-${index}`} className="rounded-xl bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-medium leading-relaxed text-[var(--text)]">{item.issue}</p>
                  {showEvidence ? (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--subtle)]">Source: {item.evidence}</p>
                  ) : null}
                </div>
              ))
            ) : (
              <EmptyState>No explicit safety concerns were detected.</EmptyState>
            )}
          </InsightCard>

          <InsightCard
            eyebrow="Pattern"
            title="Contradictions"
            count={data.contradictions.length}
            tone="info"
          >
            {data.contradictions.length ? (
              <div className="space-y-3">
                {data.contradictions.map((item, index) => (
                  <div key={`${item}-${index}`} className="rounded-xl bg-white/80 p-4 shadow-sm">
                    <p className="text-sm leading-relaxed text-[var(--text)]">{item}</p>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState>No significant contradictions were detected.</EmptyState>
            )}
          </InsightCard>
        </div>
      </div>

      <InsightCard
        eyebrow="Aspects"
        title="Aspect-based sentiment analysis"
        count={verdict.aspect_analysis.length}
        tone="plain"
      >
        {verdict.aspect_analysis.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {verdict.aspect_analysis.map((aspect) => (
              <div key={`${aspect.aspect}-${aspect.aspect_ar}`} className="rounded-xl border border-[rgba(44,62,80,0.08)] bg-white/80 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">
                      {language === "arabic" ? aspect.aspect_ar : aspect.aspect}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--subtle)]">
                      {language === "arabic" ? aspect.summary_ar : aspect.summary}
                    </p>
                  </div>
                  <AspectSentimentPill sentiment={aspect.sentiment} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--subtle)]">
                  {aspect.evidence}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState>No aspect-level signal was strong enough to report.</EmptyState>
        )}
      </InsightCard>

      <Surface tone="plain" className="px-6 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
              Sources
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
              {showEvidence
                ? "Evidence is visible for each extracted insight."
                : "Toggle evidence to review the source phrases behind each insight."}
            </p>
          </div>
          <SoftButton type="button" variant="secondary" disabled>
            Evidence stays inline
          </SoftButton>
        </div>
      </Surface>
    </motion.div>
  );
}