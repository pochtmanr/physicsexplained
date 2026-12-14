/** Links to other sites, each with its publisher. */
export function SourceLinks({
  links,
}: {
  links: readonly { url: string; label: string; publisher: string }[];
}) {
  return (
    <ul className="not-prose max-w-[var(--article-measure,72ch)] divide-y divide-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]">
      {links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="nav-link group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-3"
          >
            <span className="text-[var(--color-fg-0)] underline decoration-[var(--color-fg-4)] underline-offset-[3px] transition-colors group-hover:text-[var(--color-cyan)] group-hover:decoration-[var(--color-cyan)] motion-reduce:transition-none">
              <bdi>{link.label}</bdi>
            </span>
            <span className="text-sm text-[var(--color-fg-3)]">
              <bdi>{link.publisher}</bdi>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
