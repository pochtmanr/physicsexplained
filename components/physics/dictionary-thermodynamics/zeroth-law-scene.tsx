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
  hexToRgba,
  mixHex,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ZEROTH_LAW_DEFAULTS,
  zerothLawAt,
  zerothLawReadings,
  type ZerothLawSetup,
  type ZerothLawState,
} from "@/lib/physics/thermodynamics/dictionary-thermometry";

/** Scene seconds shown, and how many of them pass per real second. */
const DURATION = 400;
const RATE = 20;
const PROBE = ZEROTH_LAW_DEFAULTS.probeTime;
const T_AXIS_MAX = 100;
const INLINE_MAX_HEIGHT = 440;

type BodyKey = "tempA" | "tempB" | "tempC";
const BODIES: readonly BodyKey[] = ["tempA", "tempB", "tempC"];
const NAME: Record<BodyKey, string> = { tempA: "A", tempB: "B", tempC: "C" };
const pick: Record<BodyKey, (s: ZerothLawState) => number> = {
  tempA: (s) => s.tA,
  tempB: (s) => s.tB,
  tempC: (s) => s.tC,
};

const minus = (s: string) => s.replace("-", "−");
const signed = (v: number, digits: number) => {
  const r = Number(v.toFixed(digits)) || 0; // no sign on a value that rounds to zero
  return (r > 0 ? "+" : "") + minus(r.toFixed(digits));
};

/**
 * The zeroth law as a prediction. A thermometer C rests on body A for 100 s,
 * then on body B for 100 s, while an insulating wall keeps A and B apart.
 * Then the wall is taken out. Equal readings mean no heat flows; unequal ones
 * say which way it will go. Every stage is the exact two-body solution
 * (`zerothLawAt`). Time runs twenty times faster than real.
 */
export function ZerothLawScene() {
  const t = useTranslations("scenes.zerothLaw");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.74,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 360,
    initialWidth: 600,
    fullView: "fill",
  });
  const [startA, setStartA] = useState(60);
  const [startB, setStartB] = useState(60);
  const [capacityC, setCapacityC] = useState(1);

  const setup: ZerothLawSetup = { ...ZEROTH_LAW_DEFAULTS, startA, startB, capacityThermometer: capacityC };
  const readings = zerothLawReadings(setup);

  // Layout: the bodies in a band on top, a row of names and values, the graph below.
  const u = (n: number) => n * tokens.scale;
  const objectScale = Math.min(2.6, width / 290, Math.max(tokens.scale, height / INLINE_MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const mid = width / 2;
  const probeR = o(7 + 5 * Math.sqrt(capacityC / 100));
  const blockTop = u(8) + o(34);
  const blockH = o(38);
  const blockW = o(72);
  const wallHalf = o(4);
  const blockMidY = blockTop + blockH / 2;
  const rowY = blockTop + blockH + u(14);
  const gx = u(40);
  const gy = rowY + u(30);
  const gw = width - gx - u(16);
  const gh = height - gy - u(34);
  const xOfT = (s: number) => gx + (s / DURATION) * gw;
  const yOfC = (c: number) => gy + gh - (c / T_AXIS_MAX) * gh;
  const centreA = mid - wallHalf - blockW / 2;
  const centreB = mid + wallHalf + blockW / 2;
  /** Where the thermometer sits: on A, on B, then lifted clear above the gap. */
  const probeAt = (phase: 1 | 2 | 3) => ({
    x: phase === 1 ? centreA : phase === 2 ? centreB : mid,
    y: phase === 3 ? blockTop - probeR - o(8) : blockTop - probeR,
  });

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (x, y) => {
    const now = zerothLawAt(setup, timeRef.current);
    const probe = probeAt(now.phase);
    if (Math.hypot(x - probe.x, y - probe.y) < probeR + u(5)) return "tempC";
    if (y >= blockTop - u(3) && y <= blockTop + blockH + u(3)) {
      if (Math.abs(x - mid) < wallHalf + u(6)) return "flow";
      if (x >= mid - wallHalf - blockW && x < mid) return "tempA";
      if (x > mid && x <= mid + wallHalf + blockW) return "tempB";
      return null;
    }
    if (x < gx - u(4) || x > gx + gw + u(4) || y < gy - u(6) || y > gy + gh + u(6)) return null;
    if (Math.hypot(x - xOfT(PROBE), y - yOfC(readings.onA)) < u(10)) return "readingA";
    if (Math.hypot(x - xOfT(2 * PROBE), y - yOfC(readings.onB)) < u(10)) return "readingB";
    const s = zerothLawAt(setup, Math.max(0, ((x - gx) / gw) * DURATION));
    let best: BodyKey | null = null;
    let bestD = u(10);
    for (const b of BODIES) {
      const d = Math.abs(y - yOfC(pick[b](s)));
      if (d < bestD) {
        bestD = d;
        best = b;
      }
    }
    return best;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    rate: RATE,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = zerothLawAt(setup, time);
      const colors: Record<BodyKey, string> = { tempA: tokens.red, tempB: tokens.blue, tempC: tokens.amber };
      const dashes: Record<BodyKey, number[]> = { tempA: [], tempB: [u(7), u(4)], tempC: [u(2), u(3)] };
      const fill = (c: number) => mixHex(tokens.blue, tokens.red, Math.min(1, Math.max(0, c / T_AXIS_MAX)), 0.5);
      const bodyKey = BODIES.find((b) => b === key);

      // ── Bodies A and B ──
      const block = (x0: number, c: number, b: BodyKey) => {
        ctx.fillStyle = fill(c);
        ctx.fillRect(x0, blockTop, blockW, blockH);
        const focus = key === b || (b === "tempA" && key === "startA") || (b === "tempB" && key === "startB");
        ctx.lineWidth = u(focus ? 2.5 : 1.5);
        ctx.strokeStyle = focus ? tokens.textBright : colors[b];
        ctx.strokeRect(x0, blockTop, blockW, blockH);
        drawLabel(ctx, NAME[b], x0 + blockW / 2, blockMidY, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudLarge,
        });
      };
      block(mid - wallHalf - blockW, now.tA, "tempA");
      block(mid + wallHalf, now.tB, "tempB");

      // The wall between them, or the heat current once it is out.
      const flowFocus = key === "flow";
      if (now.phase < 3) {
        ctx.fillStyle = flowFocus ? tokens.cyan : tokens.textDim;
        ctx.fillRect(mid - wallHalf, blockTop - o(5), wallHalf * 2, blockH + o(10));
      } else {
        ctx.fillStyle = fill((now.tA + now.tB) / 2);
        ctx.fillRect(mid - wallHalf, blockTop, wallHalf * 2, blockH);
        if (Math.abs(now.flowAB) > 0.5) {
          const dir = now.flowAB > 0 ? 1 : -1;
          const half = o(15);
          const thick = u(1.5) + u(3.5) * Math.min(1, Math.abs(now.flowAB) / 400);
          drawArrow(ctx, mid - dir * half, blockTop + blockH + o(7), mid + dir * half, blockTop + blockH + o(7), flowFocus ? tokens.cyan : tokens.textBright, thick, u(7) + thick);
        }
      }
      if (flowFocus) drawFocusRing(ctx, mid, blockMidY, o(24), tokens.cyan, tokens.scale);

      // The thermometer C.
      const probe = probeAt(now.phase);
      const probeFocus = key === "tempC" || key === "capacityC" || key === "readingA" || key === "readingB";
      ctx.fillStyle = fill(now.tC);
      ctx.beginPath();
      ctx.arc(probe.x, probe.y, probeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(probeFocus ? 2.5 : 1.5);
      ctx.strokeStyle = probeFocus ? tokens.textBright : colors.tempC;
      ctx.stroke();
      drawLabel(ctx, "C", probe.x, probe.y, { bounds, color: tokens.textBright, align: "center", font: tokens.fontHudSmall });

      // A row of names and values; the line sample ties each to its curve.
      const third = (width - u(8)) / 3;
      BODIES.forEach((b, i) => {
        const x0 = u(6) + i * third;
        ctx.strokeStyle = colors[b];
        ctx.lineWidth = u(2);
        ctx.setLineDash(dashes[b]);
        ctx.beginPath();
        ctx.moveTo(x0, rowY);
        ctx.lineTo(x0 + u(14), rowY);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, `${NAME[b]} ${minus(pick[b](now).toFixed(1))} °C`, x0 + u(18), rowY, {
          bounds,
          color: colors[b],
          font: tokens.fontHudSmall,
        });
      });

      // ── Graph ──
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const c of [25, 50, 75, 100]) {
        ctx.moveTo(gx, yOfC(c));
        ctx.lineTo(gx + gw, yOfC(c));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();
      // The three stages.
      ctx.strokeStyle = tokens.axes;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      for (const s of [PROBE, 2 * PROBE]) {
        ctx.moveTo(xOfT(s), gy - u(10));
        ctx.lineTo(xOfT(s), gy + gh);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Curves: faint for the whole run, bright up to now.
      const curve = (b: BodyKey, upTo: number, alpha: number, lw: number) => {
        ctx.strokeStyle = hexToRgba(colors[b], alpha);
        ctx.lineWidth = lw;
        ctx.setLineDash(dashes[b]);
        ctx.beginPath();
        const steps = Math.max(2, Math.ceil((upTo / DURATION) * 200));
        for (let i = 0; i <= steps; i++) {
          const s = (upTo * i) / steps;
          const y = yOfC(pick[b](zerothLawAt(setup, s)));
          if (i === 0) ctx.moveTo(xOfT(s), y);
          else ctx.lineTo(xOfT(s), y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      for (const b of BODIES) {
        const dim = bodyKey && bodyKey !== b ? 0.35 : 1;
        curve(b, DURATION, 0.3 * dim, u(1.5));
        if (time > 0) curve(b, time, dim, u(bodyKey === b ? 3 : 2));
      }
      for (const b of BODIES) {
        ctx.fillStyle = colors[b];
        ctx.beginPath();
        ctx.arc(xOfT(time), yOfC(pick[b](now)), u(b === "tempC" ? 3 : 4), 0, Math.PI * 2);
        ctx.fill();
      }
      // The two readings, taken as the thermometer leaves each body.
      const readingDot = (s: number, c: number, k: "readingA" | "readingB") => {
        if (time < s && key !== k) return;
        ctx.fillStyle = tokens.bg;
        ctx.strokeStyle = key === k ? tokens.cyan : colors.tempC;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(xOfT(s), yOfC(c), u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (key === k) drawFocusRing(ctx, xOfT(s), yOfC(c), u(11), tokens.cyan, tokens.scale);
      };
      readingDot(PROBE, readings.onA, "readingA");
      readingDot(2 * PROBE, readings.onB, "readingB");

      // Labels after the curves.
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      for (const c of [0, 25, 50, 75, 100]) drawLabel(ctx, String(c), gx - u(6), yOfC(c), { ...small, align: "right" });
      for (let s = 0; s <= DURATION; s += 100) drawLabel(ctx, String(s), xOfT(s), gy + gh + u(12), { ...small, align: "center" });
      drawLabel(ctx, "°C", gx - u(6), gy - u(13), { ...small, align: "right" });
      drawLabel(ctx, "t (s)", gx + gw, gy + gh + u(27), { ...small, align: "right" });
      const stage = (from: number, to: number, text: string, on: boolean) =>
        drawLabel(ctx, text, (xOfT(from) + xOfT(to)) / 2, gy - u(10), {
          bounds,
          color: on ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
          direction: "inherit",
        });
      stage(0, PROBE, t("stageA"), now.phase === 1);
      stage(PROBE, 2 * PROBE, t("stageB"), now.phase === 2);
      stage(2 * PROBE, DURATION, t("stageOpen"), now.phase === 3);

      // Measurement guidelines while the pointer is on the plot.
      const p = hover.pointer;
      if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
        const sec = ((p.x - gx) / gw) * DURATION;
        const at = zerothLawAt(setup, sec);
        let b: BodyKey = "tempA";
        for (const k of BODIES) if (Math.abs(p.y - yOfC(pick[k](at))) < Math.abs(p.y - yOfC(pick[b](at)))) b = k;
        const val = pick[b](at);
        const px = xOfT(sec);
        const py = yOfC(val);
        ctx.strokeStyle = colors[b];
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(px, py);
        ctx.lineTo(px, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(px, py, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${NAME[b]} ${minus(val.toFixed(1))} °C`, gx + u(4), py - u(10), {
          bounds,
          color: colors[b],
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
        drawLabel(ctx, `${sec.toFixed(0)} s`, px, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    },
  });

  const time = Math.min(playback.time, DURATION);
  const shown = zerothLawAt(setup, time);
  const pending = "…";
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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speed", { rate: RATE })} noteKey="speed" />
          <SceneReadout
            items={[
              { label: <>T<sub>A</sub></>, value: `${minus(shown.tA.toFixed(1))} °C`, color: "var(--color-red)", guideKey: "tempA" },
              { label: <>T<sub>B</sub></>, value: `${minus(shown.tB.toFixed(1))} °C`, color: "var(--color-blue)", guideKey: "tempB" },
              { label: <>T<sub>C</sub></>, value: `${minus(shown.tC.toFixed(1))} °C`, color: "var(--color-amber)", guideKey: "tempC" },
              { label: t("readingA"), value: time >= PROBE ? `${minus(readings.onA.toFixed(1))} °C` : pending, guideKey: "readingA" },
              { label: t("readingB"), value: time >= 2 * PROBE ? `${minus(readings.onB.toFixed(1))} °C` : pending, guideKey: "readingB" },
              { label: t("flow"), value: shown.phase === 3 ? `${signed(shown.flowAB, 0)} W` : t("wallIn"), guideKey: "flow" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("startA")}
            guideKey="startA"
            value={startA}
            min={0}
            max={100}
            step={1}
            onChange={setStartA}
            display={`${startA} °C`}
          />
          <SceneSlider
            label={t("startB")}
            guideKey="startB"
            value={startB}
            min={0}
            max={100}
            step={1}
            onChange={setStartB}
            display={`${startB} °C`}
          />
          <SceneSlider
            label={t("capacityC")}
            guideKey="capacityC"
            value={capacityC}
            min={1}
            max={100}
            step={1}
            onChange={setCapacityC}
            display={`${capacityC} J/K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
