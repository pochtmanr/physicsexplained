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
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { barometer } from "@/lib/physics/atmospheric-pressure";
import { P_ATM } from "@/lib/physics/fluids";

/** Tube above the mercury in the dish, m. */
const TUBE = 1;
/** Drawn part of the world, m from the point where the tube meets the dish. */
const VIEW = { left: 0.24, right: 0.84, up: 1.06, down: 0.14 };
/** Half the width of the glass and of the bore, m (drawn wider than a real tube). */
const GLASS = 0.026;
const BORE = 0.018;
/** Height of the air arrows at one atmosphere, m. */
const ARROW = 0.2;
const MAX_TILT = 50;
/** Air pressures to jump to, hPa. */
const PLACES = [
  ["seaLevel", 1013],
  ["typhoon", 870],
  ["everest", 337],
] as const;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Torricelli's barometer. The air pressing on the open dish holds up a column
 * of mercury in a closed tube. Leaning the tube lengthens the column but not
 * its height, until the tube is too low to leave an empty space.
 */
export function BarometerScene() {
  const t = useTranslations("scenes.barometer");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [hpa, setHpa] = useState(1013);
  const [tilt, setTilt] = useState(0);

  const angle = (tilt * Math.PI) / 180;
  const pressure = hpa * 100;
  const s = barometer(pressure, angle, TUBE);
  const full = s.gap < 1e-9;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const roomW = width - u(56);
  const roomH = height - u(18);
  const k = Math.min(roomW / (VIEW.left + VIEW.right), roomH / (VIEW.up + VIEW.down));
  const x0 = u(48) + VIEW.left * k + (roomW - (VIEW.left + VIEW.right) * k) / 2;
  const y0 = u(10) + VIEW.up * k + (roomH - (VIEW.up + VIEW.down) * k) / 2;
  const rulerX = x0 - VIEW.left * k;
  const levelY = y0 - s.height * k;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const dx = px - x0;
    const dy = py - y0;
    const along = dx * Math.sin(angle) - dy * Math.cos(angle);
    const across = dx * Math.cos(angle) + dy * Math.sin(angle);
    if (Math.abs(across) <= GLASS * k + u(6) && along > 0 && along <= TUBE * k + u(6)) {
      return along > s.length * k ? "top" : "length";
    }
    if (px <= rulerX + u(8) || (Math.abs(py - levelY) <= u(8) && dx < 0)) return "height";
    if (Math.abs(dx) <= 0.18 * k && dy <= u(6) && dy >= -0.25 * k) return "pressure";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const mercury = hexToRgba(tokens.textDim, 0.55);
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
      plate: tokens.bg,
      scale: tokens.scale,
    } as const;

    // ---- Ruler ----
    ctx.strokeStyle = on("height") ? tokens.amber : tokens.axes;
    ctx.lineWidth = on("height") ? u(1.5) : 1;
    line(rulerX, y0, rulerX, y0 - k);
    for (let cm = 0; cm <= 100; cm += 10) {
      const y = y0 - (cm / 100) * k;
      const labelled = cm % 20 === 0;
      line(rulerX, y, rulerX - u(labelled ? 5 : 3), y);
      if (labelled) {
        drawLabel(ctx, cm === 100 ? "100 cm" : String(cm), rulerX - u(7), y, { ...small, align: "right", margin: 0 });
      }
    }

    // ---- Dish ----
    ctx.fillStyle = mercury;
    ctx.fillRect(x0 - 0.17 * k, y0, 0.34 * k, 0.09 * k);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(x0 - 0.17 * k, y0 - 0.025 * k);
    ctx.lineTo(x0 - 0.17 * k, y0 + 0.09 * k);
    ctx.lineTo(x0 + 0.17 * k, y0 + 0.09 * k);
    ctx.lineTo(x0 + 0.17 * k, y0 - 0.025 * k);
    ctx.stroke();

    // ---- Air on the open mercury ----
    const push = ARROW * k * (pressure / P_ATM);
    // The third arrow is left out once the leaning tube would cross it
    const arrows = [-0.13, -0.075, 0.13].filter(
      (x) => x < 0 || (push / k) * Math.tan(angle) + GLASS / Math.cos(angle) < x - 0.02,
    );
    for (const x of arrows) {
      drawArrow(ctx, x0 + x * k, y0 - push, x0 + x * k, y0 - u(1), tokens.cyan, u(on("pressure") ? 3 : 2), u(7));
    }
    drawLabel(ctx, t("air"), x0 - 0.1025 * k, y0 - push - u(9), { ...prose, color: tokens.cyan, align: "center" });

    // ---- Height of the column ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("height") ? 2 : 1.25);
    ctx.setLineDash([u(4), u(4)]);
    line(rulerX, levelY, x0 + s.length * Math.sin(angle) * k, levelY);
    ctx.setLineDash([]);

    // ---- Tube ----
    const path = (half: number, end: number) => {
      const r = half * k;
      ctx.beginPath();
      ctx.moveTo(-r, 0.05 * k);
      ctx.lineTo(-r, -end * k + r);
      ctx.arc(0, -end * k + r, r, Math.PI, 0);
      ctx.lineTo(r, 0.05 * k);
    };
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(angle);
    path(GLASS, TUBE + GLASS - BORE);
    ctx.fillStyle = tokens.bg;
    ctx.fill();
    ctx.strokeStyle = on("top") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("top") ? 2 : 1.25);
    ctx.stroke();
    path(BORE, TUBE);
    ctx.clip();
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    // The free surface is level however the tube leans
    ctx.fillStyle = on("length") ? tokens.textBright : tokens.textDim;
    ctx.fillRect(0, full ? 0 : levelY, width, height);
    ctx.restore();

    if (!full) {
      const mid = (s.length + TUBE) / 2;
      const beside = GLASS / Math.cos(angle) + 0.02;
      const mx = x0 + mid * Math.sin(angle) * k;
      const right = tilt < 25;
      const centre = y0 - mid * Math.cos(angle) * k;
      // Beside the dashed height line, the label stays clear above it
      const my = right ? centre : Math.min(centre, levelY - u(13));
      drawLabel(ctx, t("empty"), mx + (right ? beside : -beside) * k, my, {
        ...prose,
        color: on("top") ? tokens.cyan : tokens.textDim,
        align: right ? "left" : "right",
      });
    }

    if (on("tilt") && tilt > 0) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(3), u(3)]);
      line(x0, y0, x0, y0 - 0.5 * k);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(x0, y0, 0.42 * k, -Math.PI / 2, -Math.PI / 2 + angle);
      ctx.stroke();
      drawLabel(ctx, `θ = ${tilt}°`, x0 + 0.5 * Math.sin(angle / 2) * k, y0 - 0.5 * Math.cos(angle / 2) * k, {
        bounds,
        color: tokens.cyan,
        font: tokens.fontLabel,
        align: "center",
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
              {
                label: t("height"),
                value: `${(s.height * 100).toFixed(1)} cm`,
                color: "var(--color-amber)",
                guideKey: "height",
              },
              { label: t("length"), value: `${(s.length * 100).toFixed(1)} cm`, guideKey: "length" },
              { label: t("top"), value: `${(s.topPressure / 100).toFixed(0)} hPa`, guideKey: "top" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pressure")}
            guideKey="pressure"
            value={hpa}
            min={300}
            max={1090}
            step={1}
            onChange={setHpa}
            display={`${hpa} hPa`}
          />
          <SceneSlider
            label={t("tilt")}
            guideKey="tilt"
            value={tilt}
            min={0}
            max={MAX_TILT}
            step={1}
            onChange={setTilt}
            display={`${tilt}°`}
          />
          <LinkedRow guideKey="places">
            {PLACES.map(([key, value]) => (
              <Button key={key} active={hpa === value} aria-pressed={hpa === value} onClick={() => setHpa(value)}>
                {t(`places.${key}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
