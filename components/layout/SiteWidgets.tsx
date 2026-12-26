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
