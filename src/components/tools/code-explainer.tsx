"use client";

import { Code, FileCode2 } from "lucide-react";
import { ToolWorkspace } from "./tool-workspace";

export function CodeExplainer() {
  return (
    <ToolWorkspace
      title="Code Explainer"
      description="Break down complex logic, identify edge cases, and understand performance risks."
      task="code-explainer"
      icon={Code}
      inputLabel="Code Snippet"
      inputIcon={FileCode2}
      placeholder="Paste your code here..."
      submitLabel="Explain Code"
      hint="Paste a function, class, or script to get a detailed explanation."
    />
  );
}
