"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FREE_PATH,
  distanceBy,
  expectedPath,
  freePathRun,
  hitsBy,
  measuredPaths,
  wrap,
} from "@/lib/physics/thermodynamics/mean-free-path";

const { width: W, height: H, duration, rate } = FREE_PATH;
/** Picoseconds that pass in one second of viewing. */
const PACE = 20;
/** The part of the path drawn at full strength, ps. */
const FRESH = 150;

/**
 * One molecule followed among many in a flat gas. Its path is drawn in the
 * window and pulled straight below it, beside a ruler marked in steps of the
 * mean free path that the formula for a plane gives.
 */
export function MeanFreePathScene() {
  const t = useTranslations("scenes.meanFreePath");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.76,
    maxHeight: 480,
    minHeight: 250,
    initialWidth: 640,
    fullView: "fill",
  });
  const [count, setCount] = useState(90);
  const [diameter, setDiameter] = useState(0.37);
  const run = useMemo(() => freePathRun(count, diameter), [count, diameter]);
  const path = expectedPath(count, diameter);

  // ---- Layout: the window above, the two straight tracks below ----
  const u = (n: number) => n * tokens.scale;
  const stripTop = height - u(76);
  const px = Math.min((width - u(16)) / W, (stripTop - u(14)) / H);
  const left = (width - W * px) / 2;
  const topEdge = u(8) + Math.max(0, stripTop - u(14) - H * px) / 2;
  const right = left + W * px;
  const bottom = topEdge + H * px;
  const trackY = stripTop + u(27);
  const rulerY = stripTop + u(47);
  const trackLeft = u(12);
  const trackRight = width - u(12);
  const whole = distanceBy(run, duration);
  const toTrack = (d: number) => trackLeft + (d / whole) * (trackRight - trackLeft);

  /** The run at viewing time `seconds`: time in ps and positions, wrapped into the window. */
  const at = (seconds: number) => {
    const time = Math.min(duration, seconds * PACE);
    const f = Math.min(run.frames.length - 1, time * rate);
    const a = run.frames[Math.floor(f)];
    const b = run.frames[Math.ceil(f)];
    const share = f - Math.floor(f);
    const place = (i: number): [number, number] => [
      wrap(a[2 * i] + (b[2 * i] - a[2 * i]) * share, W),
      wrap(a[2 * i + 1] + (b[2 * i + 1] - a[2 * i + 1]) * share, H),
    ];
    return { time, place };
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.abs(y - trackY) < u(9)) return "one";
    if (Math.abs(y - rulerY) < u(9)) return "formula";
    if (x < left || x > right || y < topEdge || y > bottom) return null;
    const [cx, cy] = at(playback.getTime()).place(0);
    return Math.hypot(x - left - cx * px, y - topEdge - cy * px) < u(14) ? "one" : "all";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: duration / PACE,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const { time, place } = at(seconds);
      const hits = hitsBy(run, time);
      const covered = distanceBy(run, time);
      const oneOn = activeKey === "one";
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };

      // ---- The window ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, topEdge, right - left, bottom - topEdge);
      ctx.clip();

      const f = Math.min(run.frames.length - 1, Math.floor(time * rate));
      // The end of the last stretch: from its corner on, at its speed.
      const corner = run.corners[hits];
      const head = { x: run.frames[f][0], y: run.frames[f][1] };
      const next = run.corners[hits + 1];
      const share = next ? (time - corner.time) / (next.time - corner.time) : 1;
      const tip = next
        ? { x: corner.x + (next.x - corner.x) * share, y: corner.y + (next.y - corner.y) * share }
        : head;
      /** A stretch of path, drawn once for every copy of the window it runs through. */
      const stretch = (a: { x: number; y: number }, b: { x: number; y: number }) => {
        for (let i = Math.floor(Math.min(a.x, b.x) / W); i <= Math.floor(Math.max(a.x, b.x) / W); i++) {
          for (let j = Math.floor(Math.min(a.y, b.y) / H); j <= Math.floor(Math.max(a.y, b.y) / H); j++) {
            line(
              left + (a.x - i * W) * px,
              topEdge + (a.y - j * H) * px,
              left + (b.x - i * W) * px,
              topEdge + (b.y - j * H) * px,
            );
          }
        }
      };
      ctx.lineCap = "round";
      for (let i = 0; i <= hits; i++) {
        const a = run.corners[i];
        const b = i < hits ? run.corners[i + 1] : tip;
        const fresh = i === hits || time - run.corners[i + 1].time < FRESH;
        // The strip in which a centre has to lie to be hit, two diameters wide.
        if (fresh) {
          ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "diameter" ? 0.3 : 0.13);
          ctx.lineWidth = 2 * diameter * px;
          stretch(a, b);
        }
        ctx.strokeStyle = hexToRgba(tokens.cyan, fresh ? 1 : 0.3);
        ctx.lineWidth = u(oneOn ? 2.5 : 1.5);
        stretch(a, b);
      }
      ctx.lineCap = "butt";

      const r = Math.max(u(1.2), (diameter / 2) * px);
      const disc = (x: number, y: number) => {
        // A disc that straddles an edge shows on both sides.
        for (const dx of x * px < r ? [0, W] : (W - x) * px < r ? [0, -W] : [0]) {
          for (const dy of y * px < r ? [0, H] : (H - y) * px < r ? [0, -H] : [0]) {
            ctx.beginPath();
            ctx.arc(left + (x + dx) * px, topEdge + (y + dy) * px, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };
      ctx.fillStyle = activeKey === "all" || activeKey === "count" ? tokens.textBright : tokens.textMute;
      for (let i = 1; i < count; i++) disc(...place(i));
      ctx.fillStyle = tokens.magenta;
      for (let i = 1; i <= hits; i++) {
        if (time - run.corners[i].time > FRESH) continue;
        ctx.beginPath();
        ctx.arc(left + wrap(run.corners[i].x, W) * px, topEdge + wrap(run.corners[i].y, H) * px, u(2), 0, Math.PI * 2);
        ctx.fill();
      }
      const [x, y] = [wrap(tip.x, W), wrap(tip.y, H)];
      ctx.fillStyle = tokens.amber;
      disc(x, y);
      drawFocusRing(ctx, left + x * px, topEdge + y * px, r + u(oneOn ? 7 : 5), tokens.amber, tokens.scale);
      ctx.restore();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(5), u(4)]);
      ctx.strokeRect(left, topEdge, right - left, bottom - topEdge);
      ctx.setLineDash([]);

      // ---- The path pulled straight, and the ruler ----
      const label = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", direction: "inherit" } as const;
      drawLabel(ctx, t("track"), width / 2, trackY - u(17), label);
      drawLabel(ctx, t("ruler"), width / 2, rulerY + u(17), label);
      ctx.strokeStyle = tokens.grid;
      line(trackLeft, trackY, trackRight, trackY);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(oneOn ? 3 : 2);
      line(trackLeft, trackY, toTrack(covered), trackY);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.5);
      for (let i = 0; i <= hits; i++) {
        const tx = toTrack(run.cornerDistance[i]);
        line(tx, trackY - u(5), tx, trackY + u(5));
      }
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "formula" ? 2.5 : 1.25);
      line(trackLeft, rulerY, trackRight, rulerY);
      for (let d = 0; d <= whole; d += path) line(toTrack(d), rulerY - u(5), toTrack(d), rulerY + u(5));

      // ---- Length of the stretch under the pointer ----
      if (pointer && Math.abs(pointer.y - trackY) < u(9)) {
        const d = ((pointer.x - trackLeft) / (trackRight - trackLeft)) * whole;
        const i = run.cornerDistance.findIndex((end) => end > d) - 1;
        if (i >= 0 && i < hits) {
          const [a, b] = [run.cornerDistance[i], run.cornerDistance[i + 1]];
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = u(3);
          line(toTrack(a), trackY, toTrack(b), trackY);
          drawLabel(ctx, `${(b - a).toFixed(1)} nm`, toTrack((a + b) / 2), trackY - u(17), {
            ...label,
            color: tokens.textBright,
            direction: "ltr",
            plate: tokens.bg1,
            scale: tokens.scale,
          });
        }
      }
    },
  });

  const time = Math.min(duration, playback.time * PACE);
  const { one, all } = measuredPaths(run, time);
  const nm = (v: number) => (Number.isFinite(v) ? `${v.toFixed(1)} nm` : "—");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("pace", { pace: PACE })} noteKey="scrub" />
          <SceneReadout
            items={[
              { label: t("hits"), value: String(hitsBy(run, time)), color: "var(--color-magenta)", guideKey: "hits" },
              { label: t("one"), value: nm(one), color: "var(--color-cyan)", guideKey: "one" },
              { label: t("all"), value: nm(all), guideKey: "all" },
              { label: t("formula"), value: nm(path), color: "var(--color-mint)", guideKey: "formula" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("count")}
            guideKey="count"
            value={count}
            min={FREE_PATH.minCount}
            max={FREE_PATH.maxCount}
            step={5}
            onChange={setCount}
          />
          <SceneSlider
            label={t("diameter")}
            guideKey="diameter"
            value={diameter}
            min={FREE_PATH.minDiameter}
            max={FREE_PATH.maxDiameter}
            step={0.01}
            onChange={setDiameter}
            display={`${diameter.toFixed(2)} nm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
