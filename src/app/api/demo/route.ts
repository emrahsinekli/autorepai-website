import { NextResponse } from "next/server";
import { clean, clientIp, complete, rateLimit } from "@/lib/ai";
import { SAMPLES } from "@/lib/demo-samples";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public demo endpoint. The visitor picks a tool and fills declared fields;
 * the prompt itself always comes from this file, never from the request.
 * Mirrors what the AI Forms module does inside WordPress.
 */

type Tool = {
  system: string;
  build: (f: Record<string, string>) => string;
  fields: string[];
};

const TOOLS: Record<string, Tool> = {
  "blog-brief": {
    fields: ["topic", "audience", "goal", "tone", "keywords"],
    system:
      "You are a senior content strategist. Produce a tight, practical brief in Markdown. Never invent statistics or sources.",
    build: (f) =>
      `Create a blog brief.\nTopic: ${f.topic}\nAudience: ${f.audience}\nGoal: ${f.goal}\nTone: ${f.tone}\nKeywords: ${f.keywords || "—"}\n\n` +
      "Return: 1) Working title options (3), 2) Search intent in one sentence, 3) H2/H3 outline, 4) Key points to cover, 5) Three FAQs with short answers. Keep it under 350 words.",
  },
  "product-copy": {
    fields: ["product", "benefits", "audience", "tone"],
    system:
      "You write e-commerce copy that converts without hype. Use only the facts given; never invent specifications, materials or compatibility.",
    build: (f) =>
      `Write product page copy.\nProduct: ${f.product}\nKey benefits/facts: ${f.benefits}\nAudience: ${f.audience}\nTone: ${f.tone}\n\n` +
      "Return: 1) A short description (2 sentences), 2) A long description (120-160 words), 3) A meta description under 150 characters, 4) 5 tags.",
  },
  "support-reply": {
    fields: ["message", "context", "next", "tone"],
    system:
      "You are a calm, competent customer support specialist. Be specific, take responsibility, and never promise what the context does not support.",
    build: (f) =>
      `Draft a support reply.\nCustomer message: ${f.message}\nContext we know: ${f.context}\nNext step we can offer: ${f.next}\nTone: ${f.tone}\n\n` +
      "Return the reply only, ready to send, under 160 words.",
  },
  "seo-snippet": {
    fields: ["page", "keyword", "audience"],
    system: "You are an SEO specialist writing snippets that earn clicks without clickbait.",
    build: (f) =>
      `Page: ${f.page}\nFocus keyword: ${f.keyword}\nAudience: ${f.audience}\n\n` +
      "Return: 3 title tags (max 60 chars each), 3 meta descriptions (max 155 chars each), a URL slug, and a 40-word page excerpt.",
  }
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const tool = TOOLS[clean(body.tool, 40)];
  if (!tool) return NextResponse.json({ error: "unknown_tool" }, { status: 400 });

  const fields: Record<string, string> = {};
  for (const name of tool.fields) {
    fields[name] = clean((body.fields as Record<string, unknown>)?.[name], 500);
  }
  const required = tool.fields.slice(0, 2);
  if (required.some((r) => !fields[r])) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const gate = rateLimit(clientIp(req));
  if (!gate.ok) {
    return NextResponse.json({ error: "rate_limited", scope: gate.reason }, { status: 429 });
  }

  const result = await complete(tool.system, tool.build(fields));
  if (!result.ok) {
    // No provider configured yet: show a clearly-labelled example so the page
    // still demonstrates the output shape instead of erroring.
    const sample = SAMPLES[clean(body.tool, 40)];
    if (result.error === "not_configured" && sample) {
      return NextResponse.json({ text: sample, example: true });
    }
    return NextResponse.json({ error: result.error }, { status: result.error === "not_configured" ? 503 : 502 });
  }
  return NextResponse.json({ text: result.text });
}
