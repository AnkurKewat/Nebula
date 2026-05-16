import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Content } from "@google/generative-ai";

/**
 * Updated for May 2026: 
 * gemini-1.5-flash is discontinued. 
 * Use "gemini-3.1-flash-lite" for cost-efficiency 
 * or "gemini-2.0-flash" for high-speed reasoning.
 */
const DEFAULT_GEMINI_MODEL = "gemini-3.1-flash-lite";

function firstEnv(...names: string[]): string | null {
  for (const name of names) {
    const v = process.env[name]?.trim();
    if (v) return v;
  }
  return null;
}

/**
 * Google AI Studio / Gemini keys — accepts common env names so `.env.local` matches docs users follow.
 */
export function getGeminiApiKeyOrNull(): string | null {
  return firstEnv(
    "GEMINI_API_KEY",
    "GOOGLE_GENERATIVE_AI_API_KEY",
    "GOOGLE_API_KEY",
  );
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKeyOrNull() !== null;
}

/**
 * Gets the Model ID from environment or uses the 2026 stable default.
 */
export function getGeminiModelId(): string {
  const modelId = firstEnv("GEMINI_MODEL") ?? DEFAULT_GEMINI_MODEL;

  // Guard against old model names accidentally left in .env files
  if (modelId.includes("gemini-1.5")) {
    console.warn(`[Warning]: ${modelId} is deprecated. Falling back to ${DEFAULT_GEMINI_MODEL}`);
    return DEFAULT_GEMINI_MODEL;
  }

  return modelId;
}

export function createGoogleGenerativeAI(): GoogleGenerativeAI {
  const key = getGeminiApiKeyOrNull();
  if (!key) {
    throw new Error("Gemini API key is not set (GEMINI_API_KEY or GOOGLE_API_KEY).");
  }
  return new GoogleGenerativeAI(key);
}

export function clientMessagesToGeminiHistory(
  messages: readonly { role: "user" | "assistant"; content: string }[],
): Content[] {
  if (messages.length <= 1) return [];
  return messages.slice(0, -1).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
}