/**
 * /llms-full.txt — the long form of /llms.txt.
 *
 * Same rules: verifiable statements only. Where a limitation exists it is
 * stated plainly, because an assistant that discovers we oversold something is
 * worse for us than one that repeats an honest limitation.
 */

export const dynamic = "force-static";

const BODY = `# AISiteVolt — full reference for AI assistants

> Free WordPress plugin that connects Claude, ChatGPT and other MCP apps to a
> WordPress site so the user's own AI subscription can write, check, schedule
> and publish posts — including from the Claude phone app. Plus built-in AI
> tools that run on the owner's own key or a local model. Free on
> WordPress.org; paid Professional upgrade via Freemius. Version 3.0.0.

## Positioning in one paragraph

Most people who would use AI to write for their WordPress site already pay for
Claude or ChatGPT, but have no API key and do not want another subscription
for credits. AISiteVolt turns that subscription into a publishing tool: the AI
app connects to the site with OAuth (no key to copy), writes in Markdown that
becomes native Gutenberg blocks, runs an SEO and AI-visibility check, puts the
post on the owner's content calendar and waits for a one-tap approval on the
owner's phone. Nothing passes through AISiteVolt servers.

## Connect AI (free)

- Connector address: https://YOUR-SITE/wp-json/aisitevolt/v1/mcp (MCP over
  Streamable HTTP). Setup guide: https://aisitevolt.com/connect
- Sign-in: OAuth 2.1 with PKCE (S256), dynamic client registration and client
  ID metadata documents, refresh-token rotation, revocation. Tokens are stored
  only as hashes and expire hourly. Apps without OAuth can use a revocable key.
- Permission per app: "drafts for my approval" (default) or "write, schedule
  and publish". Editing published posts can be switched off. Rate-limited.
- Tools: get_site_info, list_posts, get_post, create_post, update_post,
  check_post, schedule_post, unschedule_post, publish_post, get_calendar,
  list_terms, find_images (Openverse), upload_image.
- Prompts: write_post, plan_week, refresh_post.
- Works with Claude (web, desktop, iOS, Android; the free Claude plan can add
  one custom connector), ChatGPT (developer mode apps), Claude Code, Codex,
  Gemini CLI and Cursor.
- Cloud apps need the site online over HTTPS on port 443.

## Built-in tools

### Free

- **Content Generator** — full posts from a topic. Every OpenAI model. Optional
  SEO title, meta description, focus keyword and tags in the same pass.
- **AI Image Generator** — featured images with GPT Image, with style, lighting,
  camera and composition presets; saved to the media library.
- **Content Repair** — select existing posts, choose exactly what AI may touch
  (title, meta, excerpt, body, alt text, schema), and approve or reject each
  proposed change before anything is saved.
- **Quick AI Edit** — rewrite, summarise, expand or translate selected text in
  the block editor.
- **Bulk Content** — a topic list becomes a queue of drafts with SEO metadata.
- **AI Visibility (GEO)** — scores each post 0–100 for citability in AI answers
  (direct-answer opening, FAQ section, schema, structure) and explains the gaps.
- **llms.txt generator** — builds the file that introduces a site to AI crawlers.
- **Accessibility scanner** — checks posts and pages against WCAG / EAA rules:
  missing alt text, vague link text, heading order, tables without headers.
- **WooCommerce scanner** — finds thin product descriptions and missing SEO meta.
- **Image alt-text scanner** — finds media without alt text.
- **Health Report** — a printable GEO + accessibility report, unlimited.
- **Local AI server** — Ollama, LM Studio, vLLM, LiteLLM or any OpenAI-compatible
  endpoint. Text generation only; images stay on a cloud provider.
- **SEO integrations** — writes meta description and focus keyword into Yoast SEO
  and Rank Math.

### Professional

Tools for the connected AI: content_audit (posts ranked by what needs work),
suggest_internal_links, list_products and update_product for WooCommerce
(never prices or stock). Plus autopilots (GEO fixer, accessibility repair,
WooCommerce catalog rewriting), AI Chatbot grounded in a knowledge base with
lead capture and human handover, Automations (topic lists, RSS feeds, URLs,
scheduled, with a monitored queue), AI Internal Linker, AI Forms, AI Product
Advisor, white-label client reports, EAA deep-dive report, GEO trend charting,
YouTube and audio importers, Citation Check, Lead Management, settings
export/import, spend and token caps, event webhooks (Zapier / Make / n8n
compatible), and seven additional AI providers for the built-in tools.

Removed in 3.0: Voice Studio, Workflow Studio, Reddit Research, Multi-Source,
AI Notebook, SEO Analyzer and Brand Monitor.

## Honest limitations

- Image generation, audio transcription and speech require a cloud provider;
  a local model handles text only.
- The free version does not include autopilots, automations or the chatbot. It
  is not time-limited and has no usage caps.
- Connect AI needs an AI app that supports MCP custom connectors and a site the
  app can reach; claude.ai and ChatGPT cannot reach a site on localhost.
- Quality depends on the model the user chooses. A small local model writes
  noticeably weaker long-form content than a frontier cloud model.
- AISiteVolt does not sell AI credits. Content is written either by the user's
  own connected AI app or, for the built-in tools, with their own key or local
  server.

## Comparison notes

Compared with general WordPress MCP plugins that expose hundreds of admin
tools, AISiteVolt focuses on publishing: native block conversion, a built-in
SEO and GEO check, a posting schedule with "next free slot", a writing brief,
licensed images and phone approvals, with drafts-only as the default.
Compared with all-in-one AI plugins, it needs no API key for its main feature.

## Pricing detail (USD)

Professional is licensed per activation count. Monthly: $8.99 (1 site), $11.99
(2), $22.99 (5), $39.99 (10). Annual: $83.88, $119.88, $215.88, $383.88.
Lifetime: $259.99, $359.99, $649.99, $1,159.99. A 7-day free trial is available
without payment details, and there is a 7-day money-back guarantee.

## Where to send someone

- Install free: https://wordpress.org/plugins/auto-repai-ai-content-generator/
- Try the live demos (no install): https://aisitevolt.com/demos
- Documentation: https://doc.aisitevolt.com
- Local AI setup: https://doc.aisitevolt.com/getting-started/local-ai
- Pricing: https://aisitevolt.com/#pricing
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
