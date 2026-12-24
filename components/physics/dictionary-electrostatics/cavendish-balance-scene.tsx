"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, niceTicks, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { CAVENDISH, ballPlace, cavendishPull, cavendishShift } from "@/lib/physics/charge-and-balance";
import { formatPow } from "@/lib/physics/format-pow";

/** An hour and a half of the experiment, shown in 12 seconds. */
const RUN = 5400;
const SHOWN = 12;
const MINUTE = 60;
const BALL_R = 0.0254;
const WEIGHT_R = 0.1524;

/** Cavendish's balance from above, and the place of a ball against time after the weights are moved up. */
export function CavendishBalanceScene() {
  const t = useTranslations("scenes.cavendishBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.76, maxHeight: 470, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [mass, setMass] = useState(158);
  const [swing, setSwing] = useState(7);
  const shift = cavendishShift(mass, swing * MINUTE);
  const placeMm = (minutes: number) => ballPlace(shift, swing * MINUTE, minutes * MINUTE) * 1000;

  const u = (n: number) => n * tokens.scale;
  const pictureH = height * 0.44;
  // Everything in the plan is on one scale, the motion included.
  const perMetre = Math.min((width - u(24)) / 2.3, (pictureH - u(30)) / 0.78);
  const cx = width / 2;
  const cy = pictureH / 2 + u(8);
  // Lead weights of the chosen mass, on the scale of the 12-inch originals.
  const weightR = WEIGHT_R * Math.cbrt(mass / CAVENDISH.weight);
  const yTop = Math.max(5, shift * 1000 * 2);
  const plot = makePlot(
    { left: u(48), right: width - u(18), top: pictureH + u(34), bottom: height - u(42) },
    [0, RUN / MINUTE], [0, yTop],
  );
  const ballAt = (seconds: number, side: 1 | -1) => {
    const angle = ballPlace(shift, swing * MINUTE, seconds) / CAVENDISH.halfArm;
    return {
      x: cx + side * CAVENDISH.halfArm * Math.cos(angle) * perMetre,
      y: cy + side * CAVENDISH.halfArm * Math.sin(angle) * perMetre,
    };
  };
  const weightAt = (side: 1 | -1) => ({
    x: cx + side * CAVENDISH.halfArm * perMetre,
    y: cy + side * CAVENDISH.distance * perMetre,
  });
  const nowRef = useRef(0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(shift * 1000)) < u(6) ? "rest" : "place";
    for (const side of [1, -1] as const) {
      const w = weightAt(side);
      if (Math.hypot(w.x - x, w.y - y) < weightR * perMetre + u(3)) return "mass";
      const b = ballAt(nowRef.current, side);
      if (Math.hypot(b.x - x, b.y - y) < u(14)) return "pull";
    }
    return Math.hypot(cx - x, cy - y) < u(14) ? "swing" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    rate: RUN / SHOWN,
    draw: (now) => {
      nowRef.current = now;
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };

      // ── The balance from above.
      drawLabel(ctx, t("fromAbove"), u(10), u(13), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
      });
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.8);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      line(ctx, cx - CAVENDISH.halfArm * perMetre, cy, cx + CAVENDISH.halfArm * perMetre, cy);
      ctx.setLineDash([]);
      const a = ballAt(now, 1);
      const b = ballAt(now, -1);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      line(ctx, a.x, a.y, b.x, b.y);
      dot(ctx, cx, cy, u(activeKey === "swing" ? 6 : 4), tokens.mint);
      drawLabel(ctx, t("wire"), cx, cy - u(14), {
        bounds, color: tokens.mint, font: tokens.fontHudSmall, align: "center", direction: "inherit",
      });
      for (const side of [1, -1] as const) {
        const ball = side === 1 ? a : b;
        const w = weightAt(side);
        dot(ctx, w.x, w.y, weightR * perMetre, hexToRgba(tokens.magenta, 0.2), tokens.magenta, u(activeKey === "mass" ? 3 : 1.5));
        const r = Math.max(u(4), BALL_R * perMetre);
        dot(ctx, ball.x, ball.y, r, tokens.cyan, tokens.bg1, 1);
        if (activeKey === "pull") drawFocusRing(ctx, ball.x, ball.y, r + u(5), tokens.cyan, tokens.scale);
        // Direction of the pull only; its length is not to scale.
        drawArrow(ctx, ball.x - side * u(14), ball.y, ball.x - side * u(14), ball.y + side * u(24), tokens.amber, u(activeKey === "pull" ? 3 : 1.75), u(6));
        drawLabel(ctx, `${mass} kg`, w.x, w.y, {
          bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center",
        });
      }

      // ── Place of the ball against time.
      drawFrame(pen, plot, {
        xTicks: [0, 15, 30, 45, 60, 75, 90],
        yTicks: niceTicks(0, yTop, 4).ticks,
        yText: (v) => String(Number(v.toFixed(1))),
        xTitle: t("timeAxis"),
        yTitle: t("placeAxis"),
        direction: "inherit",
      });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "rest" ? 2.5 : 1);
      ctx.setLineDash([u(5), u(4)]);
      line(ctx, plot.left, plot.y(shift * 1000), plot.right, plot.y(shift * 1000));
      ctx.setLineDash([]);
      drawCurve(pen, plot, placeMm, { color: hexToRgba(tokens.cyan, 0.35), width: u(1.25), samples: 400 });
      drawCurve(pen, plot, placeMm, {
        color: tokens.cyan, width: u(activeKey === "place" ? 3 : 2), to: now / MINUTE, samples: 400,
      });
      drawLabel(ctx, t("restLine"), plot.right - u(4), plot.y(shift * 1000) - u(10), {
        bounds, color: tokens.mint, font: tokens.fontHudSmall, align: "right", plate: tokens.bg1, scale: tokens.scale, direction: "inherit",
      });
      dot(ctx, plot.x(now / MINUTE), plot.y(placeMm(now / MINUTE)), u(5), tokens.cyan);
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const at = plot.xAt(pointer.x);
        drawProbe(pen, plot, at, placeMm(at), tokens.cyan, `${at.toFixed(0)} min`, placeMm(at).toFixed(1));
      }
    },
  });

  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("fast")} noteKey="fast" />
          <SceneReadout
            items={[
              { label: t("pull"), value: `${formatPow(cavendishPull(mass))} N`, color: "var(--color-amber)", guideKey: "pull" },
              { label: t("place"), value: `${placeMm(playback.time / MINUTE).toFixed(1)} mm`, color: "var(--color-cyan)", guideKey: "place" },
              { label: t("rest"), value: `${(shift * 1000).toFixed(1)} mm`, color: "var(--color-mint)", guideKey: "rest" },
            ]}
          />
        </>
      }
    >
      <SceneSlider label={t("mass")} guideKey="mass" value={mass} min={18} max={158} step={10}
        onChange={setMass} display={`${mass} kg`} />
      <SceneSlider label={t("swing")} guideKey="swing" value={swing} min={5} max={15} step={1}
        onChange={setSwing} display={`${swing} min`} />
    </FigureShell>
  );
}
