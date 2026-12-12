import { User, BookOpen, Sparkles, Gamepad2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { NavBranchMenu } from "./nav-branch-menu";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

import { SearchTrigger } from "@/components/search/search-trigger";
import { SearchCommand } from "@/components/search/search-command";
import { buttonVariants } from "@/components/ui/button";

// A nav key that is a square icon until there is room for its label (xl).
const sectionLinkClass = buttonVariants({
  variant: "ghost",
  size: "sm",
  className: "nav-link max-xl:w-8 max-xl:px-0",
});

/**
 * Site nav. Four tiers, widest last:
 *   < 768     logo · search · menu
 *   768–899   logo · search · theme · Ask · menu
 *   900–1279  every destination as an icon key (no menu button)
 *   1280+     the same keys with their labels
 * The menu button and its drawer live in MobileNav and stop at 900px.
 */
export async function Nav() {
  const t = await getTranslations("common.nav");

  const sections = [
    { href: "/physicists", label: t("physicists"), Icon: User },
    { href: "/dictionary", label: t("dictionary"), Icon: BookOpen },
    { href: "/play", label: t("play"), Icon: Gamepad2 },
  ] as const;

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--color-fg-4)]/40 bg-[var(--color-bg-0)]">
      <div className="mx-auto flex h-[var(--nav-h)] w-full max-w-[1920px] items-center justify-between gap-4 px-6 md:px-8">
        <div className="flex min-w-0 items-center">
          <Link
            href="/"
            aria-label={t("homeAriaLabel")}
            className="nav-link inline-flex items-center gap-1 font-display text-base leading-none tracking-tight whitespace-nowrap md:text-lg"
          >
            <Logo className="h-4 w-auto md:h-5" />
            <div>
              <span className="text-[var(--color-fg-0)]">Physics.</span>
              <span className="text-[var(--color-cyan)]">explained</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:gap-3">
          <div className="hidden items-center gap-2 min-[900px]:flex xl:gap-3">
            <NavBranchMenu />
            {sections.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                aria-label={label}
                title={label}
                className={sectionLinkClass}
              >
                <Icon aria-hidden="true" size={14} strokeWidth={1.5} />
                <span className="hidden xl:inline">{label}</span>
              </Link>
            ))}
          </div>

          <div className="max-[359px]:hidden">
            <SearchTrigger />
          </div>
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <div className="hidden md:block">
            <Link
              href="/ask"
              className={buttonVariants({
                variant: "primary",
                size: "sm",
                className: "nav-link",
              })}
            >
              <Sparkles aria-hidden="true" size={14} strokeWidth={1.5} />
              <span>{t("ask")}</span>
            </Link>
          </div>

          <MobileNav />
        </div>
      </div>
      <SearchCommand />
    </nav>
  );
}
