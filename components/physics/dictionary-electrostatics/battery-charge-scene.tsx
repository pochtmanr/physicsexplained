"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawLabel, hexToRgba, niceTicks, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { chargeDelivered, chargesIn, chargingCurrent, chargingRun } from "@/lib/physics/charge-and-balance";
import { formatPow } from "@/lib/physics/format-pow";

const SHOWN = 8;
const HOUR = 3600;

/** A battery being charged: the area under the current is the charge that has flowed. */
export function BatteryChargeScene() {
  const t = useTranslations("scenes.batteryCharge");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 440, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  /** Capacity in mAh and starting current in A. */
  const [capacity, setCapacity] = useState(3700);
  const [current, setCurrent] = useState(2);
  const coulombs = capacity * 3.6;
  const run = chargingRun(coulombs, current);

  const u = (n: number) => n * tokens.scale;
  const left = u(52);
  const right = width - u(18);
  const plotH = (height - u(34 + 58 + 42)) / 2;
  const hours = [0, (run.end / HOUR) * 1.04] as const;
  const upper = makePlot({ left, right, top: u(34), bottom: u(34) + plotH }, hours, [0, current * 1.2]);
  const lowerTop = upper.bottom + u(58);
  const lower = makePlot({ left, right, top: lowerTop, bottom: lowerTop + plotH }, hours, [0, coulombs * 1.12]);
  const currentAt = (h: number) => chargingCurrent(run, current, h * HOUR);
  const chargeAt = (h: number) => chargeDelivered(run, current, h * HOUR);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (upper.inside(x, y)) return y > upper.y(currentAt(upper.xAt(x))) + u(9) ? "charge" : "current";
    return lower.inside(x, y) ? "charge" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: run.end,
    rate: run.end / SHOWN,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const now = time / HOUR;
      const xTicks = niceTicks(0, hours[1], 6).ticks;
      const text = (v: number) => String(Number(v.toFixed(2)));
      drawFrame(pen, upper, {
        xTicks, yTicks: niceTicks(0, current * 1.2, 4).ticks, xText: text, yText: text,
        yTitle: t("currentAxis"), direction: "inherit",
      });
      drawFrame(pen, lower, {
        xTicks, yTicks: niceTicks(0, coulombs * 1.12, 4).ticks, xText: text, yText: text,
        xTitle: t("timeAxis"), yTitle: t("chargeAxis"), direction: "inherit",
      });

      // Area so far.
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "charge" ? 0.4 : 0.2);
      ctx.beginPath();
      ctx.moveTo(upper.x(0), upper.y(0));
      for (let i = 0; i <= 100; i++) ctx.lineTo(upper.x((now * i) / 100), upper.y(currentAt((now * i) / 100)));
      ctx.lineTo(upper.x(now), upper.y(0));
      ctx.fill();
      const end = run.end / HOUR;
      drawCurve(pen, upper, currentAt, { color: tokens.cyan, width: u(activeKey === "current" ? 3 : 2), to: end - 1e-9 });
      drawCurve(pen, lower, chargeAt, { color: hexToRgba(tokens.amber, 0.4), width: u(1.5), to: end });
      drawCurve(pen, lower, chargeAt, { color: tokens.amber, width: u(activeKey === "charge" ? 3 : 2), to: now });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "capacity" ? 2.5 : 1);
      ctx.setLineDash([u(5), u(4)]);
      line(ctx, lower.left, lower.y(coulombs), lower.right, lower.y(coulombs));
      ctx.setLineDash([]);
      drawLabel(ctx, t("full"), lower.left + u(6), lower.y(coulombs) + u(10), {
        bounds, color: tokens.mint, font: tokens.fontHudSmall, direction: "inherit",
      });
      dot(ctx, upper.x(now), upper.y(currentAt(now)), u(5), tokens.cyan);
      dot(ctx, lower.x(now), lower.y(chargeAt(now)), u(5), tokens.amber);
      if (pointer) {
        for (const [plot, f, color, digits] of [[upper, currentAt, tokens.cyan, 2], [lower, chargeAt, tokens.amber, 0]] as const) {
          if (!plot.inside(pointer.x, pointer.y)) continue;
          const at = Math.min(end, plot.xAt(pointer.x));
          drawProbe(pen, plot, at, f(at), color, `${at.toFixed(2)} h`, f(at).toFixed(digits));
        }
      }
    },
  });

  // Keep the place in the run when a slider changes its length.
  const keepPlace = (nextCapacity: number, nextCurrent: number) => {
    playback.seek((playback.getTime() / run.end) * chargingRun(nextCapacity * 3.6, nextCurrent).end);
    setCapacity(nextCapacity);
    setCurrent(nextCurrent);
  };
  const now = Math.min(playback.time, run.end);
  const charge = chargeDelivered(run, current, now);
  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("fast")} noteKey="fast" />
          <SceneReadout
            items={[
              { label: t("now"), value: `${chargingCurrent(run, current, now).toFixed(2)} A`, color: "var(--color-cyan)", guideKey: "current" },
              { label: t("charge"), value: `${formatPow(charge)} C`, color: "var(--color-amber)", guideKey: "charge" },
              { label: t("electrons"), value: formatPow(chargesIn(charge)), guideKey: "electrons" },
              { label: t("capacityIn"), value: `${formatPow(coulombs)} C`, color: "var(--color-mint)", guideKey: "capacity" },
            ]}
          />
        </>
      }
    >
      <SceneSlider label={t("capacity")} guideKey="capacity" value={capacity} min={1000} max={6000} step={100}
        onChange={(v) => keepPlace(v, current)} display={`${capacity} mAh`} />
      <SceneSlider label={t("start")} guideKey="start" value={current} min={0.5} max={4} step={0.5}
        onChange={(v) => keepPlace(capacity, v)} display={`${current.toFixed(1)} A`} />
    </FigureShell>
  );
}
