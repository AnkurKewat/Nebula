import { NextResponse } from "next/server";

import { getSystemPromptForTask } from "@/lib/ai/prompts";
import { validateStreamRequest } from "@/lib/ai/validate-request";
import { createGeminiChatSseResponse } from "@/lib/gemini-chat-stream";
import { isGeminiConfigured } from "@/lib/gemini";

export const maxDuration = 120;

export async function POST(req: Request) {
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error: {
          code: "CONFIGURATION" as const,
          message:
            "Gemini is not configured. Set GEMINI_API_KEY (or GOOGLE_API_KEY) in .env.local.",
        },
      },
      { status: 503 },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "VALIDATION" as const, message: "Invalid JSON body." } },
      { status: 400 },
    );
  }

  const parsed = validateStreamRequest(json);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: { code: "VALIDATION" as const, message: parsed.message } },
      { status: 400 },
    );
  }

  try {
    const systemPrompt = getSystemPromptForTask(parsed.data.task);
    const messages = [{ role: "user" as const, content: parsed.data.prompt }];
    
    return createGeminiChatSseResponse(systemPrompt, messages, { signal: req.signal });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to initialize the Gemini client.";
    return NextResponse.json(
      { error: { code: "UNKNOWN" as const, message } },
      { status: 500 },
    );
  }
}
