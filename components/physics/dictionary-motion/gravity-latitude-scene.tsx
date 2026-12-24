"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { STANDARD_GRAVITY, clockDrift, normalGravity, normalGravityAt } from "@/lib/physics/earth-gravity";
import { FigureShell } from "./figure-shell";

/** The clock in the readout was set right in Paris, at sea level, like Richer's in 1672. */
const PARIS_LATITUDE = 48.84;
const G_PARIS = normalGravity(PARIS_LATITUDE);

/** g against latitude from the WGS 84 formula, with a height slider. Static. */
export function GravityLatitudeScene() {
  const t = useTranslations("scenes.gravityLatitude");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 380,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(5);
  const [km, setKm] = useState(0);

  const gHere = normalGravityAt(latitude, km * 1000);
  const at = (lat: number) => normalGravityAt(lat, km * 1000);

  const u = (n: number) => n * tokens.scale;
  const plot = makePlot(
    { left: u(52), right: width - u(16), top: u(30), bottom: height - u(40) },
    [0, 90],
    [9.74, 9.84],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    if (Math.hypot(x - plot.x(latitude), y - plot.y(gHere)) < u(11)) return "gravity";
    const lat = plot.xAt(x);
    if (Math.abs(y - plot.y(at(lat))) < u(9)) return "height";
    if (Math.abs(y - plot.y(normalGravity(lat))) < u(9)) return "seaLevel";
    return Math.abs(y - plot.y(STANDARD_GRAVITY)) < u(7) ? "standard" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    drawFrame(pen, plot, {
      xTicks: [0, 15, 30, 45, 60, 75, 90],
      yTicks: [9.74, 9.76, 9.78, 9.8, 9.82, 9.84],
      xText: (v) => `${v}°`,
      yText: (v) => v.toFixed(2),
      xTitle: t("latitudeAxis"),
      yTitle: "g (m/s²)",
      direction: "inherit",
    });

    ctx.strokeStyle = activeKey === "standard" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(activeKey === "standard" ? 2 : 1);
    ctx.setLineDash([u(2), u(4)]);
    line(ctx, plot.left, plot.y(STANDARD_GRAVITY), plot.right, plot.y(STANDARD_GRAVITY));
    ctx.setLineDash([]);
    drawLabel(ctx, "9.80665", plot.left + u(6), plot.y(STANDARD_GRAVITY) - u(9), {
      bounds,
      color: activeKey === "standard" ? tokens.textBright : tokens.textLabel,
      font: tokens.fontHudSmall,
    });

    if (km > 0) {
      drawCurve(pen, plot, normalGravity, {
        color: tokens.textDim,
        width: u(activeKey === "seaLevel" ? 2.5 : 1.25),
        dash: [u(5), u(4)],
      });
      // How far the height has lowered the curve at this latitude.
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "height" ? 2.5 : 1.25);
      line(ctx, plot.x(latitude), plot.y(normalGravity(latitude)), plot.x(latitude), plot.y(gHere));
    }
    drawCurve(pen, plot, at, { color: tokens.cyan, width: u(activeKey === "height" || activeKey === "latitude" ? 3 : 2.25) });
    dot(ctx, plot.x(latitude), plot.y(gHere), u(5.5), tokens.cyan);
    if (activeKey === "gravity" || activeKey === "latitude") {
      drawFocusRing(ctx, plot.x(latitude), plot.y(gHere), u(11), tokens.cyan, tokens.scale);
    }

    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const lat = plot.xAt(pointer.x);
      drawProbe(pen, plot, lat, at(lat), tokens.cyan, `${lat.toFixed(0)}°`, at(lat).toFixed(4));
    }
  });

  const drift = clockDrift(gHere, G_PARIS);
  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: "g", value: `${gHere.toFixed(4)} m/s²`, color: "var(--color-cyan)", guideKey: "gravity" },
            { label: t("standard"), value: `${fixed((gHere / STANDARD_GRAVITY - 1) * 100, 2)} %`, guideKey: "standard" },
            { label: t("clock"), value: `${drift > 0 ? "+" : ""}${fixed(drift, 0)} ${t("perDay")}`, guideKey: "clock" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("latitude")}
        guideKey="latitude"
        value={latitude}
        min={0}
        max={90}
        step={1}
        onChange={setLatitude}
        display={`${latitude}°`}
      />
      <SceneSlider
        label={t("height")}
        guideKey="height"
        value={km}
        min={0}
        max={10}
        step={0.1}
        onChange={setKm}
        display={`${km.toFixed(1)} km`}
      />
    </FigureShell>
  );
}
