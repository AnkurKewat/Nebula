/**
 * Chat frontend: streaming workspace, panels, and hooks.
 */

export { AIChatPanel } from "./ai-chat-panel";
export type { AIChatPanelProps } from "./ai-chat-panel";
export { ChatWorkspace } from "./chat-workspace";
export type { ChatWorkspaceProps } from "./chat-workspace";
export { consumeChatStream } from "./chat-api";
export type { AiStreamHandlers } from "./chat-api";
export { useChatStream } from "./use-chat-stream";
export type { ChatApiMessage } from "./use-chat-stream";
