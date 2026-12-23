"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { formatSi } from "@/lib/physics/format-si";
import { Controls } from "./controls";
import type { CanvasLabels } from "./draw";
import { LabCanvas, type RunCount } from "./lab-canvas";
import { beamReadings, normaliseState } from "./physics";
import { PRESETS } from "./presets";
import { matterWaveLabSchema, type MatterWaveLabState } from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.matter-wave-lab.infoOpen";
/** Hits already on the screen when the page opens still. */
const STILL_HITS = 4000;

export function MatterWaveLabPlayground() {
  const [raw, setState] = usePlaygroundState(matterWaveLabSchema, "blob");
  const t = useTranslations("play.matter-wave-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const [playing, setPlaying] = useState(true);
  const [run, setRun] = useState({ hits: 0 });
  const [count, setCount] = useState<RunCount>({ hits: 0, meanCos: 0 });
  // With reduced motion the bench opens still, with a finished pattern; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    setPlaying(false);
    setRun({ hits: STILL_HITS });
  }, [reduced]);

  const state = useMemo(() => normaliseState(raw), [raw]);

  /** Another particle or target is another experiment, and starts on a clean screen. */
  function update(next: Partial<MatterWaveLabState>) {
    const after = normaliseState({ ...state, ...next });
    if (after.particle !== state.particle || after.target !== state.target) {
      setRun({ hits: reduced && !playing ? STILL_HITS : 0 });
    }
    setState(after);
  }

  const labels = useMemo<CanvasLabels>(
    () => ({
      source: t("canvas.source"),
      screenSide: t("canvas.screenSide"),
      notToScale: t("canvas.notToScale"),
      record: t("canvas.record"),
      screenFace: t("canvas.screenFace"),
      hitsAxis: t("canvas.hitsAxis"),
      positionAxis: t("canvas.positionAxis"),
      radiusAxis: t("canvas.radiusAxis"),
      fringe: t("canvas.fringe"),
      darkBand: t("canvas.darkBand"),
    }),
    [t],
  );

  const ariaLabel = t(`canvasLabel.${state.target}`, {
    particle: t(`particles.${state.particle}`),
    lambda: formatSi(beamReadings(state.particle, state.drive).lambda, "m"),
    record: Math.round(state.which * 100),
    metal: t(`metals.${state.metal}`),
  });

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            state={state}
            run={run}
            playing={playing}
            labels={labels}
            ariaLabel={ariaLabel}
            onCount={setCount}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${state.target}.a`), t(`hint.${state.target}.b`)]} />

      <SidePanel
        state={state}
        count={count}
        playing={playing}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onPreset={(id) => update(PRESETS[id])}
        onChange={update}
      />

      <Controls
        state={state}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onClear={() => setRun({ hits: 0 })}
        onChange={update}
      />
    </div>
  );
}
