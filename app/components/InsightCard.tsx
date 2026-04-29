"use client";

import { motion } from "framer-motion";
import { Surface } from "./Primitives";

interface InsightCardProps {
  title: string;
  eyebrow?: string;
  count?: number;
  tone?: "plain" | "success" | "warning" | "danger" | "info";
  children: React.ReactNode;
}

export function InsightCard({ title, eyebrow, count, tone = "plain", children }: InsightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: "easeOut" }}
    >
      <Surface tone={tone} className="h-full p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {eyebrow ? (
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[var(--subtle)]">
                {eyebrow}
              </p>
            ) : null}
            <h3 className="mt-1 text-sm font-medium tracking-tight text-[var(--text)] sm:text-base">
              {title}
            </h3>
          </div>
          {typeof count === "number" ? (
            <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-[var(--text)]">
              {count}
            </span>
          ) : null}
        </div>
        <div className="space-y-3">{children}</div>
      </Surface>
    </motion.div>
  );
}