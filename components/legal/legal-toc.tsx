"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  title: string;
}

/**
 * The page's numbered sections, with the one being read highlighted. The
 * highlight follows the last section whose heading has passed the top third
 * of the screen.
 */
export function LegalToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = items.find((item) => visible.has(item.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <ol className="relative space-y-0.5 border-s border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)]">
        {items.map((item, i) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                onClick={() => setActive(item.id)}
                className={clsx(
                  "-ms-px flex gap-2.5 border-s-2 py-1.5 ps-3 pe-2 text-[13px] leading-snug outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none",
                  current
                    ? "border-[var(--color-cyan)] text-[var(--color-fg-0)]"
                    : "border-transparent text-[var(--color-fg-2)] hover:text-[var(--color-fg-0)]",
                )}
              >
                <span
                  className={clsx(
                    "shrink-0 tabular-nums",
                    current ? "text-[var(--color-cyan)]" : "text-[var(--color-fg-3)]",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
