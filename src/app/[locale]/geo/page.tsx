import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Download, ArrowRight, Search, Wrench, RefreshCw, FileText } from "lucide-react";

const SITE = "https://aisitevolt.com";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "geo" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: locale === "en" ? `${SITE}/geo` : `${SITE}/${locale}/geo` },
    openGraph: { title: t("title"), description: t("subtitle") }
  };
}

export default async function GeoPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("geo");

  const steps = [
    { icon: Search, title: t("s1t"), desc: t("s1d") },
    { icon: Wrench, title: t("s2t"), desc: t("s2d") },
    { icon: RefreshCw, title: t("s3t"), desc: t("s3d") }
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden noise">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-ink-50 -z-10" />
        <div className="absolute top-0 -left-10 w-72 h-72 bg-brand-300/30 rounded-full blur-3xl -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ink-900 text-white text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            {t("badge")}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg text-ink-600 leading-relaxed">{t("subtitle")}</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 justify-center px-6 py-3.5 rounded-xl bg-ink-900 text-white font-semibold shadow-xl shadow-ink-900/20 hover:bg-ink-800 transition"
            >
              <Download className="w-5 h-5" />
              {t("ctaTitle")}
            </a>
            <Link
              href="/features#aiVisibility"
              className="inline-flex items-center gap-2 justify-center px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold border-2 border-ink-200 hover:border-ink-900 transition"
            >
              {t("howTitle")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-14 bg-ink-50/50 border-y border-ink-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">{t("problemTitle")}</h2>
          <p className="mt-4 text-lg text-ink-600 leading-relaxed">{t("problem")}</p>
        </div>
      </section>

      {/* HOW */}
      <section className="py-16 lg:py-20">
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

      {/* LLMS.TXT */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-ink-100 bg-white p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-brand-50 text-brand-700 grid place-items-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">{t("llmsTitle")}</h2>
              <p className="mt-2 text-ink-600 leading-relaxed">{t("llms")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.8),transparent_60%)]" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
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
