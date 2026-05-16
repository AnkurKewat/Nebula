"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";

import { springCard, springCardHover } from "@/lib/motion";
import { cn } from "@/utils/cn";

export type GlassCardProps = HTMLMotionProps<"div"> & {
  glow?: boolean;
  /** When `none`, skips hover lift/scale (e.g. full-width chat shell). */
  interaction?: "card" | "none";
};

export function GlassCard({
  className,
  glow,
  children,
  transition,
  interaction = "card",
  ...rest
}: GlassCardProps) {
  const reduceMotion = useReducedMotion();
  const mergedTransition =
    transition &&
    typeof transition === "object" &&
    !Array.isArray(transition)
      ? { ...springCard, ...transition }
      : (transition ?? springCard);

  const hoverMotion =
    interaction === "none" || reduceMotion
      ? undefined
      : {
          y: -2,
          scale: 1.008,
          transition: springCardHover,
        };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={mergedTransition}
      whileHover={hoverMotion}
      className={cn(
        "glass-panel group/card relative overflow-hidden rounded-2xl border border-white/[0.08] p-5 shadow-[var(--shadow-float)] transition-[box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-premium)] hover:border-white/[0.14] hover:shadow-[var(--shadow-float-hover)]",
        glow &&
          "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(640px_circle_at_18%_-8%,rgba(255,255,255,0.03),transparent_60%)] before:opacity-100",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
