"use client";

import { Boxes, Gauge, Shield, Workflow } from "lucide-react";

import { FeatureCard } from "@/components/landing/feature-card";

const items = [
  {
    title: "Command-first navigation",
    description:
      "Palette-aware routing, keyboardable surfaces, and zero-latency focus management.",
    icon: Workflow,
  },
  {
    title: "Glass dashboards",
    description:
      "Layered translucency, calibrated shadows, and motion that respects reduced motion.",
    icon: Boxes,
  },
  {
    title: "Operational clarity",
    description:
      "Latency, token mix, and acceptance surfaced without dashboard clutter.",
    icon: Gauge,
  },
  {
    title: "Enterprise posture",
    description:
      "SSO-ready placeholders, audit trails, and explicit data boundaries in the UI.",
    icon: Shield,
  },
] as const;

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-7 lg:px-10">
      <div className="flex max-w-2xl flex-col gap-5 pb-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted/90">
          Why teams pick Nebula
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl sm:leading-tight">
          A premium shell for the models you already trust.
        </h2>
        <p className="text-[15px] leading-relaxed text-muted/95 sm:text-base">
          Opinionated layout, accessible primitives, and motion that mirrors Cursor and
          Raycast—without sacrificing the calm of Linear or the polish of Vercel.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, index) => (
          <FeatureCard
            key={item.title}
            title={item.title}
            description={item.description}
            icon={item.icon}
            animationDelay={index * 0.06}
          />
        ))}
      </div>
    </section>
  );
}
