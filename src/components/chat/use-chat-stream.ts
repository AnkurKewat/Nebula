"use client";

import { useCallback, useRef } from "react";

import type { AiStreamHandlers } from "@/components/chat/chat-api";
import { consumeChatStream } from "@/components/chat/chat-api";

export type ChatApiMessage = {
  role: "user" | "assistant";
  content: string;
};

/**
 * Abortable wrapper around `/api/chat` streaming for client components.
 */
export function useChatStream() {
  const abortRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const streamCompletion = useCallback(
    async (
      messages: ChatApiMessage[],
      handlers: AiStreamHandlers,
    ): Promise<void> => {
      cancel();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        await consumeChatStream(messages, handlers, { signal: controller.signal });
      } finally {
        abortRef.current = null;
      }
    },
    [cancel],
  );

  return { streamCompletion, cancel };
}
