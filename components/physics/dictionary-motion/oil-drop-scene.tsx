"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel,
  hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  MILLIKAN_DROP, MILLIKAN_RISES, chargeFromSpeeds, dropRiseSpeed, dropSpeed, dropWeight,
} from "@/lib/physics/fluid-drag";
import { formatPow } from "@/lib/physics/format-pow";
import { SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const SHOWN = 8;
const FALL = dropSpeed(dropWeight);
const FALL_TIME = MILLIKAN_DROP.fallDistance / FALL;
const riseTime = (n: number) => MILLIKAN_DROP.fallDistance / dropRiseSpeed(n);
const riseMm = (n: number) => dropRiseSpeed(n) * 1e3;
/** Number of charges at which the field just holds the drop still. */
const BALANCE = (dropWeight * MILLIKAN_DROP.plateGap) / (MILLIKAN_DROP.voltage * chargeFromSpeeds(FALL, dropRiseSpeed(20)) / 20);

/** Millikan's oil drop No. 6: Stokes' law weighs it as it sinks, and its climb in the field counts its charges. */
export function OilDropScene() {
  const t = useTranslations("scenes.oilDrop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [n, setN] = useState(18);
  const scale = tokens.scale;
  const u = (k: number) => k * scale;

  const total = FALL_TIME + riseTime(n);
  const cell = { left: u(12), right: width * 0.36, top: u(40), bottom: height - u(34) };
  const perMetre = (cell.bottom - cell.top) / MILLIKAN_DROP.plateGap;
  const lineA = cell.top + 0.003 * perMetre;
  const lineB = lineA + MILLIKAN_DROP.fallDistance * perMetre;
  const cx = (cell.left + cell.right) / 2;
  const plot = makePlot(
    { left: width * 0.36 + u(56), right: width - u(16), top: u(38), bottom: height - u(42) }, [15, 26], [0, 0.6],
  );
  const dropY = (time: number) => {
    const depth = time <= FALL_TIME ? time * FALL : MILLIKAN_DROP.fallDistance - (time - FALL_TIME) * dropRiseSpeed(n);
    return lineA + Math.max(0, depth) * perMetre;
  };
  const nowRef = useRef(0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return "rise";
    if (x < cell.left || x > cell.right) return null;
    if (y < cell.top || y > cell.bottom) return "field";
    return nowRef.current < FALL_TIME ? "fall" : "rise";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: total,
    rate: total / SHOWN,
    draw: (time) => {
      nowRef.current = time;
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
      const rising = time > FALL_TIME;
      const fieldOn = activeKey === "field" || activeKey === "charges";
      const plate = u(5);
      ctx.fillStyle = rising ? tokens.magenta : tokens.axes;
      ctx.fillRect(cell.left, cell.top - plate, cell.right - cell.left, plate);
      ctx.fillStyle = rising ? tokens.cyan : tokens.axes;
      ctx.fillRect(cell.left, cell.bottom, cell.right - cell.left, plate);
      if (rising) {
        ctx.strokeStyle = hexToRgba(tokens.magenta, fieldOn ? 0.6 : 0.22);
        ctx.lineWidth = u(1);
        ctx.beginPath();
        for (let i = 1; i < 6; i++) {
          const x = cell.left + ((cell.right - cell.left) * i) / 6;
          ctx.moveTo(x, cell.top);
          ctx.lineTo(x, cell.bottom);
        }
        ctx.stroke();
      }
      drawLabel(ctx, rising ? t("fieldOn") : t("fieldOff"), cell.left, cell.top - u(20), { ...small, color: rising ? tokens.magenta : tokens.textDim });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      for (const y of [lineA, lineB]) {
        ctx.moveTo(cell.left, y);
        ctx.lineTo(cell.right, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Forces on the drop, to one scale: weight, pull of the field, drag against the motion.
      const y = dropY(time);
      const unit = (cell.bottom - cell.top) * 0.11;
      const pull = rising ? n / BALANCE : 0;
      const drag = rising ? pull - 1 : -1;
      drawArrow(ctx, cx, y, cx, y + unit, tokens.amber, u(activeKey === "weight" ? 3.5 : 2), u(6));
      if (pull > 0) drawArrow(ctx, cx, y, cx, y - unit * pull, tokens.magenta, u(fieldOn ? 3.5 : 2), u(6));
      if (Math.abs(drag) * unit > u(4)) {
        drawArrow(ctx, cx + u(14), y, cx + u(14), y + unit * drag, tokens.mint, u(activeKey === "fall" ? 3.5 : 2), u(5));
      }
      dot(ctx, cx, y, u(6), tokens.textBright);
      if (activeKey === "charges") drawFocusRing(ctx, cx, y, u(10), tokens.textBright, scale);

      drawPlot(ctx, tokens, plot, {
        xTicks: [16, 18, 20, 22, 24, 26].map((v) => [v, String(v)] as const),
        yTicks: [0, 0.2, 0.4, 0.6].map((v) => [v, v.toFixed(1)] as const),
        xTitle: t("chargeAxis"), yTitle: t("riseAxis"), bounds,
      });
      trace(ctx, plot, riseMm, [BALANCE, 26], { color: tokens.cyan, width: u(activeKey === "rise" ? 3 : 2) });
      for (const [charges, inverse] of MILLIKAN_RISES) {
        dot(ctx, plot.x(charges), plot.y(inverse * MILLIKAN_DROP.fallDistance * 1e3), u(4), tokens.cyan, tokens.bg1);
      }
      dot(ctx, plot.x(n), plot.y(riseMm(n)), u(5.5), tokens.textBright);
      if (pointer && inside(plot, pointer.x, pointer.y)) {
        const at = Math.min(26, Math.max(16, Math.round(plot.xAt(pointer.x))));
        probe(ctx, tokens, plot, plot.x(at), riseMm, { x: (v) => v.toFixed(0), y: (v) => v.toFixed(2) }, tokens.cyan, bounds);
      }
    },
  });

  const change = (next: number) => {
    const now = playback.getTime();
    if (now > FALL_TIME) playback.seek(FALL_TIME + ((now - FALL_TIME) / riseTime(n)) * riseTime(next));
    setN(next);
  };
  const charge = chargeFromSpeeds(FALL, dropRiseSpeed(n));
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("fall"), value: `${FALL_TIME.toFixed(1)} s`, color: "var(--color-mint)", guideKey: "fall" },
            { label: t("rise"), value: `${riseTime(n).toFixed(1)} s`, color: "var(--color-cyan)", guideKey: "rise" },
            { label: t("weight"), value: `${formatPow(dropWeight, 2)} N`, color: "var(--color-amber)", guideKey: "weight" },
            { label: t("charge"), value: `${formatPow(charge, 3)} C`, color: "var(--color-magenta)", guideKey: "charges" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("charges")} guideKey="charges" value={n} min={16} max={25} step={1} onChange={change}
          onCommit={() => { if (playback.status === "ended" && !reducedMotion) playback.replay(); }} display={String(n)} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
