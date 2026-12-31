"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { BILAYER_M, SECOND_LAYER_K, ZERO_C, moltenBilayers } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { signed, strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";

const LENGTH = 12;
const LAYERS = 6;
/** Height of the zigzag inside a double layer, as a share of the layer spacing. */
const ZIGZAG = 0.25;

/** A smooth wander that belongs to one molecule: two slow waves with their own phases. */
function wander(seed: number, clock: number): number {
  return 0.6 * Math.sin(1.7 * clock + seed * 2.399) + 0.4 * Math.sin(2.9 * clock + seed * 4.1);
}

/**
 * Premelting, dictionary figure: ice seen from the side, one double layer of
 * molecules on another. The outer layers lose their order below 0 °C, the
 * first by −38 °C and the second at −16 °C.
 */
export function MoltenLayersScene() {
  const t = useTranslations("scenes.moltenLayers");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55, maxHeight: 380, minHeight: 270, initialWidth: 620, fullView: "fill",
  });
  const [tempC, setTempC] = useState(-25);
  const molten = moltenBilayers(tempC + ZERO_C);

  const u = (n: number) => n * tokens.scale;
  const top = u(48);
  const step = (height - top - u(14)) / LAYERS;
  const yOf = (layer: number, upper: boolean) => top + (LAYERS - 0.5 - layer) * step + (upper ? -1 : 1) * ZIGZAG * step;
  const dx = step * 0.82;
  const columns = Math.ceil(width / dx) + 1;
  const edge = top + molten * step;

  const { activeKey } = useSceneHover(canvasRef, (_x, y) => {
    if (y < top) return null;
    if (y < edge) return y < top + step ? "layers" : "thickness";
    return "crystal";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: LENGTH,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const filmOn = activeKey === "layers" || activeKey === "thickness";
      ctx.fillStyle = hexToRgba(tokens.cyan, filmOn ? 0.2 : 0.1);
      ctx.fillRect(0, top - step * 0.1, width, edge - top + step * 0.1);

      // Neighbouring double layers are mirror images, so an upper molecule lies under a lower one.
      const place = (layer: number, column: number) => {
        const upper = (column + layer) % 2 === 1;
        const seed = layer * 37 + column * 11;
        const loose = layer >= LAYERS - molten;
        const size = loose ? 0.27 * step : 0.035 * step;
        const pace = loose ? 1 : 3.5;
        return {
          upper,
          loose,
          x: column * dx + size * wander(seed, clock * pace),
          y: yOf(layer, upper) + size * 0.8 * wander(seed + 5, clock * pace),
        };
      };
      ctx.strokeStyle = activeKey === "crystal" || activeKey === "neighbours" ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(activeKey === "neighbours" ? 2.2 : 1.4);
      for (let layer = 0; layer < LAYERS - molten; layer++) {
        for (let c = 0; c < columns; c++) {
          const a = place(layer, c);
          if (c + 1 < columns) {
            const b = place(layer, c + 1);
            strokeLine(ctx, a.x, a.y, b.x, b.y);
          }
          if (a.upper && layer + 1 < LAYERS - molten) {
            const b = place(layer + 1, c);
            strokeLine(ctx, a.x, a.y, b.x, b.y);
          }
        }
      }
      const r = Math.max(u(3), step * 0.13);
      for (let layer = 0; layer < LAYERS; layer++) {
        for (let c = 0; c < columns; c++) {
          const m = place(layer, c);
          dot(ctx, m.x, m.y, r, m.loose ? tokens.cyan : tokens.blue);
        }
      }
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
      drawLabel(ctx, t("vapourTag"), width / 2, u(16), { ...plate, plate: undefined, color: tokens.textLabel, align: "center" });
      drawLabel(ctx, t("filmTag"), u(10), top + (edge - top) / 2, { ...plate, color: tokens.cyan });
      drawLabel(ctx, t("iceTag"), u(10), (edge + height) / 2, { ...plate, color: tokens.textBright });
    },
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} />
        <SceneReadout
          items={[
            { label: t("layers"), value: String(molten), color: "var(--color-cyan)", guideKey: "layers" },
            { label: t("thickness"), value: `${((molten * BILAYER_M) / 1e-9).toFixed(2)} nm`, guideKey: "thickness" },
            { label: t("neighbours"), value: "4", guideKey: "neighbours" },
            { label: t("second"), value: `${signed(SECOND_LAYER_K - ZERO_C, 0)} °C`, guideKey: "second" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("temperature")} guideKey="temperature" value={tempC} min={-38} max={-3} step={1} onChange={setTempC} display={`${signed(tempC, 0)} °C`}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
