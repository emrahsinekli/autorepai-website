"use client";

import { useState } from "react";
import { Loader2, Sparkles, Copy, Check } from "lucide-react";
import { Markdown } from "./Markdown";

export type DemoField = {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

/**
 * A live demo of the AI Forms module: the visitor fills the fields, our server
 * runs the prompt and streams back the result. Same idea you get inside
 * WordPress — here it runs on our key so you can try before installing.
 */
export function DemoTool({
  tool,
  fields,
  labels
}: {
  tool: string;
  fields: DemoField[];
  labels: {
    generate: string;
    working: string;
    result: string;
    copy: string;
    copied: string;
    errorRate: string;
    errorOffline: string;
    errorGeneric: string;
    disclaimer: string;
    exampleBadge: string;
  };
}) {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((f) => [f.name, f.type === "select" ? f.options?.[0] ?? "" : ""]))
  );
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const [isExample, setIsExample] = useState(false);

  const set = (n: string, v: string) => setValues((s) => ({ ...s, [n]: v }));

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool, fields: values })
      });
      const data = await res.json();
      if (res.status === 429) setErr(labels.errorRate);
      else if (res.status === 503) setErr(labels.errorOffline);
      else if (!res.ok) setErr(labels.errorGeneric);
      else {
        setIsExample(Boolean(data.example));
        setOut(data.text || "");
      }
    } catch {
      setErr(labels.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
      <form onSubmit={run} className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={`${tool}-${f.name}`} className="block text-sm font-semibold text-ink-800">
              {f.label} {f.required && <span className="text-brand-600">*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea
                id={`${tool}-${f.name}`}
                rows={4}
                required={f.required}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={(e) => set(f.name, e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            ) : f.type === "select" ? (
              <select
                id={`${tool}-${f.name}`}
                value={values[f.name]}
                onChange={(e) => set(f.name, e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={`${tool}-${f.name}`}
                type="text"
                required={f.required}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={(e) => set(f.name, e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            )}
          </div>
        ))}

        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:opacity-95 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {busy ? labels.working : labels.generate}
          </button>
          <span className="text-xs text-ink-400">{labels.disclaimer}</span>
        </div>
      </form>

      {err && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>
      )}

      {out && (
        <div className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <h4 className="flex items-center gap-2 text-sm font-bold text-ink-900">
              {labels.result}
              {isExample && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  {labels.exampleBadge}
                </span>
              )}
            </h4>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(out);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-xs font-medium text-ink-600 hover:border-brand-300"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? labels.copied : labels.copy}
            </button>
          </div>
          <div className="mt-2 max-h-[460px] overflow-auto rounded-xl border border-ink-100 bg-white p-5">
            <Markdown text={out} />
          </div>
        </div>
      )}
    </div>
  );
}
