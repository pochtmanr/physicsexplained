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
import { formatSi } from "@/lib/physics/format-si";
import { LabClock } from "./clock";
import { NumberControl } from "./controls";
import { lengthText, numberText, speedText } from "./format";
import { benchDuration, type Bench } from "./lab-canvas";
import {
  AIR_IDS,
  GRAVITY,
  GRAVITY_IDS,
  SENSE_IDS,
  flightAt,
  forcesAt,
  launchReadings,
  slideAt,
  slideReadings,
  type AirId,
  type GravityId,
  type SenseId,
} from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import { PACE_IDS, startMax, type MotionLabState, type PaceId } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = {
  launch: [
    { key: "straightLine", href: "/classical-mechanics/motion-in-a-straight-line" },
    { key: "projectiles", href: "/classical-mechanics/vectors-and-projectile-motion" },
    { key: "newton", href: "/classical-mechanics/newtons-three-laws" },
    { key: "drag", href: "/classical-mechanics/friction-and-drag" },
  ],
  turntable: [
    { key: "rotating", href: "/classical-mechanics/non-inertial-frames" },
    { key: "circular", href: "/classical-mechanics/circular-motion" },
    { key: "newton", href: "/classical-mechanics/newtons-three-laws" },
  ],
} as const;

const LEGEND = {
  launch: [
    ["path", "var(--color-fg-0)"],
    ["velocity", "var(--color-cyan)"],
    ["weight", "var(--color-amber)"],
    ["drag", "var(--color-magenta)"],
    ["net", "var(--color-mint)"],
    ["graphs", "var(--color-cyan)"],
  ],
  turntable: [
    ["trail", "var(--color-fg-0)"],
    ["marks", "var(--color-fg-3)"],
    ["discVelocity", "var(--color-cyan)"],
    ["centrifugal", "var(--color-amber)"],
    ["coriolis", "var(--color-magenta)"],
  ],
} as const;

interface Props {
  state: MotionLabState;
  bench: Bench;
  clock: LabClock;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<MotionLabState>) => void;
}

const magnitude = (v: { x: number; y: number }) => Math.hypot(v.x, v.y);

export function SidePanel({ state, bench, clock, open, onOpenChange, onPreset, onChange }: Props) {
  const t = useTranslations("play.motion-lab");
  const { mode } = state;
  const preset = activePreset(state);

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="MotionLabPlayground"
      aiPromptKey="play.motion-lab.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection title={t(`intro.${mode}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`intro.${mode}.text`)}</p>
      </PanelSection>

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

      <RunReadings state={state} bench={bench} />
      <Now state={state} bench={bench} clock={clock} />

      {mode === "launch" ? (
        <>
          <PanelSection title={t("bodyTitle")}>
            <div className={styles.sliders}>
              <NumberControl name="mass" state={state} onChange={onChange} />
              <NumberControl name="diameter" state={state} onChange={onChange} />
              <NumberControl name="dragCoefficient" state={state} onChange={onChange} />
            </div>
            <p className={styles.caption}>{t("bodyHint")}</p>
          </PanelSection>
          <PanelSection title={t("placeTitle")}>
            <div className={styles.sliders}>
              <Choice<GravityId>
                label={t("controls.gravity")}
                value={state.gravity}
                ids={GRAVITY_IDS}
                name={(id) => t(`gravities.${id}`)}
                onChange={(gravity) => onChange({ gravity })}
              />
              <Choice<AirId>
                label={t("controls.air")}
                value={state.air}
                ids={AIR_IDS}
                name={(id) => t(`airs.${id}`)}
                onChange={(air) => onChange({ air })}
              />
            </div>
            <p className={styles.caption}>{t("placeHint")}</p>
          </PanelSection>
        </>
      ) : (
        <PanelSection title={t("discTitle")}>
          <div className={styles.sliders}>
            <NumberControl name="start" state={state} max={startMax(state.disc)} onChange={onChange} />
            <NumberControl name="disc" state={state} onChange={onChange} />
            <Choice<SenseId>
              label={t("controls.sense")}
              value={state.sense}
              ids={SENSE_IDS}
              name={(id) => t(`senses.${id}`)}
              onChange={(sense) => onChange({ sense })}
            />
          </div>
          <p className={styles.caption}>{t("discHint")}</p>
        </PanelSection>
      )}

      <PanelSection title={t("viewTitle")}>
        <div className={styles.sliders}>
          <Choice<PaceId>
            label={t("controls.pace")}
            value={state.pace}
            ids={PACE_IDS}
            name={(id) => t(`pace.${paceKey(id)}.button`)}
            onChange={(pace) => onChange({ pace })}
          />
          {mode === "launch" ? (
            <PanelGroup>
              <PanelSwitch label={t("controls.vacuum")} checked={state.vacuum} onChange={(vacuum) => onChange({ vacuum })} />
            </PanelGroup>
          ) : null}
        </div>
      </PanelSection>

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

export function paceKey(id: PaceId): string {
  return id.replace(".", "_");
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

/* -------------------------------------------------------------- readings */

/** Results of the whole run. */
function RunReadings({ state, bench }: { state: MotionLabState; bench: Bench }) {
  const t = useTranslations("play.motion-lab");
  let items: ReadoutItem[];
  let status: string;
  if (bench.mode === "launch") {
    const r = launchReadings(state, bench.picture.flight);
    status = r.time === 0 ? "noFlight" : r.landed ? "lands" : "stillUp";
    const none = "—";
    items = [
      { label: t("read.flightTime"), value: r.landed ? `${numberText(r.time)} s` : `> ${Math.round(r.time)} s` },
      { label: t("read.range"), value: r.landed ? lengthText(r.range) : none },
      { label: t("read.peak"), value: r.landed || state.gravity !== "none" ? lengthText(r.peak) : none },
      { label: t("read.impact"), value: r.landed && r.time > 0 ? speedText(r.impactSpeed) : none },
      {
        label: t("read.terminal"),
        value: GRAVITY[state.gravity] > 0 && Number.isFinite(r.terminal) ? speedText(r.terminal) : none,
      },
      { label: t("read.lost"), value: `${formatSi(r.lost, "J")} · ${Math.round(r.lostShare * 100)} %` },
    ];
  } else {
    const r = slideReadings(state, bench.picture.slide);
    status = r.leaves ? "leaves" : "staysOn";
    items = [
      { label: t("read.slideTime"), value: r.leaves ? `${numberText(r.time)} s` : `> ${numberText(r.time)} s` },
      { label: t("read.turns"), value: numberText(r.turns) },
      { label: t("read.outsideSpeed"), value: speedText(r.outsideSpeed) },
      { label: t("read.endSpeed"), value: speedText(r.endSpeed) },
      { label: t("read.rimSpeed"), value: speedText(r.rimSpeed) },
      { label: t("read.rpm"), value: `${numberText((state.spin * 60) / (2 * Math.PI))} rpm` },
    ];
  }
  return (
    <PanelSection title={t("runTitle")}>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span aria-live="polite">{t(`status.${status}`)}</span>
      </p>
      <PanelReadout items={items} />
      <p className={styles.caption}>{t(bench.mode === "launch" ? "read.terminalHint" : "read.speedHint")}</p>
    </PanelSection>
  );
}

/** The state under the time cursor. It follows the clock by itself. */
function Now({ state, bench, clock }: { state: MotionLabState; bench: Bench; clock: LabClock }) {
  const t = useTranslations("play.motion-lab");
  const share = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS)) / LabClock.STEPS;
  const time = share * benchDuration(bench);
  let items: ReadoutItem[];
  if (bench.mode === "launch") {
    const s = flightAt(bench.picture.flight, time);
    const f = forcesAt(state, s);
    items = [
      { label: t("read.time"), value: `${numberText(time)} s` },
      { label: t("read.speed"), value: speedText(Math.hypot(s.vx, s.vy)) },
      { label: t("read.weight"), value: formatSi(magnitude(f.weight), "N") },
      { label: t("read.drag"), value: formatSi(magnitude(f.drag), "N") },
      { label: t("read.net"), value: formatSi(magnitude(f.net), "N") },
      { label: t("read.acceleration"), value: `${numberText(magnitude(f.net) / state.mass)} m/s²` },
    ];
  } else {
    const s = slideAt(bench.picture.slide, time);
    items = [
      { label: t("read.time"), value: `${numberText(time)} s` },
      { label: t("read.distance"), value: lengthText(magnitude(s.onDisc)) },
      { label: t("read.centrifugal"), value: `${numberText(magnitude(s.centrifugal))} m/s²` },
      { label: t("read.coriolis"), value: `${numberText(magnitude(s.coriolis))} m/s²` },
      { label: t("read.discSpeed"), value: speedText(magnitude(s.discVelocity)), wide: true },
    ];
  }
  return (
    <PanelSection title={t("nowTitle")}>
      <PanelReadout items={items} />
      {bench.mode === "turntable" ? <p className={styles.caption}>{t("read.perKilogram")}</p> : null}
    </PanelSection>
  );
}
