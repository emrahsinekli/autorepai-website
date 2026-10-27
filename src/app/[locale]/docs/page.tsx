import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  BookOpen,
  Key,
  Rocket,
  Layers,
  LifeBuoy,
  ListOrdered,
  Mail,
  Sparkles,
  HelpCircle
} from "lucide-react";
import { AiProviders } from "@/components/AiProviders";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("docs") };
}

// FAQ content is technical / proper-noun heavy and is intentionally in English.
const FAQ = [
  {
    q: "Do I need to pay for AI usage?",
    a: "You bring your own API key from any supported provider and pay that provider directly for what you use. AISiteVolt adds no markup and never proxies your requests."
  },
  {
    q: "Is my data sent to AISiteVolt servers?",
    a: "No. Every request goes straight from your WordPress site to the provider you chose, using your own key. We never store or see your prompts, content, or API keys."
  },
  {
    q: "Which provider should I start with?",
    a: "OpenAI (GPT-4o) is the easiest way to begin and is included in the free plugin. You can add Claude, Gemini, DeepSeek and the rest at any time."
  },
  {
    q: "Does the free version have usage limits?",
    a: "No. The free WordPress.org plugin has no monthly caps, no feature locks and no trials — you are limited only by your own provider account."
  },
  {
    q: "Can I use several providers at once?",
    a: "Yes. Add multiple keys, then pick the provider and model per task — or compare outputs from different models side by side."
  }
];

const MODULE_KEYS = [
  "contentGen",
  "autoRepair",
  "imageGen",
  "aiVisibility",
  "quickEdit",
  "youtube",
  "audio",
  "commentReplier",
  "internalLinker",
  "notebook",
  "reddit",
  "multiSource",
  "workflow",
  "seo",
  "leads",
  "brand"
] as const;

export default async function DocsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("docs");
  const tFeatures = await getTranslations("features");

  const sections = [
    {
      key: "install",
      icon: Rocket,
      title: t("gettingStarted.install.title"),
      body: t("gettingStarted.install.body")
    },
    {
      key: "apiKeys",
      icon: Key,
      title: t("gettingStarted.apiKeys.title"),
      body: t("gettingStarted.apiKeys.body")
    },
    {
      key: "firstPost",
      icon: BookOpen,
      title: t("gettingStarted.firstPost.title"),
      body: t("gettingStarted.firstPost.body")
    }
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative py-16 noise">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-50 to-transparent -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-600">
            <BookOpen className="w-3.5 h-3.5 text-brand-500" />
            Documentation
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-display font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-ink-600">{t("subtitle")}</p>

          {/* Full documentation site */}
          <div className="mt-6">
            <a
              href="https://doc.aisitevolt.com"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold shadow-lg shadow-brand-500/25 hover:opacity-95 transition"
            >
              <BookOpen className="w-5 h-5" />
              Open the full documentation — step-by-step guides for every module
            </a>
          </div>

          {/* Quick nav */}
          <nav className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              { href: "#getting-started", label: t("gettingStarted.title") },
              { href: "#providers", label: "AI Providers & Models" },
              { href: "#modules", label: t("modules.title") },
              { href: "#faq", label: "FAQ" },
              { href: "#support", label: t("support.title") }
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-ink-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-600 hover:border-brand-300 hover:text-ink-900 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* GETTING STARTED */}
          <div id="getting-started" className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <ListOrdered className="w-6 h-6 text-brand-500" />
              {t("gettingStarted.title")}
            </h2>
            <div className="mt-6 space-y-4">
              {sections.map((s, i) => (
                <div
                  key={s.key}
                  className="rounded-2xl border border-ink-100 p-6 bg-white hover:border-brand-300 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-50 text-brand-700 grid place-items-center">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg">
                        {i + 1}. {s.title}
                      </h3>
                      <p className="mt-2 text-ink-600 leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI PROVIDERS & MODELS */}
          <div id="providers" className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <Sparkles className="w-6 h-6 text-brand-500" />
              AI Providers &amp; Models
            </h2>
            <p className="mt-3 text-ink-600 leading-relaxed">
              AISiteVolt works with every major AI provider. Bring your own API key — your prompts and
              content go straight to the provider you choose and never pass through our servers.
            </p>
            <div className="mt-6">
              <AiProviders />
            </div>
          </div>

          {/* MODULES */}
          <div id="modules" className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <Layers className="w-6 h-6 text-brand-500" />
              {t("modules.title")}
            </h2>
            <p className="mt-3 text-ink-600 leading-relaxed">{t("modules.body")}</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {MODULE_KEYS.map((key) => (
                <div key={key} className="rounded-2xl border border-ink-100 bg-white p-5 hover:border-brand-300 transition">
                  <h3 className="font-display font-bold">{tFeatures(`${key}.title` as any)}</h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{tFeatures(`${key}.desc` as any)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <HelpCircle className="w-6 h-6 text-brand-500" />
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-ink-100 bg-white p-5 open:border-brand-300 transition"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-semibold text-ink-900 list-none">
                    {item.q}
                    <span className="text-brand-500 transition group-open:rotate-45">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-600 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* SUPPORT */}
          <div id="support" className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <LifeBuoy className="w-6 h-6 text-brand-500" />
              {t("support.title")}
            </h2>
            <p className="mt-3 text-ink-600 leading-relaxed">{t("support.body")}</p>
            <a
              href="mailto:emrahsinekli@gmail.com"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ink-900 text-white text-sm font-semibold hover:bg-ink-800 transition"
            >
              <Mail className="w-4 h-4" />
              {t("support.contact")}
            </a>
          </div>

          {/* CHANGELOG */}
          <div className="scroll-mt-24">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold">
              <BookOpen className="w-6 h-6 text-brand-500" />
              {t("changelog.title")}
            </h2>
            <p className="mt-3 text-ink-600 leading-relaxed">{t("changelog.body")}</p>
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/#developers"
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-ink-200 text-sm font-semibold hover:border-ink-900 transition"
            >
              View changelog on WordPress.org →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
