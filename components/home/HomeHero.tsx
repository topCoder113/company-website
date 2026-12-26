import Link from "next/link";
import { homeHeroContent } from "@/data/site-content";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import AnimatedWords from "@/components/ui/AnimatedWords";
import Reveal from "@/components/ui/Reveal";
import SiteVisual from "@/components/ui/SiteVisual";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 md:pt-20 pb-24 md:pb-28 grid lg:grid-cols-[1fr_1fr] gap-14 lg:gap-16 items-center">
        <Reveal>
          <span className="pill" style={{ color: "var(--lime-deep)" }}>
            <span>{homeHeroContent.eyebrow}</span>
          </span>
          <AnimatedWords
            text={homeHeroContent.heading}
            accentWords={homeHeroContent.accent_words}
            className="font-display font-semibold leading-[1.05] text-[clamp(1.75rem,8vw,3rem)] sm:text-5xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] tracking-tight mt-6"
          />
          <p className="mt-6 text-lg max-w-md" style={{ color: "var(--grey)" }}>
            {homeHeroContent.subtext}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/products" className="font-medium px-7 py-3.5 rounded-full text-white transition hover:brightness-110 shadow-lg shadow-[var(--navy)]/20" style={{ background: "var(--navy)" }}>
              Explore Our Solutions
            </Link>
            <Link href="/contact" className="font-medium px-7 py-3.5 rounded-full border-2 transition hover:bg-[var(--navy)] hover:text-white" style={{ borderColor: "var(--navy)" }}>
              Let&apos;s Talk
            </Link>
          </div>

          <div className="mt-14 md:mt-16 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg border-t hairline pt-7">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-medium" style={{ color: "var(--navy)" }}><AnimatedCounter target={120} suffix="+" /></p>
              <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Healthcare facilities reached</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-medium" style={{ color: "var(--navy)" }}><AnimatedCounter target={48} suffix="h" /></p>
              <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Avg. quote turnaround</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-medium" style={{ color: "var(--navy)" }}>AI</p>
              <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Human-led workflows</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="relative" style={{ transitionDelay: "150ms" }}>
          <div className="hero-photo-stack relative w-full h-[300px] sm:h-[360px] md:h-[420px]">
            <SiteVisual
              className="stack-item d1 absolute top-0 left-[8%] w-[42%] aspect-square"
              style={{ background: "linear-gradient(150deg,var(--mint),var(--navy))" }}
              image={{
                src: "/images/5.png",
                alt: "Healthcare professionals speaking at a clinic reception desk",
                sizes: "(max-width: 1024px) 42vw, 260px",
              }}
              fallback={<div className="w-full h-full flex items-center justify-center"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>}
            />
            <SiteVisual
              className="stack-item d2 absolute top-[12%] right-0 w-[62%] aspect-[4/3]"
              style={{ background: "linear-gradient(150deg,var(--navy),#17314f 60%,var(--mint))" }}
              image={{
                src: "/images/healthcare-laptop.jpg",
                alt: "A person using a laptop with a stethoscope on the desk",
                sizes: "(max-width: 1024px) 60vw, 380px",
                fetchPriority: "high",
                priority: true,
              }}
              fallback={<div className="w-full h-full flex items-center justify-center"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="1.6"><path d="M3 4h18v12H3zM2 20h20M8 16l-1 4m10-4 1 4M6 10h3l2-3 2 6 2-3h3" /></svg></div>}
            />
            <SiteVisual
              className="stack-item d3 absolute bottom-0 left-[18%] w-[52%] aspect-[4/3]"
              style={{ background: "linear-gradient(150deg,#123049,var(--navy) 55%,var(--lime-deep))" }}
              image={{
                src: "/images/clinical-consultation.jpg",
                alt: "A doctor speaking with a patient during a clinic consultation",
                sizes: "(max-width: 1024px) 52vw, 320px",
              }}
              fallback={<div className="w-full h-full flex items-center justify-center"><svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>}
            />
            <div className="hidden sm:flex absolute -bottom-4 right-2 rounded-2xl px-5 py-4 bg-white shadow-xl border hairline items-center gap-3 z-10">
              <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "var(--lime)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.2"><path d="M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z" /><path d="m9 12 2 2 4-4" /></svg>
              </span>
              <div>
                <p className="font-mono text-sm font-semibold" style={{ color: "var(--navy)" }}>Healthcare IT</p>
                <p className="text-[11px]" style={{ color: "var(--grey)" }}>Technology for healthcare</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
