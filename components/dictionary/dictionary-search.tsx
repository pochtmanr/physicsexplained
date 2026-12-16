"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SearchField } from "@/components/ui/search-field";

interface Props {
  /** The search the page was rendered with (`?q=`). */
  initialQuery: string;
  /** The category chip in force, kept when the search changes. */
  category: string | null;
  label: string;
  placeholder: string;
  clearLabel: string;
}

/**
 * Search box for the dictionary. A plain GET form, so it works without JS and
 * the URL can be shared; with JS the results follow the typing (debounced) and
 * the page resets to 1.
 */
export function DictionarySearch({ initialQuery, category, label, placeholder, clearLabel }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [, start] = useTransition();
  // The search the URL already shows. The list is only reloaded when the
  // typed text differs from it, so coming back to page 4 with the Back button
  // (or a second effect run in development) never resets the page to 1.
  const applied = useRef(initialQuery.trim());

  useEffect(() => {
    applied.current = initialQuery.trim();
  }, [initialQuery]);

  useEffect(() => {
    const q = query.trim();
    if (q === applied.current) return;
    const id = window.setTimeout(() => {
      applied.current = q;
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (q) params.set("q", q);
      const qs = params.toString();
      start(() => router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false }));
    }, 250);
    return () => window.clearTimeout(id);
  }, [query, category, pathname, router]);

  return (
    <form
      role="search"
      action={pathname}
      method="get"
      onSubmit={(e) => e.preventDefault()}
      className="px-1 pt-2 md:px-0 md:pt-3"
    >
      {category ? <input type="hidden" name="category" value={category} /> : null}
      <SearchField
        name="q"
        label={label}
        clearLabel={clearLabel}
        placeholder={placeholder}
        value={query}
        onValueChange={setQuery}
        className="w-full md:max-w-md"
      />
    </form>
  );
}
