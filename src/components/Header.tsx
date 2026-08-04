"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Menu,
  X,
  Download,
  ChevronDown,
  Sparkles,
  Wrench,
  Eye,
  Image as ImageIcon,
  Youtube,
  Workflow,
  ArrowRight
} from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const MENU_FEATURES = [
  { key: "contentGen", icon: Sparkles },
  { key: "autoRepair", icon: Wrench },
  { key: "aiVisibility", icon: Eye },
  { key: "imageGen", icon: ImageIcon },
  { key: "youtube", icon: Youtube },
  { key: "workflow", icon: Workflow }
] as const;

export function Header() {
  const t = useTranslations("nav");
  const tf = useTranslations("features");
  const [open, setOpen] = useState(false);
  const [featOpen, setFeatOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setFeatOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setFeatOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 glass border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100 transition"
            >
              {t("home")}
            </Link>

            {/* FEATURES DROPDOWN */}
            <div ref={ddRef} className="relative">
              <button
                type="button"
                aria-expanded={featOpen}
                aria-haspopup="true"
                onClick={() => setFeatOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  featOpen ? "text-ink-900 bg-ink-100" : "text-ink-600 hover:text-ink-900 hover:bg-ink-100"
                }`}
              >
                {t("features")}
                <ChevronDown className={`w-4 h-4 transition-transform ${featOpen ? "rotate-180" : ""}`} />
              </button>

              {featOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px]">
                  <div className="rounded-2xl border border-ink-100 bg-white shadow-2xl shadow-ink-900/10 p-3">
                    <div className="grid grid-cols-2 gap-1">
                      {MENU_FEATURES.map(({ key, icon: Icon }) => (
                        <Link
                          key={key}
                          href={`/features#${key}`}
                          onClick={() => setFeatOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-brand-50 transition"
                        >
                          <span className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 grid place-items-center group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white transition">
                            <Icon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink-900">
                              {tf(`${key}.title` as any)}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-ink-500 line-clamp-2">
                              {tf(`${key}.desc` as any)}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/features"
                      onClick={() => setFeatOpen(false)}
                      className="mt-2 flex items-center justify-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition"
                    >
                      {t("allFeatures")}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <a
              href="https://doc.autorepai.com"
              target="_blank"
              rel="noopener"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100 transition"
            >
              {t("docs")}
            </a>
            <Link
              href="/changelog"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100 transition"
            >
              {t("changelog")}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
              target="_blank"
              rel="noopener"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/40 transition"
            >
              <Download className="w-4 h-4" />
              {t("install")}
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? t("closeMenu") : t("openMenu")}
              className="md:hidden p-2 rounded-lg hover:bg-ink-100"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              {t("home")}
            </Link>
            <div className="px-3.5 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-ink-400">
              {t("features")}
            </div>
            {MENU_FEATURES.map(({ key, icon: Icon }) => (
              <Link
                key={key}
                href={`/features#${key}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm text-ink-700 hover:bg-ink-100"
              >
                <Icon className="w-4 h-4 text-brand-600" />
                {tf(`${key}.title` as any)}
              </Link>
            ))}
            <Link
              href="/features"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-brand-700 hover:bg-brand-50"
            >
              {t("allFeatures")} →
            </Link>
            <a
              href="https://doc.autorepai.com"
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              {t("docs")}
            </a>
            <Link
              href="/changelog"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              {t("changelog")}
            </Link>
            <a
              href="https://wordpress.org/plugins/auto-repai-ai-content-generator/"
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex items-center gap-1.5 justify-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              {t("install")}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
