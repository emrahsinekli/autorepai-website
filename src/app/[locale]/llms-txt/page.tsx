import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Download, FileText, Download as Dl, Rocket, MousePointerClick, Globe, ArrowRight } from "lucide-react";

const SITE = "https://aisitevolt.com";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "llmstxt" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: locale === "en" ? `${SITE}/llms-txt` : `${SITE}/${locale}/llms-txt` },
    openGraph: { title: t("title"), description: t("subtitle") }
  };
}

const SAMPLE = `# Your Site Name
> A short tagline describing what you publish.

https://yoursite.com/

## Pages
- [About](https://yoursite.com/about/)
- [Contact](https://yoursite.com/contact/)

## Posts
- [How to start a balcony garden](https://yoursite.com/balcony-garden/): A beginner guide covering light, containers and watering.
- [Best budget standing desks](https://yoursite.com/standing-desks/): Hands-on picks with height ranges and stability notes.`;

export default async function LlmsTxtPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("llmstxt");

  const steps = [
    { icon: Rocket, title: t("s1t"), desc: t("s1d") },
    { icon: MousePointerClick, title: t("s2t"), desc: t("s2d") },
    { icon: Globe, title: t("s3t"), desc: t("s3d") }
  ];

  return (
    <>
      <section className="relative overflow-hidden noise">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-ink-50 -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ink-900 text-white text-xs font-semibold">
            <FileText className="w-3.5 h-3.5 text-brand-400" />
            {t("badge")}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg text-ink-600 leading-relaxed">{t("subtitle")}</p>
          <div className="mt-9">
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ink-900 text-white font-semibold shadow-xl shadow-ink-900/20 hover:bg-ink-800 transition"
            >
              <Download className="w-5 h-5" />
              {t("ctaTitle")}
            </a>
          </div>
        </div>
      </section>

      {/* WHAT */}
      <section className="py-14 bg-ink-50/50 border-y border-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold">{t("whatTitle")}</h2>
              <p className="mt-4 text-ink-600 leading-relaxed">{t("what")}</p>
            </div>
            <pre className="rounded-2xl border border-ink-200 bg-white p-5 text-xs leading-relaxed text-ink-700 overflow-x-auto">
              <code>{SAMPLE}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-center">
            {t("howTitle")}
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-ink-100 bg-white p-7 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white grid place-items-center shadow-md shadow-brand-500/30">
                  <s.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BONUS → GEO */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-ink-100 bg-white p-8">
            <h2 className="font-display text-xl font-bold">{t("bonusTitle")}</h2>
            <p className="mt-2 text-ink-600 leading-relaxed">{t("bonus")}</p>
            <Link
              href="/geo"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 min-h-[44px] py-2 hover:text-brand-800"
            >
              {t("howTitle")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.8),transparent_60%)]" />
            <div className="relative">
              <Dl className="w-10 h-10 text-brand-400 mx-auto" />
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-white">
                {t("ctaTitle")}
              </h2>
              <p className="mt-4 text-lg text-ink-200 max-w-xl mx-auto">{t("ctaText")}</p>
              <a
                href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold hover:bg-brand-100 transition"
              >
                <Download className="w-5 h-5" />
                {t("ctaTitle")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
