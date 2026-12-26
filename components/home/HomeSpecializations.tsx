"use client";

import Link from "next/link";
import { useState } from "react";
import { homeSpecializations } from "@/data/services";
import SiteVisual from "@/components/ui/SiteVisual";

const featuredSpecializations = [
  homeSpecializations[1],
  homeSpecializations[2],
  homeSpecializations[0],
];

export default function HomeSpecializations() {
  const [active, setActive] = useState(featuredSpecializations[0].key);
  const current = featuredSpecializations.find((item) => item.key === active) ?? featuredSpecializations[0];

  return (
    <section id="specializations" className="py-20 md:py-24 border-t hairline" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl reveal is-visible">
          <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Technology focus</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">Technology for connected healthcare</h2>
          <p className="mt-4" style={{ color: "var(--grey)" }}>Explore telehealth first, then software products and AI-powered tools for doctors, patients, and healthcare businesses.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-6 reveal is-visible items-center" data-switcher>
          <div className="admin-card rounded-2xl p-3 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              {current.images.map((item) => (
                <div key={item.key} className="site-photo-thumb rounded-xl overflow-hidden border hairline">
                  <SiteVisual
                    className="relative aspect-[4/3]"
                    style={{ background: item.background }}
                    image={{
                      ...item.image,
                      sizes: "(max-width: 1024px) 44vw, 360px",
                    }}
                    fallback={
                      <div className="aspect-[4/3] flex items-center justify-center" style={{ background: item.background }}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.7">
                          <path d={item.icon} />
                        </svg>
                      </div>
                    }
                  />
                  <p className="text-center text-xs py-2" style={{ color: "var(--grey)" }}>{item.name}</p>
                </div>
              ))}
            </div>
            <Link href="/products" className="mt-3 flex items-center justify-center gap-2 font-mono text-xs font-medium px-5 py-3.5 rounded-xl text-white" style={{ background: "var(--navy)" }}>
              {current.cta}
            </Link>
          </div>

          <div className="order-1 lg:order-2 flex flex-col gap-3">
            {featuredSpecializations.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`${active === item.key ? "is-active " : ""}text-left rounded-2xl border hairline p-5 flex items-center gap-4`}
                aria-pressed={active === item.key}
                onMouseEnter={() => setActive(item.key)}
                onFocus={() => setActive(item.key)}
                onClick={() => setActive(item.key)}
              >
                <span className="switch-icon w-11 h-11 rounded-full flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.8">
                    <path d={item.icon} />
                  </svg>
                </span>
                <span>
                  <span className="switch-title font-display font-semibold block" style={{ color: "var(--navy)" }}>{item.title}</span>
                  <span className="switch-sub text-sm block mt-0.5" style={{ color: "var(--grey)" }}>{item.subtitle}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
