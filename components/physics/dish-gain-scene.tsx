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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow, dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import {
  DISHES,
  dishBeamwidth,
  dishEffectiveArea,
  dishGain,
  toDecibels,
  wavelengthOf,
} from "@/lib/physics/electromagnetism/antenna-beam";

const GHZ = 1e9;
const D_MIN = 0.5;
const D_MAX = 70;
const F_MIN = 1;
const F_MAX = 40;
const F_TICKS = [1, 2, 5, 10, 20, 40];
const DB_TICKS = [0, 20, 40, 60, 80];

/** Three figures at most, for values from hundredths to thousands. */
const short = (v: number) => (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3));

/** A dish and its beam beside a graph of its gain against frequency. */
export function DishGainScene() {
  const t = useTranslations("scenes.dishGain");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.9,
    maxHeight: 400,
    minHeight: 360,
    initialWidth: 640,
    fullView: "fill",
  });
  const [diameter, setDiameter] = useState(DISHES[1].diameter);
  /** GHz. */
  const [frequency, setFrequency] = useState(DISHES[1].frequency / GHZ);
  const [efficiency, setEfficiency] = useState(DISHES[1].efficiency);

  const gainAt = (ghz: number) => toDecibels(dishGain(diameter, ghz * GHZ, efficiency));
  const gain = gainAt(frequency);
  const beamwidth = dishBeamwidth(diameter, frequency * GHZ);
  const area = dishEffectiveArea(diameter, efficiency);

  // ---- Layout: the dish beside the graph, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const drawW = wide ? width * 0.42 : width;
  const drawH = wide ? height : height * 0.4;
  const cy = drawH / 2;
  // The drawn size follows the logarithm of the real one.
  const share = Math.log(diameter / D_MIN) / Math.log(D_MAX / D_MIN);
  const radius = (0.22 + 0.78 * share) * (drawH / 2 - u(16)) * (wide ? 0.7 : 1);
  const depth = radius * 0.45;
  const dishX = Math.max(u(18), drawW * 0.12);
  const plot = makePlot(
    {
      left: (wide ? drawW : 0) + u(34),
      right: width - u(16),
      top: (wide ? 0 : drawH) + u(24),
      bottom: height - u(38),
    },
    [F_MIN, F_MAX],
    [0, 90],
    true,
  );

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "gain";
    if (x > drawW || y > drawH) return null;
    if (x < dishX + depth + u(6) && Math.abs(y - cy) < radius + u(8)) return "area";
    const half = Math.tan((beamwidth * Math.PI) / 360) * (x - dishX - depth);
    return Math.abs(y - cy) < radius + half + u(6) ? "beamwidth" : null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const on = (key: string) => activeKey === key;

    // ---- Beam: leaves over the whole opening and spreads by the true angle ----
    const mouth = dishX + depth;
    const end = drawW - u(8);
    const half = Math.tan((beamwidth * Math.PI) / 360) * (end - mouth);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, drawW, drawH);
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.amber, on("beamwidth") ? 0.3 : 0.15);
    ctx.beginPath();
    ctx.moveTo(mouth, cy - radius);
    ctx.lineTo(end, cy - radius - half);
    ctx.lineTo(end, cy + radius + half);
    ctx.lineTo(mouth, cy + radius);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("beamwidth") ? 2.5 : 1.25);
    line(ctx, mouth, cy - radius, end, cy - radius - half);
    line(ctx, mouth, cy + radius, end, cy + radius + half);
    ctx.restore();

    // ---- Dish and its feed at the focus ----
    ctx.strokeStyle = on("area") || on("diameter") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("area") || on("diameter") ? 4 : 3);
    ctx.beginPath();
    for (let i = -20; i <= 20; i++) {
      const s = i / 20;
      if (i === -20) ctx.moveTo(dishX + depth * s * s, cy + radius * s);
      else ctx.lineTo(dishX + depth * s * s, cy + radius * s);
    }
    ctx.stroke();
    // Focal length of this parabola: radius² / (4 · depth).
    const focus = dishX + (radius * radius) / (4 * depth);
    ctx.strokeStyle = tokens.textMute;
    ctx.lineWidth = u(1);
    line(ctx, mouth, cy - radius, focus, cy);
    line(ctx, mouth, cy + radius, focus, cy);
    dot(ctx, focus, cy, u(3), tokens.textBright);
    drawLabel(ctx, `D = ${short(diameter)} m`, drawW - u(10), drawH - u(11), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "right",
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // ---- Graph ----
    drawFrame(pen, plot, {
      xTicks: F_TICKS,
      yTicks: DB_TICKS,
      yTitle: t("gainAxis"),
      yColor: tokens.cyan,
      xTitle: t("frequencyAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, gainAt, { color: tokens.cyan, width: u(on("gain") ? 3 : 2), samples: 60 });
    // The three real dishes, each on its own line.
    for (const d of DISHES) {
      const ghz = d.frequency / GHZ;
      dot(ctx, plot.x(ghz), plot.y(toDecibels(dishGain(d.diameter, d.frequency, d.efficiency))), u(on("examples") ? 5.5 : 3.5), tokens.bg1, tokens.textDim, u(1.5));
    }
    ctx.strokeStyle = on("frequency") ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(on("frequency") ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(ctx, plot.x(frequency), plot.top, plot.x(frequency), plot.bottom);
    ctx.setLineDash([]);
    dot(ctx, plot.x(frequency), plot.y(gain), u(5), tokens.cyan);

    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, gainAt(at), tokens.cyan, at.toFixed(1), gainAt(at).toFixed(1));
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
              { label: t("gain"), value: `${gain.toFixed(1)} dBi`, color: "var(--color-cyan)", guideKey: "gain" },
              {
                label: t("beamwidth"),
                value: `${short(beamwidth)}°`,
                color: "var(--color-amber)",
                guideKey: "beamwidth",
              },
              { label: t("area"), value: `${short(area)} m²`, guideKey: "area" },
              { label: "λ", value: `${short(wavelengthOf(frequency * GHZ) * 100)} cm`, guideKey: "wavelength" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="examples">
            {DISHES.map((d) => {
              const chosen =
                diameter === d.diameter && frequency === d.frequency / GHZ && efficiency === d.efficiency;
              return (
                <Button
                  key={d.key}
                  active={chosen}
                  aria-pressed={chosen}
                  onClick={() => {
                    setDiameter(d.diameter);
                    setFrequency(d.frequency / GHZ);
                    setEfficiency(d.efficiency);
                  }}
                >
                  {t(d.key)}
                </Button>
              );
            })}
          </LinkedRow>
          <SceneSlider
            label={t("diameter")}
            guideKey="diameter"
            value={Math.log10(diameter)}
            min={Math.log10(D_MIN)}
            max={Math.log10(D_MAX)}
            step={0.005}
            onChange={(v) => setDiameter(Math.min(D_MAX, 10 ** v))}
            display={`${short(diameter)} m`}
          />
          <SceneSlider
            label={t("frequency")}
            guideKey="frequency"
            value={Math.log10(frequency)}
            min={Math.log10(F_MIN)}
            max={Math.log10(F_MAX)}
            step={0.005}
            onChange={(v) => setFrequency(Math.min(F_MAX, 10 ** v))}
            display={`${short(frequency)} GHz`}
          />
          <SceneSlider
            label={t("efficiency")}
            guideKey="efficiency"
            value={efficiency}
            min={0.3}
            max={1}
            step={0.01}
            onChange={setEfficiency}
            display={`${(100 * efficiency).toFixed(0)}%`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
