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
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { lapLoop, lapState, lapTotals } from "@/lib/physics/thermodynamics/dictionary-m2-1";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";

const LAPS = 3;
const J_MAX = 15_000;
type Direction = "forward" | "backward";
const CURVES = ["heat", "work", "energy"] as const;
type Curve = (typeof CURVES)[number];

/**
 * Dictionary figure (state function): a gas is taken round the same cycle
 * three times. The totals of heat and work keep growing; U comes back to its
 * first value every time round.
 */
export function LapTotalsScene() {
  const t = useTranslations("scenes.lapTotals");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.72, maxHeight: 440, minHeight: 340, initialWidth: 600, fullView: "fill" });
  const [laps, setLaps] = useState(1);
  const [direction, setDirection] = useState<Direction>("forward");
  const forward = direction === "forward";
  const totals = lapTotals(laps, forward);
  const state = lapState(laps, forward);
  const value = (l: ReturnType<typeof lapTotals>, c: Curve) => (c === "heat" ? l.Q : c === "work" ? l.W : l.dU);
  const color = { heat: tokens.amber, work: tokens.cyan, energy: tokens.mint } as const;

  // ---- Layout: the loop above, the running totals below ----
  const u = (n: number) => n * tokens.scale;
  const loopH = Math.max(u(70), height * 0.24);
  const loopW = Math.min(width * 0.6, loopH * 2);
  const lx = (width - loopW) / 2;
  const ly = u(16);
  const px = (V: number) => lx + ((V - 0.01) / 0.015) * loopW;
  const corners = lapLoop(true);
  const pHigh = corners[0].P;
  const pLow = corners[2].P;
  const py = (P: number) => ly + ((pHigh - P) / (pHigh - pLow)) * (loopH - u(16));
  const gx = u(40);
  const gy = ly + loopH + u(38);
  const gw = width - gx - u(16);
  const gh = height - gy - u(36);
  const [low, high] = forward ? [-3000, J_MAX] : [-8000, 8000];
  const xOf = (n: number) => gx + (n / LAPS) * gw;
  const yOf = (J: number) => gy + ((high - J) / (high - low)) * gh;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < gy - u(16)) return x > lx - u(20) && x < lx + loopW + u(20) ? "state" : null;
    if (x < gx || x > gx + gw || y > gy + gh) return null;
    const here = lapTotals(((x - gx) / gw) * LAPS, forward);
    return CURVES.find((c) => Math.abs(yOf(value(here, c)) - y) < u(8)) ?? null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;

    // ---- The loop on the pressure–volume plane ----
    ctx.strokeStyle = activeKey === "state" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "state" ? 2.5 : 1.5);
    ctx.strokeRect(px(0.01), py(pHigh), loopW, py(pLow) - py(pHigh));
    ["A", "B", "C", "D"].forEach((name, i) => {
      const side = i === 0 || i === 3 ? -1 : 1;
      drawLabel(ctx, name, px(corners[i].V) + side * u(11), py(corners[i].P), { ...small, color: tokens.textBright, align: "center" });
    });
    drawLabel(ctx, forward ? "A→B→C→D" : "A→D→C→B", width / 2, (py(pHigh) + py(pLow)) / 2, { ...small, align: "center" });
    hollowDot(ctx, px(state.V), py(state.P), u(5), tokens.magenta, tokens.bg1, u(2.5));

    // ---- Running totals ----
    ctx.lineWidth = 1;
    for (let J = Math.ceil(low / 5000) * 5000; J <= high; J += 5000) {
      ctx.strokeStyle = J === 0 ? tokens.axes : tokens.grid;
      strokeLine(ctx, gx, yOf(J), gx + gw, yOf(J));
      drawLabel(ctx, signed(J / 1000, 0), gx - u(6), yOf(J), { ...small, align: "right" });
    }
    for (let n = 0; n <= LAPS; n++) {
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      strokeLine(ctx, xOf(n), gy, xOf(n), gy + gh);
      drawLabel(ctx, String(n), xOf(n), gy + gh + u(11), { ...small, align: "center" });
    }
    drawLabel(ctx, t("axis"), u(6), gy - u(14), { ...small, direction: "inherit" });
    drawLabel(ctx, t("laps"), gx + gw, gy + gh + u(26), { ...small, align: "right", direction: "inherit" });

    const focus = CURVES.find((c) => c === activeKey);
    const N = 240;
    for (const c of CURVES) {
      // Faint for the laps still to come, full for those walked
      for (const [from, to, alpha] of [[0, LAPS, 0.28], [0, laps, 1]] as const) {
        if (to === 0) continue;
        ctx.globalAlpha = focus && focus !== c ? alpha * 0.35 : alpha;
        ctx.strokeStyle = color[c];
        ctx.lineWidth = u(focus === c ? 3 : 2);
        ctx.lineJoin = "round";
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const n = from + ((to - from) * i) / N;
          const y = yOf(value(lapTotals(n, forward), c));
          if (i === 0) ctx.moveTo(xOf(n), y);
          else ctx.lineTo(xOf(n), y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      hollowDot(ctx, xOf(laps), yOf(value(totals, c)), u(4), color[c], tokens.bg1, u(2));
    }
    if (pointer && focus) {
      const n = ((pointer.x - gx) / gw) * LAPS;
      const J = value(lapTotals(n, forward), focus);
      ctx.strokeStyle = color[focus];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, gx, yOf(J), xOf(n), yOf(J));
      strokeLine(ctx, xOf(n), yOf(J), xOf(n), gy + gh);
      ctx.setLineDash([]);
      hollowDot(ctx, xOf(n), yOf(J), u(4), color[focus], tokens.bg1, u(2));
      drawLabel(ctx, `${signed(J, 0)} J`, gx + u(4), yOf(J) - u(10), { ...small, color: color[focus], plate: tokens.bg1 });
    }
  });

  const joules = (J: number) => `${signed(Math.round(J) === 0 ? 0 : J, 0)} J`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heat"), value: joules(totals.Q), color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: joules(totals.W), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("energy"), value: joules(totals.dU), color: "var(--color-mint)", guideKey: "energy" },
              { label: t("state"), value: `${(state.V * 1000).toFixed(1)} L, ${(state.P / 1000).toFixed(0)} kPa`, color: "var(--color-magenta)", guideKey: "state" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("laps")} guideKey="laps" value={laps} min={0} max={LAPS} step={0.05} onChange={setLaps} display={laps.toFixed(2)} />
          <ChoiceRow
            guideKey="direction"
            label={t("direction")}
            value={direction}
            onChange={setDirection}
            options={[
              { key: "forward", label: "A→B→C→D" },
              { key: "backward", label: "A→D→C→B" },
            ]}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
