import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import {
  Download,
  ArrowRight,
  Sparkles,
  Wrench,
  Image as ImageIcon,
  Youtube,
  Mic,
  Eye,
  Reply,
  Link as LinkIcon,
  BookOpen,
  Search,
  Layers,
  Workflow,
  BarChart3,
  Users,
  Radar,
  Zap,
  CheckCircle2,
  Star,
  KeyRound,
  ScanSearch,
  Rocket,
  MessageCircle,
  CalendarClock,
  ClipboardList,
  Accessibility,
  FileText,
  Award,
  TrendingUp,
  ShoppingCart,
  ShoppingBag,
  Database
} from "lucide-react";
import { IntegrationStrip } from "@/components/Integrations";
import { FreemiusBuy } from "@/components/FreemiusBuy";
import { BrandMark } from "@/components/BrandLogos";
import { SocialProof } from "@/components/SocialProof";
import { REVIEWS } from "@/data/reviews";

const FEATURE_ICONS = {
  contentGen: Sparkles,
  autoRepair: Wrench,
  imageGen: ImageIcon,
  chatbot: MessageCircle,
  automations: CalendarClock,
  aiForms: ClipboardList,
  accessibility: Accessibility,
  healthReport: FileText,
  whiteLabelReports: Award,
  geoTrend: TrendingUp,
  catalogAutopilot: ShoppingCart,
  productAdvisor: ShoppingBag,
  knowledgeBase: Database,
  youtube: Youtube,
  audio: Mic,
  aiVisibility: Eye,
  commentReplier: Reply,
  internalLinker: LinkIcon,
  notebook: BookOpen,
  reddit: Search,
  multiSource: Layers,
  workflow: Workflow,
  seo: BarChart3,
  leads: Users,
  brand: Radar,
  quickEdit: Zap
} as const;

type FeatureKey = keyof typeof FEATURE_ICONS;
const FEATURE_KEYS: FeatureKey[] = Object.keys(FEATURE_ICONS) as FeatureKey[];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");
  const tFeatures = await getTranslations("features");
  const tStats = await getTranslations("stats");
  const tShowcase = await getTranslations("showcase");
  const tProviders = await getTranslations("providers");
  const tPricing = await getTranslations("pricing");
  const tCta = await getTranslations("cta");
  const tHow = await getTranslations("how");
  const tInteg = await getTranslations("integrations");
  const tProof = await getTranslations("proof");

  const stats = [
    { label: tStats("providers"), value: "8+" },
    { label: tStats("features"), value: "26" },
    { label: tStats("languages"), value: "10" },
    { label: tStats("freeMonthly"), value: "∞" }
  ];

  const howSteps = [
    { key: "install", icon: Download },
    { key: "connect", icon: KeyRound },
    { key: "scan", icon: ScanSearch },
    { key: "automate", icon: Rocket }
  ] as const;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden noise">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-ink-50 -z-10" />
        <div className="absolute top-0 -left-10 w-72 h-72 bg-brand-300/30 rounded-full blur-3xl -z-10" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ink-900 text-white text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {t("badge")}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight">
              {t("title")}{" "}
              <span className="gradient-text block sm:inline">{t("titleAccent")}</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-600 max-w-3xl mx-auto leading-relaxed">
              {t("subtitle")}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ink-900 text-white font-semibold shadow-xl shadow-ink-900/20 hover:bg-ink-800 transition"
              >
                <Download className="w-5 h-5" />
                {t("ctaPrimary")}
              </a>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold border-2 border-ink-200 hover:border-ink-900 transition"
              >
                {t("ctaSecondary")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-500" />
                {t("freePlan")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-500" />
                {t("noCreditCard")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-500" />
                {t("openSource")}
              </span>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-ink-100 p-5 text-center shadow-sm"
              >
                <div className="text-3xl font-display font-bold gradient-text">{s.value}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-400">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* HERO PRODUCT SHOT */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-ink-200/70 bg-white shadow-2xl shadow-ink-900/10">
              <div className="h-9 bg-ink-100 flex items-center gap-1.5 px-4 border-b border-ink-200/70">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/shots/dashboard.png"
                alt={tShowcase("dashboard.title")}
                width={1440}
                height={900}
                className="w-full block"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IT DOES / HOW IT WORKS */}
      <section className="py-20 lg:py-24 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-600">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              {tHow("eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              {tHow("title")}
            </h2>
            <p className="mt-4 text-lg text-ink-600">{tHow("subtitle")}</p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howSteps.map(({ key, icon: Icon }, idx) => (
              <div
                key={key}
                className="relative rounded-2xl border border-ink-100 bg-white p-6 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/5 transition"
              >
                <span className="absolute top-5 right-5 text-4xl font-display font-bold text-ink-100">
                  {idx + 1}
                </span>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white grid place-items-center shadow-md shadow-brand-500/25">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg">
                  {tHow(`${key}.title` as any)}
                </h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                  {tHow(`${key}.desc` as any)}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-ink-500 max-w-2xl mx-auto">
            {tHow("note")}
          </p>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              {tFeatures("title")}
            </h2>
            <p className="mt-4 text-lg text-ink-600">{tFeatures("subtitle")}</p>
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {FEATURE_KEYS.map((key) => {
              const Icon = FEATURE_ICONS[key];
              return (
                <div
                  key={key}
                  className="group rounded-2xl border border-ink-100 p-6 bg-white hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 grid place-items-center group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-display font-bold">
                    {tFeatures(`${key}.title` as any)}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    {tFeatures(`${key}.desc` as any)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="py-20 lg:py-28 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              {tShowcase("title")}
            </h2>
            <p className="mt-4 text-lg text-ink-600">{tShowcase("subtitle")}</p>
          </div>

          <div className="mt-14 grid lg:grid-cols-2 gap-6 items-stretch">
            {(["content", "image", "autoRepair", "aiVisibility", "healthReport", "dashboard"] as const).map((key) => (
              <div
                key={key}
                className="rounded-2xl border border-ink-100 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:shadow-brand-500/10 transition"
              >
                <div className="h-8 bg-ink-100 flex items-center gap-1.5 px-3.5 border-b border-ink-200/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/shots/${
                    key === "autoRepair"
                      ? "auto-repair"
                      : key === "aiVisibility"
                        ? "ai-visibility"
                        : key === "healthReport"
                          ? "health-report"
                          : key
                  }.png`}
                  alt={tShowcase(`${key}.title` as any)}
                  width={1440}
                  height={900}
                  className="w-full block aspect-[16/10] object-cover object-top"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg">
                    {tShowcase(`${key}.title` as any)}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                    {tShowcase(`${key}.desc` as any)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-ink-900 text-white font-semibold shadow-xl shadow-ink-900/20 hover:bg-ink-800 transition"
            >
              <Download className="w-5 h-5" />
              {tCta("button")}
            </a>
            <p className="mt-3 text-sm text-ink-500">{t("freePlan")} · {t("noCreditCard")}</p>
          </div>
        </div>
      </section>

      {/* PROVIDERS */}
      <section className="py-16 lg:py-20 bg-ink-50/50 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">{tProviders("title")}</h2>
          <p className="mt-2 text-ink-600">{tProviders("subtitle")}</p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { brand: "openai", label: "OpenAI" },
              { brand: "claude", label: "Claude" },
              { brand: "gemini", label: "Gemini" },
              { brand: "openrouter", label: "OpenRouter" },
              { brand: "deepseek", label: "DeepSeek" },
              { brand: "stability", label: "Stability" },
              { brand: "replicate", label: "Replicate" },
              { brand: "leonardo", label: "Leonardo" }
            ].map(({ brand, label }) => (
              <div
                key={brand}
                className="px-3 py-5 rounded-xl bg-white border border-ink-100 flex flex-col items-center justify-center gap-2 hover:border-brand-300 hover:shadow-sm transition"
              >
                <BrandMark brand={brand} className="w-7 h-7" colored />
                <span className="font-semibold text-xs text-ink-700">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 text-left">
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-display font-bold">{tInteg("title")}</h3>
              <p className="mt-2 text-ink-600">{tInteg("subtitle")}</p>
            </div>
            <div className="mt-10">
              <IntegrationStrip
                labels={{
                  platform: tInteg("groups.platform"),
                  seo: tInteg("groups.seo"),
                  sources: tInteg("groups.sources"),
                  workflow: tInteg("groups.workflow")
                }}
              />
            </div>
            <p className="mt-6 text-center text-xs text-ink-400">{tInteg("trademarks")}</p>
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
              {tPricing("title")}
            </h2>
            <p className="mt-4 text-lg text-ink-600">{tPricing("subtitle")}</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <PricingCard
              name={tPricing("free.name")}
              price={tPricing("free.price")}
              period={tPricing("free.period")}
              desc={tPricing("free.desc")}
              cta={tPricing("free.cta")}
              features={tPricing.raw("free.features") as string[]}
              highlighted={false}
            />
            <PricingCard
              name={tPricing("pro.name")}
              price={tPricing("pro.price")}
              period={tPricing("pro.period")}
              priceMonth={tPricing("pro.priceMonth")}
              priceMonthPeriod={tPricing("pro.priceMonthPeriod")}
              originalPrice={tPricing("pro.originalPrice")}
              discount={tPricing("pro.discount")}
              desc={tPricing("pro.desc")}
              cta={tPricing("pro.cta")}
              badge={tPricing("pro.badge")}
              features={tPricing.raw("pro.features") as string[]}
              highlighted={true}
            />
          </div>
          {/* Multi-site licence tiers — real Freemius pricing */}
          <div className="mt-12 max-w-4xl mx-auto">
            <h3 className="text-center font-display text-lg font-bold">{tPricing("tiers.title")}</h3>
            <p className="mt-1 text-center text-sm text-ink-500">{tPricing("tiers.subtitle")}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-ink-100 text-sm">
                <thead>
                  <tr className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500">
                    <th className="px-4 py-3 font-semibold">{tPricing("tiers.sites")}</th>
                    <th className="px-4 py-3 font-semibold">{tPricing("tiers.monthly")}</th>
                    <th className="px-4 py-3 font-semibold">{tPricing("tiers.annual")}</th>
                    <th className="px-4 py-3 font-semibold">{tPricing("tiers.lifetime")}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { sites: "1", m: "$8.99", a: "$83.88", l: "$259.99" },
                    { sites: "2", m: "$11.99", a: "$119.88", l: "$359.99" },
                    { sites: "5", m: "$22.99", a: "$215.88", l: "$649.99" },
                    { sites: "10", m: "$39.99", a: "$383.88", l: "$1,159.99" }
                  ].map((row) => (
                    <tr key={row.sites} className="border-t border-ink-100">
                      <td className="px-4 py-3 font-semibold text-ink-900">{row.sites}</td>
                      <td className="px-4 py-3 text-ink-700">{row.m}</td>
                      <td className="px-4 py-3 font-semibold text-ink-900">{row.a}</td>
                      <td className="px-4 py-3 text-ink-700">{row.l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 text-center">
              <FreemiusBuy className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 hover:opacity-95 transition">
                <Rocket className="h-4 w-4" />
                {tPricing("tiers.cta")}
              </FreemiusBuy>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-ink-500 max-w-xl mx-auto">
            {tPricing("note")}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.8),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.6),transparent_60%)]" />
            <div className="relative">
              <Star className="w-10 h-10 text-brand-400 mx-auto" />
              <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold text-white">
                {tCta("title")}
              </h2>
              <p className="mt-4 text-lg text-ink-200 max-w-xl mx-auto">{tCta("subtitle")}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink-900 font-semibold hover:bg-brand-100 transition"
                >
                  <Download className="w-5 h-5" />
                  {tCta("button")}
                </a>
                <a
                  href="https://doc.autorepai.com"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20 transition"
                >
                  {tCta("secondary")}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PricingCard({
  name,
  price,
  period,
  priceMonth,
  priceMonthPeriod,
  originalPrice,
  discount,
  desc,
  cta,
  features,
  highlighted,
  badge
}: {
  name: string;
  price: string;
  period: string;
  priceMonth?: string;
  priceMonthPeriod?: string;
  originalPrice?: string;
  discount?: string;
  desc: string;
  cta: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}) {
  return (
    <div
      className={`relative rounded-3xl p-8 border ${
        highlighted
          ? "border-ink-900 bg-ink-900 text-white shadow-2xl shadow-ink-900/20"
          : "border-ink-200 bg-white"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 text-white text-xs font-semibold">
          {badge}
        </span>
      )}
      <h3 className="font-display text-xl font-bold">{name}</h3>
      <p className={`mt-1 text-sm ${highlighted ? "text-ink-200" : "text-ink-600"}`}>{desc}</p>
      <div className="mt-6">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-5xl font-display font-bold">{price}</span>
          <span className={`text-sm ${highlighted ? "text-ink-400" : "text-ink-500"}`}>
            / {period}
          </span>
          {originalPrice && (
            <span
              className={`text-base line-through ${
                highlighted ? "text-ink-500" : "text-ink-400"
              }`}
            >
              {originalPrice}
            </span>
          )}
        </div>
        {priceMonth && (
          <div
            className={`mt-1.5 text-xs ${highlighted ? "text-ink-300" : "text-ink-500"}`}
          >
            {priceMonth}
            {priceMonthPeriod}
          </div>
        )}
        {discount && (
          <div
            className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
              highlighted ? "bg-brand-500/20 text-brand-300" : "bg-brand-50 text-brand-700"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            {discount}
          </div>
        )}
      </div>
      {highlighted ? (
        <FreemiusBuy className="mt-6 w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-white text-ink-900 hover:bg-brand-100 transition">
          <Rocket className="w-4 h-4" />
          {cta}
        </FreemiusBuy>
      ) : (
        <a
          href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
          target="_blank"
          rel="noopener"
          className="mt-6 w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-ink-900 text-white hover:bg-ink-800 transition"
        >
          <Download className="w-4 h-4" />
          {cta}
        </a>
      )}
      <ul className="mt-8 space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <CheckCircle2
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                highlighted ? "text-brand-400" : "text-brand-500"
              }`}
            />
            <span className={highlighted ? "text-ink-100" : "text-ink-700"}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
