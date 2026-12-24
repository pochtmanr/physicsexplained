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
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { energyDensity, energyStored, parallelPlateCapacitance } from "@/lib/physics/capacitance";
import { formatSi } from "@/lib/physics/format-si";
import { ModeRow } from "@/components/physics/capacitor-mode-row";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 340;
/** Plate area, m². */
const AREA = 0.01;
/** Gap range, mm, and the largest voltage, V. */
const D_MIN = 0.5;
const D_MAX = 3;
const V_MAX = 20;
/** Energy density at which the shading is full: 20 V across 0.5 mm. */
const U_FULL = energyDensity(V_MAX / (D_MIN * 1e-3));

type Mode = "battery" | "isolated";

/**
 * FIG.05c — the gap of a 100 cm² capacitor, shaded by the field's energy
 * density ½ε₀E². Adding up u over the gap's volume gives the same energy as
 * ½CV². With the battery attached, widening the gap weakens the field; cut
 * loose, the charge is fixed, the field stays the same and the energy grows
 * with the volume — the work done pulling the plates apart.
 */
export function EnergyDensityScene() {
  const t = useTranslations("scenes.energyDensity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mode, setMode] = useState<Mode>("battery");
  const [voltage, setVoltage] = useState(10);
  const [gapMm, setGapMm] = useState(1);
  const [charge, setCharge] = useState(0); // C, held while isolated

  const d = gapMm * 1e-3;
  const C = parallelPlateCapacitance(AREA, d);
  const V = mode === "battery" ? voltage : charge / C;
  const E = V / d;
  const u = energyDensity(E);
  const U = u * AREA * d;
  const halfCV2 = energyStored(C, V);

  const isolate = (m: Mode) => {
    if (m === "isolated" && mode === "battery") setCharge(C * voltage);
    if (m === "battery" && mode === "isolated") setVoltage(Math.min(V_MAX, Math.max(0, Math.round(V))));
    setMode(m);
  };

  // ---- Layout ----
  const scale = tokens.scale;
  const px = (n: number) => n * scale;
  const cx = width / 2;
  const cy = height / 2;
  const plateW = width * 0.62;
  const left = cx - plateW / 2;
  const gapPx = px(16) + ((gapMm - D_MIN) / (D_MAX - D_MIN)) * (height * 0.62 - px(16));
  const plateT = px(14);
  const topY = cy - gapPx / 2 - plateT;
  const botY = cy + gapPx / 2;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const inX = x >= left && x <= left + plateW;
    if (inX && y > topY + plateT && y < botY) return "shading";
    if (Math.abs(x - (left + plateW + px(18))) <= px(12) && y > topY && y < botY + plateT) return "gap";
    if (inX && (Math.abs(y - topY - plateT / 2) <= plateT / 2 + px(3) || Math.abs(y - botY - plateT / 2) <= plateT / 2 + px(3))) return "plates";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    const share = Math.min(1, u / U_FULL);
    if (share > 0) {
      ctx.fillStyle = hexToRgba(tokens.amber, (on("shading") || on("density") || on("energy") ? 0.18 : 0.06) + 0.62 * share);
      ctx.fillRect(left, topY + plateT, plateW, gapPx);
    }

    const nField = Math.max(4, Math.round(plateW / px(30)));
    const color = hexToRgba(tokens.cyan, 0.25 + 0.7 * Math.min(1, E / (V_MAX / (D_MIN * 1e-3))));
    for (let i = 0; i < nField; i++) {
      const x = left + ((i + 0.5) / nField) * plateW;
      if (E > 0) drawArrow(ctx, x, topY + plateT + px(2), x, botY - px(2), color, on("field") ? px(1.8) : px(1.2), px(5));
    }
    // Plates, marked with their signs. The number of marks is fixed: here they show the sign only.
    ctx.font = tokens.fontLabel;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const [y, c, sign] of [[topY, tokens.red, "+"], [botY, tokens.blue, "−"]] as const) {
      ctx.fillStyle = hexToRgba(c, on("plates") ? 0.5 : 0.28);
      ctx.strokeStyle = c;
      ctx.lineWidth = px(1.2);
      ctx.fillRect(left, y, plateW, plateT);
      ctx.strokeRect(left, y, plateW, plateT);
      if (E > 0) {
        ctx.fillStyle = tokens.textBright;
        for (let i = 0; i < 5; i++) ctx.fillText(sign, left + ((i + 0.5) / 5) * plateW, y + plateT / 2);
      }
    }
    ctx.textBaseline = "alphabetic";

    // Gap bracket
    const bx = left + plateW + px(18);
    const gapColor = on("gap") ? tokens.amber : tokens.textDim;
    ctx.strokeStyle = gapColor;
    ctx.lineWidth = px(1.2);
    ctx.beginPath();
    ctx.moveTo(bx - px(4), topY + plateT);
    ctx.lineTo(bx + px(4), topY + plateT);
    ctx.moveTo(bx, topY + plateT);
    ctx.lineTo(bx, botY);
    ctx.moveTo(bx - px(4), botY);
    ctx.lineTo(bx + px(4), botY);
    ctx.stroke();
    drawLabel(ctx, "d", bx + px(8), cy, { bounds, color: gapColor, font: tokens.fontLabel, align: "left", scale });
    drawLabel(ctx, mode === "battery" ? `${t("mode")}: ${voltage} V` : t("cut"), cx, px(12), {
      bounds, color: on("mode") || on("voltage") || on("voltageOut") ? tokens.textBright : tokens.textDim,
      font: tokens.fontLabel, align: "center", scale,
    });
  });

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
              { label: "V", value: `${V.toFixed(1)} V`, guideKey: "voltageOut" },
              { label: "E", value: formatSi(E, "V/m"), color: "var(--color-cyan)", guideKey: "field" },
              { label: "u", value: formatSi(u, "J/m³"), color: "var(--color-amber)", guideKey: "density" },
              { label: "u·A·d", value: formatSi(U, "J"), color: "var(--color-amber)", guideKey: "energy" },
              { label: "½CV²", value: formatSi(halfCV2, "J"), guideKey: "check" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow guideKey="mode" label={t("mode")} value={mode} onChange={isolate}
            options={[
              { value: "battery", label: t("modes.battery") },
              { value: "isolated", label: t("modes.isolated") },
            ]} />
          {mode === "battery" && (
            <SceneSlider label="V" ariaLabel={t("voltage")} guideKey="voltage" value={voltage} min={0} max={V_MAX} step={1}
              onChange={setVoltage} display={`${voltage} V`} />
          )}
          <SceneSlider label="d" ariaLabel={t("gap")} guideKey="gap" value={gapMm} min={D_MIN} max={D_MAX} step={0.1}
            onChange={setGapMm} display={`${gapMm.toFixed(1)} mm`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
