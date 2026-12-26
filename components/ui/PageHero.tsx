import AnimatedWords from "@/components/ui/AnimatedWords";
import Reveal from "@/components/ui/Reveal";
import type { PageHeroContent } from "@/data/site-content";

export default function PageHero({ content }: { content: PageHeroContent }) {
  return (
    <section className="py-20 md:py-24 text-center" style={{ background: "var(--paper)" }}>
      <Reveal className="max-w-3xl mx-auto px-6">
        <span className="pill" style={{ color: "var(--lime-deep)" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{content.eyebrow}</span>
        </span>
        <AnimatedWords
          text={content.heading}
          accentWords={content.accent_words}
          className="font-display font-semibold text-4xl md:text-5xl xl:text-6xl tracking-tight mt-6"
        />
        <p className="mt-6 text-lg" style={{ color: "var(--grey)" }}>
          {content.subtext}
        </p>
      </Reveal>
    </section>
  );
}
