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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  dot,
  drawPvAxes,
  drawStateGuides,
  pvFrame,
  strokePath,
  traceUnder,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { MONATOMIC } from "@/lib/physics/thermodynamics/calorimetry";
import { expansionResult, type ExpansionKind } from "@/lib/physics/thermodynamics/dictionary-reservoir";
import { GAS_T, START } from "@/lib/physics/thermodynamics/pv-paths";
import { adiabaticCurve, isothermalCurve } from "@/lib/physics/thermodynamics/pv-plot";

const V_MAX = 0.042;
const P_MAX = 300_000;
const VOLUME = { min: 15, max: 40, start: 25 };
/** End of the entropy scale, J/K. */
const DS_MAX = 14;

const signed = (v: number, digits = 2) => {
  const text = Math.abs(v).toFixed(digits);
  return Number(text) === 0 ? "0" : `${v > 0 ? "+" : "−"}${text}`;
};

/**
 * Free expansion, dictionary figure: one mole of ideal gas goes from 10 L to a
 * chosen volume in three ways. A free expansion ends in the same state as the
 * isothermal one, with no curve between, no work and more entropy in the world.
 */
export function ThreeExpansionsScene() {
  const t = useTranslations("scenes.threeExpansions");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 380,
    minHeight: 370,
    initialWidth: 600,
    fullView: "fill",
  });
  const [kind, setKind] = useState<ExpansionKind>("free");
  const [litres, setLitres] = useState(VOLUME.start);
  const V2 = litres / 1000;
  const result = expansionResult(kind, GAS_T, START.V, V2);

  // ── Layout: the diagram, and the entropy bars beside or below it ──
  const u = (n: number) => n * tokens.scale;
  const narrow = width < u(520);
  const plotRight = narrow ? width - u(14) : width * 0.62;
  const plotBottom = narrow ? height * 0.58 : height - u(28);
  const frame = pvFrame({ left: u(40), top: u(28), width: plotRight - u(40), height: plotBottom - u(28) }, V_MAX, P_MAX);
  const bars = {
    left: narrow ? u(40) : plotRight + u(48),
    right: width - u(10),
    top: narrow ? plotBottom + u(56) : u(28),
    bottom: height - u(24),
  };
  const barY = (s: number) => (bars.top + bars.bottom) / 2 - (s / DS_MAX) * ((bars.bottom - bars.top) / 2);
  const slot = (bars.right - bars.left) / 3;
  const color = { free: tokens.amber, isothermal: tokens.cyan, adiabatic: tokens.blue }[kind];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= bars.left && x <= bars.right && y >= bars.top - u(6) && y <= height) {
      return (["gas", "around", "total"] as const)[Math.min(2, Math.floor((x - bars.left) / slot))];
    }
    if (!frame.inside(x, y)) return null;
    if (Math.hypot(x - frame.x(V2), y - frame.y(result.P)) < u(11)) return "temperature";
    const V = frame.V(x);
    if (kind === "free" || V < START.V || V > V2) return null;
    const gamma = kind === "adiabatic" ? MONATOMIC.gamma : 1;
    return frame.P(y) < START.P * Math.pow(START.V / V, gamma) ? "work" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const on = (key: string) => activeKey === key;

    drawPvAxes(ctx, tokens, frame, bounds);
    const isotherm = isothermalCurve(START, V2, 80);
    const adiabat = adiabaticCurve(START, V2, MONATOMIC.gamma, 80);
    if (kind !== "free") {
      traceUnder(ctx, frame, kind === "isothermal" ? isotherm : adiabat);
      ctx.fillStyle = hexToRgba(color, on("work") ? 0.36 : 0.18);
      ctx.fill();
    }
    const path = (points: typeof isotherm, own: ExpansionKind, c: string) => {
      const chosen = kind === own;
      ctx.strokeStyle = hexToRgba(c, chosen ? 1 : 0.45);
      ctx.lineWidth = u(chosen ? 3 : 1.25);
      ctx.setLineDash(chosen ? [] : [u(4), u(4)]);
      strokePath(ctx, frame, points);
      ctx.setLineDash([]);
    };
    path(isotherm, "isothermal", tokens.cyan);
    path(adiabat, "adiabatic", tokens.blue);
    const end = { x: frame.x(V2), y: frame.y(result.P) };
    dot(ctx, frame.x(START.V), frame.y(START.P), u(5.5), tokens.textBright);
    dot(ctx, end.x, end.y, u(5.5), color);
    if (on("temperature")) drawFocusRing(ctx, end.x, end.y, u(10), color, tokens.scale);
    const tag = { bounds, font: tokens.fontLabel, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, `${GAS_T} K`, frame.x(START.V) + u(12), frame.y(START.P) - u(6), { ...tag, color: tokens.textBright });
    drawLabel(ctx, `${result.T.toFixed(0)} K`, Math.min(end.x + u(4), frame.left + frame.width - u(44)), end.y - u(18), {
      ...tag,
      color,
    });
    if (kind === "free") {
      drawLabel(ctx, t("noPath"), frame.x(0.0175) + u(6), frame.y(215_000), { ...tag, color, direction: "inherit" });
    }
    drawStateGuides(ctx, tokens, frame, pointer, bounds);

    // ── Entropy changes ──
    drawLabel(ctx, t("entropyAxis"), narrow ? bars.left : bars.left - u(30), bars.top - u(13), { ...small, direction: "inherit" });
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const s of [-10, 10]) {
      ctx.moveTo(bars.left, barY(s));
      ctx.lineTo(bars.right, barY(s));
    }
    ctx.stroke();
    for (const s of [-10, 0, 10]) {
      drawLabel(ctx, signed(s, 0), bars.left - u(6), barY(s), { ...small, align: "right" });
    }
    const values = [
      { key: "gas", v: result.dsGas, c: color },
      { key: "around", v: result.dsAround, c: tokens.textDim },
      { key: "total", v: result.dsGas + result.dsAround, c: tokens.mint },
    ] as const;
    values.forEach((b, i) => {
      const x = bars.left + (i + 0.5) * slot;
      const w = slot * 0.46;
      const y = barY(b.v);
      ctx.fillStyle = hexToRgba(b.c, on(b.key) ? 0.9 : 0.55);
      ctx.fillRect(x - w / 2, Math.min(y, barY(0)), w, Math.max(u(2), Math.abs(y - barY(0))));
      drawLabel(ctx, t(`bars.${b.key}`), x, bars.bottom + u(12), { ...small, align: "center", direction: "inherit" });
    });
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(bars.left, barY(0));
    ctx.lineTo(bars.right, barY(0));
    ctx.stroke();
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
              { label: t("work"), value: `${Math.round(result.W)} J`, guideKey: "work" },
              { label: t("heat"), value: `${Math.round(result.Q)} J`, guideKey: "heat" },
              { label: t("temperature"), value: `${result.T.toFixed(0)} K`, guideKey: "temperature" },
              { label: t("dsGas"), value: `${signed(result.dsGas)} J/K`, guideKey: "gas" },
              { label: t("dsAround"), value: `${signed(result.dsAround)} J/K`, guideKey: "around" },
              {
                label: t("dsTotal"),
                value: `${signed(result.dsGas + result.dsAround)} J/K`,
                color: "var(--color-mint)",
                guideKey: "total",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="kind"
            label={t("kind")}
            options={[
              { key: "free", label: t("free") },
              { key: "isothermal", label: t("isothermal") },
              { key: "adiabatic", label: t("adiabatic") },
            ]}
            value={kind}
            onChange={setKind}
          />
          <SceneSlider
            label={t("volume")}
            guideKey="volume"
            value={litres}
            min={VOLUME.min}
            max={VOLUME.max}
            step={1}
            onChange={setLitres}
            display={`${litres} L`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
