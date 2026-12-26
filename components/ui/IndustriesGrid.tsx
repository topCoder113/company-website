import { industries } from "@/data/site-content";
import Reveal from "@/components/ui/Reveal";

type IndustryIconName = (typeof industries)[number]["icon"];

function IndustryIcon({ type }: { type: IndustryIconName }) {
  const paths: Record<IndustryIconName, string> = {
    hospital:
      "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M14 9h1M14 13h1M9 21v-4h6v4",
    pin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
    flask: "M9 2v6.5L4 20a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-5-11.5V2M9 2h6",
    pulse: "M3 12h4l2-7 4 14 2-7h6",
    people:
      "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    school:
      "M22 10v6M2 10l10-5 10 5-10 5-10-5Zm0 0v6c3 2 7 3 10 3s7-1 10-3v-6",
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
    >
      <path d={paths[type]} />
      {type === "pin" && <circle cx="12" cy="10" r="3" />}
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
