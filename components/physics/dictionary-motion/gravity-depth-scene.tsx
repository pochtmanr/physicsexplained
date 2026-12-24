"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import {
  CORE_RADIUS_M,
  PREM_MASS,
  PREM_RADIUS_M,
  gravityAtRadius,
  gravityUniformEarth,
  massInside,
} from "@/lib/physics/earth-gravity";
import { FigureShell } from "./figure-shell";

const R_KM = PREM_RADIUS_M / 1000;
const CORE_KM = CORE_RADIUS_M / 1000;
const MAX_KM = 20000;
const g = (km: number) => gravityAtRadius(km * 1000);

/** g against distance from the Earth's centre: PREM inside, inverse square outside. Static. */
export function GravityDepthScene() {
  const t = useTranslations("scenes.gravityDepth");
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
  const [km, setKm] = useState(3480);

  const u = (n: number) => n * tokens.scale;
  const plot = makePlot(
    { left: u(40), right: width - u(18), top: u(30), bottom: height - u(40) },
    [0, MAX_KM],
    [0, 12],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    const r = plot.xAt(x);
    if (Math.hypot(x - plot.x(km), y - plot.y(g(km))) < u(11)) return "gravity";
    if (Math.abs(y - plot.y(g(r))) < u(9)) return r > R_KM ? "outside" : "gravity";
    if (r < R_KM && Math.abs(y - plot.y(gravityUniformEarth(r * 1000))) < u(9)) return "uniform";
    return r < R_KM ? "mass" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };

    // The core and the rest of the Earth, as bands under the curves.
    ctx.fillStyle = hexToRgba(tokens.amber, 0.12);
    ctx.fillRect(plot.x(0), plot.top, plot.x(CORE_KM) - plot.x(0), plot.bottom - plot.top);
    ctx.fillStyle = hexToRgba(tokens.amber, 0.05);
    ctx.fillRect(plot.x(CORE_KM), plot.top, plot.x(R_KM) - plot.x(CORE_KM), plot.bottom - plot.top);

    drawFrame(pen, plot, {
      xTicks: width > u(480) ? [0, 4000, 8000, 12000, 16000, 20000] : [0, 5000, 10000, 15000],
      yTicks: [0, 2, 4, 6, 8, 10, 12],
      xTitle: t("distanceAxis"),
      yTitle: "g (m/s²)",
      direction: "inherit",
    });
    const zone = (x: number, text: string) =>
      drawLabel(ctx, text, plot.x(x), plot.bottom - u(12), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
        direction: "inherit",
      });
    zone(CORE_KM / 2 + 300, t("core"));
    // On a phone the mantle's band is narrower than its name, so the name stands upright in it.
    ctx.save();
    ctx.font = tokens.fontHudSmall;
    const upright = ctx.measureText(t("mantle")).width + u(6) > plot.x(R_KM) - plot.x(CORE_KM);
    if (upright) {
      ctx.fillStyle = tokens.textLabel;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.translate(plot.x((CORE_KM + R_KM) / 2), plot.bottom - u(30));
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(t("mantle"), 0, 0);
    }
    ctx.restore();
    if (!upright) zone((CORE_KM + R_KM) / 2, t("mantle"));
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    line(ctx, plot.x(R_KM), plot.top, plot.x(R_KM), plot.bottom);
    drawLabel(ctx, t("surface"), plot.x(R_KM) + u(6), plot.top + u(10), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    drawCurve(pen, plot, (x) => gravityUniformEarth(x * 1000), {
      color: tokens.textDim,
      width: u(activeKey === "uniform" ? 2.5 : 1.25),
      dash: [u(5), u(4)],
      to: R_KM,
    });
    drawCurve(pen, plot, g, { color: tokens.cyan, width: u(activeKey === "gravity" ? 3 : 2.25), samples: 400, to: R_KM });
    drawCurve(pen, plot, g, { color: tokens.cyan, width: u(activeKey === "outside" ? 3.5 : 2.25), from: R_KM });

    // Everything nearer the centre than the point does the pulling.
    if (activeKey === "mass") {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(3);
      line(ctx, plot.x(0), plot.bottom, plot.x(Math.min(km, R_KM)), plot.bottom);
    }
    dot(ctx, plot.x(km), plot.y(g(km)), u(5.5), tokens.cyan);
    if (activeKey === "distance") drawFocusRing(ctx, plot.x(km), plot.y(g(km)), u(11), tokens.cyan, tokens.scale);

    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const r = plot.xAt(pointer.x);
      drawProbe(pen, plot, r, g(r), tokens.cyan, `${r.toFixed(0)} km`, g(r).toFixed(2));
    }
  });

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
            { label: "g", value: `${g(km).toFixed(2)} m/s²`, color: "var(--color-cyan)", guideKey: "gravity" },
            { label: t("mass"), value: `${((massInside(km * 1000) / PREM_MASS) * 100).toFixed(0)} %`, guideKey: "mass" },
            {
              label: km < R_KM ? t("depth") : t("height"),
              value: `${Math.abs(R_KM - km).toFixed(0)} km`,
              guideKey: "place",
            },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("distance")}
        guideKey="distance"
        value={km}
        min={0}
        max={MAX_KM}
        step={10}
        onChange={setKm}
        display={`${km} km`}
      />
    </FigureShell>
  );
}
