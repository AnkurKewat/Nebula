"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { EASE_PREMIUM } from "@/lib/motion";
import { buttonStyles } from "@/components/ui/button";

export function LandingFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-gradient-to-t from-canvas-muted/90 via-canvas/40 to-transparent">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
        <div className="space-y-2">
          <p className="text-[15px] font-semibold tracking-tight text-foreground">
            Nebula
          </p>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted/90">
            Crafted for teams shipping AI-native developer products.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.38, ease: EASE_PREMIUM }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/dashboard"
            className={buttonStyles({ variant: "secondary", size: "sm" })}
          >
            Dashboard
          </Link>
          <Link
            href="/chat"
            className={buttonStyles({ variant: "primary", size: "sm" })}
          >
            Launch chat
          </Link>
        </motion.div>
      </div>
    </footer>
  );
}
