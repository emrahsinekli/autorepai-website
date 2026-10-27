/**
 * Site-wide structured data.
 *
 * Everything here has to be true and checkable against the live product: search
 * engines and AI assistants treat it as fact, so a stale price is worse than no
 * markup. Ratings are deliberately absent — the plugin has no reviews yet, and
 * an invented aggregateRating is both a schema violation and a lie.
 */

const WPORG = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";
const SITE = "https://aisitevolt.com";

/** The real Freemius tiers, mirrored from the pricing selector. */
const TIERS: [number, string, string][] = [
  [1, "8.99", "83.88"],
  [2, "11.99", "119.88"],
  [5, "22.99", "215.88"],
  [10, "39.99", "383.88"]
];

export function StructuredData() {
  const offers = [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "USD",
      url: WPORG,
      description:
        "The complete free plugin: content generation, content repair, GEO scoring, llms.txt, accessibility scanning and local AI support. No usage caps."
    },
    ...TIERS.flatMap(([sites, monthly, yearly]) => [
      {
        "@type": "Offer",
        name: `Professional — ${sites} site${sites > 1 ? "s" : ""}, monthly`,
        price: monthly,
        priceCurrency: "USD",
        url: `${SITE}/#pricing`
      },
      {
        "@type": "Offer",
        name: `Professional — ${sites} site${sites > 1 ? "s" : ""}, annual`,
        price: yearly,
        priceCurrency: "USD",
        url: `${SITE}/#pricing`
      }
    ])
  ];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/#software`,
        name: "AISiteVolt",
        alternateName: "AISiteVolt - AI Content, GEO, llms.txt & Local AI (Ollama)",
        operatingSystem: "WordPress 5.8+",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "WordPress Plugin",
        softwareRequirements: "WordPress 5.8 or later, PHP 7.4 or later",
        description:
          "WordPress plugin that generates content, repairs existing posts, scores and improves visibility in AI answers (GEO), generates llms.txt, and can run entirely on a local model such as Ollama. Uses the site owner's own API key — no per-word credits.",
        featureList: [
          "AI content generation with your own OpenAI key",
          "Repair of existing posts with a before/after preview",
          "AI visibility (GEO) scoring for ChatGPT, Perplexity and Gemini",
          "llms.txt generator",
          "Accessibility scanning against WCAG and the European Accessibility Act",
          "WooCommerce product content scanning",
          "AI image generation",
          "Local AI server support (Ollama, LM Studio, vLLM, LiteLLM)"
        ],
        url: SITE,
        downloadUrl: WPORG,
        installUrl: WPORG,
        license: "https://www.gnu.org/licenses/gpl-2.0.html",
        isAccessibleForFree: true,
        offers,
        publisher: { "@id": `${SITE}/#org` }
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#org`,
        name: "AISiteVolt",
        url: SITE,
        logo: `${SITE}/logo.png`,
        email: "support@aisitevolt.com",
        sameAs: [WPORG, "https://doc.aisitevolt.com"]
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "AISiteVolt",
        publisher: { "@id": `${SITE}/#org` },
        inLanguage: ["en", "tr", "es", "fr", "de", "pt", "ja", "zh", "ar", "ru"]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
