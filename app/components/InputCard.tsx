"use client";

import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { SoftButton, SectionHeading } from "./Primitives";

interface InputCardProps {
  onSubmit: (payload: { reviews: string[]; productName?: string }) => void;
  isLoading?: boolean;
}

type ReviewField = {
  id: number;
  value: string;
};

function createField(id: number): ReviewField {
  return { id, value: "" };
}

export function InputCard({ onSubmit, isLoading = false }: InputCardProps) {
  const nextId = useRef(3);
  const [productName, setProductName] = useState("");
  const [reviews, setReviews] = useState<ReviewField[]>([
    createField(0),
    createField(1),
    createField(2),
  ]);

  const reviewCount = useMemo(
    () => reviews.filter((review) => review.value.trim().length > 0).length,
    [reviews]
  );

  const updateReview = (id: number, value: string) => {
    setReviews((current) => current.map((item) => (item.id === id ? { ...item, value } : item)));
  };

  const addReview = () => {
    const id = nextId.current;
    nextId.current += 1;
    setReviews((current) => [...current, createField(id)]);
  };

  const removeReview = (id: number) => {
    setReviews((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedReviews = reviews
      .map((review) => review.value.trim())
      .filter((review) => review.length > 0);

    if (!trimmedReviews.length) {
      return;
    }

    onSubmit({
      reviews: trimmedReviews,
      productName: productName.trim() || undefined,
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="soft-card overflow-hidden rounded-3xl"
    >
      <div className="border-b border-[rgba(44,62,80,0.06)] bg-[rgba(214,234,248,0.42)] px-6 py-6 sm:px-8 sm:py-7">
        <SectionHeading
          eyebrow="Input"
          title="Share what mothers are saying"
          description="Paste a few real reviews, and the model will summarize the product with evidence-backed clarity."
        />
      </div>

      <div className="space-y-7 px-6 py-6 sm:px-8 sm:py-8">
        <div className="grid gap-6">
          <label className="space-y-2">
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
              Product name
            </span>
            <input
              type="text"
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
              placeholder="Optional: organic baby shampoo, crib mattress, diaper cream"
              className="soft-input w-full rounded-2xl px-4 py-3 text-sm"
              disabled={isLoading}
            />
          </label>

          <div className="rounded-2xl bg-[rgba(255,244,230,0.65)] px-4 py-3 text-sm text-[var(--text)]">
            Add three to five reviews for the best result. Mix positive, negative, and neutral feedback.
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
              Reviews
            </span>
          </div>

          <div className="space-y-4">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="rounded-2xl border border-[rgba(44,62,80,0.08)] bg-white px-4 py-4 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[var(--text)]">Review {index + 1}</p>
                  {reviews.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeReview(review.id)}
                      className="text-xs font-medium text-[var(--subtle)] transition-opacity hover:opacity-70"
                      disabled={isLoading}
                    >
                      Remove
                    </button>
                  ) : null}
                </div>

                <textarea
                  value={review.value}
                  onChange={(event) => updateReview(review.id, event.target.value)}
                  placeholder="Paste a real customer review here"
                  rows={4}
                  className="soft-input min-h-28 w-full resize-none rounded-2xl px-4 py-3 text-sm leading-relaxed"
                  disabled={isLoading}
                />
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <SoftButton type="button" variant="secondary" onClick={addReview} disabled={isLoading}>
              Add another review
            </SoftButton>
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(44,62,80,0.06)] bg-[rgba(250,218,221,0.35)] px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--subtle)]">
            {reviewCount > 0 ? `${reviewCount} review${reviewCount === 1 ? "" : "s"} ready` : "Waiting for reviews"}
          </p>
          <SoftButton type="submit" variant="primary" disabled={isLoading || reviewCount === 0} className="w-full sm:w-auto">
            {isLoading ? "Analyzing reviews" : "Generate verdict"}
          </SoftButton>
        </div>
      </div>
    </motion.form>
  );
}