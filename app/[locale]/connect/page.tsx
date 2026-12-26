import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "katex/dist/katex.min.css";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { CopyButton } from "@/components/connect/copy-button";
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
  Lock,
  Mail,
  Play,
  Plugs,
  Robot,
  Search,
  ShieldCheck,
  Sigma,
  Terminal,
  type AppIcon,
} from "@/components/ui/icons";
import { texHtml } from "@/lib/mcp/math-html";
import { SITE } from "@/lib/seo/config";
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
  });
}

const CARD = clsx(surface.card, "p-5 md:p-6");
const GRID = "grid gap-2 md:gap-3";
const CARD_TITLE = "text-base font-semibold text-[var(--color-fg-0)]";
const CARD_TEXT = "text-sm leading-relaxed text-[var(--color-fg-1)]";
/** The round well an icon sits in at the top of a card. */
const ICON_WELL =
  "inline-flex size-10 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[var(--color-cyan)]";

const WHAT: readonly { key: string; icon: AppIcon; wide?: string }[] = [
  { key: "read", icon: Search },
  { key: "equation", icon: Sigma },
  { key: "solve", icon: Calculator },
  { key: "plot", icon: ChartSpline },
  { key: "timeline", icon: CalendarDays },
  { key: "figure", icon: Play, wide: "lg:col-span-2" },
  { key: "lesson", icon: GraduationCap, wide: "sm:col-span-2 lg:col-span-1" },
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
  { key: "show", icon: Sigma, tools: ["show_equation", "plot_function", "show_timeline", "show_figure"], card: true },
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
  wrap = false,
  dir = "ltr",
}: {
  label: string;
  text: string;
  copyLabel: string;
  copiedLabel: string;
  /** Wrap long lines (prose) where a command would scroll. */
  wrap?: boolean;
  dir?: "ltr" | "rtl";
}) {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)]">
      <figcaption className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
        <span className="text-xs font-medium text-[var(--color-fg-2)]">{label}</span>
        <CopyButton text={text} label={copyLabel} copiedLabel={copiedLabel} />
      </figcaption>
      <pre
        dir={dir}
        className={clsx(
          "px-4 pb-4 font-mono text-[13px] leading-relaxed text-[var(--color-fg-0)]",
          wrap ? "whitespace-pre-wrap break-words" : "overflow-x-auto",
        )}
      >
        {text}
      </pre>
    </figure>
  );
}

/** Three steps in order, numbered because the order matters. */
function Steps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="mt-4 flex flex-col gap-3">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] text-xs font-medium tabular-nums text-[var(--color-fg-1)]"
          >
            {index + 1}
          </span>
          <span className={CARD_TEXT}>{step}</span>
        </li>
      ))}
    </ol>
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
  const config = JSON.stringify({ mcpServers: { [SERVER_NAME]: { url: address } } }, null, 2);

  // What the assistant shows after the first example: a picture of the card, not a live one.
  const preview = (
    <div className="flex h-full flex-col justify-center gap-3">
      <p className="ms-auto max-w-[88%] rounded-2xl rounded-ee-md bg-[var(--color-surface-3)] px-4 py-2.5 text-sm text-[var(--color-fg-0)]">
        {t("hero.preview.ask")}
      </p>
      <div className={clsx(surface.card, "p-4")}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[var(--color-fg-0)]">{t("hero.preview.title")}</span>
          <Badge tone="cyan" icon={Sigma}>
            {t("hero.preview.badge")}
          </Badge>
        </div>
        <div
          dir="ltr"
          className="py-4 text-center text-lg text-[var(--color-fg-0)]"
          dangerouslySetInnerHTML={{ __html: texHtml("R = \\frac{v_0^{2}\\,\\sin 2\\theta}{g}", false) }}
        />
        <dl className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 gap-y-1.5 border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] pt-3 text-xs">
          {(
            [
              ["v_0", "v0", "\\text{m/s}"],
              ["\\theta", "theta", "\\text{rad}"],
              ["g", "g", "\\text{m/s}^2"],
            ] as const
          ).map(([symbol, key, unit]) => (
            <div key={key} className="contents">
              <dt dir="ltr" dangerouslySetInnerHTML={{ __html: texHtml(symbol, false) }} />
              <dd className="text-[var(--color-fg-1)]">{t(`hero.preview.${key}`)}</dd>
              <dd dir="ltr" className="text-[var(--color-fg-2)]" dangerouslySetInnerHTML={{ __html: texHtml(unit, false) }} />
            </div>
          ))}
        </dl>
      </div>
    </div>
  );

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
            <CopyButton text={address} label={t("hero.copyAddress")} copiedLabel={copied}>
              {t("hero.copyAddress")}
            </CopyButton>
            <a href="#add" className={buttonVariants({ variant: "secondary", size: "cta" })}>
              {t("hero.howTo")}
              <ArrowRight aria-hidden="true" size={16} className="rtl:-scale-x-100" />
            </a>
          </>
        }
        figure={preview}
      />

      <SectionShell id="what" title={t("what.title")} intro={t("what.intro")}>
        <ul className={clsx(GRID, "sm:grid-cols-2 lg:grid-cols-4")}>
          {WHAT.map(({ key, icon: Icon, wide }) => (
            <li key={key} className={clsx(CARD, wide)}>
              <span className={ICON_WELL}>
                <Icon aria-hidden="true" size={20} />
              </span>
              <h3 className={clsx(CARD_TITLE, "mt-4")}>{t(`what.items.${key}.title`)}</h3>
              <p className={clsx(CARD_TEXT, "mt-1.5 max-w-[60ch]")}>{t(`what.items.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell id="add" title={t("add.title")} intro={t("add.intro")}>
        <div className={GRID}>
          <div className={clsx(CARD, "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between")}>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--color-fg-2)]">{t("add.addressLabel")}</p>
              <p dir="ltr" className="mt-1 overflow-x-auto font-mono text-base text-[var(--color-fg-0)] select-all rtl:text-end md:text-lg">
                {address}
              </p>
            </div>
            <CopyButton text={address} label={t("copy.address")} copiedLabel={copied} className="shrink-0">
              {t("copy.address")}
            </CopyButton>
          </div>

          <div className={clsx(GRID, "lg:grid-cols-3")}>
            {(["claude", "chatgpt"] as const).map((assistant) => (
              <section key={assistant} className={CARD}>
                <h3 className={CARD_TITLE}>{t(`add.${assistant}.title`)}</h3>
                <Steps steps={[t(`add.${assistant}.s1`), t(`add.${assistant}.s2`), t(`add.${assistant}.s3`)]} />
              </section>
            ))}
            <section className={CARD}>
              <h3 className={CARD_TITLE}>
                <Terminal aria-hidden="true" size={18} className="me-2 inline-block align-[-0.15em] text-[var(--color-cyan)]" />
                {t("add.agents.title")}
              </h3>
              <p className={clsx(CARD_TEXT, "mt-1.5")}>{t("add.agents.text")}</p>
              <div className="mt-4 flex flex-col gap-2">
                <CodeBlock label={t("add.agents.claudeCode")} text={claudeCode} copyLabel={t("copy.command")} copiedLabel={copied} />
                <CodeBlock label={t("add.agents.config")} text={config} copyLabel={t("copy.config")} copiedLabel={copied} />
              </div>
            </section>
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
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-fg-2)]">
                    <Icon aria-hidden="true" size={16} className="text-[var(--color-cyan)]" />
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
        <div className={CARD}>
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
              <div className="flex items-center justify-between gap-3">
                <h3 className={CARD_TITLE}>
                  <Icon aria-hidden="true" size={18} className="me-2 inline-block align-[-0.15em] text-[var(--color-cyan)]" />
                  {t(`tools.groups.${key}`)}
                </h3>
                {card ? <Badge tone="cyan">{t("tools.card")}</Badge> : null}
              </div>
              <dl className="mt-4 flex flex-col divide-y divide-[color-mix(in_srgb,var(--color-fg-4)_50%,transparent)]">
                {tools.map((name) => (
                  <div key={name} className="py-2.5 first:pt-0 last:pb-0">
                    <dt dir="ltr" className="font-mono text-[13px] text-[var(--color-fg-0)] rtl:text-end">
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
          <ul className={clsx(GRID, "sm:grid-cols-2 lg:grid-cols-4")}>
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
            <Link href="/privacy" className={clsx(buttonVariants({ variant: "ghost", size: "sm" }), "shrink-0")}>
              {t("privacy.link")}
              <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="help" title={t("support.title")}>
        <div className={clsx(CARD, "flex flex-col gap-4 md:flex-row md:items-center md:justify-between")}>
          <p className={clsx(CARD_TEXT, "max-w-[60ch]")}>{t("support.p1")}</p>
          <a href={`mailto:${SITE.company.email}`} dir="ltr" className={clsx(buttonVariants({ variant: "secondary", size: "sm" }), "shrink-0")}>
            <Mail aria-hidden="true" size={14} />
            {SITE.company.email}
          </a>
        </div>
      </SectionShell>
    </main>
  );
}
