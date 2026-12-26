import clsx from "clsx";
import { getTranslations } from "next-intl/server";
import surface from "@/components/sections/surface.module.css";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Gamepad2,
  GitBranch,
  Plugs,
  Sigma,
  Sparkles,
  UserRound,
  type AppIcon,
} from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";

const LINKS: readonly { id: "branches" | "dictionary" | "equations" | "physicists" | "play"; href: string; icon: AppIcon }[] = [
  { id: "branches", href: "/branches", icon: GitBranch },
  { id: "dictionary", href: "/dictionary", icon: BookOpenText },
  { id: "equations", href: "/equations", icon: Sigma },
  { id: "physicists", href: "/physicists", icon: UserRound },
  { id: "play", href: "/play", icon: Gamepad2 },
];

const MORE: readonly { id: "app" | "connect"; href: string; icon: AppIcon }[] = [
  { id: "app", href: "/app", icon: Sparkles },
  { id: "connect", href: "/connect", icon: Plugs },
];

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50";

/**
 * The rest of the site from the dashboard: one thin row of tiles, then the
 * iPhone app and the connector for Claude and ChatGPT as two slim cards.
 */
export async function QuickLinks() {
  const t = await getTranslations("dashboard.home.links");
  return (
    <div className="flex flex-col gap-2">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {LINKS.map(({ id, href, icon: Icon }) => (
          <li key={id} className="last:col-span-2 sm:last:col-span-1">
            <Link
              href={href}
              className={clsx("nav-link group flex h-11 items-center gap-2.5 px-3", surface.card, FOCUS)}
            >
              <Icon size={16} aria-hidden="true" className="shrink-0 text-[var(--color-cyan)]" />
              <span className="min-w-0 flex-1 truncate text-sm text-[var(--color-fg-0)]">{t(id)}</span>
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="shrink-0 text-[var(--color-fg-3)] transition-colors group-hover:text-[var(--color-cyan)] rtl:-scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>

      <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {MORE.map(({ id, href, icon: Icon }) => (
          <li key={id}>
            <Link
              href={href}
              className={clsx("nav-link group flex h-full items-center gap-3 px-3 py-2.5", surface.card, FOCUS)}
            >
              <Icon size={18} aria-hidden="true" className="shrink-0 text-[var(--color-cyan)]" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-[var(--color-fg-0)]">{t(`${id}.title`)}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-[var(--color-fg-2)]">
                  {t(`${id}.text`)}
                </span>
              </span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="shrink-0 text-[var(--color-fg-3)] transition-colors group-hover:text-[var(--color-cyan)] rtl:-scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
