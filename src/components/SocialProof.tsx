import { Star, Download, BadgeCheck, ArrowRight } from "lucide-react";
import { Reviews, type Review } from "./Reviews";

/**
 * Live social proof pulled from the WordPress.org plugin API at build time
 * (revalidated hourly). Nothing here is hand-written marketing: if there are
 * no reviews yet, the section says so and invites the first one.
 */

const WP_API =
  "https://api.wordpress.org/plugins/info/1.0/auto-repai-ai-content-generator.json";
const REVIEW_URL =
  "https://wordpress.org/support/plugin/auto-repai-ai-content-generator/reviews/";

type WpInfo = { rating?: number; num_ratings?: number; downloaded?: number; version?: string };

async function getWpInfo(): Promise<WpInfo> {
  try {
    const res = await fetch(WP_API, { next: { revalidate: 3600 } });
    if (!res.ok) return {};
    return (await res.json()) as WpInfo;
  } catch {
    return {};
  }
}

export async function SocialProof({
  reviews,
  labels
}: {
  reviews: Review[];
  labels: {
    title: string;
    subtitle: string;
    downloads: string;
    version: string;
    rating: string;
    noReviewsTitle: string;
    noReviewsBody: string;
    leaveReview: string;
    verified: string;
  };
}) {
  const info = await getWpInfo();
  const stars = info.num_ratings ? Math.round(((info.rating ?? 0) / 100) * 5 * 10) / 10 : 0;

  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
            {labels.title}
          </h2>
          <p className="mt-4 text-lg text-ink-600">{labels.subtitle}</p>
        </div>

        {/* Live facts from WordPress.org */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-ink-100 bg-white p-5 text-center">
            <Download className="mx-auto h-5 w-5 text-brand-600" />
            <div className="mt-2 font-display text-2xl font-bold">
              {(info.downloaded ?? 0).toLocaleString("en-US")}
            </div>
            <div className="text-xs text-ink-500">{labels.downloads}</div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-white p-5 text-center">
            <BadgeCheck className="mx-auto h-5 w-5 text-brand-600" />
            <div className="mt-2 font-display text-2xl font-bold">{info.version ?? "—"}</div>
            <div className="text-xs text-ink-500">{labels.version}</div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-white p-5 text-center">
            <Star className="mx-auto h-5 w-5 text-amber-400" />
            <div className="mt-2 font-display text-2xl font-bold">
              {info.num_ratings ? `${stars} / 5` : "—"}
            </div>
            <div className="text-xs text-ink-500">
              {info.num_ratings ? `${info.num_ratings} × ${labels.rating}` : labels.rating}
            </div>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="mt-12">
            <Reviews reviews={reviews} labelVerified={labels.verified} />
          </div>
        ) : (
          <div className="mt-12 max-w-2xl mx-auto rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-8 text-center">
            <h3 className="font-display text-lg font-bold">{labels.noReviewsTitle}</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed">{labels.noReviewsBody}</p>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white hover:bg-ink-800 transition"
            >
              {labels.leaveReview}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
