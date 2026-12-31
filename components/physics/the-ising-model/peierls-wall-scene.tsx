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
  drawLabel,
  hexToRgba,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  syncCanvas,
} from "@/components/physics/_shared";
import { powerOf10, scientific } from "@/components/physics/fluctuations-and-dissipation/noise-kit";
import {
  LOOP_GROWTH,
  chainBalanceLength,
  chainWallFreeEnergy,
  loopWallFreeEnergy,
} from "@/lib/physics/thermodynamics/ising-figures";
import { inside, signed } from "./ising-kit";

const CHAIN = { decades: 6, top: 6, start: 3 } as const;
const LOOP = { steps: 40, top: 100, start: 20 } as const;
const T = { min: 0.3, max: 3.5, start: 1 } as const;
const STRIP_CELLS = 25;
const PATCH_CELLS = 12;

/**
 * FIG.27b — energy cost of a wall and the k_BT ln(count) its freedom gains, in
 * a chain (against the number of places) and on the square lattice (against
 * the length of the closed wall).
 */
export function PeierlsWallScene() {
  const t = useTranslations("scenes.peierlsWall");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 460, minHeight: 440, fullView: "fill" });
  const [temperature, setTemperature] = useState<number>(T.start);
  const [logPlaces, setLogPlaces] = useState<number>(CHAIN.start);
  const [steps, setSteps] = useState<number>(LOOP.start);

  const places = 10 ** logPlaces;
  const balance = chainBalanceLength(temperature);
  const chain = chainWallFreeEnergy(temperature, places);
  const loop = loopWallFreeEnergy(temperature, steps);

  // ---- Layout: the two graphs side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const panel = (index: 0 | 1) => {
    const x0 = beside ? (index * width) / 2 : 0;
    const x1 = beside ? x0 + width / 2 : width;
    const y0 = beside ? 0 : (index * height) / 2;
    const y1 = beside ? height : y0 + height / 2;
    return { titleY: y0 + u(12), left: x0 + u(36), right: x1 - u(42), top: y0 + u(54), bottom: y1 - u(34) };
  };
  const plots = [panel(0), panel(1)] as const;
  const xOf = (i: 0 | 1, share: number) => plots[i].left + share * (plots[i].right - plots[i].left);
  const yOf = (i: 0 | 1, share: number) => plots[i].bottom - share * (plots[i].bottom - plots[i].top);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plots[1], x, y)) return "loop";
    if (!inside(plots[0], x, y)) return null;
    const crossing = Math.hypot(xOf(0, Math.log10(balance) / CHAIN.decades) - x, yOf(0, 2 / CHAIN.top) - y);
    return crossing < u(14) ? "balance" : "chain";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    /** One graph. `cost` and `gain` give shares of the height for a share of the width. */
    const graph = (
      i: 0 | 1,
      title: string,
      axis: string,
      xTicks: readonly (readonly [number, string])[],
      yTicks: readonly (readonly [number, string])[],
      cost: (s: number) => number,
      gainSlope: number,
      marker: number,
      active: boolean,
    ) => {
      const p = plots[i];
      const centre = (p.left + p.right) / 2;
      drawLabel(ctx, title, centre, p.titleY, {
        bounds,
        font: tokens.fontLabel,
        color: tokens.textDim,
        align: "center",
        direction: "inherit",
      });
      ctx.lineWidth = 1;
      for (const [share, text] of yTicks) {
        ctx.strokeStyle = tokens.grid;
        line(p.left, yOf(i, share), p.right, yOf(i, share));
        drawLabel(ctx, text, p.left - u(6), yOf(i, share), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(p.left, p.top, p.left, p.bottom);
      line(p.left, p.bottom, p.right, p.bottom);
      for (const [share, text] of xTicks) {
        line(xOf(i, share), p.bottom, xOf(i, share), p.bottom + u(4));
        drawLabel(ctx, text, xOf(i, share), p.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, axis, centre, p.bottom + u(25), { ...small, align: "center", direction: "inherit" });

      // Where walls pay: gain above cost, shaded.
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.amber, 0.16);
      ctx.beginPath();
      const samples = 120;
      for (let k = 0; k <= samples; k++) ctx.lineTo(xOf(i, k / samples), yOf(i, Math.max(cost(k / samples), (gainSlope * k) / samples)));
      for (let k = samples; k >= 0; k--) ctx.lineTo(xOf(i, k / samples), yOf(i, cost(k / samples)));
      ctx.fill();
      ctx.lineWidth = u(active ? 3 : 2);
      ctx.strokeStyle = tokens.cyan;
      line(xOf(i, 0), yOf(i, cost(0)), xOf(i, 1), yOf(i, cost(1)));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(active || activeKey === "temperature" ? 3 : 2);
      ctx.setLineDash([u(7), u(4)]);
      line(xOf(i, 0), yOf(i, 0), xOf(i, 1), yOf(i, gainSlope));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      line(xOf(i, marker), p.top, xOf(i, marker), p.bottom);
      ctx.setLineDash([]);
      dot(xOf(i, marker), yOf(i, cost(marker)), u(4), tokens.cyan);
      dot(xOf(i, marker), yOf(i, gainSlope * marker), u(4), tokens.amber);
      ctx.restore();

      // Names at the ends of the lines, kept a line of text apart.
      const costEnd = yOf(i, cost(1));
      if (gainSlope > 1) {
        drawLabel(ctx, t("costLabel"), p.right + u(5), costEnd, { ...small, color: tokens.cyan, direction: "inherit" });
        drawLabel(ctx, t("gainLabel"), xOf(i, 1 / gainSlope), p.top - u(8), {
          ...small,
          color: tokens.amber,
          align: "center",
          direction: "inherit",
        });
      } else {
        const gainEnd = yOf(i, gainSlope);
        const push = Math.max(0, u(14) - Math.abs(gainEnd - costEnd)) / 2;
        const down = gainEnd >= costEnd ? 1 : -1;
        drawLabel(ctx, t("costLabel"), p.right + u(5), costEnd - down * push, { ...small, color: tokens.cyan, direction: "inherit" });
        drawLabel(ctx, t("gainLabel"), p.right + u(5), gainEnd + down * push, { ...small, color: tokens.amber, direction: "inherit" });
      }
    };

    graph(
      0,
      t("chainTitle"),
      t("placesAxis"),
      [0, 2, 4, 6].map((d) => [d / CHAIN.decades, powerOf10(d)] as const),
      [0, 2, 4, 6].map((e) => [e / CHAIN.top, String(e)] as const),
      () => 2 / CHAIN.top,
      (temperature * CHAIN.decades * Math.LN10) / CHAIN.top,
      logPlaces / CHAIN.decades,
      activeKey === "chain" || activeKey === "places",
    );
    graph(
      1,
      t("latticeTitle"),
      t("stepsAxis"),
      [0, 10, 20, 30, 40].map((n) => [n / LOOP.steps, String(n)] as const),
      [0, 50, 100].map((e) => [e / LOOP.top, String(e)] as const),
      (s) => (2 * LOOP.steps * s) / LOOP.top,
      (temperature * LOOP.steps * Math.log(LOOP_GROWTH)) / LOOP.top,
      steps / LOOP.steps,
      activeKey === "loop" || activeKey === "steps",
    );

    // ---- A stretch of the chain with one wall, above its graph ----
    const c = plots[0];
    const w = (c.right - c.left) / STRIP_CELLS;
    const stripTop = c.titleY + u(10);
    for (let k = 0; k < STRIP_CELLS; k++) {
      ctx.fillStyle = k < 12 ? tokens.cyan : hexToRgba(tokens.cyan, 0.16);
      ctx.fillRect(c.left + k * w + w * 0.1, stripTop, w * 0.8, u(9));
    }
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(c.left + 12 * w - u(1.5), stripTop - u(2), u(3), u(13));

    // ---- The place where cost and gain are equal ----
    const bx = xOf(0, Math.log10(balance) / CHAIN.decades);
    const by = yOf(0, 2 / CHAIN.top);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "balance" ? 3 : 1.5);
    ctx.beginPath();
    ctx.arc(bx, by, u(activeKey === "balance" ? 8 : 6), 0, Math.PI * 2);
    ctx.stroke();
    drawLabel(ctx, `N = ${Math.round(balance)}`, Math.max(bx, c.left + u(32)), by + u(19), {
      ...small,
      color: tokens.textBright,
      align: "center",
      plate: tokens.bg1,
      scale: tokens.scale,
    });

    // ---- A square region of flipped spins with a wall of the chosen length ----
    const l = plots[1];
    const size = (l.bottom - l.top) * 0.4;
    const cell = size / PATCH_CELLS;
    const px = l.left + u(8);
    const py = l.top + u(6);
    const block = steps / 4;
    const from = Math.floor((PATCH_CELLS - block) / 2);
    for (let y = 0; y < PATCH_CELLS; y++) {
      for (let x = 0; x < PATCH_CELLS; x++) {
        const flipped = x >= from && x < from + block && y >= from && y < from + block;
        ctx.fillStyle = flipped ? hexToRgba(tokens.cyan, 0.16) : tokens.cyan;
        ctx.fillRect(px + x * cell + cell * 0.1, py + y * cell + cell * 0.1, cell * 0.8, cell * 0.8);
      }
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "steps" ? 3 : 2);
    ctx.strokeRect(px + from * cell, py + from * cell, block * cell, block * cell);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { temperature: temperature.toFixed(2) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("chain"), value: signed(chain, 1), guideKey: "chain" },
              { label: t("balance"), value: `${Math.round(balance)}`, guideKey: "balance" },
              { label: t("loop"), value: signed(loop, 1), guideKey: "loop" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={temperature}
            min={T.min}
            max={T.max}
            step={0.02}
            onChange={setTemperature}
            display={`${temperature.toFixed(2)} J/k`}
          />
          <SceneSlider
            label={t("places")}
            guideKey="places"
            value={logPlaces}
            min={1}
            max={CHAIN.decades}
            step={0.25}
            onChange={setLogPlaces}
            display={places < 1000 ? places.toFixed(0) : scientific(places)}
          />
          <SceneSlider
            label={t("steps")}
            guideKey="steps"
            value={steps}
            min={4}
            max={LOOP.steps}
            step={4}
            onChange={setSteps}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
