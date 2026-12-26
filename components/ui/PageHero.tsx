import AnimatedWords from "@/components/ui/AnimatedWords";
import Reveal from "@/components/ui/Reveal";
import type { PageHeroContent } from "@/data/site-content";

export default function PageHero({ content }: { content: PageHeroContent }) {
  return (
    <section className="py-20 md:py-24 text-center" style={{ background: "var(--paper)" }}>
      <Reveal className="max-w-3xl mx-auto px-6">
        <span className="pill" style={{ color: "var(--lime-deep)" }}>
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
