export type AnalyticsTrend = "up" | "down" | "flat";

/**
 * Display model for a single analytics KPI card.
 * Decoupled from data layer so cards can be fed from API or fixtures.
 */
export interface AnalyticsCardMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: AnalyticsTrend;
  hint: string;
}
