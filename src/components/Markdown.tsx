"use client";

import React from "react";

/**
 * Renders the markdown the models return as actual formatted text.
 *
 * Deliberately small and built from React elements — no dangerouslySetInnerHTML,
 * so model output can never inject markup into the page. Covers what the demo
 * prompts actually produce: headings, bold, inline code, bullet and numbered
 * lists, blockquotes and rules.
 */

function Inline({ text }: { text: string }) {
  // **bold**, *italic*, `code` — split on the markers, keep the delimiters.
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|(?<!\*)\*[^*\n]+\*(?!\*))/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink-900">
              {p.slice(2, -2)}
            </strong>
          );
        }
        if (p.startsWith("`") && p.endsWith("`")) {
          return (
            <code key={i} className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-[0.9em] text-ink-800">
              {p.slice(1, -1)}
            </code>
          );
        }
        if (p.length > 2 && p.startsWith("*") && p.endsWith("*")) {
          return (
            <em key={i} className="italic">
              {p.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
}

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "quote"; text: string }
  | { kind: "hr" }
  | { kind: "p"; text: string };

function parse(md: string): Block[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let para: string[] = [];

  const flush = () => {
    if (para.length) {
      blocks.push({ kind: "p", text: para.join(" ") });
      para = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flush();
      continue;
    }
    if (/^(-{3,}|_{3,}|\*{3,})$/.test(trimmed)) {
      flush();
      blocks.push({ kind: "hr" });
      continue;
    }
    const h = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      flush();
      blocks.push({ kind: "h", level: h[1].length, text: h[2].replace(/\s*#+\s*$/, "") });
      continue;
    }
    if (/^>\s?/.test(trimmed)) {
      flush();
      blocks.push({ kind: "quote", text: trimmed.replace(/^>\s?/, "") });
      continue;
    }
    // Bullet list: collect consecutive items (indented continuations included).
    if (/^[-*•]\s+/.test(trimmed)) {
      flush();
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      i--;
      blocks.push({ kind: "ul", items });
      continue;
    }
    if (/^\d+[.)]\s+/.test(trimmed)) {
      flush();
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i++;
      }
      i--;
      blocks.push({ kind: "ol", items });
      continue;
    }
    para.push(trimmed);
  }
  flush();
  return blocks;
}

const HEADING_CLASS: Record<number, string> = {
  1: "mt-6 first:mt-0 font-display text-xl font-bold text-ink-900",
  2: "mt-6 first:mt-0 font-display text-lg font-bold text-ink-900",
  3: "mt-5 first:mt-0 font-display text-base font-bold text-ink-900",
  4: "mt-4 first:mt-0 text-sm font-bold uppercase tracking-wide text-ink-500",
  5: "mt-4 first:mt-0 text-sm font-bold uppercase tracking-wide text-ink-500",
  6: "mt-4 first:mt-0 text-sm font-bold uppercase tracking-wide text-ink-500"
};

export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const blocks = parse(text);
  return (
    <div className={`text-[14px] leading-relaxed text-ink-700 ${className}`}>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h": {
            const Tag = (`h${Math.min(b.level + 1, 6)}`) as "h2";
            return (
              <Tag key={i} className={HEADING_CLASS[b.level]}>
                <Inline text={b.text} />
              </Tag>
            );
          }
          case "ul":
            return (
              <ul key={i} className="mt-2 space-y-1.5 pl-1">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-500" />
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-2 space-y-1.5 pl-1">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">
                      {j + 1}
                    </span>
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="mt-3 border-l-3 border-brand-300 bg-brand-50/50 py-2 pl-4 italic">
                <Inline text={b.text} />
              </blockquote>
            );
          case "hr":
            return <hr key={i} className="my-5 border-ink-100" />;
          default:
            return (
              <p key={i} className="mt-2.5 first:mt-0">
                <Inline text={b.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
