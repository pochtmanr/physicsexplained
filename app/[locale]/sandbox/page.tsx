import clsx from "clsx";
import { setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { SceneCard } from "@/components/layout/scene-card";
import { HUD } from "@/components/layout/hud";
import { FigureLabel } from "@/components/layout/figure-label";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import { ContentBlocks } from "@/components/content/content-blocks";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import type { Block } from "@/lib/content/blocks";
import surface from "@/components/sections/surface.module.css";
import { DialogDemo, PanelDemo } from "./kit-demos";
import { PaletteDemo } from "./palette-demo";

// Internal kit page: English only, kept out of the sitemap and disallowed in
// robots.ts (PRIVATE_PAGES).

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const BADGE_TONES: BadgeTone[] = ["neutral", "cyan", "info", "mint", "amber", "magenta", "red"];
const CARD = clsx(surface.card, "p-5 md:p-6");
const ARTICLE = clsx(CARD, "prose prose-invert max-w-none text-[var(--color-fg-0)]");
const CARD_TAG = "mb-4 ui-eyebrow text-xs text-[var(--color-fg-3)]";

const text = (value: string): Block => ({ type: "paragraph", inlines: [value] });

const EQUATION_DEMO: Block[] = [
  text("The spring pulls back in proportion to the stretch."),
  { type: "equation", id: "EQ.01", tex: "F = -kx" },
  text("The same card without a number:"),
  { type: "equation", tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}" },
  text("A long formula scrolls sideways beside its number:"),
  {
    type: "equation",
    id: "EQ.02",
    tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}\\left(1 + \\frac{1}{4}\\sin^2\\frac{\\theta_0}{2} + \\frac{9}{64}\\sin^4\\frac{\\theta_0}{2} + \\frac{25}{256}\\sin^6\\frac{\\theta_0}{2} + \\frac{1225}{16384}\\sin^8\\frac{\\theta_0}{2} + \\cdots\\right)",
  },
];

const CALLOUT_DEMO: Block[] = [
  {
    type: "callout",
    variant: "intuition",
    children: [text("The further you pull, the harder it pulls back. That is the whole idea.")],
  },
  {
    type: "callout",
    variant: "math",
    children: [
      text("The approximation holds while the angle is small:"),
      { type: "equation", tex: "\\sin\\theta \\approx \\theta" },
      {
        type: "list",
        ordered: false,
        items: [["At 10° the error is 0.5%."], ["At 30° it is 4.7%."]],
      },
    ],
  },
  {
    type: "callout",
    variant: "warning",
    children: [text("At large angles the period depends on the amplitude.")],
  },
  text("Two cards in a row are above this line, a table in a card is below."),
  {
    type: "callout",
    variant: "info",
    children: [
      text("The period of a one-metre pendulum on three worlds."),
      {
        type: "table",
        header: [["World"], ["g, m/s²"], ["Period, s"]],
        rows: [
          [["Earth"], ["9.81"], ["2.01"]],
          [["Mars"], ["3.71"], ["3.26"]],
          [["Moon"], ["1.62"], ["4.94"]],
        ],
      },
    ],
  },
  { type: "callout", variant: "note", children: [text("A note adds a detail the argument can do without.")] },
];

export default async function SandboxPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="pb-6 md:pb-10">
      <PageHero
        eyebrow="§ 99 · INTERNAL"
        title="SANDBOX"
        titleClassName="uppercase"
        intro="A showcase of every primitive in the design system."
      />

      <SectionShell tag="§ 00" title="Palette, elevation and icons">
        <PaletteDemo />
      </SectionShell>

      <SectionShell tag="§ 01" title="Typography">
        <div className={CARD}>
          <div className="prose prose-invert max-w-[68ch] text-[var(--color-fg-0)]">
            <p>
              This is body text in Inter at 18px, line-height 1.65. The curious
              adult can read it comfortably for half an hour without strain.
              <a href="#"> Links like this</a> glow softly on hover.
            </p>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        tag="§ 02"
        title="Equation cards"
        intro="With a number, without one, and a formula too long for a phone."
      >
        <div className={ARTICLE}>
          <ContentBlocks blocks={EQUATION_DEMO} />
        </div>
      </SectionShell>

      <SectionShell
        tag="§ 03"
        title="Callouts"
        intro="Every kind, then one with a list and a formula, one with a table, and two in a row."
      >
        <div className={ARTICLE}>
          <ContentBlocks blocks={CALLOUT_DEMO} />
        </div>
      </SectionShell>

      <SectionShell tag="§ 04" title="Scene cards + HUD">
        <SceneCard caption="FIG.00 — scene placeholder" hud={<HUD>θ = 0.27 rad · T = 2.01 s</HUD>}>
          <div className="flex h-64 items-center justify-center text-[var(--color-fg-3)]">
            (PendulumScene arrives in Phase 3)
          </div>
        </SceneCard>
      </SectionShell>

      <SectionShell tag="§ 05" title="Figure labels">
        <div className={CARD}>
          <FigureLabel section="FIRST LAW" figure="FIG.01" />
        </div>
      </SectionShell>

      <SectionShell tag="§ 06" title="Buttons and badges">
        <div className="grid gap-2 md:grid-cols-2 md:gap-3">
          <div className={CARD}>
            <div className={CARD_TAG}>Button variants</div>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="ink">Ink</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="danger-solid">Danger solid</Button>
              <Button active>Active</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
          </div>
          <div className={CARD}>
            <div className={CARD_TAG}>Badge tones</div>
            <div className="flex flex-wrap gap-2">
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} tone={tone}>
                  {tone}
                </Badge>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} tone={tone} dot>
                  {tone}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        tag="§ 07"
        title="Form fields"
        layout="split-start"
        intro="Field wraps a control with its label, hint and error. Input, Textarea and Select share one CONTROL style."
      >
        <div className={clsx(CARD, "grid gap-5 sm:grid-cols-2")}>
          <Field label="Name" htmlFor="sandbox-name" hint="A hint under the control.">
            <Input id="sandbox-name" placeholder="Ada Lovelace" />
          </Field>
          <Field label="Email" htmlFor="sandbox-email" error="Enter a valid email address.">
            <Input id="sandbox-email" type="email" defaultValue="ada@" aria-invalid="true" />
          </Field>
          <Field label="Branch" htmlFor="sandbox-branch">
            <Select id="sandbox-branch" defaultValue="classical-mechanics">
              <option value="classical-mechanics">Classical mechanics</option>
              <option value="electromagnetism">Electromagnetism</option>
              <option value="thermodynamics">Thermodynamics</option>
            </Select>
          </Field>
          <Field label="Disabled" htmlFor="sandbox-disabled">
            <Input id="sandbox-disabled" disabled defaultValue="Read only" />
          </Field>
          <Field label="Message" htmlFor="sandbox-message" className="sm:col-span-2">
            <Textarea id="sandbox-message" rows={4} placeholder="Tell us what's on your mind…" />
          </Field>
        </div>
      </SectionShell>

      <SectionShell
        tag="§ 08"
        title="Dialogs"
        intro="Centred card, bottom sheet on small screens, and the danger tone for destructive confirms."
      >
        <div className={CARD}>
          <DialogDemo />
        </div>
      </SectionShell>

      <SectionShell
        tag="§ 09"
        title="Playground panel kit"
        intro="PanelDock with Transport, PanelSlider, PanelSwitch and PanelValueButton; PanelSide with PanelSegmented and PanelReadout. State is local to this demo."
      >
        <PanelDemo />
      </SectionShell>
    </main>
  );
}
