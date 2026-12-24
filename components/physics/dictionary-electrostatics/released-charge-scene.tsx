"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  useSceneHover,
  useScenePlayback,
} from "@/components/physics/_shared";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { RELEASE, distanceToLine, pathAt, releaseLine, releasedPath } from "@/lib/physics/field-and-flux-terms";
import { fixed } from "@/components/physics/term-plot-kit";
import { Choices, TermFigureCards, openCanvas, strokePath, toRad, useTermFigure } from "./field-terms-kit";

/** Real seconds one run takes on the screen. */
const SHOWN = 5;
/** Metres always shown, and the middle of the view above the axis. */
const VIEW_W = 0.33;
const VIEW_H = 0.29;
const MID_Y = 0.025;

/** A bead let go in a curved field flies off the field line; in thick oil it creeps along it. */
export function ReleasedChargeScene() {
  const t = useTranslations("scenes.releasedCharge");
  const figure = useTermFigure({ ratio: 0.68, maxHeight: 430, minHeight: 280 });
  const { width, height, u, tokens } = figure;
  const [deg, setDeg] = useState(60);
  const [medium, setMedium] = useState<"vacuum" | "oil">("vacuum");
  const angle = toRad(deg);

  const line = useMemo(() => releaseLine(angle), [angle]);
  const path = useMemo(() => releasedPath(angle, medium === "oil" ? RELEASE.oilDrag : 0), [angle, medium]);
  const duration = path[path.length - 1].t;

  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const px = (p: { x: number; y: number }) => ({ x: width / 2 + p.x * pxPerM, y: height / 2 - (p.y - MID_Y) * pxPerM });
  const o = Math.min(2, Math.max(tokens.scale, height / 430));
  const timeRef = useRef(0);

  const { activeKey } = useSceneHover(figure.canvasRef, (x, y) => {
    const near = (points: readonly { x: number; y: number }[]) =>
      points.some((p, i) => {
        if (i % 4) return false;
        const q = px(p);
        return Math.hypot(q.x - x, q.y - y) < u(8);
      });
    const b = px(pathAt(path, timeRef.current));
    if (Math.hypot(b.x - x, b.y - y) < u(14)) return "bead";
    if (near(path)) return "path";
    return near(line) ? "line" : null;
  });

  const playback = useScenePlayback({
    elementRef: figure.containerRef,
    duration,
    rate: duration / SHOWN,
    draw: (time) => {
      timeRef.current = time;
      const pen = openCanvas(figure);
      if (!pen) return;
      const { ctx } = pen;
      const on = (k: string) => activeKey === k;
      const now = pathAt(path, time);
      const at = px(now);

      ctx.strokeStyle = hexToRgba(tokens.cyan, on("line") ? 1 : 0.75);
      ctx.lineWidth = u(on("line") ? 3 : 1.8);
      strokePath(ctx, line.map(px));
      const third = line[Math.floor(line.length * 0.55)];
      const next = line[Math.floor(line.length * 0.55) + 4];
      const a = px(third);
      const b = px(next);
      const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      drawArrow(ctx, a.x, a.y, a.x + ((b.x - a.x) / l) * u(8), a.y + ((b.y - a.y) / l) * u(8), tokens.cyan, u(1.8), u(9));

      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("path") ? 3 : 2);
      ctx.setLineDash([u(5), u(4)]);
      strokePath(ctx, [...path.filter((p) => p.t < time).map(px), at]);
      ctx.setLineDash([]);

      for (const c of RELEASE.pair) {
        const p = px(c);
        ctx.fillStyle = tokens.bg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, RELEASE.ball * pxPerM, 0, Math.PI * 2);
        ctx.fill();
        drawChargeGlyph(ctx, tokens, p.x, p.y, RELEASE.ball * pxPerM, c.q, u(1.5));
      }

      // The push of the field and the motion, both as directions only.
      const e = electricFieldAtPoint(RELEASE.pair, now);
      const m = Math.hypot(e.x, e.y);
      const len = 34 * o;
      drawArrow(ctx, at.x, at.y, at.x + (e.x / m) * len, at.y - (e.y / m) * len, tokens.cyan, u(on("angle") ? 3 : 2), u(8));
      const v = Math.hypot(now.vx, now.vy);
      const name = (text: string, dx: number, dy: number, color: string) =>
        drawLabel(ctx, text, at.x + dx * (len + u(9)), at.y + dy * (len + u(9)), {
          bounds: pen.bounds, color, font: tokens.fontHudLarge, align: "center", plate: tokens.bg1, scale: tokens.scale,
        });
      name("E", e.x / m, -e.y / m, tokens.cyan);
      // While the two arrows lie together one name is enough.
      if (v > 0 && now.vx * e.x + now.vy * e.y < 0.9 * v * m) name("v", now.vx / v, -now.vy / v, tokens.amber);
      if (v > 0) {
        drawArrow(ctx, at.x, at.y, at.x + (now.vx / v) * len, at.y - (now.vy / v) * len, tokens.amber, u(on("angle") || on("speed") ? 3 : 2), u(8));
      }
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(at.x, at.y, 5.5 * o, 0, Math.PI * 2);
      ctx.fill();
      if (on("bead") || on("gap")) drawFocusRing(ctx, at.x, at.y, 11 * o, tokens.cyan, tokens.scale);
    },
  });

  const now = pathAt(path, playback.time);
  const e = electricFieldAtPoint(RELEASE.pair, now);
  const speed = Math.hypot(now.vx, now.vy);
  const between =
    speed > 0
      ? (Math.acos(Math.max(-1, Math.min(1, (now.vx * e.x + now.vy * e.y) / (speed * Math.hypot(e.x, e.y))))) * 180) / Math.PI
      : 0;
  const gap = distanceToLine(now, line) * 1000;

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("gap"), value: `${fixed(gap, 0)} mm`, color: "var(--color-amber)", guideKey: "gap" },
              { label: t("angle"), value: `${fixed(between, 0)}°`, guideKey: "angle" },
              { label: t("speed"), value: `${fixed(speed, 2)} m/s`, guideKey: "speed" },
            ]}
          />
        </>
      }
    >
      <Choices
        guideKey="medium"
        label={t("medium")}
        value={medium}
        onChange={(v) => {
          setMedium(v);
          playback.replay();
        }}
        options={[
          { value: "vacuum", label: t("media.vacuum") },
          { value: "oil", label: t("media.oil") },
        ]}
      />
      <SceneSlider
        label={t("start")}
        guideKey="start"
        value={deg}
        min={0}
        max={80}
        step={10}
        onChange={setDeg}
        onCommit={() => {
          if (playback.status === "ended") playback.replay();
        }}
        display={`${deg}°`}
      />
    </TermFigureCards>
  );
}
