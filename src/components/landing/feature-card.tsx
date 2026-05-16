"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/utils/cn";

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  animationDelay?: number;
  className?: string;
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  animationDelay = 0,
  className,
}: FeatureCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{
        delay: animationDelay,
        duration: 0.42,
        ease: EASE_PREMIUM,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
              transition: { duration: 0.35, ease: EASE_PREMIUM },
            }
      }
      className={cn(
        "glass-panel group relative overflow-hidden rounded-2xl border border-white/[0.06] p-7 shadow-[var(--shadow-float)] transition-[box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-premium)] hover:border-white/[0.1] hover:shadow-[var(--shadow-float-hover)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(129,140,248,0.16),transparent_48%)]" />
      </div>
      <div className="relative flex items-start gap-5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.08] to-white/[0.02] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.06)_inset] transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.03] group-hover:border-white/[0.12]">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="text-[14px] leading-relaxed text-muted/95">{description}</p>
        </div>
      </div>
    </motion.article>
  );
}
