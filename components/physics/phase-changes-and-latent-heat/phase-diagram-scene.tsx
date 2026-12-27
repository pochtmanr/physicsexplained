"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ATMOSPHERE_PA,
  LINES,
  boilingTemperature,
  meltingPressure,
  meltingSlope,
  meltingTemperature,
  phaseAt,
  sublimationPressure,
  sublimationTemperature,
  vapourPressure,
  type PhaseName,
  type Substance,
} from "@/lib/physics/thermodynamics/phase-diagram";

type View = "whole" | "melting";

interface PlotWindow {
  tMin: number;
  tMax: number;
  /** Pressure range, Pa. In the whole view the axis is logarithmic. */
  pMin: number;
  pMax: number;
  /** Where the marker starts. */
  startK: number;
  startPa: number;
  /** Where the region names are written: [temperature, pressure]. */
  solid: [number, number];
  liquid: [number, number];
  vapor: [number, number] | null;
}

const WINDOWS: Record<Substance, Record<View, PlotWindow>> = {
  water: {
    whole: { tMin: 130, tMax: 760, pMin: 10, pMax: 2e8, startK: 298.15, startPa: ATMOSPHERE_PA, solid: [200, 1e7], liquid: [400, 1e7], vapor: [520, 1e4] },
    melting: { tMin: 245, tMax: 280, pMin: 0, pMax: 2e8, startK: 268.15, startPa: 1e5, solid: [254, 5e7], liquid: [272, 1.2e8], vapor: null },
  },
  co2: {
    whole: { tMin: 140, tMax: 360, pMin: 1e3, pMax: 2e8, startK: 298.15, startPa: ATMOSPHERE_PA, solid: [172, 1e7], liquid: [262, 3e7], vapor: [290, 1e4] },
    melting: { tMin: 205, tMax: 265, pMin: 0, pMax: 2e8, startK: 225, startPa: 1e7, solid: [222, 1.3e8], liquid: [250, 5e7], vapor: null },
  },
};

const PHASE_COLOR: Record<PhaseName, string> = {
  solid: "var(--color-cyan)",
  liquid: "var(--color-blue)",
  vapor: "var(--color-amber)",
  supercritical: "var(--color-magenta)",
};

function formatPressure(pa: number): string {
  if (pa < 1000) return `${pa.toFixed(0)} Pa`;
  if (pa < 1e6) return `${(pa / 1000).toPrecision(4)} kPa`;
  return `${(pa / 1e6).toPrecision(4)} MPa`;
}

function formatTemperature(k: number): string {
  return `${k.toFixed(2)} K (${(k - 273.15).toFixed(2)} °C)`;
}

/** A pair of buttons wired to a guide entry like a slider. */
function Toggle({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.05c — the pressure–temperature diagram of water or carbon dioxide. The
 * three coexistence lines come from published correlations of measured data
 * (lib/physics/thermodynamics/phase-diagram.ts). The reader moves a state
 * point; the figure names its phase and gives the melting and boiling
 * temperatures at that pressure. A second view enlarges the melting line on a
 * linear pressure axis, where its lean can be seen.
 */
export function PhaseDiagramScene() {
  const t = useTranslations("scenes.phaseDiagram");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 440,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [substance, setSubstance] = useState<Substance>("water");
  const [view, setView] = useState<View>("whole");
  const [tempK, setTempK] = useState(WINDOWS.water.whole.startK);
  const [pressurePa, setPressurePa] = useState(WINDOWS.water.whole.startPa);

  const win = WINDOWS[substance][view];
  const lines = LINES[substance];
  const log = view === "whole";

  const choose = (s: Substance, v: View) => {
    setSubstance(s);
    setView(v);
    setTempK(WINDOWS[s][v].startK);
    setPressurePa(WINDOWS[s][v].startPa);
  };

  const phase = phaseAt(substance, tempK, pressurePa);
  const tMelt = meltingTemperature(substance, pressurePa);
  const tBoil = boilingTemperature(substance, pressurePa);
  const tSub = sublimationTemperature(substance, pressurePa);
  const slope = tMelt === null ? null : meltingSlope(substance, tMelt);

  const u = (n: number) => n * tokens.scale;
  const gx = u(58);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const pFrac = (p: number) =>
    log
      ? (Math.log10(Math.max(p, win.pMin)) - Math.log10(win.pMin)) / (Math.log10(win.pMax) - Math.log10(win.pMin))
      : (p - win.pMin) / (win.pMax - win.pMin);
  const toPx = (T: number, p: number) => ({
    x: gx + ((T - win.tMin) / (win.tMax - win.tMin)) * gw,
    y: gy + gh - pFrac(p) * gh,
  });
  const fromPx = (x: number, y: number) => {
    const f = (gy + gh - y) / gh;
    return {
      T: win.tMin + ((x - gx) / gw) * (win.tMax - win.tMin),
      p: log
        ? Math.pow(10, Math.log10(win.pMin) + f * (Math.log10(win.pMax) - Math.log10(win.pMin)))
        : win.pMin + f * (win.pMax - win.pMin),
    };
  };
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const triplePx = toPx(lines.tripleK, lines.triplePa);
  const criticalPx = toPx(lines.criticalK, lines.criticalPa);
  const markerPx = toPx(tempK, pressurePa);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    const near = (q: { x: number; y: number }, r: number) => Math.hypot(px - q.x, py - q.y) < r;
    if (near(markerPx, u(12))) return "phase";
    if (near(triplePx, u(11))) return "triple";
    if (log && near(criticalPx, u(11))) return "critical";
    const at = fromPx(px, py);
    const tm = meltingTemperature(substance, at.p);
    if (tm !== null && Math.abs(toPx(tm, at.p).x - px) < u(9)) return "melts";
    const tb = boilingTemperature(substance, at.p) ?? sublimationTemperature(substance, at.p);
    if (tb !== null && Math.abs(toPx(tb, at.p).x - px) < u(9)) return "boils";
    if (at.T > lines.tripleK && at.T < lines.criticalK && Math.abs(toPx(at.T, vapourPressure(substance, at.T)).y - py) < u(9)) {
      return "boils";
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

    // Axis ticks.
    const { ticks: tTicks, step: tStep } = niceTicks(win.tMin, win.tMax, gw > u(420) ? 7 : 4);
    const pTicks: { p: number; label: string | null }[] = [];
    if (log) {
      for (let e = Math.ceil(Math.log10(win.pMin)); e <= Math.floor(Math.log10(win.pMax)); e++) {
        const p = Math.pow(10, e);
        pTicks.push({ p, label: e % 2 === 0 ? formatPressure(p).replace(/\.0+ /, " ") : null });
      }
    } else {
      for (const mpa of [0, 50, 100, 150, 200]) pTicks.push({ p: mpa * 1e6, label: String(mpa) });
    }
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tk of tTicks) {
      const x = toPx(tk, win.pMin).x;
      ctx.moveTo(x, gy);
      ctx.lineTo(x, gy + gh);
    }
    for (const tk of pTicks) {
      const y = toPx(win.tMin, tk.p).y;
      ctx.moveTo(gx, y);
      ctx.lineTo(gx + gw, y);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();

    // One atmosphere, and the edges of the supercritical corner.
    if (log) {
      ctx.setLineDash([u(2), u(4)]);
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      const ya = toPx(win.tMin, ATMOSPHERE_PA).y;
      ctx.moveTo(gx, ya);
      ctx.lineTo(gx + gw, ya);
      ctx.moveTo(criticalPx.x, criticalPx.y);
      ctx.lineTo(criticalPx.x, gy);
      ctx.moveTo(criticalPx.x, criticalPx.y);
      ctx.lineTo(gx + gw, criticalPx.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // The three coexistence lines.
    const N = 90;
    const stroke = (pts: { x: number; y: number }[], color: string, wide: boolean, dim: boolean) => {
      ctx.globalAlpha = dim ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(wide ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    const lineFocus = key === "melts" || key === "boils" || key === "slope";
    const meltFocus = key === "melts" || key === "slope";
    const sub: { x: number; y: number }[] = [];
    const vap: { x: number; y: number }[] = [];
    const melt: { x: number; y: number }[] = [];
    const tEnd = meltingTemperature(substance, lines.maxMeltPa) ?? lines.tripleK;
    // On the logarithmic map the sublimation line starts where it enters the
    // plot; below that it would be drawn flat along the bottom axis.
    const subStartK = log ? Math.max(lines.minK, sublimationTemperature(substance, win.pMin) ?? lines.minK) : lines.minK;
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const Ts = subStartK + f * (lines.tripleK - subStartK);
      sub.push(toPx(Ts, sublimationPressure(substance, Ts)));
      const Tv = lines.tripleK + f * (lines.criticalK - lines.tripleK);
      vap.push(toPx(Tv, vapourPressure(substance, Tv)));
      // Dense near the triple point, where the pressure climbs by decades in a fraction of a kelvin.
      const Tm = lines.tripleK + f * f * f * (tEnd - lines.tripleK);
      melt.push(toPx(Tm, i === N ? lines.maxMeltPa : meltingPressure(substance, Tm)));
    }
    stroke(sub, tokens.amber, key === "boils", lineFocus && key !== "boils");
    stroke(vap, tokens.amber, key === "boils", lineFocus && key !== "boils");
    stroke(melt, tokens.cyan, meltFocus, lineFocus && !meltFocus);

    // The state point: its isobar, and where the isobar meets the lines.
    const markFocus = key === "phase" || key === "temperature" || key === "pressure";
    ctx.setLineDash([u(4), u(3)]);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = key === "pressure" ? u(1.5) : 1;
    ctx.beginPath();
    ctx.moveTo(gx, markerPx.y);
    ctx.lineTo(gx + gw, markerPx.y);
    ctx.stroke();
    ctx.lineWidth = key === "temperature" ? u(1.5) : 1;
    ctx.beginPath();
    ctx.moveTo(markerPx.x, gy);
    ctx.lineTo(markerPx.x, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [tc, color] of [
      [tMelt, tokens.cyan],
      [tBoil ?? tSub, tokens.amber],
    ] as const) {
      if (tc === null) continue;
      const c = toPx(tc, pressurePa);
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(c.x, c.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Landmarks.
    const dot = (p: { x: number; y: number }) => {
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
      ctx.fill();
    };
    dot(triplePx);
    if (key === "triple") drawFocusRing(ctx, triplePx.x, triplePx.y, u(10), tokens.textBright, tokens.scale);
    if (log) {
      dot(criticalPx);
      if (key === "critical") drawFocusRing(ctx, criticalPx.x, criticalPx.y, u(10), tokens.textBright, tokens.scale);
    }
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(markerPx.x, markerPx.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (markFocus) drawFocusRing(ctx, markerPx.x, markerPx.y, u(11), tokens.magenta, tokens.scale);

    // Labels after the lines.
    const word = (text: string, T: number, p: number) => {
      const at = toPx(T, p);
      drawLabel(ctx, text, at.x, at.y, { bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, direction: "inherit" });
    };
    word(t("phase.solid"), win.solid[0], win.solid[1]);
    word(t("phase.liquid"), win.liquid[0], win.liquid[1]);
    if (win.vapor) word(t("phase.vapor"), win.vapor[0], win.vapor[1]);
    const tag = (text: string, x: number, y: number, align: "left" | "right" = "left") =>
      drawLabel(ctx, text, x, y, {
        bounds,
        color: tokens.textLabel,
        align,
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    tag(t("tripleTag"), triplePx.x + u(8), triplePx.y + (log ? u(13) : -u(13)));
    if (log) {
      tag(t("criticalTag"), criticalPx.x + u(8), criticalPx.y + u(13));
      tag(t("phase.supercritical"), gx + gw - u(4), gy + u(10), "right");
      tag("1 atm", gx + u(4), toPx(win.tMin, ATMOSPHERE_PA).y - u(9));
    }
    for (const tk of tTicks) {
      drawLabel(ctx, formatTick(tk, tStep), toPx(tk, win.pMin).x, gy + gh + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    for (const tk of pTicks) {
      if (!tk.label) continue;
      drawLabel(ctx, tk.label, gx - u(6), toPx(win.tMin, tk.p).y, { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, log ? "P" : "P (MPa)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "T (K)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });

    // Read any point of the map under the pointer.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = fromPx(pointer.x, pointer.y);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, pointer.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.lineTo(pointer.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, formatPressure(at.p), gx + u(4), pointer.y - u(10), {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      drawLabel(ctx, `${at.T.toFixed(1)} K`, pointer.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  const none = "—";
  const logMin = Math.log10(win.pMin || 1);
  const logMax = Math.log10(win.pMax);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("state"), value: <span dir="auto">{t(`phase.${phase}`)}</span>, color: PHASE_COLOR[phase], guideKey: "phase" },
              { label: t("melts"), value: tMelt === null ? none : formatTemperature(tMelt), color: "var(--color-cyan)", guideKey: "melts" },
              {
                label: tSub !== null ? t("sublimes") : t("boils"),
                value: tSub !== null ? formatTemperature(tSub) : tBoil === null ? none : formatTemperature(tBoil),
                color: "var(--color-amber)",
                guideKey: "boils",
              },
              { label: "dP/dT", value: slope === null ? none : `${(slope / 1e6).toFixed(1)} MPa/K`, guideKey: "slope" },
              { label: t("triple"), value: `${lines.tripleK.toFixed(2)} K, ${formatPressure(lines.triplePa)}`, guideKey: "triple" },
              { label: t("critical"), value: `${lines.criticalK.toFixed(1)} K, ${formatPressure(lines.criticalPa)}`, guideKey: "critical" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="T"
            ariaLabel={t("temperature")}
            guideKey="temperature"
            value={tempK}
            min={win.tMin}
            max={win.tMax}
            step={log ? 1 : 0.1}
            onChange={setTempK}
            display={`${tempK.toFixed(log ? 0 : 1)} K`}
          />
          {log ? (
            <SceneSlider
              label="P"
              ariaLabel={t("pressure")}
              guideKey="pressure"
              value={Math.log10(pressurePa)}
              min={logMin}
              max={logMax}
              step={0.01}
              onChange={(v) => setPressurePa(Math.pow(10, v))}
              display={formatPressure(pressurePa)}
            />
          ) : (
            <SceneSlider
              label="P"
              ariaLabel={t("pressure")}
              guideKey="pressure"
              value={pressurePa / 1e6}
              min={0.1}
              max={200}
              step={0.1}
              onChange={(v) => setPressurePa(v * 1e6)}
              display={formatPressure(pressurePa)}
            />
          )}
          <Toggle guideKey="substance">
            <Button active={substance === "water"} onClick={() => choose("water", view)}>
              {t("water")}
            </Button>
            <Button active={substance === "co2"} onClick={() => choose("co2", view)}>
              {t("co2")}
            </Button>
          </Toggle>
          <Toggle guideKey="view">
            <Button active={view === "whole"} onClick={() => choose(substance, "whole")}>
              {t("viewWhole")}
            </Button>
            <Button active={view === "melting"} onClick={() => choose(substance, "melting")}>
              {t("viewMelting")}
            </Button>
          </Toggle>
        </SceneControlGroup>
      </div>
    </div>
  );
}
