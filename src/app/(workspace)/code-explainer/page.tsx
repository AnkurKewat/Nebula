import type { Metadata } from "next";
import { CodeExplainer } from "@/components/tools/code-explainer";

export const metadata: Metadata = {
  title: "Code Explainer",
};

export default function CodeExplainerPage() {
  return <CodeExplainer />;
}
