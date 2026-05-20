"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "relative overflow-hidden bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.18)] transition-[transform,box-shadow,background-color] hover:bg-neutral-200 hover:shadow-[0_0_32px_rgba(255,255,255,0.25)] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
  secondary:
    "border border-white/[0.08] bg-white/[0.03] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.03)_inset] backdrop-blur-md transition-[background-color,border-color,box-shadow] hover:border-white/[0.14] hover:bg-white/[0.06] hover:shadow-[0_12px_32px_rgba(0,0,0,0.6)] focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
  ghost:
    "text-muted transition-[background-color,color] hover:bg-white/[0.05] hover:text-foreground focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
  outline:
    "border border-white/[0.12] bg-transparent text-foreground transition-[background-color,border-color] hover:border-white/[0.22] hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 gap-1.5 rounded-[11px] px-3.5 text-xs",
  md: "h-10 gap-2 rounded-xl px-4 text-sm",
  lg: "h-11 gap-2 rounded-xl px-5 text-sm",
  icon: "h-10 w-10 flex items-center justify-center rounded-xl",
};

export function buttonStyles(
  args: Partial<Pick<ButtonProps, "variant" | "size" | "className">> = {},
) {
  const { variant = "primary", size = "md", className } = args;
  return cn(
    "relative inline-flex items-center justify-center font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-300 [transition-timing-function:var(--ease-premium)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-[0.38]",
    variants[variant],
    sizes[size],
    className,
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      disabled,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={buttonStyles({ variant, size, className })}
        aria-busy={isLoading}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span
            className="size-4 animate-spin rounded-full border-2 border-white/25 border-t-white"
            aria-hidden
          />
        ) : (
          children
        )}
      </button>
    );
  },
);
