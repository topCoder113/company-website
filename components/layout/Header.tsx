"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ActivePage } from "@/data/navigation";
import ThemeToggle from "./ThemeToggle";
import Navigation from "./Navigation";

export default function Header({ active }: { active: ActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header id="site-header" className={`fixed top-0 left-0 right-0 z-50${scrolled ? " is-scrolled" : ""}`}>
      <div className="text-white" style={{ background: "var(--ink)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-9 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href="tel:+255746448226"
              className="flex items-center gap-1.5 hover:text-[var(--lime-bright)] transition"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span>+255 746 448 226</span>
            </a>
            <a
              href="mailto:info@nebro.co.tz"
              className="hidden sm:flex items-center gap-1.5 hover:text-[var(--lime-bright)] transition"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 4h16v16H4V4Z" />
                <path d="m4 6 8 7 8-7" />
              </svg>
              <span>info@nebro.co.tz</span>
            </a>
          </div>
          <span className="hidden md:inline text-white/50">
            Telehealth &amp; Healthcare Software — United States · New Hampshire
          </span>
        </div>
      </div>
      <div className="bg-[#F7F9F2]/95 backdrop-blur border-b hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link href="/" prefetch={false} className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="Nebro Company"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="font-display font-semibold text-xl tracking-tight" style={{ color: "var(--navy)" }}>
              Nebro Company
            </span>
          </Link>
          <Navigation
            active={active}
            mobileMenuOpen={mobileMenuOpen}
            onNavigate={() => setMobileMenuOpen(false)}
            variant="desktop"
          />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden sm:inline-flex font-mono text-xs font-medium px-5 py-2.5 rounded-full text-[var(--navy)] transition hover:brightness-95 btn-glow"
              style={{ background: "var(--lime)" }}
            >
              Let&apos;s Talk
            </Link>
            <button
              id="mobile-menu-toggle"
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border hairline"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <Navigation
          active={active}
          mobileMenuOpen={mobileMenuOpen}
          onNavigate={() => setMobileMenuOpen(false)}
          variant="mobile"
        />
      </div>
    </header>
  );
}
