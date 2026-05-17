"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquarePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { ChatOnboarding } from "@/components/chat/chat-onboarding";
import { EmptyState } from "@/components/ui/empty-state";
import { PromptInput } from "@/components/prompt/prompt-input";
import { GlassCard } from "@/components/ui/glass-card";
import { EASE_PREMIUM } from "@/lib/motion";
import type { ChatMessage } from "@/types/chat";
import { cn } from "@/utils/cn";

export interface AIChatPanelProps {
  threadTitle: string;
  threadSubtitle?: string;
  messages: readonly ChatMessage[];
  streamingId?: string | null;
  promptPlaceholder?: string;
  promptHint?: string;
  onSend?: (text: string) => void | Promise<void>;
  className?: string;
}

export function AIChatPanel({
  threadTitle,
  threadSubtitle,
  messages,
  streamingId,
  promptPlaceholder = "Ask for code, copy, UI, or architecture help…",
  promptHint = "Shift+Enter newline · ⌘Enter to send (coming soon)",
  onSend,
  className,
}: AIChatPanelProps) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const prevMessagesLength = useRef(messages.length);

  useEffect(() => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 150;
      const isNewMessage = messages.length > prevMessagesLength.current;

      if (isNearBottom || isNewMessage) {
        scrollRef.current.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: isNewMessage ? "smooth" : "auto",
        });
      }
    }
    prevMessagesLength.current = messages.length;
  }, [messages]);

  const reduceMotion = useReducedMotion();

  const submitMessage = onSend ?? (async () => { });

  const handleSend = async (textOverride?: string | any) => {
    const text = typeof textOverride === "string" ? textOverride : draft.trim();

    if (!text) return;

    setSending(true);

    try {
      await submitMessage(text);
      setDraft("");
    } finally {
      setSending(false);
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <GlassCard
      interaction="none"
      initial={false}
      className={cn("p-0 overflow-hidden flex flex-col h-[700px] max-h-[85vh]", className)}
    >
      <div className="border-b border-white/[0.06] bg-white/[0.02] px-4 py-3.5 sm:px-6 sm:py-4 shrink-0">
        <p className="text-[14.5px] font-semibold tracking-tight text-foreground sm:text-[15px]">
          {threadTitle}
        </p>

        {threadSubtitle ? (
          <p className="mt-1 text-[12px] leading-snug text-muted/90 sm:text-[13px]">
            {threadSubtitle}
          </p>
        ) : null}
      </div>

      <div className="flex-1 min-h-0 relative">
        <div
          ref={scrollRef}
          className="absolute inset-0 overflow-y-auto px-4 py-6 sm:px-6 space-y-6 scrollbar-hide"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {isEmpty ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                className="h-full flex items-center justify-center"
              >
                <ChatOnboarding 
                  onSelectPrompt={(p) => {
                    setDraft(p);
                    handleSend(p);
                  }} 
                />
              </motion.div>
            ) : (
              messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.05,
                    duration: 0.35,
                    ease: EASE_PREMIUM,
                  }}
                  className="flex flex-col"
                >
                  <MessageBubble message={message} isStreaming={message.id === streamingId} />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-white/[0.01] px-4 py-3 sm:px-6 border-t border-white/[0.06] shrink-0">
        <PromptInput
          value={draft}
          onChange={setDraft}
          placeholder={promptPlaceholder}
          hint={promptHint}
          submitLabel="Send"
          isSubmitting={sending}
          submitDisabled={!draft.trim()}
          onSubmit={handleSend}
          textareaClassName="min-h-[44px] sm:min-h-[48px]"
        />
      </div>
    </GlassCard>
  );
}

function MessageBubble({ message, isStreaming }: { message: ChatMessage; isStreaming?: boolean }) {
  const isAssistant = message.role === "assistant";
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full gap-3 sm:gap-5",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full border shadow-sm sm:size-8",
          isAssistant
            ? "border-white/[0.12] bg-white/[0.04] text-white"
            : "border-white/[0.08] bg-white/[0.02] text-muted/60"
        )}
      >
        {isAssistant ? (
          <svg
            className="size-3.5 sm:size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        ) : (
          <svg
            className="size-3.5 sm:size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )}
      </div>

      <div
        className={cn(
          "flex max-w-[92%] flex-col gap-2 rounded-2xl px-4 py-3 backdrop-blur-xl sm:max-w-[82%] sm:gap-3 sm:px-5 sm:py-4 md:max-w-[75%]",
          isAssistant
            ? "border border-white/[0.08] bg-white/[0.02]"
            : "border border-white/[0.12] bg-white/[0.06] text-white"
        )}
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-muted/60 sm:text-xs">
            {message.label || (isAssistant ? "AI Assistant" : "You")}
          </span>
        </div>

        <div
          className={cn(
            "prose prose-invert max-w-none overflow-x-hidden text-[14px] leading-relaxed sm:text-[14.5px]",
            "prose-p:leading-7",
            "prose-pre:m-0 prose-pre:p-0",
            "prose-code:text-neutral-200",
            isAssistant ? "text-foreground/90" : "text-white/90"
          )}
        >
          {isAssistant ? (
            message.content ? (
              <ReactMarkdown
                components={{
                  code({
                    inline,
                    className,
                    children,
                    ...props
                  }: any) {
                    const match = /language-(\w+)/.exec(
                      className || ""
                    );

                    return !inline && match ? (
                      <div className="my-4 overflow-hidden rounded-xl border border-white/[0.08] bg-black shadow-2xl sm:rounded-2xl">
                        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2 text-[11px] text-muted/60 sm:text-xs">
                          <span className="font-mono uppercase tracking-wider">{match[1]}</span>

                          <button
                            className="transition hover:text-white"
                            onClick={() =>
                              navigator.clipboard.writeText(
                                String(children)
                              )
                            }
                          >
                            Copy
                          </button>
                        </div>

                        <div className="overflow-x-auto">
                          <SyntaxHighlighter
                            style={oneDark}
                            language={match[1]}
                            PreTag="div"
                            customStyle={{
                              margin: 0,
                              padding: "1rem",
                              background: "transparent",
                              fontSize: "13px",
                              lineHeight: "1.6",
                              borderRadius: 0,
                            }}
                            {...props}
                          >
                            {String(children).replace(/\n$/, "")}
                          </SyntaxHighlighter>
                        </div>
                      </div>
                    ) : (
                      <code className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[13px] text-neutral-200 ring-1 ring-white/10 sm:py-1">
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.content + (isStreaming ? " ▍" : "")}
              </ReactMarkdown>
            ) : (
              <div className="flex items-center gap-1.5 py-1">
                <motion.span
                  className="size-1.5 rounded-full bg-white/40"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.span
                  className="size-1.5 rounded-full bg-white/40"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                />
                <motion.span
                  className="size-1.5 rounded-full bg-white/40"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                />
              </div>
            )
          ) : (
            <span className="whitespace-pre-wrap">
              {message.content}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}