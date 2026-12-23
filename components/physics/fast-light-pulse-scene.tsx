"use client";

import { useMemo, useRef, useState } from "react";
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
  centreGroupIndex,
  inputField,
  outputField,
  outputPeak,
  type FastLight,
} from "@/lib/physics/anomalous-dispersion";

/** Half-width of the line, per nanosecond: the atoms ring for 10 ns. */
const GAMMA = 0.1;
/** Time for light to cross a 30 cm cell of vacuum, ns. */
const TRANSIT = 300 / 299.792458;
/** Detector time shown, ns, and how much of it passes in one second. */
const TAU = { lo: -100, hi: 100, ticks: [-100, -50, 0, 50, 100] };
const NS_PER_SECOND = 25;
/** Top of the intensity axis; the flash after a cut goes above it. */
const TOP = 1.25;
const SAMPLES = 320;

const minus = (s: string) => s.replace("-", "−");

/** Two equal pulses, one through vacuum and one through an absorbing gas. */
export function FastLightPulseScene() {
  const t = useTranslations("scenes.fastLightPulse");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8,
    maxHeight: 450,
    minHeight: 350,
    initialWidth: 640,
    fullView: "fill",
  });
  const [depth, setDepth] = useState(2);
  const [sigma, setSigma] = useState(40);
  const [cutOn, setCutOn] = useState(false);
  const [cutAt, setCutAt] = useState(-5);
  const { props: cutLink } = useFigureLinkTarget("cut", "scene");

  const { trace, peak } = useMemo(() => {
    const pulse: FastLight = { b: depth / 2, gamma: GAMMA, sigma, cut: cutOn ? cutAt : null };
    const top = outputPeak(pulse);
    const at = (tau: number) => ({
      tau,
      vacuum: inputField(tau, pulse) ** 2,
      gas: outputField(tau, pulse) ** 2 / top.intensity,
    });
    const points = Array.from({ length: SAMPLES + 1 }, (_, i) =>
      at(TAU.lo + (i / SAMPLES) * (TAU.hi - TAU.lo)),
    );
    // The last light before the cut and the first moment after it.
    if (pulse.cut !== null) {
      points.push(at(pulse.cut), at(pulse.cut + 1e-6));
      points.sort((p, q) => p.tau - q.tau);
    }
    return { trace: points, peak: top };
  }, [depth, sigma, cutOn, cutAt]);

  const early = -peak.tau;
  const peakShown = !cutOn || cutAt >= peak.tau;
  const speed = 1 / centreGroupIndex(depth / 2, GAMMA, TRANSIT);

  // ---- Layout: two lanes, then the graph ----
  const u = (n: number) => n * tokens.scale;
  const left = u(40);
  const right = width - u(14);
  const laneH = u(30);
  const lanes = { vacuum: u(22), gas: u(22) + laneH + u(8) };
  const cell = { from: left + (right - left) * 0.22, to: left + (right - left) * 0.78 };
  const lampX = right - u(12);
  const graphTop = lanes.gas + laneH / 2 + u(38);
  const bottom = height - u(42);
  const toX = (tau: number) => left + ((tau - TAU.lo) / (TAU.hi - TAU.lo)) * (right - left);
  const toY = (v: number) => bottom - (v / TOP) * (bottom - graphTop);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py < lanes.vacuum + laneH / 2 + u(4)) return "vacuum";
    if (py < lanes.gas + laneH / 2 + u(4)) return "gas";
    if (px < left || px > right || py < graphTop || py > bottom) return null;
    if (cutOn && Math.abs(px - toX(cutAt)) < u(8)) return "cut";
    const tau = TAU.lo + ((px - left) / (right - left)) * (TAU.hi - TAU.lo);
    const p = trace.reduce((a, b) => (Math.abs(b.tau - tau) < Math.abs(a.tau - tau) ? b : a));
    const dv = Math.abs(toY(p.vacuum) - py);
    const dg = Math.abs(toY(p.gas) - py);
    if (Math.min(dv, dg) > u(16)) return null;
    return dv < dg ? "vacuum" : "gas";
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: (TAU.hi - TAU.lo) / NS_PER_SECOND,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const color = { vacuum: tokens.cyan, gas: tokens.amber };
      const now = TAU.lo + seconds * NS_PER_SECOND;
      const stroke = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const current = trace.reduce((a, b) => (b.tau <= now + 1e-9 ? b : a));

      // ---- The two paths and what each detector sees now ----
      for (const key of ["vacuum", "gas"] as const) {
        const y = lanes[key];
        const strong = activeKey === key;
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.lineWidth = u(1);
        stroke(left, y, lampX - u(9), y);
        ctx.fillStyle = tokens.bg1;
        ctx.fillRect(cell.from, y - laneH / 2 + u(2), cell.to - cell.from, laneH - u(4));
        if (key === "gas") {
          ctx.fillStyle = hexToRgba(tokens.amber, 0.08 + 0.09 * depth);
          ctx.fillRect(cell.from, y - laneH / 2 + u(2), cell.to - cell.from, laneH - u(4));
        }
        ctx.strokeStyle = strong ? color[key] : tokens.axes;
        ctx.lineWidth = u(strong ? 2 : 1);
        ctx.strokeRect(cell.from, y - laneH / 2 + u(2), cell.to - cell.from, laneH - u(4));
        drawLabel(ctx, t(key), (cell.from + cell.to) / 2, y, {
          ...prose,
          align: "center",
          color: strong ? tokens.textBright : tokens.textDim,
        });
        const glow = Math.min(1, current[key]);
        ctx.fillStyle = hexToRgba(color[key], 0.08 + 0.92 * glow);
        ctx.strokeStyle = color[key];
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(lampX, y, u(8), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // ---- Graph ----
      ctx.lineWidth = 1;
      for (const tick of TAU.ticks) {
        ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
        stroke(toX(tick), graphTop, toX(tick), bottom);
        drawLabel(ctx, minus(String(tick)), toX(tick), bottom + u(13), { ...small, align: "center" });
      }
      for (const tick of [0, 0.5, 1]) {
        ctx.strokeStyle = tokens.grid;
        stroke(left, toY(tick), right, toY(tick));
        drawLabel(ctx, tick.toFixed(1), left - u(6), toY(tick), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      stroke(left, graphTop, left, bottom);
      stroke(left, bottom, right, bottom);
      drawLabel(ctx, t("intensityAxis"), left, graphTop - u(13), prose);
      drawLabel(ctx, t("timeAxis"), (left + right) / 2, bottom + u(31), { ...prose, align: "center" });

      const curve = (key: "vacuum" | "gas", until: number) => {
        ctx.beginPath();
        let started = false;
        for (const p of trace) {
          if (p.tau > until + 1e-9) break;
          if (started) ctx.lineTo(toX(p.tau), toY(p[key]));
          else ctx.moveTo(toX(p.tau), toY(p[key]));
          started = true;
        }
        ctx.stroke();
      };
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, graphTop, right - left, bottom - graphTop + u(2));
      ctx.clip();
      for (const key of ["vacuum", "gas"] as const) {
        ctx.lineJoin = "round";
        // The whole trace in outline, and over it the part recorded so far.
        ctx.strokeStyle = hexToRgba(color[key], 0.35);
        ctx.lineWidth = u(1.25);
        curve(key, TAU.hi);
        ctx.strokeStyle = color[key];
        ctx.lineWidth = u(activeKey === key ? 3 : 2);
        curve(key, now);
      }
      ctx.restore();

      // The two peaks, joined to show the lead.
      if (peakShown) {
        const strong = activeKey === "early";
        ctx.strokeStyle = strong ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(strong ? 2.5 : 1.5);
        const y = toY(1.1);
        stroke(toX(peak.tau), y, toX(0), y);
        stroke(toX(peak.tau), y - u(4), toX(peak.tau), y + u(4));
        stroke(toX(0), y - u(4), toX(0), y + u(4));
      }
      if (cutOn) {
        const strong = activeKey === "cut";
        ctx.strokeStyle = tokens.red;
        ctx.lineWidth = u(strong ? 2.5 : 1.5);
        ctx.setLineDash([u(5), u(4)]);
        stroke(toX(cutAt), graphTop, toX(cutAt), bottom);
        ctx.setLineDash([]);
        drawLabel(ctx, t("cutMark"), toX(cutAt) + u(6), graphTop + u(9), {
          ...prose,
          color: tokens.red,
          align: "left",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }

      // ---- The detector clock ----
      ctx.strokeStyle = activeKey === "scrub" ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(activeKey === "scrub" ? 2 : 1);
      stroke(toX(now), graphTop, toX(now), bottom);

      const p = hover.pointer;
      if (p && p.x >= left && p.x <= right && p.y >= graphTop && p.y <= bottom) {
        const tau = TAU.lo + ((p.x - left) / (right - left)) * (TAU.hi - TAU.lo);
        drawLabel(ctx, minus(tau.toFixed(0)), p.x, bottom + u(13), {
          ...small,
          color: tokens.textBright,
          align: "center",
          plate: tokens.bg1,
          scale: tokens.scale,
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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("clock", { ns: NS_PER_SECOND })}
            noteKey="scrub"
          />
          <SceneReadout
            items={[
              {
                label: t("early"),
                value: peakShown ? `${early.toFixed(1)} ns` : "—",
                guideKey: "early",
              },
              {
                label: t("speed"),
                value: Math.abs(speed) > 50 ? "±∞" : `${minus(speed.toFixed(2))} c`,
                color: "var(--color-amber)",
                guideKey: "speed",
              },
              {
                label: t("left"),
                value: `${(peak.intensity * 100).toFixed(0)}%`,
                guideKey: "left",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("depth")}
            guideKey="depth"
            value={depth}
            min={0}
            max={3}
            step={0.2}
            onChange={setDepth}
            display={depth.toFixed(1)}
          />
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={sigma}
            min={25}
            max={45}
            step={1}
            onChange={setSigma}
            display={`${(sigma * 2 * Math.sqrt(Math.LN2)).toFixed(0)} ns`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...cutLink}>
            <Button active={!cutOn} aria-pressed={!cutOn} onClick={() => setCutOn(false)}>
              {t("whole")}
            </Button>
            <Button active={cutOn} aria-pressed={cutOn} onClick={() => setCutOn(true)}>
              {t("cutOff")}
            </Button>
          </div>
          {cutOn ? (
            <SceneSlider
              label={t("cutTime")}
              guideKey="cut"
              value={cutAt}
              min={-40}
              max={40}
              step={1}
              onChange={setCutAt}
              display={`${minus(String(cutAt))} ns`}
            />
          ) : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}
