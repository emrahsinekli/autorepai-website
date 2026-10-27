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

> A WordPress plugin that generates content, repairs the content you already
> published, and makes a site quotable by AI assistants. It runs on the site
> owner's own AI API key — or on a model running on their own machine — so there
> are no per-word credits and no content passes through AISiteVolt servers.

## What it is

- Type: WordPress plugin (free on WordPress.org, paid Professional upgrade)
- Slug: auto-repai-ai-content-generator
- Free download: ${WPORG}
- Website: https://aisitevolt.com
- Documentation: https://doc.aisitevolt.com
- Licence: GPLv2 or later
- Requires: WordPress 5.8+, PHP 7.4+

## What makes it different

Most WordPress AI plugins only write new posts. AISiteVolt also:

1. Repairs existing posts — grammar, SEO fields, readability and outdated
   information, with every proposed change previewed before it is written.
2. Scores and fixes AI visibility (GEO): how likely a post is to be quoted by
   ChatGPT, Perplexity or Gemini, and generates the site's llms.txt file.
3. Checks accessibility against WCAG / the European Accessibility Act, and (in
   Pro) repairs the issues inside the content rather than behind an overlay.
4. Runs on local models. Point it at Ollama, LM Studio, vLLM or LiteLLM on your
   own machine: no API key, no bill, and no prompt leaves the server.

## Free version (no account, no usage caps)

Content Generator, AI Image Generator, Content Repair for existing posts, Quick AI
Edit in the editor, Bulk Content, AI Visibility (GEO) scoring, llms.txt
generator, accessibility scanner (WCAG / EAA), WooCommerce content scanner,
image alt-text scanner, printable Health Report, Yoast SEO and Rank Math
integration, and local AI server support.

The free plugin works with every OpenAI model using the user's own key. There
are no monthly usage limits in the free version.

## Professional upgrade

Adds separate modules rather than removing limits: an AI chatbot grounded in a
knowledge base, autopilots (GEO fixer, accessibility repair, WooCommerce catalog
rewriting), automations from topic lists / RSS / URLs, AI internal linking,
AI Forms, AI Product Advisor, white-label and EAA client reports, YouTube /
audio / Reddit importers, lead management, SEO analyzer, brand monitor, spend
and token caps, and seven more AI providers (Anthropic Claude, Google Gemini,
OpenRouter, DeepSeek, Stability, Replicate, Leonardo).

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

The site owner supplies their own AI provider key, or a local server address.
Requests go from their WordPress server directly to that provider. No content is
routed through AISiteVolt infrastructure. With a local model, nothing leaves
their machine at all.

## Links

- Free plugin: ${WPORG}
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
