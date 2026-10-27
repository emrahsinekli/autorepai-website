import { Type, ImageIcon } from "lucide-react";
import { BrandMark } from "./BrandLogos";

/**
 * Supported AI providers & models, shown with each provider's real brand mark.
 * Model names and provider names are proper nouns and are intentionally not
 * translated. Bring-your-own-key — AISiteVolt never proxies or stores requests.
 */

type Cap = "text" | "image";

type Provider = {
  name: string;
  brand: string;
  color: string;
  caps: Cap[];
  models: string[];
  note?: string;
};

const PROVIDERS: Provider[] = [
  {
    name: "OpenAI",
    brand: "openai",
    color: "#10a37f",
    caps: ["text", "image"],
    models: ["GPT-5.5", "GPT-5.4", "GPT-4o", "GPT-4o mini", "GPT Image 2", "GPT Image 1"],
    note: "Included in the free plugin"
  },
  {
    name: "Anthropic Claude",
    brand: "claude",
    color: "#d97757",
    caps: ["text"],
    models: ["Claude Opus 4.8", "Claude Sonnet 5", "Claude Haiku 4.5"]
  },
  {
    name: "Google Gemini",
    brand: "gemini",
    color: "#8e75b2",
    caps: ["text", "image"],
    models: ["Gemini 3.5 Flash", "Gemini 3.1 Pro", "Gemini 3 Pro Image"]
  },
  {
    name: "DeepSeek",
    brand: "deepseek",
    color: "#4d6bfe",
    caps: ["text"],
    models: ["DeepSeek V3.2", "DeepSeek R1"]
  },
  {
    name: "OpenRouter",
    brand: "openrouter",
    color: "#64748b",
    caps: ["text"],
    models: ["100+ models via one key"],
    note: "Llama, Mistral, Qwen & more"
  },
  {
    name: "Stability AI",
    brand: "stability",
    color: "#330066",
    caps: ["image"],
    models: ["Stable Diffusion 4 Ultra", "SD 3.5 Large"]
  },
  {
    name: "Replicate",
    brand: "replicate",
    color: "#111827",
    caps: ["image"],
    models: ["Flux 2 Max", "Flux 2 Pro"]
  },
  {
    name: "Leonardo AI",
    brand: "leonardo",
    color: "#7c3aed",
    caps: ["image"],
    models: ["Phoenix 2.0"]
  }
];

function CapBadge({ cap }: { cap: Cap }) {
  const isText = cap === "text";
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-600">
      {isText ? <Type className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
      {isText ? "Text" : "Image"}
    </span>
  );
}

export function AiProviders() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {PROVIDERS.map((p) => (
        <div
          key={p.name}
          className="group rounded-2xl border border-ink-100 bg-white p-6 transition hover:border-brand-300 hover:shadow-lg hover:shadow-ink-900/5"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: p.color }}
            >
              <BrandMark brand={p.brand} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-ink-900">{p.name}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                {p.caps.map((c) => (
                  <CapBadge key={c} cap={c} />
                ))}
                {p.note && (
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700">
                    {p.note}
                  </span>
                )}
              </div>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.models.map((m) => (
              <li
                key={m}
                className="rounded-lg border border-ink-100 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-700"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
