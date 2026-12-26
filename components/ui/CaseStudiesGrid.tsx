import { caseStudies } from "@/data/site-content";
import Reveal from "@/components/ui/Reveal";
import SiteVisual from "@/components/ui/SiteVisual";

export default function CaseStudiesGrid() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-8">
      {caseStudies.map((caseStudy, index) => (
        <Reveal
          key={caseStudy.title}
          className="card-hover rounded-2xl border hairline overflow-hidden bg-[var(--paper)]"
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          <SiteVisual
            className="relative h-48"
            style={{ background: "var(--surface-muted)" }}
            image={{
              ...caseStudy.image,
              sizes: "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px",
            }}
            fallback={
              <div className="flex h-full items-center justify-center bg-gradient-brand">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="1.4">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                </svg>
              </div>
            }
          />
          <div className="p-8">
            <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--lime-deep)" }}>
              {caseStudy.facility}
            </p>
            <h2 className="font-display font-semibold text-xl mt-2">{caseStudy.title}</h2>
            <p className="text-sm mt-3" style={{ color: "var(--grey)" }}>
              {caseStudy.summary}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
