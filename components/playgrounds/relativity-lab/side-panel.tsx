"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import {
  PanelCard,
  PanelGroup,
  PanelReadout,
  PanelSection,
  PanelSegmented,
  PanelSwitch,
  type ReadoutItem,
} from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { LabClock } from "../motion-lab/clock";
import { betaText, gammaInFull, gammaText, lossText, metresText, speedText, squareText, ticksText, timeText } from "./format";
import type { Bench } from "./lab-canvas";
import {
  C,
  CLOCK_IDS,
  RUN_TICKS,
  THEORY_IDS,
  TICK,
  clockReadings,
  clockVelocity,
  intervalOf,
  kindOf,
  lyingAt,
  lyingClock,
  orderOf,
  uprightAt,
  type ClockId,
  type ClockSetup,
  type Event,
  type FramesRun,
  type TheoryId,
} from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import type { RelativityLabState } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = {
  frames: [
    { key: "simultaneity", href: "/relativity/relative-simultaneity" },
    { key: "galilean", href: "/relativity/galilean-relativity" },
    { key: "postulates", href: "/relativity/einsteins-two-postulates" },
    { key: "maxwell", href: "/relativity/maxwell-and-the-speed-of-light" },
  ],
  clock: [
    { key: "michelson", href: "/relativity/michelson-morley" },
    { key: "postulates", href: "/relativity/einsteins-two-postulates" },
    { key: "simultaneity", href: "/relativity/relative-simultaneity" },
  ],
} as const;

const LEGEND = {
  frames: [
    ["platform", "var(--color-cyan)"],
    ["train", "var(--color-magenta)"],
    ["light", "var(--color-amber)"],
    ["seen", "var(--color-fg-2)"],
    ["axes", "var(--color-magenta)"],
    ["now", "var(--color-cyan)"],
  ],
  clock: [
    ["upright", "var(--color-amber)"],
    ["legs", "var(--color-amber)"],
    ["ticks", "var(--color-fg-0)"],
    ["graph", "var(--color-magenta)"],
  ],
} as const;

/** Below this β nothing on the screen can show the difference. For the clocks it goes with β²: γ − 1 is 0.0008 at 0.04. */
const TOO_SLOW = { frames: 0.001, clock: 0.04 };

interface Props {
  state: RelativityLabState;
  bench: Bench;
  clock: LabClock;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<RelativityLabState>) => void;
}

export function SidePanel({ state, bench, clock, open, onOpenChange, onPreset, onChange }: Props) {
  const t = useTranslations("play.relativity-lab");
  const { mode } = state;
  const preset = activePreset(state);

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="RelativityLabPlayground"
      aiPromptKey="play.relativity-lab.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection title={t(`intro.${mode}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`intro.${mode}.text`)}</p>
      </PanelSection>

      {mode === "frames" ? (
        <PanelSection title={t("theoryTitle")}>
          <div className={styles.sliders}>
            <Choice<TheoryId>
              label={t("controls.theory")}
              value={state.theory}
              ids={THEORY_IDS}
              name={(id) => t(`theories.${id}`)}
              onChange={(theory) => onChange({ theory })}
            />
          </div>
          <p className={styles.caption}>{t(`theoryHint.${state.theory}`)}</p>
        </PanelSection>
      ) : (
        <PanelSection title={t("viewTitle")}>
          <div className={styles.sliders}>
            <Choice<ClockId>
              label={t("controls.rest")}
              value={state.rest}
              ids={CLOCK_IDS}
              name={(id) => t(`clocks.${id}`)}
              onChange={(rest) => onChange({ rest })}
            />
            <PanelGroup>
              <PanelSwitch label={t("controls.lying")} checked={state.lying} onChange={(lying) => onChange({ lying })} />
            </PanelGroup>
            {state.lying ? (
              <PanelGroup>
                <PanelSwitch label={t("controls.contracted")} checked={state.contracted} onChange={(contracted) => onChange({ contracted })} />
              </PanelGroup>
            ) : null}
          </div>
          <p className={styles.caption}>{t("viewHint")}</p>
        </PanelSection>
      )}

      <PanelSection title={t("presetsTitle")}>
        <PanelSegmented<string>
          label={t("presetsTitle")}
          value={preset ?? ""}
          onChange={(id) => onPreset(id as PresetId)}
          columns={2}
          options={PRESET_IDS[mode].map((id) => ({
            value: id,
            label: t(`presets.${id}.name`),
            meta: t(`presets.${id}.meta`),
          }))}
        />
        {preset ? (
          <>
            <p className={styles.caption}>{t(`presets.${preset}.story`)}</p>
            <p className={styles.caption}>{t(`presets.${preset}.source`)}</p>
          </>
        ) : null}
      </PanelSection>

      {bench.mode === "frames" ? (
        <FramesReadings run={bench.run} />
      ) : (
        <>
          <ClockResults setup={bench.setup} />
          <ClockNow setup={bench.setup} clock={clock} />
        </>
      )}

      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {LEGEND[mode].map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.legendSwatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`see.${key}.term`)}</span> {t(`see.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>

      <PanelSection title={t("readMore")}>
        <div className={styles.links}>
          {TOPICS[mode].map(({ key, href }) => (
            <Link key={key} href={href} className={styles.link}>
              <span>{t(`topics.${key}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection title={t("modelTitle")}>
        <p className={styles.note}>{t(`modelNote.${mode}`)}</p>
        <p className={styles.note}>{t(`modelNote.${mode}Method`)}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}

function Choice<T extends string>({
  label,
  value,
  ids,
  name,
  onChange,
}: {
  label: string;
  value: T;
  ids: readonly T[];
  name: (id: T) => ReactNode;
  onChange: (id: T) => void;
}) {
  return (
    <PanelGroup label={label}>
      <PanelSegmented<T> label={label} value={value} onChange={onChange} options={ids.map((id) => ({ value: id, label: name(id) }))} />
    </PanelGroup>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <p className={styles.status}>
      <span className={styles.statusDot} aria-hidden="true" />
      <span aria-live="polite">{children}</span>
    </p>
  );
}

/* -------------------------------------------------------------- readings */

const placeAndTime = (e: Event, prime = "") => `x${prime} = ${metresText(e.x)}, t${prime} = ${timeText(e.t)}`;

/** Both strikes in both frames, their order, the interval, and what each observer sees. */
function FramesReadings({ run }: { run: FramesRun }) {
  const t = useTranslations("play.relativity-lab");
  const { setup, strikes, seen } = run;
  const { a, b } = strikes;
  const galileo = setup.theory === "galileo";
  const kind = kindOf(a.platform, b.platform);
  const orders = { platform: orderOf(a.platform, b.platform), train: orderOf(a.train, b.train) };
  const status = galileo ? "galileo" : kind === "spacelike" ? (orders.platform === orders.train ? "spacelikeSame" : "spacelike") : kind;
  const s2 = intervalOf(a.platform, b.platform);

  const events: ReadoutItem[] = [
    { label: t("read.beta"), value: betaText(setup.beta) },
    { label: t("read.gamma"), value: galileo ? "—" : gammaText(setup.beta) },
    { label: t("read.aPlatform"), value: placeAndTime(a.platform), wide: true },
    { label: t("read.aTrain"), value: placeAndTime(a.train, "′"), wide: true },
    { label: t("read.bPlatform"), value: placeAndTime(b.platform), wide: true },
    { label: t("read.bTrain"), value: placeAndTime(b.train, "′"), wide: true },
    { label: t("read.orderPlatform"), value: t(`orders.${orders.platform}`) },
    { label: t("read.orderTrain"), value: t(`orders.${orders.train}`) },
  ];
  const interval: ReadoutItem[] = [
    { label: t("read.s2Platform"), value: squareText(s2) },
    { label: t("read.s2Train"), value: squareText(intervalOf(a.train, b.train)) },
    { label: t("read.kind"), value: t(`kinds.${kind}`) },
    kind === "timelike"
      ? { label: t("read.properTime"), value: timeText(Math.sqrt(s2) / C) }
      : { label: t("read.properDistance"), value: metresText(kind === "spacelike" ? Math.sqrt(-s2) : 0) },
  ];
  // What the rules change on the train: under Galileo's the gap between the flashes, under Einstein's that between the strikes.
  const gap = galileo
    ? seen.train.b.train.t - seen.train.a.train.t - (b.train.t - a.train.t)
    : b.train.t - a.train.t - (b.platform.t - a.platform.t);
  const sight: ReadoutItem[] = [
    { label: t("read.platformSeesA"), value: timeText(seen.platform.a.platform.t) },
    { label: t("read.platformSeesB"), value: timeText(seen.platform.b.platform.t) },
    { label: t("read.passengerSeesA"), value: timeText(seen.train.a.train.t) },
    { label: t("read.passengerSeesB"), value: timeText(seen.train.b.train.t) },
  ];
  return (
    <>
      <PanelSection title={t("eventsTitle")}>
        <Status>{t(`status.${status}`)}</Status>
        <PanelReadout items={events} />
        {setup.beta < TOO_SLOW.frames ? (
          <p className={styles.caption}>
            {setup.beta === 0
              ? t("small.zero")
              : galileo
                ? t("small.galileo", { speed: speedText(setup.beta), gap: timeText(gap) })
                : t("small.frames", { gamma: gammaInFull(setup.beta), gap: timeText(gap) })}
          </p>
        ) : null}
      </PanelSection>
      <PanelSection title={t("intervalTitle")}>
        <PanelReadout items={interval} />
        <p className={styles.caption}>{t(galileo ? "intervalHint.galileo" : "intervalHint.einstein")}</p>
      </PanelSection>
      <PanelSection title={t("sightTitle")}>
        <PanelReadout items={sight} />
        <p className={styles.caption}>{t(`sightHint.${setup.theory}`)}</p>
      </PanelSection>
    </>
  );
}

/** Lengths of a tick and of the legs of the light, for the clock that moves. */
function ClockResults({ setup }: { setup: ClockSetup }) {
  const t = useTranslations("play.relativity-lab");
  const r = clockReadings(setup);
  const beta = setup.clockBeta;
  const items: ReadoutItem[] = [
    { label: t("read.beta"), value: betaText(beta) },
    { label: t("read.gamma"), value: gammaText(beta) },
    { label: t("read.speed"), value: speedText(beta) },
    { label: t("read.lossPerDay"), value: lossText(r.lossPerDay) },
    { label: t("read.tickRest"), value: timeText(TICK) },
    { label: t("read.tickMoving"), value: timeText(r.upright) },
  ];
  if (setup.lying) {
    items.push(
      { label: t("read.arm"), value: r.lying.arm < 0.01 ? `${(r.lying.arm * 1000).toPrecision(3)} mm` : `${r.lying.arm.toFixed(3)} m` },
      { label: t("read.lyingTick"), value: timeText(r.lying.period) },
      { label: t("read.out"), value: timeText(r.withMotion) },
      { label: t("read.back"), value: timeText(r.againstMotion) },
    );
  }
  const inStep = !setup.lying || setup.contracted || beta === 0;
  return (
    <PanelSection title={t("clockTitle")}>
      <Status>{t(beta === 0 ? "status.bothRest" : inStep ? "status.inStep" : "status.outOfStep")}</Status>
      <PanelReadout items={items} />
      {beta > 0 && beta < TOO_SLOW.clock ? (
        <p className={styles.caption}>
          {t("small.clock", { gamma: gammaInFull(beta), loss: lossText(r.lossPerDay) })}
        </p>
      ) : null}
      {r.gamma > RUN_TICKS ? (
        <p className={styles.caption}>{t("small.fast", { ticks: gammaText(beta), run: RUN_TICKS })}</p>
      ) : null}
    </PanelSection>
  );
}

/** The ticks counted so far. It follows the clock by itself. */
function ClockNow({ setup, clock }: { setup: ClockSetup; clock: LabClock }) {
  const t = useTranslations("play.relativity-lab");
  const share = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS)) / LabClock.STEPS;
  const now = share * RUN_TICKS * TICK;
  const items: ReadoutItem[] = [{ label: t("read.time"), value: timeText(now), wide: true }];
  for (const id of CLOCK_IDS) {
    const v = clockVelocity(setup, id);
    items.push({ label: t(`read.ticks.${id}`), value: ticksText(uprightAt(now, v).ticks) });
    if (setup.lying) {
      items.push({ label: t(`read.lyingTicks.${id}`), value: ticksText(lyingAt(now, v, lyingClock(v, setup.contracted)).ticks) });
    }
  }
  return (
    <PanelSection title={t("nowTitle")}>
      <PanelReadout items={items} />
    </PanelSection>
  );
}
