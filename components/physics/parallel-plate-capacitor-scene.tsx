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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { energyStored, parallelPlateCapacitance } from "@/lib/physics/capacitance";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 340;
/** Air breaks down at about this field, V/m. */
const BREAKDOWN = 3e6;
/** Slider ranges: area in cm², gap in mm. */
const A_MIN = 10;
const A_MAX = 400;
const D_MIN = 0.1;
const D_MAX = 5;
/** Charge marks drawn per picocoulomb, capped. */
const MARKS_PER_PC = 0.025;

/**
 * FIG.05a — a parallel-plate capacitor, side on, kept at a fixed voltage by a
 * battery. Area, gap, dielectric constant and voltage set C = κε₀A/d, the
 * charge Q = CV on the plates and the energy ½CV². The drawing's sizes are
 * not to scale; the number of + and − marks follows the charge.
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

  const A = areaCm2 * 1e-4;
  const d = gapMm * 1e-3;
  const C = parallelPlateCapacitance(A, d, kappa);
  const Q = C * voltage;
  const U = energyStored(C, voltage);
  const E = voltage / d;

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const cx = width / 2;
  const cy = height / 2;
  const side = (Math.sqrt(areaCm2) - Math.sqrt(A_MIN)) / (Math.sqrt(A_MAX) - Math.sqrt(A_MIN));
  const plateW = width * (0.25 + 0.5 * side);
  const gapPx = u(14) + ((gapMm - D_MIN) / (D_MAX - D_MIN)) * (height * 0.58 - u(14));
  const plateT = u(6);
  const left = cx - plateW / 2;
  const topY = cy - gapPx / 2 - plateT; // top edge of the top plate
  const botY = cy + gapPx / 2; // top edge of the bottom plate
  const marks = Math.max(2, Math.min(60, Math.round(Q * 1e12 * MARKS_PER_PC)));

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    const inX = px >= left - near && px <= left + plateW + near;
    if (inX && Math.abs(py - (topY + plateT / 2)) <= plateT + near) return "plates";
    if (inX && Math.abs(py - (botY + plateT / 2)) <= plateT + near) return "plates";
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
      const bound = Math.max(1, Math.round(marks * (1 - 1 / kappa)));
      ctx.font = tokens.fontLabel;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < bound; i++) {
        const x = left + ((i + 0.5) / bound) * plateW;
        ctx.fillStyle = hexToRgba(tokens.blue, on("bound") ? 1 : 0.6);
        ctx.fillText("−", x, topY + plateT + u(7));
        ctx.fillStyle = hexToRgba(tokens.red, on("bound") ? 1 : 0.6);
        ctx.fillText("+", x, botY - u(7));
      }
    }

    // Field lines from + to −, sparse, as arrows
    const nField = Math.max(3, Math.round(plateW / u(34)));
    const fieldColor = hexToRgba(tokens.cyan, on("field") || on("efield") ? 0.95 : 0.5);
    for (let i = 0; i < nField; i++) {
      const x = left + ((i + 0.5) / nField) * plateW;
      if (gapPx > u(22)) {
        drawArrow(ctx, x, topY + plateT + u(3), x, botY - u(3), fieldColor, on("field") ? u(1.8) : u(1.2), u(6));
      }
    }

    // Plates
    for (const [y, color] of [[topY, tokens.red], [botY, tokens.blue]] as const) {
      ctx.fillStyle = hexToRgba(color, on("plates") ? 0.6 : 0.4);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.2);
      ctx.fillRect(left, y, plateW, plateT);
      ctx.strokeRect(left, y, plateW, plateT);
    }
    // Free charge on the inner faces
    ctx.font = tokens.fontHudLarge;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const chargeLit = on("charges") || on("charge");
    for (let i = 0; i < marks; i++) {
      const x = left + ((i + 0.5) / marks) * plateW;
      ctx.fillStyle = hexToRgba(tokens.red, chargeLit ? 1 : 0.85);
      ctx.fillText("+", x, topY - u(8));
      ctx.fillStyle = hexToRgba(tokens.blue, chargeLit ? 1 : 0.85);
      ctx.fillText("−", x, botY + plateT + u(9));
    }
    ctx.textBaseline = "alphabetic";

    // Gap bracket
    const bx = left + plateW + u(18);
    ctx.strokeStyle = on("gap") ? tokens.amber : tokens.textDim;
    ctx.lineWidth = u(1.2);
    ctx.beginPath();
    ctx.moveTo(bx - u(4), topY + plateT);
    ctx.lineTo(bx + u(4), topY + plateT);
    ctx.moveTo(bx, topY + plateT);
    ctx.lineTo(bx, botY);
    ctx.moveTo(bx - u(4), botY);
    ctx.lineTo(bx + u(4), botY);
    ctx.stroke();
    drawLabel(ctx, "d", bx + u(8), cy + u(4), {
      bounds, color: on("gap") ? tokens.amber : tokens.textDim, font: tokens.fontLabel, align: "left", scale,
    });
    drawLabel(ctx, "A", left - u(10), topY + plateT / 2 + u(4), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "right", scale,
    });
    if (on("plates")) drawFocusRing(ctx, left, topY + plateT / 2, u(8), tokens.cyan, scale);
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
              { label: "C", value: formatSi(C, "F"), color: "var(--color-amber)", guideKey: "capacitance" },
              { label: "Q", value: formatSi(Q, "C"), color: "var(--color-red)", guideKey: "charge" },
              { label: "U", value: formatSi(U, "J"), guideKey: "energy" },
              {
                label: "E",
                value: `${formatSi(E, "V/m")} · ${((E / BREAKDOWN) * 100).toFixed(E / BREAKDOWN < 0.1 ? 2 : 0)}%`,
                color: E > BREAKDOWN ? "var(--color-red)" : "var(--color-cyan)",
                guideKey: "efield",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="A" ariaLabel={t("area")} guideKey="area" value={areaCm2} min={A_MIN} max={A_MAX} step={5}
            onChange={setAreaCm2} display={`${areaCm2} cm²`} />
          <SceneSlider label="d" ariaLabel={t("gap")} guideKey="gapSlider" value={gapMm} min={D_MIN} max={D_MAX} step={0.05}
            onChange={setGapMm} display={`${gapMm.toFixed(2)} mm`} />
          <SceneSlider label="κ" ariaLabel={t("kappa")} guideKey="kappa" value={kappa} min={1} max={10} step={0.1}
            onChange={setKappa} display={kappa.toFixed(1)} />
          <SceneSlider label="V" ariaLabel={t("voltage")} guideKey="voltage" value={voltage} min={1} max={100} step={1}
            onChange={setVoltage} display={`${voltage} V`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
