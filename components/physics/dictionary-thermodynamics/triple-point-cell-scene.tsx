"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LINES, meltingTemperature, sublimationPressure, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";
import { tripleCellState } from "@/lib/physics/thermodynamics/water-saturation";

/** The cell: half a kilogram of water substance, half of it frozen at the start. */
const MASS_KG = 0.5;
const ICE_START = 0.5;
const T_MIN_K = 256;
const T_MAX_K = 288;
const P_MAX_PA = 1600;
const TRIPLE = LINES.water;

/**
 * Dictionary figure (triple point): a sealed cell of pure water with ice,
 * liquid and vapour inside, beside the pressure–temperature map around the
 * triple point. Heat added or removed changes how much ice there is, and the
 * state stays on the triple point until one phase is used up. Then it leaves
 * along the liquid–vapour line or the ice–vapour line.
 */
export function TriplePointCellScene() {
  const t = useTranslations("scenes.triplePointCell");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 410,
    minHeight: 290,
    initialWidth: 600,
    fullView: "fill",
  });
  const [heatKJ, setHeatKJ] = useState(0);

  const state = tripleCellState(heatKJ * 1000, MASS_KG, ICE_START);
  const phases = state.threePhases ? "three" : state.iceFraction > 0 ? "iceVapour" : "waterVapour";

  const u = (n: number) => n * tokens.scale;
  // The cell on one side, the map on the other.
  const cellW = Math.min(u(150), Math.max(u(78), width * 0.24));
  const cellX = u(12);
  const gx = cellX + cellW + u(50);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const legendH = u(50);
  const cellY = gy;
  const cellH = gh + u(30) - legendH;
  const xOf = (K: number) => gx + ((K - T_MIN_K) / (T_MAX_K - T_MIN_K)) * gw;
  const yOf = (pa: number) => gy + gh - (pa / P_MAX_PA) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const triplePx = { x: xOf(TRIPLE.tripleK), y: yOf(TRIPLE.triplePa) };
  const statePx = { x: xOf(state.tempK), y: yOf(state.pressurePa) };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= cellX && px <= cellX + cellW && py >= cellY && py <= cellY + cellH) return "ice";
    if (!inPlot(px, py)) return null;
    if (Math.hypot(px - statePx.x, py - statePx.y) < u(12)) return state.threePhases ? "triple" : "phases";
    if (Math.hypot(px - triplePx.x, py - triplePx.y) < u(11)) return "triple";
    const K = T_MIN_K + ((px - gx) / gw) * (T_MAX_K - T_MIN_K);
    const line = K < TRIPLE.tripleK ? sublimationPressure("water", K) : vapourPressure("water", K);
    if (Math.abs(py - yOf(line)) < u(9)) return "pressure";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ── The cell ──────────────────────────────────────────────────────────
    const wall = u(2);
    const inX = cellX + wall;
    const inW = cellW - 2 * wall;
    const inTop = cellY + u(10);
    const inBottom = cellY + cellH - wall;
    const level = inTop + (inBottom - inTop) * 0.2; // surface of the water
    const wellW = Math.max(u(14), inW * 0.2);
    const wellX = cellX + cellW / 2 - wellW / 2;
    const wellBottom = inTop + (inBottom - inTop) * 0.82;
    const iceColor = tokens.cyan;
    const waterColor = tokens.blue;

    // Water, or ice everywhere when nothing liquid is left.
    ctx.fillStyle = hexToRgba(waterColor, 0.28);
    ctx.fillRect(inX, level, inW, inBottom - level);
    // The ice mantle grows outwards from the well.
    const reach = wellW / 2 + state.iceFraction * (inW / 2 - wellW / 2);
    const iceX = cellX + cellW / 2 - reach;
    const iceBottom = Math.min(inBottom, wellBottom + state.iceFraction * (inBottom - wellBottom));
    if (state.iceFraction > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(iceX, level, reach * 2, iceBottom - level);
      ctx.clip();
      ctx.fillStyle = tokens.bg;
      ctx.fillRect(iceX, level, reach * 2, iceBottom - level);
      ctx.fillStyle = hexToRgba(iceColor, key === "ice" ? 0.4 : 0.25);
      ctx.fillRect(iceX, level, reach * 2, iceBottom - level);
      // Hatching, so ice is told from water without colour.
      ctx.strokeStyle = hexToRgba(iceColor, 0.75);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let d = -cellH; d < cellW + cellH; d += u(7)) {
        ctx.moveTo(cellX + d, inBottom);
        ctx.lineTo(cellX + d + (inBottom - level), level);
      }
      ctx.stroke();
      ctx.restore();
    }
    // The thermometer well, open at the top.
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(wellX, cellY - u(4), wellW, wellBottom - cellY + u(4));
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(wellX, cellY - u(4));
    ctx.lineTo(wellX, wellBottom);
    ctx.lineTo(wellX + wellW, wellBottom);
    ctx.lineTo(wellX + wellW, cellY - u(4));
    ctx.stroke();
    // The glass.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = wall;
    ctx.beginPath();
    ctx.moveTo(wellX, inTop);
    ctx.lineTo(cellX + wall / 2, inTop);
    ctx.lineTo(cellX + wall / 2, inBottom);
    ctx.lineTo(cellX + cellW - wall / 2, inBottom);
    ctx.lineTo(cellX + cellW - wall / 2, inTop);
    ctx.lineTo(wellX + wellW, inTop);
    ctx.stroke();
    // The water surface.
    ctx.strokeStyle = hexToRgba(waterColor, 0.9);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(inX, level);
    ctx.lineTo(wellX, level);
    ctx.moveTo(wellX + wellW, level);
    ctx.lineTo(inX + inW, level);
    ctx.stroke();

    // Legend under the cell.
    const legend: [string, string, "empty" | "plain" | "hatch"][] = [
      [t("vapourName"), tokens.amber, "empty"],
      [t("waterName"), waterColor, "plain"],
      [t("iceName"), iceColor, "hatch"],
    ];
    legend.forEach(([name, color, style], i) => {
      const ly = cellY + cellH + u(11) + i * u(14);
      const s = u(9);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      if (style !== "empty") {
        ctx.fillStyle = hexToRgba(color, 0.3);
        ctx.fillRect(cellX, ly - s / 2, s, s);
      }
      ctx.strokeRect(cellX, ly - s / 2, s, s);
      if (style === "hatch") {
        ctx.beginPath();
        ctx.moveTo(cellX, ly + s / 2);
        ctx.lineTo(cellX + s, ly - s / 2);
        ctx.stroke();
      }
      drawLabel(ctx, name, cellX + s + u(5), ly, { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" });
    });

    // ── The map around the triple point ───────────────────────────────────
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const K of [260, 270, 280]) {
      ctx.moveTo(xOf(K), gy);
      ctx.lineTo(xOf(K), gy + gh);
    }
    for (const pa of [500, 1000, 1500]) {
      ctx.moveTo(gx, yOf(pa));
      ctx.lineTo(gx + gw, yOf(pa));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();
    const N = 60;
    const lineFocus = key === "pressure";
    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(lineFocus ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const K = T_MIN_K + (i / N) * (TRIPLE.tripleK - T_MIN_K);
      const p = { x: xOf(K), y: yOf(sublimationPressure("water", K)) };
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    for (let i = 0; i <= N; i++) {
      const K = TRIPLE.tripleK + (i / N) * (T_MAX_K - TRIPLE.tripleK);
      ctx.lineTo(xOf(K), yOf(vapourPressure("water", K)));
    }
    ctx.stroke();
    // The melting line: at this scale it goes straight up.
    ctx.strokeStyle = tokens.cyan;
    ctx.globalAlpha = lineFocus ? 0.35 : 1;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(triplePx.x, triplePx.y);
    ctx.lineTo(xOf(meltingTemperature("water", P_MAX_PA) ?? TRIPLE.tripleK), yOf(P_MAX_PA));
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.restore();

    // Guides from the state point to both axes.
    const focusState = key === "temperature" || key === "pressure" || key === "phases" || key === "heat";
    ctx.setLineDash([u(4), u(3)]);
    ctx.strokeStyle = focusState ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = focusState ? u(1.5) : 1;
    ctx.beginPath();
    ctx.moveTo(gx, statePx.y);
    ctx.lineTo(statePx.x, statePx.y);
    ctx.lineTo(statePx.x, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(triplePx.x, triplePx.y, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (key === "triple") drawFocusRing(ctx, triplePx.x, triplePx.y, u(13), tokens.textBright, tokens.scale);
    // The state of the cell: a ring while it sits on the triple point, so both show.
    ctx.strokeStyle = tokens.magenta;
    ctx.fillStyle = tokens.magenta;
    ctx.lineWidth = u(2.5);
    ctx.beginPath();
    ctx.arc(statePx.x, statePx.y, u(state.threePhases ? 8 : 5.5), 0, Math.PI * 2);
    if (state.threePhases) ctx.stroke();
    else ctx.fill();
    if (focusState && !state.threePhases) drawFocusRing(ctx, statePx.x, statePx.y, u(11), tokens.magenta, tokens.scale);

    // Labels after the lines.
    for (const K of [260, 270, 280]) {
      drawLabel(ctx, String(K), xOf(K), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    for (const pa of [0, 500, 1000, 1500]) {
      drawLabel(ctx, String(pa), gx - u(6), yOf(pa), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "P (Pa)", gx - u(34), gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "T (K)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const word = (text: string, K: number, pa: number) =>
      drawLabel(ctx, text, xOf(K), yOf(pa), { bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, direction: "inherit" });
    word(t("iceName"), 264, 1150);
    word(t("waterName"), 280.5, 1380);
    word(t("vapourName"), 278, 260);
    drawLabel(ctx, t("tripleTag"), triplePx.x + u(12), triplePx.y + u(14), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Read any point of the map under the pointer.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const K = T_MIN_K + ((pointer.x - gx) / gw) * (T_MAX_K - T_MIN_K);
      const pa = ((gy + gh - pointer.y) / gh) * P_MAX_PA;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, pointer.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.lineTo(pointer.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `${pa.toFixed(0)} Pa`, gx + u(4), pointer.y - u(10), { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, `${K.toFixed(1)} K`, pointer.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  const icePercent = Math.round(state.iceFraction * 100);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "T", value: `${state.tempK.toFixed(2)} K (${(state.tempK - 273.15).toFixed(2)} °C)`, color: "var(--color-magenta)", guideKey: "temperature" },
              { label: "P", value: `${state.pressurePa.toFixed(0)} Pa`, color: "var(--color-amber)", guideKey: "pressure" },
              { label: t("ice"), value: `${icePercent} % : ${100 - icePercent} %`, color: "var(--color-cyan)", guideKey: "ice" },
              { label: t("phases"), value: <span dir="auto">{t(`phasesNow.${phases}`)}</span>, guideKey: "phases" },
              { label: t("triple"), value: `${TRIPLE.tripleK.toFixed(2)} K, ${TRIPLE.triplePa.toFixed(3)} Pa`, guideKey: "triple" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="Q"
            ariaLabel={t("heat")}
            guideKey="heat"
            value={heatKJ}
            min={-100}
            max={100}
            step={1}
            onChange={setHeatKJ}
            display={`${heatKJ > 0 ? "+" : heatKJ < 0 ? "−" : ""}${Math.abs(heatKJ)} kJ`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
