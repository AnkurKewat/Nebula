export type ChatMessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  /** e.g. "You", "Nebula" */
  label: string;
  content: string;
  /** Visual treatment for the bubble */
  variant?: "default" | "accent";
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
}
