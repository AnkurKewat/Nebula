"use client";

import { useCallback, useRef, useState, useEffect, useMemo } from "react";

import { AIChatPanel } from "@/components/chat/ai-chat-panel";
import { useChatStream } from "@/components/chat/use-chat-stream";
import { useChatHistory } from "@/hooks/use-chat-history";
import { AiErrorBanner } from "@/components/ai/ai-error-banner";
import { Button } from "@/components/ui/button";
import type { AiErrorCode } from "@/lib/ai/types";
import { demoChatThread } from "@/lib/chat-demo-messages";
import type { ChatMessage } from "@/types/chat";
import { cn } from "@/utils/cn";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export type ChatWorkspaceProps = {
  initialMessages?: readonly ChatMessage[];
};

export function ChatWorkspace({
  initialMessages = demoChatThread,
}: ChatWorkspaceProps) {
  const {
    conversations,
    currentConversation,
    currentId,
    isLoaded,
    createConversation,
    updateConversation,
    deleteConversation,
    selectConversation,
  } = useChatHistory();

  // Load demo thread initially if history is empty
  useEffect(() => {
    if (isLoaded && conversations.length === 0) {
      createConversation([...initialMessages], "Demo Conversation");
    } else if (isLoaded && !currentId && conversations.length > 0) {
      selectConversation(conversations[0].id);
    }
  }, [isLoaded, conversations.length, currentId, createConversation, selectConversation, initialMessages]);

  const activeMessages = currentConversation?.messages || [];
  const messagesRef = useRef(activeMessages);
  messagesRef.current = activeMessages;

  const [error, setError] = useState<{
    code?: AiErrorCode;
    message: string;
  } | null>(null);

  const { streamCompletion, cancel } = useChatStream();

  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamingContent, setStreamingContent] = useState("");

  const displayMessages = useMemo(() => {
    if (!streamingId) return activeMessages;
    return activeMessages.map((m) =>
      m.id === streamingId ? { ...m, content: streamingContent } : m,
    );
  }, [activeMessages, streamingId, streamingContent]);

  const toApiMessages = useCallback((list: ChatMessage[]) => {
    return list
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }));
  }, []);

  const handleSend = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setError(null);

      // If no conversation is selected, create one
      let targetId = currentId;
      if (!targetId) {
        targetId = createConversation([], "New Conversation");
      }

      const userMessage: ChatMessage = {
        id: newId(),
        role: "user",
        label: "You",
        content: trimmed,
      };

      const assistantId = newId();
      const assistantPlaceholder: ChatMessage = {
        id: assistantId,
        role: "assistant",
        label: "Nebula",
        content: "",
        variant: "accent",
      };

      const prior = messagesRef.current;
      const newMessages = [...prior, userMessage, assistantPlaceholder];
      
      // Update local storage instantly with the user message and placeholder
      updateConversation(targetId, newMessages);
      setStreamingId(assistantId);
      setStreamingContent("");

      const history = toApiMessages([...prior, userMessage]);

      await streamCompletion(history, {
        onDelta: (chunk) => {
          setStreamingContent((prev) => prev + chunk);
        },
        onDone: () => {
          setStreamingContent((finalContent) => {
            const currentList = messagesRef.current;
            const updatedList = currentList.map((m) =>
              m.id === assistantId ? { ...m, content: finalContent } : m,
            );
            updateConversation(targetId, updatedList);
            return "";
          });
          setStreamingId(null);
        },
        onError: (code, message) => {
          setError({ code, message });
          setStreamingContent((finalContent) => {
            const currentList = messagesRef.current;
            if (finalContent === "") {
               updateConversation(targetId, currentList.slice(0, -1));
            } else {
               updateConversation(targetId, currentList.map((m) =>
                 m.id === assistantId ? { ...m, content: finalContent } : m,
               ));
            }
            return "";
          });
          setStreamingId(null);
        },
      });
    },
    [streamCompletion, toApiMessages, currentId, createConversation, updateConversation],
  );

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 pb-16">
      {/* Main Chat Panel */}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {error ? (
          <AiErrorBanner
            code={error.code}
            message={error.message}
            onRetry={() => {
              setError(null);
              cancel();
            }}
          />
        ) : null}
        <AIChatPanel
          threadTitle={currentConversation?.title || "New Conversation"}
          threadSubtitle={
            currentConversation
              ? `Updated ${new Date(currentConversation.updatedAt).toLocaleTimeString()}`
              : "Start typing to begin"
          }
          messages={displayMessages}
          streamingId={streamingId}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}
