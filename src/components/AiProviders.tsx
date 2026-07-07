import { Type, ImageIcon } from "lucide-react";

/**
 * Supported AI providers & models, shown with each provider's brand icon.
 * Model names and provider names are proper nouns and are intentionally not
 * translated. Bring-your-own-key — Auto RepAI never proxies or stores requests.
 */

type Cap = "text" | "image";

type Provider = {
  name: string;
  color: string;
  caps: Cap[];
  models: string[];
  note?: string;
  icon: React.ReactNode;
};

/* --- Brand glyphs (inline SVG, white on the provider's brand colour) --- */

const OpenAIIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M21.55 10.05a5.42 5.42 0 0 0-.47-4.45 5.49 5.49 0 0 0-5.9-2.63A5.42 5.42 0 0 0 11.07 1a5.49 5.49 0 0 0-5.23 3.8A5.42 5.42 0 0 0 2.2 7.42a5.49 5.49 0 0 0 .68 6.43 5.42 5.42 0 0 0 .47 4.45 5.49 5.49 0 0 0 5.9 2.63A5.42 5.42 0 0 0 12.93 23a5.49 5.49 0 0 0 5.24-3.81 5.42 5.42 0 0 0 3.63-2.63 5.49 5.49 0 0 0-.25-6.51zM12.93 21.5a4.07 4.07 0 0 1-2.61-.94l3.86-2.23a.63.63 0 0 0 .32-.55v-5.44l1.63.94v4.51a4.08 4.08 0 0 1-3.2 3.71zM5.1 17.1a4.06 4.06 0 0 1-.49-2.74l3.86 2.23a.63.63 0 0 0 .64 0l4.71-2.72v1.89l-4.06 2.34a4.08 4.08 0 0 1-4.66-.99zM4.09 8.4a4.06 4.06 0 0 1 2.12-1.78v4.55a.63.63 0 0 0 .32.55l4.71 2.72-1.63.94-4.06-2.34A4.08 4.08 0 0 1 4.09 8.4zm12.9 3 -4.71-2.72 1.63-.94 4.06 2.34a4.07 4.07 0 0 1-.63 7.35v-4.55a.64.64 0 0 0-.35-.48zm1.62-2.44-3.86-2.23a.63.63 0 0 0-.64 0L11.4 9.45V7.56l4.06-2.34a4.07 4.07 0 0 1 6.05 4.22 4.09 4.09 0 0 1-2.9 3.05zM10.51 12.4l-1.63-.94V6.95a4.07 4.07 0 0 1 6.68-3.12l-3.86 2.23a.63.63 0 0 0-.32.55zm.89-1.91L13.5 9.28l2.1 1.21v2.42l-2.1 1.21-2.1-1.21z" />
  </svg>
);

const ClaudeIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M12 2.2c.35 0 .64.24.72.57l1.2 4.9 3.53-3.6a.75.75 0 0 1 1.08 1.04l-3.54 3.6 4.85 1.18a.75.75 0 0 1-.02 1.46l-4.86 1.1 3.54 3.6a.75.75 0 0 1-1.08 1.04l-3.53-3.6-1.2 4.9a.75.75 0 0 1-1.46 0l-1.2-4.9-3.53 3.6a.75.75 0 0 1-1.08-1.04l3.54-3.6-4.86-1.1a.75.75 0 0 1-.02-1.46l4.85-1.18-3.54-3.6a.75.75 0 0 1 1.08-1.04l3.53 3.6 1.2-4.9A.75.75 0 0 1 12 2.2z" />
  </svg>
);

const GeminiIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M12 2c.3 5.1 4.9 9.7 10 10-5.1.3-9.7 4.9-10 10-.3-5.1-4.9-9.7-10-10 5.1-.3 9.7-4.9 10-10z" />
  </svg>
);

const DeepSeekIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M21 6.2c-.5.4-1 .9-1.6 1.2-.5-1.6-1.7-2.9-3.3-3.4.2.6.2 1.2.1 1.8C15.4 4.4 13.8 3.6 12 3.6c-3.8 0-6.5 2.7-7.4 5.2-.7-.2-1.4-.6-1.9-1.2.1 1.2.7 2.3 1.6 3-.4 0-.9-.1-1.3-.3.1 1.5 1.2 2.8 2.6 3.2-.4.1-.9.2-1.3.1.5 1.4 1.9 2.4 3.4 2.5C7.6 20 5.6 20.6 3.6 20.4c1.6 1 3.5 1.6 5.5 1.6 6.3 0 9.8-5.2 9.8-9.8v-.4c.7-.5 1.3-1.1 1.7-1.9-.6.3-1.3.5-2 .6.7-.4 1.3-1.1 1.6-1.9-.7.4-1.4.7-2.2.9zM10.7 12.4a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
  </svg>
);

const OpenRouterIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
    <path d="M3 7h5l3 5 3-5h5" />
    <path d="M17 4l4 3-4 3" />
    <path d="M3 17h5l3-5" />
    <path d="M17 14l4 3-4 3" />
  </svg>
);

const StabilityIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M8.3 20.6c-1.7 0-3.3-.4-4.6-1.1l.9-2.9c1.1.6 2.6 1.1 4 1.1 1.4 0 2.1-.5 2.1-1.3 0-2.4-6.6-1.2-6.6-6 0-2.4 2-4.2 5.4-4.2 1.6 0 3.1.4 4.2 1l-.9 2.8c-1.1-.6-2.3-.9-3.4-.9-1.4 0-1.9.5-1.9 1.2 0 2.3 6.6 1 6.6 5.9 0 2.6-2.1 4.5-5.3 4.5zM16.9 6a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8z" />
  </svg>
);

const ReplicateIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M3 3h18v3.2H8.6V21H3V3zm0 5.9h18v3.2H8.6V21H3V8.9zm0 5.9h18V18H8.6v3H3v-6.2z" opacity=".9" />
  </svg>
);

const LeonardoIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M12 2 2 8.5 12 15l10-6.5L12 2zm-8 9.5L12 17l8-5.5V15L12 20l-8-5v-3.5z" />
  </svg>
);

const PROVIDERS: Provider[] = [
  {
    name: "OpenAI",
    color: "#10a37f",
    caps: ["text", "image"],
    models: ["GPT-5.5", "GPT-5.4", "GPT-4o", "GPT-4o mini", "GPT Image 2", "GPT Image 1"],
    note: "Free tier included",
    icon: OpenAIIcon
  },
  {
    name: "Anthropic Claude",
    color: "#d97757",
    caps: ["text"],
    models: ["Claude Opus 4.8", "Claude Sonnet 5", "Claude Haiku 4.5"],
    icon: ClaudeIcon
  },
  {
    name: "Google Gemini",
    color: "#1a73e8",
    caps: ["text", "image"],
    models: ["Gemini 3.5 Flash", "Gemini 3.1 Pro", "Gemini 3 Pro Image"],
    icon: GeminiIcon
  },
  {
    name: "DeepSeek",
    color: "#4d6bfe",
    caps: ["text"],
    models: ["DeepSeek V3.2", "DeepSeek R1"],
    icon: DeepSeekIcon
  },
  {
    name: "OpenRouter",
    color: "#64748b",
    caps: ["text"],
    models: ["100+ models via one key"],
    note: "Llama, Mistral, Qwen & more",
    icon: OpenRouterIcon
  },
  {
    name: "Stability AI",
    color: "#9333ea",
    caps: ["image"],
    models: ["Stable Diffusion 4 Ultra", "SD 3.5 Large"],
    icon: StabilityIcon
  },
  {
    name: "Replicate",
    color: "#111827",
    caps: ["image"],
    models: ["Flux 2 Max", "Flux 2 Pro"],
    icon: ReplicateIcon
  },
  {
    name: "Leonardo AI",
    color: "#7c3aed",
    caps: ["image"],
    models: ["Phoenix 2.0"],
    icon: LeonardoIcon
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
              {p.icon}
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
