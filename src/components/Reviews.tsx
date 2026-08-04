import { Star, Quote } from "lucide-react";

/**
 * Customer reviews. Keep these in sync with what is publicly verifiable
 * (WordPress.org reviews / Freemius testimonials) — never invent quotes.
 */

export type Review = {
  quote: string;
  author: string;
  role: string;
  rating: number;
  source: string;
  href?: string;
};

export function Reviews({ reviews, labelVerified }: { reviews: Review[]; labelVerified: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((r) => (
        <figure
          key={r.author}
          className="relative flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-sm transition hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/5"
        >
          <Quote className="absolute right-6 top-6 h-8 w-8 text-brand-100" aria-hidden="true" />
          <div className="flex items-center gap-0.5" aria-label={`${r.rating} / 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-ink-200"}`}
              />
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
            “{r.quote}”
          </blockquote>
          <figcaption className="mt-6 border-t border-ink-100 pt-4">
            <div className="font-display text-sm font-bold text-ink-900">{r.author}</div>
            <div className="text-xs text-ink-500">{r.role}</div>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-600">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              {labelVerified} · {r.source}
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
