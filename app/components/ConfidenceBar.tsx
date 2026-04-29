"use client";

import { motion } from "framer-motion";

interface ConfidenceBarProps {
  confidence: number;
}

export function ConfidenceBar({ confidence }: ConfidenceBarProps) {
  const percent = Math.max(0, Math.min(100, Math.round(confidence * 100)));

  return (
    <div className="flex items-center gap-3">
      <div
        className="h-2 flex-1 overflow-hidden rounded-full"
        style={{ backgroundColor: "rgba(44, 62, 80, 0.08)" }}
        aria-hidden="true"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundImage: "linear-gradient(90deg, var(--secondary), var(--primary))" }}
        />
      </div>
      <span className="min-w-12 text-right text-sm font-medium text-[var(--text)]">
        {percent}%
      </span>
    </div>
  );
}