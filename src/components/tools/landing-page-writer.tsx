"use client";

import { PenTool, Type } from "lucide-react";
import { ToolWorkspace } from "./tool-workspace";

export function LandingPageWriter() {
  return (
    <ToolWorkspace
      title="Landing Page Writer"
      description="Craft high-converting copy for your product with clear value props and concrete outcomes."
      task="landing-copy"
      icon={PenTool}
      inputLabel="Product Description"
      inputIcon={Type}
      placeholder="Describe your product, target audience, and key features..."
      submitLabel="Write Copy"
      hint="Provide context about your brand voice and goals."
    />
  );
}
