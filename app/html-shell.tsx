import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { getDirection } from "@/i18n/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Code only (`<code>`, `<pre>`, `font-code`). Labels, eyebrows and readouts
// that use `font-mono` are set in Inter: see --font-mono in globals.css.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  preload: false,
});

const archiveGrotesk = localFont({
  src: "./fonts/archive-grotesk.otf",
  variable: "--font-display",
  display: "swap",
});

// Runs before hydration to prevent a flash of the wrong theme. The storage key
// and the two chrome colours mirror lib/theme.ts.
const noFlashScript = `(function(){try{var t=localStorage.getItem('physics-theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);if(t==='light'){var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content','#FAFBFD');}}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

/**
 * The document shell. Rendered by the locale layout (and the root not-found
 * page) with the locale passed in, never read from the request: reading it
 * from headers in the root layout made every page render per request.
 */
export function HtmlShell({ locale, children }: { locale: string; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} ${archiveGrotesk.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Browser chrome follows the site theme, not the OS: the script below
            and applyTheme() in lib/theme.ts keep it in step. */}
        <meta name="theme-color" content="#1A1D24" />
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
