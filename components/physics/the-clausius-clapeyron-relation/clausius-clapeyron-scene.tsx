"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { coexistenceSlope } from "@/lib/physics/thermodynamics/clausius-clapeyron";
import { BOILING_RANGE, ICE_MELTING, boilingTransition } from "@/lib/physics/thermodynamics/clausius-clapeyron-figures";
import {
  ATMOSPHERE_PA,
  ICE_IH_END_K,
  LINES,
  meltingPressure,
  meltingSlope,
  meltingTemperature,
  sublimationPressure,
  sublimationTemperature,
  vapourPressure,
  type Substance,
} from "@/lib/physics/thermodynamics/phase-diagram";
import { ChoiceRow } from "./choice-row";

type Line = "melting" | "boiling";
interface Px {
  x: number;
  y: number;
}
interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The whole map: temperature range, K, pressure range, Pa (logarithmic), and where the region names stand. */
const MAP = {
  water: { t: [130, 760], p: [10, 2e8], solid: [200, 1e6], liquid: [400, 1e7], vapor: [520, 3e3], start: 373 },
  co2: { t: [140, 360], p: [1e3, 2e8], solid: [172, 1e7], liquid: [262, 3e7], vapor: [290, 1e4], start: 250 },
} as const;

/** The close-up of the melting line: temperature range, K, and top of the linear pressure axis, Pa. */
const MELT_WINDOW = {
  water: { t: [270.4, 275], top: 30e6 },
  co2: { t: [212.6, 220], top: 14e6 },
} as const;

/** Half-width of the close-up on the boiling line, and the run of the slope triangle, K. */
const BOIL_HALF = 8;
const BOIL_RUN = 4;

function pressureText(pa: number): string {
  if (pa < 1e3) return `${pa.toFixed(0)} Pa`;
  if (pa < 1e6) return `${Number((pa / 1e3).toPrecision(3))} kPa`;
  return `${Number((pa / 1e6).toPrecision(3))} MPa`;
}

function volumeText(m3: number): string {
  if (Math.abs(m3) >= 0.1) return `${Number(m3.toPrecision(3))} m³/kg`;
  return `${Number((m3 * 1000).toPrecision(3))} L/kg`.replace("-", "−");
}

function slopeText(paPerK: number): string {
  const a = Math.abs(paPerK);
  const sign = paPerK < 0 ? "−" : "";
  return a < 1e3 ? `${sign}${a.toPrecision(3)} Pa/K` : a < 1e6 ? `${sign}${(a / 1e3).toPrecision(3)} kPa/K` : `${sign}${(a / 1e6).toPrecision(3)} MPa/K`;
}

/**
 * FIG.25a — the lines of the phase diagram and their slope. The map shows
 * measured coexistence lines of water or carbon dioxide; the close-up shows
 * one of them on plain axes with a dashed straight line whose slope is
 * L/(T ΔV), from the latent heat and the volume change alone.
 */
export function ClausiusClapeyronScene() {
  const t = useTranslations("scenes.clausiusClapeyron");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 480,
    minHeight: 470,
    initialWidth: 720,
    fullView: "fill",
  });
  const [substance, setSubstance] = useState<Substance>("water");
  const [line, setLine] = useState<Line>("boiling");
  const [boilK, setBoilK] = useState<number>(MAP.water.start);

  const lines = LINES[substance];
  const map = MAP[substance];
  const boiling = line === "boiling";
  const T0 = boiling ? boilK : lines.tripleK;
  const P0 = boiling ? vapourPressure(substance, T0) : lines.triplePa;
  // No heat of melting is used for carbon dioxide: published values differ by several per cent.
  const step = boiling ? boilingTransition(substance, T0) : substance === "water" ? ICE_MELTING : null;
  const curveSlope = boiling
    ? (vapourPressure(substance, T0 + 0.01) - vapourPressure(substance, T0 - 0.01)) / 0.02
    : meltingSlope(substance, T0);
  const slope = step ? coexistenceSlope(step.latent, T0, step.deltaV) : null;

  const u = (n: number) => n * tokens.scale;
  const side = width > u(560);
  const mapBox: Rect = side ? { x: 0, y: 0, w: width * 0.54, h: height } : { x: 0, y: 0, w: width, h: height * 0.52 };
  const closeBox: Rect = side
    ? { x: mapBox.w, y: 0, w: width - mapBox.w, h: height }
    : { x: 0, y: mapBox.h, w: width, h: height - mapBox.h };
  const inner = (b: Rect): Rect => ({ x: b.x + u(56), y: b.y + u(28), w: b.w - u(70), h: b.h - u(66) });
  const m = inner(mapBox);
  const c = inner(closeBox);

  const lg = Math.log10;
  const toMap = (T: number, p: number): Px => ({
    x: m.x + ((T - map.t[0]) / (map.t[1] - map.t[0])) * m.w,
    y: m.y + m.h - ((lg(Math.max(p, map.p[0])) - lg(map.p[0])) / (lg(map.p[1]) - lg(map.p[0]))) * m.h,
  });

  // The close-up window.
  const run = boiling ? BOIL_RUN : curveSlope < 0 ? -1 : 1;
  const rise = (slope ?? curveSlope) * run;
  const win = boiling
    ? {
        t: [T0 - BOIL_HALF, T0 + BOIL_HALF] as const,
        p: [
          0.94 * vapourPressure(substance, T0 - BOIL_HALF),
          1.04 * Math.max(vapourPressure(substance, T0 + BOIL_HALF), P0 + rise * 1.25),
        ] as const,
      }
    : { t: MELT_WINDOW[substance].t, p: [0, MELT_WINDOW[substance].top] as const };
  const toClose = (T: number, p: number): Px => ({
    x: c.x + ((T - win.t[0]) / (win.t[1] - win.t[0])) * c.w,
    y: c.y + c.h - ((p - win.p[0]) / (win.p[1] - win.p[0])) * c.h,
  });
  const curveAt = (T: number): number | null => {
    if (boiling) return T >= lines.tripleK && T <= lines.criticalK ? vapourPressure(substance, T) : null;
    const exists = substance === "water" ? T <= lines.tripleK && T >= ICE_IH_END_K : T >= lines.tripleK;
    return exists ? meltingPressure(substance, T) : null;
  };

  const tripleAt = toMap(lines.tripleK, lines.triplePa);
  const criticalAt = toMap(lines.criticalK, lines.criticalPa);
  const markAt = toMap(T0, P0);
  const pointAt = toClose(T0, P0);

  const inside = (r: Rect, x: number, y: number) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  const hover = useSceneHover(canvasRef, (x, y) => {
    const near = (q: Px, r: number) => Math.hypot(x - q.x, y - q.y) < r;
    if (inside(m, x, y)) {
      if (boiling && near(markAt, u(12))) return "temperature";
      if (near(tripleAt, u(11))) return "triple";
      if (near(criticalAt, u(11))) return "critical";
      return null;
    }
    if (inside(c, x, y)) {
      if (near(pointAt, u(12))) return boiling ? "temperature" : "triple";
      const T = win.t[0] + ((x - c.x) / c.w) * (win.t[1] - win.t[0]);
      const p = curveAt(T);
      const dCurve = p === null ? Infinity : Math.abs(toClose(T, p).y - y);
      const dLine = slope === null ? Infinity : Math.abs(toClose(T, P0 + slope * (T - T0)).y - y);
      if (Math.min(dCurve, dLine) < u(10)) return dCurve <= dLine ? "measured" : "predicted";
    }
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    const path = (pts: Px[], color: string, w: number, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineJoin = "round";
      ctx.beginPath();
      pts.forEach((q, i) => (i === 0 ? ctx.moveTo(q.x, q.y) : ctx.lineTo(q.x, q.y)));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    const clipTo = (r: Rect, f: () => void) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(r.x, r.y, r.w, r.h);
      ctx.clip();
      f();
      ctx.restore();
    };
    const frame = (r: Rect, xs: number[], ys: number[]) => {
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const x of xs) {
        ctx.moveTo(x, r.y);
        ctx.lineTo(x, r.y + r.h);
      }
      for (const y of ys) {
        ctx.moveTo(r.x, y);
        ctx.lineTo(r.x + r.w, y);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x, r.y + r.h);
      ctx.lineTo(r.x + r.w, r.y + r.h);
      ctx.stroke();
    };
    const dot = (q: Px, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const accent = boiling ? tokens.amber : tokens.cyan;

    // ── The map ──
    const mt = niceTicks(map.t[0], map.t[1], m.w > u(300) ? 6 : 3);
    const decades: number[] = [];
    for (let e = Math.ceil(lg(map.p[0])); e <= Math.floor(lg(map.p[1])); e++) decades.push(Math.pow(10, e));
    frame(m, mt.ticks.map((v) => toMap(v, map.p[0]).x), decades.map((p) => toMap(map.t[0], p).y));
    clipTo(m, () => {
      const N = 90;
      const sub: Px[] = [];
      const vap: Px[] = [];
      const melt: Px[] = [];
      const subStart = Math.max(lines.minK, sublimationTemperature(substance, map.p[0]) ?? lines.minK);
      const meltEnd = meltingTemperature(substance, lines.maxMeltPa) ?? lines.tripleK;
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        const Ts = subStart + f * (lines.tripleK - subStart);
        sub.push(toMap(Ts, sublimationPressure(substance, Ts)));
        const Tv = lines.tripleK + f * (lines.criticalK - lines.tripleK);
        vap.push(toMap(Tv, vapourPressure(substance, Tv)));
        const Tm = lines.tripleK + f * f * f * (meltEnd - lines.tripleK);
        melt.push(toMap(Tm, i === N ? lines.maxMeltPa : meltingPressure(substance, Tm)));
      }
      ctx.setLineDash([u(2), u(4)]);
      const ya = toMap(map.t[0], ATMOSPHERE_PA).y;
      path([{ x: m.x, y: ya }, { x: m.x + m.w, y: ya }], tokens.axes, 1);
      ctx.setLineDash([]);
      path(sub, tokens.textDim, u(1.5));
      path(vap, boiling ? tokens.amber : tokens.textDim, u(boiling ? 3 : 1.5));
      path(melt, boiling ? tokens.textDim : tokens.cyan, u(boiling ? 1.5 : 3));
    });
    dot(tripleAt, u(4), tokens.textBright);
    dot(criticalAt, u(4), tokens.textBright);
    if (key === "triple") drawFocusRing(ctx, tripleAt.x, tripleAt.y, u(10), tokens.textBright, tokens.scale);
    if (key === "critical") drawFocusRing(ctx, criticalAt.x, criticalAt.y, u(10), tokens.textBright, tokens.scale);
    dot(markAt, u(5.5), tokens.magenta);
    if (key === "temperature") drawFocusRing(ctx, markAt.x, markAt.y, u(11), tokens.magenta, tokens.scale);

    const word = (text: string, q: Px) =>
      drawLabel(ctx, text, q.x, q.y, { bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, direction: "inherit" });
    word(t("solid"), toMap(map.solid[0], map.solid[1]));
    word(t("liquid"), toMap(map.liquid[0], map.liquid[1]));
    word(t("vapour"), toMap(map.vapor[0], map.vapor[1]));
    const tag = (text: string, q: Px, dy: number) =>
      drawLabel(ctx, text, q.x + u(8), q.y + dy, { ...small, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });
    tag(t("tripleTag"), tripleAt, u(14));
    tag(t("criticalTag"), criticalAt, -u(13));
    drawLabel(ctx, "1 atm", m.x + m.w, toMap(map.t[0], ATMOSPHERE_PA).y - u(8), { ...small, align: "right" });
    for (const v of mt.ticks) drawLabel(ctx, formatTick(v, mt.step), toMap(v, map.p[0]).x, m.y + m.h + u(11), { ...small, align: "center" });
    decades.forEach((p, i) => {
      if (i % 2 === 0) drawLabel(ctx, pressureText(p), m.x - u(6), toMap(map.t[0], p).y, { ...small, align: "right" });
    });
    drawLabel(ctx, t("mapTitle"), m.x, m.y - u(14), { ...small, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, "T (K)", m.x + m.w, m.y + m.h + u(27), { ...small, align: "right" });

    // ── The close-up ──
    const unit = win.p[1] < 1e3 ? { d: 1, s: "Pa" } : win.p[1] < 1e6 ? { d: 1e3, s: "kPa" } : { d: 1e6, s: "MPa" };
    const ct = niceTicks(win.t[0], win.t[1], 4);
    const cp = niceTicks(win.p[0] / unit.d, win.p[1] / unit.d, 5);
    frame(c, ct.ticks.map((v) => toClose(v, 0).x), cp.ticks.map((v) => toClose(T0, v * unit.d).y));
    const corner = toClose(T0, P0 + rise);
    const end = toClose(T0 + run, P0 + rise);
    clipTo(c, () => {
      const pts: Px[] = [];
      for (let i = 0; i <= 160; i++) {
        const T = win.t[0] + (i / 160) * (win.t[1] - win.t[0]);
        const p = curveAt(T);
        if (p !== null) pts.push(toClose(T, p));
      }
      if (!boiling) {
        if (substance === "water") pts.push(pointAt);
        else pts.unshift(pointAt);
      }
      path(pts, accent, u(key === "measured" ? 3.5 : 2.5), key === "predicted" ? 0.35 : 1);
      if (slope !== null) {
        ctx.setLineDash([u(7), u(5)]);
        const far = boiling ? win.t[0] : T0;
        const to = boiling ? win.t[1] : substance === "water" ? win.t[0] : win.t[1];
        path([toClose(far, P0 + slope * (far - T0)), toClose(to, P0 + slope * (to - T0))], tokens.textBright, u(key === "predicted" ? 2.5 : 1.5), key === "measured" ? 0.35 : 1);
        ctx.setLineDash([]);
      }
      path([pointAt, corner, end], tokens.magenta, u(key === "predicted" || key === "measured" ? 2 : 1.25));
    });
    dot(pointAt, u(5.5), tokens.magenta);
    if (key === "temperature" || (!boiling && key === "triple")) drawFocusRing(ctx, pointAt.x, pointAt.y, u(11), tokens.magenta, tokens.scale);

    // Names of the two phases, on their own sides of the line.
    const at = (fx: number, fy: number): Px => ({ x: c.x + fx * c.w, y: c.y + (1 - fy) * c.h });
    if (boiling) {
      word(t("liquid"), at(0.18, 0.9));
      word(t("vapour"), at(0.82, 0.1));
    } else if (substance === "water") {
      word(t("solid"), at(0.2, 0.12));
      word(t("liquid"), at(0.8, 0.9));
    } else {
      word(t("solid"), at(0.13, 0.9));
      word(t("liquid"), at(0.8, 0.12));
    }
    const leftOfLeg = run > 0;
    const plate = { ...small, color: tokens.magenta, plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, `ΔP = ${pressureText(rise)}`, corner.x + (leftOfLeg ? -u(5) : u(5)), (corner.y + pointAt.y) / 2, {
      ...plate,
      align: leftOfLeg ? "right" : "left",
    });
    drawLabel(ctx, `ΔT = ${run < 0 ? "−" : ""}${Math.abs(run)} K`, (corner.x + end.x) / 2, corner.y - u(11), { ...plate, align: "center" });

    for (const v of ct.ticks) drawLabel(ctx, formatTick(v, ct.step), toClose(v, 0).x, c.y + c.h + u(11), { ...small, align: "center" });
    for (const v of cp.ticks) drawLabel(ctx, formatTick(v, cp.step), c.x - u(6), toClose(T0, v * unit.d).y, { ...small, align: "right" });
    drawLabel(ctx, `${t("closeTitle")} · P (${unit.s})`, c.x, c.y - u(14), { ...small, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, "T (K)", c.x + c.w, c.y + c.h + u(27), { ...small, align: "right" });

    // Read a point of the measured curve under the pointer.
    if (pointer && inside(c, pointer.x, pointer.y)) {
      const T = win.t[0] + ((pointer.x - c.x) / c.w) * (win.t[1] - win.t[0]);
      const p = curveAt(T);
      if (p !== null && p <= win.p[1]) {
        const q = toClose(T, p);
        ctx.setLineDash([u(4), u(3)]);
        path([{ x: c.x, y: q.y }, q, { x: q.x, y: c.y + c.h }], accent, 1);
        ctx.setLineDash([]);
        ctx.strokeStyle = accent;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(q.x, q.y, u(4), 0, Math.PI * 2);
        ctx.stroke();
        const read = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, pressureText(p), c.x + u(4), q.y - u(10), read);
        drawLabel(ctx, `${T.toFixed(2)} K`, q.x, c.y + c.h - u(10), { ...read, align: "center" });
      }
    }
  });

  const none = "—";
  const range = BOILING_RANGE[substance];

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "T, P", value: `${T0.toFixed(boiling ? 0 : 2)} K, ${pressureText(P0)}`, color: "var(--color-magenta)", guideKey: boiling ? "temperature" : "triple" },
              { label: t("latent"), value: step ? `${(step.latent / 1000).toFixed(0)} kJ/kg` : none, guideKey: "latent" },
              { label: t("volume"), value: step ? volumeText(step.deltaV) : none, guideKey: "volume" },
              { label: "L/(TΔV)", value: slope === null ? none : slopeText(slope), guideKey: "predicted" },
              { label: t("measured"), value: slopeText(curveSlope), color: boiling ? "var(--color-amber)" : "var(--color-cyan)", guideKey: "measured" },
              { label: t("critical"), value: `${lines.criticalK.toFixed(1)} K, ${pressureText(lines.criticalPa)}`, guideKey: "critical" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="substance"
            value={substance}
            options={[
              { id: "water", label: t("water") },
              { id: "co2", label: t("co2") },
            ]}
            onChange={(s) => {
              setSubstance(s);
              setBoilK(MAP[s].start);
            }}
          />
          <ChoiceRow
            guideKey="line"
            value={line}
            options={[
              { id: "boiling", label: t("boilingLine") },
              { id: "melting", label: t("meltingLine") },
            ]}
            onChange={setLine}
          />
          {boiling ? (
            <SceneSlider
              label="T"
              ariaLabel={t("temperature")}
              guideKey="temperature"
              value={boilK}
              min={range[0]}
              max={range[1]}
              step={1}
              onChange={setBoilK}
              display={`${boilK.toFixed(0)} K`}
            />
          ) : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}
