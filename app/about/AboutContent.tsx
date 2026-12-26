"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { aboutContent, pageHeroes, teamMembers } from "@/data/site-content";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SiteVisual from "@/components/ui/SiteVisual";

function AnimatedCounter({
  target,
  suffix = "",
  plain = false,
}: {
  target: number;
  suffix?: string;
  plain?: boolean;
}) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<number | null>(null);
  const animatingRef = useRef(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animatingRef.current) return;

        animatingRef.current = true;
        const startedAt = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / 1200, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(target * eased));
          if (progress < 1) {
            animationRef.current = requestAnimationFrame(tick);
          } else {
            animatingRef.current = false;
            animationRef.current = null;
          }
        };
        animationRef.current = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(counter);
    return () => {
      observer.disconnect();
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    };
  }, [target]);

  return (
    <span ref={counterRef}>
      {(plain ? count : count.toLocaleString()) + suffix}
    </span>
  );
}

function LineIcon({
  children,
  size = 18,
  stroke = "var(--lime)",
  strokeWidth = 2,
}: {
  children: ReactNode;
  size?: number;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const values = [
  <>
    <path d="M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z" />
  </>,
  <>
    <path d="M9 12h6M9 16h6M9 8h6M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
  </>,
  <>
    <path d="m9 12 2 2 4-4M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z" />
  </>,
  <>
    <path d="M12 3v18M5 6h14M7 6l-3 7h6L7 6ZM17 6l-3 7h6l-3-7ZM6 21h12" />
  </>,
  <>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
  <>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
  </>,
  <>
    <rect x="3" y="7" width="18" height="14" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 16l1.5 1.5L14 15" />
  </>,
];

const valueLabels = [
  "Integrity & Creativity",
  "Adherence to Laws & Regulations",
  "Commitment to Quality",
  "Equality & Balance",
  "Leadership & Teamwork",
  "Customer Satisfaction",
  "Corporate Social Responsibility",
  "Professionalism & Accountability",
];

const advantages = [
  {
    title: "Healthcare industry understanding",
    description:
      "We bring healthcare context to software decisions, including the needs of doctors, patients, clinics, and organizations.",
    icon: <path d="M3 21h18M5 21V7h14v14M9 10h1m4 0h1M9 14h1m4 0h1M10 21v-4h4v4M12 2v3m-2-1h4" />,
  },
  {
    title: "Software engineering",
    description:
      "We shape digital products and custom software around each organization’s defined needs and workflows.",
    icon: <path d="M8 8 4 12l4 4M16 8l4 4-4 4M14 6l-4 12" />,
  },
  {
    title: "Human-centered technology",
    description:
      "Telehealth and patient-facing tools should make digital interactions clearer and more convenient for the people using them.",
    icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21v-1a7 7 0 0 1 14 0v1M19 8h3m-1.5-1.5v3" />,
  },
  {
    title: "Long-term partnerships",
    description:
      "Clear communication and shared planning help teams make informed decisions throughout a technology project.",
    icon: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  },
];

const capabilities = [
  {
    title: "Telehealth systems",
    description:
      "Scope virtual consultations, doctor-patient communication, scheduling, patient registration, and follow-up workflows to fit the service model.",
    icon: (
      <>
        <path d="M4 7h11v10H4zM15 10l5-3v10l-5-3" />
      </>
    ),
  },
  {
    title: "Healthcare software products",
    description:
      "Plan clinic and patient management tools, digital platforms, practice workflows, and integrations around defined requirements.",
    icon: (
      <>
        <path d="M4 5h16v14H4zM4 9h16M9 13l-2 2 2 2M12 17l3-4" />
      </>
    ),
  },
  {
    title: "Healthcare business tools & AI",
    description:
      "Explore administrative workflow support, document processing, scheduling, and operational insights. AI supports healthcare professionals; it does not replace clinical judgment.",
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 9h6v6H9zM4 10h2m-2 4h2m12-4h2m-2 4h2M10 4v2m4-2v2m-4 12v2m4-2v2" />
      </>
    ),
  },
];

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AboutContent() {
  const team = teamMembers;

  return (
    <main className="pt-[7.25rem]">
      <PageHero content={pageHeroes.about} />

      <section className="py-16" style={{ background: "var(--surface)" }}>
        <Reveal className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "var(--paper)" }}>
              <LineIcon size={20} stroke="var(--lime-deep)">
                <path d="M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z" />
              </LineIcon>
            </div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold" style={{ color: "var(--navy)" }}>
              <AnimatedCounter target={2024} plain />
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Established</p>
          </div>
          <div className="text-center">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "var(--paper)" }}>
              <LineIcon size={20} stroke="var(--lime-deep)">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
              </LineIcon>
            </div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold" style={{ color: "var(--navy)" }}>
              <AnimatedCounter target={21} suffix="+" />
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Healthcare relationships</p>
          </div>
          <div className="text-center">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "var(--paper)" }}>
              <LineIcon size={20} stroke="var(--lime-deep)">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </LineIcon>
            </div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold" style={{ color: "var(--navy)" }}>
              <AnimatedCounter target={15} />
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Healthcare team members</p>
          </div>
          <div className="text-center">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "var(--paper)" }}>
              <LineIcon size={20} stroke="var(--lime-deep)">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </LineIcon>
            </div>
            <p className="font-mono text-lg sm:text-xl font-semibold" style={{ color: "var(--navy)" }}>NH</p>
            <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>New Hampshire, United States</p>
          </div>
        </Reveal>
      </section>

      <section className="py-20" style={{ background: "var(--paper)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-start">
          <Reveal className="relative">
            <SiteVisual
              className="relative rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(150deg,#d7edfa,#f5fbfe)", aspectRatio: "16 / 9" }}
              image={{
                src: "/images/25.png",
                alt: "Healthcare mission and vision illustration connecting care teams, digital systems, and patient health",
                sizes: "(max-width: 1023px) 100vw, 50vw",
              }}
              fallback={<div className="w-full h-full" />}
            />
            <div className="hidden sm:flex absolute -bottom-5 -right-5 items-center gap-3 bg-white rounded-2xl px-5 py-4 shadow-xl border hairline">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--lime)" }}>
                <LineIcon size={16} stroke="var(--navy)" strokeWidth={2.2}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 12 2 2 4-4" />
                </LineIcon>
              </span>
              <div>
                <p className="font-mono text-sm font-semibold" style={{ color: "var(--navy)" }}>Technology in context</p>
                <p className="text-[11px]" style={{ color: "var(--grey)" }}>Designed around healthcare workflows</p>
              </div>
            </div>
          </Reveal>

          <div>
            <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "var(--lime-deep)" }}>— Our Mission &amp; Vision</p>
            <div className="pt-6 mt-6 border-t hairline">
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight" style={{ color: "var(--navy)" }}>{aboutContent.missionHeading}</h2>
              <p className="mt-3" style={{ color: "var(--grey)" }}>{aboutContent.mission}</p>
            </div>
            <div className="pt-6 mt-6 border-t hairline">
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight" style={{ color: "var(--navy)" }}>Our Vision</h2>
              <p className="mt-3" style={{ color: "var(--grey)" }}>
                {aboutContent.vision}
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3">
                <LineIcon size={18} stroke="var(--lime-deep)" strokeWidth={2.5}><path d="m5 12 5 5L20 7" /></LineIcon>
                <p className="text-sm"><span className="font-semibold" style={{ color: "var(--navy)" }}>Interoperability:</span> <span style={{ color: "var(--grey)" }}>Plan for digital tools to work with the systems and workflows organizations already use.</span></p>
              </div>
              <div className="flex items-start gap-3">
                <LineIcon size={18} stroke="var(--lime-deep)" strokeWidth={2.5}><path d="m5 12 5 5L20 7" /></LineIcon>
                <p className="text-sm"><span className="font-semibold" style={{ color: "var(--navy)" }}>Responsible AI:</span> <span style={{ color: "var(--grey)" }}>Keep people involved in technology decisions and avoid positioning AI as a replacement for clinical judgment.</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Our story</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">{aboutContent.storyHeading}</h2>
            <p className="mt-5" style={{ color: "var(--grey)" }}>{aboutContent.story}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--paper)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-xl">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— What guides us</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Our core values</h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valueLabels.map((label, index) => (
              <Reveal key={label} className="card-hover rounded-2xl border hairline p-6 bg-white" style={{ transitionDelay: `${index * 0.03}s` }}>
                <div className="w-11 h-11 rounded-full flex items-center justify-center mb-5" style={{ background: "var(--navy)" }}>
                  <LineIcon stroke="var(--lime)">{values[index]}</LineIcon>
                </div>
                <h3 className="font-display font-semibold text-base">{label}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-xl">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Why Nebro</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">A software company focused on healthcare</h2>
            <p className="mt-4" style={{ color: "var(--grey)" }}>We combine software engineering with healthcare industry understanding to plan telehealth systems, digital products, and practical tools around real workflows.</p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {advantages.map((item, index) => (
              <Reveal key={item.title} className="card-hover rounded-2xl border hairline p-6 bg-white" style={{ transitionDelay: `${index * 0.03}s` }}>
                <div className="w-11 h-11 rounded-full flex items-center justify-center mb-5" style={{ background: "var(--lime)" }}>
                  <LineIcon stroke="var(--navy)">{item.icon}</LineIcon>
                </div>
                <h3 className="font-display font-semibold text-base">{item.title}</h3>
                <p className="text-sm mt-1" style={{ color: "var(--grey)" }}>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--paper)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-xl">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Our expertise</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Telehealth and healthcare software capabilities</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {capabilities.map((item, index) => (
              <Reveal key={item.title} className="card-hover rounded-2xl border hairline p-7 bg-white" style={{ transitionDelay: `${index * 0.05}s` }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-5" style={{ background: "var(--navy)" }}>
                  <LineIcon size={20}>{item.icon}</LineIcon>
                </div>
                <h3 className="font-display font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-sm" style={{ color: "var(--grey)" }}>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-xl mx-auto text-center">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Our Leadership Team</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Experienced Professionals</h2>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Reveal key={member.id} className="rounded-2xl border hairline bg-white p-7 text-center card-hover" style={{ transitionDelay: `${index * 0.05}s` }}>
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center font-display font-semibold text-lg overflow-hidden" style={{ background: "var(--navy)", color: "var(--lime)" }}>
                  <span>{initials(member.name)}</span>
                </div>
                <p className="font-display font-semibold mt-4" style={{ color: "var(--navy)" }}>{member.name}</p>
                <p className="text-xs mt-1" style={{ color: "var(--lime-deep)" }}>{member.title}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section-spaced px-6 lg:px-10 pb-24">
        <Reveal className="max-w-7xl mx-auto rounded-3xl p-10 sm:p-12 md:p-16 relative overflow-hidden" style={{ background: "linear-gradient(120deg,var(--navy),#0E1A2C)" }}>
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-white tracking-tight">Planning a healthcare technology project?</h2>
            <p className="mt-4 text-white/70">
              Tell us about your organization&apos;s goals, existing systems, and the workflows you want to improve. We can discuss potential approaches and project scope.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="font-medium px-7 py-3.5 rounded-full transition hover:brightness-95" style={{ background: "var(--lime)", color: "var(--navy)" }}>Let&apos;s Talk</Link>
              <Link href="/products" className="font-medium px-7 py-3.5 rounded-full border-2 border-white/30 text-white transition hover:bg-white/10">Explore Solutions</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
