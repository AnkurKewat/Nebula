"use client";

import { cn } from "@/utils/cn";

export type AiGenerationSpinnerProps = {
  label?: string;
  className?: string;
};

export function AiGenerationSpinner({
  label = "Generating response…",
  className,
}: AiGenerationSpinnerProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[13px] text-muted/95",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span
        className="size-4 shrink-0 animate-spin rounded-full border-2 border-white/15 border-t-indigo-400"
        aria-hidden
      />
      <span>{label}</span>
    </div>
  );
}
