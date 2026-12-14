"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { springPeriod, springState } from "@/lib/physics/restoring-force";

const MASS = 2; // kg
/** Full swings in one run. */
const SWINGS = 2;
const PLAYBACK_RATE = 0.5;
/** Farthest the block can be pulled, m. */
const X_MAX = 0.3;
const K_MAX = 50; // N/m
/** Largest force and speed the sliders allow. */
const F_MAX = K_MAX * X_MAX;
const V_MAX = X_MAX * Math.sqrt(K_MAX / MASS);
/** Length of the velocity arrow at V_MAX, as a fraction of the pull range. */
const V_SHARE = 0.5;
const MAX_HEIGHT = 236;
const COILS = 9;

/** A signed number that never reads "-0.00". */
const signed = (n: number, digits: number) => (Number(n.toFixed(digits)) || 0).toFixed(digits);

/**
 * A block on a spring, with an arrow for the force and one for the velocity.
 * The force points to the middle at every moment, whichever way the block is
 * moving. Its arrow is scaled so that it never reaches past the middle.
 */
export function RestoringForceScene() {
  const t = useTranslations("scenes.restoringForce");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.38,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 640,
    fullView: "fill",
  });
  const [release, setRelease] = useState(X_MAX);
  const [k, setK] = useState(20);
  const setup = { release, k, mass: MASS };
  const period = springPeriod(setup);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ----
  const blockHalf = Math.min(o(20), width * 0.055);
  const wallX = u(14);
  const padRight = blockHalf + u(16);
  const leftRoom = wallX + o(30) + blockHalf;
  /** Pixels from the middle to the farthest pull. */
  const reachPx = (width - leftRoom - padRight) / 2;
  const middleX = leftRoom + reachPx;
  const toX = (x: number) => middleX + (x / X_MAX) * reachPx;
  // Numbers and the name of the middle go below the floor; the two arrow rows
  // share the space above the block. What is left over is split in two.
  const aboveFloor = height - u(48);
  const rowGap = Math.min(o(60), (aboveFloor - 2 * blockHalf - u(18)) / 1.6);
  const slack = aboveFloor - 2 * blockHalf - u(18) - 1.6 * rowGap;
  const floorY = aboveFloor - slack / 2;
  const blockTop = floorY - 2 * blockHalf;
  const springY = floorY - blockHalf;
  const velocityY = blockTop - rowGap * 0.6;
  const forceY = velocityY - rowGap;
  const top = forceY - u(16);
  const arrowEnds = (s: { x: number; v: number; force: number }) => ({
    force: toX(s.x) + (s.force / F_MAX) * reachPx,
    velocity: toX(s.x) + (s.v / V_MAX) * V_SHARE * reachPx,
  });

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const s = springState(getTimeRef.current(), setup);
    const x = toX(s.x);
    const ends = arrowEnds(s);
    const onArrow = (end: number, y: number) =>
      Math.abs(py - y) <= reach &&
      px >= Math.min(x, end) - u(22) &&
      px <= Math.max(x, end) + u(22);
    if (onArrow(ends.force, forceY)) return "force";
    if (onArrow(ends.velocity, velocityY)) return "velocity";
    if (Math.abs(px - x) <= blockHalf && py >= blockTop && py <= floorY) return "x";
    if (px >= wallX && px < x - blockHalf && Math.abs(py - springY) <= o(12)) return "stiffness";
    if (Math.abs(px - middleX) <= reach && py >= top) return "equilibrium";
    if (Math.abs(px - toX(release)) <= reach && py >= blockTop - reach && py <= floorY) {
      return "pull";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SWINGS * period,
    rate: PLAYBACK_RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = springState(now, setup);
      const x = toX(s.x);

      // The middle
      const middleFocused = activeKey === "equilibrium";
      ctx.strokeStyle = middleFocused ? tokens.mint : tokens.axes;
      ctx.lineWidth = middleFocused ? u(2) : 1;
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.moveTo(middleX, top);
      ctx.lineTo(middleX, floorY);
      ctx.stroke();

      // Where the block is let go
      const pullFocused = activeKey === "pull";
      ctx.strokeStyle = pullFocused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = pullFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.strokeRect(toX(release) - blockHalf, blockTop, 2 * blockHalf, 2 * blockHalf);
      ctx.setLineDash([]);

      // Floor with its scale, and the wall
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wallX, floorY);
      ctx.lineTo(width - u(6), floorY);
      for (let i = -3; i <= 3; i++) {
        ctx.moveTo(toX(i / 10), floorY);
        ctx.lineTo(toX(i / 10), floorY + u(5));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(wallX, blockTop - o(6));
      ctx.lineTo(wallX, floorY);
      ctx.stroke();
      const every = reachPx / 3 >= u(38) ? 1 : 3;
      for (let i = -3; i <= 3; i += every) {
        const value = i === 0 ? "0" : (i / 10).toFixed(1);
        drawLabel(ctx, i === 3 ? `${value} m` : value, toX(i / 10), floorY + u(15), {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, t("equilibrium"), middleX, floorY + u(33), {
        bounds,
        color: middleFocused ? tokens.mint : tokens.textDim,
        align: "center",
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // Spring: straight ends, coils between
      const springFocused = activeKey === "stiffness";
      const from = wallX;
      const to = x - blockHalf;
      const lead = Math.min(o(8), (to - from) * 0.15);
      ctx.strokeStyle = springFocused ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(springFocused ? 2.5 : 1.5);
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(from, springY);
      ctx.lineTo(from + lead, springY);
      const steps = COILS * 2;
      for (let i = 0; i < steps; i++) {
        const f = (i + 0.5) / steps;
        ctx.lineTo(
          from + lead + (to - from - 2 * lead) * f,
          springY + (i % 2 === 0 ? -1 : 1) * Math.min(o(9), blockHalf * 0.6),
        );
      }
      ctx.lineTo(to - lead, springY);
      ctx.lineTo(to, springY);
      ctx.stroke();

      // Block
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.rect(x - blockHalf, blockTop, 2 * blockHalf, 2 * blockHalf);
      ctx.fill();
      ctx.stroke();

      // Thin line from the block up to the tails of its arrows
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, blockTop);
      ctx.lineTo(x, forceY);
      ctx.stroke();

      // Displacement, while it is pointed at
      if (activeKey === "x") {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(3);
        ctx.beginPath();
        ctx.moveTo(middleX, floorY);
        ctx.lineTo(x, floorY);
        ctx.stroke();
        drawFocusRing(ctx, x, springY, blockHalf * 1.42 + u(4), tokens.textBright, scale);
        drawLabel(ctx, `x = ${signed(s.x, 2)} m`, (middleX + x) / 2, floorY + u(15), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }

      // ---- Arrows ----
      const ends = arrowEnds(s);
      const arrow = (
        key: "force" | "velocity",
        name: string,
        value: string,
        y: number,
        color: string,
      ) => {
        const end = ends[key];
        const length = Math.abs(end - x);
        const other = activeKey === (key === "force" ? "velocity" : "force");
        const focused = activeKey === key;
        ctx.globalAlpha = other ? 0.35 : 1;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, u(2.5), 0, Math.PI * 2);
        ctx.fill();
        const visible = length >= u(2);
        if (visible) {
          const line = (key === "force" ? 3.5 : 2) + (focused ? 1 : 0);
          drawArrow(ctx, x, y, end, y, color, u(line), Math.min(u(line * 2 + 4), length * 0.6));
        }
        ctx.globalAlpha = 1;
        // The name sits behind the tail, so no arrow can run through it.
        const side = visible && end > x ? -1 : 1;
        drawLabel(ctx, Number(value) === 0 ? `${name} = 0` : name, x + side * u(9), y, {
          bounds,
          color: focused ? tokens.textBright : color,
          align: side > 0 ? "left" : "right",
          font: tokens.fontHudLarge,
          plate: tokens.bg,
          scale,
        });
      };
      arrow("force", "F", signed(s.force, 1), forceY, tokens.cyan);
      arrow("velocity", "v", signed(s.v, 2), velocityY, tokens.amber);
    },
  });
  getTimeRef.current = playback.getTime;

  // Keep the block at the same point of its swing while the spring changes.
  const changeStiffness = (next: number) => {
    const nextPeriod = springPeriod({ k: next, mass: MASS });
    playback.seek((playback.getTime() / period) * nextPeriod);
    setK(next);
  };

  const now = springState(playback.getTime(), setup);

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("slowMotion")}
            noteKey="slowMotion"
          />
          <SceneReadout
            items={[
              { label: t("displacement"), value: `x = ${signed(now.x, 2)} m`, guideKey: "x" },
              {
                label: t("force"),
                value: `F = ${signed(now.force, 1)} N`,
                color: "var(--color-cyan)",
                guideKey: "force",
              },
              {
                label: t("velocity"),
                value: `v = ${signed(now.v, 2)} m/s`,
                color: "var(--color-amber)",
                guideKey: "velocity",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pull")}
            guideKey="pull"
            value={release}
            min={-X_MAX}
            max={X_MAX}
            step={0.01}
            onChange={setRelease}
            display={`${signed(release, 2)} m`}
          />
          <SceneSlider
            label={t("stiffness")}
            guideKey="stiffness"
            value={k}
            min={5}
            max={K_MAX}
            step={1}
            onChange={changeStiffness}
            display={`${k} N/m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
