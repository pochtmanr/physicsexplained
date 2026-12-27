"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { PLANT_SECONDS, plantState, type PlantPart } from "@/lib/physics/thermodynamics/dictionary-m3-2";
import { rankineCycle } from "@/lib/physics/thermodynamics/steam";
import { ZERO_CELSIUS_K as ZERO } from "@/lib/physics/thermodynamics/water-saturation";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";

const PLANTS = {
  coal: rankineCycle({ boilerP: 10e6, steamT: 500 + ZERO, condenserT: 45 + ZERO }),
  nuclear: rankineCycle({ boilerP: 6.2e6, steamT: null, condenserT: 45 + ZERO }),
  open: rankineCycle({ boilerP: 1.2e6, steamT: null, condenserT: 100 + ZERO }),
} as const;
type Plant = keyof typeof PLANTS;
type Pt = readonly [number, number];

/** The point a fraction f of the way along a line of straight pieces. */
function along(points: readonly Pt[], f: number): Pt {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let rest = f * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (rest <= lengths[i] || i === lengths.length - 1) {
      const g = lengths[i] ? Math.min(1, rest / lengths[i]) : 0;
      return [points[i][0] + g * (points[i + 1][0] - points[i][0]), points[i][1] + g * (points[i + 1][1] - points[i][1])];
    }
    rest -= lengths[i];
  }
  return points[0];
}

/** "9.6 kPa" or "10.0 MPa". */
const pressure = (P: number) => (P < 1e6 ? `${(P / 1000).toFixed(P < 1e5 ? 1 : 0)} kPa` : `${(P / 1e6).toFixed(1)} MPa`);
const kJ = (v: number) => `${(v / 1000).toFixed(Math.abs(v) < 20_000 ? 1 : 0)} kJ`.replace("-", "−");

/**
 * Dictionary figure (Rankine cycle): the four machines of a steam plant and one
 * kilogram of water on its way round them.
 */
export function SteamPlantScene() {
  const t = useTranslations("scenes.steamPlant");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 380, minHeight: 290, initialWidth: 600, fullView: "fill" });
  const [plant, setPlant] = useState<Plant>("coal");
  const cycle = PLANTS[plant];

  // ---- Layout: boiler on one side, turbine over condenser on the other ----
  const u = (n: number) => n * tokens.scale;
  const boxW = Math.min(u(150), Math.max(u(84), width * 0.24));
  const side = Math.max(u(10), (width - u(760)) / 2);
  const bx = side;
  const tx = width - side - boxW;
  const boxTop = u(44);
  const boxBottom = height - u(52);
  const span = boxBottom - boxTop;
  const small = span * 0.4;
  const boxes: Record<Exclude<PlantPart, "pump">, { x: number; y: number; w: number; h: number }> = {
    boiler: { x: bx, y: boxTop, w: boxW, h: span },
    turbine: { x: tx, y: boxTop, w: boxW, h: small },
    condenser: { x: tx, y: boxBottom - small, w: boxW, h: small },
  };
  const yTop = boxTop + small / 2;
  const yLow = boxBottom - small / 2;
  const boilerMid = bx + boxW / 2;
  const otherMid = tx + boxW / 2;
  const pumpX = (bx + boxW + tx) / 2;
  const pumpR = u(15);
  // Water passes below the names in the boxes.
  const dip = u(11);
  const routes: Record<PlantPart, readonly Pt[]> = {
    pump: [[tx, yLow], [bx + boxW, yLow]],
    boiler: [[bx + boxW, yLow], [boilerMid, yLow], [boilerMid, yTop + dip], [bx + boxW, yTop + dip]],
    turbine: [[bx + boxW, yTop + dip], [otherMid, yTop + dip], [otherMid, boxTop + small]],
    condenser: [[otherMid, boxTop + small], [otherMid, yLow + dip], [tx, yLow + dip], [tx, yLow]],
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - pumpX, y - yLow) < pumpR + u(6)) return "pump";
    for (const key of ["boiler", "turbine", "condenser"] as const) {
      const b = boxes[key];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return key;
    }
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const now = plantState(cycle, time);
    const on = (key: string) => activeKey === key;

    // ---- Pipes: water thin, steam wide ----
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(4);
    polyline(ctx, [[bx + boxW, yLow], [tx, yLow]]);
    ctx.stroke();
    ctx.lineWidth = u(10);
    polyline(ctx, [[bx + boxW, yTop + dip], [tx, yTop + dip]]);
    ctx.stroke();
    polyline(ctx, [[otherMid, boxTop + small], [otherMid, boxBottom - small]]);
    ctx.stroke();

    // ---- Machines ----
    for (const key of ["boiler", "turbine", "condenser"] as const) {
      const b = boxes[key];
      const here = now.part === key;
      const color = key === "boiler" ? tokens.amber : key === "turbine" ? tokens.cyan : tokens.blue;
      ctx.fillStyle = tokens.bg;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = hexToRgba(color, on(key) ? 0.3 : here ? 0.2 : 0.09);
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) || here ? 3 : 1.5);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    }
    ctx.beginPath();
    ctx.arc(pumpX, yLow, pumpR, 0, Math.PI * 2);
    ctx.fillStyle = tokens.bg;
    ctx.fill();
    ctx.fillStyle = hexToRgba(tokens.cyan, on("pump") ? 0.3 : 0.1);
    ctx.fill();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("pump") || now.part === "pump" ? 3 : 1.5);
    ctx.stroke();

    // ---- Energy across the boundary ----
    const foot = height - u(24);
    drawArrow(ctx, boilerMid, foot, boilerMid, boxBottom + u(3), tokens.amber, u(4), u(9));
    drawArrow(ctx, otherMid, boxBottom + u(3), otherMid, foot, tokens.blue, u(3), u(8));
    drawArrow(ctx, otherMid, boxTop - u(3), otherMid, u(24), tokens.cyan, u(3.5), u(9));
    drawArrow(ctx, pumpX, foot, pumpX, yLow + pumpR + u(3), tokens.cyan, u(1.5), u(6));

    const label = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center" as const, scale: tokens.scale };
    const name = { ...label, font: tokens.fontLabel, color: tokens.textBright };
    drawLabel(ctx, t("boiler"), boilerMid, yTop - u(8), name);
    drawLabel(ctx, t("turbine"), otherMid, yTop - u(8), name);
    drawLabel(ctx, t("condenser"), otherMid, yLow - u(8), name);
    drawLabel(ctx, t("pump"), pumpX, yLow - pumpR - u(11), name);
    drawLabel(ctx, `${t("heat")} ${kJ(cycle.heatIn)}`, boilerMid, height - u(11), { ...label, color: tokens.amber });
    drawLabel(ctx, `${t("heat")} ${kJ(cycle.heatOut)}`, otherMid, height - u(11), { ...label, color: tokens.blue });
    drawLabel(ctx, `${t("work")} ${kJ(cycle.turbineWork)}`, otherMid, u(12), { ...label, color: tokens.cyan });
    drawLabel(ctx, kJ(cycle.pumpWork), pumpX, height - u(11), { ...label, color: tokens.cyan });

    // ---- The kilogram of water: a full disc as liquid, a ring of dots as steam ----
    const [x, y] = along(routes[now.part], now.f);
    const wet = 1 - now.vapour;
    ctx.fillStyle = hexToRgba(tokens.bg, 0.8);
    ctx.beginPath();
    ctx.arc(x, y, u(11), 0, Math.PI * 2);
    ctx.fill();
    if (wet > 0) dot(ctx, x, y, u(2 + 4.5 * Math.sqrt(wet)), tokens.textBright);
    if (now.vapour > 0) {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        dot(ctx, x + Math.cos(a) * u(8), y + Math.sin(a) * u(8), u(1 + 1.2 * now.vapour), tokens.textBright);
      }
    }
    if (on("state") || on("form")) drawFocusRing(ctx, x, y, u(15), tokens.textBright, tokens.scale);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: PLANT_SECONDS });
  const now = plantState(cycle, playback.time);
  const form =
    now.form === "mixture" ? t("forms.mixture", { percent: Math.round(100 * now.vapour) }) : t(`forms.${now.form}`);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("state"), value: `${(now.T - ZERO).toFixed(0)} °C, ${pressure(now.P)}`, guideKey: "state" },
              { label: t("form"), value: form, guideKey: "form" },
              { label: t("heatIn"), value: kJ(now.heatIn), color: "var(--color-amber)", guideKey: "boiler" },
              { label: t("workDone"), value: kJ(now.work), color: "var(--color-cyan)", guideKey: "turbine" },
              { label: t("heatOut"), value: kJ(now.heatOut), color: "var(--color-blue)", guideKey: "condenser" },
              { label: t("efficiency"), value: `${(100 * cycle.efficiency).toFixed(1)} %`, guideKey: "efficiency" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="plant"
            label={t("plant")}
            options={(["coal", "nuclear", "open"] as const).map((key) => ({ key, label: t(`plants.${key}`) }))}
            value={plant}
            onChange={setPlant}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
