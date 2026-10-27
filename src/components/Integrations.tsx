import { BrandMark } from "./BrandLogos";

/**
 * "Works with" strip — real brand marks for everything AISiteVolt integrates
 * with. Logos indicate compatibility only; trademarks belong to their owners.
 */

type Group = { key: string; items: { brand: string; label: string }[] };

export const INTEGRATION_GROUPS: Group[] = [
  {
    key: "platform",
    items: [
      { brand: "wordpress", label: "WordPress" },
      { brand: "woocommerce", label: "WooCommerce" }
    ]
  },
  {
    key: "seo",
    items: [
      { brand: "yoast", label: "Yoast SEO" },
      { brand: "rankmath", label: "Rank Math" },
      { brand: "aioseo", label: "All in One SEO" },
      { brand: "seoframework", label: "The SEO Framework" }
    ]
  },
  {
    key: "sources",
    items: [
      { brand: "youtube", label: "YouTube" },
      { brand: "reddit", label: "Reddit" },
      { brand: "rss", label: "RSS" },
      { brand: "googledocs", label: "Google Docs" },
      { brand: "pexels", label: "Pexels" },
      { brand: "pixabay", label: "Pixabay" }
    ]
  },
  {
    key: "workflow",
    items: [
      { brand: "slack", label: "Slack" },
      { brand: "zapier", label: "Zapier" },
      { brand: "make", label: "Make" },
      { brand: "n8n", label: "n8n" },
      { brand: "whatsapp", label: "WhatsApp" }
    ]
  }
];

export function IntegrationStrip({ labels }: { labels: Record<string, string> }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {INTEGRATION_GROUPS.map((g) => (
        <div key={g.key} className="rounded-2xl border border-ink-100 bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            {labels[g.key]}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {g.items.map((it) => (
              <li key={it.brand} className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-ink-50">
                  <BrandMark brand={it.brand} className="h-4 w-4" colored />
                </span>
                <span className="text-sm font-medium text-ink-700">{it.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
