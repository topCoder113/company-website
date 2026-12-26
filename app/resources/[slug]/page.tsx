import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/layout/SiteLayout";
import SiteVisual from "@/components/ui/SiteVisual";
import { resourceArticles } from "@/data/resources";

type ResourceArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resourceArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ResourceArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = resourceArticles.find((item) => item.slug === slug);

  if (!article) {
    return { title: "Resource Not Found | Nebro Company" };
  }

  return {
    title: `${article.title} | Nebro Company`,
    description: article.description,
    openGraph: {
      title: `${article.title} | Nebro Company`,
      description: article.description,
    },
  };
}

export default async function ResourceArticlePage({
  params,
}: ResourceArticlePageProps) {
  const { slug } = await params;
  const article = resourceArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteLayout active="resources">
      <main className="pt-[7.25rem]">
        <article>
          <header className="py-16 md:py-20" style={{ background: "var(--surface)" }}>
            <div className="max-w-4xl mx-auto px-6 lg:px-10">
              <Link
                href="/resources"
                className="font-mono text-xs font-medium"
                style={{ color: "var(--lime-deep)" }}
              >
                ← All resources
              </Link>
              <div className="max-w-3xl mt-8">
                <p
                  className="font-mono text-xs tracking-widest uppercase"
                  style={{ color: "var(--lime-deep)" }}
                >
                  {article.category}
                </p>
                <h1 className="font-display font-semibold text-3xl md:text-5xl tracking-tight mt-3">
                  {article.title}
                </h1>
                <p className="text-lg mt-5" style={{ color: "var(--grey)" }}>
                  {article.description}
                </p>
                <p className="text-sm mt-5" style={{ color: "var(--grey)" }}>
                  {article.author} · {article.date}
                </p>
              </div>
              <SiteVisual
                className="relative rounded-2xl overflow-hidden mt-10"
                style={{ background: article.gradient, aspectRatio: "16 / 9" }}
                image={{
                  ...article.image,
                  sizes: "(max-width: 767px) 100vw, 960px",
                }}
                fallback={<div className="w-full h-full" />}
              />
            </div>
          </header>

          <section className="py-16 md:py-20" style={{ background: "var(--paper)" }}>
            <div className="max-w-3xl mx-auto px-6 lg:px-10">
              {article.sections.map((section) => (
                <section key={section.heading} className="mb-10 last:mb-0">
                  <h2 className="font-display font-semibold text-2xl md:text-3xl tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed mt-4"
                      style={{ color: "var(--grey)" }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <div
                className="mt-12 rounded-2xl border hairline p-6 md:p-8"
                style={{ background: "var(--surface)" }}
              >
                <h2 className="font-display font-semibold text-xl">
                  Planning a healthcare technology project?
                </h2>
                <p className="mt-2" style={{ color: "var(--grey)" }}>
                  Tell us about your goals and workflows to discuss a practical next step.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 mt-5 font-mono text-xs font-medium"
                  style={{ color: "var(--lime-deep)" }}
                >
                  Discuss a project <span aria-hidden="true">→</span>
                </Link>
              </div>
              <Link
                href="/resources"
                className="inline-block mt-8 font-mono text-xs font-medium"
                style={{ color: "var(--lime-deep)" }}
              >
                ← Back to all resources
              </Link>
            </div>
          </section>
        </article>
      </main>
    </SiteLayout>
  );
}
