"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type = "text", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "h-10 w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 text-sm text-foreground shadow-[0_1px_0_rgba(255,255,255,0.02)_inset] outline-none transition-[border-color,box-shadow,background-color] duration-300 [transition-timing-function:var(--ease-premium)] placeholder:text-muted/60 hover:border-white/[0.14] focus:border-white/[0.2] focus:bg-white/[0.04] focus:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_0_24px_rgba(255,255,255,0.04)]",
        className,
      )}
      {...props}
    />
  );
});
