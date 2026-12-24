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
import { energyStored, parallelPlateCapacitance } from "@/lib/physics/capacitance";
import { AIR_BREAKDOWN_FIELD } from "@/lib/physics/sharp-conductor";
import { formatSi } from "@/lib/physics/format-si";
import { ModeRow } from "@/components/physics/capacitor-mode-row";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 340;
/** Slider ranges: area in cm², gap in mm. */
const A_MIN = 10;
const A_MAX = 400;
const D_MIN = 0.1;
const D_MAX = 5;
const V_MIN = 1;
const V_MAX = 100;
/** One + or − mark stands for this much charge, as long as the marks fit. */
const COULOMB_PER_MARK = 160e-12;

type Mode = "battery" | "isolated";

/**
 * FIG.05a — a parallel-plate capacitor, side on. With the battery connected the
 * voltage is fixed and the charge Q = CV follows C = κε₀A/d; disconnected, the
 * charge is fixed and the voltage V = Q/C follows. The drawing's sizes are not
 * to scale; the number of + and − marks follows the charge until they fill the
 * plate.
 */
export function ParallelPlateCapacitorScene() {
  const t = useTranslations("scenes.parallelPlateCapacitor");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [areaCm2, setAreaCm2] = useState(100);
  const [gapMm, setGapMm] = useState(1);
  const [kappa, setKappa] = useState(1);
  const [voltage, setVoltage] = useState(9);
  const [mode, setMode] = useState<Mode>("battery");
  const [heldCharge, setHeldCharge] = useState(0); // C, while disconnected

  const A = areaCm2 * 1e-4;
  const d = gapMm * 1e-3;
  const C = parallelPlateCapacitance(A, d, kappa);
  const V = mode === "battery" ? voltage : heldCharge / C;
  const Q = C * V;
  const U = energyStored(C, V);
  const E = V / d;
  const ofBreakdown = E / AIR_BREAKDOWN_FIELD;

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    if (next === "isolated") setHeldCharge(Q);
    else setVoltage(Math.min(V_MAX, Math.max(V_MIN, Math.round(V))));
    setMode(next);
  };

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const cx = width / 2;
  const cy = height / 2;
  const side = (Math.sqrt(areaCm2) - Math.sqrt(A_MIN)) / (Math.sqrt(A_MAX) - Math.sqrt(A_MIN));
  const plateW = width * (0.25 + 0.5 * side);
  const gapPx = u(36) + ((gapMm - D_MIN) / (D_MAX - D_MIN)) * (height * 0.58 - u(36));
  const plateT = u(14);
  const left = cx - plateW / 2;
  const topY = cy - gapPx / 2 - plateT; // top edge of the top plate
  const botY = cy + gapPx / 2; // top edge of the bottom plate
  const marks = Math.max(1, Math.min(Math.floor(plateW / u(9)), Math.round(Q / COULOMB_PER_MARK)));
  const bound = Math.round(marks * (1 - 1 / kappa));

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    const inX = px >= left - near && px <= left + plateW + near;
    if (inX && Math.abs(py - (topY + plateT / 2)) <= plateT / 2 + u(3)) return "plates";
    if (inX && Math.abs(py - (botY + plateT / 2)) <= plateT / 2 + u(3)) return "plates";
    if (inX && bound > 0 && ((py > topY + plateT && py < topY + plateT + u(15)) || (py < botY && py > botY - u(15)))) return "bound";
    if (inX && py > topY + plateT && py < botY) return kappa > 1.01 ? "dielectric" : "field";
    if (Math.abs(px - (left + plateW + u(18))) <= near * 1.5 && py > topY && py < botY + plateT) return "gap";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    // Dielectric slab
    if (kappa > 1.01) {
      const share = Math.min(1, (kappa - 1) / 9);
      ctx.fillStyle = hexToRgba(tokens.amber, (on("dielectric") || on("bound") ? 0.28 : 0.12) + 0.12 * share);
      ctx.fillRect(left, topY + plateT, plateW, gapPx);
      // Bound charges on its faces: − next to the + plate, + next to the − plate.
      ctx.font = tokens.fontLabel;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < bound; i++) {
        const x = left + ((i + 0.5) / bound) * plateW;
        ctx.fillStyle = hexToRgba(tokens.blue, on("bound") ? 1 : 0.8);
        ctx.fillText("−", x, topY + plateT + u(7));
        ctx.fillStyle = hexToRgba(tokens.red, on("bound") ? 1 : 0.8);
        ctx.fillText("+", x, botY - u(7));
      }
    }

    // The field's direction, from + to −, as sparse arrows clear of the bound marks
    const inset = u(bound > 0 ? 14 : 3);
    const nField = Math.max(3, Math.round(plateW / u(34)));
    const fieldColor = hexToRgba(tokens.cyan, on("field") || on("efield") ? 0.95 : 0.5);
    for (let i = 0; i < nField; i++) {
      const x = left + ((i + 0.5) / nField) * plateW;
      const from = topY + plateT + inset;
      const to = botY - inset;
      drawArrow(ctx, x, from, x, to, fieldColor, on("field") || on("efield") ? u(1.8) : u(1.2), Math.min(u(6), (to - from) * 0.7));
    }

    // Plates
    for (const [y, color] of [[topY, tokens.red], [botY, tokens.blue]] as const) {
      ctx.fillStyle = hexToRgba(color, on("plates") || on("area") ? 0.5 : 0.28);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.2);
      ctx.fillRect(left, y, plateW, plateT);
      ctx.strokeRect(left, y, plateW, plateT);
    }
    // The charge on each plate, one mark per COULOMB_PER_MARK
    ctx.font = on("charge") ? tokens.fontHudLarge : tokens.fontLabel;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = tokens.textBright;
    for (let i = 0; i < marks; i++) {
      const x = left + ((i + 0.5) / marks) * plateW;
      ctx.fillText("+", x, topY + plateT / 2);
      ctx.fillText("−", x, botY + plateT / 2);
    }
    ctx.textBaseline = "alphabetic";

    // Gap bracket
    const bx = left + plateW + u(18);
    const gapColor = on("gap") || on("gapSlider") ? tokens.amber : tokens.textDim;
    ctx.strokeStyle = gapColor;
    ctx.lineWidth = u(1.2);
    ctx.beginPath();
    ctx.moveTo(bx - u(4), topY + plateT);
    ctx.lineTo(bx + u(4), topY + plateT);
    ctx.moveTo(bx, topY + plateT);
    ctx.lineTo(bx, botY);
    ctx.moveTo(bx - u(4), botY);
    ctx.lineTo(bx + u(4), botY);
    ctx.stroke();
    drawLabel(ctx, "d", bx + u(8), cy, { bounds, color: gapColor, font: tokens.fontLabel, align: "left", scale });
    drawLabel(ctx, "A", left - u(10), topY + plateT / 2, {
      bounds, color: on("area") ? tokens.textBright : tokens.textDim, font: tokens.fontLabel, align: "right", scale,
    });
    drawLabel(ctx, mode === "battery" ? `${t("mode")}: ${voltage} V` : t("cut"), cx, u(12), {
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
              { label: "V", value: formatSi(V, "V"), guideKey: "voltageOut" },
              { label: "C", value: formatSi(C, "F"), color: "var(--color-amber)", guideKey: "capacitance" },
              { label: "Q", value: formatSi(Q, "C"), color: "var(--color-red)", guideKey: "charge" },
              { label: "U", value: formatSi(U, "J"), guideKey: "energy" },
              {
                label: "E",
                value: `${formatSi(E, "V/m")} · ${(ofBreakdown * 100).toFixed(ofBreakdown < 0.1 ? 2 : 0)}%`,
                color: ofBreakdown > 1 ? "var(--color-red)" : "var(--color-cyan)",
                guideKey: "efield",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow guideKey="mode" label={t("mode")} value={mode} onChange={switchMode}
            options={[
              { value: "battery", label: t("modes.battery") },
              { value: "isolated", label: t("modes.isolated") },
            ]} />
          <SceneSlider label="A" ariaLabel={t("area")} guideKey="area" value={areaCm2} min={A_MIN} max={A_MAX} step={5}
            onChange={setAreaCm2} display={`${areaCm2} cm²`} />
          <SceneSlider label="d" ariaLabel={t("gap")} guideKey="gapSlider" value={gapMm} min={D_MIN} max={D_MAX} step={0.05}
            onChange={setGapMm} display={`${gapMm.toFixed(2)} mm`} />
          <SceneSlider label="κ" ariaLabel={t("kappa")} guideKey="kappa" value={kappa} min={1} max={10} step={0.1}
            onChange={setKappa} display={kappa.toFixed(1)} />
          {mode === "battery" && (
            <SceneSlider label="V" ariaLabel={t("voltage")} guideKey="voltage" value={voltage} min={V_MIN} max={V_MAX} step={1}
              onChange={setVoltage} display={`${voltage} V`} />
          )}
        </SceneControlGroup>
      </div>
    </div>
  );
}
