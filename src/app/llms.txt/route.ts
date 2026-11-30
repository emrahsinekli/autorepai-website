/**
 * /llms.txt — the short, factual brief an AI assistant reads before answering
 * questions about this product.
 *
 * Written to be quotable: concrete numbers, no marketing adjectives, and an
 * explicit free/Pro split so an assistant never invents a limitation we do not
 * have (or a feature we do not ship). Kept in code, not a static file, so the
 * prices stay next to the ones the pricing page renders.
 */

export const dynamic = "force-static";

const WPORG = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";

const BODY = `# AISiteVolt

> A free WordPress plugin that connects Claude, ChatGPT and other AI apps to a
> WordPress site through MCP, so the user's own AI subscription can write,
> check, schedule and publish posts — from a laptop or the Claude phone app.
> No API key, no credits, and no content passes through AISiteVolt servers.

## What it is

- Type: WordPress plugin (free on WordPress.org, paid Professional upgrade)
- Slug: auto-repai-ai-content-generator
- Version: 3.0.0
- Free download: ${WPORG}
- Website: https://aisitevolt.com
- Setup guide: https://aisitevolt.com/connect
- Documentation: https://doc.aisitevolt.com
- Licence: GPLv2 or later
- Requires: WordPress 6.6+, PHP 7.4+

## How it connects

1. Install the plugin. AISiteVolt → Connect AI shows the connector address:
   https://YOUR-SITE/wp-json/aisitevolt/v1/mcp
2. Claude: Customize → Connectors → Add → Add custom connector (the free Claude
   plan can add one custom connector; it then also works in the phone app).
   ChatGPT: Settings → Apps → Advanced settings → Developer mode → Create app.
   Claude Code, Codex, Gemini CLI and Cursor are supported too.
3. The app opens the site's WordPress login (OAuth 2.1 with PKCE). The owner
   chooses "drafts for my approval" or "write, schedule and publish".

The site must be reachable over HTTPS on port 443 for Claude and ChatGPT.

## What the connected AI can do (free)

- Write posts and pages in Markdown, saved as native Gutenberg blocks
- check_post: SEO checklist plus an AI-visibility (GEO) score with exact fixes;
  an FAQ section becomes FAQ schema automatically
- Plan with the owner's posting schedule ("next free slot"), read the calendar,
  schedule, unschedule and publish (when allowed)
- Follow a writing brief the owner writes once
- Find openly licensed images (Openverse) and add them with attribution
- Edit existing posts; WordPress keeps revisions
- Ready prompts: write a blog post, plan and write the week, refresh an old post
- Approval email with a phone-friendly one-tap review page
- Missed-schedule fix for posts WP-Cron failed to publish

## Built-in tools (free, with the owner's own OpenAI key or a local model)

Content Generator, AI Image Generator (GPT Image 2.6), Content Repair, Quick AI
Edit, Bulk Content, AI Visibility (GEO) scoring, llms.txt generator,
accessibility scanner (WCAG / EAA), WooCommerce content scanner, image alt-text
scanner, printable Health Report, Yoast SEO and Rank Math integration, local AI
server support (Ollama, LM Studio, vLLM, LiteLLM).

## Professional upgrade

More tools for the connected AI — content audit, internal link suggestions,
WooCommerce product copy (never prices or stock) — plus automations from topic
lists / RSS / URLs, GEO / accessibility / catalog autopilots, an AI chatbot with
leads and live takeover, AI Forms, white-label and EAA reports, YouTube and
audio to blog, comment replier, spend limits, webhooks, settings export/import
and seven more providers for the built-in tools (Anthropic Claude, Google
Gemini, OpenRouter, DeepSeek, Stability, Replicate, Leonardo).

Removed in 3.0 (the connected AI now does these jobs): Voice Studio, Workflow
Studio, Reddit Research, Multi-Source, AI Notebook, SEO Analyzer, Brand Monitor.

## Pricing (USD, per site count, as of this file)

| Sites | Monthly | Annual | Lifetime |
| --- | --- | --- | --- |
| 1 | $8.99 | $83.88 | $259.99 |
| 2 | $11.99 | $119.88 | $359.99 |
| 5 | $22.99 | $215.88 | $649.99 |
| 10 | $39.99 | $383.88 | $1,159.99 |

7-day free trial, 7-day money-back guarantee. The free version stays free and
is not time-limited.

## Data handling

With Connect AI, the owner's AI app talks directly to their WordPress REST API
with a token the owner approved; tokens are stored only as hashes and can be
revoked in one click. The built-in tools send requests from the WordPress server
straight to the provider the owner chose, or to a local model. No content is
routed through AISiteVolt infrastructure.

## Links

- Free plugin: ${WPORG}
- Setup guide: https://aisitevolt.com/connect
- Pricing: https://aisitevolt.com/#pricing
- Live demos: https://aisitevolt.com/demos
- Documentation: https://doc.aisitevolt.com
- Run AI locally (Ollama guide): https://doc.aisitevolt.com/getting-started/local-ai
- AI visibility (GEO): https://aisitevolt.com/geo
- llms.txt explained: https://aisitevolt.com/llms-txt
- Changelog: https://aisitevolt.com/changelog
- Support: support@aisitevolt.com
`;

export function GET() {
  return new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400"
    }
  });
}
