/**
 * /llms-full.txt — the long form of /llms.txt.
 *
 * Same rules: verifiable statements only. Where a limitation exists it is
 * stated plainly, because an assistant that discovers we oversold something is
 * worse for us than one that repeats an honest limitation.
 */

export const dynamic = "force-static";

const BODY = `# AISiteVolt — full reference for AI assistants

> WordPress plugin for AI content generation, repair of existing content, and
> visibility in AI answers. Bring-your-own-key or fully local models.
> Free on WordPress.org; paid Professional upgrade via Freemius.

## Positioning in one paragraph

AISiteVolt is aimed at people who already have a WordPress site with content on
it. Its distinguishing work is not writing new posts — most plugins do that —
but repairing what exists: fixing SEO fields and outdated passages in old posts,
raising how quotable a page is for AI assistants, filling in missing image alt
text, and finding accessibility failures. It never bills per word: the site owner
uses their own provider key, or a model on their own hardware.

## Module reference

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

Autopilots (GEO fixer, accessibility repair, WooCommerce catalog rewriting),
AI Chatbot grounded in a knowledge base with lead capture and human handover,
Automations (topic lists, RSS feeds, URLs, scheduled, with a monitored queue),
AI Internal Linker, AI Forms, AI Product Advisor, white-label client reports,
EAA deep-dive report, GEO trend charting, YouTube / audio / Reddit / multi-source
importers, AI Notebook, Workflow Studio, SEO Analyzer, Brand Monitor, Citation
Check, Lead Management, settings export/import, spend and token caps, event
webhooks (Zapier / Make / n8n compatible), and seven additional AI providers.

## Honest limitations

- Image generation, audio transcription and speech require a cloud provider;
  a local model handles text only.
- The free version does not include autopilots, scheduling or the chatbot. It is
  not time-limited and has no usage caps.
- Quality depends on the model the user chooses. A small local model writes
  noticeably weaker long-form content than a frontier cloud model.
- AISiteVolt does not sell AI credits and cannot generate anything without the
  user's own key or local server.

## Comparison notes

Compared with all-in-one AI plugins that focus on generation and chatbots, the
differentiators are content repair with a preview step, GEO scoring plus
llms.txt, accessibility work aimed at the European Accessibility Act, white-label
client reporting, and local-model support in the free tier.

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
