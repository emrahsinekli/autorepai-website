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
  ArrowRight,
  MessageCircle,
  CalendarClock,
  ClipboardList,
  Accessibility,
  FileText,
  Award,
  TrendingUp,
  ShoppingBag,
  Database,
  Users,
  Link as LinkIcon,
  Rocket
} from "lucide-react";
import { FreemiusBuy } from "./FreemiusBuy";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useBodyScrollLock } from "@/lib/useBodyScrollLock";

/** Feature mega-menu, grouped by what the user is trying to get done. */
const MENU_GROUPS = [
  {
    key: "create",
    items: [
      { key: "contentGen", icon: Sparkles },
      { key: "imageGen", icon: ImageIcon },
      { key: "automations", icon: CalendarClock },
      { key: "youtube", icon: Youtube }
    ]
  },
  {
    key: "repair",
    items: [
      { key: "autoRepair", icon: Wrench },
      { key: "aiVisibility", icon: Eye },
      { key: "accessibility", icon: Accessibility },
      { key: "internalLinker", icon: LinkIcon }
    ]
  },
  {
    key: "visitors",
    items: [
      { key: "chatbot", icon: MessageCircle },
      { key: "aiForms", icon: ClipboardList },
      { key: "productAdvisor", icon: ShoppingBag },
      { key: "leads", icon: Users }
    ]
  },
  {
    key: "agency",
    items: [
      { key: "healthReport", icon: FileText },
      { key: "whiteLabelReports", icon: Award },
      { key: "geoTrend", icon: TrendingUp },
      { key: "knowledgeBase", icon: Database }
    ]
  }
];

const MENU_FEATURES = MENU_GROUPS.flatMap((g) => g.items);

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

  useBodyScrollLock(open);

  // The floating chat button would otherwise sit on top of the open drawer.
  useEffect(() => {
    if (open) document.body.setAttribute("data-nav-open", "");
    else document.body.removeAttribute("data-nav-open");
    return () => document.body.removeAttribute("data-nav-open");
  }, [open]);

  // Escape closes it, and growing past the md breakpoint makes the drawer
  // irrelevant — leaving it open would strand the scroll lock.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    const mq = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 glass border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden md:flex items-center gap-1">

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
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(92vw,940px)]">
                  <div className="rounded-2xl border border-ink-100 bg-white shadow-2xl shadow-ink-900/10 p-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-1">
                      {MENU_GROUPS.map((group) => (
                        <div key={group.key}>
                          <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-400">
                            {t(`menuGroups.${group.key}` as any)}
                          </div>
                          {group.items.map(({ key, icon: Icon }) => (
                            <Link
                              key={key}
                              href={`/features#${key}`}
                              onClick={() => setFeatOpen(false)}
                              className="group flex items-center gap-2.5 rounded-xl px-2 py-2 hover:bg-brand-50 transition"
                            >
                              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 grid place-items-center group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white transition">
                                <Icon className="w-[16px] h-[16px]" />
                              </span>
                              <span className="block text-sm font-semibold text-ink-800 leading-tight">
                                {tf(`${key}.title` as any)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-col sm:flex-row gap-2">
                      <Link
                        href="/features"
                        onClick={() => setFeatOpen(false)}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition"
                      >
                        {t("allFeatures")}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href="https://doc.aisitevolt.com"
                        target="_blank"
                        rel="noopener"
                        onClick={() => setFeatOpen(false)}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50 transition"
                      >
                        {t("docs")}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/connect"
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-brand-700 hover:text-brand-800 hover:bg-brand-50 transition"
            >
              {t("connect")}
            </Link>
            <a
              href="https://doc.aisitevolt.com"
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
            <FreemiusBuy className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-ink-200 text-ink-800 text-sm font-semibold hover:border-brand-300 hover:text-brand-700 transition">
              <Rocket className="w-4 h-4" />
              {t("getPro")}
            </FreemiusBuy>
            <FreemiusBuy
              plan="free"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/40 transition"
            >
              <Download className="w-4 h-4" />
              {t("install")}
            </FreemiusBuy>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? t("closeMenu") : t("openMenu")}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="md:hidden relative z-50 p-2 rounded-lg hover:bg-ink-100"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <>
            {/* The list is long enough to be taller than a phone screen. Kept in
                the normal flow it stretched the sticky header itself, so it is a
                fixed drawer under the bar with its own scroll instead. */}
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={() => setOpen(false)}
              className="md:hidden fixed inset-x-0 bottom-0 top-16 z-30 bg-ink-900/40 backdrop-blur-[2px]"
            />
            <div
              id="mobile-nav"
              className="md:hidden fixed inset-x-0 top-16 z-40 flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-ink-100 bg-white px-4 pb-4 shadow-xl"
              style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
            >

            <Link
              href="/connect"
              onClick={() => setOpen(false)}
              className="mx-1 mb-2 px-3.5 py-3 rounded-xl text-sm font-semibold text-white bg-ink-900 hover:bg-ink-800"
            >
              {t("connect")} →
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
            <Link
              href="/demos"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              {t("demos")}
            </Link>
            <a
              href="https://doc.aisitevolt.com"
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
            <FreemiusBuy
              plan="free"
              className="mt-2 inline-flex items-center gap-1.5 justify-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              {t("install")}
            </FreemiusBuy>
            <FreemiusBuy className="mt-1 inline-flex items-center gap-1.5 justify-center px-4 py-2.5 rounded-lg border border-ink-200 text-ink-800 text-sm font-semibold">
              <Rocket className="w-4 h-4" />
              {t("getPro")}
            </FreemiusBuy>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
