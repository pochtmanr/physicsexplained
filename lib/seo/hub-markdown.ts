// Plain-Markdown versions of the pages that are lists or guides, not entries
// in the content table: a branch, the playgrounds and the connector. Served at /{path}.md by app/md/[...path] and linked from
// /llms.txt, so an assistant can go index → branch → article on small files.
// English only. Everything comes from the static registries: no database.

import { getBranch } from "@/lib/content/branches";
import { PLAYGROUND_PAGES } from "@/lib/content/playground-pages";
import { PLAYGROUND_LIST, getPlaygroundInfo } from "@/lib/content/playgrounds";
import { SITE } from "@/lib/seo/config";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";
import commonMessages from "@/messages/en/common.json";
import playMessages from "@/messages/en/play.json";

/** Address of a page's Markdown version. */
export function mdUrl(path: string): string {
  return `${SITE.buildUrl(path)}.md`;
}

function join(parts: readonly string[], path: string): string {
  return [...parts, `---\n\nSource: ${SITE.buildUrl(path)}`].join("\n\n") + "\n";
}

/** `/{branch}.md`: the branch's live articles in reading order, by module. Null for an unknown or unopened branch. */
export function branchMarkdown(slug: string): string | null {
  const branch = getBranch(slug);
  if (!branch || branch.status !== "live") return null;

  const parts = [
    `# ${toTitleCase(branch.title)}`,
    `> ${branch.subtitle}`,
    branch.description,
    `Each link opens the article as plain Markdown. Remove \`.md\` for the page with its interactive figures. All branches: ${SITE.buildUrl("/llms.txt")}`,
  ];
  for (const mod of [...branch.modules].sort((a, b) => a.index - b.index)) {
    const topics = branch.topics.filter((t) => t.module === mod.slug && t.status === "live");
    if (topics.length === 0) continue;
    parts.push(
      `## ${mod.title}`,
      topics.map((t) => `- [${toTitleCase(t.title)}](${mdUrl(`/${branch.slug}/${t.slug}`)}): ${t.subtitle}`).join("\n"),
    );
  }
  const playgrounds = PLAYGROUND_LIST.filter((p) => p.branch === branch.slug);
  if (playgrounds.length > 0) {
    parts.push("## Playgrounds", playgrounds.map((p) => playgroundLine(p.slug)).join("\n"));
  }
  return join(parts, `/${branch.slug}`);
}

function playgroundTitle(slug: string): string {
  const own = (playMessages as unknown as Record<string, { title?: string } | undefined>)[slug];
  return own?.title ?? slug;
}

function playgroundLine(slug: string): string {
  return `- [${playgroundTitle(slug)}](${mdUrl(`/play/${slug}`)}): ${PLAYGROUND_PAGES[slug].seoDescription.en}`;
}

/** One line for each playground, linking to its Markdown version. */
export function playgroundLines(): string[] {
  return PLAYGROUND_LIST.map((p) => playgroundLine(p.slug));
}

/** `/play.md`: the list of playgrounds. */
export function playgroundsMarkdown(): string {
  return join([`# ${playMessages.indexTitle} — ${SITE.name}`, playMessages.indexSubtitle, playgroundLines().join("\n")], "/play");
}

/** `/play/{slug}.md`: what a playground shows and how it works. */
export function playgroundMarkdown(slug: string): string | null {
  const info = getPlaygroundInfo(slug);
  const page = info && PLAYGROUND_PAGES[slug];
  if (!info || !page) return null;
  const { ui } = playMessages;
  const parts = [
    `# ${playgroundTitle(slug)}`,
    `> ${page.tagline.en}`,
    page.summary.en,
    `Open the simulation: ${SITE.buildUrl(`/play/${slug}/run`)}`,
    `## ${ui.howTitle}`,
    ...page.how.map((part) => `### ${part.title.en}\n\n${part.text.en}`),
    `## ${ui.controlsTitle}`,
    page.controls.map((line) => `- ${line.en}`).join("\n"),
  ];
  const topics = info.topics.flatMap((ref) => {
    const topic = getBranch(ref.branch)?.topics.find((t) => t.slug === ref.topic);
    return topic?.status === "live"
      ? [`- [${toTitleCase(topic.title)}](${mdUrl(`/${ref.branch}/${ref.topic}`)}): ${topic.subtitle}`]
      : [];
  });
  if (topics.length > 0) parts.push(`## ${ui.topicsTitle}`, topics.join("\n"));
  const terms = info.terms.filter((term) => isPublished("glossary", term.slug));
  if (terms.length > 0) {
    parts.push(`## ${ui.termsTitle}`, terms.map((term) => `- [${term.en}](${mdUrl(`/dictionary/${term.slug}`)})`).join("\n"));
  }
  parts.push(`## ${ui.faqTitle}`, ...page.faq.map((item) => `### ${item.q.en}\n\n${item.a.en}`));
  return join(parts, `/play/${slug}`);
}

/** `/connect.md`: what the connector does and how to add it, in the words of the page. */
export function connectMarkdown(): string {
  const t = commonMessages.pages.connect;
  const address = SITE.buildUrl("/api/mcp");
  const steps = (s: Record<"open" | "paste" | "use", { title: string; text: string }>) =>
    [s.open, s.paste, s.use].map((step, i) => `${i + 1}. ${step.title}. ${step.text}`).join("\n");
  return join(
    [
      `# ${t.title}`,
      t.intro,
      `${t.add.addressLabel}: \`${address}\``,
      `## ${t.what.title}`,
      t.what.intro,
      Object.values(t.what.items).map((item) => `- **${item.title}:** ${item.text}`).join("\n"),
      `## ${t.add.title}`,
      t.add.intro,
      `### ${t.add.claude.title}`,
      steps(t.add.claude.steps),
      `### ${t.add.chatgpt.title}`,
      steps(t.add.chatgpt.steps),
      `### ${t.add.agents.title}`,
      t.add.agents.text,
      `## ${t.tools.title}`,
      t.tools.intro,
      Object.entries(t.tools.items).map(([name, text]) => `- \`${name}\`: ${text}`).join("\n"),
      `## ${t.agent.title}`,
      t.agent.prompt.replace("{url}", address),
      `## ${t.privacy.title}`,
      Object.values(t.privacy.facts).map((fact) => `- **${fact.title}:** ${fact.text}`).join("\n"),
    ],
    "/connect",
  );
}

/** The Markdown of a list or guide page by its path, or null when the path is not one. */
export function hubMarkdown(path: readonly string[]): string | null {
  if (path.length === 2 && path[0] === "play") return playgroundMarkdown(path[1]);
  if (path.length !== 1) return null;
  if (path[0] === "play") return playgroundsMarkdown();
  if (path[0] === "connect") return connectMarkdown();
  return branchMarkdown(path[0]);
}
