"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Send, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { Markdown } from "./Markdown";

export type ChatLabels = {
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
  online: string;
  reset: string;
  typing: string;
  hint: string;
};

export type Msg = { role: "user" | "assistant"; content: string; at: number };

/** Brand mark used as the assistant avatar. */
export function BotAvatar({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      className={`${className} grid flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 17 12 5l6 12" />
        <path d="M8.5 13h7" />
      </svg>
    </span>
  );
}

function timeOf(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * The conversation surface. Used both by the floating widget and by the
 * embedded demo on /demos, so both stay identical in behaviour.
 */
export function ChatPanel({
  labels,
  storageKey,
  className = "",
  autoFocus = false
}: {
  labels: ChatLabels;
  storageKey?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  const greeting: Msg = { role: "assistant", content: labels.greeting, at: Date.now() };
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Restore the conversation within the browser session only.
  useEffect(() => {
    if (!storageKey) return;
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Msg[];
        if (Array.isArray(parsed) && parsed.length) setMsgs(parsed);
      }
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    if (storageKey) {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(msgs.slice(-20)));
      } catch {
        /* ignore */
      }
    }
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, storageKey]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // Grow the box with the text instead of showing a scrollbar in a 1-line field.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [input]);

  const ask = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy) return;
      const next: Msg[] = [...msgs, { role: "user", content: question, at: Date.now() }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) })
        });
        const data = await res.json().catch(() => ({}));
        const reply =
          res.status === 429
            ? labels.errorRate
            : res.status === 503
              ? labels.errorOffline
              : res.ok && data.text
                ? data.text
                : labels.errorGeneric;
        setMsgs((m) => [...m, { role: "assistant", content: reply, at: Date.now() }]);
      } catch {
        setMsgs((m) => [...m, { role: "assistant", content: labels.errorGeneric, at: Date.now() }]);
      } finally {
        setBusy(false);
        inputRef.current?.focus();
      }
    },
    [busy, msgs, labels]
  );

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${className}`}>
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-ink-50/60 px-4 py-5">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "assistant" ? (
              <BotAvatar className="h-8 w-8" />
            ) : (
              <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-xl bg-ink-200 text-[11px] font-bold text-ink-600">
                <span aria-hidden="true">•</span>
              </span>
            )}
            <div className={`max-w-[78%] ${m.role === "user" ? "text-right" : ""}`}>
              <div
                className={`inline-block rounded-2xl px-3.5 py-2.5 text-left text-[13.5px] leading-relaxed ${
                  m.role === "user"
                    ? "rounded-tr-sm bg-brand-600 text-white"
                    : "rounded-tl-sm bg-white text-ink-800 shadow-sm ring-1 ring-ink-100"
                }`}
              >
                {m.role === "assistant" ? (
                  <Markdown text={m.content} className="!text-[13.5px] text-ink-800" />
                ) : (
                  m.content
                )}
              </div>
              <div className="mt-1 px-1 text-[10px] text-ink-400">{timeOf(m.at)}</div>
            </div>
          </div>
        ))}

        {busy && (
          <div className="flex gap-2.5">
            <BotAvatar className="h-8 w-8" />
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 shadow-sm ring-1 ring-ink-100">
              <span className="flex items-center gap-1" aria-hidden="true">
                {[0, 180, 360].map((d) => (
                  <span
                    key={d}
                    className="block h-2 w-2 animate-typing rounded-full bg-brand-500"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </span>
              <span className="text-[12px] font-medium text-ink-500">{labels.typing}</span>
            </div>
          </div>
        )}

        {msgs.length <= 1 && !busy && (
          <div className="flex flex-wrap gap-2 pl-10">
            {labels.suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3.5 py-2 text-[12px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
              >
                <Sparkles className="h-3 w-3 text-brand-400" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="border-t border-ink-100 bg-white px-3 pb-2 pt-2.5"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            rows={1}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            placeholder={labels.placeholder}
            maxLength={500}
            className="no-scrollbar max-h-[120px] min-h-[42px] flex-1 resize-none overflow-y-auto rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm leading-relaxed outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label={labels.send}
            className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 disabled:opacity-40"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
        <div className="mt-0.5 flex items-center justify-between px-1">
          <span className="text-[11px] text-ink-400">{labels.hint}</span>
          <button
            type="button"
            onClick={() => setMsgs([{ ...greeting, at: Date.now() }])}
            className="inline-flex min-h-[36px] items-center gap-1 px-1 text-[11px] text-ink-400 transition hover:text-ink-600"
          >
            <RefreshCw className="h-3 w-3" />
            {labels.reset}
          </button>
        </div>
      </form>
    </div>
  );
}
