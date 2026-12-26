"use client";

import { useState } from "react";

const commitments = [
  {
    key: "quality",
    title: "Connect doctors and patients",
    detail: "Telehealth works best when digital experiences make it easier for clinicians and patients to connect and coordinate care.",
    icon: "M4 7h11v10H4zM15 10l5-3v10l-5-3",
  },
  {
    key: "logistics",
    title: "Support everyday practice",
    detail: "We consider how scheduling, patient management, and administration fit the way healthcare teams work.",
    icon: "M6 3h12v18H6zM9 7h6M9 11h6M9 15h6",
  },
  {
    key: "support",
    title: "Build a lasting partnership",
    detail: "Clear communication and shared planning help healthcare organizations shape useful, human-centered technology.",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
];

export default function CommitmentAccordion() {
  const [active, setActive] = useState("quality");

  return (
    <div className="mt-10 space-y-4" data-commitment-accordion>
      {commitments.map((item) => {
        const isActive = item.key === active;
        return (
          <button
            key={item.key}
            type="button"
            className={`w-full text-left flex items-start gap-4 p-5 rounded-xl transition${isActive ? " is-active" : " border hairline"}`}
            style={isActive ? { background: "var(--lime)" } : undefined}
            aria-expanded={isActive}
            onClick={() => setActive(item.key)}
          >
            <svg className="mt-1 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon} />
            </svg>
            <span>
              <span className="font-medium block" style={{ color: "var(--navy)" }}>{item.title}</span>
              {isActive && (
                <span className="commitment-detail block">
                  <span className={`text-sm mt-1.5 block${item.key === "quality" ? " italic" : ""}`} style={{ color: isActive ? "var(--navy)" : "var(--grey)" }}>
                    {item.key === "quality" ? `“${item.detail}”` : item.detail}
                  </span>
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
