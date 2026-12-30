"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { BOLTZMANN_CONSTANT, ELECTRON_VOLT } from "@/lib/physics/constants";
import { scientific, significant } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { FERMI_STEP, fermiLevels, filledShare, stepWidth } from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { ticks } from "./m53-kit";

const { reach: REACH, states: STATES, temperature: KELVIN } = FERMI_STEP;
const E_TICKS = [-0.4, -0.2, 0, 0.2, 0.4];
const F_TICKS = ticks(0, 1, 0.5, (v) => (v === 0.5 ? "½" : String(v)));

const percent = (p: number) => (p === 0 ? "0%" : p < 1e-4 ? `${scientific(100 * p)} %` : p > 0.9999 && p < 1 ? "> 99.99%" : `${significant(100 * p, 3)}%`);

/**
 * Fermi–Dirac distribution, dictionary figure: states above and below the
 * chemical potential, filled at random with the right chance, beside the curve
 * of that chance. Heat softens the step.
 */
export function FermiStepScene() {
  const t = useTranslations("scenes.fermiStep");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 440, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [T, setT] = useState<number>(KELVIN.start);
  const [energy, setEnergy] = useState(0.1);
  const levels = useMemo(fermiLevels, []);
  const share = filledShare(energy, T);
  const wide = stepWidth(T);

  const u = (n: number) => n * tokens.scale;
  const rows = { top: u(30), bottom: height - u(40), y: [-REACH - 0.015, REACH + 0.015] as const };
  const split = u(46) + (width - u(46 + 14)) * 0.52;
  const boxes: Plot = { ...rows, left: u(46), right: split - u(10), x: [-0.7, STATES - 0.3] };
  const curve: Plot = { ...rows, left: split + u(10), right: width - u(14), x: [0, 1.06] };
  const eAt = (y: number) => rows.y[0] + ((rows.bottom - y) / (rows.bottom - rows.top)) * (rows.y[1] - rows.y[0]);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(boxes, x, y) && !inPlot(curve, x, y)) return null;
    if (Math.abs(y - toY(curve, energy)) < u(6)) return "share";
    if (Math.abs(eAt(y)) < wide / 2) return "width";
    return eAt(y) > 0 ? "share" : "empty";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    // ---- The band in which the share falls from 90 % to 10 % ----
    const half = toY(curve, 0) - toY(curve, Math.min(wide / 2, REACH));
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "width" || activeKey === "kT" ? 0.3 : 0.14);
    ctx.fillRect(boxes.left, toY(curve, 0) - half, curve.right - boxes.left, 2 * half);

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const e of E_TICKS) {
      ctx.strokeStyle = e === 0 ? tokens.axes : tokens.grid;
      strokeLine(ctx, boxes.left, toY(curve, e), curve.right, toY(curve, e));
      drawLabel(ctx, e === 0 ? "μ" : signed(e, 1), boxes.left - u(6), toY(curve, e), { ...small, align: "right", margin: 1 });
    }
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, curve.left, curve.top, curve.left, curve.bottom);
    strokeLine(ctx, curve.left, curve.bottom, curve.right, curve.bottom);
    for (const { at, text } of F_TICKS) {
      strokeLine(ctx, toX(curve, at), curve.bottom, toX(curve, at), curve.bottom + u(3));
      drawLabel(ctx, text, toX(curve, at), curve.bottom + u(11), { ...small, align: "center", margin: 1 });
    }
    drawLabel(ctx, t("energyAxis"), u(6), u(14), { ...small, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, t("statesAxis"), boxes.left, boxes.bottom + u(26), { ...small, direction: "inherit" });
    drawLabel(ctx, t("shareAxis"), curve.right, curve.bottom + u(26), { ...small, align: "right", direction: "inherit" });

    // ---- States, filled or not ----
    const step = Math.min((boxes.right - boxes.left) / STATES, (boxes.bottom - boxes.top) / levels.length);
    const r = Math.max(1, step * 0.34);
    for (const level of levels) {
      const p = filledShare(level.eV, T);
      const y = toY(boxes, level.eV);
      level.draws.forEach((draw, i) => {
        ctx.beginPath();
        ctx.arc(toX(boxes, i), y, r, 0, 2 * Math.PI);
        if (draw < p) {
          ctx.fillStyle = level.eV > 0 ? tokens.magenta : tokens.cyan;
          ctx.fill();
        } else {
          ctx.strokeStyle = hexToRgba(tokens.axes, 0.8);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    }

    // ---- The curve ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "share" ? 3.2 : 2.2);
    ctx.beginPath();
    for (let i = 0; i <= 800; i++) {
      const e = -REACH + (i / 800) * 2 * REACH;
      ctx.lineTo(toX(curve, filledShare(e, T)), toY(curve, e));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, boxes.left, toY(curve, energy), toX(curve, share), toY(curve, energy));
    strokeLine(ctx, toX(curve, share), toY(curve, energy), toX(curve, share), curve.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, toX(curve, share), toY(curve, energy), u(activeKey === "energy" || activeKey === "share" ? 6.5 : 5), tokens.textBright, tokens.bg1, u(2.2));
    if (pointer && inPlot(curve, pointer.x, pointer.y)) {
      const e = eAt(pointer.y);
      drawLabel(ctx, `${signed(e, 2)} eV: ${percent(filledShare(e, T))}`, curve.right, curve.top + u(8), {
        ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("share"), value: percent(share), guideKey: "share" },
            { label: t("empty"), value: percent(1 - share), guideKey: "empty" },
            { label: t("kT"), value: `${((BOLTZMANN_CONSTANT * T) / ELECTRON_VOLT).toFixed(4)} eV`, guideKey: "kT" },
            { label: t("width"), value: `${wide.toFixed(3)} eV`, color: "var(--color-amber)", guideKey: "width" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={KELVIN.min} max={KELVIN.max} step={KELVIN.step} onChange={setT} display={`${T} K`} />
        <SceneSlider label={t("energy")} guideKey="energy" value={energy} min={-0.35} max={0.35} step={0.01} onChange={(v) => setEnergy(Math.round(v * 100) / 100)}
          display={`${energy > 0 ? "+" : ""}${signed(energy, 2)} eV`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
