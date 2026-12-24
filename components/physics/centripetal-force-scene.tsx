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
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  type SceneTokens,
  type ScenePlayback,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { centripetalForce, releasedOrbit } from "@/lib/physics/bend-grip";

/** Animation seconds per lap, and laps per run. */
const PERIOD = 4;
const LAPS = 3;
/** How long the bodies are followed once the force is gone, seconds. */
const FLIGHT = 1.3;
const START = Math.PI / 5;
/** The force arrow ends at this fraction of the way out from the centre. */
const ARROW_END = 0.18;
/** Length of the velocity arrow, in radii. */
const VELOCITY = 0.55;

type Kind = "string" | "gravity" | "friction";

/** The symbol of each force, and its size in the case named in the guide. */
const CASES: readonly { key: Kind; title: string; symbol: string; value: string }[] = [
  // 0.5 kg at 4 m/s on a string of 1 m
  { key: "string", title: "ballString", symbol: "T", value: `${centripetalForce(0.5, 4, 1).toFixed(0)} N` },
  // 5.97 × 10²⁴ kg at 29.8 km/s, 149.6 million km from the Sun
  {
    key: "gravity",
    title: "earthSun",
    symbol: "F_g",
    value: `${(centripetalForce(5.97e24, 29.8e3, 149.6e9) / 1e22).toFixed(1)} × 10²² N`,
  },
  // 1200 kg at 50 km/h on a bend of 50 m
  { key: "friction", title: "carRoad", symbol: "f_s", value: `${centripetalForce(1200, 50 / 3.6, 50).toFixed(0)} N` },
];

interface Cell {
  x0: number;
  y0: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

/** Distance from point (px, py) to the segment (x0, y0)–(x1, y1). */
function segmentDistance(px: number, py: number, x0: number, y0: number, x1: number, y1: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len2 = dx * dx + dy * dy || 1;
  const s = Math.min(1, Math.max(0, ((px - x0) * dx + (py - y0) * dy) / len2));
  return Math.hypot(px - (x0 + s * dx), py - (y0 + s * dy));
}

function ReleaseRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("release", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.04b: string tension, gravity and friction each play the part of the
 * centripetal force. Take the force away and every body leaves along the
 * tangent. The three circles are drawn alike; the readouts give real sizes.
 */
export function CentripetalForceScene() {
  const t = useTranslations("scenes.centripetalForce");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.38,
    maxHeight: 280,
    minHeight: 156,
    initialWidth: 640,
    fullView: "fill",
  });
  const [releaseAt, setReleaseAt] = useState<number | null>(null);
  const playbackRef = useRef<ScenePlayback | null>(null);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // Layout: side by side, or one above the other in a tall full view.
  const columns = width >= height;
  const titleH = u(26);
  const cells: Cell[] = CASES.map((_, i) => {
    const w = columns ? width / 3 : width;
    const h = columns ? height : height / 3;
    const x0 = columns ? i * w : 0;
    const y0 = columns ? 0 : i * h;
    return { x0, y0, w, h, cx: x0 + w / 2, cy: y0 + titleH + (h - titleH) / 2 };
  });
  const R = Math.max(1, Math.min(cells[0].w, cells[0].h - titleH) * 0.33);

  const stateAt = (time: number) => releasedOrbit(time, PERIOD, START, releaseAt);
  const place = (cell: Cell, p: { x: number; y: number }) => ({
    x: cell.cx + R * p.x,
    y: cell.cy - R * p.y,
  });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const s = stateAt(playbackRef.current?.getTime() ?? 0);
    const i = cells.findIndex((c) => x >= c.x0 && x < c.x0 + c.w && y >= c.y0 && y < c.y0 + c.h);
    const cell = cells[i];
    if (!cell) return null;
    const b = place(cell, s);
    const tip = place(cell, { x: s.x + VELOCITY * s.way.x, y: s.y + VELOCITY * s.way.y });
    const inner = place(cell, { x: s.x * ARROW_END, y: s.y * ARROW_END });
    const onBody = Math.hypot(x - b.x, y - b.y) <= u(9);
    if (!onBody && segmentDistance(x, y, b.x, b.y, tip.x, tip.y) <= u(7)) return "velocity";
    if (!onBody && !s.free && segmentDistance(x, y, b.x, b.y, inner.x, inner.y) <= u(7)) return "force";
    return CASES[i].key;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: releaseAt === null ? LAPS * PERIOD : releaseAt + FLIGHT,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const s = stateAt(time);
      cells.forEach((cell, i) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cell.x0, cell.y0, cell.w, cell.h);
        ctx.clip();
        drawCase(ctx, tokens, cell, i);
        ctx.restore();
      });

      ctx.strokeStyle = tokens.textFaint;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const cell of cells.slice(1)) {
        ctx.moveTo(cell.x0 + (columns ? 0 : u(8)), cell.y0 + (columns ? u(8) : 0));
        ctx.lineTo(
          columns ? cell.x0 : cell.x0 + cell.w - u(8),
          columns ? cell.y0 + cell.h - u(8) : cell.y0,
        );
      }
      ctx.stroke();

      function drawCase(
        c: CanvasRenderingContext2D,
        tk: SceneTokens,
        cell: Cell,
        index: number,
      ) {
        const { key, title, symbol } = CASES[index];
        const bounds = { width, height };
        const on = activeKey === key;
        const centre = { x: cell.cx, y: cell.cy };
        const body = place(cell, s);
        const size = Math.max(u(4), R * 0.1);

        // The path: a road for the car, a thin circle for the others
        c.lineWidth = 1;
        if (key === "friction") {
          c.strokeStyle = hexToRgba(tk.axes, 0.18);
          c.lineWidth = size * 3;
          c.beginPath();
          c.arc(centre.x, centre.y, R, 0, Math.PI * 2);
          c.stroke();
          c.lineWidth = 1;
        }
        c.strokeStyle = hexToRgba(tk.axes, 0.7);
        c.setLineDash([u(2), u(3)]);
        c.beginPath();
        c.arc(centre.x, centre.y, R, 0, Math.PI * 2);
        c.stroke();
        c.setLineDash([]);

        // What is at the centre
        c.fillStyle = key === "gravity" ? tk.amber : tk.textLabel;
        c.beginPath();
        c.arc(centre.x, centre.y, key === "gravity" ? size * 1.5 : u(2.5), 0, Math.PI * 2);
        c.fill();
        if (key === "string" && !s.free) {
          c.strokeStyle = tk.textDim;
          c.beginPath();
          c.moveTo(centre.x, centre.y);
          c.lineTo(body.x, body.y);
          c.stroke();
        }

        if (s.free) {
          // The straight line it takes, from the point where the force ended
          const from = place(cell, { x: Math.cos(s.angle), y: Math.sin(s.angle) });
          c.strokeStyle = tk.mint;
          c.setLineDash([u(4), u(4)]);
          c.beginPath();
          c.moveTo(from.x, from.y);
          c.lineTo(from.x + s.way.x * R * 4, from.y - s.way.y * R * 4);
          c.stroke();
          c.setLineDash([]);
          c.beginPath();
          c.arc(from.x, from.y, u(3), 0, Math.PI * 2);
          c.stroke();
        }

        // Velocity along the tangent
        const tip = place(cell, { x: s.x + VELOCITY * s.way.x, y: s.y + VELOCITY * s.way.y });
        const vOn = activeKey === "velocity";
        drawArrow(c, body.x, body.y, tip.x, tip.y, tk.mint, u(vOn ? 3 : 1.8), u(6));

        // The force, towards the centre
        const fOn = activeKey === "force";
        if (!s.free) {
          const end = place(cell, { x: s.x * ARROW_END, y: s.y * ARROW_END });
          drawArrow(c, body.x, body.y, end.x, end.y, tk.magenta, u(fOn || on ? 3.5 : 2.2), u(7));
        }

        // The body
        c.fillStyle = tk.cyan;
        if (key === "friction") {
          c.save();
          c.translate(body.x, body.y);
          c.rotate(Math.atan2(-s.way.y, s.way.x));
          c.fillRect(-size * 1.7, -size * 0.8, size * 3.4, size * 1.6);
          c.restore();
        } else {
          c.beginPath();
          c.arc(body.x, body.y, size, 0, Math.PI * 2);
          c.fill();
        }
        if (on) drawFocusRing(c, body.x, body.y, size + u(7), tk.cyan, scale);

        // The symbols turn with their arrows: v past the tip, the force on
        // the side of its arrow that the body has already left.
        const label = { bounds, align: "center", font: tk.fontHudSmall } as const;
        const v = { x: tip.x + s.way.x * u(9), y: tip.y - s.way.y * u(9) };
        // Gone with its arrow: a label is otherwise kept inside the canvas.
        if (v.x > cell.x0 && v.x < cell.x0 + cell.w && v.y > cell.y0 && v.y < cell.y0 + cell.h) {
          drawLabel(c, "v", v.x, v.y, { ...label, color: tk.mint });
        }
        if (!s.free) {
          const mid = place(cell, { x: s.x * 0.58, y: s.y * 0.58 });
          drawLabel(c, symbol, mid.x - s.way.x * u(13), mid.y + s.way.y * u(13), {
            ...label,
            color: tk.magenta,
          });
        }
        drawLabel(c, t(title), cell.cx, cell.y0 + u(13), {
          bounds,
          align: "center",
          color: on ? tk.textBright : tk.textDim,
          direction: "inherit",
          font: tk.fontHudSmall,
        });
      }
    },
  });
  // The hit test runs between renders and needs the live clock.
  playbackRef.current = playback;

  const released = releaseAt !== null;
  const toggleForce = () => {
    if (released) {
      setReleaseAt(null);
      playback.replay();
    } else if (playback.status === "ended") {
      // The run ends after whole laps, where it began.
      setReleaseAt(0);
      playback.replay();
    } else {
      setReleaseAt(playback.getTime());
      playback.play();
    }
  };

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={CASES.map(({ key, title, symbol, value }) => ({
              label: t(title),
              value: `${symbol} = ${value}`,
              color: "var(--color-magenta)",
              guideKey: key,
            }))}
          />
          <p className="mt-1 px-2 text-xs text-[var(--color-fg-2)]">{t("sameForce")}</p>
        </ScenePanel>
        <SceneControlGroup>
          <ReleaseRow>
            <Button active={released} aria-pressed={released} onClick={toggleForce}>
              {t(released ? "restore" : "release")}
            </Button>
          </ReleaseRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
