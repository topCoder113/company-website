"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { supabaseUrl } from "@/lib/supabase";

type ChatMessage = { role: "user" | "bot"; content: string };

const initialMessages: ChatMessage[] = [
  {
    role: "bot",
    content:
      "Hi, I'm the Nebro Company assistant. Ask about telehealth systems, healthcare software, clinic tools, or AI for healthcare operations.",
  },
];

export default function SiteWidgets() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [history, setHistory] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const messagesElement = messagesRef.current;
    if (messagesElement) {
      messagesElement.scrollTop = messagesElement.scrollHeight;
    }
  }, [messages]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = text.trim();
    if (!message || sending) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: message },
      { role: "bot", content: "..." },
    ]);
    setText("");
    setSending(true);

    let reply: string;
    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/ai-assistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const result = await response.json();
      if (!response.ok || !result.reply) {
        throw new Error(result.error || "No assistant response was returned.");
      }
      reply = result.reply;
      setHistory((current) => [
        ...current,
        { role: "user", content: message },
        { role: "assistant", content: reply },
      ]);
    } catch (error) {
      console.error("Failed to reach the Nebro assistant:", error);
      reply =
        "I'm having trouble reaching our assistant right now — please email info@nebro.co.tz, call +255 621 132 663, or use the Contact form to discuss your project.";
    } finally {
      setSending(false);
    }

    setMessages((current) => {
      const updated = [...current];
      updated[updated.length - 1] = { role: "bot", content: reply };
      return updated;
    });
  }

  return (
    <>
      <a
        id="whatsapp-button"
        href="https://wa.me/255746448226?text=Hi%20Nebro%2C%20I%27d%20like%20to%20discuss%20a%20healthcare%20technology%20project"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.5 7.8 9.3 7.3c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z" />
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.2-.4-4.5-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7.3 3.9Z" />
        </svg>
      </a>

      <button
        id="ai-widget-button"
        type="button"
        aria-label={open ? "Close Nebro Company assistant" : "Open Nebro Company assistant"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
          <circle cx="9" cy="10" r="1" fill="var(--navy)" />
          <circle cx="12" cy="10" r="1" fill="var(--navy)" />
          <circle cx="15" cy="10" r="1" fill="var(--navy)" />
        </svg>
      </button>

      <div id="ai-widget-panel" className={open ? "is-open" : ""}>
        <div className="px-5 py-4 flex items-center justify-between" style={{ background: "var(--navy)" }}>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--lime)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2.2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
              </svg>
            </span>
            <div>
              <p className="font-display font-semibold text-sm text-white leading-tight">Nebro Company Assistant</p>
              <p className="text-[11px] text-white/50 leading-tight">Ask about healthcare technology</p>
            </div>
          </div>
          <button
            id="ai-widget-close"
            type="button"
            aria-label="Close"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div ref={messagesRef} id="ai-widget-messages" className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto" style={{ minHeight: 220 }}>
          {messages.map((item, index) => (
            <div key={`${index}-${item.role}`} className={`ai-msg ${item.role}`}>
              {item.content}
            </div>
          ))}
        </div>
        <form id="ai-widget-form" className="p-3 border-t hairline flex items-center gap-2" onSubmit={handleSubmit}>
          <input
            id="ai-widget-input"
            type="text"
            placeholder="Type a question..."
            className="flex-1 px-4 py-2.5 rounded-full border hairline text-sm focus:outline-none focus:ring-2"
            style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}
            autoComplete="off"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={sending}
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 disabled:opacity-60"
            style={{ background: "var(--navy)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="2.2">
              <path d="m22 2-7 20-4-9-9-4Z" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
