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
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { JAR, closedJar } from "@/lib/physics/thermodynamics/named-processes";
import { signed } from "./heat-kit";
import { drawGas, polyline, vesselWidth } from "./m24-kit";

const T_AXIS = 700;
const P_AXIS = 270;
const ZERO_C = 273.15;
const NOW = { min: -70, max: 400 };
const LID_FULL = 740;

/**
 * Dictionary figure (isochoric process): a litre of dry air closed into a jar
 * at room pressure, then warmed or cooled. The volume cannot change, so the
 * pressure follows the temperature in kelvin along a line through zero.
 */
export function ClosedJarScene() {
  const t = useTranslations("scenes.closedJar");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [closedAt, setClosedAt] = useState(20);
  const [now, setNow] = useState(200);
  const s = closedJar(closedAt, now);
  const outside = JAR.outside / 1000;
  const kPa = s.P / 1000;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const jw = vesselWidth(width, tokens.scale);
  const jl = u(12);
  const jarTop = height * 0.3;
  const jarBase = height - u(26);
  const gx = jl + jw + u(46);
  const gy = u(28);
  const gw = width - gx - u(14);
  const gh = height - gy - u(30);
  const xOf = (K: number) => gx + (K / T_AXIS) * gw;
  const yOf = (p: number) => gy + gh - (p / P_AXIS) * gh;
  const closedK = closedAt + ZERO_C;
  const nowK = now + ZERO_C;
  const pAt = (K: number) => (outside * K) / closedK;
  const p0 = { x: xOf(closedK), y: yOf(outside) };
  const p1 = { x: xOf(nowK), y: yOf(kPa) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x <= jl + jw + u(6)) {
      if (y >= jarTop) return "heat";
      return y > jarTop - u(60) ? "push" : null;
    }
    if (x < gx || x > gx + gw || y < gy || y > gy + gh) return null;
    if (Math.hypot(x - p1.x, y - p1.y) < u(12)) return "pressure";
    if (Math.hypot(x - p0.x, y - p0.y) < u(12)) return "closed";
    if (Math.abs(y - yOf(outside)) < u(6)) return "push";
    const K = ((x - gx) / gw) * T_AXIS;
    return Math.abs(y - yOf(pAt(K))) < u(9) ? "pressure" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };

    // ---- Jar ----
    const bulge = Math.max(-1, Math.min(1, s.push / LID_FULL)) * u(9);
    drawGas(ctx, tokens, { x: jl, y: jarTop, w: jw, h: jarBase - jarTop }, (now - NOW.min) / (NOW.max - NOW.min));
    ctx.strokeStyle = on("heat") ? tokens.amber : tokens.textDim;
    ctx.lineWidth = u(on("heat") ? 2.5 : 1.75);
    polyline(ctx, [
      [jl, jarTop],
      [jl, jarBase],
      [jl + jw, jarBase],
      [jl + jw, jarTop],
    ]);
    ctx.stroke();
    ctx.strokeStyle = on("push") ? tokens.magenta : tokens.textBright;
    ctx.lineWidth = u(3.5);
    ctx.beginPath();
    ctx.moveTo(jl - u(3), jarTop);
    ctx.quadraticCurveTo(jl + jw / 2, jarTop - 2 * bulge, jl + jw + u(3), jarTop);
    ctx.stroke();
    const length = (Math.abs(s.push) / LID_FULL) * (jarTop - u(34));
    if (length > u(9)) {
      const mid = jl + jw / 2;
      const low = jarTop - u(5) - Math.max(0, bulge);
      if (s.push > 0) drawArrow(ctx, mid, low, mid, low - length, tokens.magenta, u(2), u(7));
      else drawArrow(ctx, mid, low - length, mid, low, tokens.magenta, u(2), u(7));
    }

    // ---- Axes ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const K of [200, 400, 600]) {
      polyline(ctx, [
        [xOf(K), gy],
        [xOf(K), gy + gh],
      ]);
      ctx.stroke();
    }
    for (const p of [50, 100, 150, 200, 250]) {
      polyline(ctx, [
        [gx, yOf(p)],
        [gx + gw, yOf(p)],
      ]);
      ctx.stroke();
      drawLabel(ctx, String(p), gx - u(6), yOf(p), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.gridHeavy;
    polyline(ctx, [
      [gx, gy],
      [gx, gy + gh],
      [gx + gw, gy + gh],
    ]);
    ctx.stroke();
    drawLabel(ctx, "P (kPa)", gx, gy - u(13), small);
    const name = drawLabel(ctx, "T (K)", gx + gw, gy + gh + u(13), { ...small, align: "right" });
    for (const K of [0, 200, 400, 600]) {
      if (xOf(K) + u(14) < name.x) drawLabel(ctx, String(K), xOf(K), gy + gh + u(13), { ...small, align: "center" });
    }

    // ---- Pressure of the room, and the line of constant volume ----
    ctx.strokeStyle = on("push") ? tokens.magenta : tokens.textDim;
    ctx.lineWidth = on("push") ? u(2) : 1;
    ctx.setLineDash([u(2), u(4)]);
    polyline(ctx, [
      [gx, yOf(outside)],
      [gx + gw, yOf(outside)],
    ]);
    ctx.stroke();
    const seen = NOW.min + ZERO_C;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    ctx.setLineDash([u(4), u(4)]);
    polyline(ctx, [
      [xOf(0), yOf(0)],
      [xOf(seen), yOf(pAt(seen))],
    ]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = u(on("pressure") ? 3.5 : 2.25);
    const last = NOW.max + ZERO_C;
    polyline(ctx, [
      [xOf(seen), yOf(pAt(seen))],
      [xOf(last), yOf(pAt(last))],
    ]);
    ctx.stroke();

    // The state now, read off on both axes.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    polyline(ctx, [
      [gx, p1.y],
      [p1.x, p1.y],
      [p1.x, gy + gh],
    ]);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(ctx, p0.x, p0.y, u(5), tokens.textBright);
    dot(ctx, p0.x, p0.y, u(2.25), tokens.bg);
    dot(ctx, p1.x, p1.y, u(6), tokens.amber);
    if (on("closed")) drawFocusRing(ctx, p0.x, p0.y, u(11), tokens.textBright, tokens.scale);
    if (on("pressure") || on("heat")) drawFocusRing(ctx, p1.x, p1.y, u(12), tokens.amber, tokens.scale);

    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    placeLabel(
      ctx,
      `${signed(now, 0)} °C`,
      [
        { x: p1.x + u(9), y: p1.y + u(13) },
        { x: p1.x - u(9), y: p1.y - u(13), align: "right" },
      ],
      { ...plate, direction: "ltr", color: tokens.amber },
      taken,
    );
    placeLabel(
      ctx,
      t("closedTag"),
      [
        { x: p0.x + u(8), y: p0.y + u(14) },
        { x: p0.x - u(8), y: p0.y - u(14), align: "right" },
      ],
      { ...plate, color: tokens.textBright },
      taken,
    );
    placeLabel(ctx, t("roomTag"), [{ x: gx + gw, y: yOf(outside) + u(13), align: "right" }], { ...plate, color: tokens.textLabel }, taken);

    if (pointer && pointer.x > gx && pointer.x < gx + gw && pointer.y > gy && pointer.y < gy + gh) {
      const K = ((pointer.x - gx) / gw) * T_AXIS;
      const p = pAt(K);
      if (p < P_AXIS) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(xOf(K), yOf(p), u(4.5), 0, Math.PI * 2);
        ctx.stroke();
        const guide = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
        drawLabel(ctx, `${p.toFixed(0)} kPa`, gx + u(3), yOf(p) - u(10), guide);
        drawLabel(ctx, `${K.toFixed(0)} K`, xOf(K), gy + gh - u(10), { ...guide, align: "center" });
      }
    }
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
              { label: "P", value: `${kPa.toFixed(1)} kPa`, color: "var(--color-cyan)", guideKey: "pressure" },
              { label: "Q = ΔU", value: `${signed(s.Q, 0)} J`, color: "var(--color-amber)", guideKey: "heat" },
              { label: "W", value: "0 J", guideKey: "work" },
              { label: t("push"), value: `${signed(s.push, 0)} N`, color: "var(--color-magenta)", guideKey: "push" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("now")}
            guideKey="now"
            value={now}
            min={NOW.min}
            max={NOW.max}
            step={5}
            onChange={setNow}
            display={`${signed(now, 0)} °C`}
          />
          <SceneSlider label={t("closed")} guideKey="closed" value={closedAt} min={0} max={95} step={5} onChange={setClosedAt} display={`${closedAt} °C`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
