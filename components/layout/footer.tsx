import { GitBranch, User, BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { FULL_BLEED } from "@/lib/layout";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { buttonVariants } from "@/components/ui/button";
import { SUPPORT_PRODUCTS } from "@/components/support/products";
import { SITE } from "@/lib/seo/config";
import { CookieSettingsButton } from "@/components/cookie-consent";

const navLinkClass = buttonVariants({
  variant: "ghost",
  size: "cta-row",
  className: "nav-link",
});

// Quiet text link for the bottom rows: readable at rest, cyan on hover, and
// padded so each one is a full-height touch target without looking bigger.
const TEXT_LINK =
  "nav-link inline-flex min-h-11 items-center font-mono text-xs text-[var(--color-fg-2)] " +
  "transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-cyan)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] rounded-[var(--radius-control)]";

const SOCIAL_LINK =
  "nav-link inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] " +
  "text-[var(--color-fg-2)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-cyan)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

const SOCIALS = [
  {
    href: "https://www.linkedin.com/in/romanpochtman/",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    href: "https://x.com/RPochtman",
    label: "X (Twitter)",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    href: "https://github.com/pochtmanr/physicsexplained",
    label: "GitHub",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 013-.405c1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
] as const;

export async function Footer() {
  const t = await getTranslations("common.footer");

  const NAV_LINKS = [
    { href: "/#branches", label: t("branches"), icon: GitBranch },
    { href: "/physicists", label: t("physicists"), icon: User },
    { href: "/dictionary", label: t("dictionary"), icon: BookOpen },
  ] as const;

  const LEGAL_LINKS = [
    { href: "/privacy", label: t("privacyPolicy") },
    { href: "/terms", label: t("termsOfService") },
    { href: "/cookies", label: t("cookiePolicy") },
  ] as const;

  return (
    <footer className="mt-8 border-t border-[var(--color-fg-4)]/40 md:mt-12">
      <div
        className={`${FULL_BLEED} pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:pt-16 md:pb-[max(2.5rem,env(safe-area-inset-bottom))]`}
      >
        {/* Brand · links · newsletter. One column on phones, brand above a
            two-column row on tablets, three columns from lg. */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1fr_auto_minmax(0,24rem)] lg:gap-16">
          <div className="flex items-center justify-between gap-4 md:col-span-2 lg:col-span-1 lg:flex-col lg:items-start lg:justify-start">
            <Link
              href="/"
              className="nav-link inline-flex items-center gap-2.5 font-display text-xl"
            >
              <Logo className="h-6 w-auto" />
              <div>
                <span className="font-semibold text-[var(--color-fg-0)]">
                  Physics.
                </span>
                <span className="font-semibold text-[var(--color-cyan)]">
                  explained
                </span>
              </div>
            </Link>

            <div className="-me-3 flex items-center lg:-ms-3 lg:me-0">
              {SOCIALS.map(({ href, label, path }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={SOCIAL_LINK}
                >
                  <svg
                    aria-hidden="true"
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav
            className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:content-start md:gap-3 lg:flex-col lg:flex-nowrap"
            aria-label={t("navLabel")}
          >
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className={navLinkClass}>
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {label}
              </Link>
            ))}
          </nav>

          <NewsletterForm />
        </div>

        {/* Sibling products by the same studio */}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 border-t border-[var(--color-fg-4)]/40 pt-4 font-mono text-xs text-[var(--color-fg-3)] md:mt-12 md:pt-6">
          <span className="w-full py-2 sm:w-auto">
            {t("moreFrom", { company: "Simnetiq" })}
          </span>
          {SUPPORT_PRODUCTS.map((product) => (
            <a
              key={product.key}
              href={product.links.web}
              target="_blank"
              rel="noopener"
              className={TEXT_LINK}
            >
              {product.name} — {t(`products.${product.key}`)}
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-fg-4)]/40 pt-4 md:flex-row md:items-center md:justify-between md:gap-6">
          <nav className="flex flex-wrap gap-x-5" aria-label={t("legalLabel")}>
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className={TEXT_LINK}>
                {label}
              </Link>
            ))}
            {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
              <CookieSettingsButton
                label={t("cookieSettings")}
                className={`${TEXT_LINK} cursor-pointer`}
              />
            ) : null}
            {/* Plain-text index for AI agents (llmstxt.org). */}
            <a href="/llms.txt" className={TEXT_LINK}>
              llms.txt
            </a>
          </nav>

          <div className="font-mono text-xs text-[var(--color-fg-3)]">
            <div>
              &copy; 2026{" "}
              <a
                href={`${SITE.company.url}/`}
                target="_blank"
                rel="noopener"
                className="nav-link text-[var(--color-fg-2)] transition-colors hover:text-[var(--color-cyan)]"
              >
                {SITE.company.name}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
