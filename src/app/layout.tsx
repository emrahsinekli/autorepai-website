import type { Metadata, Viewport } from "next";
import "./globals.css";

/**
 * `viewport-fit=cover` is what makes env(safe-area-inset-*) report real values,
 * which the full-screen mobile sheets use to stay clear of the iPhone home
 * indicator and the notch.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aisitevolt.com"),
  title: {
    default: "AISiteVolt — AI Content Generator for WordPress",
    template: "%s · AISiteVolt"
  },
  description:
    "Generate blog posts, AI images, transcribe videos and audio, build chatbots and more — directly inside WordPress. Powered by OpenAI, Claude, Gemini and Cohere.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    apple: "/apple-touch-icon.png"
  },
  openGraph: {
    type: "website",
    siteName: "AISiteVolt",
    images: ["/og-image.png"]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"]
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
