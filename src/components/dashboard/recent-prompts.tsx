"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock3, History } from "lucide-react";

import type { PromptEntry } from "@/lib/placeholder-data";
import { EASE_PREMIUM } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";

export function RecentPrompts({ 
  prompts, 
  loading 
}: { 
  prompts: PromptEntry[]; 
  loading?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <GlassCard className="p-0 flex flex-col min-h-[400px]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4 sm:px-6">
        <div className="space-y-1">
          <p className="text-[15px] font-semibold tracking-tight text-foreground">
            Recent prompts
          </p>
          <p className="text-[13px] text-muted/90">
            Threads synced across your devices
          </p>
        </div>
        <Badge className="border-indigo-400/25 bg-gradient-to-r from-indigo-500/14 to-indigo-500/6 text-indigo-100/95 shadow-[0_0_16px_rgba(99,102,241,0.12)]">
          Live
        </Badge>
      </div>
      <div className="flex-1">
        <AnimatePresence mode="popLayout" initial={false}>
          {loading ? (
            <div key="loading" className="divide-y divide-white/[0.05]">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="px-5 py-5 sm:px-6 space-y-3">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-1/3" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          ) : prompts.length === 0 ? (
            <div key="empty" className="h-full flex items-center justify-center p-8 min-h-[300px]">
              <EmptyState
                icon={History}
                title="No history yet"
                description="Your recent AI interactions will appear here once you start building."
                className="border-0 bg-transparent py-0"
              />
            </div>
          ) : (
            <ul key="list" className="divide-y divide-white/[0.05]">
              {prompts.map((prompt, index) => (
                <motion.li
                  key={prompt.id}
                  initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ delay: 0.04 * index, duration: 0.28, ease: EASE_PREMIUM }}
                  className="transition-[background-color] duration-300 [transition-timing-function:var(--ease-premium)] hover:bg-white/[0.025]"
                >
                  <div className="px-5 py-4 sm:px-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <p className="text-[14px] font-medium tracking-tight text-foreground">
                          {prompt.title}
                        </p>
                        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted/90">
                          {prompt.snippet}
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted/85">
                        <Clock3 className="size-3.5 opacity-80" aria-hidden />
                        {prompt.timestamp}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted/85">
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-foreground/95 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]">
                        {prompt.model}
                      </span>
                      <span>{prompt.tokens.toLocaleString()} tokens</span>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
