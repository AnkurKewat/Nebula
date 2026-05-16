"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { AiToolPanels } from "@/components/dashboard/ai-tool-panels";
import { AnalyticsCards } from "@/components/dashboard/analytics-cards";
import { RecentPrompts } from "@/components/dashboard/recent-prompts";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import {
  dashboardHeroContainer,
  dashboardHeroItem,
} from "@/lib/motion";
import { analyticsMetrics, recentPrompts } from "@/lib/placeholder-data";

export function DashboardView() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 pb-16 lg:gap-16 lg:pb-24">
      <motion.div
        className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
        variants={dashboardHeroContainer}
        initial="hidden"
        animate="show"
      >
        <div className="max-w-2xl space-y-5">
          <motion.div
            variants={dashboardHeroItem}
            className="flex flex-wrap items-center gap-3"
          >
            <Badge className="border-white/[0.1] bg-white/[0.05] px-2.5 py-0.5 text-foreground/95">
              Workspace
            </Badge>
            <span className="text-[12px] text-muted/80 sm:text-[13px]">
              Updated moments ago · sandbox billing
            </span>
          </motion.div>
          <motion.h1
            variants={dashboardHeroItem}
            className="text-balance text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl"
          >
            Build momentum without losing craft.
          </motion.h1>
          <motion.p
            variants={dashboardHeroItem}
            className="max-w-xl text-balance text-[14.5px] leading-relaxed text-muted/95 sm:text-[16px] sm:leading-8"
          >
            Route prompts across specialized models, watch quality move in real time, and
            keep every experiment one palette away.
          </motion.p>
        </div>
        <motion.div variants={dashboardHeroItem} className="w-full max-w-md lg:translate-y-1">
          <GlassCard className="p-5 sm:p-6" initial={false}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/85">
              Next ship window
            </p>
            <p className="mt-3 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Thu · 18:00 UTC
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-muted/90 sm:text-[13px]">
              Freeze includes analytics refresh and chat transcript export.
            </p>
          </GlassCard>
        </motion.div>
      </motion.div>

      <div className="space-y-12 lg:space-y-16">
        <AnalyticsCards metrics={analyticsMetrics} loading={loading} />
        
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <AiToolPanels loading={loading} />
          </div>
          <div className="min-w-0">
            <RecentPrompts prompts={recentPrompts} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
