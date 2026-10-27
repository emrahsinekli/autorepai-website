import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download, BookOpen, Wallet, ShieldCheck, WifiOff, ArrowRight, AlertTriangle } from "lucide-react";
import { BrandMark } from "@/components/BrandLogos";

const DOCS = "https://doc.aisitevolt.com/getting-started/local-ai";
const WPORG = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";

/** Servers that speak the OpenAI chat dialect, with the port each uses by default. */
const SERVERS = [
  { name: "Ollama", port: "localhost:11434" },
  { name: "LM Studio", port: "localhost:1234" },
  { name: "vLLM", port: "localhost:8000" },
  { name: "LiteLLM", port: "your gateway" }
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "localAi" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: `https://aisitevolt.com${locale === "en" ? "" : "/" + locale}/local-ai` }
  };
}

export default async function LocalAiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("localAi");

  const values = [
    { icon: Wallet, title: t("v1t"), desc: t("v1d") },
    { icon: ShieldCheck, title: t("v2t"), desc: t("v2d") },
    { icon: WifiOff, title: t("v3t"), desc: t("v3d") }
  ];
  const steps = [t("s1"), t("s2"), t("s3"), t("s4")];

  return (
    <>
      <section className="relative overflow-hidden noise py-16 lg:py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/70 to-transparent" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {t("badge")}
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="gradient-text">{t("title")}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">{t("subtitle")}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={DOCS}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3.5 font-semibold text-white shadow-xl shadow-ink-900/20 transition hover:bg-ink-800"
            >
              <BookOpen className="h-5 w-5" />
              {t("ctaGuide")}
            </a>
            <a
              href={WPORG}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-ink-200 bg-white px-6 py-3.5 font-semibold text-ink-900 transition hover:border-ink-900"
            >
              <Download className="h-5 w-5" />
              {t("ctaInstall")}
            </a>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-5xl gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-ink-100 bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/25">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-100 bg-ink-50/40 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold">{t("howTitle")}</h2>
          <ol className="mt-10 space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5">
                <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-brand-100 font-display text-sm font-bold text-brand-700">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-ink-700">{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <h3 className="font-display text-xl font-bold">{t("worksTitle")}</h3>
            <p className="mt-1 text-sm text-ink-600">{t("worksNote")}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SERVERS.map((s) => (
                <div key={s.name} className="rounded-xl border border-ink-100 bg-white p-4 text-center">
                  <BrandMark brand="local" className="mx-auto h-6 w-6 text-ink-700" />
                  <div className="mt-2 font-semibold text-sm text-ink-900">{s.name}</div>
                  <code className="mt-1 block text-[11px] text-ink-500">{s.port}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-amber-900">
              <AlertTriangle className="h-5 w-5" />
              {t("limitsTitle")}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-amber-900/90">{t("limitsBody")}</p>
          </div>

          <div className="rounded-2xl border border-ink-100 bg-white p-6">
            <h2 className="font-display text-lg font-bold">{t("agencyTitle")}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{t("agencyBody")}</p>
            <a
              href={DOCS}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 min-h-[44px] py-2 hover:text-brand-800"
            >
              {t("ctaGuide")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
