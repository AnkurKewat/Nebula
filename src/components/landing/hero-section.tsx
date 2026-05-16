"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Command, Sparkles } from "lucide-react";

import { EASE_PREMIUM } from "@/lib/motion";
import { buttonStyles } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-[0.82]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_72%_12%,rgba(56,189,248,0.12),transparent_50%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-24 pt-16 sm:px-7 lg:flex-row lg:items-end lg:px-10 lg:pb-28 lg:pt-24">
        <div className="max-w-2xl flex-1 space-y-8">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.38, ease: EASE_PREMIUM }}
            className="inline-flex flex-wrap items-center gap-3"
          >
            <Badge className="inline-flex items-center border-indigo-400/25 bg-gradient-to-r from-indigo-500/15 to-indigo-500/8 text-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.12)]">
              <Sparkles className="mr-1 size-3.5" aria-hidden />
              Nebula 2.0
            </Badge>
            <span className="text-[13px] text-muted/95">
              Orchestrated models · secure by default
            </span>
          </motion.div>
          <motion.h1
            {...fadeUp}
            transition={{ delay: 0.04, duration: 0.48, ease: EASE_PREMIUM }}
            className="text-balance text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            The AI workspace that feels{" "}
            <span className="bg-gradient-to-r from-indigo-200 via-sky-200 to-emerald-200 bg-clip-text text-transparent">
              instant
            </span>
            , not improvised.
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ delay: 0.08, duration: 0.48, ease: EASE_PREMIUM }}
            className="max-w-xl text-pretty text-[15px] leading-relaxed text-muted/95 sm:text-lg sm:leading-relaxed"
          >
            Pair a Raycast-grade command surface with a Linear-quality dashboard.
            Ship polished UI, narrative, and refactors from one glassmorphic canvas.
          </motion.p>
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.12, duration: 0.48, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link
              href="/dashboard"
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "gap-2",
              })}
            >
              Enter workspace
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/chat"
              className={buttonStyles({
                variant: "secondary",
                size: "lg",
              })}
            >
              Open AI chat
            </Link>
            <p className="flex w-full items-center gap-2 text-[13px] text-muted/90 sm:w-auto">
              <Command className="size-3.5 shrink-0 opacity-80" aria-hidden />
              <span>
                Press{" "}
                <kbd className="rounded-lg border border-white/[0.1] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.06)_inset]">
                  ⌘K
                </kbd>{" "}
                anywhere
              </span>
            </p>
          </motion.div>
        </div>
        <motion.div
          {...fadeUp}
          transition={{ delay: 0.16, duration: 0.52, ease: EASE_PREMIUM }}
          whileHover={
            reduceMotion
              ? undefined
              : { y: -4, transition: { duration: 0.4, ease: EASE_PREMIUM } }
          }
          className="relative flex-1"
        >
          <div className="glass-panel-strong relative overflow-hidden rounded-3xl border border-white/[0.08] p-[1px] shadow-[var(--shadow-float-hover)] transition-[box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-premium)] hover:border-white/[0.12]">
            <div className="rounded-[22px] bg-canvas/72 p-5 backdrop-blur-2xl sm:p-7">
              <div className="flex items-center justify-between text-[13px] text-muted/90">
                <span className="font-medium tracking-tight text-foreground">
                  Live session
                </span>
                <span className="rounded-full bg-gradient-to-r from-emerald-400/18 to-emerald-400/8 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.15)]">
                  Streaming
                </span>
              </div>
              <div className="mt-5 space-y-3 font-mono text-[11px] leading-relaxed text-muted/95 sm:text-xs">
                <p className="rounded-xl border border-white/[0.08] bg-black/35 p-3.5 text-indigo-100/95 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.12]">
                  <span className="text-indigo-300/95">you ›</span> Refactor this hook
                  to support abortable fetches with optimistic UI.
                </p>
                <p className="rounded-xl border border-white/[0.08] bg-white/[0.035] p-3.5 text-foreground shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.11]">
                  <span className="text-sky-300/95">nebula ›</span> Introduce a controller
                  map keyed by request id, gate transitions with{" "}
                  <span className="text-emerald-300/90">startTransition</span>, and
                  surface partial errors inline.
                </p>
                <p className="rounded-xl border border-dashed border-white/[0.12] bg-gradient-to-r from-indigo-500/12 via-transparent to-emerald-400/10 p-3.5 text-muted transition-[border-color] duration-300 hover:border-white/[0.16]">
                  <span className="text-muted/80">diff ›</span> 12 files · +482 −118 ·
                  formatting preserved
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
