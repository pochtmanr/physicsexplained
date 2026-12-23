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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LOSCHMIDT, loschmidtRun } from "@/lib/physics/thermodynamics/hard-discs";

/** The lowest stop of the error slider means no error at all. */
const EXACT = -14;
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (exponent: number) =>
  `10⁻${[...String(-exponent)].map((digit) => SUPERSCRIPT[Number(digit)]).join("")}`;
const percent = (share: number) => `${(100 * share).toFixed(0)}%`;
const T_TICKS = [0, 1, 2, 3];

/**
 * Loschmidt's reversal with real collisions. 144 hard discs spread from one
 * cell of the box; at the chosen time every velocity is turned round, off by
 * the chosen error. Turned exactly they gather again, and then spread again.
 */
export function LoschmidtReversalScene() {
  const t = useTranslations("scenes.loschmidtReversal");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const stacked = tokens.scale * 520;
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 440,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [turnAt, setTurnAt] = useState(1);
  const [exponent, setExponent] = useState(EXACT);
  const exact = exponent === EXACT;

  const run = useMemo(() => loschmidtRun(turnAt, exact ? 0 : 10 ** exponent), [turnAt, exact, exponent]);
  /** The exact return, to compare with. */
  const ideal = useMemo(() => loschmidtRun(turnAt, 0), [turnAt]);

  // ---- Layout: the box beside the graph, or above it on a phone ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= stacked;
  const side = beside ? Math.min(height - u(16), width * 0.46) : Math.min(width - u(16), height * 0.52);
  const box = beside
    ? { x: u(8), y: (height - side) / 2, side }
    : { x: (width - side) / 2, y: u(6), side };
  const plot = {
    left: beside ? box.x + side + u(52) : u(46),
    right: width - u(14),
    top: beside ? u(34) : box.y + side + u(30),
    bottom: height - u(42),
  };
  const toX = (time: number) => plot.left + (time / LOSCHMIDT.duration) * (plot.right - plot.left);
  const toY = (share: number) => plot.bottom - share * (plot.bottom - plot.top);
  const inGraph = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const frameAt = (time: number) => Math.min(run.frames.length - 1, Math.max(0, time * LOSCHMIDT.rate));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inGraph(x, y)) {
      if (Math.abs(x - toX(turnAt)) < u(6)) return "turn";
      return Math.abs(x - toX(2 * turnAt)) < u(8) ? "home" : "entropy";
    }
    const bx = (x - box.x) / side;
    const by = (y - box.y) / side;
    if (bx < 0 || by < 0 || bx > 1 || by > 1) return null;
    return bx * LOSCHMIDT.cells < 1 && by * LOSCHMIDT.cells < 1 ? "home" : "entropy";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: LOSCHMIDT.duration,
    rate: 0.4,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };

      // ---- The box, its cells and the corner where the gas began ----
      const cell = side / LOSCHMIDT.cells;
      ctx.lineWidth = 1;
      ctx.strokeStyle = on("entropy") ? tokens.axes : tokens.grid;
      for (let i = 1; i < LOSCHMIDT.cells; i++) {
        line(box.x + i * cell, box.y, box.x + i * cell, box.y + side);
        line(box.x, box.y + i * cell, box.x + side, box.y + i * cell);
      }
      ctx.fillStyle = hexToRgba(tokens.mint, on("home") ? 0.28 : 0.12);
      ctx.fillRect(box.x, box.y, cell, cell);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(box.x, box.y, side, side);

      // ---- The discs, between two stored positions ----
      const f = frameAt(time);
      const a = run.frames[Math.floor(f)];
      const b = run.frames[Math.ceil(f)];
      const share = f - Math.floor(f);
      const r = Math.max(u(1.6), LOSCHMIDT.radius * side);
      ctx.fillStyle = tokens.cyan;
      for (let i = 0; i < a.length; i += 2) {
        ctx.beginPath();
        ctx.arc(
          box.x + (a[i] + (b[i] - a[i]) * share) * side,
          box.y + (a[i + 1] + (b[i + 1] - a[i + 1]) * share) * side,
          r,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      // ---- Graph: axes ----
      ctx.lineWidth = 1;
      for (const s of [0, 0.5, 1]) {
        ctx.strokeStyle = s === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(s), plot.right, toY(s));
        drawLabel(ctx, percent(s), plot.left - u(6), toY(s), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (const tick of T_TICKS) {
        line(toX(tick), plot.bottom, toX(tick), plot.bottom + u(4));
        drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(13), { ...small, align: "center" });
      }
      drawLabel(ctx, t("entropyAxis"), (plot.left + plot.right) / 2, plot.top - u(16), { ...prose, align: "center" });
      drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), { ...prose, align: "center" });

      // The moment of the turn.
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("turn") ? 2.5 : 1.5);
      line(toX(turnAt), plot.top, toX(turnAt), plot.bottom);

      // ---- Entropy: the exact return, the whole run, and the part played ----
      const curve = (entropy: number[], end: number) => {
        ctx.beginPath();
        entropy.forEach((s, i) => {
          if (i > end) return;
          if (i === 0) ctx.moveTo(toX(0), toY(s));
          else ctx.lineTo(toX(i / LOSCHMIDT.rate), toY(s));
        });
        ctx.stroke();
      };
      if (!exact) {
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(5), u(4)]);
        curve(ideal.entropy, Infinity);
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.35);
      ctx.lineWidth = u(1.5);
      curve(run.entropy, Infinity);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("entropy") ? 3 : 2.25);
      curve(run.entropy, f);

      const dot = (time: number, color: string, size: number) => {
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(toX(time), toY(run.entropy[Math.round(frameAt(time))]), u(size), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };
      dot(2 * turnAt, tokens.mint, on("home") ? 6 : 4.5);
      dot(time, tokens.cyan, 4);

      // ---- Measurement at the pointer ----
      if (pointer && inGraph(pointer.x, pointer.y)) {
        const when = ((pointer.x - plot.left) / (plot.right - plot.left)) * LOSCHMIDT.duration;
        const s = run.entropy[Math.round(frameAt(when))];
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, toY(s), pointer.x, toY(s));
        line(pointer.x, toY(s), pointer.x, plot.bottom);
        ctx.setLineDash([]);
        dot(when, tokens.textBright, 4);
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, percent(s), plot.left - u(2), toY(s), { ...plate, color: tokens.cyan, align: "right" });
        drawLabel(ctx, when.toFixed(2), pointer.x, plot.bottom + u(13), {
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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("entropy"),
                value: percent(run.entropy[Math.round(frameAt(playback.time))]),
                color: "var(--color-cyan)",
                guideKey: "entropy",
              },
              {
                label: t("home"),
                value: percent(run.entropy[Math.round(frameAt(2 * turnAt))]),
                color: "var(--color-mint)",
                guideKey: "home",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("turn")}
            guideKey="turn"
            value={turnAt}
            min={0.4}
            max={1.4}
            step={0.1}
            onChange={setTurnAt}
            display={turnAt.toFixed(1)}
          />
          <SceneSlider
            label={t("error")}
            guideKey="error"
            value={exponent}
            min={EXACT}
            max={-1}
            step={1}
            onChange={setExponent}
            display={exact ? t("none") : power(exponent)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
