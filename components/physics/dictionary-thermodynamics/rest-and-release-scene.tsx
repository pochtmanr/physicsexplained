"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  TRAP, jitterCurve, releaseCurve, restingGrain, trapLaw, trapNoise, trapState,
} from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

/** Metres per newton to µm/pN, metres to nm, seconds to ms. */
const PER_PN = 1e-6;
const NM = 1e9;
const MS = 1e3;
const WATCHED = 200;
const LAG = TRAP.every * TRAP.dt * MS;
const LAST = LAG * (TRAP.points - 1);
const TRACE_TICKS = ticks(0, WATCHED, 50);
const LAG_TICKS = ticks(0, 20, 5);
const X_TICKS = [-150, 0, 150].map((at) => ({ at, text: String(at).replace("-", "−") }));

/**
 * Fluctuation–dissipation theorem, dictionary figure: a grain in a light trap.
 * How its own jitter fades from memory, divided by kT, and how it comes back
 * after a push, divided by the push, are the same curve.
 */
export function RestAndReleaseScene() {
  const t = useTranslations("scenes.restAndRelease");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68, maxHeight: 460, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [stiffness, setStiffness] = useState<number>(TRAP.stiffness.start);
  const [viscosity, setViscosity] = useState<number>(TRAP.viscosity.start);
  const [temperature, setTemperature] = useState<number>(TRAP.temperature.start);
  const noise = useMemo(trapNoise, []);
  const { state, resting, jitter, release } = useMemo(() => {
    const s = trapState(stiffness, viscosity, temperature);
    const x = restingGrain(noise.rest, s);
    return {
      state: s,
      resting: x,
      jitter: jitterCurve(x, temperature).map((v) => v * PER_PN),
      release: releaseCurve(noise.released, s).map((v) => v * PER_PN),
    };
  }, [noise, stiffness, viscosity, temperature]);
  const law = (ms: number) => trapLaw(ms / MS, state) * PER_PN;

  const u = (n: number) => n * tokens.scale;
  const frame = { left: u(42), right: width - u(14) };
  const room = height - u(28 + 42 + 28 + 38);
  const trace: Plot = { ...frame, top: u(28), bottom: u(28) + room * 0.38, x: [0, WATCHED], y: [-230, 230] };
  const top = stiffness < 1.5 ? 1.2 : stiffness < 3 ? 0.6 : 0.4;
  const curves: Plot = { ...frame, top: trace.bottom + u(70), bottom: height - u(38), x: [-0.6, LAST + 0.6], y: [0, top] };
  const nearest = (x: number) => Math.min(TRAP.points - 1, Math.max(0, Math.round(fromX(curves, x) / LAG)));
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(trace, x, y)) return "rms";
    if (!inPlot(curves, x, y)) return null;
    const i = nearest(x);
    return Math.abs(y - toY(curves, jitter[i])) < Math.abs(y - toY(curves, release[i])) ? "jitter" : "release";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The resting grain ----
    drawAxes(ctx, tokens, trace, { bounds, xTicks: TRACE_TICKS, yTicks: X_TICKS, title: t("placeAxis"), xTitle: t("clockAxis") });
    const band = toY(trace, 0) - toY(trace, state.rms * NM);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "rms" ? 0.3 : 0.14);
    ctx.fillRect(trace.left, toY(trace, 0) - band, trace.right - trace.left, 2 * band);
    ctx.save();
    ctx.beginPath();
    ctx.rect(trace.left, trace.top, trace.right - trace.left, trace.bottom - trace.top);
    ctx.clip();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "rms" || activeKey === "jitter" ? 1.8 : 1.2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= WATCHED / MS / TRAP.dt; i++) ctx.lineTo(toX(trace, i * TRAP.dt * MS), toY(trace, resting[i] * NM));
    ctx.stroke();
    ctx.restore();

    // ---- The two experiments ----
    drawAxes(ctx, tokens, curves, {
      bounds, xTicks: LAG_TICKS, title: t("curveAxis"), xTitle: t("lagAxis"),
      yTicks: ticks(0, top, top / 2, (v) => (v === 0 ? "0" : v.toFixed(1))),
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "law" || activeKey === "fade" ? 2.6 : 1.4);
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) ctx.lineTo(toX(curves, (i / 120) * LAST), toY(curves, law((i / 120) * LAST)));
    ctx.stroke();
    if (state.fade * MS < LAST) {
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, toX(curves, state.fade * MS), toY(curves, law(state.fade * MS)), toX(curves, state.fade * MS), curves.bottom);
      ctx.setLineDash([]);
    }
    for (let i = 0; i < TRAP.points; i++) {
      const x = toX(curves, i * LAG);
      const d = u(activeKey === "release" ? 5 : 3.6);
      const y = toY(curves, release[i]);
      ctx.fillStyle = tokens.magenta;
      ctx.fillRect(x - d, y - d, 2 * d, 2 * d);
      hollowDot(ctx, x, Math.min(curves.bottom, toY(curves, jitter[i])), u(activeKey === "jitter" ? 6.5 : 5), tokens.cyan, "transparent", u(2));
    }
    if (pointer && inPlot(curves, pointer.x, pointer.y)) {
      const i = nearest(pointer.x);
      drawLabel(ctx, `${(i * LAG).toFixed(1)} ms: ${jitter[i].toFixed(3)} | ${release[i].toFixed(3)}`, curves.right, curves.top + u(8), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right",
      });
    }
  });

  const per = (v: number) => `${v.toFixed(3)} µm/pN`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("jitter"), value: per(jitter[0]), color: "var(--color-cyan)", guideKey: "jitter" },
            { label: t("release"), value: per(release[0]), color: "var(--color-magenta)", guideKey: "release" },
            { label: t("law"), value: per(law(0)), guideKey: "law" },
            { label: t("fade"), value: `${(state.fade * MS).toFixed(1)} ms`, guideKey: "fade" },
            { label: t("rms"), value: `${(state.rms * NM).toFixed(0)} nm`, guideKey: "rms" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("stiffness")} guideKey="stiffness" value={stiffness} min={TRAP.stiffness.min} max={TRAP.stiffness.max} step={0.5}
          onChange={setStiffness} display={`${stiffness.toFixed(1)} pN/µm`} />
        <SceneSlider label={t("viscosity")} guideKey="viscosity" value={viscosity} min={TRAP.viscosity.min} max={TRAP.viscosity.max} step={0.1}
          onChange={setViscosity} display={`${viscosity.toFixed(1)} mPa·s`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={TRAP.temperature.min} max={TRAP.temperature.max} step={1}
          onChange={setTemperature} display={`${temperature} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
