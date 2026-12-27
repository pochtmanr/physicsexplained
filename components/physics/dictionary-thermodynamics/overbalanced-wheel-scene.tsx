"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  WHEEL,
  wheelLoss,
  wheelMeanTorque,
  wheelTorque,
  wheelWeights,
} from "@/lib/physics/thermodynamics/dictionary-m3-3";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

/** Seconds for one whole turn. */
const DURATION = 16;
const SAMPLES = 720;
/** Canvas width (at scale 1) below which the graph moves under the wheel. */
const STACK_BELOW = 520;
const angleAt = (time: number) => (time / DURATION) * 2 * Math.PI;

/**
 * Perpetual motion, dictionary figure: a wheel with hinged weights that swing
 * outwards on the side going down. The graph is the turning effect of all the
 * weights through one slow turn. Its average is never above zero.
 */
export function OverbalancedWheelScene() {
  const t = useTranslations("scenes.overbalancedWheel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const size = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const { width, height } = size;
  const [count, setCount] = useState(8);
  const [foldDegrees, setFold] = useState(90);
  const fold = (foldDegrees * Math.PI) / 180;
  const curve = useMemo(
    () => Array.from({ length: SAMPLES + 1 }, (_, i) => wheelTorque(count, fold, ((i + 0.5) / SAMPLES) * 2 * Math.PI)),
    [count, fold],
  );
  const mean = wheelMeanTorque(count, fold);
  const reach = Math.max(4, Math.ceil(Math.max(...curve.map(Math.abs)) / 4) * 4);

  // ---- Layout: wheel and graph side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  const wheelBox = stacked
    ? { x: 0, y: u(4), w: width, h: height * 0.5 }
    : { x: 0, y: u(4), w: width * 0.45, h: height - u(8) };
  const metre = Math.min(wheelBox.w - u(20), wheelBox.h - u(34)) / 2 / (WHEEL.radius + WHEEL.arm);
  const cx = wheelBox.x + wheelBox.w / 2;
  const cy = wheelBox.y + u(22) + (wheelBox.h - u(28)) / 2;
  const plot: Plot = {
    left: (stacked ? 0 : wheelBox.w) + u(38),
    right: width - u(14),
    top: stacked ? wheelBox.y + wheelBox.h + u(30) : u(40),
    bottom: height - u(40),
    x: [0, 360],
    y: [-reach, reach],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(plot, x, y)) return Math.abs(y - toY(plot, mean)) < u(6) ? "mean" : "net";
    if (Math.hypot(x - cx, y - cy) < (WHEEL.radius + WHEEL.arm) * metre + u(6)) return x > cx ? "forward" : "against";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;
    const angle = angleAt(time);

    // ---- The wheel ----
    if (activeKey === "forward" || activeKey === "against") {
      const reachPx = (WHEEL.radius + WHEEL.arm) * metre + u(4);
      ctx.fillStyle = hexToRgba(activeKey === "forward" ? tokens.mint : tokens.red, 0.1);
      ctx.fillRect(activeKey === "forward" ? cx : cx - reachPx, cy - reachPx, reachPx, 2 * reachPx);
    }
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    strokeLine(ctx, cx, cy - (WHEEL.radius + WHEEL.arm) * metre, cx, cy + (WHEEL.radius + WHEEL.arm) * metre);
    ctx.setLineDash([]);
    const R = WHEEL.radius * metre;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2.5);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    const weights = wheelWeights(count, fold, angle);
    const ball = Math.min(u(8), metre * 0.055 + u(2));
    for (const w of weights) {
      const hx = cx + w.hinge.x * metre;
      const hy = cy - w.hinge.y * metre;
      const bx = cx + w.x * metre;
      const by = cy - w.y * metre;
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = u(1);
      strokeLine(ctx, cx, cy, hx, hy);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      strokeLine(ctx, hx, hy, bx, by);
      ctx.fillStyle = w.x >= 0 ? tokens.mint : tokens.red;
      ctx.beginPath();
      ctx.arc(bx, by, ball, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(hx, hy, u(2.2), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = tokens.textDim;
    ctx.beginPath();
    ctx.arc(cx, cy, u(4), 0, Math.PI * 2);
    ctx.fill();
    // Direction of the turn, inside the rim.
    const a0 = -Math.PI * 0.75;
    const a1 = -Math.PI * 0.3;
    const rr = R * 0.45;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(cx, cy, rr, a0, a1);
    ctx.stroke();
    const tip = { x: cx + rr * Math.cos(a1), y: cy + rr * Math.sin(a1) };
    const dir = a1 + Math.PI / 2;
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    for (const turn of [0, 2.5, -2.5]) {
      ctx.lineTo(tip.x + u(7) * Math.cos(dir + turn), tip.y + u(7) * Math.sin(dir + turn));
    }
    ctx.fill();
    drawLabel(ctx, t("rising"), cx - u(6), wheelBox.y + u(8), { ...small, align: "right", color: tokens.red, direction: "inherit" });
    drawLabel(ctx, t("falling"), cx + u(6), wheelBox.y + u(8), { ...small, color: tokens.mint, direction: "inherit" });

    // ---- Turning effect through one turn ----
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 90, 180, 270, 360], yTicks: [-reach, -reach / 2, 0, reach / 2, reach], title: t("axis"), xTitle: t("angleAxis"),
    });
    const now = (angle * 180) / Math.PI;
    for (const [upTo, alpha] of [[360, 0.3], [now, 1]] as const) {
      ctx.strokeStyle = hexToRgba(tokens.cyan, alpha);
      ctx.lineWidth = u(activeKey === "net" ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.beginPath();
      curve.forEach((v, i) => {
        const deg = ((i + 0.5) / SAMPLES) * 360;
        if (deg > upTo) return;
        const x = toX(plot, Math.min(360, deg));
        if (i === 0) ctx.moveTo(x, toY(plot, v));
        else ctx.lineTo(x, toY(plot, v));
      });
      ctx.stroke();
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "mean" ? 3 : 1.6);
    ctx.setLineDash([u(6), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, mean), plot.right, toY(plot, mean));
    ctx.setLineDash([]);
    hollowDot(ctx, toX(plot, now), toY(plot, wheelTorque(count, fold, angle)), u(4.5), tokens.cyan, tokens.bg1, u(2));
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const deg = ((pointer.x - plot.left) / (plot.right - plot.left)) * 360;
      const v = curve[Math.min(SAMPLES, Math.floor((deg / 360) * SAMPLES))];
      drawGuides(ctx, tokens, plot, { x: deg, y: v, xText: `${deg.toFixed(0)}°`, yText: `${signed(v, 1)} N·m` }, tokens.cyan, bounds);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const weights = wheelWeights(count, fold, angleAt(playback.time));
  const side = (sign: 1 | -1) => weights.filter((w) => w.torque * sign > 1e-9);
  const sum = (list: typeof weights) => list.reduce((s, w) => s + w.torque, 0);
  const torque = (list: typeof weights) => `${list.length}, ${signed(sum(list), 1)} N·m`;
  const tidy = (v: number) => (Math.abs(v) < 0.05 ? 0 : v);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="turn" />
        <SceneReadout
          items={[
            { label: t("forward"), value: torque(side(1)), color: "var(--color-mint)", guideKey: "forward" },
            { label: t("against"), value: torque(side(-1)), color: "var(--color-red)", guideKey: "against" },
            { label: t("net"), value: `${signed(tidy(sum(weights)), 1)} N·m`, color: "var(--color-cyan)", guideKey: "net" },
            { label: t("mean"), value: `${signed(tidy(mean), 1)} N·m`, color: "var(--color-amber)", guideKey: "mean" },
            { label: t("loss"), value: `${wheelLoss(count, fold).toFixed(1)} J`, guideKey: "loss" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("count")} guideKey="count" value={count} min={3} max={12} step={1} onChange={setCount} display={String(count)} />
        <SceneSlider label={t("fold")} guideKey="fold" value={foldDegrees} min={0} max={120} step={5} onChange={setFold} display={`${foldDegrees}°`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
