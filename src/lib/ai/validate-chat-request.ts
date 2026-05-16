import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

export type ChatClientMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ValidatedChatBody =
  | { ok: true; messages: ChatClientMessage[] }
  | { ok: false; message: string };

const MAX_MESSAGES = 32;
const MAX_CHARS_PER_MESSAGE = 12_000;

export function validateChatRequest(body: unknown): ValidatedChatBody {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "Request body must be a JSON object." };
  }

  const { messages } = body as Record<string, unknown>;

  if (!Array.isArray(messages)) {
    return { ok: false, message: "`messages` must be an array." };
  }

  if (messages.length === 0) {
    return { ok: false, message: "`messages` cannot be empty." };
  }

  if (messages.length > MAX_MESSAGES) {
    return {
      ok: false,
      message: `Too many messages (max ${MAX_MESSAGES}).`,
    };
  }

  const out: ChatClientMessage[] = [];

  for (let i = 0; i < messages.length; i++) {
    const row = messages[i];
    if (!row || typeof row !== "object") {
      return { ok: false, message: `Invalid message at index ${i}.` };
    }
    const { role, content } = row as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") {
      return {
        ok: false,
        message: `Message ${i}: role must be "user" or "assistant".`,
      };
    }
    if (typeof content !== "string") {
      return { ok: false, message: `Message ${i}: content must be a string.` };
    }
    const trimmed = content.trim();
    if (trimmed.length === 0) {
      return { ok: false, message: `Message ${i}: content cannot be empty.` };
    }
    if (trimmed.length > MAX_CHARS_PER_MESSAGE) {
      return {
        ok: false,
        message: `Message ${i}: content exceeds maximum length.`,
      };
    }
    out.push({ role, content: trimmed });
  }

  const last = out[out.length - 1];
  if (last.role !== "user") {
    return {
      ok: false,
      message: "The last message must be from the user.",
    };
  }

  return { ok: true, messages: out };
}

export function toOpenAIChatMessages(
  clientMessages: ChatClientMessage[],
  systemContent: string,
): ChatCompletionMessageParam[] {
  return [
    { role: "system", content: systemContent },
    ...clientMessages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];
}
