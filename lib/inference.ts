import axios from "axios";

/**
 * API client for Groq/OpenRouter inference
 * Handles both English and Arabic verdict generation
 * Production-grade with timeout, retry, and error handling
 */

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Validate API keys on startup
if (typeof window === 'undefined') {
  if (!OPENROUTER_API_KEY && !GROQ_API_KEY) {
    console.warn('⚠️  WARNING: Neither OPENROUTER_API_KEY nor GROQ_API_KEY is configured. Inference will fail.');
  }
}

export interface InferenceOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  provider?: "openrouter" | "groq";
  timeout?: number;
  maxRetries?: number;
}

const DEFAULT_OPTIONS: InferenceOptions = {
  model: process.env.OPENROUTER_MODEL || "gpt-3.5-turbo",
  temperature: 0.7,
  maxTokens: 1200,
  provider: "openrouter",
  timeout: 30000, // 30 seconds
  maxRetries: 2,
};

// Exponential backoff for retries
const getRetryDelay = (attempt: number): number => {
  return Math.min(1000 * Math.pow(2, attempt), 10000);
};

/**
 * Call Groq/OpenRouter API with structured prompt
 * Includes automatic retry with exponential backoff
 */
export async function callInferenceAPI(
  systemPrompt: string,
  userPrompt: string,
  options: InferenceOptions = {}
): Promise<string> {
  const config = { ...DEFAULT_OPTIONS, ...options };
  let lastError: Error | null = null;
  let attemptedGroqFallback = false;

  if (config.provider === "groq" && !GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY not configured. Please set GROQ_API_KEY environment variable.");
  }

  if (config.provider === "openrouter" && !OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY not configured. Please set OPENROUTER_API_KEY environment variable.");
  }

  // Retry logic with exponential backoff
  for (let attempt = 0; attempt <= (config.maxRetries || 0); attempt++) {
    try {
      if (config.provider === "groq") {
        return await callGroq(systemPrompt, userPrompt, config);
      } else {
        return await callOpenRouter(systemPrompt, userPrompt, config);
      }
    } catch (error) {
      lastError = error as Error;
      const isLastAttempt = attempt === (config.maxRetries || 0);

      if (lastError.message.includes("status 402")) {
        throw new Error(`Inference API error: ${lastError.message}`);
      }

      // If OpenRouter failed and GROQ_API_KEY is available, try Groq once
      if (!attemptedGroqFallback && config.provider === 'openrouter' && GROQ_API_KEY) {
        attemptedGroqFallback = true;
        try {
          console.warn('OpenRouter failed — attempting GROQ fallback');
          return await callGroq(systemPrompt, userPrompt, { ...config, provider: 'groq' });
        } catch (gErr) {
          console.warn('GROQ fallback failed:', (gErr as Error).message);
          lastError = gErr as Error;
        }
      }

      if (isLastAttempt) {
        console.error(`Inference API failed after ${attempt + 1} attempts:`, lastError);
        // Normalize the thrown error so upstream handlers can classify it
        throw new Error(`Inference API error: ${lastError?.message || "Unknown"}`);
      }

      const delay = getRetryDelay(attempt);
      console.warn(`Inference API attempt ${attempt + 1} failed, retrying in ${delay}ms...`, lastError.message);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError || new Error("Unknown error in callInferenceAPI");
}

/**
 * Call Groq API with timeout
 */
async function callGroq(
  systemPrompt: string,
  userPrompt: string,
  config: InferenceOptions
): Promise<string> {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: config.model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: config.temperature,
        max_tokens: config.maxTokens,
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: config.timeout,
      }
    );

    if (!response.data?.choices?.[0]?.message?.content) {
      throw new Error("Invalid response format from Groq API");
    }

    return response.data.choices[0].message.content;
  } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const err = error as any;
    if (err.code === 'ECONNABORTED') {
      throw new Error(`Groq API timeout after ${config.timeout}ms`);
    }
    if (err.response?.status === 429) {
      throw new Error("Groq API rate limited. Please try again later.");
    }
    if (err.response?.status === 401) {
      throw new Error("Groq API authentication failed. Check GROQ_API_KEY.");
    }
    // Normalize error message for upstream handlers
    const status = err.response?.status;
    throw new Error(`Groq API error${status ? ` (status ${status})` : ""}: ${err.message || "Unknown"}`);
  }
}

/**
 * Call OpenRouter API with timeout
 */
async function callOpenRouter(
  systemPrompt: string,
  userPrompt: string,
  config: InferenceOptions
): Promise<string> {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: config.model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      temperature: config.temperature,
      max_tokens: config.maxTokens,
    },
    {
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}`,
        "X-Title": "Moms Verdict Engine",
      },
      timeout: config.timeout,
    }
    );

    if (!response.data?.choices?.[0]?.message?.content) {
      throw new Error("Invalid response format from OpenRouter API");
    }

    return response.data.choices[0].message.content;
  } catch (error) {
    const err = error as { code?: string; response?: { status: number; data?: unknown; }; message: string; };
    if (err.code === 'ECONNABORTED') {
      throw new Error(`OpenRouter API timeout after ${config.timeout}ms`);
    }
    if (err.response?.status === 429) {
      throw new Error("OpenRouter API rate limited. Please try again later.");
    }
    if (err.response?.status === 401) {
      throw new Error("OpenRouter API authentication failed. Check OPENROUTER_API_KEY.");
    }
    if (err.response?.status === 503) {
      throw new Error("OpenRouter API is temporarily unavailable. Please try again later.");
    }
    // Log provider error body for easier diagnosis (no secrets)
    if (err.response?.data) {
      console.error("OpenRouter response body:", JSON.stringify(err.response.data));
      // If the model id is invalid, attempt a safe fallback to a common chat model
      try {
        const body = err.response.data as any;
        const msg = body?.error?.message || '';
        if (msg.includes('not a valid model ID') && config.model !== 'gpt-3.5-turbo') {
          console.warn('OpenRouter model invalid, retrying with fallback model gpt-3.5-turbo');
          const fallbackResp = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
              model: 'gpt-3.5-turbo',
              messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt },
              ],
            },
            {
              headers: {
                Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}`,
                "X-Title": "Moms Verdict Engine",
              },
              timeout: config.timeout,
            }
          );

          if (fallbackResp.data?.choices?.[0]?.message?.content) {
            return fallbackResp.data.choices[0].message.content;
          }
        }
      } catch (fallbackErr) {
        console.warn('Fallback model attempt failed:', (fallbackErr as Error).message);
      }
    }
    const status = err.response?.status;
    throw new Error(`OpenRouter API error${status ? ` (status ${status})` : ""}: ${err.message || "Unknown"}`);
  }
}

/**
 * Parse JSON response safely
 */
export function parseJSONResponse(response: string): Record<string, unknown> {
  // Robust JSON extractor that handles fenced code blocks, extra text,
  // and provider responses that wrap JSON in additional content.
  try {
    // 1) If JSON is inside a fenced code block (```json ... ```), prefer that
    const codeFence = response.match(/```(?:json)?\n([\s\S]*?)```/i);
    if (codeFence) {
      try {
        const parsed = JSON.parse(codeFence[1]);
        normalizeConfidence(parsed);
        return parsed;
      } catch (e) {
        // fallthrough to other strategies
      }
    }

    // 2) Try to find the longest balanced-brace JSON substring by scanning
    const candidates: string[] = [];
    for (let i = 0; i < response.length; i++) {
      if (response[i] !== '{') continue;
      let depth = 0;
      let inString = false;
      let escape = false;
      for (let j = i; j < response.length; j++) {
        const ch = response[j];
        if (escape) {
          escape = false;
          continue;
        }
        if (ch === '\\') {
          escape = true;
          continue;
        }
        if (ch === '"') {
          inString = !inString;
          continue;
        }
        if (inString) continue;
        if (ch === '{') depth++;
        if (ch === '}') depth--;
        if (depth === 0) {
          candidates.push(response.slice(i, j + 1));
          break;
        }
      }
    }

    // Try parsing candidates choosing the largest valid JSON block
    candidates.sort((a, b) => b.length - a.length);
    for (const cand of candidates) {
      try {
        const parsed = JSON.parse(cand);
        normalizeConfidence(parsed);
        return parsed;
      } catch (e) {
        // ignore and continue
      }
    }

    // 3) As a last resort, try a simple regex match for a JSON-like substring
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        normalizeConfidence(parsed);
        return parsed;
      } catch (e) {
        // fall through
      }
    }

    throw new Error('No JSON found in response');
  } catch (error) {
    console.error('JSON parse error:', error);
    // include a short truncated snippet for diagnosis
    const snippet = response.slice(0, 2000);
    throw new Error(`Failed to parse response: ${snippet}`);
  }
}

function normalizeConfidence(obj: any) {
  if (!obj || typeof obj !== 'object') return;
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (k === 'confidence' && typeof v === 'number') {
      if (v > 1 && v <= 100) obj[k] = v / 100;
      else if (v > 1) obj[k] = 1;
    } else if (typeof v === 'object') {
      normalizeConfidence(v);
    }
  }
}

/**
 * Format reviews array for prompt injection
 */
export function formatReviewsForPrompt(reviews: string[]): string {
  return reviews
    .map((review, index) => `${index + 1}. ${review}`)
    .join("\n\n");
}

/**
 * Extract evidence quotes from text (max 12 words)
 */
export function extractQuote(text: string): string {
  const words = text.split(/\s+/).slice(0, 12);
  return words.join(" ");
}
