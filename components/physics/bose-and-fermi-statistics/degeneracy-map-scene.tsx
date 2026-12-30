"use client";

import { useEffect, useRef, useState } from "react";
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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  useFigureLinkTarget,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  plotX,
  plotY,
  powerOfTen,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { thermalWavelength } from "@/lib/physics/thermodynamics/partition-function";
import {
  GASES,
  degeneracyParameter,
  degeneracyTemperature,
  type GasId,
} from "@/lib/physics/thermodynamics/quantum-gases";

/**
 * FIG.24d — six real gases on a map of density and temperature, both
 * logarithmic. The line nλ³ = 1 belongs to the chosen particle's mass; below
 * it (colder or denser) the statistics of identical particles rule.
 */

const IDS = Object.keys(GASES) as GasId[];
const T_LOG_MIN = -8;
const T_LOG_MAX = 9;
/** Where each name stands beside its point: dx, dy in px and the alignment. */
const NAME_AT = {
  air: { dx: -8, dy: 0, align: "right" },
  copper: { dx: 8, dy: 0, align: "left" },
  helium: { dx: 8, dy: 0, align: "left" },
  rubidium: { dx: 8, dy: 0, align: "left" },
  whiteDwarf: { dx: 0, dy: 15, align: "center" },
  sun: { dx: -8, dy: 0, align: "right" },
} as const satisfies Record<GasId, { dx: number; dy: number; align: "left" | "center" | "right" }>;

function scientific(value: number): string {
  const [mantissa, exponent] = value.toExponential(1).split("e");
  return `${mantissa} × ${powerOfTen(Number(exponent))}`;
}
const plain = (value: number) => (value >= 0.01 && value < 1000 ? String(Number(value.toPrecision(3))) : scientific(value));

/** The largest unit that leaves at least 1 in front of it. */
function withUnit(value: number, units: readonly (readonly [number, string])[]): string {
  const [size, name] = units.find(([s]) => value >= s * 0.9995) ?? units[units.length - 1];
  return `${Number((value / size).toPrecision(3))} ${name}`;
}
const formatLength = (m: number) => withUnit(m, [[1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"]]);
const formatTemperature = (T: number) =>
  T >= 1e4 ? `${scientific(T)} K` : withUnit(T, [[1, "K"], [1e-3, "mK"], [1e-6, "µK"], [1e-9, "nK"]]);

export function DegeneracyMapScene() {
  const { props: buttonsLink } = useFigureLinkTarget("gas", "scene");
  const t = useTranslations("scenes.degeneracyMap");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 330,
    fullView: "fill",
  });
  const [id, setId] = useState<GasId>("air");
  const [T, setT] = useState<number>(GASES.air.T);
  const gas = GASES[id];
  const degeneracy = degeneracyParameter(gas.n, T, gas.m);
  const verdict = degeneracy < 0.01 ? "holds" : degeneracy < 1 ? "strained" : "fails";

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 16,
    xMax: 37,
    yMin: -8.5,
    yMax: 9.7,
  };
  const place = (n: number, temperature: number) => ({
    x: plotX(plot, Math.log10(n)),
    y: plotY(plot, Math.log10(temperature)),
  });
  const edge = (logN: number) => plotY(plot, Math.log10(degeneracyTemperature(10 ** logN, gas.m)));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const now = place(gas.n, T);
    if (Math.hypot(x - now.x, y - now.y) < u(12)) return "temperature";
    if (IDS.some((i) => {
      const p = place(GASES[i].n, GASES[i].T);
      return Math.hypot(x - p.x, y - p.y) < u(12);
    })) return "gas";
    if (x < plot.left || x > plot.left + plot.width || y < plot.top || y > plot.top + plot.height) return null;
    const logN = 16 + ((x - plot.left) / plot.width) * 21;
    return Math.abs(y - edge(logN)) < u(10) ? "degeneracy" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const right = plot.left + plot.width;
    const bottom = plot.top + plot.height;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    // ---- The side where quantum statistics rules ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height);
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.purple, 0.12);
    ctx.beginPath();
    ctx.moveTo(plot.left, edge(16));
    ctx.lineTo(right, edge(37));
    ctx.lineTo(right, Math.max(bottom, edge(16)));
    ctx.lineTo(plot.left, Math.max(bottom, edge(16)));
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.purple;
    ctx.lineWidth = u(activeKey === "degeneracy" ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(plot.left, edge(16));
    ctx.lineTo(right, edge(37));
    ctx.stroke();
    ctx.restore();

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const e of [20, 25, 30, 35]) {
      const x = plotX(plot, e);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      ctx.beginPath();
      ctx.moveTo(x, plot.top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      drawLabel(ctx, powerOfTen(e), x, bottom + u(12), { ...small, align: "center" });
    }
    for (const e of [-6, -3, 0, 3, 6, 9]) {
      const y = plotY(plot, e);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      drawLabel(ctx, e === 0 ? "1" : powerOfTen(e), plot.left - u(6), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    drawLabel(ctx, "T (K)", plot.left, plot.top - u(13), { bounds, color: tokens.textDim, font: tokens.fontLabel });
    drawLabel(ctx, "n (1/m³)", right, bottom + u(29), { ...small, align: "right" });
    drawLabel(ctx, t("classical"), plot.left + u(6), plotY(plot, 8.2), { ...small, direction: "inherit" });
    drawLabel(ctx, t("quantum"), right - u(6), plotY(plot, -7.4), { ...small, align: "right", direction: "inherit" });
    drawLabel(ctx, "nλ³ = 1", plotX(plot, 22) - u(5), edge(22) - u(8), {
      ...small,
      color: tokens.purple,
      align: "right",
      baseline: "bottom",
    });

    // ---- The gases: bosons round, fermions square ----
    const mark = (p: { x: number; y: number }, kind: "bosons" | "fermions", color: string, r: number) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      if (kind === "bosons") ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      else ctx.rect(p.x - r * 0.9, p.y - r * 0.9, r * 1.8, r * 1.8);
      ctx.fill();
    };
    for (const i of IDS) {
      const other = GASES[i];
      const p = place(other.n, other.T);
      const color = tokens[other.kind === "bosons" ? "cyan" : "magenta"];
      ctx.globalAlpha = i === id ? 1 : 0.75;
      mark(p, other.kind, i === id && T !== other.T ? hexToRgba(color, 0.35) : color, u(4));
      const at = NAME_AT[i];
      drawLabel(ctx, t(i), p.x + u(at.dx), p.y + u(at.dy), {
        bounds,
        color: i === id ? tokens.textBright : tokens.textLabel,
        font: tokens.fontHudSmall,
        align: at.align,
        direction: "inherit",
      });
      ctx.globalAlpha = 1;
      if (activeKey === "gas") drawFocusRing(ctx, p.x, p.y, u(8), color, tokens.scale);
    }

    // ---- The chosen gas at the chosen temperature, density unchanged ----
    const home = place(gas.n, gas.T);
    const now = place(gas.n, T);
    const color = tokens[gas.kind === "bosons" ? "cyan" : "magenta"];
    ctx.strokeStyle = color;
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(home.x, home.y);
    ctx.lineTo(now.x, now.y);
    ctx.stroke();
    ctx.setLineDash([]);
    mark(now, gas.kind, color, u(5.5));
    drawFocusRing(ctx, now.x, now.y, u(activeKey === "temperature" ? 12 : 9), tokens.textBright, tokens.scale);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { gas: t(id) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("wavelength"), value: formatLength(thermalWavelength(T, gas.m)), guideKey: "wavelength" },
              { label: t("spacing"), value: formatLength(gas.n ** (-1 / 3)), guideKey: "spacing" },
              { label: "nλ³", value: plain(degeneracy), color: "var(--color-purple)", guideKey: "degeneracy" },
              { label: t("verdict"), value: t(verdict), guideKey: "verdict" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={Math.log10(T)}
            min={T_LOG_MIN}
            max={T_LOG_MAX}
            step={0.01}
            onChange={(v) => setT(10 ** v)}
            display={formatTemperature(T)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...buttonsLink}>
            {IDS.map((i) => (
              <Button
                key={i}
                active={i === id}
                onClick={() => {
                  setId(i);
                  setT(GASES[i].T);
                }}
              >
                {t(i)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
