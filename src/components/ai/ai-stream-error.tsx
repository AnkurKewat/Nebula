"use client";

import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AiErrorCode } from "@/lib/ai/types";
import { cn } from "@/utils/cn";

export type AiStreamErrorProps = {
  code: AiErrorCode;
  message: string;
  onDismiss?: () => void;
  className?: string;
};

export function AiStreamError({ code, message, onDismiss, className }: AiStreamErrorProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-rose-400/25 bg-rose-500/[0.08] px-4 py-3 text-[13px] text-rose-100/95 shadow-[0_0_0_1px_rgba(244,63,94,0.12)]",
        className,
      )}
      role="alert"
    >
      <div className="flex gap-3">
        <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-300/90" aria-hidden />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="font-medium text-rose-50/95">Something went wrong</p>
          <p className="leading-relaxed text-rose-100/85">{message}</p>
          <p className="text-[11px] uppercase tracking-wide text-rose-200/55">Code · {code}</p>
        </div>
        {onDismiss ? (
          <Button type="button" variant="ghost" size="sm" className="shrink-0 text-rose-100/90" onClick={onDismiss}>
            Dismiss
          </Button>
        ) : null}
      </div>
    </div>
  );
}
