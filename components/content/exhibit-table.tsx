import type { Locale } from "@/i18n/config";
import { cellText, type ExhibitTable as Table } from "@/lib/content/physicist-exhibits";

/** A table in a rounded well that scrolls sideways when it is too wide. */
export function ExhibitTable({ table, locale }: { table: Table; locale: Locale }) {
  return (
    <div className="not-prose mt-5 max-w-[var(--article-measure,60rem)] overflow-x-auto rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] px-2 py-1.5 [scrollbar-width:thin]">
      <table className="w-full">
        <thead>
          <tr>
            {table.header.map((cell, i) => (
              <th key={i} scope="col">{cell[locale]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}><bdi>{cellText(cell, locale)}</bdi></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
