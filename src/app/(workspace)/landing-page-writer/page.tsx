import type { Metadata } from "next";
import { LandingPageWriter } from "@/components/tools/landing-page-writer";

export const metadata: Metadata = {
  title: "Landing Page Writer",
};

export default function LandingPageWriterPage() {
  return <LandingPageWriter />;
}
