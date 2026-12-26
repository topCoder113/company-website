import Image from "next/image";
import Link from "next/link";
import { footerContent } from "@/data/site-content";

export default function Footer() {
  return (
    <footer className="border-t hairline" style={{ background: "var(--navy)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Image src="/logo.png" alt="Nebro Company" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
            <span className="font-display font-semibold text-lg text-white">Nebro Company</span>
          </div>
          <p className="text-sm text-white/60 max-w-xs">{footerContent.blurb}</p>
          <div className="flex items-center gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-[var(--lime)] transition">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" /></svg>
            </a>
            <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-[var(--lime)] transition">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
            </a>
            <a href="#" aria-label="Twitter / X" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-[var(--lime)] transition">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M18.9 2H22l-7.6 8.6L23 22h-6.9l-5.4-6.7L4.5 22H1.4l8.2-9.3L1 2h7l4.9 6.1L18.9 2Z" /></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-[var(--lime)] transition">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M4.98 3.5C4.98 4.9 3.9 6 2.5 6S0 4.9 0 3.5 1.1 1 2.5 1s2.48 1.1 2.48 2.5ZM.24 8.75h4.5V23H.24V8.75ZM8.5 8.75h4.3v1.95h.06c.6-1.1 2.06-2.26 4.24-2.26 4.53 0 5.37 2.98 5.37 6.86V23h-4.5v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.66 1.8-2.66 3.65V23H8.5V8.75Z" /></svg>
            </a>
          </div>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "var(--lime)" }}>Company</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/industries" className="hover:text-white transition">Industries</Link></li>
            <li><Link href="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "var(--lime)" }}>Resources</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/products" className="hover:text-white transition">Solutions</Link></li>
            <li><Link href="/resources" className="hover:text-white transition">Resources</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "var(--lime)" }}>Contact Info</p>
          <div className="flex flex-col gap-2.5">
            <a href="tel:+255746448226" className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition group">
              <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white/10 group-hover:bg-[var(--lime)] transition">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" /></svg>
              </span>
              <span className="font-mono">{footerContent.phone}</span>
            </a>
            <a href="mailto:info@nebro.co.tz" className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition group">
              <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white/10 group-hover:bg-[var(--lime)] transition">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4V4Z" /><path d="m4 6 8 7 8-7" /></svg>
              </span>
              <span className="font-mono">info@nebro.co.tz</span>
            </a>
            <a href="https://maps.google.com/?q=5+Russell+St+Keene+NH+03431+United+States" target="_blank" rel="noopener" className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition group">
              <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white/10 group-hover:bg-[var(--lime)] transition">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              </span>
              <span className="font-mono">{footerContent.address}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 px-6 lg:px-10 max-w-7xl mx-auto text-xs text-white/40 flex justify-between flex-wrap gap-2">
        <span>© 2026 Nebro Company. All rights reserved.</span>
        <span className="flex gap-4"><a href="#" className="hover:text-white/70">Privacy Policy</a><a href="#" className="hover:text-white/70">Terms of Service</a><a href="#" className="hover:text-white/70">Sitemap</a></span>
      </div>
    </footer>
  );
}
