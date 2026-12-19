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
  formatTick,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  getPhotoMetal,
  photocurrentFraction,
  photonEnergyEvFromFrequency,
  stoppingVoltage,
  thresholdFrequency,
  wavelengthFromFrequency,
} from "@/lib/physics/quantum/photoelectric";
import { LinkRow } from "./link-row";

/** Collector voltage range, V. */
const V_LO = -4;
const V_HI = 4;
/**
 * Least top of the current axis, in units of beam 1's saturation at full power.
 * The axis grows when a lower-frequency beam 2 (more photons per watt) plateaus higher.
 */
const I_HI_MIN = 1.25;
/** The cathode is sodium throughout. */
const METAL = getPhotoMetal("na");

type Mode = "intensity" | "frequency";

interface Curve {
  /** 10¹⁴ Hz */
  nu: number;
  /** Beam power, % of full. */
  power: number;
  /** Stopping voltage, V; null below threshold. */
  vs: number | null;
  /** Saturation current on the plot's scale. */
  sat: number;
}

/**
 * FIG.02c — photocurrent against collector voltage. Two beams, compared at
 * the same frequency (different power) or at the same power (different
 * frequency). The cutoff −V_s is exact; the rise to saturation is a smooth
 * schematic. Saturation is proportional to the number of photons per second,
 * P/hν, with the fraction that free a collected electron held fixed.
 */
export function PhotocurrentCurvesScene() {
  const t = useTranslations("scenes.photocurrentCurves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [mode, setMode] = useState<Mode>("intensity");
  const [nu1, setNu1] = useState(8); // 10¹⁴ Hz
  const [power1, setPower1] = useState(100); // %
  const [power2, setPower2] = useState(50); // % (intensity mode)
  const [nu2, setNu2] = useState(11); // 10¹⁴ Hz (frequency mode)

  const nu0 = thresholdFrequency(METAL.workFunctionEv) / 1e14;
  const makeCurve = (nu: number, power: number): Curve => {
    const e = photonEnergyEvFromFrequency(nu * 1e14);
    const emits = nu > nu0;
    // Photon rate ∝ P/ν, normalised to curve 1 at full power and frequency nu1.
    const sat = emits ? (power / 100) * (nu1 / nu) : 0;
    return { nu, power, vs: emits ? stoppingVoltage(e, METAL.workFunctionEv) : null, sat };
  };
  const c1 = makeCurve(nu1, power1);
  const c2 = mode === "intensity" ? makeCurve(nu1, power2) : makeCurve(nu2, power1);
  const curves = [c1, c2] as const;
  const I_HI = Math.max(I_HI_MIN, 1.12 * Math.max(c1.sat, c2.sat));
  const iAt = (c: Curve, v: number) => (c.vs === null ? 0 : c.sat * photocurrentFraction(v, c.vs));

  const u = (n: number) => n * tokens.scale;
  const padL = u(40);
  const padR = u(16);
  const padT = u(18);
  const padB = u(34);
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const toX = (v: number) => padL + ((v - V_LO) / (V_HI - V_LO)) * plotW;
  const toY = (i: number) => padT + plotH - (i / I_HI) * plotH;
  const fromX = (px: number) => V_LO + ((px - padL) / plotW) * (V_HI - V_LO);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    for (const [k, c] of curves.entries()) {
      if (c.vs !== null && Math.hypot(px - toX(-c.vs), py - toY(0)) <= reach) return k === 0 ? "cutoff1" : "cutoff2";
    }
    if (px < padL || px > padL + plotW || py < padT || py > padT + plotH) return null;
    const v = fromX(px);
    for (const [k, c] of curves.entries()) {
      if (c.vs !== null && Math.abs(py - toY(iAt(c, v))) <= reach) return k === 0 ? "saturation1" : "saturation2";
    }
    return null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const x0 = padL;
    const x1 = padL + plotW;
    const yTop = padT;
    const yBot = padT + plotH;
    const colors = [tokens.cyan, tokens.amber];

    const { ticks: vTicks, step: vStep } = niceTicks(V_LO, V_HI, plotW > u(420) ? 8 : 4);
    const { ticks: iTicks, step: iStep } = niceTicks(0, I_HI, plotH > u(200) ? 5 : 3);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tk of vTicks) {
      if (tk === 0 || tk <= V_LO || tk >= V_HI) continue;
      ctx.moveTo(toX(tk), yTop);
      ctx.lineTo(toX(tk), yBot);
    }
    for (const tk of iTicks) {
      if (tk <= 0 || tk > I_HI) continue;
      ctx.moveTo(x0, toY(tk));
      ctx.lineTo(x1, toY(tk));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(x0, yBot);
    ctx.lineTo(x1, yBot);
    ctx.moveTo(toX(0), yTop);
    ctx.lineTo(toX(0), yBot);
    ctx.stroke();
    drawLabel(ctx, t("retarding"), (x0 + toX(0)) / 2, yTop + u(4), {
      bounds, color: tokens.textLabel, align: "center", baseline: "top", font: tokens.fontHudSmall, direction: "inherit",
    });
    drawLabel(ctx, t("accelerating"), (toX(0) + x1) / 2, yTop + u(4), {
      bounds, color: tokens.textLabel, align: "center", baseline: "top", font: tokens.fontHudSmall, direction: "inherit",
    });

    const focus =
      activeKey === "cutoff1" || activeKey === "saturation1" ? 0 : activeKey === "cutoff2" || activeKey === "saturation2" ? 1 : null;

    curves.forEach((c, k) => {
      const color = colors[k];
      ctx.strokeStyle = color;
      ctx.globalAlpha = focus !== null && focus !== k ? 0.35 : 1;
      ctx.lineWidth = u(focus === k ? 3 : 2);
      if (k === 1) ctx.setLineDash([u(6), u(4)]);
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const v = V_LO + ((V_HI - V_LO) * i) / 200;
        const y = toY(iAt(c, v));
        if (i === 0) ctx.moveTo(toX(v), y);
        else ctx.lineTo(toX(v), y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      if (c.vs !== null) {
        const cx = toX(-c.vs);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx, yBot, u(4), 0, Math.PI * 2);
        ctx.fill();
        if (activeKey === (k === 0 ? "cutoff1" : "cutoff2")) {
          drawFocusRing(ctx, cx, yBot, u(9), color, tokens.scale);
          drawLabel(ctx, `−Vₛ = −${c.vs.toFixed(2)} V`, cx, yBot - u(16), {
            bounds, color, align: "center", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale,
          });
        }
        if (activeKey === (k === 0 ? "saturation1" : "saturation2")) {
          ctx.strokeStyle = color;
          ctx.lineWidth = u(1.5);
          ctx.setLineDash([u(2), u(3)]);
          ctx.beginPath();
          ctx.moveTo(x0, toY(c.sat));
          ctx.lineTo(x1, toY(c.sat));
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      // Curve name at its plateau.
      drawLabel(ctx, k === 0 ? "1" : "2", x1 - u(6), toY(c.sat) - u(9), {
        bounds, color, align: "right", font: tokens.fontHudLarge, plate: tokens.bg, scale: tokens.scale,
      });
    });

    for (const tk of vTicks) {
      if (tk < V_LO || tk > V_HI) continue;
      drawLabel(ctx, formatTick(tk, vStep), toX(tk), yBot + u(9), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    for (const tk of iTicks) {
      if (tk < 0 || tk > I_HI) continue;
      drawLabel(ctx, formatTick(tk, iStep), x0 - u(6), toY(tk), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, t("axisV"), x1, yBot + u(24), { bounds, color: tokens.textDim, align: "right", font: tokens.fontLabel });
    drawLabel(ctx, t("axisI"), x0 + u(6), yTop + u(22), { bounds, color: tokens.textDim, font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });

    // Measurement guidelines on whichever curve is nearer the pointer.
    if (pointer && pointer.x >= x0 && pointer.x <= x1 && pointer.y >= yTop && pointer.y <= yBot) {
      const v = fromX(pointer.x);
      const k = Math.abs(toY(iAt(c1, v)) - pointer.y) <= Math.abs(toY(iAt(c2, v)) - pointer.y) ? 0 : 1;
      const c = curves[k];
      const i = iAt(c, v);
      const px = toX(v);
      const py = toY(i);
      const color = colors[k];
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x0, py);
      ctx.lineTo(px, py);
      ctx.lineTo(px, yBot);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(px, py, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, i.toFixed(2), x0 - u(4), py, { bounds, color, align: "right", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, `${v.toFixed(2)} V`, px, yBot - u(3), { bounds, color: tokens.textBright, align: "center", baseline: "bottom", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
    }
    // Curves are rebuilt from the state each render; listing the state is enough.
  }, [tokens, width, height, mode, nu1, nu2, power1, power2, activeKey, pointer, t]);

  const cutoff = (c: Curve) => (c.vs === null ? t("noEmission") : `−${c.vs.toFixed(2)} V`);
  const freqDisplay = (v: number) => `${v.toFixed(2)} × 10¹⁴ Hz · ${wavelengthFromFrequency(v * 1e14).toFixed(0)} nm`;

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
          <SceneReadout
            items={[
              { label: t("cutoff1"), value: cutoff(c1), color: "var(--color-cyan)", guideKey: "cutoff1" },
              { label: t("cutoff2"), value: cutoff(c2), color: "var(--color-amber)", guideKey: "cutoff2" },
              { label: t("saturation1"), value: c1.sat.toFixed(2), color: "var(--color-cyan)", guideKey: "saturation1" },
              { label: t("saturation2"), value: c2.sat.toFixed(2), color: "var(--color-amber)", guideKey: "saturation2" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkRow guideKey="mode">
            <Button active={mode === "intensity"} onClick={() => setMode("intensity")}>
              {t("modeIntensity")}
            </Button>
            <Button active={mode === "frequency"} onClick={() => setMode("frequency")}>
              {t("modeFrequency")}
            </Button>
          </LinkRow>
          <SceneSlider
            label={<>ν<sub>1</sub></>}
            ariaLabel={t("frequency")}
            guideKey="frequency"
            value={nu1}
            min={5}
            max={15}
            step={0.05}
            onChange={setNu1}
            display={freqDisplay(nu1)}
          />
          <SceneSlider
            label={<>P<sub>1</sub></>}
            ariaLabel={t("power")}
            guideKey="power"
            value={power1}
            min={10}
            max={100}
            step={5}
            onChange={setPower1}
            display={`${power1} %`}
          />
          {mode === "intensity" ? (
            <SceneSlider
              label={<>P<sub>2</sub></>}
              ariaLabel={t("second")}
              guideKey="second"
              value={power2}
              min={10}
              max={100}
              step={5}
              onChange={setPower2}
              display={`${power2} %`}
            />
          ) : (
            <SceneSlider
              label={<>ν<sub>2</sub></>}
              ariaLabel={t("second")}
              guideKey="second"
              value={nu2}
              min={5}
              max={15}
              step={0.05}
              onChange={setNu2}
              display={freqDisplay(nu2)}
            />
          )}
        </SceneControlGroup>
      </div>
    </div>
  );
}
