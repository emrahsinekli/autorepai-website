import { getTranslations, setRequestLocale } from "next-intl/server";
import { DemoTool, type DemoField } from "@/components/DemoTool";
import { FreemiusBuy } from "@/components/FreemiusBuy";
import { Sparkles, Rocket, Download } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "demos" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function DemosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("demos");
  const tc = await getTranslations("cta");

  const labels = {
    generate: t("run"),
    working: t("working"),
    result: t("result"),
    copy: t("copy"),
    copied: t("copied"),
    errorRate: t("errorRate"),
    errorOffline: t("errorOffline"),
    errorGeneric: t("errorGeneric"),
    disclaimer: t("disclaimer"),
    exampleBadge: t("exampleBadge")
  };

  const tools: { id: string; title: string; desc: string; fields: DemoField[] }[] = [
    {
      id: "blog-brief",
      title: t("blogBrief.title"),
      desc: t("blogBrief.desc"),
      fields: [
        { name: "topic", label: t("f.topic"), placeholder: t("blogBrief.phTopic"), required: true },
        { name: "audience", label: t("f.audience"), placeholder: t("blogBrief.phAudience"), required: true },
        { name: "goal", label: t("f.goal"), type: "select", options: [t("opt.educate"), t("opt.convert"), t("opt.rank")] },
        { name: "tone", label: t("f.tone"), type: "select", options: [t("opt.practical"), t("opt.friendly"), t("opt.formal")] },
        { name: "keywords", label: t("f.keywords"), placeholder: t("blogBrief.phKeywords") }
      ]
    },
    {
      id: "product-copy",
      title: t("productCopy.title"),
      desc: t("productCopy.desc"),
      fields: [
        { name: "product", label: t("f.product"), placeholder: t("productCopy.phProduct"), required: true },
        { name: "benefits", label: t("f.benefits"), placeholder: t("productCopy.phBenefits"), type: "textarea", required: true },
        { name: "audience", label: t("f.audience"), placeholder: t("productCopy.phAudience") },
        { name: "tone", label: t("f.tone"), type: "select", options: [t("opt.practical"), t("opt.friendly"), t("opt.premium")] }
      ]
    },
    {
      id: "support-reply",
      title: t("supportReply.title"),
      desc: t("supportReply.desc"),
      fields: [
        { name: "message", label: t("f.message"), placeholder: t("supportReply.phMessage"), type: "textarea", required: true },
        { name: "context", label: t("f.context"), placeholder: t("supportReply.phContext"), required: true },
        { name: "next", label: t("f.next"), placeholder: t("supportReply.phNext") },
        { name: "tone", label: t("f.tone"), type: "select", options: [t("opt.friendly"), t("opt.practical"), t("opt.formal")] }
      ]
    },
    {
      id: "seo-snippet",
      title: t("seoSnippet.title"),
      desc: t("seoSnippet.desc"),
      fields: [
        { name: "page", label: t("f.page"), placeholder: t("seoSnippet.phPage"), required: true },
        { name: "keyword", label: t("f.keyword"), placeholder: t("seoSnippet.phKeyword"), required: true },
        { name: "audience", label: t("f.audience"), placeholder: t("seoSnippet.phAudience") }
      ]
    }
  ];

  return (
    <>
      <section className="relative py-16 lg:py-20 noise">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/60 to-transparent -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-600">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            {t("badge")}
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-display font-bold tracking-tight">
            <span className="gradient-text">{t("title")}</span>
          </h1>
          <p className="mt-4 text-lg text-ink-600">{t("subtitle")}</p>
          <p className="mt-3 text-sm text-ink-500">{t("note")}</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {tools.map((tool) => (
            <div key={tool.id} id={tool.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold">{tool.title}</h2>
              <p className="mt-1 mb-4 text-ink-600">{tool.desc}</p>
              <DemoTool tool={tool.id} fields={tool.fields} labels={labels} />
            </div>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-ink-900 to-ink-800 p-10 text-center">
            <h2 className="text-3xl font-display font-bold text-white">{t("ctaTitle")}</h2>
            <p className="mt-3 text-ink-200">{t("ctaBody")}</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <FreemiusBuy
                plan="free"
                className="inline-flex items-center gap-2 justify-center rounded-xl bg-white px-6 py-3.5 font-semibold text-ink-900 transition hover:bg-brand-100"
              >
                <Download className="h-5 w-5" />
                {tc("button")}
              </FreemiusBuy>
              <FreemiusBuy className="inline-flex items-center gap-2 justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20">
                <Rocket className="h-4 w-4" />
                {t("ctaPro")}
              </FreemiusBuy>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
