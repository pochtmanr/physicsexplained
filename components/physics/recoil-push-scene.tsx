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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  LinkedRow,
  dot,
  drawCurve,
  drawFrame,
  drawProbe,
  fixed,
  line,
  makePlot,
} from "@/components/physics/term-plot-kit";
import {
  PUSH_SOLUTIONS,
  pushAcceleration,
  pushForce,
  type PushSolution,
} from "@/lib/physics/electromagnetism/radiation-recoil";

/** Time shown, in units of τ₀. The push starts at 0 and begins to fall at 8. */
const START = -5;
const END = 18;
const FALL = 8;
/** One second of the film is this many τ₀. */
const PER_SECOND = 2.5;
const T_TICKS = [-5, 0, 5, 10, 15];

/** A number for the readout; a runaway soon needs a power of ten. */
function shown(value: number): string {
  if (Math.abs(value) < 1000) return fixed(value, 2);
  const power = Math.floor(Math.log10(Math.abs(value)));
  const digits = String(power).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]);
  return `${fixed(value / 10 ** power, 1)} × 10${digits}`;
}

/**
 * One push on a free charge and three accelerations that the theory offers:
 * the runaway, the finite one that starts before the push, and the
 * Landau–Lifshitz one.
 */
export function RecoilPushScene() {
  const t = useTranslations("scenes.recoilPush");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.1,
    maxHeight: 420,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [solution, setSolution] = useState<PushSolution>("noRunaway");
  const [rise, setRise] = useState(2);
  const push = { rise, fall: FALL };

  const u = (n: number) => n * tokens.scale;
  const stripH = height * 0.28;
  const cx = width / 2;
  const cy = stripH / 2;
  const unit = Math.min(width * 0.2, u(110));
  const longest = width / 2 - u(16);
  const plot = makePlot(
    { left: u(34), right: width - u(14), top: stripH + u(20), bottom: height - u(38) },
    [START, END],
    [-1.6, 2.4],
  );
  const toTau = (seconds: number) => START + seconds * PER_SECOND;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const at = plot.xAt(x);
      const toPush = Math.abs(y - plot.y(pushForce(at, push)));
      const toAnswer = Math.abs(y - plot.y(pushAcceleration(at, push, solution)));
      return toPush < toAnswer ? "force" : "acceleration";
    }
    if (y > stripH) return null;
    return y < cy ? "force" : "acceleration";
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: (END - START) / PER_SECOND,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const on = (key: string) => activeKey === key;
      const colors: Record<PushSolution, string> = {
        fromRest: tokens.red,
        noRunaway: tokens.cyan,
        reduced: tokens.mint,
      };
      const color = colors[solution];
      const tau = toTau(seconds);
      const force = pushForce(tau, push);
      const answer = pushAcceleration(tau, push, solution);

      // ---- The charge with the push above and its acceleration below ----
      const name = { bounds, font: tokens.fontHudLarge, align: "center" } as const;
      const arrow = (value: number, y: number, c: string, w: number) => {
        const length = Math.min(longest, Math.abs(value) * unit) * Math.sign(value);
        if (Math.abs(length) < 1) return;
        drawArrow(ctx, cx, y, cx + length, y, c, w, Math.min(u(9), Math.abs(length) * 0.6));
      };
      const above = cy - u(26);
      const below = cy + u(26);
      arrow(force, above, tokens.amber, u(on("force") ? 4 : 2.5));
      drawLabel(ctx, "F", cx - u(18), above, { ...name, color: tokens.amber });
      arrow(answer, below, color, u(on("acceleration") ? 4 : 2.5));
      drawLabel(ctx, "ma", cx + (answer < 0 ? u(20) : -u(20)), below, { ...name, color });
      dot(ctx, cx, cy, u(11), tokens.textDim);
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(2);
      line(ctx, cx - u(5), cy, cx + u(5), cy);

      // ---- Graph ----
      ctx.fillStyle = hexToRgba(tokens.amber, 0.08);
      ctx.fillRect(plot.left, plot.top, plot.x(0) - plot.left, plot.bottom - plot.top);
      drawFrame(pen, plot, {
        xTicks: T_TICKS,
        yTicks: [-1, 0, 1, 2],
        yTitle: "F / F₀,  ma / F₀",
        xTitle: "t / τ₀",
      });
      drawLabel(ctx, t("before"), (plot.left + plot.x(0)) / 2, plot.top + u(10), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
        direction: "inherit",
      });
      const bend = [u(5), u(4)];
      for (const s of PUSH_SOLUTIONS) {
        if (s === solution) continue;
        drawCurve(pen, plot, (at) => pushAcceleration(at, push, s), {
          color: hexToRgba(colors[s], 0.3),
          width: u(1.25),
          samples: 460,
        });
      }
      drawCurve(pen, plot, (at) => pushForce(at, push), {
        color: tokens.amber,
        width: u(on("force") || on("rise") ? 3 : 1.75),
        dash: bend,
        samples: 460,
      });
      drawCurve(pen, plot, (at) => pushAcceleration(at, push, solution), {
        color: on("force") ? hexToRgba(color, 0.4) : color,
        width: u(on("acceleration") ? 3.25 : 2.25),
        samples: 460,
      });

      ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, plot.x(tau), plot.top, plot.x(tau), plot.bottom);
      ctx.setLineDash([]);
      dot(ctx, plot.x(tau), plot.y(force), u(4), tokens.amber);
      const y = plot.y(answer);
      if (y >= plot.top && y <= plot.bottom) dot(ctx, plot.x(tau), y, u(4), color);

      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const at = plot.xAt(pointer.x);
        const force = activeKey === "force";
        const value = force ? pushForce(at, push) : pushAcceleration(at, push, solution);
        drawProbe(pen, plot, at, value, force ? tokens.amber : color, fixed(at, 1), fixed(value, 2));
      }
    },
  });

  const tau = toTau(playback.time);
  const force = pushForce(tau, push);
  const answer = pushAcceleration(tau, push, solution);
  const cssColor = { fromRest: "var(--color-red)", noRunaway: "var(--color-cyan)", reduced: "var(--color-mint)" }[
    solution
  ];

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: "t / τ₀", value: fixed(tau, 1), guideKey: "scrub" },
              { label: "F / F₀", value: fixed(force, 2), color: "var(--color-amber)", guideKey: "force" },
              { label: "ma / F₀", value: shown(answer), color: cssColor, guideKey: "acceleration" },
              { label: t("recoil"), value: shown(answer - force), guideKey: "recoil" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="solution">
            {PUSH_SOLUTIONS.map((s) => (
              <Button key={s} active={solution === s} aria-pressed={solution === s} onClick={() => setSolution(s)}>
                {t(s)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("rise")}
            guideKey="rise"
            value={rise}
            min={1}
            max={6}
            step={0.5}
            onChange={setRise}
            display={`${rise.toFixed(1)} τ₀`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
