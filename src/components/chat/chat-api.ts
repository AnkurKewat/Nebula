/**
 * Chat UI integration: streaming transport used by hooks and panels.
 * Server logic remains in `@/lib/openai` and `/api/chat`.
 */

export type { AiStreamHandlers } from "@/lib/ai/stream-client";
export { consumeChatStream } from "@/lib/ai/stream-client";
