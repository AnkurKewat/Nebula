import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

import { encodeSseData } from "@/lib/ai/sse-encode";
import type { AiErrorCode } from "@/lib/ai/types";

const DEFAULT_MODEL = "gpt-4o-mini";

const SSE_HEADERS = {
  "Content-Type": "text/event-stream; charset=utf-8",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
  "X-Accel-Buffering": "no",
} as const;

// ——— Environment ———

export function isOpenAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

export function getOpenAIApiKeyOrNull(): string | null {
  const key = process.env.OPENAI_API_KEY?.trim();
  return key && key.length > 0 ? key : null;
}

export function requireOpenAIApiKey(): string {
  const key = getOpenAIApiKeyOrNull();
  if (!key) {
    throw new Error("OPENAI_API_KEY is not set");
  }
  return key;
}

export function getOpenAIModel(): string {
  const m = process.env.OPENAI_MODEL?.trim();
  return m && m.length > 0 ? m : DEFAULT_MODEL;
}

// ——— Client ———

/**
 * Creates a fresh SDK client per call (appropriate for serverless route handlers).
 */
export function createOpenAIClient(): OpenAI {
  return new OpenAI({ apiKey: requireOpenAIApiKey() });
}

// ——— SSE streaming ———

function mapOpenAIError(err: unknown): { code: AiErrorCode; message: string } {
  if (err && typeof err === "object" && "status" in err) {
    const status = (err as { status?: number }).status;
    if (status === 401 || status === 403) {
      return { code: "CONFIGURATION", message: "OpenAI rejected the API credentials." };
    }
    if (status === 429) {
      return { code: "UPSTREAM", message: "Rate limited by the model provider. Try again shortly." };
    }
  }
  if (err instanceof Error) {
    return { code: "UPSTREAM", message: err.message };
  }
  return { code: "UNKNOWN", message: "An unexpected error occurred while streaming." };
}

/**
 * Streams a chat completion as Server-Sent Events (`data:` JSON payloads: `delta`, `done`, `error`).
 */
export function createChatCompletionSseResponse(
  openai: OpenAI,
  messages: ChatCompletionMessageParam[],
  options: { signal?: AbortSignal } = {},
): Response {
  const model = getOpenAIModel();
  const { signal } = options;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const enqueue = (chunk: Uint8Array) => {
        controller.enqueue(chunk);
      };

      try {
        const completion = await openai.chat.completions.create(
          {
            model,
            messages,
            stream: true,
            temperature: 0.4,
          },
          { signal },
        );

        for await (const part of completion) {
          const token = part.choices[0]?.delta?.content ?? "";
          if (token) {
            enqueue(encodeSseData({ type: "delta", text: token }));
          }
        }

        enqueue(encodeSseData({ type: "done" }));
      } catch (err) {
        if (signal?.aborted) {
          enqueue(
            encodeSseData({
              type: "error",
              code: "CLIENT_ABORT",
              message: "The request was cancelled.",
            }),
          );
        } else {
          const mapped = mapOpenAIError(err);
          enqueue(encodeSseData({ type: "error", code: mapped.code, message: mapped.message }));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      /* ReadableStream default teardown */
    },
  });

  return new Response(stream, { headers: SSE_HEADERS });
}
