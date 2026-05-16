import { AI_TASKS, MAX_PROMPT_CHARS, type AITask, type AiStreamRequest } from "./types";

function isAITask(value: string): value is AITask {
  return (AI_TASKS as readonly string[]).includes(value);
}

export type ValidatedStreamRequest = { ok: true; data: AiStreamRequest } | { ok: false; message: string };

export function validateStreamRequest(body: unknown): ValidatedStreamRequest {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "Request body must be a JSON object." };
  }

  const { task, prompt } = body as Record<string, unknown>;

  if (typeof task !== "string" || !isAITask(task)) {
    return {
      ok: false,
      message: `Invalid task. Expected one of: ${AI_TASKS.join(", ")}.`,
    };
  }

  if (typeof prompt !== "string") {
    return { ok: false, message: "Prompt must be a string." };
  }

  const trimmed = prompt.trim();
  if (trimmed.length === 0) {
    return { ok: false, message: "Prompt cannot be empty." };
  }

  if (trimmed.length > MAX_PROMPT_CHARS) {
    return {
      ok: false,
      message: `Prompt exceeds maximum length of ${MAX_PROMPT_CHARS} characters.`,
    };
  }

  return { ok: true, data: { task, prompt: trimmed } };
}
