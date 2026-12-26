import { industries } from "@/data/site-content";
import Reveal from "@/components/ui/Reveal";

type IndustryIconName = (typeof industries)[number]["icon"];

function IndustryIcon({ type }: { type: IndustryIconName }) {
  const paths: Record<IndustryIconName, string> = {
    stethoscope:
      "M6 3v6a4 4 0 0 0 8 0V3M4 3h2m8 0h2M14 13v1a4 4 0 1 0 4-4",
    people:
      "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    clinic:
      "M3 21h18M5 21V7h14v14M9 10h1m4 0h1M9 14h1m4 0h1M10 21v-4h4v4M12 2v3m-2-1h4",
    hospital:
      "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M14 9h1M14 13h1M9 21v-4h6v4",
    video: "M4 7h11v10H4zM15 10l5-3v10l-5-3",
    code: "M4 5h16v14H4zM4 9h16M9 13l-2 2 2 2M12 17l3-4",
  };

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--lime)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[type]} />
    </svg>
  );
}

export default function IndustriesGrid() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {industries.map((industry, index) => (
        <Reveal
          key={industry.title}
          className="card-hover rounded-2xl border hairline p-8 bg-[var(--paper)]"
          style={{ transitionDelay: `${index * 40}ms` }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mb-6 overflow-hidden"
            style={{ background: "var(--navy)" }}
          >
            <IndustryIcon type={industry.icon} />
          </div>
          <h2 className="font-display font-semibold text-lg">{industry.title}</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--grey)" }}>
            {industry.description}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
