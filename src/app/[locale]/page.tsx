import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import {
  Download,
  ArrowRight,
  Sparkles,
  Wrench,
  Image as ImageIcon,
  Eye,
  Zap,
  CheckCircle2,
  Star,
  Accessibility,
  FileText,
  Blocks,
  ShieldCheck,
  CalendarClock,
  NotebookPen,
  ImagePlus,
  Smartphone,
  RefreshCw,
  ListChecks,
  KeyRound,
  MessageSquareText,
  Cloud,
  Terminal,
  MousePointer2,
  Check
} from "lucide-react";
import { BrandMark } from "@/components/BrandLogos";
import { SocialProof } from "@/components/SocialProof";
import { ProPricing } from "@/components/ProPricing";
import { Faq } from "@/components/Faq";
import { REVIEWS } from "@/data/reviews";

const WP_URL = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";

const TOOLS = [
  { key: "blocks", icon: Blocks },
  { key: "check", icon: ListChecks },
  { key: "calendar", icon: CalendarClock },
  { key: "brief", icon: NotebookPen },
  { key: "images", icon: ImagePlus },
  { key: "approve", icon: Smartphone },
  { key: "refresh", icon: RefreshCw },
  { key: "prompts", icon: MessageSquareText }
] as const;

const WHY_ICONS = [ListChecks, ShieldCheck, Smartphone, Cloud];

const BUILTIN = [
  { key: "contentGen", icon: Sparkles },
  { key: "autoRepair", icon: Wrench },
  { key: "imageGen", icon: ImageIcon },
  { key: "aiVisibility", icon: Eye },
  { key: "accessibility", icon: Accessibility },
  { key: "healthReport", icon: FileText },
  { key: "quickEdit", icon: Zap }
] as const;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v3");
  const tHero = await getTranslations("hero");
  const tFeatures = await getTranslations("features");
  const tPricing = await getTranslations("pricing");
  const tCta = await getTranslations("cta");
  const tFaq = await getTranslations("faq");
  const tProof = await getTranslations("proof");

  const apps = [
    { name: "Claude", brand: "claude", detail: t("works.apps.claude") },
    { name: "ChatGPT", brand: "openai", detail: t("works.apps.chatgpt") },
    { name: "Claude Code", brand: "claude", detail: t("works.apps.claudeCode") },
    { name: "Codex", brand: "openai", detail: t("works.apps.codex") },
    { name: "Gemini CLI", brand: "gemini", detail: t("works.apps.gemini") },
    { name: "Cursor", brand: "", detail: t("works.apps.cursor") }
  ];

  const shots = [
    { key: "connect", src: "/shots/connect-ai.png", w: 1440, h: 900, phone: false },
    { key: "consent", src: "/shots/consent-phone.png", w: 780, h: 1520, phone: true },
    { key: "review", src: "/shots/review-phone.png", w: 780, h: 1520, phone: true },
    { key: "editor", src: "/shots/editor-post.png", w: 1440, h: 900, phone: false }
  ] as const;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden noise">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-ink-50 -z-10" />
        <div className="absolute top-0 -left-10 w-72 h-72 bg-brand-300/30 rounded-full blur-3xl -z-10 animate-aurora" />
        <div
          className="absolute top-20 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -z-10 animate-aurora"
          style={{ animationDelay: "-5s" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ink-900 text-white text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {tHero("badge")}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-balance">
              {t("hero.title")} <span className="gradient-text block">{t("hero.titleAccent")}</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-600 max-w-3xl mx-auto leading-relaxed">{t("hero.subtitle")}</p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WP_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ink-900 text-white font-semibold shadow-xl shadow-ink-900/20 hover:bg-ink-800 transition"
              >
                <Download className="w-5 h-5" />
                {t("hero.ctaPrimary")}
              </a>
              <Link
                href="/connect"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold border-2 border-ink-200 hover:border-ink-900 transition"
              >
                {t("hero.ctaSecondary")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink-600">
              {(t.raw("hero.trust") as string[]).map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Example run: what the AI did, and the phone approval it ends with */}
          <div className="mt-14 max-w-5xl mx-auto grid lg:grid-cols-[1fr_300px] gap-6 items-center">
            <div className="rounded-2xl border border-ink-200/70 bg-white shadow-2xl shadow-ink-900/10 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-ink-100 bg-ink-50/60">
                <span className="text-xs font-semibold text-ink-500 uppercase tracking-wider">{t("chat.label")}</span>
                <span className="text-[11px] text-ink-400">{t("chat.example")}</span>
              </div>
              <div className="p-5 sm:p-6 space-y-4">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-ink-900 text-white px-4 py-3 text-sm leading-relaxed">
                  {t("chat.user")}
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-ink-50 border border-ink-100 px-4 py-3">
                  <ul className="space-y-1.5">
                    {(t.raw("chat.steps") as string[]).map((step) => (
                      <li key={step} className="flex items-start gap-2 text-sm text-ink-700">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600" />
                        {step}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-ink-900 font-medium">{t("chat.reply")}</p>
                </div>
              </div>
            </div>
            <figure className="mx-auto w-[260px] sm:w-[280px]">
              <div className="rounded-[2.2rem] border-[10px] border-ink-900 bg-ink-900 shadow-2xl shadow-ink-900/30 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/shots/review-phone.png" alt={t("showcase.review.title")} width={780} height={1520} className="w-full block" />
              </div>
              <figcaption className="mt-3 text-center text-sm font-semibold text-ink-700">{t("chat.phone")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="py-20 lg:py-24 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-600">
              <KeyRound className="w-3.5 h-3.5 text-brand-500" />
              {t("how.eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">{t("how.title")}</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {(["install", "connect", "ask"] as const).map((key, idx) => (
              <div key={key} className="relative rounded-2xl border border-ink-100 bg-white p-6">
                <span className="absolute top-5 right-5 text-4xl font-display font-bold text-ink-100">{idx + 1}</span>
                <h3 className="font-display font-bold text-lg pr-10">{t(`how.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{t(`how.${key}.desc`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/connect" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800">
              {tCta("secondary")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">{t("tools.title")}</h2>
            <p className="mt-4 text-lg text-ink-600">{t("tools.subtitle")}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOOLS.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="group rounded-2xl border border-ink-100 p-6 bg-white hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 grid place-items-center group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white transition">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display font-bold">{t(`tools.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{t(`tools.${key}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKS WITH */}
      <section className="py-16 lg:py-20 bg-ink-50/50 border-y border-ink-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">{t("works.title")}</h2>
          <p className="mt-2 text-ink-600 max-w-2xl mx-auto">{t("works.subtitle")}</p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {apps.map((app) => (
              <div key={app.name} className="px-3 py-5 rounded-xl bg-white border border-ink-100 flex flex-col items-center gap-2">
                {app.brand ? (
                  <BrandMark brand={app.brand} className="w-7 h-7" colored />
                ) : (
                  <MousePointer2 className="w-7 h-7 text-ink-800" />
                )}
                <span className="font-semibold text-sm text-ink-800 inline-flex items-center gap-1">
                  {app.name}
                  {app.name === "Claude Code" || app.name === "Codex" ? <Terminal className="w-3.5 h-3.5 text-ink-400" /> : null}
                </span>
                <span className="text-[11px] leading-tight text-ink-500">{app.detail}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-500 max-w-2xl mx-auto">{t("works.note")}</p>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-center">{t("why.title")}</h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-5">
            {(t.raw("why.items") as { title: string; desc: string }[]).map((item, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-6">
                  <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white grid place-items-center shadow-md shadow-brand-500/25">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="py-20 lg:py-24 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-center">{t("showcase.title")}</h2>
          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            {shots.map((s) => (
              <div key={s.key} className="rounded-2xl border border-ink-100 bg-white overflow-hidden shadow-sm">
                <div className={s.phone ? "bg-ink-100/60 py-6" : ""}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.src}
                    alt={t(`showcase.${s.key}.title`)}
                    width={s.w}
                    height={s.h}
                    loading="lazy"
                    className={
                      s.phone
                        ? "mx-auto block w-[220px] rounded-2xl border border-ink-200 shadow-lg"
                        : "w-full block aspect-[16/10] object-cover object-top"
                    }
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg">{t(`showcase.${s.key}.title`)}</h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{t(`showcase.${s.key}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT-IN TOOLS */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("builtin.title")}</h2>
            <p className="mt-3 text-ink-600">{t("builtin.subtitle")}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUILTIN.map(({ key, icon: Icon }) => (
              <Link key={key} href={`/features#${key}`} className="rounded-2xl border border-ink-100 p-5 bg-white hover:border-brand-300 transition">
                <Icon className="w-5 h-5 text-brand-600" />
                <h3 className="mt-3 font-display font-bold text-sm">{tFeatures(`${key}.title` as any)}</h3>
                <p className="mt-1.5 text-xs text-ink-600 leading-relaxed">{tFeatures(`${key}.desc` as any)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF (live WordPress.org data + real reviews only) */}
      <SocialProof
        reviews={REVIEWS}
        labels={{
          title: tProof("title"),
          subtitle: tProof("subtitle"),
          downloads: tProof("downloads"),
          version: tProof("version"),
          rating: tProof("rating"),
          noReviewsTitle: tProof("noReviewsTitle"),
          noReviewsBody: tProof("noReviewsBody"),
          leaveReview: tProof("leaveReview"),
          verified: tProof("verified")
        }}
      />

      {/* PRICING */}
      <section id="pricing" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">{tPricing("title")}</h2>
            <p className="mt-4 text-lg text-ink-600">{tPricing("subtitle")}</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto items-start">
            <FreeCard
              name={tPricing("free.name")}
              price={tPricing("free.price")}
              period={tPricing("free.period")}
              desc={tPricing("free.desc")}
              cta={tPricing("free.cta")}
              features={tPricing.raw("free.features") as string[]}
            />
            <ProPricing
              features={tPricing.raw("pro.features") as string[]}
              labels={{
                name: tPricing("pro.name"),
                badge: tPricing("pro.badge"),
                desc: tPricing("pro.desc"),
                monthly: tPricing("tiers.monthly"),
                annual: tPricing("tiers.annual"),
                lifetime: tPricing("tiers.lifetime"),
                perMonth: tPricing("tiers.perMonth"),
                perYear: tPricing("tiers.perYear"),
                once: tPricing("tiers.once"),
                sites: tPricing("tiers.sites"),
                site: tPricing("tiers.site"),
                sitesPlural: tPricing("tiers.sitesPlural"),
                save: tPricing("tiers.save"),
                billedAnnually: tPricing("tiers.billedAnnually"),
                equivalent: tPricing("tiers.equivalent"),
                cta: tPricing("pro.cta"),
                ctaLifetime: tPricing("tiers.ctaLifetime"),
                trialNote: tPricing("tiers.trialNote"),
                guarantee: tPricing("tiers.guarantee")
              }}
            />
          </div>
          <p className="mt-10 text-center text-sm text-ink-500 max-w-xl mx-auto">{tPricing("note")}</p>
        </div>
      </section>

      {/* FAQ — visible answers that double as the structured data */}
      <Faq title={tFaq("title")} subtitle={tFaq("subtitle")} items={tFaq.raw("items") as { q: string; a: string }[]} />

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.8),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.6),transparent_60%)]" />
            <div className="relative">
              <Star className="w-10 h-10 text-brand-400 mx-auto" />
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-white">{tCta("title")}</h2>
              <p className="mt-4 text-lg text-ink-200 max-w-xl mx-auto">{tCta("subtitle")}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={WP_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold hover:bg-brand-100 transition"
                >
                  <Download className="w-5 h-5" />
                  {tCta("button")}
                </a>
                <Link
                  href="/connect"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20 transition"
                >
                  {tCta("secondary")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FreeCard({
  name,
  price,
  period,
  desc,
  cta,
  features
}: {
  name: string;
  price: string;
  period: string;
  desc: string;
  cta: string;
  features: string[];
}) {
  return (
    <div className="relative rounded-3xl p-8 border border-ink-200 bg-white">
      <h3 className="font-display text-xl font-bold">{name}</h3>
      <p className="mt-1 text-sm text-ink-600">{desc}</p>
      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-5xl font-display font-bold">{price}</span>
        <span className="text-sm text-ink-500">/ {period}</span>
      </div>
      <a
        href={WP_URL}
        target="_blank"
        rel="noopener"
        className="mt-6 w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-ink-900 text-white hover:bg-ink-800 transition"
      >
        <Download className="w-4 h-4" />
        {cta}
      </a>
      <ul className="mt-8 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-500" />
            <span className="text-ink-700">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

