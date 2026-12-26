import type { Metadata } from "next";
import Link from "next/link";
import { pageHeroes } from "@/data/site-content";
import SiteLayout from "@/components/layout/SiteLayout";
import CaseStudiesGrid from "@/components/ui/CaseStudiesGrid";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Healthcare Projects & Case Studies | Nebro Company",
  description:
    "Review Nebro Company’s existing healthcare-sector project examples and operational context for technology partnerships.",
  openGraph: {
    title: "Healthcare Projects | Nebro Company",
    description:
      "Existing healthcare project examples and the operational context behind Nebro Company’s technology focus.",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteLayout active="case-studies">
      <main className="pt-[7.25rem]">
        <PageHero content={pageHeroes.caseStudies} />

        <section className="py-24" style={{ background: "var(--surface)" }}>
          <CaseStudiesGrid />
        </section>

        <section className="cta-section-spaced px-6 lg:px-10 pb-24">
          <Reveal className="max-w-7xl mx-auto rounded-3xl p-10 sm:p-12 md:p-16 relative overflow-hidden bg-gradient-brand">
            <div className="relative z-10 max-w-xl">
              <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">
                Planning a technology project?
              </h2>
              <p className="mt-4 text-white/70">
                Tell us about your systems and goals to discuss potential project scope.
              </p>
              <Link
                href="/contact"
                className="inline-block mt-8 font-medium px-7 py-3.5 rounded-full btn-glow"
                style={{ background: "var(--lime)", color: "var(--navy)" }}
              >
                Discuss a Project
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      </SiteLayout>
    </>
  );
}
