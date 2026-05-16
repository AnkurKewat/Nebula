export const AI_TASKS = [
  "code-explainer",
  "ui-generator",
  "landing-copy",
  "portfolio-reviewer",
] as const;

export type AITask = (typeof AI_TASKS)[number];

export type AiStreamRequest = {
  task: AITask;
  prompt: string;
};

export type SsePayload =
  | { type: "delta"; text: string }
  | { type: "done" }
  | { type: "error"; code: AiErrorCode; message: string };

export type AiErrorCode =
  | "CONFIGURATION"
  | "VALIDATION"
  | "UPSTREAM"
  | "CLIENT_ABORT"
  | "UNKNOWN";

export type ApiErrorBody = {
  error: {
    code: AiErrorCode;
    message: string;
  };
};

export const MAX_PROMPT_CHARS = 16_000;
