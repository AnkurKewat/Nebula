"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import type { AnalyticsCardMetric } from "@/types/analytics";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/utils/cn";

const trendIcon = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: Minus,
} as const;

const trendClass = {
  up: "text-emerald-300/95",
  down: "text-rose-300/95",
  flat: "text-muted",
} as const;

export interface AnalyticsCardProps {
  metric: AnalyticsCardMetric;
  index?: number;
  glow?: boolean;
  className?: string;
}

export function AnalyticsCard({
  metric,
  index = 0,
  glow,
  className,
}: AnalyticsCardProps) {
  const Icon = trendIcon[metric.trend];

  return (
    <GlassCard
      glow={glow}
      transition={{ delay: index * 0.06 }}
      className={cn("p-5", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/60 sm:text-[11px]">
            {metric.label}
          </p>
          <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {metric.value}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium shadow-[0_1px_0_rgba(255,255,255,0.02)_inset]",
            trendClass[metric.trend],
          )}
        >
          <Icon className="size-3.5" aria-hidden />
          {metric.delta}
        </span>
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-muted/80">{metric.hint}</p>
      <motion.div
        aria-hidden
        className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.05] shadow-[0_1px_0_rgba(255,255,255,0.01)_inset]"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-neutral-200 via-neutral-100 to-white shadow-[0_0_12px_rgba(255,255,255,0.2)]"
          initial={{ width: "18%" }}
          animate={{ width: `${58 + index * 8}%` }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </GlassCard>
  );
}
