# Physicist articles: the standard

What one finished physicist page contains, on the web (`/physicists/<slug>`) and in
the app, and how it is checked. Read it before upgrading a physicist. The table
of who is done is [`physicists-status.md`](physicists-status.md). The bar is the
one dictionary articles meet ([`dictionary-articles.md`](dictionary-articles.md)):
real history, real numbers and a source opened for every fact.

Models for formulas, tables and terms: `galileo-galilei` (a theorist and
observer) and `leon-foucault` (an experimenter), in
`lib/content/physicist-exhibits.data.ts`. On 2026-12-20 no physicist had exhibit
figures or links yet, and biographies ran 2 to 4 paragraphs (Newton 10). The
first upgraded pages become the models for those parts.

## Where each part lives

| Part | Where | Written how |
|---|---|---|
| Name, subtitle, biography paragraphs | `content_entries` row, `kind = 'physicist'`, one row per locale (`en`, `he`). `blocks` is the biography: `[{ "type": "paragraph", "inlines": ["…"] }, …]`; the page reads `inlines[0]` as plain text | SQL in `.claude/physicist-rows/<slug>.sql`, applied by the owner |
| Dates, nationality, contributions, works | The same row's `meta`: `born`, `died`, `nationality`, `contributions: string[]`, `majorWorks: { title, year, description }[]`. Leave `image`, `sameAs`, `shortName` and `relatedTopics` as they are | The same SQL file, with `jsonb_set` so other keys stay |
| Figures, formulas, table, links, terms | `lib/content/physicist-exhibits.data.ts`, the physicist's own entry; picture sizes and credits in `lib/content/physicist-figures.json` under `"<slug>/<file>"`; files in `public/images/physicists/<slug>/` | Edited in the repo |
| Portrait | `lib/content/physicist-portraits.json` plus `public/images/physicists/<slug>/portrait.avif`. The site's own originals are in `physicist-originals.ts` (storage bucket). To replace a low-res original, add the slug to `REPLACED` in `physicist-portraits.ts` | Edited in the repo |
| Related topics | `PHYSICISTS[].relatedTopics` in `lib/content/physicists.ts` | Only add real topic pages |

The app reads all of this through `GET /api/physicists/<slug>`
(`lib/physicists/client-payload.ts`, contracts §2.10) and the `content_entries`
row, so nothing extra is needed for iOS. Check the payload by reading it, not by
opening a simulator.

## What a finished page contains

1. **Biography, 5 to 8 paragraphs of real history**: early life and family, training
   and teachers, the work itself (what problem it solved and how), how it was received at
   the time (disputes and priority quarrels included), and its later influence. Concrete
   years, places and names. No list of praise, no "genius", no invented scenes or quotations.
2. **Contributions**: 4 to 7 short lines, each a thing they did, not an adjective.
3. **Major works** with years: the original publications (title in the original language
   with a gloss when it is not English), instruments built, experiments made. 3 to 8 entries,
   every one with a year.
4. **Figures, at least 2**: an instrument, a manuscript page, a title page, a plate from the
   original paper, or a diagram of the experiment. Each with title, caption, alt text (en and
   he), `beside` (`biography` or `formulas`) with the paragraph or formula index, `term` when a
   dictionary entry is about the thing shown, and a full credit. Not a second portrait.
5. **Formula cards** for the physics they are known for, each with an explanation in words and
   a `topic` link where a topic page derives it. Skip formulas for someone whose work was not
   mathematical (an instrument maker, say); say so in the status notes.
6. **A table of real numbers** where the work has them (Galileo's moons, Joule's equivalents,
   Foucault's pendulum periods). Modern values are labelled as modern. No table is better than
   a padded one.
7. **Links, at least 3**: museums holding their instruments, archives with their papers, the
   original publication (Gallica, Internet Archive, Biodiversity Heritage Library, the Royal
   Society, a national library). The Wikipedia and Wikidata links come from `sameAs` and do not count.
8. **Terms**: the dictionary entries for their discoveries and devices, most telling first, up to
   9. Every slug must exist in `lib/content/glossary.ts`.
9. **Portrait**: a likeness of this person (check the file description, the depicted person and
   the date on Commons), at least 500 px on its long side. A doubtful likeness gets a `note`.
10. **Hebrew** for every string in 1 to 8, written by hand: natural Hebrew, not word-for-word.
    Names as the Hebrew Wikipedia spells them. Formulas stay left to right.

## Facts and sources

Every date, number, quotation and "first" is checked against a source that was actually
opened: a museum or archive page, the original publication, a biography from a university or
society (MacTutor, the Royal Society's biographical memoirs, the Nobel site, the Galileo
Project, the Dictionary of Scientific Biography). Wikipedia may lead you to a source but is not
one. A fact that cannot be confirmed is left out. List the sources in the status row's notes.

## Pictures

Wikimedia Commons or another free source (public domain, CC0, CC BY, CC BY-SA). Record the
author or "Unknown artist, <date>", the licence exactly, the licence URL for CC, the source page,
and `modified` ("Cropped") when you crop. `tests/content/physicist-media.test.ts` checks that the
file exists, its size matches the JSON, the credit has no HTML, the licence is one it knows, and
no file or credit is left unused. Convert to AVIF (`sharp` or `avifenc`), at most 1600 px on the
long side. The Commons API rate-limits: about one request a second.

## The SQL file

`.claude/physicist-rows/<slug>.sql`, one transaction, both locales:

```sql
begin;
update content_entries
set blocks = '[{"type":"paragraph","inlines":["…"]}, …]'::jsonb,
    meta = jsonb_set(jsonb_set(meta, '{contributions}', '["…"]'::jsonb),
                     '{majorWorks}', '[{"title":"…","year":"1610","description":"…"}]'::jsonb),
    updated_at = now()
where kind = 'physicist' and slug = '<slug>' and locale = 'en';
-- the same for locale = 'he'; if the he row does not exist, an insert with the en row's
-- title replaced by the Hebrew name, subtitle in Hebrew and the same meta keys
commit;
```

Escape single quotes by doubling them. Never run the file: the owner applies it.

**Seeded physicists.** About 70 physicists also have an entry in `content/seeds/*.json`
(`bio`, `contributions`, `majorWorks`; Hebrew in a `.he.json` companion where one exists).
`pnpm content:publish-seeds` upserts those rows, so it would undo the SQL. For a seeded
physicist, update the seed entry too, with the same text (`bio` is the paragraphs joined by a
blank line). Edit only that one entry, with exact-match edits.

## Checks

- `npx vitest run tests/content/physicist-media.test.ts` (pictures, credits, formulas render with
  KaTeX, topic links exist, table rows match the header, terms exist).
- `npx tsc --noEmit`.
- The SQL file parses as JSON where it holds JSON (`jq` on each literal, or read it back).
