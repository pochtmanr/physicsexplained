"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawChargeGlyph, drawFocusRing, drawLabel,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  FigureFrame, TWO_PART_SIZE, drawGraphFrame, inBox, plotOn, sample, segment, trace, twoParts,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { coulombMagnitude } from "@/lib/physics/coulomb";
import { pointChargePotential } from "@/lib/physics/electric-potential";
import { formatSi } from "@/lib/physics/format-si";
import { chargeEnergy } from "@/lib/physics/potential-and-permittivity";

const SOURCE = 5e-9;
const NEAR = 0.1;
const FAR = 1;
const Y_MAX = 950;
type Sign = "plus" | "minus";

const signed = (v: number, digits = 0) => (Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v).toFixed(digits).replace("-", "−");

/**
 * One source charge and one test charge. V belongs to the place and does not
 * change with the test charge; U = qV does, and turns over with its sign.
 * With q in nC, U in nJ has the same number as q·V in volts, so both curves
 * share one axis. A still drawing.
 */
export function TestChargePotentialScene() {
  const t = useTranslations("scenes.testChargePotential");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [source, setSource] = useState<Sign>("plus");
  const [charge, setCharge] = useState(2); // nC
  const [r, setR] = useState(0.3);

  const Q = source === "plus" ? SOURCE : -SOURCE;
  const potential = (x: number) => pointChargePotential(Q, x);
  const energy = (x: number) => chargeEnergy(charge * 1e-9, potential(x)) * 1e9; // nJ
  const v = potential(r);
  const w = energy(r);
  const force = coulombMagnitude(Q, charge * 1e-9, r);
  const away = Q * charge > 0;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { beside, picture, graph } = twoParts(width, height, scale, beside0(width, height, scale) ? 0.46 : 0.3);
  const plot = plotOn(graph, bounds, [0, FAR], [-Y_MAX, Y_MAX]);
  // The drawing shares the distance axis of the graph when it stands above it.
  const lineX = beside ? { from: picture.left + u(24), to: picture.right - u(16) } : { from: graph.left, to: graph.right };
  const lineY = (picture.top + picture.bottom) / 2;
  const toLine = (x: number) => lineX.from + (x / FAR) * (lineX.to - lineX.from);
  const testX = toLine(r);
  // At the nearest distance the two discs must not overlap on a narrow canvas.
  const fit = Math.min(1, (toLine(NEAR) - lineX.from) / u(27));
  const radius = u(11) * fit;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) {
      const at = ((x - graph.left) / (graph.right - graph.left)) * FAR;
      if (at < NEAR) return null;
      return Math.abs(y - plot.toY(energy(at))) < Math.abs(y - plot.toY(potential(at))) ? "energy" : "potential";
    }
    if (Math.hypot(x - testX, y - lineY) <= radius + u(6)) return "charge";
    if (Math.hypot(x - lineX.from, y - lineY) <= radius + u(8)) return "source";
    if (Math.abs(y - lineY) <= u(12) && x > lineX.from) return "force";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;

    // ---- The two charges ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    segment(ctx, lineX.from, lineY, lineX.to, lineY);
    ctx.setLineDash([]);
    drawChargeGlyph(ctx, tokens, lineX.from, lineY, u(14) * fit, Q, u(1.75));
    drawChargeGlyph(ctx, tokens, testX, lineY, radius, charge, u(1.5));
    drawLabel(ctx, "r", (lineX.from + testX) / 2, lineY + u(24), {
      bounds, color: tokens.textLabel, font: tokens.fontLabel, align: "center",
    });
    if (charge !== 0) {
      const length = u(on("force") ? 38 : 32);
      const room = away ? 1 : -1;
      const y = lineY - u(22);
      // Only the direction counts, so the arrow may shift to stay on the canvas.
      const from = Math.min(testX, width - u(6) - (away ? length : 0));
      drawArrow(ctx, from, y, from + room * length, y, tokens.magenta, u(on("force") ? 3.5 : 2.25), u(8));
    }
    if (on("charge")) drawFocusRing(ctx, testX, lineY, radius + u(5), tokens.cyan, scale);
    if (on("source")) drawFocusRing(ctx, lineX.from, lineY, u(20), tokens.cyan, scale);

    // ---- V and U against distance ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], step: 0.2 },
      y: { ticks: [-800, -400, 0, 400, 800], step: 400 },
      xUnit: " m",
      yText: (n) => signed(n),
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    segment(ctx, graph.left, plot.toY(0), graph.right, plot.toY(0));
    trace(ctx, sample(potential, NEAR, FAR, 120), plot.toX, plot.toY, tokens.cyan, u(on("potential") ? 3.5 : 2.25));
    trace(ctx, sample(energy, NEAR, FAR, 120), plot.toX, plot.toY, tokens.amber, u(on("energy") ? 3.5 : 2.25), [u(7), u(4)]);
    if (pointer && inBox(graph, pointer.x, pointer.y) && (on("energy") || on("potential"))) {
      const at = ((pointer.x - graph.left) / (graph.right - graph.left)) * FAR;
      const f = on("energy") ? energy : potential;
      drawMeasurement(ctx, tokens, plot, {
        x: at, y: f(at), xText: at.toFixed(2), yText: signed(f(at)), color: on("energy") ? tokens.amber : tokens.cyan,
      });
    } else {
      drawDot(ctx, plot.toX(r), plot.toY(v), u(5), tokens.cyan);
      drawDot(ctx, plot.toX(r), plot.toY(w), u(4), tokens.amber);
      if (on("distance")) drawFocusRing(ctx, plot.toX(r), plot.toY(v), u(11), tokens.cyan, scale);
    }
    const name = { bounds, font: tokens.fontLabel, plate: tokens.bg1, scale } as const;
    drawLabel(ctx, "V", plot.toX(0.93), plot.toY(potential(0.93)) - u(13), { ...name, color: tokens.cyan, align: "center" });
    drawLabel(ctx, "U", plot.toX(0.8), plot.toY(energy(0.8)) + u(w >= v ? -13 : 13), { ...name, color: tokens.amber, align: "center" });
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("potential"), value: `${signed(v)} V`, color: "var(--color-cyan)", guideKey: "potential" },
            { label: t("energy"), value: `${signed(w)} nJ`, color: "var(--color-amber)", guideKey: "energy" },
            {
              label: t("force"),
              value: charge === 0 ? "0 N" : `${formatSi(force, "N")}, ${t(away ? "away" : "towards")}`,
              color: "var(--color-magenta)",
              guideKey: "force",
            },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="source"
          value={source}
          options={[{ id: "plus", label: t("sourcePlus") }, { id: "minus", label: t("sourceMinus") }]}
          onChange={setSource}
        />
        <SceneSlider label={t("charge")} guideKey="charge" value={charge} min={-2} max={2} step={0.1} onChange={setCharge} display={`${signed(charge, 1)} nC`} />
        <SceneSlider label={t("distance")} guideKey="distance" value={r} min={NEAR} max={FAR} step={0.01} onChange={setR} display={`${r.toFixed(2)} m`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}

/** Whether `twoParts` will place the graph beside the drawing. */
function beside0(width: number, height: number, scale: number): boolean {
  return width > 820 * scale && width > 1.7 * height;
}
