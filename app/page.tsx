import Link from "next/link";
import CommitmentAccordion from "@/components/home/CommitmentAccordion";
import HomeHero from "@/components/home/HomeHero";
import HomeSpecializations from "@/components/home/HomeSpecializations";
import TrustedEquipment from "@/components/home/TrustedEquipment";
import SiteLayout from "@/components/layout/SiteLayout";
import Reveal from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <SiteLayout active="home">
      <main className="pt-[3.25rem]">
        <HomeHero />
        <HomeSpecializations />
        <TrustedEquipment />

        <section className="py-20 md:py-24" style={{ background: "var(--paper)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p
                className="font-mono text-xs tracking-widest uppercase mb-4"
                style={{ color: "var(--lime-deep)" }}
              >
                — Our commitment
              </p>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">
                Technology grounded in healthcare needs
              </h2>
              <p className="mt-4" style={{ color: "var(--grey)" }}>
                We start with the people, workflows, and systems behind care delivery, then shape practical technology plans around their needs.
              </p>
              <CommitmentAccordion />
            </div>

            <Reveal className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden bg-gradient-brand">
              <div className="relative z-10">
                <span
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "var(--lime)" }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--navy)"
                    strokeWidth="1.8"
                  >
                    <path d="M3 4h18v12H3zM2 20h20M12 16v3M10 8h4m-2-2v4" />
                  </svg>
                </span>
                <h3 className="font-display font-semibold text-2xl md:text-3xl text-white mt-6">
                  Healthcare technology, together
                </h3>
                <p className="mt-3 text-white/70">
                  A collaborative approach to digital health projects.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="px-6 lg:px-10 py-16 md:py-24" style={{ background: "var(--surface)" }}>
          <Reveal className="max-w-7xl mx-auto rounded-3xl p-10 sm:p-12 md:p-16 relative overflow-hidden bg-gradient-brand">
            <div className="relative z-10 max-w-xl">
              <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">
                Ready to move a healthcare technology idea forward?
              </h2>
              <p className="mt-4 text-white/70">
                Tell us about your goals, current systems, and workflows. We&apos;ll start a conversation about a practical next step.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="font-medium px-7 py-3.5 rounded-full btn-glow"
                  style={{ background: "var(--lime)", color: "var(--navy)" }}
                >
                  Let&apos;s Talk
                </Link>
                <Link
                  href="/products"
                  className="font-medium px-7 py-3.5 rounded-full border border-white/30 text-white transition hover:bg-white/10"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </SiteLayout>
  );
}
