"use client";

import { useState } from "react";
import { CheckCircle2, Rocket, Sparkles, ShieldCheck } from "lucide-react";
import { FreemiusBuy } from "./FreemiusBuy";

/**
 * Interactive Professional pricing. Every number below is the real Freemius
 * price matrix (verified against the live checkout) — monthly first, with the
 * site count as a dropdown so the visitor never has to read a table.
 */

type Cycle = "monthly" | "annual" | "lifetime";

const MATRIX: Record<number, { monthly: number; annual: number; lifetime: number }> = {
  1: { monthly: 8.99, annual: 83.88, lifetime: 259.99 },
  2: { monthly: 11.99, annual: 119.88, lifetime: 359.99 },
  5: { monthly: 22.99, annual: 215.88, lifetime: 649.99 },
  10: { monthly: 39.99, annual: 383.88, lifetime: 1159.99 }
};

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function ProPricing({
  labels,
  features
}: {
  labels: {
    name: string;
    badge: string;
    desc: string;
    monthly: string;
    annual: string;
    lifetime: string;
    perMonth: string;
    perYear: string;
    once: string;
    sites: string;
    site: string;
    sitesPlural: string;
    save: string;
    billedAnnually: string;
    equivalent: string;
    cta: string;
    ctaLifetime: string;
    trialNote: string;
    guarantee: string;
  };
  features: string[];
}) {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [sites, setSites] = useState<number>(1);

  const row = MATRIX[sites];
  const price = row[cycle];
  const listAnnual = row.monthly * 12;
  const savePct = Math.round((1 - row.annual / listAnnual) * 100);

  const period = cycle === "monthly" ? labels.perMonth : cycle === "annual" ? labels.perYear : labels.once;

  return (
    <div className="relative rounded-3xl border border-ink-900 bg-ink-900 p-8 text-white shadow-2xl shadow-ink-900/20">
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-3 py-1 text-xs font-semibold">
        {labels.badge}
      </span>

      <h3 className="font-display text-xl font-bold">{labels.name}</h3>
      <p className="mt-1 text-sm text-ink-200">{labels.desc}</p>

      {/* Billing period */}
      <div className="mt-6 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1">
        {(["monthly", "annual", "lifetime"] as Cycle[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCycle(c)}
            className={`relative rounded-lg px-2 py-2 text-xs font-semibold transition ${
              cycle === c ? "bg-white text-ink-900 shadow" : "text-ink-200 hover:text-white"
            }`}
          >
            {labels[c]}
            {c === "annual" && cycle !== "annual" && (
              <span className="ml-1 rounded-full bg-brand-500/25 px-1.5 py-0.5 text-[10px] font-bold text-brand-200">
                -{savePct}%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Site count */}
      <label className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
        <span className="text-sm font-medium text-ink-200">{labels.sites}</span>
        <select
          value={sites}
          onChange={(e) => setSites(Number(e.target.value))}
          className="cursor-pointer rounded-lg border-0 bg-white/95 px-3 py-1.5 text-sm font-semibold text-ink-900 outline-none focus:ring-2 focus:ring-brand-400"
        >
          {Object.keys(MATRIX).map((n) => (
            <option key={n} value={n}>
              {n} {Number(n) === 1 ? labels.site : labels.sitesPlural}
            </option>
          ))}
        </select>
      </label>

      {/* Price */}
      <div className="mt-6">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-display text-5xl font-bold tabular-nums">{money(price)}</span>
          <span className="text-sm text-ink-400">{period}</span>
          {cycle === "annual" && (
            <span className="text-base text-ink-500 line-through">{money(listAnnual)}</span>
          )}
        </div>

        <div className="mt-2 min-h-[24px] text-xs text-ink-300">
          {cycle === "annual" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/20 px-2.5 py-1 font-semibold text-brand-200">
              <Sparkles className="h-3 w-3" />
              {labels.save.replace("%d", String(savePct))} · {labels.equivalent.replace("%s", money(row.annual / 12))}
            </span>
          )}
          {cycle === "monthly" && (
            <span>{labels.billedAnnually.replace("%s", money(row.annual))}</span>
          )}
          {cycle === "lifetime" && (
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              {labels.guarantee}
            </span>
          )}
        </div>
      </div>

      <FreemiusBuy
        licenses={sites}
        billingCycle={cycle}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-ink-900 transition hover:bg-brand-100"
      >
        <Rocket className="h-4 w-4" />
        {cycle === "lifetime" ? labels.ctaLifetime : labels.cta}
      </FreemiusBuy>

      {cycle !== "lifetime" && (
        <p className="mt-2 text-center text-[11px] text-ink-400">{labels.trialNote}</p>
      )}

      <ul className="mt-8 space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-400" />
            <span className={i === 0 ? "font-semibold" : "text-ink-200"}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
