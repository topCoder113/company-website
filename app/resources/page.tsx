import type { Metadata } from "next";
import { pageHeroes } from "@/data/site-content";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ResourcesContent from "./ResourcesContent";

export const metadata: Metadata = {
  title: "Telehealth & Healthcare Software Resources | Nebro Company",
  description:
    "Explore practical resources on telehealth systems, healthcare software, clinic management, AI for healthcare operations, and integration.",
  openGraph: {
    title: "Telehealth & Healthcare IT Resources | Nebro Company",
    description:
      "Perspectives on telehealth innovation, healthcare software, clinic management, AI, and digital health.",
  },
};

export default function ResourcesPage() {
  return (
    <>
      <SiteLayout active="resources">
      <main className="pt-[7.25rem]">
        <PageHero content={pageHeroes.resources} />
        <ResourcesContent />
      </main>
      </SiteLayout>
    </>
  );
}
