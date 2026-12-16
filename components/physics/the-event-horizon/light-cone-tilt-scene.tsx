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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { Button } from "@/components/ui/button";
import { efOutgoingSpeed } from "@/lib/physics/relativity/the-event-horizon";

/** Inline height cap. */
const MAX_HEIGHT = 420;
/** The diagram shows r from 0 to this, in r_s. */
const R_MAX = 3;
/** Fixed cones drawn for comparison, in r_s. */
const SAMPLES = [2.6, 1.8, 1.3, 0.7, 0.35];

/**
 * One future light cone at (cx, cy): the ingoing edge at 45° toward r = 0,
 * the outgoing edge with horizontal speed `out` (dr per c dt̃), both reaching
 * `reach` pixels up.
 */
function drawCone(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  out: number,
  reach: number,
  color: string,
  fillAlpha: number,
  lineWidth: number,
  edges: { inWidth?: number; outWidth?: number; outColor?: string } = {},
) {
  const top = cy - reach;
  const inX = cx - reach;
  const outX = cx + out * reach;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(inX, top);
  ctx.lineTo(outX, top);
  ctx.closePath();
  ctx.fillStyle = hexToRgba(color, fillAlpha);
  ctx.fill();
  ctx.lineCap = "round";
  ctx.strokeStyle = color;
  ctx.lineWidth = edges.inWidth ?? lineWidth;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(inX, top);
  ctx.stroke();
  ctx.strokeStyle = edges.outColor ?? color;
  ctx.lineWidth = edges.outWidth ?? lineWidth;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(outX, top);
  ctx.stroke();
  ctx.restore();
}

/**
 * FIG.44b — light cones in Eddington–Finkelstein coordinates.
 *
 * Time t̃ runs up, r (in r_s) to the right, one unit of c t̃ drawn as long as
 * one unit of r. Ingoing light always moves at dr/(c dt̃) = −1, so the left
 * edge of every cone stays at 45°. Outgoing light moves at (x − 1)/(x + 1):
 * nearly +1 far away, 0 at the horizon (the right edge stands vertical) and
 * negative inside, where both edges lean toward r = 0.
 *
 * Schwarzschild's own t cannot be used for this picture: it runs to infinity
 * at the horizon, where both edges of its cones close up to vertical.
 */
export function LightConeTiltScene() {
  const t = useTranslations("scenes.lightConeTilt");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: MAX_HEIGHT,
    minHeight: 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [probe, setProbe] = useState(2.2);
  const out = efOutgoingSpeed(probe);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const padL = u(30);
  const padR = u(16);
  const padT = u(30);
  const padB = u(30);
  const plotX0 = padL;
  const plotX1 = width - padR;
  const plotY0 = padT;
  const plotY1 = height - padB;
  const pxPerR = (plotX1 - plotX0) / R_MAX;
  const rx = (r: number) => plotX0 + r * pxPerR;
  const hx = rx(1);
  // Cones stand on a line in the lower part of the plot, as tall as space allows.
  const baseY = plotY1 - u(14);
  const reach = Math.min((plotY1 - plotY0) * 0.62, pxPerR * 0.42);
  const probeX = rx(probe);
  const probeReach = reach * 1.18;
  const probeTop = baseY - probeReach;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const reachPx = u(9);
    // On the probe's edges first.
    if (y <= baseY + reachPx && y >= probeTop - reachPx) {
      const k = (baseY - y) / probeReach;
      if (Math.abs(x - (probeX + out * probeReach * k)) <= reachPx) return "outgoing";
      if (Math.abs(x - (probeX - probeReach * k)) <= reachPx) return "ingoing";
      if (Math.abs(x - probeX) <= reachPx * 2) return "probe";
    }
    if (Math.abs(x - hx) <= reachPx && y >= plotY0 && y <= plotY1) return "horizon";
    if (Math.abs(x - plotX0) <= reachPx && y >= plotY0 && y <= plotY1) return "singularity";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // Inside the horizon, lightly shaded.
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.05);
    ctx.fillRect(plotX0, plotY0, hx - plotX0, plotY1 - plotY0);

    // Grid at whole radii, axis along the bottom.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i <= R_MAX; i++) {
      ctx.beginPath();
      ctx.moveTo(rx(i), plotY0);
      ctx.lineTo(rx(i), plotY1);
      ctx.stroke();
    }
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plotX0, plotY1);
    ctx.lineTo(plotX1, plotY1);
    ctx.stroke();
    for (let i = 0; i <= R_MAX; i++) {
      drawLabel(ctx, `${i}`, rx(i), plotY1 + u(5), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
        baseline: "top",
        scale,
      });
    }
    drawLabel(ctx, "r / r_s", plotX1, plotY1 + u(5), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "right",
      baseline: "top",
      scale,
    });
    drawLabel(ctx, "c t̃ ↑", plotX0 + u(6), plotY0 - u(4), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      baseline: "bottom",
      scale,
    });

    // The singularity at r = 0 and the horizon at r = r_s.
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = on("singularity") ? u(3.5) : u(2);
    ctx.beginPath();
    ctx.moveTo(plotX0, plotY0);
    ctx.lineTo(plotX0, plotY1);
    ctx.stroke();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = on("horizon") ? u(2.5) : u(1.4);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    ctx.moveTo(hx, plotY0);
    ctx.lineTo(hx, plotY1);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cones end at the singularity: nothing is drawn at r < 0.
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotX0, 0, plotX1 - plotX0, height);
    ctx.clip();

    // Fixed cones: grey outside, red inside.
    for (const s of SAMPLES) {
      if (Math.abs(s - probe) < 0.12) continue;
      const color = s < 1 ? tokens.red : tokens.textDim;
      drawCone(ctx, rx(s), baseY, efOutgoingSpeed(s), reach, color, 0.08, u(1.4));
    }

    // The probe.
    const probeColor = probe < 1 ? tokens.red : tokens.cyan;
    drawCone(ctx, probeX, baseY, out, probeReach, probeColor, 0.2, u(2), {
      inWidth: on("ingoing") ? u(3.5) : u(2),
      outWidth: on("outgoing") ? u(3.5) : u(2.4),
      outColor: tokens.amber,
    });
    ctx.fillStyle = probeColor;
    ctx.beginPath();
    ctx.arc(probeX, baseY, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (on("probe")) drawFocusRing(ctx, probeX, baseY, u(9), probeColor, scale);
    ctx.restore();

    // Labels last, on plates.
    drawLabel(ctx, t("horizon"), hx, plotY0 + u(2), {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudSmall,
      align: "center",
      baseline: "top",
      plate: tokens.bg1,
      scale,
    });
    drawLabel(ctx, t("singularity"), plotX0 + u(6), plotY0 + u(22), {
      bounds,
      color: tokens.red,
      font: tokens.fontHudSmall,
      baseline: "top",
      plate: tokens.bg1,
      scale,
    });
  }, [
    tokens, width, height, activeKey, probe, out, scale, plotX0, plotX1, plotY0, plotY1,
    hx, baseY, reach, probeX, probeReach, t,
  ]);

  const verdict = probe > 1.0005 ? t("escapes") : probe >= 0.9995 ? t("held") : t("fallsIn");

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
              { label: "r / r_s", value: probe.toFixed(2), color: "var(--color-cyan)", guideKey: "probe" },
              {
                label: t("outgoingLabel"),
                value: `${out >= 0 ? "+" : "−"}${Math.abs(out).toFixed(2)} c`,
                color: "var(--color-amber)",
                guideKey: "outgoing",
              },
              { label: t("ingoingLabel"), value: "−1.00 c", guideKey: "ingoing" },
              { label: t("verdictLabel"), value: verdict, guideKey: "verdict" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="r / r_s"
            ariaLabel={t("probe")}
            guideKey="probe"
            value={probe}
            min={0.2}
            max={2.9}
            step={0.01}
            onChange={setProbe}
            display={probe.toFixed(2)}
          />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setProbe(1)}>
              {t("atHorizon")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
