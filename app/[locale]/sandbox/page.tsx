import clsx from "clsx";
import { setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { SceneCard } from "@/components/layout/scene-card";
import { HUD } from "@/components/layout/hud";
import { FigureLabel } from "@/components/layout/figure-label";
import { Callout } from "@/components/layout/callout";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import { EquationBlock } from "@/components/math/equation-block";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import surface from "@/components/sections/surface.module.css";
import { DialogDemo, PanelDemo } from "./kit-demos";

// Internal kit page: English only, kept out of the sitemap and disallowed in
// robots.ts (PRIVATE_PAGES).

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const BADGE_TONES: BadgeTone[] = ["neutral", "cyan", "mint", "amber", "magenta", "red"];
const CARD = clsx(surface.card, "p-5 md:p-6");
const CARD_TAG = "mb-4 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]";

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

      <SectionShell tag="§ 02" title="Equation blocks">
        <div className={clsx(CARD, "flex flex-col gap-4")}>
          <EquationBlock id="EQ.01">
            <span className="font-mono text-lg">F = -kx</span>
          </EquationBlock>
          <EquationBlock id="EQ.02">
            <span className="font-mono text-lg">T = 2π √(L / g)</span>
          </EquationBlock>
        </div>
      </SectionShell>

      <SectionShell tag="§ 03" title="Callouts">
        <div className={clsx(surface.card, "px-5 md:px-6")}>
          <Callout variant="intuition">
            The further you pull, the harder it pulls back. That&apos;s the whole idea.
          </Callout>
          <Callout variant="math">This approximation holds only while sin θ ≈ θ.</Callout>
          <Callout variant="warning">
            At large angles, the period depends on amplitude.
          </Callout>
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
