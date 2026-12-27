import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { PLAYGROUND_LIST } from "@/lib/content/playgrounds";

const DIR = "supabase/migrations";

it("the database accepts ratings of exactly the playgrounds that exist", () => {
  // The newest migration that sets the constraint is the one in force.
  const lists = readdirSync(DIR)
    .sort()
    .flatMap((file) => {
      const sql = readFileSync(`${DIR}/${file}`, "utf8");
      const list = /add constraint playground_ratings_known_slug check \(playground_slug in \(([^)]*)\)/.exec(sql)?.[1];
      return list ? [[...list.matchAll(/'([^']+)'/g)].map((m) => m[1])] : [];
    });
  expect(
    lists.at(-1)?.sort(),
    "A playground was added or removed: write a new migration that replaces playground_ratings_known_slug, and apply it before the release.",
  ).toEqual(PLAYGROUND_LIST.map((p) => p.slug).sort());
});
