"use client";

import { Layout, Paintbrush } from "lucide-react";
import { ToolWorkspace } from "./tool-workspace";

export function UiGenerator() {
  return (
    <ToolWorkspace
      title="UI Generator"
      description="Generate production-ready React components with Tailwind CSS and Framer Motion."
      task="ui-generator"
      icon={Layout}
      inputLabel="Component Description"
      inputIcon={Paintbrush}
      placeholder="Describe the component you want (e.g., 'A glassmorphic login card with social buttons')..."
      submitLabel="Generate UI"
      hint="Be specific about layout, colors, and animations."
    />
  );
}
