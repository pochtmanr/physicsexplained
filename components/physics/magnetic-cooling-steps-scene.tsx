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
  BATH,
  CHROME_ALUM,
  RUN_SECONDS,
  STEP_ENDS,
  coldCapacity,
  coolingState,
  effectiveField,
  levelShares,
  type CoolingStep,
} from "@/lib/physics/thermodynamics/magnetic-cooling";

const STEPS: readonly CoolingStep[] = ["magnetise", "isolate", "lower", "hold", "warm"];
/** Logarithmic temperature axis, K. */
const T_LO = 0.025;
const T_HI = 2;
const T_TICKS = [0.03, 0.1, 0.3, 1];
const SPINS = 24;
/** Fixed pseudo-random numbers from 0 to 1, one of each per spin. */
const scatter = (i: number, k: number) => (((i + 1) * k) % 1 + 1) % 1;
/** Heat load used for the holding time, W. */
const LOAD = 1e-6;
const kelvin = (T: number) => (T < 0.9995 ? `${(T * 1000).toFixed(0)} mK` : `${T.toFixed(2)} K`);

/**
 * The steps of a magnetic refrigerator: a salt full of spins between a helium
 * bath and a detector. The spins line up while the bath takes their heat, the
 * switch opens, and the falling field takes the temperature down with it.
 */
export function MagneticCoolingStepsScene() {
  const t = useTranslations("scenes.magneticCoolingSteps");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 480,
    minHeight: 480,
    fullView: "fill",
  });
  const [peak, setPeak] = useState(2);
  const [hold, setHold] = useState(0.05);
  const [forget, setForget] = useState(false);

  // ---- Layout: side by side, or the rig above the graphs when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(560);
  const rig = wide ? { w: width * 0.44, h: height } : { w: width, h: height * 0.47 };
  const cx = rig.w / 2;
  const bathBox = { w: Math.min(rig.w * 0.75, u(200)), top: u(8), bottom: u(30) };
  const link = { top: bathBox.bottom, bottom: u(62) };
  const load = { w: u(120), top: rig.h - u(30), bottom: rig.h - u(8) };
  const pillH = load.top - u(18) - link.bottom;
  const pill = { w: Math.min(rig.w * 0.42, Math.max(pillH * 0.9, u(100))), top: link.bottom, bottom: link.bottom + pillH };
  const coil = { gap: u(8), w: u(13) };
  // Spins in a grid whose cells are as square as 24 allows.
  const cols = [3, 4, 6, 8].reduce((best, n) => {
    const skew = (c: number) => Math.abs(Math.log((pill.w / c) / (pillH / (SPINS / c))));
    return skew(n) < skew(best) ? n : best;
  });
  const rows = SPINS / cols;
  const cell = { w: pill.w / cols, h: pillH / rows };

  const graphs = wide
    ? { left: rig.w + u(40), right: width - u(12), top: u(28), bottom: height - u(24) }
    : { left: u(40), right: width - u(12), top: rig.h + u(26), bottom: height - u(24) };
  const between = u(30);
  const plotH = (graphs.bottom - graphs.top - between) / 2;
  const fieldPlot = { top: graphs.top, bottom: graphs.top + plotH };
  const tempPlot = { top: graphs.bottom - plotH, bottom: graphs.bottom };
  const toX = (time: number) => graphs.left + (time / RUN_SECONDS) * (graphs.right - graphs.left);
  const toTime = (x: number) => ((x - graphs.left) / (graphs.right - graphs.left)) * RUN_SECONDS;
  const fieldTop = peak * 1.15;
  const yField = (B: number) => fieldPlot.bottom - (B / fieldTop) * plotH;
  const yTemp = (T: number) => tempPlot.bottom - (Math.log(T / T_LO) / Math.log(T_HI / T_LO)) * plotH;
  const plotAt = (x: number, y: number) => {
    if (x < graphs.left || x > graphs.right) return null;
    if (y >= fieldPlot.top && y <= fieldPlot.bottom) return "field";
    if (y >= tempPlot.top && y <= tempPlot.bottom) return "temperature";
    return null;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const plot = plotAt(x, y);
    if (plot) return plot;
    if (Math.abs(x - cx) > rig.w / 2 || y > rig.h) return null;
    if (y > link.top && y < link.bottom && Math.abs(x - cx) < u(30)) return "switch";
    if (y >= pill.top && y <= pill.bottom) {
      if (Math.abs(x - cx) <= pill.w / 2) return "entropy";
      if (Math.abs(x - cx) <= pill.w / 2 + coil.gap + coil.w + u(4)) return "field";
    }
    if (y >= load.top && y <= load.bottom && Math.abs(x - cx) <= load.w / 2) return "capacity";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const now = coolingState(time, peak, hold, forget);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, lineWidth: number) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, u(5));
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    // ---- Bath and detector ----
    box(cx - bathBox.w / 2, bathBox.top, bathBox.w, bathBox.bottom - bathBox.top, hexToRgba(tokens.amber, 0.12), tokens.amber, u(1.5));
    drawLabel(ctx, t("bath"), cx, (bathBox.top + bathBox.bottom) / 2, { ...prose, align: "center" });
    const cold = tokens.cyan;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(4);
    line(cx, pill.bottom, cx, load.top);
    box(
      cx - load.w / 2,
      load.top,
      load.w,
      load.bottom - load.top,
      hexToRgba(cold, 0.08),
      on("capacity") ? tokens.textBright : tokens.textDim,
      u(on("capacity") ? 2.5 : 1.5),
    );
    drawLabel(ctx, t("detector"), cx, (load.top + load.bottom) / 2, { ...prose, align: "center" });

    // ---- Heat switch: a bar that swings away when it opens ----
    const middle = (link.top + link.bottom) / 2;
    const reach = u(8);
    ctx.strokeStyle = on("switch") ? tokens.textBright : now.switchClosed ? tokens.amber : tokens.textDim;
    ctx.lineWidth = u(on("switch") ? 5 : 4);
    ctx.lineCap = "round";
    line(cx, link.top + u(2), cx, middle - reach);
    line(cx, middle + reach, cx, link.bottom - u(2));
    if (now.switchClosed) line(cx, middle - reach, cx, middle + reach);
    else line(cx, middle + reach, cx - u(13), middle - reach + u(3));
    ctx.lineCap = "butt";
    drawLabel(ctx, t(now.switchClosed ? "switchClosed" : "switchOpen"), cx + u(14), middle, {
      ...prose,
      color: now.switchClosed ? tokens.amber : tokens.textDim,
    });

    // ---- Magnet: a coil on either side, brighter with more field ----
    const strength = now.field / 4;
    for (const side of [-1, 1]) {
      const inner = cx + side * (pill.w / 2 + coil.gap);
      const x = side < 0 ? inner - coil.w : inner;
      box(
        x,
        pill.top + u(4),
        coil.w,
        pillH - u(8),
        hexToRgba(tokens.magenta, 0.08 + 0.8 * strength),
        tokens.magenta,
        u(on("field") || on("peak") ? 2.5 : 1.25),
      );
    }
    drawLabel(ctx, t("magnet"), cx + pill.w / 2 + coil.gap + coil.w + u(6), pill.top + u(14), {
      ...prose,
      color: tokens.magenta,
    });

    // ---- The salt: warm or cold tint, spins that jiggle with the lattice ----
    const warmth = Math.min(1, Math.max(0, Math.log(now.temperature / T_LO) / Math.log(BATH / T_LO)));
    box(
      cx - pill.w / 2,
      pill.top,
      pill.w,
      pillH,
      tokens.bg,
      on("temperature") || on("entropy") ? tokens.textBright : tokens.textDim,
      u(on("temperature") || on("entropy") ? 2.5 : 1.5),
    );
    ctx.beginPath();
    ctx.roundRect(cx - pill.w / 2, pill.top, pill.w, pillH, u(5));
    ctx.fillStyle = hexToRgba(tokens.amber, 0.22 * warmth);
    ctx.fill();
    ctx.fillStyle = hexToRgba(cold, 0.3 * (1 - warmth));
    ctx.fill();

    const shares = levelShares(effectiveField(now.field) / now.temperature);
    const size = Math.min(cell.w, cell.h);
    const jiggle = size * 0.11 * Math.sqrt(now.temperature / BATH);
    for (let i = 0; i < SPINS; i++) {
      // The level of this spin: which share its fixed number falls in.
      const pick = scatter(i, 0.6180339887);
      let level = 0;
      let passed = shares[0];
      while (level < shares.length - 1 && pick > passed) passed += shares[++level];
      // The level sets the angle to the local field: along it, two tilts, against it.
      const spin = CHROME_ALUM.spin;
      const tilt = Math.acos((spin - level) / spin) * (scatter(i, 0.4142135) > 0.5 ? 1 : -1);
      // The neighbours' field points a different way at every ion.
      const phase = 2 * Math.PI * scatter(i, 0.7548776662);
      const local = Math.atan2(
        CHROME_ALUM.neighbourField * Math.sin(phase),
        now.field + CHROME_ALUM.neighbourField * Math.cos(phase),
      );
      const angle = local + tilt;
      const x = cx - pill.w / 2 + cell.w * ((i % cols) + 0.5) + jiggle * Math.sin(time * 23 + phase * 3);
      const y = pill.top + cell.h * (Math.floor(i / cols) + 0.5) + jiggle * Math.cos(time * 19 + phase * 5);
      const half = size * 0.36;
      const dx = Math.sin(angle) * half;
      const dy = -Math.cos(angle) * half;
      const color = level === 0 ? tokens.textBright : tokens.amber;
      drawArrow(ctx, x - dx, y - dy, x + dx, y + dy, color, u(1.75), Math.min(u(8), size * 0.3));
    }

    // ---- Heat on the move ----
    const heat = (y0: number, y1: number, x: number) =>
      drawArrow(ctx, x, y0, x, y1, tokens.orange, u(2), u(7));
    const lifting = now.step === "magnetise" && time > 0;
    const returning = forget && (now.step === "lower" || now.step === "hold");
    if (lifting) heat(link.bottom - u(3), link.top + u(4), cx - u(20));
    if (returning) heat(link.top + u(4), link.bottom - u(3), cx - u(20));
    if (now.step === "hold" || now.step === "warm") heat(load.top - u(1), pill.bottom + u(2), cx - u(14));

    // ---- Graphs: field above, temperature below ----
    const marked = STEPS.map((step, i) => ({
      step,
      from: i === 0 ? 0 : STEP_ENDS[STEPS[i - 1]],
      to: STEP_ENDS[step],
    }));
    for (const { step, from, to } of marked) {
      const current = step === now.step;
      if (current) {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.1);
        ctx.fillRect(toX(from), graphs.top, toX(to) - toX(from), graphs.bottom - graphs.top);
      }
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      if (from > 0) line(toX(from), graphs.top, toX(from), graphs.bottom);
      drawLabel(ctx, String(STEPS.indexOf(step) + 1), (toX(from) + toX(to)) / 2, graphs.bottom + u(12), {
        ...small,
        align: "center",
        color: current ? tokens.cyan : tokens.textLabel,
      });
    }
    const axes = (plot: { top: number; bottom: number }, title: string) => {
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(graphs.left, plot.top, graphs.left, plot.bottom);
      line(graphs.left, plot.bottom, graphs.right, plot.bottom);
      drawLabel(ctx, title, (graphs.left + graphs.right) / 2, plot.top - u(13), { ...prose, align: "center" });
    };
    const { ticks, step: tickStep } = niceTicks(0, fieldTop, 3);
    for (const B of ticks) {
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      line(graphs.left, yField(B), graphs.right, yField(B));
      drawLabel(ctx, formatTick(B, tickStep), graphs.left - u(6), yField(B), { ...small, align: "right" });
    }
    for (const T of T_TICKS) {
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      line(graphs.left, yTemp(T), graphs.right, yTemp(T));
      drawLabel(ctx, String(T), graphs.left - u(6), yTemp(T), { ...small, align: "right" });
    }
    axes(fieldPlot, t("fieldAxis"));
    axes(tempPlot, t("temperatureAxis"));

    const trace = (until: number, y: (s: number) => number, color: string, lineWidth: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(toX(0), y(0));
      for (let s = 0.1; s < until; s += 0.1) ctx.lineTo(toX(s), y(s));
      ctx.lineTo(toX(until), y(until));
      ctx.stroke();
    };
    const curves = [
      { key: "field", y: (s: number) => yField(coolingState(s, peak, hold, forget).field), color: tokens.magenta },
      { key: "temperature", y: (s: number) => yTemp(coolingState(s, peak, hold, forget).temperature), color: cold },
    ] as const;
    for (const { key, y, color } of curves) {
      trace(RUN_SECONDS, y, hexToRgba(color, 0.3), u(2));
      trace(time, y, color, u(on(key) ? 3 : 2));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(toX(time), y(time), u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on(key)) drawFocusRing(ctx, toX(time), y(time), u(10), color, tokens.scale);
    }
    if (on("hold")) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(5), u(4)]);
      line(graphs.left, yTemp(hold), graphs.right, yTemp(hold));
      ctx.setLineDash([]);
    }

    // ---- Measurement at the pointer ----
    const over = pointer ? plotAt(pointer.x, pointer.y) : null;
    if (pointer && over) {
      const state = coolingState(toTime(pointer.x), peak, hold, forget);
      const isField = over === "field";
      const y = isField ? yField(state.field) : yTemp(state.temperature);
      const color = isField ? tokens.magenta : cold;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(graphs.left, y, pointer.x, y);
      line(pointer.x, fieldPlot.top, pointer.x, tempPlot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, isField ? `${state.field.toFixed(2)} T` : kelvin(state.temperature), graphs.left + u(3), y - u(11), {
        ...small,
        plate: tokens.bg1,
        scale: tokens.scale,
        color,
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: RUN_SECONDS });
  const shown = coolingState(playback.time, peak, hold, forget);
  const capacity = forget ? 0 : coldCapacity(BATH, peak, hold);
  const { props: switchLink } = useFigureLinkTarget("switch", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="step" note={t("notToScale")} noteKey="step" />
          <SceneReadout
            items={[
              {
                label: t("step"),
                value: `${STEPS.indexOf(shown.step) + 1}. ${t(`steps.${forget && shown.temperature === BATH && playback.time >= STEP_ENDS.magnetise ? "stuck" : shown.step}`)}`,
                guideKey: "step",
              },
              { label: t("field"), value: `${shown.field.toFixed(2)} T`, color: "var(--color-magenta)", guideKey: "field" },
              {
                label: t("temperature"),
                value: kelvin(shown.temperature),
                color: "var(--color-cyan)",
                guideKey: "temperature",
              },
              { label: t("entropy"), value: `${shown.entropy.toFixed(2)} R`, guideKey: "entropy" },
              {
                label: t("capacity"),
                value: forget ? "–" : `${(capacity / LOAD / 3600).toFixed(0)} h`,
                guideKey: "capacity",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("peak")}
            guideKey="peak"
            value={peak}
            min={1.4}
            max={4}
            step={0.1}
            onChange={setPeak}
            display={`${peak.toFixed(1)} T`}
          />
          <SceneSlider
            label={t("hold")}
            guideKey="hold"
            value={hold}
            min={0.04}
            max={0.3}
            step={0.01}
            onChange={setHold}
            display={kelvin(hold)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...switchLink}>
            {[false, true].map((value) => (
              <Button key={String(value)} active={forget === value} aria-pressed={forget === value} onClick={() => setForget(value)}>
                {t(value ? "keepClosed" : "openIt")}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
