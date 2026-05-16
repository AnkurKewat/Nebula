import type { Metadata } from "next";
import { PortfolioReviewer } from "@/components/tools/portfolio-reviewer";

export const metadata: Metadata = {
  title: "AI Portfolio Reviewer",
};

export default function PortfolioReviewerPage() {
  return <PortfolioReviewer />;
}
