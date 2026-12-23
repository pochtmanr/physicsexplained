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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { amplitudeToDecibels, flatFrom, shakenPosition, shakenResponse } from "@/lib/physics/shaken-mass";

/** Natural frequency of the mass on its spring in the drawing, Hz. */
const NATURAL_HZ = 0.4;
/** Seconds of recording on the strip of paper. */
const PAPER_SECONDS = 5;
/** Frequency axis: powers of ten of the ratio to the natural frequency. */
const LOG_MIN = -1;
const LOG_MAX = 1;
const RATIO_TICKS = [0.1, 0.3, 1, 3, 10];
/** Response axis, dB. */
const DB_MIN = -40;
const DB_MAX = 20;
const DB_TICKS = [-40, -20, 0, 20];
const Q_MIN = 0.5;
const Q_MAX = 4;
/** Height of the picture the object sizes below are written for. */
const PICTURE_HEIGHT = 168;
const CURVE_POINTS = 240;

/**
 * A seismometer on shaking ground: a mass on a damped spring inside a frame,
 * with a pen that writes on paper fixed to the frame. Beside it, on
 * logarithmic scales, how far the pen and the mass move for each unit of
 * ground motion.
 */
export function SeismometerResponseScene() {
  const t = useTranslations("scenes.seismometerResponse");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.3,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  /** Power of ten of the ground's frequency over the natural one. */
  const [log, setLog] = useState(0.5);
  const [q, setQ] = useState(0.7);
  /** Phase of the ground's motion, so that a new frequency never makes a jump. */
  const thetaRef = useRef(0);

  const ratio = 10 ** log;
  const here = shakenResponse(ratio, q);
  const flat = flatFrom(q);

  // ---- Layout: instrument beside the graph, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(500);
  const picW = wide ? width * 0.42 : width;
  const picH = wide ? Math.min(height, picW * 0.85) : height * 0.42;
  const picTop = wide ? (height - picH) / 2 : 0;
  /** Drawn objects grow with the picture. */
  const o = (n: number) => (n * picH) / PICTURE_HEIGHT;
  /** Pixels per ground amplitude: the pen's largest swing, 4.03, still fits. */
  const unit = o(8.5);
  const beamY = picTop + o(22);
  const slabY = picTop + picH - o(24);
  const restY = (beamY + slabY) / 2;
  const slabH = o(17);
  const frameL = o(12);
  const frameR = picW - o(12);
  const massX = frameL + o(38);
  const massW = o(46);
  const massH = o(22);
  const paperL = massX + massW / 2 + o(16);
  const paperR = frameR - o(8);
  const paperHalf = unit * 4.4;

  const left = (wide ? picW : 0) + u(42);
  const right = width - u(14);
  const top = (wide ? 0 : picH) + u(26);
  const bottom = height - u(40);
  const toX = (l: number) => left + ((l - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (right - left);
  const toLog = (x: number) => LOG_MIN + ((x - left) / (right - left)) * (LOG_MAX - LOG_MIN);
  const toY = (db: number) => bottom - ((db - DB_MIN) / (DB_MAX - DB_MIN)) * (bottom - top);
  const penDb = (r: number) => amplitudeToDecibels(shakenResponse(r, q).pen);
  const massDb = (r: number) => amplitudeToDecibels(shakenResponse(r, q).mass);
  const inPlot = (x: number, y: number) => x >= left && x <= right && y >= top && y <= bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const r = 10 ** toLog(x);
      if (Math.abs(y - toY(penDb(r))) <= u(9)) return "pen";
      if (Math.abs(y - toY(massDb(r))) <= u(9)) return "mass";
      if (Math.abs(x - toX(log)) <= u(6)) return "drive";
      return r >= flat && Math.abs(y - toY(0)) <= toY(0) - toY(3) + u(2) ? "flat" : null;
    }
    if (x < frameL - o(8) || x > frameR + o(8) || y < picTop || y > picTop + picH) return null;
    if (y >= slabY - o(10)) return "drive";
    if (x >= paperL - o(12) && x <= paperR && Math.abs(y - restY) <= paperHalf + unit) return "pen";
    if (Math.abs(x - massX) <= massW / 2 && Math.abs(y - restY) <= massH / 2 + unit * here.mass) return "mass";
    return "q";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        thetaRef.current = (thetaRef.current + 2 * Math.PI * NATURAL_HZ * ratio * dt) % (2 * Math.PI);
      },
      reset: () => {
        thetaRef.current = 0;
      },
      isDone: () => false,
    },
    draw: () => {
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

      // ---- Instrument ----
      const theta = thetaRef.current;
      const now = shakenPosition(theta, ratio, q);
      const shift = -now.ground * unit; // up is positive
      const beam = beamY + shift;
      const slab = slabY + shift;
      const paperY = restY + shift;
      const massY = restY - now.mass * unit;

      // Where the mass would be if nothing shook
      ctx.strokeStyle = hexToRgba(tokens.mint, on("mass") ? 1 : 0.6);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(4)]);
      line(o(2), restY, picW - o(2), restY);
      ctx.setLineDash([]);

      // Ground and frame, which move as one
      ctx.fillStyle = hexToRgba(tokens.textMute, on("drive") ? 0.5 : 0.28);
      ctx.fillRect(frameL - o(8), slab, frameR - frameL + o(16), slabH);
      ctx.strokeStyle = on("drive") ? tokens.textBright : tokens.textMute;
      ctx.lineWidth = u(on("drive") ? 3.5 : 2.5);
      ctx.beginPath();
      ctx.moveTo(frameL, slab);
      ctx.lineTo(frameL, beam);
      ctx.lineTo(frameR, beam);
      ctx.lineTo(frameR, slab);
      ctx.stroke();

      // Paper, with the last seconds of the recording
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.08);
      ctx.strokeStyle = tokens.panelBorder;
      ctx.lineWidth = 1;
      ctx.fillRect(paperL, paperY - paperHalf, paperR - paperL, 2 * paperHalf);
      ctx.strokeRect(paperL, paperY - paperHalf, paperR - paperL, 2 * paperHalf);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("pen") ? 2.75 : 1.75);
      ctx.beginPath();
      const steps = Math.ceil(paperR - paperL);
      const omega = 2 * Math.PI * NATURAL_HZ * ratio;
      for (let i = 0; i <= steps; i++) {
        const ago = (i / steps) * PAPER_SECONDS;
        const z = here.pen * Math.sin(theta - omega * ago - here.penLag);
        const x = paperL + (i / steps) * (paperR - paperL);
        if (i === 0) ctx.moveTo(x, paperY - z * unit);
        else ctx.lineTo(x, paperY - z * unit);
      }
      ctx.stroke();

      // Spring above the mass, damper below it
      const springOn = on("q");
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      const springX = massX;
      const springEnd = massY - massH / 2;
      const coils = 6;
      ctx.beginPath();
      ctx.moveTo(springX, beam);
      for (let i = 0; i < coils * 2; i++) {
        const y = beam + ((i + 0.5) / (coils * 2)) * (springEnd - beam);
        ctx.lineTo(springX + (i % 2 === 0 ? -1 : 1) * o(8), y);
      }
      ctx.lineTo(springX, springEnd);
      ctx.stroke();
      ctx.strokeStyle = springOn ? tokens.magenta : tokens.textDim;
      ctx.lineWidth = u(springOn ? 2.5 : 1.5);
      const cup = o(24);
      line(massX - o(9), slab, massX - o(9), slab - cup);
      line(massX + o(9), slab, massX + o(9), slab - cup);
      const plunger = Math.min(slab - o(3), massY + massH / 2 + o(26));
      line(massX, massY + massH / 2, massX, plunger);
      line(massX - o(6), plunger, massX + o(6), plunger);

      // Mass and pen
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      line(massX + massW / 2, massY, paperL, massY);
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(massX - massW / 2, massY - massH / 2, massW, massH);
      ctx.fillStyle = hexToRgba(tokens.amber, on("mass") ? 0.4 : 0.22);
      ctx.fillRect(massX - massW / 2, massY - massH / 2, massW, massH);
      ctx.lineWidth = u(on("mass") ? 3 : 2);
      ctx.strokeRect(massX - massW / 2, massY - massH / 2, massW, massH);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(paperL, massY, u(on("pen") ? 5 : 3.5), 0, Math.PI * 2);
      ctx.fill();
      const name = { bounds, font: tokens.fontLabel, align: "center", direction: "inherit" } as const;
      drawLabel(ctx, t("mass"), massX, massY, { ...name, color: tokens.textBright });
      drawLabel(ctx, t("ground"), (frameL + frameR) / 2, slab + slabH / 2, { ...name, color: tokens.textBright });

      // ---- Graph ----
      ctx.fillStyle = hexToRgba(tokens.mint, on("flat") ? 0.32 : 0.14);
      if (flat < 10) ctx.fillRect(toX(Math.log10(flat)), toY(3), right - toX(Math.log10(flat)), toY(-3) - toY(3));
      ctx.lineWidth = 1;
      for (const db of DB_TICKS) {
        ctx.strokeStyle = db === DB_MIN ? tokens.axes : hexToRgba(tokens.axes, 0.35);
        line(left, toY(db), right, toY(db));
        drawLabel(ctx, db < 0 ? `−${-db}` : String(db), left - u(6), toY(db), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(left, top, left, bottom);
      for (const r of RATIO_TICKS) {
        const x = toX(Math.log10(r));
        line(x, bottom, x, bottom + u(4));
        drawLabel(ctx, String(r), x, bottom + u(12), { ...small, align: "center" });
      }
      ctx.strokeStyle = hexToRgba(tokens.mint, 0.8);
      ctx.setLineDash([u(2), u(3)]);
      line(toX(0), top, toX(0), bottom);
      ctx.setLineDash([]);

      const curve = (db: (r: number) => number, color: string, active: boolean, faded: boolean) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(left, top, right - left, bottom - top);
        ctx.clip();
        ctx.strokeStyle = faded ? hexToRgba(color, 0.35) : color;
        ctx.lineWidth = u(active ? 3.5 : 2.5);
        ctx.beginPath();
        for (let i = 0; i <= CURVE_POINTS; i++) {
          const l = LOG_MIN + (i / CURVE_POINTS) * (LOG_MAX - LOG_MIN);
          if (i === 0) ctx.moveTo(toX(l), toY(db(10 ** l)));
          else ctx.lineTo(toX(l), toY(db(10 ** l)));
        }
        ctx.stroke();
        ctx.restore();
      };
      curve(massDb, tokens.amber, on("mass"), on("pen"));
      curve(penDb, tokens.cyan, on("pen") || on("q"), on("mass"));

      ctx.strokeStyle = on("drive") ? tokens.textBright : hexToRgba(tokens.textBright, 0.55);
      ctx.lineWidth = u(on("drive") ? 2 : 1);
      ctx.setLineDash([u(4), u(3)]);
      line(toX(log), top, toX(log), bottom);
      ctx.setLineDash([]);
      for (const [db, color] of [
        [massDb(ratio), tokens.amber],
        [penDb(ratio), tokens.cyan],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(toX(log), toY(Math.max(DB_MIN, db)), u(5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Names on the flat ends, where each curve runs along 0 dB
      const plated = { bounds, font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale } as const;
      drawLabel(ctx, t("pen"), toX(0.68), toY(9), {
        ...plated,
        color: tokens.cyan,
        align: "center",
        direction: "inherit",
      });
      drawLabel(ctx, t("mass"), toX(-0.72), toY(9), {
        ...plated,
        color: tokens.amber,
        align: "center",
        direction: "inherit",
      });
      drawLabel(ctx, t("responseAxis"), wide ? left : u(8), top - u(14), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      drawLabel(ctx, t("frequencyAxis"), (left + right) / 2, bottom + u(29), {
        ...small,
        align: "center",
        direction: "inherit",
      });

      // Measurement at the pointer, on the curve that is pointed at
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const l = toLog(pointer.x);
        const onMass = on("mass");
        const db = (onMass ? massDb : penDb)(10 ** l);
        const color = onMass ? tokens.amber : tokens.cyan;
        const y = toY(Math.min(DB_MAX, Math.max(DB_MIN, db)));
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, signed(db), left - u(2), y, { ...plate, color, align: "right" });
        drawLabel(ctx, (10 ** l).toFixed(2), pointer.x, bottom + u(12), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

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
            items={[
              {
                label: t("pen"),
                value: `× ${here.pen.toFixed(2)} (${signed(penDb(ratio))} dB)`,
                color: "var(--color-cyan)",
                guideKey: "pen",
              },
              {
                label: t("mass"),
                value: `× ${here.mass.toFixed(2)} (${signed(massDb(ratio))} dB)`,
                color: "var(--color-amber)",
                guideKey: "mass",
              },
              { label: t("lag"), value: `${((here.penLag * 180) / Math.PI).toFixed(0)}°`, guideKey: "lag" },
              {
                label: t("flat"),
                value: `${flat.toFixed(2)} f₀`,
                color: "var(--color-mint)",
                guideKey: "flat",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("drive")}
            guideKey="drive"
            value={log}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.02}
            onChange={setLog}
            display={`${ratio.toFixed(2)} f₀`}
          />
          <SceneSlider
            label={t("q")}
            guideKey="q"
            value={q}
            min={Q_MIN}
            max={Q_MAX}
            step={0.1}
            onChange={setQ}
            display={`Q = ${q.toFixed(1)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}

/** Decibels with one decimal and a true minus sign. */
function signed(db: number): string {
  const text = Math.abs(db).toFixed(1);
  return db < 0 && text !== "0.0" ? `−${text}` : text;
}
