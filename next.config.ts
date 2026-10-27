import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"]
  },
  /**
   * Addresses the old site used to serve. Search Console still reports them as
   * 404s because Google remembers them, and a 404 throws away whatever link
   * value they carry — a permanent redirect keeps it and lands the visitor on
   * the page they were actually looking for.
   */
  async redirects() {
    const WPORG = "https://wordpress.org/plugins/auto-repai-ai-content-generator/";
    const DOCS = "https://doc.aisitevolt.com";
    return [
      // The brand moved from Auto RepAI to AISiteVolt on 2026-08-15. The old
      // domain stays attached to this project purely to hand its traffic and
      // link value to the new one, path for path.
      //
      // Enabled by OLD_DOMAIN_REDIRECT so the switch cannot fire before
      // aisitevolt.com actually resolves — turning it on early would send every
      // visitor of the live site to a domain that answers nothing.
      ...(process.env.OLD_DOMAIN_REDIRECT?.trim() === "1"
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: "(www\\.)?autorepai\\.com" }],
              destination: "https://aisitevolt.com/:path*",
              permanent: true
            }
          ]
        : []),
      // www serves the whole site a second time and only a canonical tag tells
      // Google which one counts. One permanent redirect removes the duplicate
      // crawl entirely.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.aisitevolt.com" }],
        destination: "https://aisitevolt.com/:path*",
        permanent: true
      },
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/faq", destination: "/#faq", permanent: true },
      { source: "/documentation", destination: DOCS, permanent: true },
      { source: "/docs/:path+", destination: `${DOCS}/:path+`, permanent: true },
      { source: "/blog", destination: DOCS, permanent: true },
      { source: "/support", destination: "/about", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
      { source: "/download", destination: WPORG, permanent: true },
      { source: "/plugin", destination: WPORG, permanent: true },
      { source: "/wp", destination: WPORG, permanent: true },
      { source: "/buy", destination: "/#pricing", permanent: true },
      { source: "/trial", destination: "/#pricing", permanent: true },
      { source: "/ollama", destination: "/local-ai", permanent: true },
      { source: "/local-ai-wordpress", destination: "/local-ai", permanent: true }
    ];
  }
};

export default withNextIntl(nextConfig);
