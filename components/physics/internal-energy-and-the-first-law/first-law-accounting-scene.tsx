"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_DEFAULT,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow, signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { PROCESS_PRESETS, firstLaw, type ProcessPreset } from "@/lib/physics/thermodynamics/first-law";

/** Largest heat or work the sliders allow, J, either way. */
const FLOW_MAX = 1000;
/** ΔU can reach twice that, so the axis does too. */
const AXIS_MAX = 2 * FLOW_MAX;
const TICKS = [-2000, -1000, 0, 1000, 2000] as const;
const PRESETS: readonly ProcessPreset[] = ["heating", "expansion", "stirring", "cycle"];

/**
 * The first law as an account: a cylinder with its heat and work arrows, and
 * beside it the same two amounts as bars that add up to ΔU. A full cycle locks
 * W to Q, because the gas ends in the state it started from.
 */
export function FirstLawAccountingScene() {
  const t = useTranslations("scenes.firstLawAccounting");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 300,
    fullView: "fill",
  });
  const [heat, setHeat] = useState(PROCESS_PRESETS.expansion.Q);
  const [work, setWork] = useState(PROCESS_PRESETS.expansion.W);
  const [cycle, setCycle] = useState(false);

  const { Q, W, deltaU } = firstLaw(heat, work);
  const changeHeat = (value: number) => {
    setHeat(value);
    if (cycle) setWork(value);
  };
  const changeWork = (value: number) => {
    setWork(value);
    if (cycle) setHeat(value);
  };
  const choose = (preset: ProcessPreset) => {
    setHeat(PROCESS_PRESETS[preset].Q);
    setWork(PROCESS_PRESETS[preset].W);
    setCycle(preset === "cycle");
  };
  const isPreset = (preset: ProcessPreset) =>
    cycle ? preset === "cycle" : preset !== "cycle" && heat === PROCESS_PRESETS[preset].Q && work === PROCESS_PRESETS[preset].W;

  // ---- Layout: the cylinder on one side, the account on the other ----
  const u = (n: number) => n * tokens.scale;
  const systemWidth = Math.max(u(100), Math.min(width * 0.36, u(250)));
  const system = {
    cx: systemWidth / 2,
    half: Math.min(systemWidth * 0.3, u(56)),
    top: height * 0.36,
    bottom: height * 0.68,
  };
  const left = systemWidth + u(44);
  const right = width - u(8);
  const top = u(44);
  const bottom = height - u(20);
  const lane = (right - left) / 3;
  const barHalf = Math.min(lane * 0.3, u(30));
  const barX = (i: number) => left + lane * (i + 0.5);
  const toY = (joules: number) => bottom - ((joules + AXIS_MAX) / (2 * AXIS_MAX)) * (bottom - top);
  const zero = toY(0);
  const arrow = (joules: number) => u(16) + (Math.abs(joules) / FLOW_MAX) * u(28);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < systemWidth) {
      if (y > system.bottom) return "heat";
      if (y < system.top) return "work";
      return Math.abs(x - system.cx) <= system.half + u(4) ? "change" : null;
    }
    if (x < left || x > right || y < top - u(24) || y > bottom + u(4)) return null;
    return (["heat", "work", "change"] as const)[Math.min(2, Math.floor((x - left) / lane))];
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const alpha = (key: string) => (activeKey && activeKey !== key && ["heat", "work", "change"].includes(activeKey) ? 0.35 : 1);

    // ---- The cylinder ----
    ctx.globalAlpha = alpha("change");
    ctx.fillStyle = hexToRgba(tokens.mint, 0.12 + 0.3 * Math.max(0, deltaU / AXIS_MAX));
    ctx.fillRect(system.cx - system.half, system.top, system.half * 2, system.bottom - system.top);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(system.cx - system.half, system.top - u(14));
    ctx.lineTo(system.cx - system.half, system.bottom);
    ctx.lineTo(system.cx + system.half, system.bottom);
    ctx.lineTo(system.cx + system.half, system.top - u(14));
    ctx.stroke();
    ctx.lineWidth = u(5);
    strokeLine(ctx, system.cx - system.half + u(3), system.top, system.cx + system.half - u(3), system.top);
    drawLabel(ctx, t("system"), system.cx, (system.top + system.bottom) / 2, { ...small, color: tokens.textBright, align: "center", direction: "inherit" });
    ctx.globalAlpha = 1;

    // Work through the piston, heat through the floor
    ctx.globalAlpha = alpha("work");
    const workNear = system.top - u(6);
    const workFar = workNear - arrow(W);
    if (W > 0) drawArrow(ctx, system.cx, workNear, system.cx, workFar, tokens.cyan, u(3), u(9));
    if (W < 0) drawArrow(ctx, system.cx, workFar, system.cx, workNear, tokens.cyan, u(3), u(9));
    drawLabel(ctx, t(W > 0 ? "workOut" : W < 0 ? "workIn" : "noWork"), system.cx, W === 0 ? workNear - u(16) : workFar - u(10), {
      ...small,
      color: W === 0 ? tokens.textLabel : tokens.cyan,
      align: "center",
      direction: "inherit",
    });
    ctx.globalAlpha = alpha("heat");
    const heatNear = system.bottom + u(6);
    const heatFar = heatNear + arrow(Q);
    if (Q > 0) drawArrow(ctx, system.cx, heatFar, system.cx, heatNear, tokens.amber, u(3), u(9));
    if (Q < 0) drawArrow(ctx, system.cx, heatNear, system.cx, heatFar, tokens.amber, u(3), u(9));
    drawLabel(ctx, t(Q > 0 ? "heatIn" : Q < 0 ? "heatOut" : "noHeat"), system.cx, Q === 0 ? heatNear + u(16) : heatFar + u(10), {
      ...small,
      color: Q === 0 ? tokens.textLabel : tokens.amber,
      align: "center",
      direction: "inherit",
    });
    ctx.globalAlpha = 1;

    // ---- The account ----
    drawLabel(ctx, t("axis"), left - u(36), u(12), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    ctx.lineWidth = 1;
    for (const joules of TICKS) {
      const y = toY(joules);
      ctx.strokeStyle = joules === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
      strokeLine(ctx, left, y, right, y);
      drawLabel(ctx, signed(joules, 0), left - u(5), y, { ...small, align: "right" });
    }
    const bars = [
      { key: "heat", name: "+Q", from: 0, to: Q, color: tokens.amber },
      { key: "work", name: "−W", from: Q, to: deltaU, color: tokens.cyan },
      { key: "change", name: "ΔU", from: 0, to: deltaU, color: tokens.mint },
    ] as const;
    bars.forEach((bar, i) => {
      const x = barX(i);
      const y0 = toY(bar.from);
      const y1 = toY(bar.to);
      ctx.globalAlpha = alpha(bar.key);
      ctx.fillStyle = hexToRgba(bar.color, 0.45);
      ctx.fillRect(x - barHalf, Math.min(y0, y1), barHalf * 2, Math.abs(y1 - y0));
      ctx.strokeStyle = bar.color;
      ctx.lineWidth = u(activeKey === bar.key ? 3 : 2);
      strokeLine(ctx, x - barHalf, y1, x + barHalf, y1);
      drawLabel(ctx, bar.name, x, u(31), { ...small, color: bar.color, font: tokens.fontHud, align: "center" });
      ctx.globalAlpha = 1;
      // Where one bar ends the next begins
      if (i < 2) {
        ctx.strokeStyle = hexToRgba(tokens.textBright, 0.5);
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(3), u(3)]);
        strokeLine(ctx, x + barHalf, y1, barX(i + 1) - barHalf, y1);
        ctx.setLineDash([]);
      }
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, left, zero, right, zero);
  });

  const joules = (value: number) => `${signed(value, 0)} J`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heat"), value: joules(Q), color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: joules(W), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("change"), value: joules(deltaU), color: "var(--color-mint)", guideKey: "change" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("heatSlider")} guideKey="heatSlider" value={heat} min={-FLOW_MAX} max={FLOW_MAX} step={50} onChange={changeHeat} display={joules(heat)} />
          <SceneSlider label={t("workSlider")} guideKey="workSlider" value={work} min={-FLOW_MAX} max={FLOW_MAX} step={50} onChange={changeWork} display={joules(work)} />
          <LinkedRow guideKey="process">
            {PRESETS.map((preset) => (
              <Button key={preset} active={isPreset(preset)} onClick={() => choose(preset)}>
                {t(preset)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
