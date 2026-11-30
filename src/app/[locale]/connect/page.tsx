import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download, Terminal, AlertCircle, Link2 } from "lucide-react";
import { BrandMark } from "@/components/BrandLogos";

const SITE = "https://aisitevolt.com";
const WP_URL = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";
const EXAMPLE = "https://yourblog.com/wp-json/aisitevolt/v1/mcp";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "v3.connectPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: locale === "en" ? `${SITE}/connect` : `${SITE}/${locale}/connect` },
    openGraph: { title: t("metaTitle"), description: t("metaDescription") }
  };
}

const TERMINAL = [
  { name: "Claude Code", code: `claude mcp add --transport http aisitevolt ${EXAMPLE}\n# then type /mcp in Claude Code and choose Authenticate` },
  { name: "Codex", code: `codex mcp add aisitevolt --url ${EXAMPLE}\ncodex mcp login aisitevolt` },
  {
    name: "Gemini CLI",
    code: `// ~/.gemini/settings.json\n{\n  "mcpServers": {\n    "aisitevolt": { "httpUrl": "${EXAMPLE}" }\n  }\n}\n// then run /mcp auth aisitevolt`
  },
  {
    name: "Cursor",
    code: `// ~/.cursor/mcp.json\n{\n  "mcpServers": {\n    "aisitevolt": { "url": "${EXAMPLE}" }\n  }\n}`
  }
];

export default async function ConnectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("v3.connectPage");

  const Steps = ({ items }: { items: string[] }) => (
    <ol className="mt-4 space-y-2.5">
      {items.map((s, i) => (
        <li key={s} className="flex gap-3 text-sm text-ink-700 leading-relaxed">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-700 text-xs font-bold grid place-items-center">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <section className="relative overflow-hidden noise">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-ink-50 -z-10" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">{t("subtitle")}</p>
          <a
            href={WP_URL}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ink-900 text-white font-semibold hover:bg-ink-800 transition"
          >
            <Download className="w-5 h-5" />
            WordPress.org
          </a>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-2xl border-2 border-brand-300 bg-white p-6">
            <h2 className="font-display font-bold text-lg inline-flex items-center gap-2">
              <Link2 className="w-5 h-5 text-brand-600" />
              {t("addressTitle")}
            </h2>
            <code className="mt-3 block rounded-lg bg-ink-50 border border-ink-200 px-4 py-3 text-sm break-all">{EXAMPLE}</code>
            <p className="mt-3 text-sm text-ink-600">{t("addressDesc")}</p>
          </div>

          <div id="claude" className="rounded-2xl border border-ink-100 bg-white p-6">
            <h2 className="font-display font-bold text-xl inline-flex items-center gap-2.5">
              <BrandMark brand="claude" className="w-6 h-6" colored />
              {t("claude.title")}
            </h2>
            <Steps items={t.raw("claude.steps") as string[]} />
            <p className="mt-4 text-sm text-ink-500 leading-relaxed">{t("claude.note")}</p>
          </div>

          <div id="chatgpt" className="rounded-2xl border border-ink-100 bg-white p-6">
            <h2 className="font-display font-bold text-xl inline-flex items-center gap-2.5">
              <BrandMark brand="openai" className="w-6 h-6" colored />
              {t("chatgpt.title")}
            </h2>
            <Steps items={t.raw("chatgpt.steps") as string[]} />
            <p className="mt-4 text-sm text-ink-500 leading-relaxed">{t("chatgpt.note")}</p>
          </div>

          <div id="terminal" className="rounded-2xl border border-ink-100 bg-white p-6">
            <h2 className="font-display font-bold text-xl inline-flex items-center gap-2.5">
              <Terminal className="w-6 h-6 text-ink-800" />
              {t("terminal.title")}
            </h2>
            <p className="mt-2 text-sm text-ink-600">{t("terminal.desc")}</p>
            <div className="mt-4 space-y-4">
              {TERMINAL.map((x) => (
                <div key={x.name}>
                  <div className="text-xs font-bold uppercase tracking-wider text-ink-500">{x.name}</div>
                  <pre className="mt-1.5 rounded-lg bg-ink-900 text-ink-100 text-xs p-4 overflow-x-auto whitespace-pre">{x.code}</pre>
                </div>
              ))}
            </div>
          </div>

          <div id="troubleshooting" className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
            <h2 className="font-display font-bold text-xl inline-flex items-center gap-2.5">
              <AlertCircle className="w-6 h-6 text-amber-600" />
              {t("trouble.title")}
            </h2>
            <ul className="mt-4 space-y-2.5 list-disc pl-5 text-sm text-ink-700 leading-relaxed">
              {(t.raw("trouble.items") as string[]).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
