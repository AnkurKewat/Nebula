import {
  Briefcase,
  Code,
  Home,
  Layout,
  MessageSquare,
  PenTool,
  Settings,
} from "lucide-react";

import type { NavItem } from "@/types/navigation";

export const primaryNav: NavItem[] = [
  {
    label: "AI Chat",
    href: "/chat",
    icon: MessageSquare,
    description: "Pair with the coding model",
    shortcut: "G C",
  },
  {
    label: "Code Explainer",
    href: "/code-explainer",
    icon: Code,
    description: "Break down complex logic",
    shortcut: "G E",
  },
  {
    label: "UI Generator",
    href: "/ui-generator",
    icon: Layout,
    description: "Generate React components",
    shortcut: "G U",
  },
  {
    label: "Landing Page Writer",
    href: "/landing-page-writer",
    icon: PenTool,
    description: "High-converting copy",
    shortcut: "G W",
  },
  {
    label: "Portfolio Reviewer",
    href: "/portfolio-reviewer",
    icon: Briefcase,
    description: "AI UI/UX & SEO analysis",
    shortcut: "G P",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Preferences and keys",
    shortcut: "G S",
  },
];

export const paletteNav: NavItem[] = [
  {
    label: "Landing",
    href: "/",
    icon: Home,
    description: "Marketing experience",
  },
  ...primaryNav,
];
