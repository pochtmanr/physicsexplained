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
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CARBON_ATOM_MASS,
  COMPTON_WAVELENGTH,
  MO_K_ALPHA,
  comptonShift,
  comptonShiftForMass,
  fractionalShift,
} from "@/lib/physics/quantum/compton-quantum";

type Axis = "theta" | "cosine";

const LAMBDA_C_PM = COMPTON_WAVELENGTH * 1e12;
const Y_MAX = 5.4; // pm, a little above 2λ_C = 4.85 pm

/** The axis toggle, wired to its guide entry like a slider. */
function AxisToggle({ axis, onChange, labels }: { axis: Axis; onChange: (a: Axis) => void; labels: Record<Axis, string> }) {
  const { props } = useFigureLinkTarget("axis", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      <Button active={axis === "theta"} onClick={() => onChange("theta")}>
        {labels.theta}
      </Button>
      <Button active={axis === "cosine"} onClick={() => onChange("cosine")}>
        {labels.cosine}
      </Button>
    </div>
  );
}

/**
 * FIG.03c — the Compton shift against angle. Δλ = λ_C(1 − cos θ) plotted
 * against θ or against 1 − cos θ (a straight line of slope λ_C). The cursor
 * sits at the chosen θ. A second curve, hugging the axis, is the shift for
 * scattering off a whole carbon atom. The incident wavelength only changes
 * the fractional shift readout: the curve does not move. Computed values
 * only; no historical data are overlaid.
 */
export function ComptonShiftGraphScene() {
  const t = useTranslations("scenes.comptonShiftGraph");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [thetaDeg, setThetaDeg] = useState(90);
  const [lambdaPm, setLambdaPm] = useState(MO_K_ALPHA * 1e12);
  const [axis, setAxis] = useState<Axis>("theta");

  const theta = (thetaDeg * Math.PI) / 180;
  const shiftPm = comptonShift(theta) * 1e12;
  const atomPm = comptonShiftForMass(theta, CARBON_ATOM_MASS) * 1e12;
  const frac = fractionalShift(lambdaPm * 1e-12, theta);

  const u = (n: number) => n * tokens.scale;
  const gx = u(54);
  const gy = u(26);
  const gw = width - gx - u(20);
  const gh = height - gy - u(44);
  const xMax = axis === "theta" ? 180 : 2;
  const xOf = (thDeg: number) => (axis === "theta" ? thDeg : 1 - Math.cos((thDeg * Math.PI) / 180));
  const toPx = (xv: number, yPm: number) => ({
    x: gx + (xv / xMax) * gw,
    y: gy + gh - (yPm / Y_MAX) * gh,
  });

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx || px > gx + gw || py < gy || py > gy + gh) return null;
    const frac01 = (px - gx) / gw;
    const thDeg =
      axis === "theta" ? frac01 * 180 : (Math.acos(Math.max(-1, Math.min(1, 1 - frac01 * 2))) * 180) / Math.PI;
    const curveY = toPx(0, comptonShift((thDeg * Math.PI) / 180) * 1e12).y;
    if (Math.abs(py - (gy + gh)) < u(8)) return "atomShift";
    if (Math.abs(py - curveY) < u(14)) return "shift";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // Grid and ticks
    const { ticks: yTicks, step: yStep } = niceTicks(0, Y_MAX, gh > u(200) ? 5 : 4);
    const xTicks = axis === "theta" ? [0, 30, 60, 90, 120, 150, 180] : [0, 0.5, 1, 1.5, 2];
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const yt of yTicks) {
      if (yt === 0) continue;
      const p = toPx(0, yt);
      ctx.moveTo(gx, p.y);
      ctx.lineTo(gx + gw, p.y);
    }
    for (const xt of xTicks) {
      if (xt === 0) continue;
      const p = toPx(xt, 0);
      ctx.moveTo(p.x, gy);
      ctx.lineTo(p.x, gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Reference levels λ_C and 2λ_C
    ctx.setLineDash([u(3), u(4)]);
    ctx.strokeStyle = tokens.axes;
    for (const lv of [LAMBDA_C_PM, 2 * LAMBDA_C_PM]) {
      const p = toPx(0, lv);
      ctx.beginPath();
      ctx.moveTo(gx, p.y);
      ctx.lineTo(gx + gw, p.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Shift for a free electron
    const focusCurve = key === "shift";
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(focusCurve ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const p = toPx(xOf(i), comptonShift((i * Math.PI) / 180) * 1e12);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Shift for a whole carbon atom: indistinguishable from zero at this scale.
    const focusAtom = key === "atomShift";
    ctx.strokeStyle = focusAtom ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(focusAtom ? 2.5 : 1.5);
    ctx.beginPath();
    for (let i = 0; i <= 180; i += 2) {
      const p = toPx(xOf(i), comptonShiftForMass((i * Math.PI) / 180, CARBON_ATOM_MASS) * 1e12);
      if (i === 0) ctx.moveTo(p.x, p.y - u(1));
      else ctx.lineTo(p.x, p.y - u(1));
    }
    ctx.stroke();

    // Cursor at the chosen θ
    const cur = toPx(xOf(thetaDeg), shiftPm);
    const angleFocus = key === "angle";
    ctx.strokeStyle = angleFocus ? tokens.textBright : tokens.axes;
    ctx.lineWidth = angleFocus ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cur.x, gy + gh);
    ctx.lineTo(cur.x, cur.y);
    ctx.lineTo(gx, cur.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(cur.x, cur.y, u(5), 0, Math.PI * 2);
    ctx.fill();

    // Labels after curves
    for (const yt of yTicks) {
      drawLabel(ctx, formatTick(yt, yStep), gx - u(6), toPx(0, yt).y, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    for (const xt of xTicks) {
      drawLabel(ctx, axis === "theta" ? `${xt}°` : String(xt), toPx(xt, 0).x, gy + gh + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "Δλ (pm)", gx, gy - u(12), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, axis === "theta" ? "θ" : "1 − cos θ", gx + gw, gy + gh + u(30), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, "λ_C", gx + u(6), toPx(0, LAMBDA_C_PM).y - u(9), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });
    drawLabel(ctx, "2λ_C", gx + u(6), toPx(0, 2 * LAMBDA_C_PM).y - u(9), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });
    drawLabel(ctx, t("atomCurve"), gx + gw - u(4), gy + gh - u(12), {
      bounds,
      color: focusAtom ? tokens.textBright : tokens.textDim,
      align: "right",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Measurement guidelines while the pointer is on the plot
    const p = hover.pointer;
    if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
      const f01 = (p.x - gx) / gw;
      const thDeg =
        axis === "theta" ? f01 * 180 : (Math.acos(Math.max(-1, Math.min(1, 1 - f01 * 2))) * 180) / Math.PI;
      const val = comptonShift((thDeg * Math.PI) / 180) * 1e12;
      const at = toPx(xOf(thDeg), val);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, at.y);
      ctx.lineTo(at.x, at.y);
      ctx.lineTo(at.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, `${val.toFixed(2)} pm`, gx + u(4), at.y - u(10), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      drawLabel(ctx, `${thDeg.toFixed(0)}°`, at.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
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
              { label: "Δλ", value: `${shiftPm.toFixed(3)} pm`, color: "var(--color-magenta)", guideKey: "shift" },
              { label: "Δλ/λ", value: `${(frac * 100).toFixed(2)} %`, guideKey: "fractional" },
              { label: t("atomShift"), value: atomPm === 0 ? "0 pm" : `${atomPm.toExponential(1)} pm`, guideKey: "atomShift" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="θ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={thetaDeg}
            min={0}
            max={180}
            step={1}
            onChange={setThetaDeg}
            display={`${thetaDeg}°`}
          />
          <SceneSlider
            label="λ"
            ariaLabel={t("wavelength")}
            guideKey="wavelength"
            value={lambdaPm}
            min={5}
            max={120}
            step={0.1}
            onChange={setLambdaPm}
            display={`${lambdaPm.toFixed(1)} pm`}
          />
          <AxisToggle axis={axis} onChange={setAxis} labels={{ theta: t("axisTheta"), cosine: t("axisCosine") }} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
