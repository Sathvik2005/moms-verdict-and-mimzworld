"use client";

import { motion } from "framer-motion";
import { SoftPill } from "./Primitives";

interface LanguageToggleProps {
  value: "english" | "arabic";
  onChange: (value: "english" | "arabic") => void;
}

export function LanguageToggle({ value, onChange }: LanguageToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className="inline-flex rounded-full border border-white/70 bg-white/75 p-1 shadow-sm backdrop-blur"
      role="tablist"
      aria-label="Language selector"
    >
      {(["english", "arabic"] as const).map((option) => {
        const active = value === option;

        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option)}
            className="soft-button rounded-full px-4 py-2 text-sm font-medium"
            style={{
              backgroundColor: active ? "var(--secondary)" : "transparent",
              color: "var(--text)",
              minWidth: 112,
            }}
          >
            <SoftPill active={active}>{option === "english" ? "English" : "العربية"}</SoftPill>
          </button>
        );
      })}
    </motion.div>
  );
}