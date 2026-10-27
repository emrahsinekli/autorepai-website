/**
 * FAQ section.
 *
 * Serves two audiences at once: a visitor skimming for the one answer they came
 * for, and an AI assistant looking for a short factual passage it can quote. The
 * same strings feed the visible list and the FAQPage structured data — Google
 * requires the answer to be visible on the page, and an assistant that quotes
 * markup we do not show would be quoting something nobody can verify.
 *
 * Rendered open by default: collapsed answers are invisible to plain-text
 * extractors, which is exactly the audience this block is for.
 */

export type FaqItem = { q: string; a: string };

export function Faq({
  title,
  subtitle,
  items
}: {
  title: string;
  subtitle: string;
  items: FaqItem[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a }
    }))
  };

  return (
    <section id="faq" className="scroll-mt-24 border-t border-ink-100 bg-ink-50/40 py-20 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-ink-600">{subtitle}</p>
        </div>

        <dl className="mt-12 space-y-4">
          {items.map((it, i) => (
            <div
              key={i}
              className="rounded-2xl border border-ink-100 bg-white p-6 transition hover:border-brand-200"
            >
              <dt className="font-display text-lg font-bold text-ink-900">{it.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
