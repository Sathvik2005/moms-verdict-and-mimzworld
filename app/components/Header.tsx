"use client";

import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative"
    >
      <div className="mx-auto max-w-[960px] px-6 pt-8 pb-6 sm:pt-10 sm:pb-8">
        <div className="rounded-3xl border border-white/60 bg-white/55 px-6 py-6 shadow-sm backdrop-blur-xl sm:px-8 sm:py-7">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-[var(--subtle)]">
            Moms Verdict
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-[2.5rem]">
                Moms Verdict
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--subtle)] sm:text-base">
                Clear, trusted insights from real experiences.
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--subtle)] sm:text-right">
              Calm analysis for baby-care decisions, grounded in evidence and written with care.
            </p>
          </div>
        </div>
      </div>
    </motion.header>
  );
}