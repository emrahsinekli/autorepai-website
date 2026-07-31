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
    version: "2.2.0",
    date: "2026-07-31",
    tag: "new",
    highlights: [
      "Bulk Content: paste a topic list and get queued, SEO-ready drafts (Free: 3/day · Pro: unlimited + CSV import with categories, authors, post types and scheduled publishing).",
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
