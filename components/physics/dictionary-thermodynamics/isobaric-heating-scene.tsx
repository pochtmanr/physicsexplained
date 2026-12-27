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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  placeLabel,
  pvFrame,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { ISOBAR_START_T, isobaricHeating, type AtomCount } from "@/lib/physics/thermodynamics/named-processes";
import { ChoiceRow } from "./m14-choice-row";
import { drawGas, polyline, vesselWidth } from "./m24-kit";

const HEAT_MAX = 6000;
const V_MAX = 0.052;
const P_MAX = 450_000;
/** Temperature rise at which the gas is drawn at its warmest tint, K. */
const WARMEST = 290;

/**
 * Dictionary figure (isobaric process): one mole of ideal gas under a loaded
 * piston takes in heat. The pressure is set by the load and stays the same, the
 * piston rises, and the path on the diagram is a horizontal line. A bar shows
 * how the heat is divided. The piston's height is to scale with the volume.
 */
export function IsobaricHeatingScene() {
  const t = useTranslations("scenes.isobaricHeating");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 290,
    initialWidth: 600,
    fullView: "fill",
  });
  const [heat, setHeat] = useState(3000);
  const [pressure, setPressure] = useState(200);
  const [kind, setKind] = useState<AtomCount>("monatomic");
  const P = pressure * 1000;
  const s = isobaricHeating(heat, P, kind);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const cw = vesselWidth(width, tokens.scale);
  const cl = u(10);
  const barH = u(16);
  const barY = height - barH - u(8);
  const frame = pvFrame(
    { left: cl + cw + u(44), top: u(28), width: width - cl - cw - u(44) - u(12), height: barY - u(28) - u(30) },
    V_MAX,
    P_MAX,
  );
  const cylTop = u(10);
  const cylBase = barY - u(16);
  const piston = u(8);
  // Room above the highest piston for its load.
  const perLitre = (cylBase - cylTop - piston - u(8)) / 0.05;
  const gasTop = cylBase - s.V2 * perLitre;
  const startTop = cylBase - s.V1 * perLitre;
  const blocks = Math.round((pressure - 100) / 50);
  const barL = cl;
  const barW = width - 2 * cl;
  const uEnd = barL + (s.dU / HEAT_MAX) * barW;
  const wEnd = uEnd + (s.W / HEAT_MAX) * barW;
  const y0 = frame.y(P);
  const x1 = frame.x(s.V1);
  const x2 = frame.x(s.V2);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y >= barY - u(3)) return x > uEnd && x <= wEnd ? "work" : x >= barL && x <= uEnd ? "energy" : null;
    if (x >= cl && x <= cl + cw) {
      if (y >= gasTop) return "temperature";
      return y >= gasTop - piston - blocks * u(6) - u(4) ? "pressure" : null;
    }
    if (!frame.inside(x, y)) return null;
    if (Math.hypot(x - x2, y - y0) < u(12)) return "temperature";
    if (Math.abs(y - y0) < u(8)) return "pressure";
    return x >= x1 && x <= x2 && y > y0 ? "work" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Cylinder ----
    drawGas(ctx, tokens, { x: cl, y: gasTop, w: cw, h: cylBase - gasTop }, (s.T2 - ISOBAR_START_T) / WARMEST);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    polyline(ctx, [
      [cl, cylTop],
      [cl, cylBase],
      [cl + cw, cylBase],
      [cl + cw, cylTop],
    ]);
    ctx.stroke();
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    polyline(ctx, [
      [cl, startTop],
      [cl + cw, startTop],
    ]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = on("pressure") ? tokens.cyan : tokens.textLabel;
    ctx.fillRect(cl + u(1), gasTop - piston, cw - u(2), piston);
    // One block for every 50 kPa above the pressure of the air.
    ctx.fillStyle = on("pressure") ? tokens.cyan : tokens.textDim;
    for (let i = 0; i < blocks; i++) {
      ctx.fillRect(cl + cw * 0.28, gasTop - piston - (i + 1) * u(6), cw * 0.44, u(5));
    }
    if (startTop - gasTop > u(14)) {
      drawArrow(ctx, cl + cw / 2, startTop, cl + cw / 2, gasTop + u(1), tokens.cyan, u(1.75), u(6));
    }
    if (on("temperature")) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      ctx.strokeRect(cl + u(1), gasTop + u(1), cw - u(2), cylBase - gasTop - u(2));
    }

    // ---- Diagram ----
    drawPvAxes(ctx, tokens, frame, bounds);
    ctx.fillStyle = hexToRgba(tokens.cyan, on("work") ? 0.4 : 0.22);
    ctx.fillRect(x1, y0, x2 - x1, frame.y(0) - y0);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("pressure") ? 4 : 2.5);
    polyline(ctx, [
      [x1, y0],
      [x2, y0],
    ]);
    ctx.stroke();
    if (x2 - x1 > u(34)) drawHead(ctx, (x1 + x2) / 2, y0, 0, u(11), tokens.cyan);
    dot(ctx, x1, y0, u(4.5), tokens.textBright);
    dot(ctx, x2, y0, u(6), tokens.cyan);
    dot(ctx, x2, y0, u(2.5), tokens.bg);
    if (on("temperature")) drawFocusRing(ctx, x2, y0, u(12), tokens.amber, tokens.scale);
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale };
    // The numbers of the pressure axis count as taken.
    const taken = [{ x: 0, y: 0, width: frame.left - u(2), height }];
    placeLabel(
      ctx,
      `${s.T2.toFixed(0)} K`,
      [
        { x: x2 + u(4), y: y0 - u(16) },
        { x: x2, y: y0 - u(16), align: "center" },
        { x: x2, y: y0 - u(16), align: "right" },
      ],
      { ...plate, color: tokens.amber },
      taken,
    );
    if (heat > 0) {
      placeLabel(
        ctx,
        `${ISOBAR_START_T} K`,
        [
          { x: x1, y: y0 - u(16), align: "center" },
          { x: x1, y: y0 - u(16), align: "right" },
        ],
        { ...plate, color: tokens.textBright },
        taken,
      );
    }
    if (x2 - x1 > u(26) && frame.y(0) - y0 > u(26)) {
      placeLabel(ctx, "W", [{ x: (x1 + x2) / 2, y: (y0 + frame.y(0)) / 2, align: "center" }], { ...plate, color: tokens.cyan }, taken);
    }

    // ---- Where the heat went ----
    ctx.fillStyle = on("energy") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
    ctx.fillRect(barL, barY, uEnd - barL, barH);
    ctx.fillStyle = on("work") ? tokens.cyan : hexToRgba(tokens.cyan, 0.8);
    ctx.fillRect(uEnd, barY, wEnd - uEnd, barH);
    ctx.strokeStyle = tokens.panelBorder;
    ctx.lineWidth = 1;
    ctx.strokeRect(barL, barY, barW, barH);
    const inside = { bounds, color: tokens.bg, font: tokens.fontHudSmall, align: "center" } as const;
    if (uEnd - barL > u(24)) drawLabel(ctx, "ΔU", (barL + uEnd) / 2, barY + barH / 2, inside);
    if (wEnd - uEnd > u(14)) drawLabel(ctx, "W", (uEnd + wEnd) / 2, barY + barH / 2, inside);
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "T", value: `${s.T2.toFixed(0)} K`, color: "var(--color-amber)", guideKey: "temperature" },
              { label: "V", value: `${(s.V1 * 1000).toFixed(1)} → ${(s.V2 * 1000).toFixed(1)} L`, guideKey: "volume" },
              { label: "ΔU", value: `${s.dU.toFixed(0)} J`, color: "var(--color-amber)", guideKey: "energy" },
              { label: "W", value: `${s.W.toFixed(0)} J`, color: "var(--color-cyan)", guideKey: "work" },
              { label: "W/Q", value: `${(100 * s.share).toFixed(1)} %`, guideKey: "share" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("heat")} guideKey="heat" value={heat} min={0} max={HEAT_MAX} step={100} onChange={setHeat} display={`${heat} J`} />
          <SceneSlider
            label={t("pressure")}
            guideKey="pressure"
            value={pressure}
            min={100}
            max={400}
            step={50}
            onChange={setPressure}
            display={`${pressure} kPa`}
          />
          <ChoiceRow
            guideKey="gas"
            label={t("gas")}
            options={(["monatomic", "diatomic"] as const).map((key) => ({ key, label: t(`gases.${key}`) }))}
            value={kind}
            onChange={setKind}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
