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
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { R_GAS } from "@/lib/physics/thermodynamics/calorimetry";
import { GAMMA_GASES, type GammaGas } from "@/lib/physics/thermodynamics/gas-gamma";
import { heatCapacityPair } from "@/lib/physics/thermodynamics/named-processes";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";

const GASES: readonly GammaGas[] = ["helium", "hydrogen", "nitrogen", "carbonDioxide"];
const T_MIN = 50;
const T_MAX = 2500;
const C_AXIS = 68;
const SPAN = Math.log(T_MAX / T_MIN);
const STEPS = 200;

/** Slider position (0 to STEPS) to a temperature rounded to two or three figures. */
const toTemperature = (k: number) => {
  const T = T_MIN * Math.exp((k / STEPS) * SPAN);
  return T < 100 ? Math.round(T) : T < 1000 ? Math.round(T / 5) * 5 : Math.round(T / 50) * 50;
};
const toPosition = (T: number) => Math.round((Math.log(T / T_MIN) / SPAN) * STEPS);

/**
 * Dictionary figure (C_V and C_P): the two molar heat capacities of a gas
 * against temperature, on a logarithmic axis. The lower curve climbs as the
 * molecules begin to turn and to vibrate; the gap to the upper one is always R.
 */
export function HeatCapacityPairScene() {
  const t = useTranslations("scenes.heatCapacityPair");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 390,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [gas, setGas] = useState<GammaGas>("nitrogen");
  const [k, setK] = useState(toPosition(300));
  const T = toTemperature(k);
  const now = heatCapacityPair(gas, T);
  const first = Math.max(T_MIN, GAMMA_GASES[gas].from);

  const u = (n: number) => n * tokens.scale;
  const gx = u(34);
  const gy = u(28);
  const gw = width - gx - u(16);
  const gh = height - gy - u(30);
  const xOf = (K: number) => gx + (Math.log(K / T_MIN) / SPAN) * gw;
  const yOf = (c: number) => gy + gh - (c / C_AXIS) * gh;
  const kelvinAt = (x: number) => T_MIN * Math.exp(((x - gx) / gw) * SPAN);
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    const v = heatCapacityPair(gas, kelvinAt(x));
    if (!v) return null;
    if (Math.abs(y - yOf(v.cv)) < u(8)) return "cv";
    if (Math.abs(y - yOf(v.cp)) < u(8)) return "cp";
    return y < yOf(v.cv) && y > yOf(v.cp) ? "gap" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const K of [100, 200, 500, 1000, 2000]) {
      polyline(ctx, [
        [xOf(K), gy],
        [xOf(K), gy + gh],
      ]);
      ctx.stroke();
    }
    for (const c of [10, 20, 30, 40, 50, 60]) {
      polyline(ctx, [
        [gx, yOf(c)],
        [gx + gw, yOf(c)],
      ]);
      ctx.stroke();
    }
    ctx.strokeStyle = tokens.gridHeavy;
    polyline(ctx, [
      [gx, gy],
      [gx, gy + gh],
      [gx + gw, gy + gh],
    ]);
    ctx.stroke();
    for (const c of [0, 20, 40, 60]) drawLabel(ctx, String(c), gx - u(6), yOf(c), { ...small, align: "right" });
    drawLabel(ctx, "C (J/(mol·K))", gx, gy - u(13), small);
    const wide = gw > u(330);
    for (const K of wide ? [50, 100, 200, 500, 1000, 2000] : [100, 300, 1000]) {
      drawLabel(ctx, String(K), xOf(K), gy + gh + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, "T (K)", gx + gw, gy - u(13), { ...small, align: "right" });

    // ---- The two curves and the gap between them ----
    const samples = Array.from({ length: 121 }, (_, i) => {
      const K = first * Math.pow(T_MAX / first, i / 120);
      return { x: xOf(K), ...heatCapacityPair(gas, K)! };
    });
    ctx.fillStyle = hexToRgba(tokens.amber, on("gap") ? 0.42 : 0.2);
    polyline(ctx, [
      ...samples.map((s) => [s.x, yOf(s.cp)] as const),
      ...[...samples].reverse().map((s) => [s.x, yOf(s.cv)] as const),
    ]);
    ctx.closePath();
    ctx.fill();
    const curve = (key: "cv" | "cp", color: string) => {
      ctx.globalAlpha = (on("cv") || on("cp")) && !on(key) ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) ? 3.5 : 2.25);
      polyline(ctx, samples.map((s) => [s.x, yOf(s[key])] as const));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    curve("cv", tokens.cyan);
    curve("cp", tokens.magenta);

    const mx = xOf(T);
    ctx.strokeStyle = on("temperature") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = on("temperature") ? u(1.5) : 1;
    ctx.setLineDash([u(4), u(3)]);
    polyline(ctx, [
      [mx, gy],
      [mx, gy + gh],
    ]);
    ctx.stroke();
    ctx.setLineDash([]);

    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    if (now) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(4);
      polyline(ctx, [
        [mx, yOf(now.cv)],
        [mx, yOf(now.cp)],
      ]);
      ctx.stroke();
      dot(ctx, mx, yOf(now.cv), u(5), tokens.cyan);
      dot(ctx, mx, yOf(now.cp), u(5), tokens.magenta);
      if (on("gamma")) {
        drawFocusRing(ctx, mx, yOf(now.cv), u(11), tokens.cyan, tokens.scale);
        drawFocusRing(ctx, mx, yOf(now.cp), u(11), tokens.magenta, tokens.scale);
      }
      const mid = yOf(now.cv + R_GAS / 2);
      placeLabel(
        ctx,
        "R",
        [
          { x: mx + u(6), y: mid },
          { x: mx - u(6), y: mid, align: "right" },
        ],
        { ...plate, direction: "ltr", color: tokens.amber },
        taken,
      );
    } else {
      placeLabel(
        ctx,
        t("notGas"),
        [{ x: mx + u(5), y: yOf(8) }],
        { ...plate, color: tokens.textLabel },
        taken,
      );
    }
    // Names of the curves, at the first place along them that is free.
    const name = (text: string, key: "cv" | "cp", side: 1 | -1, color: string) =>
      placeLabel(
        ctx,
        text,
        [18, 40, 64, 88].map((i) => ({ x: samples[i].x, y: yOf(samples[i][key]) + side * u(13), align: "center" as const })),
        { ...plate, direction: "ltr", color },
        taken,
      );
    name("C_V", "cv", 1, tokens.cyan);
    name("C_P", "cp", -1, tokens.magenta);

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const K = kelvinAt(pointer.x);
      const v = heatCapacityPair(gas, K);
      if (v) {
        const guide = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
        ctx.lineWidth = u(1.5);
        for (const [c, color, dy] of [
          [v.cv, tokens.cyan, 10],
          [v.cp, tokens.magenta, -10],
        ] as const) {
          ctx.strokeStyle = color;
          ctx.beginPath();
          ctx.arc(pointer.x, yOf(c), u(4.5), 0, Math.PI * 2);
          ctx.stroke();
          drawLabel(ctx, c.toFixed(1), gx + u(3), yOf(c) + u(dy), { ...guide, color });
        }
        drawLabel(ctx, `${K.toFixed(0)} K`, pointer.x, gy + gh - u(10), { ...guide, color: tokens.textBright, align: "center" });
      }
    }
  });

  const none = "—";
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "C_V", value: now ? now.cv.toFixed(1) : none, color: "var(--color-cyan)", guideKey: "cv" },
              { label: "C_P", value: now ? now.cp.toFixed(1) : none, color: "var(--color-magenta)", guideKey: "cp" },
              { label: "C_P − C_V", value: now ? (now.cp - now.cv).toFixed(2) : none, color: "var(--color-amber)", guideKey: "gap" },
              { label: "γ", value: now ? now.gamma.toFixed(2) : none, guideKey: "gamma" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={k}
            min={0}
            max={STEPS}
            step={1}
            onChange={setK}
            display={`${T} K`}
          />
          <ChoiceRow
            guideKey="gas"
            label={t("gas")}
            options={GASES.map((key) => ({ key, label: t(`gases.${key}`) }))}
            value={gas}
            onChange={setGas}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
