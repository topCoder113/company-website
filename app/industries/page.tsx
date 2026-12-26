import type { Metadata } from "next";
import Link from "next/link";
import { pageHeroes } from "@/data/site-content";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import IndustriesGrid from "@/components/ui/IndustriesGrid";

export const metadata: Metadata = {
  title: "Healthcare IT for Doctors, Clinics & Organizations | Nebro Company",
  description:
    "Healthcare software and telehealth project areas for doctors, patients, clinics, hospitals, telehealth organizations, and healthcare startups.",
  openGraph: {
    title: "Who We Build Healthcare Technology For | Nebro Company",
    description:
      "Explore telehealth and healthcare software partnerships for doctors, clinics, hospitals, and digital health businesses.",
  },
};

export default function IndustriesPage() {
  return (
    <>
      <SiteLayout active="industries">
      <main className="pt-[7.25rem]">
        <PageHero content={pageHeroes.industries} />

        <section className="py-24" style={{ background: "var(--surface)" }}>
          <IndustriesGrid />
        </section>

        <section className="cta-section-spaced px-6 lg:px-10 pb-24">
          <Reveal className="max-w-7xl mx-auto rounded-3xl p-10 sm:p-12 md:p-16 relative overflow-hidden bg-gradient-brand">
            <div className="relative z-10 max-w-xl">
              <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">
                Exploring a healthcare technology project?
              </h2>
              <p className="mt-4 text-white/70">
                Tell us about your organization, existing systems, and goals. We can discuss potential approaches and scope.
              </p>
              <Link
                href="/contact"
                className="inline-block mt-8 font-medium px-7 py-3.5 rounded-full btn-glow"
                style={{ background: "var(--lime)", color: "var(--navy)" }}
              >
                Let&apos;s Talk
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      </SiteLayout>
    </>
  );
}
