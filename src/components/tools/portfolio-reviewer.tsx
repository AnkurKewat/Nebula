"use client";

import { Briefcase, Globe } from "lucide-react";
import { ToolWorkspace } from "./tool-workspace";

export function PortfolioReviewer() {
  return (
    <ToolWorkspace
      title="Portfolio Reviewer"
      description="AI-powered UI/UX, Accessibility, and SEO audit for your professional portfolio."
      task="portfolio-reviewer"
      icon={Briefcase}
      inputLabel="Portfolio URL or Description"
      inputIcon={Globe}
      placeholder="https://yourportfolio.com or a description of your site..."
      submitLabel="Analyze Portfolio"
      hint="The AI will analyze visual hierarchy, performance, and accessibility."
    />
  );
}
