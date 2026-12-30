"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wallFreeEnergy, wallPressures, wallRest } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";
import { fillDot, scatter } from "./m62-kit";

/** Ten dots to a mole. */
const SIDE_A = scatter(10, 621);
const SIDE_B = scatter(30, 622);

/**
 * Helmholtz free energy, second dictionary figure: a sliding wall between two
 * gases at one temperature. It comes to rest where F of the whole vessel is
 * lowest, which is where the pressures are equal.
 */
export function SlidingWallScene() {
  const t = useTranslations("scenes.slidingWall");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [percent, setPercent] = useState(20);
  const [moles, setMoles] = useState(1);
  const x = percent / 100;
  const F = wallFreeEnergy(x, moles);
  const p = wallPressures(x, moles);
  const rest = wallRest(moles);

  // ---- Layout: the vessel stands exactly over the axis of the graph ----
  const u = (n: number) => n * tokens.scale;
  const left = u(34);
  const right = width - u(16);
  const box = { y: u(30), h: Math.max(u(64), height * 0.2) };
  const plot: Plot = { left, right, top: box.y + box.h + u(34), bottom: height - u(40), x: [0, 1], y: [0, 8] };
  const wallX = toX(plot, x);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(plot, px, py)) return Math.abs(px - toX(plot, rest)) < u(8) ? "rest" : "energy";
    if (py < box.y - u(20) || py > box.y + box.h) return null;
    if (Math.abs(px - wallX) < u(10)) return "wall";
    return px < wallX ? "pressureA" : "pressureB";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- The vessel: the deeper the colour, the higher the pressure ----
    const shade = (pressure: number) => Math.min(0.45, 0.07 * pressure);
    ctx.fillStyle = hexToRgba(tokens.cyan, shade(p.a) + (on("pressureA") ? 0.12 : 0));
    ctx.fillRect(left, box.y, wallX - left, box.h);
    ctx.fillStyle = hexToRgba(tokens.magenta, shade(p.b) + (on("pressureB") ? 0.12 : 0));
    ctx.fillRect(wallX, box.y, right - wallX, box.h);
    const inside = (from: number, to: number, f: number) => from + u(5) + f * Math.max(0, to - from - u(10));
    for (const d of SIDE_A) fillDot(ctx, inside(left, wallX, d.x), inside(box.y, box.y + box.h, d.y), u(2.4), tokens.cyan);
    for (const d of SIDE_B.slice(0, Math.round(10 * moles))) {
      const [X, Y] = [inside(wallX, right, d.x), inside(box.y, box.y + box.h, d.y)];
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.4);
      ctx.strokeRect(X - u(2), Y - u(2), u(4), u(4));
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.strokeRect(left, box.y, right - left, box.h);
    ctx.fillStyle = tokens.textBright;
    ctx.fillRect(wallX - u(on("wall") ? 4 : 3), box.y, u(on("wall") ? 8 : 6), box.h);
    const word = { bounds, font: tokens.fontHudSmall, direction: "inherit" } as const;
    drawLabel(ctx, `A: ${t("oneMole")}`, left, box.y - u(12), { ...word, color: tokens.cyan });
    drawLabel(ctx, `B: ${moles.toFixed(1)} mol`, right, box.y - u(12), { ...word, color: tokens.magenta, align: "right" });
    // Net push on the wall, longer for a larger difference of pressure.
    const push = p.a - p.b;
    if (Math.abs(push) > 0.02) {
      const dir = Math.sign(push);
      const reach = Math.min(u(12) + Math.abs(push) * u(12), u(46), (dir > 0 ? right - wallX : wallX - left) - u(8));
      if (reach > u(9)) drawArrow(ctx, wallX + dir * u(4), box.y + box.h / 2, wallX + dir * (u(4) + reach), box.y + box.h / 2, tokens.amber, u(3), u(8));
    }

    // ---- F of the whole vessel against the place of the wall ----
    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, 1, 0.25, (v) => String(v)), yTicks: ticks(0, 8, 2), yName: t("energyAxis"), xName: t("shareAxis"),
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("rest") ? 2 : 1);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, toX(plot, rest), plot.top, toX(plot, rest), plot.bottom);
    ctx.setLineDash([]);
    const f = (v: number) => (v <= 0.001 || v >= 0.999 ? 99 : wallFreeEnergy(v, moles) / 1000);
    drawCurve(ctx, plot, f, { stroke: tokens.amber, width: u(on("energy") ? 3.4 : 2.2) });
    hollowDot(ctx, wallX, Math.max(plot.top, toY(plot, F / 1000)), u(5), tokens.amber, tokens.bg1, u(2.2));

    const at = pointedX(plot, pointer);
    if (at !== null && f(at) <= plot.y[1]) {
      drawGuides(ctx, tokens, plot, { x: at, y: f(at), xText: at.toFixed(2), yText: `${f(at).toFixed(2)} kJ` }, tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("energy"), value: `${Math.round(F) || 0} J`, color: "var(--color-amber)", guideKey: "energy" },
            { label: t("pressureA"), value: `${p.a.toFixed(2)} bar`, color: "var(--color-cyan)", guideKey: "pressureA" },
            { label: t("pressureB"), value: `${p.b.toFixed(2)} bar`, color: "var(--color-magenta)", guideKey: "pressureB" },
            { label: t("rest"), value: rest.toFixed(2), color: "var(--color-mint)", guideKey: "rest" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("wall")} guideKey="wall" value={percent} min={10} max={90} step={1} onChange={setPercent} display={x.toFixed(2)} />
        <SceneSlider label={t("moles")} guideKey="moles" value={moles} min={0.5} max={3} step={0.5} onChange={setMoles} display={`${moles.toFixed(1)} mol`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
