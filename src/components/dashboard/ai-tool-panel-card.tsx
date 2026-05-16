"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";

import { AiErrorBanner } from "@/components/ai/ai-error-banner";
import { AiLoadingSpinner } from "@/components/ai/ai-loading-spinner";
import { MarkdownRenderer } from "@/components/ai/markdown-renderer";
import { PromptInput } from "@/components/prompt/prompt-input";
import { consumeAiStream } from "@/lib/ai/stream-client";
import type { AiErrorCode, AITask } from "@/lib/ai/types";
import { cn } from "@/utils/cn";

type StreamStatus = "idle" | "streaming" | "done" | "error";

export type AiToolPanelCardProps = {
  task: AITask;
  placeholder: string;
  title: string;
  description: string;
  accentClass: string;
  icon: ReactNode;
  submitIcon?: ReactNode;
};

export function AiToolPanelCard({
  task,
  placeholder,
  title,
  description,
  accentClass,
  icon,
  submitIcon,
}: AiToolPanelCardProps) {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [error, setError] = useState<{ code?: AiErrorCode; message: string } | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const runStream = useCallback(async () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    abortRef.current?.abort();
    setError(null);
    setOutput("");
    setStatus("streaming");

    const controller = new AbortController();
    abortRef.current = controller;

    await consumeAiStream(
      { task, prompt: trimmed },
      {
        onDelta: (chunk) => setOutput((prev) => prev + chunk),
        onDone: () => {
          setStatus("done");
          abortRef.current = null;
        },
        onError: (code, message) => {
          setError({ code, message });
          setStatus("error");
          abortRef.current = null;
        },
      },
      { signal: controller.signal },
    );
  }, [prompt, task]);

  const handleSubmit = useCallback(() => {
    void runStream();
  }, [runStream]);

  const handleStop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleRetry = useCallback(() => {
    setError(null);
    setStatus("idle");
    queueMicrotask(() => {
      void runStream();
    });
  }, [runStream]);

  return (
    <div
      className={cn(
        "group/card relative flex flex-col gap-5 overflow-hidden rounded-[24px] border border-white/[0.04] bg-white/[0.01] p-5 shadow-2xl backdrop-blur-2xl transition-all duration-500 [transition-timing-function:var(--ease-premium)] hover:border-white/[0.12] hover:bg-white/[0.02] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br p-[1px]",
          accentClass,
        )}
      >
        <div className="rounded-[15px] bg-background/80 p-4 backdrop-blur-xl transition-colors duration-500 group-hover/card:bg-background/60 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-b from-white/[0.12] to-white/[0.02] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.1)_inset,0_4px_12px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover/card:scale-105 group-hover/card:text-white">
              {icon}
            </span>
            <div>
              <p className="text-[15px] font-semibold tracking-tight text-foreground">{title}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-muted/90">{description}</p>
            </div>
          </div>
        </div>
      </div>

      <PromptInput
        value={prompt}
        onChange={setPrompt}
        placeholder={placeholder}
        textareaClassName="min-h-[72px] resize-none bg-black/20 focus:bg-black/40 transition-colors border-white/5"
        meta="Streams markdown · stop anytime"
        submitLabel={
          <span className="inline-flex items-center gap-1.5">
            {submitIcon}
            Run
          </span>
        }
        isSubmitting={status === "streaming"}
        submitDisabled={!prompt.trim()}
        onSubmit={handleSubmit}
        textareaProps={{
          "aria-label": `${title} prompt`,
        }}
      />

      {(status !== "idle" || output || error) && (
        <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-5">
          {status === "streaming" ? (
            <AiLoadingSpinner label="Streaming response…" />
          ) : null}
          {error ? (
            <AiErrorBanner code={error.code} message={error.message} onRetry={handleRetry} />
          ) : null}
          {output ? (
            <div className="max-h-[min(48vh,380px)] overflow-y-auto rounded-[16px] border border-white/[0.06] bg-black/40 px-5 py-4 text-[14px] leading-relaxed shadow-inner">
              <MarkdownRenderer content={output} />
            </div>
          ) : null}
          {status === "streaming" ? (
            <button
              type="button"
              onClick={handleStop}
              className="self-start text-[12px] font-medium text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Stop
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
