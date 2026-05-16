"use client";

import type { AnalyticsCardMetric } from "@/types/analytics";
import { AnalyticsCard } from "@/components/dashboard/analytics-card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/utils/cn";

export interface AnalyticsCardsProps {
  metrics: readonly AnalyticsCardMetric[];
  loading?: boolean;
  className?: string;
}

export function AnalyticsCards({ metrics, loading, className }: AnalyticsCardsProps) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-[140px] w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <section
      id="analytics"
      className={cn(className)}
      aria-label="Workspace analytics"
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <AnalyticsCard
            key={metric.id}
            metric={metric}
            index={index}
            glow={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
