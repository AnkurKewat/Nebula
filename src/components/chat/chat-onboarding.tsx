"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Zap, 
  Search,
  MessageSquarePlus,
  ArrowRight
} from "lucide-react";

import { cn } from "@/utils/cn";

export interface ChatOnboardingProps {
  onSelectPrompt: (prompt: string) => void;
  className?: string;
}

export function ChatOnboarding({ onSelectPrompt, className }: ChatOnboardingProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-10 text-center", className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-12 flex items-center justify-center"
      >
        {/* Cinematic AI Pulse */}
        <div className="absolute size-32 rounded-full bg-white/[0.03] blur-3xl" />
        <motion.div 
          className="absolute size-24 rounded-full border border-white/10"
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative flex size-16 items-center justify-center rounded-2xl bg-black shadow-[0_0_40px_rgba(255,255,255,0.05)] ring-1 ring-white/20">
          <div className="size-2 rounded-full bg-white shadow-[0_0_12px_white]" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4"
      >
        <h2 className="bg-gradient-to-b from-white to-white/40 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
          What are we building today?
        </h2>
        <p className="mx-auto max-w-[400px] text-balance text-[15px] font-medium tracking-wide text-neutral-500">
          DESIGN • ARCHITECTURE • PERFORMANCE
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-16 flex flex-wrap items-center justify-center gap-3"
      >
        {[
          { label: "Refactor code", prompt: "Help me refactor this component for better performance: " },
          { label: "UI Layout", prompt: "Design a premium glassmorphic layout using Tailwind CSS." },
          { label: "Review logic", prompt: "Analyze this logic for potential security vulnerabilities: " },
        ].map((item, i) => (
          <button
            key={item.label}
            onClick={() => onSelectPrompt(item.prompt)}
            className="group relative flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-5 py-2 text-[13px] font-semibold text-neutral-300 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
          >
            <span className="size-1 rounded-full bg-neutral-600 transition-colors group-hover:bg-white" />
            {item.label}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
