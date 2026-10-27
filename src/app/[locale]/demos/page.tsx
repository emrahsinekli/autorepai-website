import { getTranslations, setRequestLocale } from "next-intl/server";
import { DemoTool, type DemoField } from "@/components/DemoTool";
import { FreemiusBuy } from "@/components/FreemiusBuy";
import { ChatDemo } from "@/components/ChatDemo";
import { Link } from "@/i18n/routing";
import { Sparkles, Rocket, Download, ClipboardList, MessageCircle, ArrowRight } from "lucide-react";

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
  const tChat = await getTranslations("chat");

  const chatLabels = {
    open: tChat("open"),
    title: tChat("title"),
    subtitle: tChat("subtitle"),
    greeting: tChat("greeting"),
    placeholder: tChat("placeholder"),
    send: tChat("send"),
    errorRate: tChat("errorRate"),
    errorOffline: tChat("errorOffline"),
    errorGeneric: tChat("errorGeneric"),
    footer: tChat("footer"),
    suggestions: tChat.raw("suggestions") as string[],
    online: tChat("online"),
    reset: tChat("reset"),
    typing: tChat("typing"),
    hint: tChat("hint")
  };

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

      {/* MODULE 1 — AI CHATBOT */}
      <section id="chatbot" className="scroll-mt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/25">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-bold">{t("modChatbot.title")}</h2>
                <span className="rounded-full bg-gradient-to-r from-brand-500 to-purple-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                  Pro
                </span>
              </div>
              <p className="mt-0.5 text-ink-600">{t("modChatbot.desc")}</p>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <ChatDemo labels={chatLabels} />
            <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-500">
                {t("modChatbot.whatTitle")}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                {(t.raw("modChatbot.points") as string[]).map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-500" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/features#chatbot"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 min-h-[44px] py-2 hover:text-brand-800"
              >
                {t("modChatbot.more")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 2 — AI FORMS */}
      <section id="ai-forms" className="scroll-mt-24 border-t border-ink-100 bg-ink-50/40 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/25">
              <ClipboardList className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-bold">{t("modForms.title")}</h2>
                <span className="rounded-full bg-gradient-to-r from-brand-500 to-purple-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                  Pro
                </span>
              </div>
              <p className="mt-0.5 text-ink-600">{t("modForms.desc")}</p>
            </div>
          </div>

          <div className="space-y-10">
            {tools.map((tool) => (
              <div key={tool.id} id={tool.id} className="scroll-mt-24">
                <h3 className="font-display text-xl font-bold">{tool.title}</h3>
                <p className="mt-1 mb-4 text-sm text-ink-600">{tool.desc}</p>
                <DemoTool tool={tool.id} fields={tool.fields} labels={labels} />
              </div>
            ))}
          </div>

          <Link
            href="/features#aiForms"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 min-h-[44px] py-2 hover:text-brand-800"
          >
            {t("modForms.more")}
            <ArrowRight className="h-4 w-4" />
          </Link>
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
