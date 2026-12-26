"use client";

import { useState } from "react";
import { trustedPanels } from "@/data/services";
import SiteVisual from "@/components/ui/SiteVisual";

const featuredPanels = [trustedPanels[1], trustedPanels[2], trustedPanels[0]];

export default function TrustedEquipment() {
  const [active, setActive] = useState(featuredPanels[0].key);
  const current = featuredPanels.find((panel) => panel.key === active) ?? featuredPanels[0];

  return (
    <section className="py-20 md:py-24" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl mx-auto text-center reveal is-visible">
          <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--lime-deep)" }}>— Solution areas</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight" style={{ color: "var(--navy)" }}>Telehealth and software for better-connected care</h2>
          <p className="mt-4" style={{ color: "var(--grey)" }}>Explore telehealth first, alongside healthcare software products and business tools scoped to each project.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-6 reveal is-visible items-start" data-switcher>
          <div className="order-2 lg:order-1">
            <SiteVisual
              className="relative aspect-[16/10] rounded-2xl overflow-hidden border hairline"
              style={{ background: current.fallback }}
              image={{
                ...current.image,
                sizes: "(max-width: 1024px) 100vw, 650px",
              }}
              fallback={
                <div className="aspect-[16/10] flex items-center justify-center" style={{ background: current.fallback }}>
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="1.6">
                    <path d={current.icon} />
                  </svg>
                </div>
              }
            />
            <h3 className="font-display font-semibold text-lg mt-5" style={{ color: "var(--navy)" }}>{current.title}</h3>
            <p className="text-sm mt-2 max-w-md" style={{ color: "var(--grey)" }}>{current.description}</p>
          </div>

          <div className="order-1 lg:order-2 flex flex-col gap-3">
            {featuredPanels.map((panel) => (
              <button
                key={panel.key}
                type="button"
                className={`${active === panel.key ? "is-active " : ""}text-left rounded-2xl border hairline p-5 flex items-center gap-4`}
                aria-pressed={active === panel.key}
                onMouseEnter={() => setActive(panel.key)}
                onFocus={() => setActive(panel.key)}
                onClick={() => setActive(panel.key)}
              >
                <span className="switch-icon w-11 h-11 rounded-full flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.8"><path d={panel.icon} /></svg>
                </span>
                <span>
                  <span className="switch-title font-display font-semibold block" style={{ color: "var(--navy)" }}>{panel.title}</span>
                  <span className="switch-sub text-sm block mt-0.5" style={{ color: "var(--grey)" }}>{panel.category}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
