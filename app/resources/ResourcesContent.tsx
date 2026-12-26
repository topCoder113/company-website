"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import Reveal from "@/components/ui/Reveal";
import SiteVisual from "@/components/ui/SiteVisual";
import { resourceArticles } from "@/data/resources";

const categories = ["Telehealth Systems", "Healthcare Software", "Healthcare AI", "Healthcare IT"];

export default function ResourcesContent() {
  const [query, setQuery] = useState("");
  const visibleArticles = resourceArticles.filter((article) =>
    `${article.title} ${article.description} ${article.category}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <section className="py-16 md:py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="max-w-xl mx-auto relative mb-14">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--grey)" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full pl-11 pr-4 py-4 rounded-full border hairline bg-[var(--paper)] text-sm focus:outline-none focus:ring-2"
              style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </Reveal>

          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 items-start">
            <div className="grid sm:grid-cols-2 gap-6 content-start">
              {visibleArticles.map((article, index) => (
                <Reveal
                  key={article.title}
                  className="card-hover rounded-2xl border hairline overflow-hidden bg-[var(--paper)]"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <SiteVisual
                    className="relative aspect-[16/10]"
                    style={{ background: article.gradient }}
                    image={{
                      ...article.image,
                      sizes: "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px",
                    }}
                    fallback={
                      <div className="w-full h-full flex items-center justify-center">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="1.7">
                          <path d={article.icon} />
                          {article.category === "Data & Security" && (
                            <path d="m9 12 2 2 4-4" />
                          )}
                        </svg>
                      </div>
                    }
                  />
                  <div className="p-7">
                    <span className="inline-block font-mono text-[11px] px-3 py-1.5 rounded-full mb-4" style={{ background: "var(--accent-soft)", color: "var(--lime-deep)" }}>
                      {article.category}
                    </span>
                    <h2 className="font-display font-semibold text-lg leading-snug">{article.title}</h2>
                    <p className="text-sm mt-3 leading-snug" style={{ color: "var(--grey)", lineHeight: 1.6 }}>
                      {article.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs mt-5 pt-4 border-t hairline" style={{ color: "var(--grey)" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21v-1a7 7 0 0 1 14 0v1" />
                      </svg>
                      {article.author}
                      <svg className="ml-2" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                      {article.date}
                    </div>
                    <Link href={`/resources/${article.slug}`} className="inline-flex items-center gap-1.5 mt-4 py-1.5 font-mono text-sm font-medium hover:underline" style={{ color: "var(--lime-deep)" }}>
                      Read More <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Reveal>
              ))}
              {visibleArticles.length === 0 && (
                <p className="sm:col-span-2 text-center py-12" style={{ color: "var(--grey)" }}>
                  No articles match your search.
                </p>
              )}
            </div>

            <aside className="space-y-8">
              <Reveal className="rounded-2xl border hairline bg-[var(--paper)] p-6">
                <h2 className="font-display font-semibold text-lg mb-5" style={{ color: "var(--navy)" }}>Top Categories</h2>
                <div className="flex flex-col gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setQuery(category)}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl border hairline hover:border-[var(--lime)] transition text-left"
                      style={{ background: "var(--surface)" }}
                    >
                      <span className="icon-badge w-9 h-9">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="2">
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                        </svg>
                      </span>
                      <span className="text-sm font-medium" style={{ color: "var(--navy)" }}>{category}</span>
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal className="rounded-2xl border hairline bg-[var(--paper)] p-6" style={{ transitionDelay: "50ms" }}>
                <h2 className="font-display font-semibold text-lg mb-5" style={{ color: "var(--navy)" }}>Recent Posts</h2>
                <div className="flex flex-col gap-5">
                  {resourceArticles.slice(0, 3).map((article, index) => (
                    <div key={article.title} className={index ? "pt-4 border-t hairline" : ""}>
                      <Link href={`/resources/${article.slug}`} className="block text-sm font-medium leading-snug hover:underline" style={{ color: "var(--navy)" }}>{article.title}</Link>
                      <p className="text-xs mt-2" style={{ color: "var(--grey)" }}>{article.date}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--paper)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— FAQ</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Common questions</h2>
          </div>
          <div className="mt-10 grid gap-4 max-w-3xl">
            <details className="group rounded-2xl border hairline bg-[var(--paper)] p-7 open:shadow-md transition">
              <summary className="font-display text-lg font-semibold cursor-pointer list-none flex items-center justify-between">
                What should a telehealth platform include?<span className="font-mono text-xs" style={{ color: "var(--lime-deep)" }}>+</span>
              </summary>
              <p className="text-sm mt-4 leading-snug" style={{ color: "var(--grey)", lineHeight: 1.6 }}>Requirements vary, but teams commonly consider virtual consultations, scheduling, patient registration, communication, and follow-up workflows.</p>
            </details>
            <details className="group rounded-2xl border hairline bg-[var(--paper)] p-7 open:shadow-md transition">
              <summary className="font-display text-lg font-semibold cursor-pointer list-none flex items-center justify-between">
                How should we approach AI for healthcare operations?<span className="font-mono text-xs" style={{ color: "var(--lime-deep)" }}>+</span>
              </summary>
              <p className="text-sm mt-4 leading-snug" style={{ color: "var(--grey)", lineHeight: 1.6 }}>Start with a specific administrative need, the people involved, available data, and how the work will be evaluated. AI should support—not replace—qualified healthcare professionals.</p>
            </details>
            <details className="group rounded-2xl border hairline bg-[var(--paper)] p-7 open:shadow-md transition">
              <summary className="font-display text-lg font-semibold cursor-pointer list-none flex items-center justify-between">
                Can new software connect to existing systems?<span className="font-mono text-xs" style={{ color: "var(--lime-deep)" }}>+</span>
              </summary>
              <p className="text-sm mt-4 leading-snug" style={{ color: "var(--grey)", lineHeight: 1.6 }}>Integration depends on the systems, available interfaces, data, and project requirements. These are assessed during scoping; compatibility is not assumed.</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
