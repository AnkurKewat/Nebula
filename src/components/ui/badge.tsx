import { type HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted/80 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset] transition-all duration-300",
        className,
      )}
      {...props}
    />
  );
}
