import type { Metadata } from "next";
import Link from "next/link";
import { pageHeroes } from "@/data/site-content";
import SiteLayout from "@/components/layout/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Nebro | Telehealth & Healthcare Software",
  description:
    "Contact Nebro Company about telehealth software, clinic and patient management systems, custom healthcare software, and AI business tools.",
  openGraph: {
    title: "Contact Nebro Company",
    description:
      "Start a conversation about telehealth platforms, healthcare software products, or a technology partnership.",
  },
};

export default function ContactPage() {
  return (
    <SiteLayout active="contact">
      <main className="pt-[7.25rem]">
        <PageHero content={pageHeroes.contact} />

        <section className="pb-4" style={{ background: "var(--paper)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid sm:grid-cols-3 gap-5">
            <Reveal className="h-full">
              <a
                href="https://wa.me/255746448226"
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover block h-full rounded-2xl p-6 text-white"
                style={{ background: "linear-gradient(135deg,#25D366,#1aa851)" }}
              >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.5 7.8 9.3 7.3c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z" />
                <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" />
              </svg>
              <p className="font-display font-semibold mt-4">Project inquiry on WhatsApp</p>
              <p className="text-sm text-white/80 mt-1">Start a conversation about your technology goals</p>
              <p className="font-mono text-xs mt-4 inline-flex items-center gap-1">Chat Now <span aria-hidden="true">↗</span></p>
              </a>
            </Reveal>
            <Reveal className="h-full" style={{ transitionDelay: "50ms" }}>
              <a
                href="tel:+255746448226"
                className="card-hover block h-full rounded-2xl p-6 text-white"
                style={{ background: "linear-gradient(135deg,#1D304E,#2C4A73)" }}
              >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <p className="font-display font-semibold mt-4">Discuss a project</p>
              <p className="text-sm text-white/80 mt-1">Call to discuss your organization’s needs</p>
              <p className="font-mono text-xs mt-4 inline-flex items-center gap-1">Schedule Call <span aria-hidden="true">↗</span></p>
              </a>
            </Reveal>
            <Reveal className="h-full" style={{ transitionDelay: "100ms" }}>
              <Link
                href="/products"
                className="card-hover block h-full rounded-2xl p-6 text-white"
                style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)" }}
              >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                <path d="M12 15V3m0 12-4-4m4 4 4-4M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
              </svg>
              <p className="font-display font-semibold mt-4">Explore solutions</p>
              <p className="text-sm text-white/80 mt-1">Review healthcare technology areas</p>
              <p className="font-mono text-xs mt-4 inline-flex items-center gap-1">View solutions <span aria-hidden="true">↗</span></p>
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--paper)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1.3fr_0.9fr] gap-8 items-start">
            <ContactForm />

            <div className="space-y-4">
              <Reveal className="rounded-2xl border hairline bg-white p-5 flex items-start gap-4">
                <span className="icon-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: "var(--navy)" }}>Phone</p>
                  <a href="tel:+255746448226" className="text-sm mt-1 block" style={{ color: "var(--grey)" }}>+255 746 448 226</a>
                  <p className="text-xs mt-0.5" style={{ color: "var(--grey)" }}>Available during business hours</p>
                </div>
              </Reveal>
              <Reveal className="rounded-2xl border hairline bg-white p-5 flex items-start gap-4" style={{ transitionDelay: "50ms" }}>
                <span className="icon-badge" style={{ background: "linear-gradient(135deg,#1aa851,#25D366)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                    <path d="M4 4h16v16H4V4Z" />
                    <path d="m4 6 8 7 8-7" />
                  </svg>
                </span>
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: "var(--navy)" }}>Email</p>
                  <a href="mailto:info@nebro.co.tz" className="text-sm mt-1 block" style={{ color: "var(--grey)" }}>info@nebro.co.tz</a>
                  <p className="text-xs mt-0.5" style={{ color: "var(--grey)" }}>Use the form to share your project details</p>
                </div>
              </Reveal>
              <Reveal className="rounded-2xl border hairline bg-white p-5 flex items-start gap-4" style={{ transitionDelay: "100ms" }}>
                <span className="icon-badge" style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: "var(--navy)" }}>Address</p>
                  <p className="text-sm mt-1" style={{ color: "var(--grey)" }}>5 Russell St<br />Keene, NH 03431<br />United States</p>
                  <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Office visits by appointment</p>
                </div>
              </Reveal>
              <Reveal className="rounded-2xl border hairline bg-white p-5 flex items-start gap-4" style={{ transitionDelay: "150ms" }}>
                <span className="icon-badge" style={{ background: "linear-gradient(135deg,#F59E0B,#D97706)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                </span>
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: "var(--navy)" }}>Business Hours</p>
                  <p className="text-sm mt-1" style={{ color: "var(--grey)" }}>Mon - Fri: 8:00 AM - 6:00 PM Eastern Time<br />Sat: 9:00 AM - 2:00 PM Eastern Time<br />Sun: Closed</p>
                  <p className="text-xs mt-1" style={{ color: "var(--lime-deep)" }}>Contact us to discuss a project</p>
                </div>
              </Reveal>
              <Reveal style={{ transitionDelay: "200ms" }}>
                <a href="https://wa.me/255746448226" target="_blank" rel="noopener noreferrer" className="block rounded-2xl p-5 flex items-center gap-4 text-white" style={{ background: "#25D366" }}>
                <span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.5 7.8 9.3 7.3c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z" />
                    <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" />
                  </svg>
                </span>
                <span>
                  <span className="font-display font-semibold text-sm block">WhatsApp Support</span>
                  <span className="text-xs mt-0.5 text-white/80 block">Tell us about your AI, telehealth, software, or integration goals.</span>
                  <span className="font-mono text-xs mt-2 underline block">Start WhatsApp Chat</span>
                </span>
                </a>
              </Reveal>
              <Reveal className="rounded-2xl border hairline overflow-hidden" style={{ transitionDelay: "250ms" }}>
                <div className="aspect-[4/3]" style={{ background: "linear-gradient(160deg,#A3C23922,#1D304E11)" }}>
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.8">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <p className="font-display font-semibold text-sm mt-3" style={{ color: "var(--navy)" }}>Nebro Company</p>
                    <p className="text-xs mt-1" style={{ color: "var(--grey)" }}>5 Russell St, Keene, NH 03431<br />United States</p>
                  </div>
                </div>
                <p className="text-xs px-5 py-3" style={{ color: "var(--grey)" }}>Contact us to arrange an office visit and discuss your technology project.</p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
