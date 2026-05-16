"use client";

import { cn } from "@/utils/cn";

export type AiLoadingSpinnerProps = {
  label?: string;
  className?: string;
  size?: "sm" | "md";
};

export function AiLoadingSpinner({
  label = "Generating…",
  className,
  size = "md",
}: AiLoadingSpinnerProps) {
  const dim = size === "sm" ? "size-4 border-[1.5px]" : "size-5 border-2";
  return (
    <div
      className={cn("flex items-center gap-3 text-muted", className)}
      role="status"
      aria-live="polite"
    >
      <span
        className={cn(
          dim,
          "shrink-0 animate-spin rounded-full border-white/20 border-t-indigo-300/90",
        )}
        aria-hidden
      />
      <span className="text-[13px] font-medium tracking-tight text-muted/95">{label}</span>
    </div>
  );
}
