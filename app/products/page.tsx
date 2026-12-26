import type { Metadata } from "next";
import { pageHeroes } from "@/data/site-content";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ProductCatalog from "@/components/ui/ProductCatalog";

export const metadata: Metadata = {
  title: "Telehealth & Healthcare Software Solutions | Nebro Company",
  description:
    "Explore telehealth systems, clinic and patient management software, healthcare AI, business tools, and custom healthcare software development.",
  openGraph: {
    title: "Telehealth & Healthcare Software | Nebro Company",
    description:
      "Discuss telehealth platforms, healthcare software products, practice tools, and AI capabilities with Nebro Company.",
  },
};

export default function ProductsPage() {
  return (
    <SiteLayout active="products">
      <main className="pt-[7.25rem]">
        <PageHero content={pageHeroes.products} />
        <ProductCatalog />
      </main>
    </SiteLayout>
  );
}
