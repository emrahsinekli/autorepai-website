import { NextResponse } from "next/server";
import { clean, clientIp, complete, rateLimit } from "@/lib/ai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Site chat — the same "grounded in a knowledge base" behaviour the Pro
 * chatbot gives you inside WordPress. The knowledge below is the only source
 * of truth the model may use about the product; anything else it must decline.
 */

const KNOWLEDGE = `
PRODUCT
AISiteVolt – AI Content Generator is a WordPress plugin. It does not only generate content, it repairs existing content: old posts (grammar, SEO, readability, freshness), AI-search visibility (GEO), thin WooCommerce product pages, and accessibility problems.
Latest version: 2.10.0, published on WordPress.org.

FREE PLUGIN (no usage caps, no account needed, GPLv2)
Content Generator (all OpenAI models), AI Image Generator (GPT Image), Content Repair + freshness scanner, Quick AI Edit inside the editor, Bulk Content (unlimited topic batches), AI Visibility (GEO) scoring + llms.txt generator, Accessibility scanner (WCAG/EAA), Health Report (printable GEO + accessibility PDF), WooCommerce content scanner, image alt-text scanner, Yoast SEO and Rank Math integration.
The user brings their own OpenAI API key and pays OpenAI directly. Nothing passes through AISiteVolt servers.

PRO (AISiteVolt Professional, delivered via Freemius, 7-day free trial without a credit card)
AI Chatbot grounded in your Knowledge Base (leads, support tickets, live human takeover, WhatsApp handoff), autopilots (GEO fixer, accessibility repair, WooCommerce catalog rewriting), Automations (scheduled content from topic lists/RSS/URLs, content refresh, automatic internal linking, comment replies), AI Forms, AI Product Advisor, white-label and EAA reports, daily GEO trend, WooCommerce AI Writer, YouTube/Audio/Reddit/Multi-Source importers, AI Notebook, Workflow Studio, Lead Management, SEO Analyzer, Brand Monitor, Citation Check, settings export/import, spend and token limits, webhooks, and 7 extra AI providers (Anthropic Claude, Google Gemini, OpenRouter, DeepSeek, Stability AI, Replicate, Leonardo).

PRICING (USD, single site unless stated; 7-day money-back guarantee)
1 site: $8.99/month, $83.88/year (list $107.88, save 22%), $259.99 lifetime.
2 sites: $11.99/mo, $119.88/yr, $359.99 lifetime.
5 sites: $22.99/mo, $215.88/yr, $649.99 lifetime.
10 sites: $39.99/mo, $383.88/yr, $1,159.99 lifetime.

LINKS
Documentation: https://doc.aisitevolt.com
Free download: https://wordpress.org/plugins/auto-repai-ai-content-generator/
Live demos: https://aisitevolt.com/demos
Support: support@aisitevolt.com
`;

const SYSTEM = `You are the assistant on aisitevolt.com, the site for the AISiteVolt WordPress plugin.

Rules:
- Answer ONLY from the knowledge base below. If something is not in it (custom development, unlisted integrations, discounts, refunds for a specific order, someone's account), say you don't have that information and point to support@aisitevolt.com.
- Never invent features, prices, dates or statistics.
- Be short: 2-4 sentences, no bullet lists unless the user asks for a comparison.
- Answer in the language the visitor writes in.
- You are a helpful guide, not a hard seller. Mention the 7-day free trial only when the visitor asks about Pro, pricing or buying.

KNOWLEDGE BASE:
${KNOWLEDGE}`;

export async function POST(req: Request) {
  let body: { messages?: { role: string; content: string }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const msgs = Array.isArray(body.messages) ? body.messages.slice(-6) : [];
  if (!msgs.length) return NextResponse.json({ error: "empty" }, { status: 400 });

  const gate = rateLimit(clientIp(req));
  if (!gate.ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const transcript = msgs
    .map((m) => `${m.role === "assistant" ? "Assistant" : "Visitor"}: ${clean(m.content, 800)}`)
    .join("\n");

  const result = await complete(SYSTEM, transcript + "\nAssistant:", 400);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.error === "not_configured" ? 503 : 502 });
  }
  return NextResponse.json({ text: result.text });
}
