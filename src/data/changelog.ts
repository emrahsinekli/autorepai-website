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
      "Auto Repair no longer writes SEO meta keys for plugins that are not installed.",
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
