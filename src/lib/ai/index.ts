/**
 * Shared AI contracts and client-side streaming helpers (browser `fetch`).
 * Server OpenAI SDK usage: `@/lib/openai`.
 */

export type {
  AITask,
  AiErrorCode,
  AiStreamRequest,
  ApiErrorBody,
  SsePayload,
} from "./types";
export { AI_TASKS, MAX_PROMPT_CHARS } from "./types";
export { consumeAiStream, consumeChatStream, consumeJsonSseStream } from "./stream-client";
export type { AiStreamHandlers } from "./stream-client";
export { validateStreamRequest } from "./validate-request";
export { buildChatMessages } from "./messages";
export { validateChatRequest, toOpenAIChatMessages } from "./validate-chat-request";
export type { ChatClientMessage } from "./validate-chat-request";
