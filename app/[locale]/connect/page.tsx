import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "katex/dist/katex.min.css";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { CapabilityCards, type Capability } from "@/components/connect/capability-cards";
import { ConnectionCheck } from "@/components/connect/connection-check";
import { CopyButton } from "@/components/connect/copy-button";
import { LiveFigurePreview } from "@/components/connect/live-figure";
import { RangeExplorer } from "@/components/connect/range-explorer";
import {
  EquationPreview,
  GraphPreview,
  LessonPreview,
  SearchPreview,
  SolvePreview,
  TimelinePreview,
} from "@/components/connect/previews";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Badge } from "@/components/ui/badge";
import { ChatGptMark, ClaudeMark } from "@/components/ui/assistant-marks";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpenText,
  Calculator,
  CalendarDays,
  ChartSpline,
  Clock,
  Gauge,
  GraduationCap,
  Link2,
  Lock,
  Mail,
  MessageCircleQuestion,
  Play,
  Plugs,
  Robot,
  Search,
  Settings,
  ShieldCheck,
  Sigma,
  Terminal,
  UserRound,
  type AppIcon,
} from "@/components/ui/icons";
import { exampleCards } from "@/lib/mcp/examples";
import { SITE } from "@/lib/seo/config";
import { mdUrl } from "@/lib/seo/hub-markdown";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common.pages.connect" });
  return buildPageMetadata({
    path: "/connect",
    locale,
    title: t("title"),
    description: t("description"),
    // The colocated opengraph-image.tsx supplies the image.
    defaultImage: false,
    // The Markdown version is in English only.
    markdownUrl: locale === "en" ? mdUrl("/connect") : undefined,
  });
}

// Cards and grids may shrink below their content: a long address or command
// then scrolls inside its own box and never widens the page.
const CARD = clsx(surface.card, "min-w-0 p-5 md:p-6");
const GRID = "grid grid-cols-[minmax(0,1fr)] gap-2 md:gap-3";
const CARD_TITLE = "text-base font-semibold text-[var(--color-fg-0)]";
const CARD_TEXT = "text-sm leading-relaxed text-[var(--color-fg-1)]";
/** The round well an icon sits in at the top of a card. */
const WELL = "inline-flex items-center justify-center rounded-full bg-[var(--color-surface-2)]";
const ICON_WELL = clsx(WELL, "size-10 text-[var(--color-cyan)]");
/** The smaller well beside a heading or a step. */
const ICON_WELL_SM = clsx(WELL, "size-9 shrink-0 text-[var(--color-cyan)]");

/**
 * What the connector does. Each card opens a pop-up; `links` are the pages of
 * the site it points to, labelled by `what.items.<key>.more.links.<a|b|c>`.
 */
const WHAT: readonly { key: string; icon: AppIcon; wide?: string; links: readonly string[] }[] = [
  { key: "read", icon: Search, links: ["/dictionary", "/equations", "/physicists"] },
  { key: "equation", icon: Sigma, links: ["/equations/projectile-range", "/equations"] },
  {
    key: "solve",
    icon: Calculator,
    links: ["/equations/projectile-range", "/classical-mechanics/vectors-and-projectile-motion"],
  },
  { key: "plot", icon: ChartSpline, links: ["/classical-mechanics/damped-and-driven-oscillations"] },
  { key: "timeline", icon: CalendarDays, links: ["/physicists/emmy-noether", "/physicists"] },
  {
    key: "figure",
    icon: Play,
    wide: "lg:col-span-2",
    links: ["/classical-mechanics/oscillators-everywhere", "/play"],
  },
  { key: "lesson", icon: GraduationCap, wide: "sm:col-span-2 lg:col-span-1", links: ["/relativity/time-dilation", "/teach"] },
];
const LINK_KEYS = ["a", "b", "c"] as const;

/** The three steps of adding the connector to an assistant, in order. */
const ADD_STEPS: readonly { key: "open" | "paste" | "use"; icon: AppIcon }[] = [
  { key: "open", icon: Settings },
  { key: "paste", icon: Link2 },
  { key: "use", icon: MessageCircleQuestion },
];

/** How a question travels, for a reader who has never added a connector. */
const FLOW: readonly { key: "you" | "assistant" | "site"; icon: AppIcon }[] = [
  { key: "you", icon: UserRound },
  { key: "assistant", icon: Robot },
  { key: "site", icon: BookOpenText },
];

const ASK: readonly { key: string; icon: AppIcon }[] = [
  { key: "range", icon: Sigma },
  { key: "plot", icon: ChartSpline },
  { key: "timeline", icon: CalendarDays },
  { key: "figure", icon: Play },
  { key: "constant", icon: Gauge },
  { key: "lesson", icon: GraduationCap },
  { key: "read", icon: BookOpenText },
  { key: "compare", icon: ChartSpline },
  { key: "term", icon: Search },
];

/** The server's tools (lib/mcp/server.ts), by what they are for. */
const TOOL_GROUPS: readonly { key: string; icon: AppIcon; tools: readonly string[]; card?: boolean }[] = [
  {
    key: "read",
    icon: Search,
    tools: ["search", "fetch", "list_topics", "get_article", "get_term", "get_physicist", "get_lesson_outline"],
  },
  { key: "show", icon: Sigma, tools: ["show_equation", "plot_function", "show_timeline", "show_figure", "show_examples"], card: true },
  { key: "compute", icon: Calculator, tools: ["solve_equation", "get_constant"] },
];

const FACTS: readonly { key: string; icon: AppIcon }[] = [
  { key: "signin", icon: Lock },
  { key: "sees", icon: ShieldCheck },
  { key: "stored", icon: Clock },
  { key: "limit", icon: Gauge },
];

/** The two assistants the connector is listed for, each linking to its own site. */
const ASSISTANTS = [
  { name: "Claude", href: "https://claude.ai", Mark: ClaudeMark },
  { name: "ChatGPT", href: "https://chatgpt.com", Mark: ChatGptMark },
] as const;

const SERVER_NAME = "physics-explained";

/** A command, an address or a prompt in a sunken block, with its copy chip. Always left-to-right. */
function CodeBlock({
  label,
  text,
  copyLabel,
  copiedLabel,
  note,
  wrap = false,
  dir = "ltr",
}: {
  label: string;
  /** One line under the block saying where the text goes. */
  note?: string;
  text: string;
  copyLabel: string;
  copiedLabel: string;
  /** Wrap long lines (prose) where a command would scroll. */
  wrap?: boolean;
  dir?: "ltr" | "rtl";
}) {
  return (
    <figure className="max-w-full min-w-0 overflow-hidden rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)]">
      <figcaption className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
        <span className="min-w-0 text-xs font-medium text-[var(--color-fg-2)]">{label}</span>
        <CopyButton text={text} label={copyLabel} copiedLabel={copiedLabel} />
      </figcaption>
      <pre
        dir={dir}
        className={clsx(
          "px-4 pb-4 font-mono text-[13px] leading-relaxed text-[var(--color-fg-0)]",
          // A command scrolls inside the block; prose wraps.
          wrap ? "whitespace-pre-wrap break-words" : "max-w-full overflow-x-auto",
          note ? "pb-3" : null,
        )}
      >
        {text}
      </pre>
      {note ? (
        <p className="border-t border-[color-mix(in_srgb,var(--color-fg-4)_50%,transparent)] px-4 py-2.5 text-xs leading-relaxed text-[var(--color-fg-2)]">
          {note}
        </p>
      ) : null}
    </figure>
  );
}

/** One step of adding the connector: its icon and number, what to do, and what that means. */
function Step({ index, icon: Icon, title, text }: { index: number; icon: AppIcon; title: string; text: string }) {
  return (
    <li className="flex gap-3">
      <span className="relative shrink-0">
        <span className={ICON_WELL_SM}>
          <Icon aria-hidden="true" size={18} />
        </span>
        <span
          aria-hidden="true"
          className="absolute -end-1 -top-1 inline-flex size-[1.125rem] items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-raised)] text-[10px] font-medium tabular-nums text-[var(--color-fg-1)]"
        >
          {index}
        </span>
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-sm font-medium text-[var(--color-fg-0)]">{title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-[var(--color-fg-2)]">{text}</p>
      </div>
    </li>
  );
}

/** One use of the connector: the question, a working preview, what comes back, where from, what next. */
function Showcase({
  title,
  prompt,
  answer,
  followUp,
  source,
  labels,
  children,
}: {
  title: string;
  prompt: string;
  answer: string;
  followUp: string;
  source: { href: string; label: string };
  labels: { ask: string; answer: string; then: string; source: string; copy: string; copied: string };
  children: React.ReactNode;
}) {
  return (
    <section className={clsx(CARD, "flex flex-col gap-4")}>
      <h3 className={CARD_TITLE}>{title}</h3>
      <div className="flex items-start justify-between gap-3 rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] py-3 ps-4 pe-2">
        <p className="min-w-0 text-sm leading-relaxed text-[var(--color-fg-0)]">
          <span className="block text-xs font-medium text-[var(--color-fg-2)]">{labels.ask}</span>
          {prompt}
        </p>
        <CopyButton text={prompt} label={labels.copy} copiedLabel={labels.copied} />
      </div>
      <div className="min-w-0">{children}</div>
      <dl className="mt-auto flex flex-col gap-2 text-sm leading-relaxed text-[var(--color-fg-1)]">
        <div>
          <dt className="text-xs font-medium text-[var(--color-fg-2)]">{labels.answer}</dt>
          <dd>{answer}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[var(--color-fg-2)]">{labels.then}</dt>
          <dd>{followUp}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[var(--color-fg-2)]">{labels.source}</dt>
          <dd>
            <Link href={source.href} className="text-[var(--color-cyan)] underline-offset-4 hover:underline">
              {source.label}
            </Link>
          </dd>
        </div>
      </dl>
    </section>
  );
}

/**
 * The connector's public documentation: what it does, how to add it to an
 * assistant, what to ask, what it receives. The Claude and ChatGPT
 * directories link here.
 */
export default async function ConnectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common.pages.connect");

  const address = SITE.buildUrl("/api/mcp");
  const copied = t("copy.copied");
  const claudeCode = `claude mcp add --transport http ${SERVER_NAME} ${address}`;
  const config = JSON.stringify({ mcpServers: { [SERVER_NAME]: { type: "http", url: address } } }, null, 2);

  // What the assistant shows after the first example: a picture of the card, not a live one.
  const preview = (
    <div className="flex h-full flex-col justify-center gap-3">
      <p className="ms-auto max-w-[88%] rounded-2xl rounded-ee-md bg-[var(--color-surface-3)] px-4 py-2.5 text-sm text-[var(--color-fg-0)]">
        {t("hero.preview.ask")}
      </p>
      <EquationPreview t={t} />
    </div>
  );

  const previews: Record<string, React.ReactNode> = {
    read: <SearchPreview t={t} />,
    equation: <EquationPreview t={t} />,
    solve: <SolvePreview t={t} />,
    plot: <GraphPreview t={t} />,
    timeline: <TimelinePreview t={t} />,
    figure: <LiveFigurePreview title={t("previews.figure.title")} badge={t("previews.figure.badge")} />,
    lesson: <LessonPreview t={t} />,
  };
  const capabilities: Capability[] = WHAT.map(({ key, icon: Icon, wide, links }) => ({
    key,
    icon: <Icon aria-hidden="true" size={20} />,
    title: t(`what.items.${key}.title`),
    text: t(`what.items.${key}.text`),
    wide,
    paragraphs: [t(`what.items.${key}.more.p1`), t(`what.items.${key}.more.p2`)],
    prompt: t(`what.items.${key}.more.prompt`),
    preview: previews[key],
    previewNote: t(key === "figure" ? "what.dialog.live" : "what.dialog.picture"),
    links: links.map((href, i) => ({ href, label: t(`what.items.${key}.more.links.${LINK_KEYS[i]}`) })),
  }));

  // The questions and answers `show_examples` gives, which a test checks against the tools.
  const examples = new Map(exampleCards(locale === "he" ? "he" : "en").map((e) => [e.id, e]));
  const calculation = examples.get("projectile")!;
  const lesson = examples.get("lesson")!;
  const showcaseLabels = {
    ask: t("showcase.ask"),
    answer: t("showcase.answer"),
    then: t("showcase.then"),
    source: t("showcase.source"),
    copy: t("copy.prompt"),
    copied,
  };

  return (
    <main className="pb-6 md:pb-10">
      <PageHero
        icon={Plugs}
        title={t("title")}
        intro={t("intro")}
        meta={
          <ul className="flex flex-wrap gap-2">
            {ASSISTANTS.map(({ name, href, Mark }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className={clsx(buttonVariants({ variant: "ghost", size: "sm" }), "rounded-full")}
                >
                  <Mark className="size-4 shrink-0" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        }
        actions={
          <>
            <CopyButton text={address} label={t("hero.copyAddress")} copiedLabel={copied} className="w-full md:w-auto">
              {t("hero.copyAddress")}
            </CopyButton>
            <a href="#add" className={clsx(buttonVariants({ variant: "secondary", size: "cta" }), "w-full md:w-auto")}>
              {t("hero.howTo")}
              <ArrowRight aria-hidden="true" size={16} className="rtl:-scale-x-100" />
            </a>
          </>
        }
        figure={preview}
      />

      <SectionShell id="showcase" title={t("showcase.title")} intro={t("showcase.intro")}>
        <div className={clsx(GRID, "lg:grid-cols-3")}>
          <Showcase
            title={t("showcase.calculation.title")}
            prompt={calculation.prompt}
            answer={calculation.expect}
            followUp={calculation.followUp}
            source={{ href: "/equations/projectile-range", label: t("what.items.equation.more.links.a") }}
            labels={showcaseLabels}
          >
            <RangeExplorer />
          </Showcase>
          <Showcase
            title={t("showcase.experiment.title")}
            prompt={t("showcase.experiment.prompt")}
            answer={t("showcase.experiment.answer")}
            followUp={t("showcase.experiment.follow")}
            source={{ href: "/classical-mechanics/oscillators-everywhere", label: t("what.items.figure.more.links.a") }}
            labels={showcaseLabels}
          >
            <LiveFigurePreview title={t("previews.figure.title")} badge={t("previews.figure.badge")} />
          </Showcase>
          <Showcase
            title={t("showcase.lesson.title")}
            prompt={lesson.prompt}
            answer={lesson.expect}
            followUp={lesson.followUp}
            source={{ href: "/present/relativity/time-dilation", label: t("showcase.lesson.link") }}
            labels={showcaseLabels}
          >
            <LessonPreview t={t} />
          </Showcase>
        </div>
      </SectionShell>

      <SectionShell id="basics" title={t("basics.title")} intro={t("basics.intro")}>
        <div className={clsx(GRID, "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]")}>
          {(["what", "address"] as const).map((key) => (
            <section key={key} className={CARD}>
              <h3 className={CARD_TITLE}>{t(`basics.${key}.title`)}</h3>
              <p className={clsx(CARD_TEXT, "mt-2")}>{t(`basics.${key}.text`)}</p>
            </section>
          ))}
          <section className={CARD} aria-label={t("basics.flow.label")}>
            <h3 className="text-xs font-medium text-[var(--color-fg-2)]">{t("basics.flow.label")}</h3>
            <ol className="mt-3 flex flex-col">
              {FLOW.map(({ key, icon: Icon }, i) => (
                <li key={key} className="flex gap-3">
                  <span className="flex flex-col items-center">
                    <span className={ICON_WELL_SM}>
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    {i < FLOW.length - 1 ? (
                      <span aria-hidden="true" className="my-1 w-px flex-1 bg-[var(--color-fg-4)]" />
                    ) : null}
                  </span>
                  <p className={clsx("min-w-0 pt-1.5 text-sm leading-relaxed text-[var(--color-fg-2)]", i < FLOW.length - 1 && "pb-4")}>
                    <span className="font-medium text-[var(--color-fg-0)]">{t(`basics.flow.${key}.title`)}</span>{" "}
                    {t(`basics.flow.${key}.text`)}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </SectionShell>

      <SectionShell id="what" title={t("what.title")} intro={t("what.intro")}>
        <CapabilityCards
          items={capabilities}
          labels={{
            open: t("what.open"),
            example: t("what.dialog.example"),
            shows: t("what.dialog.shows"),
            related: t("what.dialog.related"),
            close: t("what.dialog.close"),
            copyPrompt: t("copy.prompt"),
            copied,
          }}
        />
      </SectionShell>

      <SectionShell id="add" title={t("add.title")} intro={t("add.intro")}>
        <div className={GRID}>
          <div className={clsx(CARD, "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between")}>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--color-fg-2)]">{t("add.addressLabel")}</p>
              {/* A long address wraps inside the card; it never widens the page. */}
              <p dir="ltr" className="mt-1 font-mono text-[15px] break-all text-[var(--color-fg-0)] select-all rtl:text-end sm:text-base md:text-lg">
                {address}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-fg-3)]">{t("add.addressNote")}</p>
            </div>
            <CopyButton text={address} label={t("copy.address")} copiedLabel={copied} className="w-full shrink-0 sm:w-auto">
              {t("copy.address")}
            </CopyButton>
          </div>

          <div className={clsx(GRID, "lg:grid-cols-3")}>
            {ASSISTANTS.map(({ name, Mark }) => {
              const id = name === "Claude" ? "claude" : "chatgpt";
              return (
                <section key={id} className={CARD}>
                  <h3 className={clsx(CARD_TITLE, "flex items-center gap-2.5")}>
                    <span className={clsx(WELL, "size-9 shrink-0 text-[var(--color-fg-0)]")}>
                      <Mark className="size-[1.125rem]" />
                    </span>
                    <span dir="ltr">{t(`add.${id}.title`)}</span>
                  </h3>
                  <ol className="mt-5 flex flex-col gap-4" aria-label={t("add.stepsLabel")}>
                    {ADD_STEPS.map(({ key, icon }, i) => (
                      <Step
                        key={key}
                        index={i + 1}
                        icon={icon}
                        title={t(`add.${id}.steps.${key}.title`)}
                        text={t(`add.${id}.steps.${key}.text`)}
                      />
                    ))}
                  </ol>
                </section>
              );
            })}
            <section className={CARD}>
              <h3 className={clsx(CARD_TITLE, "flex items-center gap-2.5")}>
                <span className={ICON_WELL_SM}>
                  <Terminal aria-hidden="true" size={18} />
                </span>
                {t("add.agents.title")}
              </h3>
              <p className={clsx(CARD_TEXT, "mt-3")}>{t("add.agents.text")}</p>
              <div className="mt-4 flex min-w-0 flex-col gap-2">
                <CodeBlock
                  label={t("add.agents.claudeCode")}
                  text={claudeCode}
                  note={t("add.agents.claudeCodeNote")}
                  copyLabel={t("copy.command")}
                  copiedLabel={copied}
                />
                <CodeBlock
                  label={t("add.agents.config")}
                  text={config}
                  note={t("add.agents.configNote")}
                  copyLabel={t("copy.config")}
                  copiedLabel={copied}
                />
              </div>
            </section>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="check" title={t("check.title")}>
        <div className={clsx(GRID, "lg:grid-cols-2")}>
          <div className={CARD}>
            <ConnectionCheck />
          </div>
          <div className={CARD}>
            <h3 className={CARD_TITLE}>{t("check.verifyTitle")}</h3>
            <p className={clsx(CARD_TEXT, "mt-2 mb-4")}>{t("check.verifyText")}</p>
            <CodeBlock
              label={t("check.verifyLabel")}
              text={t("check.verifyPrompt")}
              copyLabel={t("copy.prompt")}
              copiedLabel={copied}
              wrap
              dir={locale === "he" ? "rtl" : "ltr"}
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell id="ask" title={t("ask.title")} intro={t("ask.intro")}>
        <ul className={clsx(GRID, "sm:grid-cols-2 lg:grid-cols-3")}>
          {ASK.map(({ key, icon: Icon }) => {
            const text = t(`ask.items.${key}.text`);
            return (
              <li key={key} className={clsx(CARD, "flex flex-col")}>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[var(--color-fg-2)]">
                    <Icon aria-hidden="true" size={16} className="shrink-0 text-[var(--color-cyan)]" />
                    {t(`ask.items.${key}.label`)}
                  </span>
                  <CopyButton text={text} label={t("copy.prompt")} copiedLabel={copied} />
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-fg-0)]">{text}</p>
              </li>
            );
          })}
        </ul>
      </SectionShell>

      <SectionShell id="agents" title={<><Robot aria-hidden="true" size="0.85em" className="me-[0.3em] inline-block align-[-0.05em] text-[var(--color-cyan)]" />{t("agent.title")}</>} intro={t("agent.intro")}>
        <div className={clsx(surface.card, "min-w-0 p-2 md:p-6")}>
          <CodeBlock
            label={t("agent.label")}
            text={t("agent.prompt", { url: address })}
            copyLabel={t("copy.prompt")}
            copiedLabel={copied}
            wrap
            dir={locale === "he" ? "rtl" : "ltr"}
          />
        </div>
      </SectionShell>

      <SectionShell id="tools" title={t("tools.title")} intro={t("tools.intro")}>
        <div className={clsx(GRID, "lg:grid-cols-3")}>
          {TOOL_GROUPS.map(({ key, icon: Icon, tools, card }) => (
            <section key={key} className={clsx(CARD, key === "read" && "lg:row-span-2")}>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <h3 className={CARD_TITLE}>
                  <Icon aria-hidden="true" size={18} className="me-2 inline-block align-[-0.15em] text-[var(--color-cyan)]" />
                  {t(`tools.groups.${key}`)}
                </h3>
                {card ? <Badge tone="cyan">{t("tools.card")}</Badge> : null}
              </div>
              <dl className="mt-4 flex flex-col divide-y divide-[color-mix(in_srgb,var(--color-fg-4)_50%,transparent)]">
                {tools.map((name) => (
                  <div key={name} className="py-2.5 first:pt-0 last:pb-0">
                    <dt dir="ltr" className="font-mono text-[13px] break-all text-[var(--color-fg-0)] rtl:text-end">
                      {name}
                    </dt>
                    <dd className={clsx(CARD_TEXT, "mt-0.5")}>{t(`tools.items.${name}`)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="privacy" title={t("privacy.title")}>
        <div className={GRID}>
          <ul className={clsx(GRID, "min-[30rem]:grid-cols-2 lg:grid-cols-4")}>
            {FACTS.map(({ key, icon: Icon }) => (
              <li key={key} className={CARD}>
                <span className={ICON_WELL}>
                  <Icon aria-hidden="true" size={20} />
                </span>
                <h3 className={clsx(CARD_TITLE, "mt-4")}>{t(`privacy.facts.${key}.title`)}</h3>
                <p className={clsx(CARD_TEXT, "mt-1.5")}>{t(`privacy.facts.${key}.text`)}</p>
              </li>
            ))}
          </ul>
          <div className={clsx(CARD, "flex flex-col gap-4 md:flex-row md:items-center md:justify-between")}>
            <p className={clsx(CARD_TEXT, "max-w-[72ch]")}>{t("privacy.loads")}</p>
            <Link href="/privacy" className={clsx(buttonVariants({ variant: "ghost", size: "cta-row" }), "shrink-0")}>
              {t("privacy.link")}
              <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="help" title={t("support.title")}>
        <div className={clsx(CARD, "flex flex-col gap-4 md:flex-row md:items-center md:justify-between")}>
          <p className={clsx(CARD_TEXT, "max-w-[60ch]")}>{t("support.p1")}</p>
          <div className="flex min-w-0 shrink-0 flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
            <Link href="/support" className={clsx(buttonVariants({ variant: "primary", size: "cta-row" }), "nav-link min-w-0")}>
              {t("support.link")}
              <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
            </Link>
            <a href={`mailto:${SITE.company.email}`} dir="ltr" className={clsx(buttonVariants({ variant: "secondary", size: "cta-row" }), "min-w-0")}>
              <Mail aria-hidden="true" size={14} />
              {SITE.company.email}
            </a>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
