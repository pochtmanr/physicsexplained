"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { Controls } from "./controls";
import { LabCanvas, type CanvasLabels } from "./lab-canvas";
import { LAMPS } from "./lines";
import { blackbodyReadings, labMetal, photocellReadings } from "./physics";
import { activePreset, presetPatch } from "./presets";
import { quantumLightLabSchema, type QuantumLightLabState } from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.quantum-light-lab.infoOpen";

export function QuantumLightLabPlayground() {
  const [state, setState] = usePlaygroundState(quantumLightLabSchema, "blob");
  const t = useTranslations("play.quantum-light-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const [playing, setPlaying] = useState(true);
  // With reduced motion the photocell starts still; pressing play is an explicit choice.
  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  // A shared link may carry a line index from a longer list; keep it in range.
  const lineCount = LAMPS[state.lamp].lines.length;
  const safeState = state.line < lineCount ? state : { ...state, line: lineCount - 1 };

  const blackbody = useMemo(() => blackbodyReadings(safeState.temperature), [safeState.temperature]);
  const photocell = useMemo(
    () => photocellReadings(safeState.wavelength, safeState.intensity, labMetal(safeState.metal), safeState.voltage),
    [safeState.wavelength, safeState.intensity, safeState.metal, safeState.voltage],
  );

  function update(next: Partial<QuantumLightLabState>) {
    setState({ ...safeState, ...next });
  }

  /** Back to the defaults of the mode in front of you; the other modes keep their settings. */
  function resetMode() {
    const fresh = quantumLightLabSchema.parse({});
    const fields: Record<QuantumLightLabState["mode"], (keyof QuantumLightLabState)[]> = {
      blackbody: ["temperature", "rayleighJeans"],
      photocell: ["wavelength", "intensity", "metal", "voltage"],
      spectrometer: ["lamp", "line", "wide"],
    };
    const patch: Partial<QuantumLightLabState> = {};
    for (const key of fields[safeState.mode]) Object.assign(patch, { [key]: fresh[key] });
    update(patch);
    if (!reduced) setPlaying(true);
  }

  const labels = useMemo<CanvasLabels>(
    () => ({
      blackbody: {
        axisX: t("canvas.bb.axisX"),
        axisY: t("canvas.bb.axisY"),
        uv: t("canvas.uv"),
        visible: t("canvas.visible"),
        ir: t("canvas.ir"),
        planck: t("canvas.bb.planck"),
        rayleighJeans: t("canvas.bb.rayleighJeans"),
        catastrophe: t("canvas.bb.catastrophe"),
        peak: t("canvas.bb.peak"),
        glow: t("canvas.bb.glow"),
        noGlow: t("canvas.bb.noGlow"),
      },
      photocell: {
        cathode: t("canvas.pc.cathode"),
        collector: t("canvas.pc.collector"),
        lamp: t("canvas.pc.lamp"),
        uv: t("canvas.uv"),
        ir: t("canvas.ir"),
        belowThreshold: t("canvas.pc.belowThreshold"),
        reach: t("canvas.pc.reach"),
        axisV: t("canvas.pc.axisV"),
        axisI: t("canvas.pc.axisI"),
        stopping: t("canvas.pc.stopping"),
        now: t("canvas.pc.now"),
      },
      spectrum: {
        axis: t("canvas.spec.axis"),
        uv: t("canvas.uv"),
        ir: t("canvas.ir"),
        intensityAxis: t("canvas.spec.intensityAxis"),
        levels: t("canvas.spec.levels"),
        broken: t("canvas.spec.broken"),
        ionised: t("canvas.spec.ionised"),
      },
    }),
    [t],
  );

  const line = LAMPS[safeState.lamp].lines[safeState.line];
  const ariaLabel =
    safeState.mode === "blackbody"
      ? t("canvasLabel.blackbody", {
          T: Math.round(safeState.temperature),
          peak: Math.round(blackbody.peakNm),
        })
      : safeState.mode === "photocell"
        ? t("canvasLabel.photocell", {
            lambda: Math.round(safeState.wavelength),
            metal: t(`metals.${safeState.metal}`),
            voltage: safeState.voltage.toFixed(2),
            state: t(photocell.aboveThreshold ? "canvasLabel.above" : "canvasLabel.below"),
          })
        : t("canvasLabel.spectrometer", {
            lamp: t(`lamps.${safeState.lamp}`),
            line: line.nm.toFixed(2),
          });

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            state={safeState}
            peakNm={blackbody.peakNm}
            playing={playing}
            reduced={reduced}
            labels={labels}
            ariaLabel={ariaLabel}
            onSelectLine={(index) => update({ line: index })}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${safeState.mode}.a`), t(`hint.${safeState.mode}.b`)]} />

      <SidePanel
        state={safeState}
        open={infoOpen}
        activePreset={activePreset(safeState)}
        blackbody={blackbody}
        photocell={photocell}
        onOpenChange={changeInfoOpen}
        onPreset={(id) => update(presetPatch(safeState.mode, id))}
        onChange={update}
      />

      <Controls
        state={safeState}
        playing={playing}
        reduced={reduced}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReset={resetMode}
        onChange={update}
      />
    </div>
  );
}
