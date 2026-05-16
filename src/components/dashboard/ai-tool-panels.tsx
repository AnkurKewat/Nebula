"use client";

import { motion } from "framer-motion";
import { Code2, LayoutTemplate, PenLine, Send, MonitorSmartphone, type LucideIcon } from "lucide-react";

import { AiToolPanelCard } from "@/components/dashboard/ai-tool-panel-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { AITask } from "@/lib/ai/types";

type ToolPanelConfig = {
  id: string;
  task: AITask;
  title: string;
  description: string;
  icon: LucideIcon;
  placeholder: string;
  accent: string;
};

const panels: ToolPanelConfig[] = [
  {
    id: "explainer",
    task: "code-explainer",
    title: "AI code explainer",
    description:
      "Paste a snippet and get architecture-aware commentary with edge cases.",
    icon: Code2,
    placeholder:
      "Explain how this hook memoizes derived state without stale closures…",
    accent: "from-indigo-500/25 via-sky-400/10 to-transparent",
  },
  {
    id: "ui",
    task: "ui-generator",
    title: "AI UI generator",
    description:
      "Describe a component tree and receive Tailwind-first JSX with motion cues.",
    icon: LayoutTemplate,
    placeholder:
      "Glassmorphism pricing grid, three columns, annual toggle, subtle gradients…",
    accent: "from-sky-400/25 via-cyan-300/10 to-transparent",
  },
  {
    id: "copy",
    task: "landing-copy",
    title: "Landing page copy",
    description:
      "Generate narrative blocks tuned for technical buyers and PLG funnels.",
    icon: PenLine,
    placeholder:
      "Hero + subcopy for an AI coding workspace with enterprise SSO…",
    accent: "from-emerald-400/20 via-lime-300/10 to-transparent",
  },
  {
    id: "portfolio",
    task: "portfolio-reviewer",
    title: "Portfolio reviewer",
    description:
      "Analyze UI/UX, responsiveness, accessibility, and SEO for a given portfolio.",
    icon: MonitorSmartphone,
    placeholder:
      "Review my portfolio at https://johndoe.dev - focus on mobile accessibility and contrast…",
    accent: "from-fuchsia-400/20 via-purple-300/10 to-transparent",
  },
];

export function AiToolPanels({ loading }: { loading?: boolean }) {
  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 lg:gap-6">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-[200px] w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 lg:gap-6">
      {panels.map((panel, index) => {
        const Icon = panel.icon;
        return (
          <motion.div
            key={panel.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <AiToolPanelCard
              task={panel.task}
              title={panel.title}
              description={panel.description}
              placeholder={panel.placeholder}
              accentClass={panel.accent}
              icon={<Icon className="size-5" aria-hidden />}
              submitIcon={<Send className="size-4" aria-hidden />}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
