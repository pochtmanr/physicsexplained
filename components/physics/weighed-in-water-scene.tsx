"use client";

import { useEffect, useRef, useState } from "react";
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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { hangingBlock, type HangingState } from "@/lib/physics/buoyancy";

/** The block is a cube with this edge, m. */
const EDGE = 0.1;
/** Depth of the bottom face at the start and end of the run, m. */
const START = -0.05;
const END = 0.3;
/** Rate at which the block is lowered, m/s. */
const SPEED = 0.05;
const DURATION = (END - START) / SPEED;
const FLUIDS = [
  ["fresh", 1000],
  ["deadSea", 1240],
] as const;
/** Tops of the force axes, N. */
const PUSH_TOP = 40;
const SCALE_TOP = 30;
/** Largest push drawn as an arrow: the bottom face at the end, in the Dead Sea, N. */
const LONGEST_PUSH = 36.5;
/** Canvas width (at scale 1) below which the tank sits above the graphs. */
const STACK_BELOW = 520;

/** The curves, and the plot each belongs to. */
const CURVES = [
  ["bottomPush", "push", "blue"],
  ["topPush", "push", "red"],
  ["reading", "scale", "amber"],
  ["upthrust", "scale", "cyan"],
] as const;

const newtons = (v: number) => `${Math.max(0, v).toFixed(1)} N`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A block hung from a spring scale is lowered into water. The pushes on its
 * bottom and top faces keep growing with depth, but the gap between them
 * stays the same once it is covered, and so does the reading.
 */
export function WeighedInWaterScene() {
  const t = useTranslations("scenes.weighedInWater");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.55 : 0.64,
    maxHeight: tall ? 600 : 430,
    minHeight: tall ? 560 : 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [body, setBody] = useState(2700);
  const [fluid, setFluid] = useState<number>(1000);
  const stateAt = (depth: number) => hangingBlock(depth, { body, fluid, edge: EDGE });
  const depthAt = (time: number) => START + SPEED * time;

  // ---- Layout ----
  const panelW = stacked ? width : width * 0.36;
  const panelH = stacked ? height * 0.42 : height;
  const pxPerMetre = (panelH - u(52)) / 0.59;
  const surface = u(40) + 0.17 * pxPerMetre;
  const tank = { left: u(40), right: panelW - u(10), bottom: surface + 0.42 * pxPerMetre };
  const midX = (tank.left + tank.right) / 2;
  const edge = EDGE * pxPerMetre;
  const pxPerNewton = (0.11 * pxPerMetre) / LONGEST_PUSH;

  const titleRow = u(30);
  const left = (stacked ? 0 : panelW) + u(44);
  const right = width - u(18);
  const graphsTop = stacked ? panelH : 0;
  const room = height - graphsTop - 2 * titleRow - u(44);
  const push = { top: graphsTop + titleRow, bottom: graphsTop + titleRow + room / 2 };
  const scale = { top: push.bottom + titleRow, bottom: height - u(44) };
  const plots = { push: { ...push, max: PUSH_TOP }, scale: { ...scale, max: SCALE_TOP } };
  const toX = (depth: number) => left + ((depth - START) / (END - START)) * (right - left);
  const toDepth = (x: number) => START + ((x - left) / (right - left)) * (END - START);
  const toY = (plot: keyof typeof plots, n: number) => {
    const { top, bottom, max } = plots[plot];
    return bottom - (n / max) * (bottom - top);
  };
  /** The curve closest to a point of a plot. */
  const nearest = (plot: keyof typeof plots, depth: number, y: number) => {
    const s = stateAt(depth);
    const gap = (key: keyof HangingState) => Math.abs(y - toY(plot, s[key]));
    return CURVES.filter((c) => c[1] === plot).reduce((a, b) => (gap(b[0]) < gap(a[0]) ? b : a));
  };
  const plotAt = (x: number, y: number) =>
    x < left || x > right
      ? undefined
      : (["push", "scale"] as const).find((p) => y >= plots[p].top - u(4) && y <= plots[p].bottom);

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const plot = plotAt(x, y);
    if (plot) {
      return Math.abs(x - toX(EDGE)) <= u(5) ? "covered" : nearest(plot, toDepth(x), y)[0];
    }
    if (x > panelW || y > panelH) return null;
    if (y <= u(34)) return "reading";
    const foot = surface + depthAt(getTimeRef.current()) * pxPerMetre;
    if (Math.abs(x - midX) <= edge / 2 + u(6)) {
      if (y > foot && y < foot + 0.11 * pxPerMetre) return "bottomPush";
      if (y >= foot - edge && y <= foot) return "body";
      if (y < foot - edge && y > surface) return "topPush";
    }
    return y > surface && x >= tank.left ? "fluid" : null;
  });
  const on = (key: string) => activeKey === key;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const depth = depthAt(now);
      const s = stateAt(depth);
      const foot = surface + depth * pxPerMetre;
      const head = foot - edge;

      // ---- Scale, string, block and water ----
      ctx.fillStyle = hexToRgba(tokens.blue, (fluid > 1000 ? 0.28 : 0.16) + (on("fluid") ? 0.1 : 0));
      ctx.fillRect(tank.left, surface, tank.right - tank.left, tank.bottom - surface);
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(1.5);
      line(tank.left, surface, tank.right, surface);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(tank.left, surface - 0.04 * pxPerMetre);
      ctx.lineTo(tank.left, tank.bottom);
      ctx.lineTo(tank.right, tank.bottom);
      ctx.lineTo(tank.right, surface - 0.04 * pxPerMetre);
      ctx.stroke();
      for (const cm of [0, 10, 20, 30]) {
        const y = surface + (cm / 100) * pxPerMetre;
        ctx.lineWidth = 1;
        line(tank.left, y, tank.left + u(5), y);
        drawLabel(ctx, cm === 30 ? "30 cm" : String(cm), tank.left - u(4), y, {
          ...small,
          align: "right",
          margin: 0,
        });
      }

      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      line(midX, u(30), midX, head);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("reading") ? 3 : 1.5);
      ctx.beginPath();
      ctx.rect(midX - u(36), u(6), u(72), u(24));
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, newtons(s.reading), midX, u(18), {
        bounds,
        color: tokens.amber,
        font: tokens.fontHudLarge,
        align: "center",
      });

      // Lighter materials are drawn lighter.
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(midX - edge / 2, head, edge, edge);
      ctx.fillStyle = hexToRgba(tokens.textDim, 0.2 + 0.4 * ((body - 1300) / 1700));
      ctx.fillRect(midX - edge / 2, head, edge, edge);
      ctx.strokeStyle = on("body") ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(on("body") ? 2.5 : 1.25);
      ctx.strokeRect(midX - edge / 2, head, edge, edge);

      const faceArrows = (key: "bottomPush" | "topPush", face: number, way: 1 | -1, color: string) => {
        const length = s[key] * pxPerNewton;
        if (length < u(2)) return;
        for (const dx of [-0.3, 0.3]) {
          const x = midX + dx * edge;
          drawArrow(ctx, x, face + way * length, x, face, color, u(on(key) ? 3.5 : 2), Math.min(u(7), length));
        }
      };
      faceArrows("bottomPush", foot, 1, tokens.blue);
      faceArrows("topPush", head, -1, tokens.red);

      // ---- Graphs ----
      ctx.lineWidth = 1;
      for (const name of ["push", "scale"] as const) {
        const { top, bottom, max } = plots[name];
        const step = name === "push" ? 20 : 10;
        for (let n = 0; n <= max; n += step) {
          ctx.strokeStyle = n === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
          line(left, toY(name, n), right, toY(name, n));
          drawLabel(ctx, String(n), left - u(6), toY(name, n), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(left, top, left, bottom);
      }
      for (const cm of [0, 10, 20, 30]) {
        const x = toX(cm / 100);
        ctx.strokeStyle = tokens.axes;
        line(x, scale.bottom, x, scale.bottom + u(4));
        drawLabel(ctx, String(cm), x, scale.bottom + u(14), { ...small, align: "center" });
      }
      // From here on the block is covered
      ctx.strokeStyle = on("covered") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("covered") ? 2 : 1);
      ctx.setLineDash([u(2), u(4)]);
      for (const p of [push, scale]) line(toX(EDGE), p.top, toX(EDGE), p.bottom);
      ctx.setLineDash([]);

      // The whole run faintly, the part already played in full colour
      const focused = CURVES.some(([key]) => on(key));
      for (const played of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(left, 0, toX(depth) - left, height);
        else ctx.rect(toX(depth), 0, width - toX(depth), height);
        ctx.clip();
        for (const [key, plot, color] of CURVES) {
          ctx.strokeStyle = hexToRgba(tokens[color], (played ? 1 : 0.35) * (focused && !on(key) ? 0.4 : 1));
          ctx.lineWidth = u(on(key) ? 3 : 2);
          ctx.beginPath();
          // Straight between these depths
          [START, 0, EDGE, END].forEach((d, i) => {
            const y = toY(plot, stateAt(d)[key]);
            if (i === 0) ctx.moveTo(toX(d), y);
            else ctx.lineTo(toX(d), y);
          });
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(on("scrub") ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      for (const p of [push, scale]) line(toX(depth), p.top, toX(depth), p.bottom);
      ctx.setLineDash([]);

      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      drawLabel(ctx, t("pushAxis"), left - u(36), push.top - titleRow / 2, prose);
      drawLabel(ctx, t("scaleAxis"), left - u(36), scale.top - titleRow / 2, prose);
      drawLabel(ctx, t("depthAxis"), (left + right) / 2, scale.bottom + u(33), { ...prose, align: "center" });

      // Measurement at the pointer
      const plot = pointer ? plotAt(pointer.x, pointer.y) : undefined;
      if (pointer && plot) {
        const d = toDepth(pointer.x);
        const [key, , color] = nearest(plot, d, pointer.y);
        const value = stateAt(d)[key];
        const y = toY(plot, value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plots[plot].bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens[color];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, value.toFixed(1), left - u(2), y, { ...plate, color: tokens[color], align: "right" });
        drawLabel(ctx, (d * 100).toFixed(0).replace("-", "−"), pointer.x, scale.bottom + u(14), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const shown = stateAt(depthAt(playback.time));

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
            items={CURVES.map(([key, , color]) => ({
              label: t(key),
              value: newtons(shown[key]),
              color: `var(--color-${color})`,
              guideKey: key,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="fluid">
            {FLUIDS.map(([key, value]) => (
              <Button key={key} active={fluid === value} onClick={() => setFluid(value)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("body")}
            guideKey="body"
            value={body}
            min={1300}
            max={3000}
            step={50}
            onChange={setBody}
            display={`${body.toLocaleString("en-US")} kg/m³`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
