import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

import { getSystemPromptForTask } from "./prompts";
import type { AITask } from "./types";

export function buildChatMessages(
  task: AITask,
  userPrompt: string,
): ChatCompletionMessageParam[] {
  return [
    { role: "system", content: getSystemPromptForTask(task) },
    { role: "user", content: userPrompt },
  ];
}
