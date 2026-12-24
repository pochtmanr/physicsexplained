"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot } from "@/components/physics/kinetic-energy-plot";
import { parabolaHeight, pulseAt, toFocus } from "@/lib/physics/dictionary-throws";
import { FigureFrame, sample, segment, toSegment, trace } from "./picture-and-graph";

/** Half the width of the curve and the height the pulses start from, cm. */
const RIM = 60;
const TOP = 100;
/** What is shown, cm; the line below the curve can be 40 cm down. */
const VIEW = { x: 68, bottom: -46, top: 106 };
/** Pulses besides the one at P, by where they come down, cm. */
const PULSES = [-54, -40, -26, -12, 12, 26, 40, 54];
/** Slow enough to follow, cm/s. */
const SPEED = 30;
const MAX_HEIGHT = 440;

/**
 * A parabola with its focus and directrix. One point shows the two equal
 * distances that define the curve; pulses that come straight down show what
 * follows from them: all reach the focus together.
 */
export function ParabolaFocusScene() {
  const t = useTranslations("scenes.parabolaFocus");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: MAX_HEIGHT,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [f, setF] = useState(20);
  const [px, setPx] = useState(40);
  const duration = (TOP + f) / SPEED;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const bounds = { width, height };

  const perCm = Math.min(
    (width - u(16)) / (2 * VIEW.x),
    (height - u(12)) / (VIEW.top - VIEW.bottom),
  );
  const midY = (VIEW.top + VIEW.bottom) / 2;
  const toX = (x: number) => width / 2 + x * perCm;
  const toY = (y: number) => height / 2 - (y - midY) * perCm;
  const curve = sample((x) => parabolaHeight(x, f), -RIM, RIM, 120);
  const P = { x: toX(px), y: toY(parabolaHeight(px, f)) };
  const F = { x: toX(0), y: toY(f) };
  const D = { x: P.x, y: toY(-f) };
  const distance = toFocus(px, f);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - F.x, y - F.y) <= u(12)) return "focal";
    if (Math.hypot(x - P.x, y - P.y) <= u(12)) return "point";
    if (toSegment(x, y, P.x, P.y, F.x, F.y) <= u(8)) return "toFocus";
    if (toSegment(x, y, P.x, P.y, D.x, D.y) <= u(8)) return "toLine";
    if (Math.abs(y - D.y) <= u(9) && Math.abs(x - width / 2) <= VIEW.x * perCm) return "toLine";
    if (curve.some((p) => Math.hypot(x - toX(p.x), y - toY(p.y)) <= u(9))) return "point";
    return inFrame(x, y) ? "path" : null;
  });
  function inFrame(x: number, y: number) {
    return Math.abs(x - width / 2) <= RIM * perCm && y >= toY(TOP) && y <= toY(0);
  }

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const path = SPEED * now;

      // Axis of symmetry and the directrix
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.45);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(5)]);
      segment(ctx, toX(0), toY(TOP), toX(0), toY(-f));
      ctx.setLineDash([]);
      const lineOn = activeKey === "toLine";
      ctx.strokeStyle = lineOn ? tokens.magenta : tokens.textLabel;
      ctx.lineWidth = u(lineOn ? 2.5 : 1.5);
      segment(ctx, toX(-VIEW.x + 2), toY(-f), toX(VIEW.x - 2), toY(-f));

      // The way of every pulse, faint, and the part already covered
      const pathOn = activeKey === "path" || activeKey === "scrub";
      const lanes = PULSES.filter((x) => Math.abs(x - px) > 5);
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.2);
      for (const x of lanes) {
        trace(
          ctx,
          [{ x, y: TOP }, { x, y: parabolaHeight(x, f) }, { x: 0, y: f }],
          toX,
          toY,
          hexToRgba(tokens.amber, 0.2),
          1,
        );
      }
      for (const x of [...lanes, px]) {
        const at = pulseAt(x, f, TOP, path);
        const bounce = { x, y: parabolaHeight(x, f) };
        const done = path > TOP - bounce.y ? [{ x, y: TOP }, bounce, at] : [{ x, y: TOP }, at];
        trace(ctx, done, toX, toY, hexToRgba(tokens.amber, pathOn ? 0.95 : 0.6), u(pathOn ? 1.75 : 1.25));
      }

      // The curve
      trace(ctx, curve, toX, toY, tokens.textBright, u(activeKey === "point" ? 3.5 : 2.5));

      // The two equal distances of P
      const focusOn = activeKey === "toFocus" || activeKey === "point";
      const downOn = lineOn || activeKey === "point";
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(focusOn ? 4 : 2.5);
      segment(ctx, P.x, P.y, F.x, F.y);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(downOn ? 4 : 2.5);
      segment(ctx, P.x, P.y, D.x, D.y);

      // Pulses, then the named points on top
      for (const x of [...lanes, px]) {
        const at = pulseAt(x, f, TOP, path);
        drawDot(ctx, toX(at.x), toY(at.y), o(3.5), tokens.amber);
      }
      drawDot(ctx, F.x, F.y, o(5), tokens.cyan);
      drawDot(ctx, P.x, P.y, o(5), tokens.textBright);
      if (activeKey === "focal") drawFocusRing(ctx, F.x, F.y, o(5) + u(6), tokens.cyan, scale);
      if (activeKey === "point") drawFocusRing(ctx, P.x, P.y, o(5) + u(6), tokens.textBright, scale);

      const label = { bounds, font: tokens.fontHud, plate: tokens.bg1, scale } as const;
      const side = px >= 0 ? 1 : -1;
      drawLabel(ctx, "F", F.x - side * (o(5) + u(7)), F.y, {
        ...label,
        color: tokens.cyan,
        align: side > 0 ? "right" : "left",
      });
      drawLabel(ctx, "P", P.x + side * (o(5) + u(7)), P.y, {
        ...label,
        color: tokens.textBright,
        align: side > 0 ? "left" : "right",
      });
      drawLabel(ctx, t("directrix"), toX(-side * VIEW.x * 0.55), toY(-f), {
        ...label,
        font: tokens.fontLabel,
        color: tokens.magenta,
        align: "center",
        direction: "inherit",
      });
    },
  });

  const cm = (n: number) => `${n.toFixed(1)} cm`;
  // A new focal length keeps the pulses at the same share of their way.
  const changeFocal = (next: number) => {
    playback.seek((playback.getTime() / duration) * ((TOP + next) / SPEED));
    setF(next);
  };

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("toFocus"), value: cm(distance), color: "var(--color-cyan)", guideKey: "toFocus" },
            { label: t("toLine"), value: cm(distance), color: "var(--color-magenta)", guideKey: "toLine" },
            {
              label: t("path"),
              value: `${(SPEED * playback.time).toFixed(0)} / ${TOP + f} cm`,
              color: "var(--color-amber)",
              guideKey: "path",
            },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("point")}
          guideKey="point"
          value={px}
          min={-60}
          max={60}
          step={5}
          onChange={setPx}
          display={`x = ${String(px).replace("-", "−")} cm`}
        />
        <SceneSlider
          label={t("focal")}
          guideKey="focal"
          value={f}
          min={10}
          max={40}
          step={5}
          onChange={changeFocal}
          display={`f = ${f} cm`}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
