// Phase-synced release notes shown on /changelog.
// Keep entries short and outcome-focused; newest first.
// Technical release notes are intentionally in English (like docs FAQ).

export type ChangelogEntry = {
  version: string;
  date: string; // ISO
  tag?: "new" | "improved" | "fixed";
  highlights: string[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: "3.0.0",
    date: "2026-12-01",
    tag: "new",
    highlights: [
      "Connect AI with sign-in: paste one address into Claude (web, desktop and phone) or ChatGPT, log in to WordPress and press Allow. No API key. Each app gets its own permission level — drafts for approval, or publish.",
      "Posts from your AI are saved as native Gutenberg blocks, with SEO title, meta description and focus keyword for Yoast SEO and Rank Math.",
      "check_post: an SEO checklist plus an AI-visibility (GEO) score with the exact fix for each failed check. FAQ sections become FAQ schema.",
      "Posting schedule, content calendar and \"next free slot\"; a writing brief every connected AI follows; openly licensed images via Openverse.",
      "Approve from your phone: one email per post waiting for approval with a one-tap review page. Missed-schedule fix included.",
      "Built-in tools moved to current models (GPT-6.2 Sol, GPT Image 2.6 — OpenAI shut down GPT Image 1 on 23 October 2026).",
      "Removed seven modules your connected AI now does better: Voice Studio, Workflow Studio, Reddit Research, Multi-Source, AI Notebook, SEO Analyzer and Brand Monitor."
    ]
  },
  {
    version: "2.10.0",
    date: "2026-08-04",
    tag: "new",
    highlights: [
      "Free: Health Report — a printable website health report (GEO + accessibility findings), unlimited, saved as PDF straight from the browser.",
      "Pro: White-label reports — your agency's name, logo and colors on client reports — plus an EAA deep-dive template mapped to WCAG 2.1 criteria with a remediation plan.",
      "Pro: GEO Trend — a daily snapshot of your site-wide AI-visibility score with a chart and 28-day delta.",
      "Pro: WooCommerce Catalog Autopilot rewrites thin product copy on a schedule, and the AI Product Advisor widget recommends products to visitors from your real catalog.",
      "Pro: Settings export/import between sites (API keys never leave a site), and Knowledge Base semantic grounding — mark posts as AI reference and bulk-index them.",
      "Cost estimates now appear before every batch action, and internal links get an applied-links archive."
    ]
  },
  {
    version: "2.9.0",
    date: "2026-08-03",
    tag: "new",
    highlights: [
      "Pro: AI Forms accept image and file uploads — vision-capable models actually look at the photo your visitor uploads.",
      "Pro: Automations can use royalty-free stock photos (Pexels/Pixabay, your own free keys) as featured images."
    ]
  },
  {
    version: "2.8.0",
    date: "2026-08-02",
    tag: "new",
    highlights: [
      "Accessibility Repair — free WCAG/EAA content scanner with per-post scores; Pro fixes findings with AI, one click or on autopilot.",
      "Pro: Live chat takeover — when a visitor asks for a human, reply in real time from your dashboard; the visitor sees your answers in the widget."
    ]
  },
  {
    version: "2.7.0",
    date: "2026-08-02",
    tag: "new",
    highlights: [
      "Pro: Automations — scheduled content from topic lists, RSS or URLs, content refresh rotation, fully automatic internal linking and AI comment replies, all through a monitored queue.",
      "Pro: AI Forms — no-code AI tools for visitors with an AI form designer, templates, quotas and lead capture.",
      "Pro: monthly spend/token limits (site-wide and per role), event webhooks for Zapier/Make/n8n, and a WhatsApp hand-off button in the chatbot."
    ]
  },
  {
    version: "2.6.0",
    date: "2026-08-01",
    tag: "improved",
    highlights: [
      "A complete design refresh across every admin screen, masked API keys, and accessibility improvements (focus states, reduced motion)."
    ]
  },
  {
    version: "2.5.0",
    date: "2026-08-01",
    tag: "new",
    highlights: [
      "Pro: the AI Chatbot is back, rebuilt from the ground up. It answers visitors from your Knowledge Base, remembers the conversation, and runs as a floating bubble or inline via the [autore82_chatbot] shortcode.",
      "Pro: chat turns into pipeline — a visitor who leaves an email becomes a lead in Lead Management, and “Talk to a human” opens a support ticket with the transcript attached and emails your team.",
      "Pro: cost controls you own — messages per minute per visitor, messages per visitor per day, and a site-wide daily token and spend budget. At the limit the widget offers the contact form instead of an AI answer and emails you.",
      "Free: Bulk Content no longer has a daily topic limit — the whole list you paste is generated. Pro still adds CSV import with categories, authors, post types and scheduled publishing.",
      "The free download no longer ships admin screens, scripts or AI provider classes that belong to Professional-only features."
    ]
  },
  {
    version: "2.4.0",
    date: "2026-08-01",
    tag: "new",
    highlights: [
      "Image Alt Text Scanner: find media library images with no alt text (free) — Pro writes descriptive alt text for one image or the whole library.",
      "Pro: “Repair All” queue rewrites every weak WooCommerce product in sequence, with live progress and a total cost readout."
    ]
  },
  {
    version: "2.3.1",
    date: "2026-08-01",
    tag: "improved",
    highlights: [
      "llms.txt is now written through the WordPress Filesystem API; WordPress Plugin Check reports no errors for the plugin."
    ]
  },
  {
    version: "2.3.0",
    date: "2026-07-31",
    tag: "new",
    highlights: [
      "Pro: WooCommerce copy is grounded in real product data (SKU, stock, dimensions, attributes) and can generate product tags — no invented specifications.",
      "Pro: optional weekly AI Visibility email report — site average score, the five weakest posts and recent autopilot activity.",
      "Fixed: audio transcription multipart error, empty-provider generation failures, missing Knowledge Base table on upgrades and a Multi-Source action mismatch."
    ]
  },
  {
    version: "2.2.0",
    date: "2026-07-31",
    tag: "new",
    highlights: [
      "Bulk Content: paste a topic list and get queued, SEO-ready drafts (Pro adds CSV import with categories, authors, post types and scheduled publishing).",
      "AI Visibility column on the Posts list — every post's GEO score at a glance."
    ]
  },
  {
    version: "2.1.0",
    date: "2026-07-31",
    tag: "improved",
    highlights: [
      "Unified SEO integration layer: Yoast SEO & Rank Math in Free; Pro adds SEO titles, All in One SEO and The SEO Framework.",
      "Content Repair no longer writes SEO meta keys for plugins that are not installed.",
      "All admin JavaScript strings are now translatable; refreshed translation template."
    ]
  },
  {
    version: "2.0.0",
    date: "2026-07-30",
    tag: "new",
    highlights: [
      "AI Visibility (GEO): score every post for ChatGPT/Perplexity/Gemini citability — detection free, one-click AI Fix + Autopilot + Citation Check in Pro.",
      "llms.txt generator — introduce your site to AI crawlers in one click.",
      "WooCommerce content scanner (free) and WooCommerce AI Writer (Pro)."
    ]
  },
  {
    version: "1.9.7",
    date: "2026-07-30",
    tag: "fixed",
    highlights: [
      "Generated content no longer includes stray Markdown code fences.",
      "Cost tracking recognizes the current OpenAI model IDs."
    ]
  },
  {
    version: "1.9.6",
    date: "2026-07-19",
    tag: "improved",
    highlights: [
      "Free build offers every OpenAI model — no artificial UI tiers.",
      "Initial WordPress.org release."
    ]
  }
];
