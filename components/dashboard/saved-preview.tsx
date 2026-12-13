"use client";

import type { SavedCard } from "@/lib/saved/resolve";
import { SavedTile } from "./saved-list";

/** The latest few saved items, on the dashboard's first page. */
export function SavedPreview({ cards }: { cards: readonly SavedCard[] }) {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {cards.map((card) => (
        <li key={card.key}>
          <SavedTile card={card} />
        </li>
      ))}
    </ul>
  );
}
