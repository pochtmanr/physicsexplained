"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { encodeState } from "@/app/[locale]/play/_components/encode-state";
import { orbitalSchema, type OrbitalState } from "./schema";
import { BODY_META, getPreset, getPresetDef, type PresetId } from "./presets";
import { NBodyCanvas } from "./n-body-canvas";
import { Controls } from "./controls";
import { SidePanel, type LiveNodes, type LoggedImpact, type RosterEntry } from "./side-panel";
import { bodyColor } from "./draw";
import { colorPalette } from "./palette";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useThemeColors } from "@/lib/hooks/use-theme-colors";
import { useTheme } from "@/lib/theme";
import type { ImpactEvent } from "@/lib/physics/collisions";
import { totalEnergy, type Body } from "@/lib/physics/n-body";

const INFO_OPEN_KEY = "play.orbital-mechanics.infoOpen";
/** Collisions listed in the panel. */
const LOG_LENGTH = 5;

const rosterOf = (bodies: Body[]): RosterEntry[] =>
  bodies.map(({ id, mass }) => ({ id, mass }));

function bodiesFor(state: OrbitalState): Body[] {
  if (state.preset !== "custom" && state.bodies.length === 0) {
    return getPreset(state.preset as PresetId);
  }
  return state.bodies;
}

export function OrbitalMechanicsPlayground() {
  const [state, setState, resetUrlState] = usePlaygroundState(orbitalSchema, "blob");
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const t = useTranslations("play.controls");

  // Info panel: open on the first visit (closed on phones), remembered after.
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);

  const bodies = useMemo(() => bodiesFor(state), [state]);

  const tBodies = useTranslations("play.orbital-mechanics.bodies");
  // Translate label keys once; ids are globally unique so this works for
  // "custom" states too (a nudged Earth is still Earth).
  const bodyMeta = useMemo(() => {
    const out: Record<string, { label: string; color?: string }> = {};
    for (const [id, m] of Object.entries(BODY_META)) {
      out[id] = { label: tBodies(m.labelKey), color: m.color };
    }
    return out;
  }, [tBodies]);

  const colors = useThemeColors();
  const isLight = useTheme() === "light";
  const colorOf = useCallback(
    (id: string) => bodyColor({ bodyMeta, colors, palette: colorPalette(colors, isLight) }, id),
    [bodyMeta, colors, isLight],
  );

  // What the panel shows. The list changes only when bodies come, go or change
  // mass; the figures that change every frame are written straight to the DOM.
  const [roster, setRoster] = useState(() => rosterOf(bodies));
  const rosterRef = useRef(roster);
  const [impacts, setImpacts] = useState<{ count: number; recent: LoggedImpact[] }>({
    count: 0,
    recent: [],
  });
  const live = useRef<LiveNodes>({ energy: null, fastest: null, speeds: new Map() });
  const locale = useLocale();
  const figure = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [locale],
  );

  function onTelemetry(current: Body[]) {
    const shown = rosterRef.current;
    const same =
      shown.length === current.length &&
      current.every((b, i) => shown[i]!.id === b.id && shown[i]!.mass === b.mass);
    if (!same) {
      rosterRef.current = rosterOf(current);
      setRoster(rosterRef.current);
    }
    let fastest = 0;
    for (const b of current) {
      const speed = Math.hypot(b.vx, b.vy);
      fastest = Math.max(fastest, speed);
      const node = live.current.speeds.get(b.id);
      if (node) node.textContent = figure.format(speed);
    }
    if (live.current.fastest) live.current.fastest.textContent = figure.format(fastest);
    if (live.current.energy) live.current.energy.textContent = figure.format(totalEnergy(current));
  }

  function onImpacts(events: ImpactEvent[]) {
    setImpacts(({ count, recent }) => ({
      count: count + events.length,
      recent: [
        ...events.map((event, i) => ({ key: count + i, event })).reverse(),
        ...recent,
      ].slice(0, LOG_LENGTH),
    }));
  }

  /** Rewind the canvas and forget past collisions. */
  function restart() {
    setResetKey((k) => k + 1);
    setImpacts({ count: 0, recent: [] });
  }

  const initialScale =
    state.preset !== "custom"
      ? getPresetDef(state.preset as PresetId).camera?.scale
      : undefined;

  function setBodies(next: Body[]) {
    // setBodies is the SINGLE source of truth for user-driven body changes.
    // It atomically promotes any preset to "custom" so we never get a second
    // setState (e.g. an "onUserEdit") racing with this one and snapping the
    // bodies back to the preset's initial frame.
    setState({ ...state, bodies: next, preset: "custom" });
  }

  return (
    <div className="absolute inset-0">
      <NBodyCanvas
        bodies={bodies}
        onBodiesChange={setBodies}
        trails={state.trails}
        speed={state.speed}
        isPlaying={isPlaying}
        placeMass={state.placeMass}
        resetKey={resetKey}
        initialScale={initialScale}
        bodyMeta={bodyMeta}
        onImpacts={onImpacts}
        onTelemetry={onTelemetry}
      />
      <SidePanel
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        preset={state.preset}
        onChangePreset={(p) => {
          setState({ ...state, preset: p, bodies: [] });
          restart();
        }}
        roster={roster}
        impacts={impacts.recent}
        impactCount={impacts.count}
        live={live}
        bodyMeta={bodyMeta}
        colorOf={colorOf}
      />
      <PanelHint items={[t("placeHint"), t("removeHint")]} />
      <Controls
        state={state}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onChangeSpeed={(s) => setState({ ...state, speed: s })}
        onChangeTrails={(b) => setState({ ...state, trails: b })}
        onChangePlaceMass={(m: number) => setState({ ...state, placeMass: m })}
        onReset={() => {
          // Full reset: wipe URL state (back to default figure-8 preset, default
          // mass / speed / trails) and force the canvas to drop trails, frozen
          // state, drag state, and recenter the camera.
          setIsPlaying(true);
          resetUrlState();
          restart();
        }}
      />
    </div>
  );
}

/**
 * Helper used by the page to pre-encode current URL state for the share buttons.
 */
export function encodeCurrentState(state: OrbitalState): URLSearchParams {
  return encodeState(state, orbitalSchema, "blob");
}
