"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PUCK_CLOSEST,
  PUCK_DURATION,
  puckAngularMomentum,
  puckArealRate,
  puckState,
} from "@/lib/physics/passing-puck";

/** Part of the ice that must fit in the drawing, metres. */
const WORLD_W = 7.4;
const WORLD_H = 3.7;
/** Farthest the path can pass from the mark, m. */
const DISTANCE_MAX = 1.5;
const T_TICKS = [0, 1, 2, 3, 4, 5, 6];
const GRAPHS = [
  { key: "momentum", title: "L (kg·m²/s)", max: 3.4, ticks: [-3, 0, 3] },
  { key: "omega", title: "ω (rad/s)", max: 2.3, ticks: [-2, 0, 2] },
] as const;

/** Rounded, with a true minus sign and no "−0". */
const signed = (v: number, digits: number) => (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");

function CordRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A puck sliding in a straight line past a mark, seen from above. The line
 * from the mark sweeps equal areas in equal times and L about the mark never
 * changes, though the line itself turns fast only near the closest point. A
 * cord can catch the puck there and swing it round with the same L.
 */
export function PassingPuckScene() {
  const t = useTranslations("scenes.passingPuck");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.3,
    maxHeight: 460,
    minHeight: 460,
    initialWidth: 640,
    fullView: "fill",
  });
  const [distance, setDistance] = useState(1);
  const [mass, setMass] = useState(1);
  const [cord, setCord] = useState(false);
  const L = puckAngularMomentum(mass, distance);

  // ---- Layout: the ice above, two graphs side by side or stacked below ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(500);
  const iceH = Math.min(height * (wide ? 0.55 : 0.4), (width * WORLD_H) / WORLD_W);
  // The last bound keeps room for the "v" outside the farthest path.
  const px = Math.min(width / WORLD_W, iceH / WORLD_H, (iceH / 2 - u(24)) / DISTANCE_MAX);
  const markX = width / 2;
  const markY = iceH / 2;
  const at = (x: number, y: number) => ({ x: markX + x * px, y: markY - y * px });

  const gutter = u(34);
  const titleRow = u(24);
  const axisRow = u(36);
  const boxes = GRAPHS.map((_, i) => {
    if (wide) {
      const half = width / 2;
      return {
        left: i * half + gutter,
        right: (i + 1) * half - u(14),
        top: iceH + titleRow,
        bottom: height - axisRow,
      };
    }
    const plotH = (height - iceH - axisRow - 2 * titleRow) / 2;
    const top = iceH + titleRow + i * (plotH + titleRow);
    return { left: gutter, right: width - u(14), top, bottom: top + plotH };
  });
  const toX = (i: number, time: number) =>
    boxes[i].left + (time / PUCK_DURATION) * (boxes[i].right - boxes[i].left);
  const toY = (i: number, v: number) => {
    const { top, bottom } = boxes[i];
    return (top + bottom) / 2 - (v / GRAPHS[i].max) * ((bottom - top) / 2);
  };
  const graphAt = (x: number, y: number) =>
    boxes.findIndex((b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom);
  const valueAt = (i: number, time: number) => (i === 0 ? L : puckState(time, distance, cord).omega);

  const hover = useSceneHover(canvasRef, (x, y) => {
    const i = graphAt(x, y);
    if (i >= 0) return GRAPHS[i].key;
    if (y > iceH) return null;
    const s = puckState(playback.getTime(), distance, cord);
    const p = at(s.x, s.y);
    if (Math.hypot(x - p.x, y - p.y) <= u(14)) return "mass";
    if (Math.hypot(x - markX, y - markY) <= u(10)) return "momentum";
    // Along the line from the mark to the puck.
    const lx = p.x - markX;
    const ly = p.y - markY;
    const len = Math.hypot(lx, ly) || 1;
    const along = ((x - markX) * lx + (y - markY) * ly) / len;
    const across = Math.abs((x - markX) * ly - (y - markY) * lx) / len;
    if (along >= 0 && along <= len && across <= u(6)) return "radius";
    if (Math.abs(x - markX) <= u(8) && (y - markY) * distance >= 0 && Math.abs(y - markY) <= Math.abs(distance) * px) {
      return "distance";
    }
    if (Math.abs(y - (markY + distance * px)) <= u(6)) return "distance";
    return "area";
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: PUCK_DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const s = puckState(time, distance, cord);
      const puck = at(s.x, s.y);
      const pathY = markY + distance * px;

      // ---- Swept area, one shade per second ----
      for (let k = 0; k < PUCK_DURATION && k < time; k++) {
        const end = Math.min(time, k + 1);
        const strength = (on("area") ? 0.32 : 0.16) + (k % 2) * 0.14;
        ctx.fillStyle = hexToRgba(tokens.mint, strength);
        ctx.beginPath();
        ctx.moveTo(markX, markY);
        const steps = 24;
        for (let i = 0; i <= steps; i++) {
          const q = puckState(k + ((end - k) * i) / steps, distance, cord);
          const p = at(q.x, q.y);
          ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fill();
      }

      // ---- Path: straight on, or round the mark ----
      ctx.strokeStyle = on("distance") ? tokens.amber : tokens.textMute;
      ctx.lineWidth = u(on("distance") ? 1.75 : 1);
      ctx.setLineDash([u(5), u(5)]);
      const caught = cord && distance !== 0;
      line(0, pathY, caught ? markX : width, pathY);
      if (caught) {
        ctx.beginPath();
        ctx.arc(markX, markY, Math.abs(distance) * px, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Distance of the path from the mark.
      if (distance !== 0) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(on("distance") ? 3 : 1.75);
        line(markX, markY, markX, pathY);
        drawLabel(ctx, "d", markX - u(9), (markY + pathY) / 2, {
          bounds,
          color: tokens.amber,
          font: tokens.fontLabel,
          align: "right",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }

      // Line from the mark to the puck; it is the cord once that is taut.
      const taut = caught && time >= PUCK_CLOSEST;
      ctx.strokeStyle = on("radius") || taut ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(on("radius") ? 3 : taut ? 2 : 1.25);
      line(markX, markY, puck.x, puck.y);

      // Mark, puck and velocity.
      ctx.fillStyle = tokens.mint;
      ctx.beginPath();
      ctx.arc(markX, markY, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (on("momentum")) drawFocusRing(ctx, markX, markY, u(10), tokens.mint, tokens.scale);
      const arrow = 0.62 * px;
      const tipX = puck.x + s.vx * arrow;
      const tipY = puck.y - s.vy * arrow;
      drawArrow(ctx, puck.x, puck.y, tipX, tipY, tokens.magenta, u(2.25), u(8));
      // Above the arrow while it goes straight, outside the circle after.
      const outX = taut ? s.x / s.r : 0;
      const outY = taut ? -s.y / s.r : distance > 0 ? 1 : -1;
      drawLabel(ctx, "v", (puck.x + tipX) / 2 + outX * u(12), (puck.y + tipY) / 2 + outY * u(12), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontLabel,
        align: "center",
      });
      const puckR = u(4 + 2.5 * mass);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(puck.x, puck.y, puckR, 0, Math.PI * 2);
      ctx.fill();
      if (on("mass")) drawFocusRing(ctx, puck.x, puck.y, puckR + u(5), tokens.cyan, tokens.scale);

      // ---- Graphs ----
      GRAPHS.forEach((graph, i) => {
        const box = boxes[i];
        const color = i === 0 ? tokens.mint : tokens.purple;
        ctx.lineWidth = 1;
        for (const value of graph.ticks) {
          ctx.strokeStyle = value === 0 ? tokens.axes : tokens.grid;
          line(box.left, toY(i, value), box.right, toY(i, value));
          drawLabel(ctx, signed(value, 0), box.left - u(6), toY(i, value), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(box.left, box.top, box.left, box.bottom);
        drawLabel(ctx, graph.title, box.left, box.top - u(11), { bounds, color, font: tokens.fontLabel });
        if (wide || i === GRAPHS.length - 1) {
          for (const tick of T_TICKS) {
            drawLabel(ctx, String(tick), toX(i, tick), box.bottom + u(11), { ...small, align: "center" });
          }
          drawLabel(ctx, "t (s)", (box.left + box.right) / 2, box.bottom + u(26), {
            bounds,
            color: tokens.textDim,
            font: tokens.fontLabel,
            align: "center",
          });
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = u(on(graph.key) ? 3 : 2);
        ctx.beginPath();
        for (let k = 0; k <= 120; k++) {
          const when = (k / 120) * PUCK_DURATION;
          const y = toY(i, valueAt(i, when));
          if (k === 0) ctx.moveTo(toX(i, when), y);
          else ctx.lineTo(toX(i, when), y);
        }
        ctx.stroke();

        ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.axes;
        ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
        ctx.setLineDash([u(3), u(3)]);
        line(toX(i, time), box.top, toX(i, time), box.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(toX(i, time), toY(i, valueAt(i, time)), u(4), 0, Math.PI * 2);
        ctx.fill();

        // Measurement at the pointer.
        if (pointer && graphAt(pointer.x, pointer.y) === i) {
          const when = ((pointer.x - box.left) / (box.right - box.left)) * PUCK_DURATION;
          const value = valueAt(i, when);
          const y = toY(i, value);
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(box.left, y, pointer.x, y);
          line(pointer.x, y, pointer.x, box.bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
          drawLabel(ctx, signed(value, 2), box.left - u(2), y, { ...plate, color, align: "right" });
          drawLabel(ctx, `${when.toFixed(1)} s`, pointer.x, box.bottom - u(3), {
            ...plate,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
          });
        }
      });
    },
  });

  const now = puckState(playback.time, distance, cord);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: "L", value: `${signed(L, 2)} kg·m²/s`, color: "var(--color-mint)", guideKey: "momentum" },
              { label: "r", value: `${now.r.toFixed(2)} m`, guideKey: "radius" },
              { label: "ω", value: `${signed(now.omega, 2)} rad/s`, color: "var(--color-purple)", guideKey: "omega" },
              { label: t("area"), value: `${puckArealRate(distance).toFixed(2)} m²/s`, guideKey: "area" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={-DISTANCE_MAX}
            max={DISTANCE_MAX}
            step={0.5}
            onChange={setDistance}
            display={`${signed(distance, 1)} m`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={0.5}
            max={2}
            step={0.5}
            onChange={setMass}
            display={`${mass.toFixed(1)} kg`}
          />
          <CordRow guideKey="cord">
            <Button active={!cord} aria-pressed={!cord} onClick={() => setCord(false)}>
              {t("pass")}
            </Button>
            <Button active={cord} aria-pressed={cord} onClick={() => setCord(true)}>
              {t("catch")}
            </Button>
          </CordRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
