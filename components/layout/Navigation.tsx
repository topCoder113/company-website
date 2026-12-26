"use client";

import Link from "next/link";
import { navigationLinks, type ActivePage } from "@/data/navigation";

export default function Navigation({
  active,
  mobileMenuOpen,
  onNavigate,
  variant,
}: {
  active: ActivePage;
  mobileMenuOpen: boolean;
  onNavigate: () => void;
  variant: "desktop" | "mobile";
}) {
  if (variant === "desktop") {
    return (
      <nav className="hidden lg:flex items-center gap-7 font-medium text-sm" style={{ color: "var(--navy)" }}>
        {navigationLinks.map(({ href, label, page }) => (
          <Link
            key={page}
            href={href}
            prefetch={href !== "/"}
            className={`${active === page ? "nav-active " : ""}hover:opacity-70 transition`}
            aria-current={active === page ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav
      id="mobile-nav"
      className={`${mobileMenuOpen ? "flex" : "hidden"} lg:hidden flex-col gap-1 px-6 pb-5 font-medium text-sm border-t hairline`}
      style={{ color: "var(--navy)" }}
    >
      {navigationLinks.map(({ href, label, page }) => (
        <Link
          key={page}
          href={href}
          prefetch={href !== "/"}
          className="py-3"
          aria-current={active === page ? "page" : undefined}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
      <Link
        href="/contact"
        className="mt-2 text-center font-mono text-xs px-5 py-3 rounded-full"
        style={{ background: "var(--lime)", color: "var(--navy)" }}
        onClick={onNavigate}
      >
        Let&apos;s Talk
      </Link>
    </nav>
  );
}
