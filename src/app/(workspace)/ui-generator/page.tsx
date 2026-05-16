import type { Metadata } from "next";
import { UiGenerator } from "@/components/tools/ui-generator";

export const metadata: Metadata = {
  title: "UI Generator",
};

export default function UiGeneratorPage() {
  return <UiGenerator />;
}
