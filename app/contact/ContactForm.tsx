"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import { supabase } from "@/lib/supabase";

type RequestType = "quote" | "appointment";

const formCopy = {
  quote: {
    heading: "Discuss a Project",
    subheading: "Share your goals and we’ll follow up to learn more about your organization’s needs.",
    details: "Project details *",
    submit: "Send Project Inquiry",
  },
  appointment: {
    heading: "Schedule a Conversation",
    subheading: "Tell us what you’d like to discuss and how you prefer to connect.",
    details: "What would you like to discuss? *",
    submit: "Request a Conversation",
  },
} satisfies Record<RequestType, { heading: string; subheading: string; details: string; submit: string }>;

export default function ContactForm() {
  const [requestType, setRequestType] = useState<RequestType>("quote");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const category = String(values.get("category") ?? "");
    const payload = {
      name: String(values.get("name") ?? "").trim(),
      email: String(values.get("email") ?? "").trim(),
      facility: String(values.get("facility") ?? "").trim() || null,
      category: category && category !== "Select a project area" ? category : null,
      message: String(values.get("message") ?? "").trim() || null,
    };

    setSending(true);
    setFeedback("");
    try {
      const { error } = await supabase.from("inquiries").insert(payload);
      if (error) {
        console.error("Failed to submit contact inquiry:", error);
        setFeedback("Something went wrong sending your request — please try again, or contact us directly.");
        return;
      }
      setFeedback("Thanks — we’ve received your inquiry.");
      form.reset();
    } catch (error) {
      console.error("Failed to submit contact inquiry:", error);
      setFeedback("Something went wrong sending your request — please try again, or contact us directly.");
    } finally {
      setSending(false);
    }
  }

  const copy = formCopy[requestType];

  return (
    <Reveal className="rounded-2xl border hairline bg-white p-8 md:p-10">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <button
          type="button"
          className="form-tab-btn font-mono text-xs px-4 py-2 rounded-full"
          aria-pressed={requestType === "quote"}
          onClick={() => {
            setRequestType("quote");
            setFeedback("");
          }}
        >
          Project Inquiry
        </button>
        <button
          type="button"
          className="form-tab-btn font-mono text-xs px-4 py-2 rounded-full border hairline"
          aria-pressed={requestType === "appointment"}
          onClick={() => {
            setRequestType("appointment");
            setFeedback("");
          }}
        >
          Schedule a Conversation
        </button>
      </div>
      <h2 className="font-display font-semibold text-2xl tracking-tight mt-4" style={{ color: "var(--navy)" }}>
        {copy.heading}
      </h2>
      <p className="text-sm mt-2" style={{ color: "var(--grey)" }}>{copy.subheading}</p>

      <form className="grid gap-5 mt-6" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-name" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Full Name *</label>
            <input id="quote-name" name="name" type="text" required placeholder="Your full name" autoComplete="name" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties} />
          </div>
          <div>
            <label htmlFor="quote-email" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Email Address *</label>
            <input id="quote-email" name="email" type="email" required placeholder="info@nebro.co.tz" autoComplete="email" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties} />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-facility" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Company/Organization *</label>
            <input id="quote-facility" name="facility" type="text" required placeholder="Organization name" autoComplete="organization" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties} />
          </div>
          <div>
            <label htmlFor="quote-phone" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Phone Number</label>
            <input id="quote-phone" name="phone" type="tel" placeholder="+255 XXX XXX XXX" autoComplete="tel" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties} />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-category" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Project area</label>
            <select id="quote-category" name="category" defaultValue="Select a project area" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}>
              <option>Select a project area</option>
              <option>Telehealth systems</option>
              <option>Clinic and patient management software</option>
              <option>Healthcare software development and integration</option>
              <option>Healthcare AI and business tools</option>
              <option>Existing equipment listing</option>
              <option>Not sure yet</option>
            </select>
          </div>
          {requestType === "quote" && (
            <div>
              <label htmlFor="quote-urgency" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Project timeline</label>
              <select id="quote-urgency" name="urgency" defaultValue="Exploring options" className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}>
                <option>Exploring options</option>
                <option>Planning a project</option>
                <option>Active project</option>
              </select>
            </div>
          )}
        </div>
        <div>
          <label htmlFor="quote-message" className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>{copy.details}</label>
          <textarea id="quote-message" name="message" rows={4} required placeholder="Describe your telehealth or software goals, users, workflows, existing systems, and project requirements..." className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties} />
        </div>
        <button type="submit" disabled={sending} className="font-medium px-8 py-3.5 rounded-full text-white transition hover:brightness-110 flex items-center justify-center gap-2 btn-glow disabled:opacity-60" style={{ background: "linear-gradient(90deg,var(--navy),var(--mint))" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="m22 2-7 20-4-9-9-4Z" /></svg>
          {sending ? "Sending..." : copy.submit}
        </button>
        {feedback && (
          <p role="status" aria-live="polite" className="text-xs rounded-lg px-4 py-3" style={{ color: "var(--navy)", background: "var(--lime)" }}>
            {feedback}
          </p>
        )}
        <p className="text-xs rounded-lg px-4 py-3" style={{ background: "#EAF4FB", color: "var(--navy)" }}>
          <span className="font-semibold">Prefer to speak directly?</span> Call us at +255 746 448 226 to discuss your healthcare technology project.
        </p>
      </form>
    </Reveal>
  );
}
