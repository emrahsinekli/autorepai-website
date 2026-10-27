"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X, Minus } from "lucide-react";
import { BotAvatar, ChatPanel, type ChatLabels } from "./ChatPanel";
import { useBodyScrollLock } from "@/lib/useBodyScrollLock";

/**
 * Floating site assistant. Same engine as the embedded demo on /demos, so what
 * a visitor tries here is exactly what the Pro chatbot module does in WordPress.
 */
export function ChatWidget({ labels }: { labels: ChatLabels }) {
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [isPhone, setIsPhone] = useState(false);

  // The sheet is full-screen on phones and a floating panel from sm up. Only the
  // full-screen form should freeze the page behind it.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useBodyScrollLock(open && isPhone);

  // A single, quiet nudge — never repeated in the same session.
  useEffect(() => {
    if (sessionStorage.getItem("ar-chat-nudged")) return;
    const t = setTimeout(() => {
      setNudge(true);
      sessionStorage.setItem("ar-chat-nudged", "1");
      setTimeout(() => setNudge(false), 9000);
    }, 12000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {!open && (
        <div
          data-chat-fab
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:z-50"
          style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
        >
          {nudge && (
            <div className="max-w-[240px] animate-[fadeIn_.3s_ease] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-[13px] leading-snug text-ink-700 shadow-xl ring-1 ring-ink-100">
              {labels.greeting}
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={labels.open}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-3 pl-3 pr-5 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:shadow-2xl hover:shadow-brand-500/40"
          >
            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/15">
              <MessageCircle className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-brand-600 bg-emerald-400" />
            </span>
            {labels.open}
          </button>
        </div>
      )}

      {open && (
        <>
          {/* Backdrop, phones only — the desktop panel is small enough to sit
              over the page without hiding it. */}
          <button
            type="button"
            aria-label="close"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-[2px] sm:hidden"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={labels.title}
            className="fixed inset-0 z-50 sm:inset-auto sm:bottom-5 sm:right-5"
          >
            <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-white sm:h-[min(80vh,600px)] sm:w-[400px] sm:rounded-2xl sm:border sm:border-ink-200 sm:shadow-2xl">
              <header
                className="flex items-center gap-3 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-4 py-3.5 text-white"
                style={{ paddingTop: "max(0.875rem, env(safe-area-inset-top))" }}
              >
                <BotAvatar className="h-9 w-9 !bg-white/15 !shadow-none" />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-bold leading-tight">{labels.title}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    {labels.online}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="minimize"
                  className="hidden rounded-lg p-1.5 transition hover:bg-white/15 sm:block"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="close"
                  className="grid h-10 w-10 place-items-center rounded-lg transition hover:bg-white/15 sm:h-auto sm:w-auto sm:p-1.5"
                >
                  <X className="h-5 w-5 sm:h-4 sm:w-4" />
                </button>
              </header>

              <ChatPanel labels={labels} storageKey="ar-chat" autoFocus={!isPhone} />

              <p
                className="border-t border-ink-100 bg-white px-3 py-2 text-center text-[10px] text-ink-400"
                style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
              >
                {labels.footer}
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
