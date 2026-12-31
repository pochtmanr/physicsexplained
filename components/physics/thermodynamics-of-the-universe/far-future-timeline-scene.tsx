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
import { ChoiceRow } from "@/components/physics/the-clausius-clapeyron-relation/choice-row";
import { drawDot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { ERA_ENDS, SKY_FLOOR, eraAt, evaporatedMass, skyTemperature } from "@/lib/physics/thermodynamics/cosmic-entropy";
import { powerOfTen, scientific } from "./format";

/** Ends of the time axis and slider, powers of ten of years since the beginning. */
const START = 8;
const END = 110;
const TODAY = Math.log10(13.8e9);
const TIME_TICKS = [10, 40, 70, 100];
/** Ends of the temperature axis, powers of ten of kelvin. */
const HOT = 3;
const COLD = -32;
const SKY_STEPS = 400;

/**
 * FIG.32d — the far future on a logarithmic axis of time: which kinds of body
 * are left, and how cold the sky is. What needs a guess is drawn as an outline.
 */
export function FarFutureTimelineScene() {
  const t = useTranslations("scenes.farFutureTimeline");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 440, minHeight: 400, fullView: "fill" });
  const [logYears, setLogYears] = useState(TODAY);
  const [decay, setDecay] = useState(true);
  const era = eraAt(logYears, decay);
  const sky = skyTemperature(10 ** logYears);

  // ---- Layout: three bars over a graph of the sky, on one axis of time ----
  const u = (n: number) => n * tokens.scale;
  const left = u(46);
  const right = width - u(18);
  const barsTop = u(8);
  const barsBottom = height * 0.5;
  const graphTop = barsBottom + u(30);
  const graphBottom = height - u(40);
  const toX = (power: number) => left + ((power - START) / (END - START)) * (right - left);
  const toY = (power: number) => graphTop + ((HOT - power) / (HOT - COLD)) * (graphBottom - graphTop);
  const bars = [
    // `sure` is where well-tested physics stops being enough.
    { key: "stars", from: START, to: ERA_ENDS.stars, sure: ERA_ENDS.stars, color: tokens.amber },
    { key: "remnants", from: 9, to: decay ? ERA_ENDS.remnants : END, sure: 19, color: tokens.cyan },
    { key: "holes", from: 9, to: ERA_ENDS.holes, sure: 19, color: tokens.magenta },
  ] as const;
  const rowHeight = (barsBottom - barsTop) / bars.length;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(9) || x > right + u(9)) return null;
    if (Math.abs(x - toX(logYears)) < u(7)) return "time";
    if (y > barsTop && y < barsBottom) return bars[Math.min(bars.length - 1, Math.floor((y - barsTop) / rowHeight))]!.key;
    return y > graphTop && y < graphBottom ? "sky" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const power of TIME_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(toX(power), barsTop, toX(power), graphBottom);
      drawLabel(ctx, powerOfTen(power), toX(power), graphBottom + u(12), { ...small, align: "center" });
    }
    for (const power of [0, -10, -20, -30]) {
      ctx.strokeStyle = tokens.grid;
      line(left, toY(power), right, toY(power));
      drawLabel(ctx, power === 0 ? "1" : powerOfTen(power), left - u(6), toY(power), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(left, graphTop, left, graphBottom);
    line(left, graphBottom, right, graphBottom);
    drawLabel(ctx, t("timeAxis"), right, graphBottom + u(29), { ...small, align: "right", direction: "inherit" });
    drawLabel(ctx, t("skyAxis"), left, graphTop - u(13), { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" });

    // ---- What is there: filled where tested physics is enough, an outline beyond ----
    const one = bars.some((b) => b.key === activeKey);
    bars.forEach((bar, i) => {
      const top = barsTop + i * rowHeight + u(18);
      const thick = Math.max(u(8), rowHeight - u(26));
      const ink = hexToRgba(bar.color, one && activeKey !== bar.key ? 0.35 : 1);
      const x0 = toX(bar.from);
      const x1 = toX(bar.to);
      const known = Math.min(x1, toX(bar.sure));
      ctx.fillStyle = hexToRgba(bar.color, one && activeKey !== bar.key ? 0.25 : 0.65);
      ctx.fillRect(x0, top, known - x0, thick);
      ctx.strokeStyle = ink;
      ctx.lineWidth = u(activeKey === bar.key ? 2.5 : 1.25);
      if (x1 > known) {
        ctx.setLineDash([u(5), u(4)]);
        ctx.strokeRect(known, top, x1 - known, thick);
        ctx.setLineDash([]);
      }
      if (bar.to === END) drawLabel(ctx, "→", x1 - u(4), top + thick / 2, { ...small, color: bar.color, align: "right" });
      drawLabel(ctx, t(bar.key), left, top - u(9), { ...small, color: ink, direction: "inherit" });
    });

    // ---- Temperature of the sky ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "sky" ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= SKY_STEPS; i++) {
      const power = START + (i / SKY_STEPS) * (END - START);
      const y = toY(Math.log10(skyTemperature(10 ** power)));
      if (i === 0) ctx.moveTo(toX(power), y);
      else ctx.lineTo(toX(power), y);
    }
    ctx.stroke();

    // ---- Now, and the chosen time ----
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    line(toX(TODAY), barsTop, toX(TODAY), graphBottom);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "time" ? 3 : 1.75);
    const x = toX(logYears);
    line(x, barsTop, x, graphBottom);
    drawDot(ctx, x, toY(Math.log10(sky)), u(5), tokens.textBright);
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
              { label: t("era"), value: <span dir="auto">{t(`eras.${era}`)}</span>, guideKey: "era" },
              { label: t("sky"), value: `${scientific(sky)} K`, color: "var(--color-mint)", guideKey: "sky" },
              { label: t("gone"), value: `${scientific(evaporatedMass(logYears))} M☉`, color: "var(--color-magenta)", guideKey: "gone" },
              { label: t("floor"), value: `${scientific(SKY_FLOOR)} K`, guideKey: "floor" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("time")}
            guideKey="time"
            value={logYears}
            min={START}
            max={END}
            step={0.1}
            onChange={setLogYears}
            display={t("years", { n: scientific(10 ** logYears) })}
          />
          <ChoiceRow
            guideKey="protons"
            value={decay ? "decay" : "stable"}
            options={[
              { id: "decay", label: t("decay") },
              { id: "stable", label: t("stable") },
            ]}
            onChange={(id: "decay" | "stable") => setDecay(id === "decay")}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
