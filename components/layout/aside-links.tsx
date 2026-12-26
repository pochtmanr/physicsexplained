import clsx from "clsx";
import Link from "next/link";
import { User, Layers, BookOpen, ArrowRight, Link2 } from "@/components/ui/icons";
import type { AppIcon } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import surface from "@/components/sections/surface.module.css";
import { getPortrait, initials } from "@/lib/content/physicist-portraits";

type AsideLinkType = "physicist" | "topic" | "term";

export interface AsideLink {
  type: AsideLinkType;
  label: string;
  sublabel?: string;
  href: string;
}

const SECTION_ICONS: Record<AsideLinkType, AppIcon> = {
  physicist: User,
  topic: Layers,
  term: BookOpen,
};

/**
 * What a row starts with, so the three kinds read apart at a glance: a
 * physicist's round portrait (initials without one), a square icon tile for a
 * topic (cyan) and for a term (amber).
 */
function AsideMark({ link }: { link: AsideLink }) {
  if (link.type === "physicist") {
    const portrait = getPortrait(link.href.split("/").filter(Boolean).pop() ?? "");
    return (
      <span
        aria-hidden="true"
        className="inline-flex size-5 shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[8px] font-medium leading-none text-[var(--color-fg-2)]"
      >
        {portrait ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={portrait.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: `${portrait.focusX}% ${portrait.focusY}%` }}
            className="size-full object-cover"
          />
        ) : (
          initials(link.label)
        )}
      </span>
    );
  }
  const Icon = SECTION_ICONS[link.type];
  const tone = link.type === "topic" ? "var(--color-cyan)" : "var(--color-amber)";
  return (
    <span
      aria-hidden="true"
      style={{ color: tone, background: `color-mix(in srgb, ${tone} 12%, var(--color-surface-2))` }}
      className="inline-flex size-5 shrink-0 items-center justify-center rounded-md"
    >
      <Icon size={12} />
    </span>
  );
}

/** A group's rows: columns at the article's foot, one list in the side rail. */
export const ROWS = "grid grid-cols-1 gap-x-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-1";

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
        // Beside the article (from `xl`): a sticky rail that scrolls on its own.
        // Narrower it is the "Related" section at the article's foot, where
        // each group's rows run in two or three columns.
        "no-scrollbar space-y-2 p-2",
        "xl:sticky xl:top-[calc(var(--nav-offset)+1rem)] xl:max-h-[calc(100dvh-var(--nav-offset)-2rem)] xl:overflow-y-auto",
        "transition-[top] duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
      )}
    >
      <h2 className="flex items-center gap-2 px-3 pt-2.5 pb-1 text-base text-[var(--color-fg-0)] xl:hidden">
        <Link2 aria-hidden="true" size={16} className="text-[var(--color-cyan)]" />
        {t("related")}
      </h2>
      {grouped.map((group) => {
        const Icon = SECTION_ICONS[group.type];
        return (
          <div key={group.type} className={clsx(surface.card, "p-1.5")}>
            <h3 className="flex items-center gap-1.5 px-2.5 pt-2 pb-1.5 ui-eyebrow text-[10px] text-[var(--color-fg-3)]">
              <Icon aria-hidden="true" size={12} />
              {sectionTitles[group.type]}
            </h3>
            <ul className={ROWS}>
              {group.items.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    title={link.label}
                    className="group flex items-center gap-2.5 rounded-[calc(var(--radius-tile)-4px)] px-2.5 py-2 outline-none transition-colors duration-[var(--duration-fast)] ease-out hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
                  >
                    <AsideMark link={link} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm leading-tight text-[var(--color-fg-1)]">
                        {link.label}
                      </span>
                      {link.sublabel && (
                        <span className="mt-0.5 block truncate ui-eyebrow text-[10px] text-[var(--color-fg-3)]">
                          {link.sublabel}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xs text-[var(--color-fg-3)] opacity-0 transition-[opacity,color] group-hover:text-[var(--color-cyan)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none rtl:-scale-x-100"
                    >
                      <ArrowRight size={12} />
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
