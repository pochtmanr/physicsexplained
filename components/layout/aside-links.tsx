import clsx from "clsx";
import Link from "next/link";
import { User, Layers, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import surface from "@/components/sections/surface.module.css";

type AsideLinkType = "physicist" | "topic" | "term";

export interface AsideLink {
  type: AsideLinkType;
  label: string;
  sublabel?: string;
  href: string;
}

const SECTION_ICONS: Record<AsideLinkType, LucideIcon> = {
  physicist: User,
  topic: Layers,
  term: BookOpen,
};

const TYPE_ORDER: AsideLinkType[] = ["physicist", "topic", "term"];

export async function AsideLinks({
  links,
  footer,
}: {
  links: AsideLink[];
  footer?: React.ReactNode;
}) {
  const t = await getTranslations("common.aside");
  const sectionTitles: Record<AsideLinkType, string> = {
    physicist: t("physicists"),
    topic: t("topics"),
    term: t("terms"),
  };

  const grouped = TYPE_ORDER.map((type) => ({
    type,
    items: links.filter((l) => l.type === type),
  })).filter((g) => g.items.length > 0);

  if (grouped.length === 0 && !footer) return null;

  return (
    <nav
      className={clsx(
        surface.tray,
        "no-scrollbar sticky top-[calc(var(--nav-offset)+1rem)] max-h-[calc(100dvh-var(--nav-offset)-2rem)] space-y-2 overflow-y-auto p-2",
        "transition-[top] duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
      )}
    >
      {grouped.map((group) => {
        const Icon = SECTION_ICONS[group.type];
        return (
          <div key={group.type} className={clsx(surface.card, "p-1.5")}>
            <h3 className="flex items-center gap-1.5 px-2.5 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
              <Icon aria-hidden="true" size={12} strokeWidth={1.5} />
              {sectionTitles[group.type]}
            </h3>
            <ul>
              {group.items.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-3 rounded-[calc(var(--radius-tile)-4px)] px-2.5 py-2 outline-none transition-colors duration-[var(--duration-fast)] ease-out hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm leading-tight text-[var(--color-fg-1)] transition-colors group-hover:text-[var(--color-cyan)]">
                        {link.label}
                      </span>
                      {link.sublabel && (
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
                          {link.sublabel}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xs text-[var(--color-fg-3)] opacity-0 transition-[opacity,color] group-hover:text-[var(--color-cyan)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none rtl:-scale-x-100"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {footer}
    </nav>
  );
}
