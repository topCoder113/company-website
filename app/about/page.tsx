import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Nebro | Healthcare IT & Software Company",
  description:
    "Learn about Nebro Company, a New Hampshire-based healthcare IT and software company building telehealth systems and digital tools for organizations across the United States.",
  openGraph: {
    title: "About Nebro Company",
    description:
      "Healthcare software engineering in New Hampshire, focused on telehealth, digital products, and practical tools for healthcare teams across the United States.",
  },
};

export default function AboutPage() {
  return (
    <SiteLayout active="about">
      <AboutContent />
    </SiteLayout>
  );
}
