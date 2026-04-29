#!/usr/bin/env node

/**
 * Dataset Generator for Moms Verdict Engine
 * 
 * Generates realistic product reviews with controlled characteristics
 * Usage: node generate-reviews.mjs <product-name> [count]
 * 
 * Example:
 *   node generate-reviews.mjs "baby blanket" 100
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const POSITIVE_TEMPLATES = [
  "Very soft and gentle on my baby's sensitive skin. No rashes or irritation.",
  "Excellent quality and very durable. Still looks new after 50+ washes.",
  "Perfect for my baby with eczema. Dermatologist recommended.",
  "Best purchase I've made for my baby. Worth every penny.",
  "Amazing product! My daughter has no skin problems with this.",
  "Great for newborns. Very gentle and safe.",
  "High quality materials. You can tell it's made well.",
  "Soft, comfortable, and safe. Exactly what I was looking for.",
  "My baby loves it and sleeps better. Highly recommend!",
  "No chemicals or irritants. Perfect for sensitive skin.",
];

const NEGATIVE_TEMPLATES = [
  "Terrible quality. Fell apart after just a few washes.",
  "Not worth the price. Better options available cheaper.",
  "My baby developed a rash from this product.",
  "Material feels cheap and thin.",
  "Stitching is weak and started coming loose immediately.",
  "Color faded after first wash. Very disappointed.",
  "Doesn't last long. Poor durability for the cost.",
  "Not suitable for sensitive skin. Caused allergic reaction.",
  "Overpriced for the quality you get.",
  "Complete waste of money. Would not recommend.",
];

const MIXED_TEMPLATES = [
  "Good quality but stitching could be better.",
  "Soft fabric but doesn't hold up well after washing.",
  "Love the material but the price is too high.",
  "Great initially but degrades after a few washes.",
  "Works well for some babies but not for others.",
  "Best of both worlds - quality and affordable, though durability is questionable.",
  "My baby likes it but I have safety concerns about the seams.",
  "Decent product but there are better alternatives.",
];

const SAFETY_MENTIONS = [
  "Make sure the seams are secure before using.",
  "Watch for any loose threads.",
  "Do a patch test first for sensitive skin.",
  "Check for any harmful chemicals.",
  "Ensure all stitching is intact.",
];

const ARABIC_POSITIVE = [
  "ناعم جداً وآمن تماماً على جلد طفلي الحساس",
  "منتج ممتاز جودة عالية جداً",
  "لطيف جداً وطفلي يحبه",
  "أفضل منتج استخدمته لطفلي",
  "مناسب جداً للأطفال ذوي البشرة الحساسة",
];

const ARABIC_NEGATIVE = [
  "جودة سيئة والسعر غالي",
  "لم يستمر طويلاً والخيط ضعيف",
  "سبب حساسية لطفلي",
  "لا يستحق السعر",
  "منتج رديء جداً",
];

interface Review {
  review: string;
  rating: number;
}

function generateRandomReview(): Review {
  const rand = Math.random();
  let template: string;
  let rating: number;

  if (rand < 0.35) {
    // Positive
    template =
      POSITIVE_TEMPLATES[
        Math.floor(Math.random() * POSITIVE_TEMPLATES.length)
      ];
    rating = Math.random() < 0.7 ? 5 : 4;

    // Add safety mention 10% of the time
    if (Math.random() < 0.1) {
      template += " " + SAFETY_MENTIONS[Math.floor(Math.random() * SAFETY_MENTIONS.length)];
    }
  } else if (rand < 0.65) {
    // Negative
    template =
      NEGATIVE_TEMPLATES[
        Math.floor(Math.random() * NEGATIVE_TEMPLATES.length)
      ];
    rating = Math.random() < 0.7 ? 1 : 2;
  } else {
    // Mixed
    template = MIXED_TEMPLATES[Math.floor(Math.random() * MIXED_TEMPLATES.length)];
    rating = 3;
  }

  return { review: template, rating };
}

function generateArabicReview(): Review {
  const rand = Math.random();
  let template: string;
  let rating: number;

  if (rand < 0.4) {
    template = ARABIC_POSITIVE[Math.floor(Math.random() * ARABIC_POSITIVE.length)];
    rating = Math.random() < 0.7 ? 5 : 4;
  } else if (rand < 0.8) {
    template = ARABIC_NEGATIVE[Math.floor(Math.random() * ARABIC_NEGATIVE.length)];
    rating = Math.random() < 0.7 ? 1 : 2;
  } else {
    template = "منتج مقبول لكن يمكن أن يكون أفضل";
    rating = 3;
  }

  return { review: template, rating };
}

function generateNoisyReview(): Review {
  const noiseTypes = [
    "random text asdf qwerty",
    "😂😂😂 just emojis 🎉🎉",
    "!!!!!!!!!!!!!!",
    "+++++ ++++ +++",
    "not a real review lol",
    "bought this product yes",
  ];

  return {
    review: noiseTypes[Math.floor(Math.random() * noiseTypes.length)],
    rating: Math.floor(Math.random() * 5) + 1,
  };
}

function generateDataset(count: number): Review[] {
  const reviews: Review[] = [];

  // 60% English positive/negative/mixed
  const englishCount = Math.floor(count * 0.55);
  for (let i = 0; i < englishCount; i++) {
    reviews.push(generateRandomReview());
  }

  // 30% Arabic (mix of positive/negative)
  const arabicCount = Math.floor(count * 0.3);
  for (let i = 0; i < arabicCount; i++) {
    reviews.push(generateArabicReview());
  }

  // 10% Noise/irrelevant
  const noiseCount = count - englishCount - arabicCount;
  for (let i = 0; i < noiseCount; i++) {
    reviews.push(generateNoisyReview());
  }

  // Shuffle
  return reviews.sort(() => Math.random() - 0.5);
}

// Main execution
const productName = process.argv[2] || "Baby Product";
const count = parseInt(process.argv[3] || "100");

if (count < 10 || count > 500) {
  console.error("Review count must be between 10 and 500");
  process.exit(1);
}

console.log(`Generating ${count} reviews for "${productName}"...`);

const reviews = generateDataset(count);

const outputPath = path.join(__dirname, "../data", `reviews-${Date.now()}.json`);
fs.writeFileSync(outputPath, JSON.stringify(reviews, null, 2));

console.log(`✅ Generated ${reviews.length} reviews`);
console.log(`📁 Saved to: ${outputPath}`);
console.log(
  `\n📊 Distribution:\n` +
    `   Positive (5★/4★): ${reviews.filter((r) => r.rating >= 4).length}\n` +
    `   Neutral (3★): ${reviews.filter((r) => r.rating === 3).length}\n` +
    `   Negative (1★/2★): ${reviews.filter((r) => r.rating <= 2).length}`
);
