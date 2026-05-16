import type { AnalyticsCardMetric } from "@/types/analytics";

export type PromptEntry = {
  id: string;
  title: string;
  snippet: string;
  model: string;
  timestamp: string;
  tokens: number;
};

export const recentPrompts: PromptEntry[] = [
  {
    id: "1",
    title: "Explain React Server Components cache",
    snippet:
      "Walk through how `cache()` and `unstable_cache` interact with partial prerendering…",
    model: "dev-gpt-4.1",
    timestamp: "2m ago",
    tokens: 842,
  },
  {
    id: "2",
    title: "Generate pricing section for AI IDE",
    snippet:
      "Three tiers, annual toggle, subtle gradient cards, enterprise CTA with glass panel…",
    model: "ui-specialist",
    timestamp: "18m ago",
    tokens: 1204,
  },
  {
    id: "3",
    title: "Landing copy — developer workspace",
    snippet:
      "Hero headline variants, subcopy with proof points, social proof strip, FAQ microcopy…",
    model: "copy-pro",
    timestamp: "1h ago",
    tokens: 672,
  },
  {
    id: "4",
    title: "Refactor Zod schema for API keys",
    snippet:
      "Add rotation metadata, narrow union types, surface field-level errors to the UI…",
    model: "dev-gpt-4.1",
    timestamp: "Yesterday",
    tokens: 431,
  },
];

export const analyticsMetrics: AnalyticsCardMetric[] = [
  {
    id: "latency",
    label: "Median latency",
    value: "420ms",
    delta: "−12%",
    trend: "down",
    hint: "Last 7 days vs prior week",
  },
  {
    id: "acceptance",
    label: "Suggestion acceptance",
    value: "68%",
    delta: "+4.2pp",
    trend: "up",
    hint: "Across all workspaces",
  },
  {
    id: "sessions",
    label: "Active sessions",
    value: "1.2k",
    delta: "+8%",
    trend: "up",
    hint: "Rolling 24h",
  },
  {
    id: "cost",
    label: "Est. token cost",
    value: "$842",
    delta: "−3%",
    trend: "down",
    hint: "Normalized to list price",
  },
];
