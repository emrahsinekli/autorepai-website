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
AISiteVolt is a free WordPress plugin. Its main feature, Connect AI, links Claude, ChatGPT, Claude Code, Codex, Gemini CLI or Cursor to a WordPress site through MCP. The user's own AI plan writes, checks, schedules and publishes posts — from a laptop or the Claude phone app. No API key and no credits are needed for this.
Latest version: 3.0.0 on WordPress.org. Requires WordPress 6.6+.

HOW TO CONNECT
Install the plugin, open AISiteVolt → Connect AI and copy the connector address (https://YOUR-SITE/wp-json/aisitevolt/v1/mcp). In Claude: Customize → Connectors → Add → Add custom connector; the free Claude plan can add one custom connector and it then works in the phone app too. In ChatGPT: Settings → Apps → Advanced settings → Developer mode → Create app, with OAuth. The app opens the WordPress login; the owner chooses "drafts for my approval" or "write, schedule and publish". The site must be online over HTTPS. Full guide: https://aisitevolt.com/connect

FREE PLUGIN (no usage caps, no account needed, GPLv2)
Connect AI tools: write posts as native Gutenberg blocks, quality check (SEO checklist + AI-visibility/GEO score), posting schedule and calendar with "next free slot", writing brief, openly licensed images from Openverse, editing existing posts, approval email with a one-tap phone review page, missed-schedule fix.
Built-in tools with the owner's own OpenAI key or a local model: Content Generator, AI Image Generator, Content Repair, Quick AI Edit, Bulk Content, AI Visibility (GEO) scoring + llms.txt generator, Accessibility scanner (WCAG/EAA), Health Report, WooCommerce content scanner, image alt-text scanner, Yoast SEO and Rank Math integration.
Nothing passes through AISiteVolt servers.

PRO (AISiteVolt Professional, delivered via Freemius, 7-day free trial)
More tools for the connected AI: content audit, internal link suggestions, WooCommerce product copy. Plus Automations (scheduled content from topic lists/RSS/URLs), autopilots (GEO fixer, accessibility repair, WooCommerce catalog rewriting), AI Chatbot with leads, tickets and live takeover, AI Forms, AI Product Advisor, white-label and EAA reports, GEO trend, YouTube and audio to blog, comment replier, settings export/import, spend limits, webhooks, and 7 extra AI providers for the built-in tools (Anthropic Claude, Google Gemini, OpenRouter, DeepSeek, Stability AI, Replicate, Leonardo).
Removed in 3.0: Voice Studio, Workflow Studio, Reddit Research, Multi-Source, AI Notebook, SEO Analyzer, Brand Monitor.

PRICING (USD, single site unless stated; 7-day money-back guarantee)
1 site: $8.99/month, $83.88/year (list $107.88, save 22%), $259.99 lifetime.
2 sites: $11.99/mo, $119.88/yr, $359.99 lifetime.
5 sites: $22.99/mo, $215.88/yr, $649.99 lifetime.
10 sites: $39.99/mo, $383.88/yr, $1,159.99 lifetime.

LINKS
Documentation: https://doc.aisitevolt.com
Free download: https://wordpress.org/plugins/auto-repai-ai-content-generator/
Setup guide: https://aisitevolt.com/connect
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
