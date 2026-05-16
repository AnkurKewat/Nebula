"use client";

import { useState, useCallback, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sparkles, type LucideIcon } from "lucide-react";

import { PromptInput } from "@/components/prompt/prompt-input";
import { consumeAiStream } from "@/lib/ai/stream-client";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { EASE_PREMIUM } from "@/lib/motion";
import type { AITask } from "@/lib/ai/types";

export interface ToolWorkspaceProps {
  title: string;
  description: string;
  task: AITask;
  icon: LucideIcon;
  placeholder?: string;
  inputLabel: string;
  inputIcon: LucideIcon;
  hint?: string;
  submitLabel?: string;
}

export function ToolWorkspace({
  title,
  description,
  task,
  icon: Icon,
  placeholder,
  inputLabel,
  inputIcon: InputIcon,
  hint,
  submitLabel = "Run Analysis",
}: ToolWorkspaceProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRun = useCallback(async () => {
    if (!input.trim()) return;

    setIsProcessing(true);
    setError(null);
    setOutput("");

    try {
      await consumeAiStream(
        {
          task,
          prompt: input,
        },
        {
          onDelta: (text) => setOutput((prev) => prev + text),
          onDone: () => setIsProcessing(false),
          onError: (code, message) => {
            setError(`${code}: ${message}`);
            setIsProcessing(false);
          },
        }
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setIsProcessing(false);
    }
  }, [input, task]);

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto pb-20 pt-4 px-4 sm:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
        <p className="text-muted text-lg">{description}</p>
      </div>

      <GlassCard className="p-6 sm:p-8 flex flex-col gap-6" interaction="none">
        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <InputIcon className="size-4 text-indigo-400" />
            {inputLabel}
          </label>
          <PromptInput
            value={input}
            onChange={setInput}
            placeholder={placeholder}
            submitLabel={
              <span className="flex items-center gap-2">
                <Sparkles className="size-4" />
                {submitLabel}
              </span>
            }
            isSubmitting={isProcessing}
            submitDisabled={!input.trim() || isProcessing}
            onSubmit={handleRun}
            hint={hint}
          />
        </div>
      </GlassCard>

      <AnimatePresence>
        {(output || isProcessing || error) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Icon className="size-5 text-indigo-400" />
                Result
              </h2>
              {output && !isProcessing && (
                <Button variant="ghost" size="sm" className="gap-2 text-muted hover:text-foreground">
                  <Download className="size-4" />
                  Export
                </Button>
              )}
            </div>

            <GlassCard className="p-6 sm:p-10 min-h-[400px] relative overflow-hidden" interaction="none">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
                  {error}
                </div>
              )}

              <div className={cn(
                "prose prose-invert max-w-none prose-p:leading-7 prose-pre:p-0 prose-code:text-indigo-300",
                isProcessing && output === "" && "opacity-50"
              )}>
                {output ? (
                  <ReactMarkdown
                    components={{
                      code({ inline, className, children, ...props }: any) {
                        const match = /language-(\w+)/.exec(className || "");
                        return !inline && match ? (
                          <div className="rounded-xl overflow-hidden border border-white/10 my-6">
                            <div className="bg-zinc-900 px-4 py-2 text-xs text-zinc-400 border-b border-white/10 flex justify-between">
                              <span>{match[1]}</span>
                            </div>
                            <SyntaxHighlighter
                              style={oneDark}
                              language={match[1]}
                              PreTag="div"
                              customStyle={{ margin: 0, padding: "1.25rem", background: "#09090b", fontSize: "0.875rem" }}
                              {...props}
                            >
                              {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                          </div>
                        ) : (
                          <code className="bg-white/10 rounded px-1.5 py-0.5" {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {output + (isProcessing ? " ▍" : "")}
                  </ReactMarkdown>
                ) : isProcessing ? (
                  <div className="flex flex-col gap-4 animate-pulse pt-4">
                    <div className="h-4 bg-white/10 rounded w-3/4" />
                    <div className="h-4 bg-white/10 rounded w-1/2" />
                    <div className="h-4 bg-white/10 rounded w-5/6" />
                    <div className="h-4 bg-white/10 rounded w-2/3" />
                  </div>
                ) : null}
              </div>

              {isProcessing && (
                <div className="absolute bottom-6 right-6 flex items-center gap-2 text-xs text-indigo-400 font-medium bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20 backdrop-blur-md">
                  <Sparkles className="size-3.5 animate-spin" />
                  AI is working...
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
