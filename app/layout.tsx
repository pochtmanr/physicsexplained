import "./globals.css";
import type { Viewport } from "next";
import { SITE } from "@/lib/seo/config";

export const metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: `${SITE.name} — visual physics explainers`,
    template: `%s — ${SITE.name}`,
  },
  applicationName: SITE.name,
  description: SITE.tagline,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      // Google wants a square icon whose side is a multiple of 48 px.
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — visual physics explainers`,
    description: SITE.tagline,
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.tagline,
    images: [SITE.defaultOgImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the page paint under the notch and home indicator; the chrome that
  // sits on an edge pads itself with env(safe-area-inset-*).
  viewportFit: "cover",
  // theme-color is rendered in app/html-shell.tsx so it can follow the site
  // theme rather than the OS colour scheme.
};

// The <html> shell lives in app/html-shell.tsx and is rendered by the locale
// layout, which knows the locale from the URL. Keeping it out of here lets the
// pages under [locale] be prerendered.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
