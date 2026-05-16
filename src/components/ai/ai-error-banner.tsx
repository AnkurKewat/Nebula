"use client";

import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AiErrorCode } from "@/lib/ai/types";
import { cn } from "@/utils/cn";

export type AiErrorBannerProps = {
  code?: AiErrorCode;
  message: string;
  onRetry?: () => void;
  className?: string;
};

export function AiErrorBanner({
  code,
  message,
  onRetry,
  className,
}: AiErrorBannerProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-rose-400/20 bg-rose-500/[0.08] px-4 py-3.5 text-rose-100/95 shadow-[0_0_0_1px_rgba(244,63,94,0.08)_inset]",
        className,
      )}
      role="alert"
    >
      <div className="flex gap-3">
        <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-300/90" aria-hidden />
        <div className="min-w-0 space-y-1">
          <p className="text-[13px] font-semibold tracking-tight text-rose-50/95">
            Something went wrong
          </p>
          <p className="text-[13px] leading-snug text-rose-100/85">{message}</p>
          {code ? (
            <p className="font-mono text-[11px] uppercase tracking-wider text-rose-200/55">
              {code}
            </p>
          ) : null}
        </div>
      </div>
      {onRetry ? (
        <div className="flex justify-end">
          <Button type="button" variant="outline" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
