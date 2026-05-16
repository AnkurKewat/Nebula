import type { AiErrorCode, AiStreamRequest, ApiErrorBody, SsePayload } from "./types";

export type AiStreamHandlers = {
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (code: AiErrorCode, message: string) => void;
};

function parseSseBlock(block: string): SsePayload | null {
  const line = block.trim();
  if (!line.startsWith("data:")) return null;
  const payload = line.startsWith("data: ") ? line.slice(6) : line.slice(5).trimStart();
  if (!payload) return null;
  try {
    return JSON.parse(payload) as SsePayload;
  } catch {
    return null;
  }
}

function flushSseBuffer(
  buffer: string,
  handlers: AiStreamHandlers,
): { remainder: string; shouldStop: boolean } {
  const parts = buffer.split("\n\n");
  const remainder = parts.pop() ?? "";
  let shouldStop = false;

  for (const raw of parts) {
    const payload = parseSseBlock(raw);
    if (!payload) continue;
    if (payload.type === "delta") {
      handlers.onDelta(payload.text);
    } else if (payload.type === "done") {
      handlers.onDone();
      shouldStop = true;
    } else if (payload.type === "error") {
      handlers.onError(payload.code, payload.message);
      shouldStop = true;
    }
  }

  return { remainder, shouldStop };
}

/**
 * POSTs JSON to an SSE endpoint using the shared `delta` / `done` / `error` payload shape.
 */
export async function consumeJsonSseStream(
  url: string,
  body: unknown,
  handlers: AiStreamHandlers,
  options: { signal?: AbortSignal } = {},
): Promise<void> {
  const { signal } = options;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    if (signal?.aborted) {
      handlers.onError("CLIENT_ABORT", "Request cancelled.");
      return;
    }
    const message = err instanceof Error ? err.message : "Network error.";
    handlers.onError("UNKNOWN", message);
    return;
  }

  if (!response.ok) {
    let message = response.statusText || "Request failed.";
    let code: AiErrorCode = "UNKNOWN";
    try {
      const jsonBody = (await response.json()) as ApiErrorBody;
      if (jsonBody?.error?.message) message = jsonBody.error.message;
      if (jsonBody?.error?.code) code = jsonBody.error.code;
    } catch {
      /* keep defaults */
    }
    handlers.onError(code, message);
    return;
  }

  if (!response.body) {
    handlers.onError("UNKNOWN", "No response body.");
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const { remainder, shouldStop } = flushSseBuffer(buffer, handlers);
      buffer = remainder;
      if (shouldStop) return;
    }

    if (buffer.trim()) {
      const { shouldStop } = flushSseBuffer(`${buffer}\n\n`, handlers);
      if (!shouldStop) {
        handlers.onDone();
      }
    } else {
      handlers.onDone();
    }
  } catch (err) {
    if (signal?.aborted) {
      handlers.onError("CLIENT_ABORT", "Request cancelled.");
      return;
    }
    const message = err instanceof Error ? err.message : "Stream read failed.";
    handlers.onError("UNKNOWN", message);
  } finally {
    reader.releaseLock();
  }
}

/**
 * Workspace multi-turn chat (user/assistant history) — streams markdown/plain text.
 */
export async function consumeChatStream(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  handlers: AiStreamHandlers,
  options: { signal?: AbortSignal } = {},
): Promise<void> {
  return consumeJsonSseStream("/api/chat", { messages }, handlers, options);
}

/**
 * Single-task AI tools (explainer / UI / copy).
 */
export async function consumeAiStream(
  request: AiStreamRequest,
  handlers: AiStreamHandlers,
  options: { signal?: AbortSignal } = {},
): Promise<void> {
  return consumeJsonSseStream("/api/ai/stream", request, handlers, options);
}
