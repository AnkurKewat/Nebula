import type { ChatClientMessage } from "@/lib/ai/validate-chat-request";
import { encodeSseData } from "@/lib/ai/sse-encode";
import type { AiErrorCode } from "@/lib/ai/types";
import {
  clientMessagesToGeminiHistory,
  createGoogleGenerativeAI,
  getGeminiModelId,
} from "@/lib/gemini";

const SSE_HEADERS = {
  "Content-Type": "text/event-stream; charset=utf-8",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
  "X-Accel-Buffering": "no",
} as const;

function mapGeminiError(err: unknown): { code: AiErrorCode; message: string } {
  if (err instanceof Error) {
    const msg = err.message.toLowerCase();
    if (msg.includes("api key") || msg.includes("403") || msg.includes("401")) {
      return { code: "CONFIGURATION", message: err.message };
    }
    if (msg.includes("429") || msg.includes("resource exhausted")) {
      return { code: "UPSTREAM", message: "Rate limited by Google. Try again shortly." };
    }
    return { code: "UPSTREAM", message: err.message };
  }
  return { code: "UNKNOWN", message: "An unexpected error occurred while streaming." };
}

/**
 * Streams a multi-turn chat over Gemini using the same SSE contract as OpenAI routes (`delta`, `done`, `error`).
 */
export function createGeminiChatSseResponse(
  systemInstruction: string,
  clientMessages: ChatClientMessage[],
  options: { signal?: AbortSignal } = {},
): Response {
  const { signal } = options;
  const last = clientMessages[clientMessages.length - 1];
  const lastUserText = last.role === "user" ? last.content : "";

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const enqueue = (chunk: Uint8Array) => {
        controller.enqueue(chunk);
      };

      try {
        const genAI = createGoogleGenerativeAI();
        const model = genAI.getGenerativeModel({
          model: getGeminiModelId(),
          systemInstruction,
        });

        const history = clientMessagesToGeminiHistory(clientMessages);
        const chat = model.startChat({ history });

        const result = await chat.sendMessageStream(lastUserText, { signal });

        for await (const chunk of result.stream) {
          let text = "";
          try {
            text = chunk.text();
          } catch {
            continue;
          }
          if (text) {
            enqueue(encodeSseData({ type: "delta", text }));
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
          const mapped = mapGeminiError(err);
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
