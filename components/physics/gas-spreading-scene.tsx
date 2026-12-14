"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawMeasure,
  drawNow,
  drawPlotAxes,
  drawXTicks,
  plotValue,
  plotX,
  plotY,
  strokeLine,
  type PlotFrame,
  type Plot,
} from "@/components/physics/entropy-plot";
import {
  GAS_MAX,
  bounced,
  gasInLeftHalf,
  gasRun,
  lnArrangements,
} from "@/lib/physics/gas-spreading";

/** Length of the run, s, and samples along it. */
const T_MAX = 60;
const STEPS = 2400;
const RATE = 2;
const PRESETS = [4, 20, 100] as const;
/** Canvas width (at scale 1) below which the box sits above the graphs. */
const STACK_BELOW = 520;

const EVERYONE = gasInLeftHalf(GAS_MAX);

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** "252", "184,756" or "1.01 × 10²⁹", from a natural logarithm. */
function bigNumber(ln: number): string {
  const log10 = ln / Math.LN10;
  if (log10 < 6) return Math.round(Math.exp(ln)).toLocaleString("en-US");
  let power = Math.floor(log10);
  let lead = (10 ** (log10 - power)).toFixed(2);
  if (lead === "10.00") {
    lead = "1.00";
    power += 1;
  }
  const exponent = [...String(power)].map((d) => SUPERSCRIPTS[Number(d)]).join("");
  return `${lead} × 10${exponent}`;
}

function PresetRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("count", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Gas particles let out of the left half of a box. The graphs follow how many
 * are on the left and the entropy of that split, k ln W. A handful gather
 * again now and then; a hundred spread out and stay spread out.
 */
export function GasSpreadingScene() {
  const t = useTranslations("scenes.gasSpreading");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.55,
    maxHeight: tall ? 520 : 380,
    minHeight: tall ? 470 : 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [count, setCount] = useState<number>(GAS_MAX);
  const gas = useMemo(() => EVERYONE.slice(0, count), [count]);
  const run = useMemo(() => gasRun(gas, T_MAX, STEPS), [gas]);
  const indexAt = (time: number) =>
    Math.min(STEPS, Math.max(0, Math.round((time / T_MAX) * STEPS)));
  const highest = lnArrangements(count, count / 2);

  // ---- Layout ----
  const panelW = stacked ? width : width * 0.42;
  const panelH = stacked ? height * 0.34 : height;
  const box = {
    w: panelW - u(20),
    h: Math.min(panelH - u(20), (panelW - u(20)) * 0.75),
  };
  const boxX = u(10);
  const boxY = (panelH - box.h) / 2;
  const ball = Math.max(u(2.5), (box.h / 170) * (7.2 - 2 * Math.log10(count)));
  const ballX = (x: number) => boxX + ball + x * (box.w - 2 * ball);
  const ballY = (y: number) => boxY + ball + y * (box.h - 2 * ball);

  const titleRow = u(24);
  const tickRow = u(24);
  const graphsTop = stacked ? panelH : 0;
  const plotH = (height - graphsTop - 2 * titleRow - tickRow) / 2;
  const leftPlot: Plot = {
    top: graphsTop + titleRow,
    bottom: graphsTop + titleRow + plotH,
    lo: -0.08 * count,
    hi: 1.12 * count,
  };
  const entropyPlot: Plot = {
    top: leftPlot.bottom + titleRow,
    bottom: height - tickRow,
    lo: -0.08 * highest,
    hi: 1.2 * highest,
  };
  const frame: PlotFrame = {
    left: (stacked ? 0 : panelW) + u(40),
    right: width - u(18),
    xMin: 0,
    xMax: T_MAX,
    bounds: { width, height },
    tokens,
  };

  const inside = (x: number, y: number, plot: Plot) =>
    x >= frame.left && x <= frame.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(x, y, leftPlot) || inside(x, y, entropyPlot)) {
      const back = run.returns.some(
        (r) => x >= plotX(frame, r.from) - u(3) && x <= plotX(frame, r.to) + u(3),
      );
      if (back) return "returns";
      if (y <= leftPlot.bottom) return "left";
      return Math.abs(y - plotY(entropyPlot, highest)) <= u(4) ? "highest" : "entropy";
    }
    return x >= boxX && x <= boxX + box.w && y >= boxY && y <= boxY + box.h ? "left" : null;
  });
  const on = (key: string) => activeKey === key;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;

      // ---- The box ----
      if (on("left")) {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.1);
        ctx.fillRect(boxX, boxY, box.w / 2, box.h);
      }
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(boxX, boxY, box.w, box.h);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      strokeLine(ctx, boxX + box.w / 2, boxY, boxX + box.w / 2, boxY + box.h);
      ctx.setLineDash([]);
      for (const p of gas) {
        const x = bounced(p.x, p.vx, now);
        ctx.fillStyle = x < 0.5 ? tokens.cyan : tokens.textDim;
        ctx.beginPath();
        ctx.arc(ballX(x), ballY(bounced(p.y, p.vy, now)), ball, 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- Graphs ----
      for (const r of run.returns) {
        const alpha = (r.from <= now ? 0.45 : 0.15) + (on("returns") ? 0.25 : 0);
        ctx.fillStyle = hexToRgba(tokens.amber, alpha);
        const x = plotX(frame, r.from);
        const w = Math.max(u(2), plotX(frame, r.to) - x);
        for (const plot of [leftPlot, entropyPlot]) {
          ctx.fillRect(x, plot.top, w, plot.bottom - plot.top);
        }
      }
      drawPlotAxes(
        ctx,
        frame,
        leftPlot,
        t("leftAxis"),
        [0, count / 2, count].map((value) => ({ value, label: String(value) })),
      );
      const { ticks, step } = niceTicks(0, highest * 1.05, 3);
      drawPlotAxes(
        ctx,
        frame,
        entropyPlot,
        t("entropyAxis"),
        ticks.map((value) => ({ value, label: formatTick(value, step) })),
      );
      drawXTicks(ctx, frame, entropyPlot.bottom, [0, 15, 30, 45, T_MAX], "s");

      ctx.strokeStyle = hexToRgba(tokens.mint, on("highest") ? 1 : 0.7);
      ctx.lineWidth = u(on("highest") ? 2.5 : 1.25);
      ctx.setLineDash([u(6), u(4)]);
      const top = plotY(entropyPlot, highest);
      strokeLine(ctx, frame.left, top, frame.right, top);
      ctx.setLineDash([]);

      // The whole run faintly, the part already played in full colour
      const curve = (y: (left: number) => number) => {
        ctx.beginPath();
        run.left.forEach((k, i) => {
          const x = plotX(frame, (i / STEPS) * T_MAX);
          if (i === 0) ctx.moveTo(x, y(k));
          else ctx.lineTo(x, y(k));
        });
        ctx.stroke();
      };
      for (const played of [false, true]) {
        const split = plotX(frame, now);
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(frame.left, 0, split - frame.left, height);
        else ctx.rect(split, 0, frame.right - split, height);
        ctx.clip();
        ctx.lineJoin = "round";
        ctx.strokeStyle = hexToRgba(tokens.cyan, played ? 1 : 0.25);
        ctx.lineWidth = u(on("left") ? 2.5 : 1.5);
        curve((k) => plotY(leftPlot, k));
        ctx.strokeStyle = hexToRgba(tokens.mint, played ? 1 : 0.25);
        ctx.lineWidth = u(on("entropy") ? 3 : 2);
        curve((k) => plotY(entropyPlot, lnArrangements(count, k)));
        ctx.restore();
      }
      drawNow(ctx, frame, [leftPlot, entropyPlot], now, on("scrub"));

      if (pointer) {
        const upper = inside(pointer.x, pointer.y, leftPlot);
        if (upper || inside(pointer.x, pointer.y, entropyPlot)) {
          const i = indexAt(plotValue(frame, pointer.x));
          const k = run.left[i]!;
          const value = upper ? k : lnArrangements(count, k);
          drawMeasure(ctx, frame, upper ? leftPlot : entropyPlot, entropyPlot.bottom, {
            x: (i / STEPS) * T_MAX,
            value,
            text: upper ? String(k) : value.toFixed(1),
            color: upper ? tokens.cyan : tokens.mint,
          });
        }
      }
    },
  });

  const left = run.left[indexAt(playback.time)]!;
  const entropy = lnArrangements(count, left);
  const soFar = run.returns.filter((r) => r.from <= playback.time).length;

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
                label: t("left"),
                value: `${left} / ${count}`,
                color: "var(--color-cyan)",
                guideKey: "left",
              },
              { label: t("arrangements"), value: bigNumber(entropy), guideKey: "arrangements" },
              {
                label: t("entropy"),
                value: `${entropy.toFixed(1)} k`,
                color: "var(--color-mint)",
                guideKey: "entropy",
              },
              {
                label: t("highest"),
                value: `${highest.toFixed(1)} k`,
                color: "var(--color-mint)",
                guideKey: "highest",
              },
              {
                label: t("returns"),
                value: `${soFar}×`,
                color: "var(--color-amber)",
                guideKey: "returns",
              },
              { label: t("odds"), value: `1 : ${bigNumber(count * Math.LN2)}`, guideKey: "odds" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <PresetRow>
            {PRESETS.map((n) => (
              <Button
                key={n}
                active={count === n}
                aria-pressed={count === n}
                onClick={() => setCount(n)}
              >
                {t("particles", { count: n })}
              </Button>
            ))}
          </PresetRow>
          <SceneSlider
            label={t("count")}
            guideKey="count"
            value={count}
            min={4}
            max={GAS_MAX}
            step={2}
            onChange={setCount}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
