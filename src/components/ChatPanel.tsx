"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Send, Loader2, RefreshCw, Sparkles } from "lucide-react";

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

/** Minimal, safe formatter: **bold**, `code`, bullet lines, paragraphs. */
function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  const inline = (s: string, key: number) => {
    const parts = s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
    return (
      <span key={key}>
        {parts.map((p, i) =>
          p.startsWith("**") && p.endsWith("**") ? (
            <strong key={i} className="font-semibold">
              {p.slice(2, -2)}
            </strong>
          ) : p.startsWith("`") && p.endsWith("`") ? (
            <code key={i} className="rounded bg-ink-100 px-1 py-0.5 text-[12px]">
              {p.slice(1, -1)}
            </code>
          ) : (
            <span key={i}>{p}</span>
          )
        )}
      </span>
    );
  };

  return (
    <>
      {blocks.map((b, bi) => {
        const lines = b.split("\n");
        const isList = lines.every((l) => /^\s*[-*•]\s+/.test(l)) && lines.length > 1;
        if (isList) {
          return (
            <ul key={bi} className="my-1 list-disc space-y-1 pl-4">
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*[-*•]\s+/, ""), li)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className={bi ? "mt-2" : ""}>
            {lines.map((l, li) => (
              <span key={li}>
                {inline(l, li)}
                {li < lines.length - 1 && <br />}
              </span>
            ))}
          </p>
        );
      })}
    </>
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
                {m.role === "assistant" ? <Rich text={m.content} /> : m.content}
              </div>
              <div className="mt-1 px-1 text-[10px] text-ink-400">{timeOf(m.at)}</div>
            </div>
          </div>
        ))}

        {busy && (
          <div className="flex gap-2.5">
            <BotAvatar className="h-8 w-8" />
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm ring-1 ring-ink-100">
              <span className="sr-only">{labels.typing}</span>
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-300"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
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
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[12px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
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
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            placeholder={labels.placeholder}
            maxLength={500}
            className="max-h-[120px] flex-1 resize-none rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm leading-relaxed outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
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
        <div className="mt-1.5 flex items-center justify-between px-1">
          <span className="text-[10px] text-ink-400">{labels.hint}</span>
          <button
            type="button"
            onClick={() => setMsgs([{ ...greeting, at: Date.now() }])}
            className="inline-flex items-center gap-1 text-[10px] text-ink-400 transition hover:text-ink-600"
          >
            <RefreshCw className="h-3 w-3" />
            {labels.reset}
          </button>
        </div>
      </form>
    </div>
  );
}
