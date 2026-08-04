"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

/**
 * Live site chat — the same grounded-answers experience the Pro chatbot gives
 * you inside WordPress, running here on our own key so visitors can try it.
 */
export function ChatWidget({
  labels
}: {
  labels: {
    open: string;
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    errorRate: string;
    errorOffline: string;
    errorGeneric: string;
    footer: string;
    suggestions: string[];
  };
}) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: labels.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: question }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next })
      });
      const data = await res.json();
      const reply =
        res.status === 429
          ? labels.errorRate
          : res.status === 503
            ? labels.errorOffline
            : res.ok && data.text
              ? data.text
              : labels.errorGeneric;
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: labels.errorGeneric }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={labels.open}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:scale-[1.03]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">{labels.open}</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[min(78vh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl">
          <header className="flex items-start justify-between gap-3 bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-3.5 text-white">
            <div>
              <div className="font-display text-sm font-bold">{labels.title}</div>
              <div className="text-[11px] text-white/80">{labels.subtitle}</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="close" className="rounded-lg p-1 hover:bg-white/15">
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ink-50/50 px-3.5 py-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-brand-600 text-white"
                    : "bg-white text-ink-800 shadow-sm"
                }`}
              >
                {m.content}
              </div>
            ))}
            {busy && (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-[13px] text-ink-500 shadow-sm">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              </div>
            )}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {labels.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[12px] font-medium text-ink-600 hover:border-brand-300 hover:text-brand-700"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-ink-100 bg-white px-3 py-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.placeholder}
              maxLength={500}
              className="flex-1 rounded-xl border border-ink-200 px-3 py-2 text-sm outline-none focus:border-brand-400"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label={labels.send}
              className="rounded-xl bg-brand-600 p-2.5 text-white transition hover:bg-brand-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="bg-white px-3 pb-2 text-center text-[10px] text-ink-400">{labels.footer}</p>
        </div>
      )}
    </>
  );
}
