import { getTranslations, setRequestLocale } from "next-intl/server";
import { CHANGELOG } from "@/data/changelog";
import { Sparkles, Wrench, Bug } from "lucide-react";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("changelog") };
}

const TAG_STYLE: Record<string, { cls: string; Icon: typeof Sparkles }> = {
  new: { cls: "bg-brand-100 text-brand-700", Icon: Sparkles },
  improved: { cls: "bg-blue-100 text-blue-700", Icon: Wrench },
  fixed: { cls: "bg-green-100 text-green-700", Icon: Bug }
};

export default async function ChangelogPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
          {t("changelog")}
        </h1>
        <p className="mt-4 text-lg text-ink-600">
          Auto RepAI — release notes.
        </p>

        <ol className="mt-12 relative border-l-2 border-ink-100 space-y-10">
          {CHANGELOG.map((entry) => {
            const tag = TAG_STYLE[entry.tag || "improved"];
            return (
              <li key={entry.version} className="relative pl-8">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 ring-4 ring-white" />
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-2xl font-bold">v{entry.version}</h2>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tag.cls}`}>
                    <tag.Icon className="w-3 h-3" />
                    {entry.tag}
                  </span>
                  <time className="text-sm text-ink-400" dateTime={entry.date}>
                    {entry.date}
                  </time>
                </div>
                <ul className="mt-3 space-y-2">
                  {entry.highlights.map((h, i) => (
                    <li key={i} className="text-ink-700 leading-relaxed flex gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
