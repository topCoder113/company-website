import Link from "next/link";
import { solutionAreas } from "@/data/services";
import Reveal from "@/components/ui/Reveal";

export default function ProductCatalog() {
  return (
    <>
      <section className="py-20 pb-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Technology capabilities</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Telehealth and software for healthcare teams</h2>
            <p className="mt-4" style={{ color: "var(--grey)" }}>
              These are potential capabilities for project discussion, not a list of available products. Features, integrations, scope, and implementation are confirmed for each organization.
            </p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutionAreas.map((area, index) => (
              <Reveal
                key={area.title}
                className="rounded-2xl border hairline p-7 bg-white"
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <h3 className="font-display font-semibold text-lg">{area.title}</h3>
                <p className="text-sm mt-3" style={{ color: "var(--grey)" }}>{area.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section-spaced px-6 lg:px-10 pb-24">
        <Reveal className="max-w-7xl mx-auto rounded-3xl p-10 sm:p-12 md:p-16 relative overflow-hidden" style={{ background: "linear-gradient(120deg,var(--navy),#0E1A2C)" }}>
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">Don&apos;t see what you need?</h2>
            <p className="mt-4 text-white/70">Tell us about your healthcare technology goals. We can discuss potential approaches and project scope with your team.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="font-medium px-7 py-3.5 rounded-full transition hover:brightness-95" style={{ background: "var(--lime)", color: "var(--navy)" }}>
                Discuss a Project
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
