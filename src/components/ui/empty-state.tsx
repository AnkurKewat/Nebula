"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.02] px-8 py-16 text-center shadow-[var(--shadow-float)] backdrop-blur-sm",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative mb-6">
        <div className="absolute inset-0 scale-150 bg-indigo-500/10 blur-2xl rounded-full" />
        <div className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-xl ring-1 ring-white/10 transition-transform duration-500 hover:scale-105">
          <Icon className="size-7 text-indigo-400/90" />
        </div>
      </div>

      <h3 className="text-balance text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        {title}
      </h3>
      <p className="mt-3 max-w-[320px] text-balance text-[14.5px] leading-relaxed text-muted/80">
        {description}
      </p>
      
      {action && (
        <motion.div 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}
