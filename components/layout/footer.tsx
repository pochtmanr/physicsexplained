import { clsx } from "clsx";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { Logo } from "./logo";
import { SimnetiqLogo } from "./simnetiq-logo";
import chip from "./simnetiq-chip.module.css";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] rounded-[var(--radius-control)]";

// Quiet text link for the bottom row.
const TEXT_LINK = clsx(
  "nav-link inline-flex min-h-11 items-center font-mono text-xs text-[var(--color-fg-2)]",
  "transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-cyan)]",
  FOCUS,
);

const SOCIAL_LINK = clsx(
  "nav-link inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-fg-2)]",
  "transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-cyan)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
);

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

/**
 * Site footer. Its colours are the home sections' turned inside out: a sunken
 * outer card with a raised card inside it, so it reads as the end of the page
 * and not as one more section. The oversized site mark rising from the inner
 * card's bottom corner is decoration only.
 */
export async function Footer() {
  const [t, tHero] = await Promise.all([
    getTranslations("common.footer"),
    getTranslations("home.hero"),
  ]);

  const groups = [
    {
      title: t("information"),
      links: [
        { href: "/about", label: t("about") },
        { href: "/blog", label: t("blog") },
        { href: "/support", label: t("support") },
      ],
    },
    {
      title: t("tools"),
      links: [
        { href: "/app", label: t("app") },
        { href: "/connect", label: t("connect") },
        { href: "/teach", label: t("teach") },
      ],
    },
  ];

  const legal = [
    { href: "/privacy", label: t("privacyPolicy") },
    { href: "/terms", label: t("termsOfService") },
    { href: "/cookies", label: t("cookiePolicy") },
  ];

  return (
    <footer
      className={`${PAGE_SHELL} mt-10 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:mt-16 md:pb-[max(1rem,env(safe-area-inset-bottom))]`}
    >
      <div className="rounded-[var(--radius-shell)] border border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] bg-[var(--color-surface-2)] p-2 md:p-3">
        {/* Raised card: brand on one side, the site's own links on the other. */}
        <div className="relative isolate overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-1)] px-6 py-10 md:px-12 md:py-14 lg:min-h-[20rem] xl:px-16">
          {/* Only the top of the mark shows; the card's edge crops the rest. */}
          <Logo className="pointer-events-none absolute end-[-3rem] bottom-[-9rem] -z-10 h-[18rem] w-auto opacity-[0.08] md:end-[-2rem] md:bottom-[-14rem] md:h-[28rem] lg:end-8 lg:bottom-[-17rem] lg:h-[34rem]" />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div>
              <Link
                href="/"
                className={clsx("nav-link inline-flex items-center gap-2.5 font-display text-xl md:text-2xl", FOCUS)}
              >
                <Logo className="h-6 w-auto md:h-7" />
                <span>
                  <span className="font-semibold text-[var(--color-fg-0)]">Physics.</span>
                  <span className="font-semibold text-[var(--color-cyan)]">exp</span>
                </span>
              </Link>
              <p className="mt-5 max-w-[44ch] text-sm text-[var(--color-fg-1)] md:text-base">
                {tHero("subtitle")}
              </p>
              <div className="mt-6 -ms-3 flex items-center">
                {SOCIALS.map(({ href, label, path }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={SOCIAL_LINK}
                  >
                    <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <nav
              aria-label={t("navLabel")}
              className="grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-16 lg:shrink-0 xl:gap-x-24"
            >
              {groups.map(({ title, links }) => (
                <div key={title}>
                  <h2 className="mb-2 text-sm font-semibold text-[var(--color-fg-0)]">{title}</h2>
                  <ul>
                    {links.map(({ href, label }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className={clsx(
                            "nav-link inline-flex min-h-11 items-center py-1 text-sm leading-snug text-[var(--color-fg-1)] transition-colors hover:text-[var(--color-cyan)]",
                            FOCUS,
                          )}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Legal row, on the sunken outer card. */}
        <div className="flex flex-col gap-3 px-4 pt-3 pb-3 md:flex-row md:items-center md:justify-between md:gap-6 md:px-9 md:pt-4 md:pb-3 xl:px-13">
          <nav className="flex flex-wrap gap-x-5" aria-label={t("legalLabel")}>
            {legal.map(({ href, label }) => (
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

          {/* The maker's mark: Simnetiq blue, the company mark on a grey disc. */}
          <a
            href={`${SITE.company.url}/`}
            target="_blank"
            rel="noopener"
            className={clsx("nav-link self-start md:self-auto", chip.chip)}
          >
            <span className={chip.disc}>
              <SimnetiqLogo className={chip.mark} />
            </span>
            <span>&copy; {new Date().getFullYear()} {SITE.company.name}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
