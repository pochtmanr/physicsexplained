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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { clipTo, drawLegend, strokePoints } from "@/components/physics/the-third-law/legend";
import { PLOT_MARGIN, drawDot, plotX, plotY, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { M_SUN, T_CMB, hawkingLuminosity, hawkingTemperature } from "@/lib/physics/relativity/hawking-radiation";
import { absorbedPower, ageAtSky, balanceMass, holeEntropyRate, holeLedger } from "@/lib/physics/thermodynamics/cosmic-entropy";
import { powerOfTen, scientific } from "./format";

/** Below this canvas width (at scale 1) the second graph stands under the first. */
const SIDE_BY_SIDE = 560;
/** Ends of the sliders and axes: powers of ten of solar masses, and of kelvin. */
const MASS = { low: -20, high: 11, step: 0.1 };
const SKY = { high: 1, low: -20, step: 0.1 };
/** Range of T_sky / T_hole in the ledger. */
const X_MAX = 1.6;
const X_STEPS = 80;

/**
 * FIG.32c — a black hole under a sky of black-body radiation. One graph shows
 * for which masses and sky temperatures the hole grows or shrinks, the other
 * that the total entropy rises in both cases.
 */
export function HawkingVersusCmbScene() {
  const t = useTranslations("scenes.hawkingVersusCmb");
  const { props: presetLink } = useFigureLinkTarget("preset", "scene");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 460, minHeight: 440, fullView: "fill" });
  const [logMass, setLogMass] = useState(0);
  const [logSky, setLogSky] = useState(Math.log10(T_CMB));

  const mass = 10 ** logMass * M_SUN;
  const sky = 10 ** logSky;
  const hole = hawkingTemperature(mass);
  const x = sky / hole;
  const balanced = Math.abs(x - 1) < 1e-6;
  const state = balanced ? "balanced" : x > 1 ? "grows" : "shrinks";

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const first = beside ? { width: width * 0.54, height } : { width, height: height * 0.53 };
  const map: Plot = {
    left: u(PLOT_MARGIN.left + 2),
    top: u(PLOT_MARGIN.top),
    width: first.width - u(PLOT_MARGIN.left + 2 + 12),
    height: first.height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    // The sky cools with time, so the axis runs from warm to cold.
    xMin: -SKY.high,
    xMax: -SKY.low,
    yMin: MASS.low,
    yMax: MASS.high,
  };
  const ledger: Plot = {
    left: (beside ? first.width : 0) + u(34),
    top: (beside ? 0 : first.height) + u(PLOT_MARGIN.top),
    width: (beside ? width - first.width : width) - u(34 + 14),
    height: (beside ? height : height - first.height) - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: X_MAX,
    yMin: -4,
    yMax: 6,
  };
  const inside = (p: Plot, px: number, py: number) =>
    px >= p.left && px <= p.left + p.width && py >= p.top && py <= p.top + p.height;
  /** Mass on the boundary, power of ten of solar masses, for a value of the horizontal axis. */
  const boundary = (coolness: number) => Math.log10(balanceMass(10 ** -coolness) / M_SUN);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (inside(map, px, py)) {
      const coolness = map.xMin! + ((px - map.left) / map.width) * (map.xMax - map.xMin!);
      if (Math.abs(plotY(map, boundary(coolness)) - py) < u(9)) return "balance";
      return "state";
    }
    return inside(ledger, px, py) ? "made" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const axes = (p: Plot) => {
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(p.left, p.top, p.left, p.top + p.height);
      line(p.left, p.top + p.height, p.left + p.width, p.top + p.height);
    };
    const title = (p: Plot, text: string) =>
      drawLabel(ctx, text, p.left, p.top - u(13), { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    const under = (p: Plot, text: string) =>
      drawLabel(ctx, text, p.left + p.width, p.top + p.height + u(29), { ...small, align: "right", direction: "inherit" });

    // ---- Map: mass against the temperature of the sky ----
    const [x0, x1] = [map.xMin!, map.xMax];
    clipTo(ctx, map, () => {
      ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "state" && state === "grows" ? 0.24 : 0.12);
      ctx.beginPath();
      ctx.moveTo(plotX(map, x0), plotY(map, boundary(x0)));
      ctx.lineTo(plotX(map, x1), plotY(map, boundary(x1)));
      ctx.lineTo(plotX(map, x1), map.top - u(200));
      ctx.lineTo(map.left, map.top - u(200));
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = activeKey === "balance" ? tokens.textBright : tokens.magenta;
      ctx.lineWidth = u(activeKey === "balance" ? 3 : 2);
      line(plotX(map, x0), plotY(map, boundary(x0)), plotX(map, x1), plotY(map, boundary(x1)));
    });
    ctx.lineWidth = 1;
    for (const power of [0, -5, -10, -15, -20]) {
      ctx.strokeStyle = tokens.grid;
      line(plotX(map, -power), map.top, plotX(map, -power), map.top + map.height);
      drawLabel(ctx, power === 0 ? "1" : powerOfTen(power), plotX(map, -power), map.top + map.height + u(12), { ...small, align: "center" });
    }
    for (const power of [-20, -10, 0, 10]) {
      ctx.strokeStyle = tokens.grid;
      line(map.left, plotY(map, power), map.left + map.width, plotY(map, power));
      drawLabel(ctx, power === 0 ? "1" : powerOfTen(power), map.left - u(6), plotY(map, power), { ...small, align: "right" });
    }
    axes(map);
    title(map, t("massAxis"));
    under(map, t("skyAxis"));
    ctx.strokeStyle = tokens.textLabel;
    ctx.setLineDash([u(4), u(4)]);
    const today = plotX(map, -Math.log10(T_CMB));
    line(today, map.top, today, map.top + map.height);
    ctx.setLineDash([]);
    drawLabel(ctx, t("today"), today + u(5), plotY(map, -18), { ...small, direction: "inherit" });
    drawLabel(ctx, t("growsArea"), plotX(map, 1.5), plotY(map, 7), { ...small, color: tokens.magenta, direction: "inherit" });
    drawLabel(ctx, t("shrinksArea"), map.left + map.width - u(6), plotY(map, -11), { ...small, color: tokens.amber, align: "right", direction: "inherit" });
    const px = plotX(map, -logSky);
    const py = plotY(map, logMass);
    drawDot(ctx, px, py, u(5), tokens.textBright);
    drawFocusRing(ctx, px, py, u(10), tokens.textBright, tokens.scale);

    // ---- Ledger: entropy made, against the ratio of the temperatures ----
    ctx.lineWidth = 1;
    for (const value of [-4, -2, 0, 2, 4, 6]) {
      ctx.strokeStyle = value === 0 ? tokens.axes : tokens.grid;
      line(ledger.left, plotY(ledger, value), ledger.left + ledger.width, plotY(ledger, value));
      drawLabel(ctx, value < 0 ? `−${-value}` : String(value), ledger.left - u(6), plotY(ledger, value), { ...small, align: "right" });
    }
    for (const value of [0, 0.5, 1, 1.5]) {
      ctx.strokeStyle = tokens.grid;
      line(plotX(ledger, value), ledger.top, plotX(ledger, value), ledger.top + ledger.height);
      drawLabel(ctx, String(value), plotX(ledger, value), ledger.top + ledger.height + u(12), { ...small, align: "center" });
    }
    axes(ledger);
    title(ledger, t("madeAxis"));
    under(ledger, t("ratioAxis"));
    const curve = (part: "hole" | "sky" | "total") =>
      Array.from({ length: X_STEPS + 1 }, (_, i) => {
        const at = (i / X_STEPS) * X_MAX;
        return { x: plotX(ledger, at), y: plotY(ledger, holeLedger(at)[part]) };
      });
    clipTo(ctx, ledger, () => {
      strokePoints(ctx, curve("hole"), tokens.magenta, u(1.75), [u(6), u(4)]);
      strokePoints(ctx, curve("sky"), tokens.amber, u(1.75), [u(2), u(3)]);
      strokePoints(ctx, curve("total"), tokens.mint, u(activeKey === "made" ? 3.5 : 2.5));
    });
    drawLegend(ctx, tokens, ledger, bounds, [
      { text: t("holePart"), color: tokens.magenta, dashed: true },
      { text: t("skyPart"), color: tokens.amber, dashed: true },
      { text: t("totalPart"), color: tokens.mint },
    ]);
    // Far from balance the point waits at the end of the axis, with an arrow.
    const at = Math.min(X_MAX, x);
    const lx = plotX(ledger, at);
    const ly = plotY(ledger, holeLedger(at).total);
    drawDot(ctx, lx, ly, u(5), tokens.textBright);
    if (x > X_MAX) drawLabel(ctx, `${scientific(x)} →`, lx - u(9), ly - u(12), { ...small, color: tokens.textBright, align: "right", plate: tokens.bg1, scale: tokens.scale });
    else drawFocusRing(ctx, lx, ly, u(10), tokens.textBright, tokens.scale);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("holeTemperature"), value: `${scientific(hole)} K`, color: "var(--color-magenta)", guideKey: "holeTemperature" },
              { label: t("in"), value: `${scientific(absorbedPower(mass, sky))} W`, guideKey: "in" },
              { label: t("out"), value: `${scientific(hawkingLuminosity(mass))} W`, guideKey: "out" },
              { label: t("state"), value: <span dir="auto">{t(state)}</span>, guideKey: "state" },
              { label: t("balance"), value: `${scientific(balanceMass(sky))} kg`, guideKey: "balance" },
              { label: t("made"), value: `${scientific(balanced ? 0 : holeEntropyRate(mass, sky))} J/K`, color: "var(--color-mint)", guideKey: "made" },
              { label: t("age"), value: <span dir="auto">{t("years", { n: scientific(ageAtSky(sky)) })}</span>, guideKey: "age" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={logMass}
            min={MASS.low}
            max={MASS.high}
            step={MASS.step}
            onChange={setLogMass}
            display={`${scientific(10 ** logMass)} M☉`}
          />
          <SceneSlider
            label={t("sky")}
            guideKey="sky"
            value={-logSky}
            min={-SKY.high}
            max={-SKY.low}
            step={SKY.step}
            onChange={(value) => setLogSky(-value)}
            display={`${scientific(sky)} K`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...presetLink}>
            <Button onClick={() => setLogSky(Math.log10(T_CMB))}>{t("skyToday")}</Button>
            <Button
              onClick={() => {
                // Balance by the sky; a hole too hot for the axis is met at its warm end by its mass.
                const wanted = Math.log10(hole);
                if (wanted <= SKY.high && wanted >= SKY.low) setLogSky(wanted);
                else {
                  setLogSky(SKY.high);
                  setLogMass(Math.log10(balanceMass(10 ** SKY.high) / M_SUN));
                }
              }}
            >
              {t("makeBalance")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
