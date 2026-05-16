"use client";

import { usePathname } from "next/navigation";

import { DashboardShell } from "@/components/layout/dashboard-shell";

export function WorkspaceChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChat = pathname.startsWith("/chat");
  const isPortfolio = pathname.startsWith("/portfolio-reviewer");
  const isExplainer = pathname.startsWith("/code-explainer");
  const isGenerator = pathname.startsWith("/ui-generator");
  const isWriter = pathname.startsWith("/landing-page-writer");
  const isSettings = pathname.startsWith("/settings");

  let title = "Command center";
  let subtitle = "Model routing, quality analytics, and prompt history in one view";

  if (isChat) {
    title = "AI Chat";
    subtitle = "Context-rich threads with inline artifacts and citations";
  } else if (isPortfolio) {
    title = "Portfolio Reviewer";
    subtitle = "Professional UI/UX and SEO analysis for your work";
  } else if (isExplainer) {
    title = "Code Explainer";
    subtitle = "Understand complex logic and optimize performance";
  } else if (isGenerator) {
    title = "UI Generator";
    subtitle = "Generate production-ready React components with AI";
  } else if (isWriter) {
    title = "Landing Page Writer";
    subtitle = "Craft high-converting copy for your developer tools";
  } else if (isSettings) {
    title = "Settings";
    subtitle = "Manage your workspace and API configuration";
  }

  return (
    <DashboardShell
      mergeNavbar={true}
      title={title}
      subtitle={subtitle}
    >
      {children}
    </DashboardShell>
  );
}
