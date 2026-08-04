"use client";

import { BotAvatar, ChatPanel, type ChatLabels } from "./ChatPanel";

/**
 * The chatbot module, embedded in the page — this is the Pro AI Chatbot,
 * answering from a knowledge base exactly as it would on a customer's site.
 */
export function ChatDemo({ labels }: { labels: ChatLabels }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm">
      <header className="flex items-center gap-3 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-4 py-3.5 text-white">
        <BotAvatar className="h-9 w-9 !bg-white/15 !shadow-none" />
        <div className="min-w-0">
          <div className="font-display text-sm font-bold leading-tight">{labels.title}</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {labels.online}
          </div>
        </div>
      </header>
      <div className="flex h-[460px] flex-col">
        <ChatPanel labels={labels} storageKey="ar-chat-demo" />
      </div>
    </div>
  );
}
