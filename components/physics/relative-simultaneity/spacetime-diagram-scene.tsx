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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { tPrime } from "@/lib/physics/relativity/simultaneity";
import { signed } from "./train-picture";

/** Two events at one platform time: x in light-seconds, t in seconds. A is the rear strike, B the front one. */
const EVENT_A = { x: -1, t: 2 } as const;
const EVENT_B = { x: 1, t: 2 } as const;
const BETA_MAX = 0.95;
/** Lowest time drawn, and the least that must fit in each direction. */
const T_LOW = -0.6;
const T_SPAN = 4.8;
const X_SPAN = 4.8;

/**
 * FIG.05c — the two strikes on a spacetime diagram. Equal scales on both axes,
 * so light runs at 45°. The dashed lines are the "now" lines of a frame that
 * moves at β, one through each event: they have slope β, and the event on the
 * lower one has the smaller t′. At β = 0 they are one horizontal line.
 */
export function SpacetimeDiagramScene() {
  const t = useTranslations("scenes.simultaneityDiagram");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(0.4);

  const at = (e: { x: number; t: number }) => tPrime(e.t, e.x * SPEED_OF_LIGHT, beta);
  const tA = at(EVENT_A);
  const tB = at(EVENT_B);

  const u = (n: number) => n * tokens.scale;
  const pad = u(8);
  // One scale for both axes; the diagram shows as much of x and t as fits.
  const unit = Math.min((height - 2 * pad) / T_SPAN, (width - 2 * pad) / X_SPAN);
  const cx = width / 2;
  const originY = height - pad + T_LOW * unit;
  const px = (x: number) => cx + x * unit;
  const py = (ct: number) => originY - ct * unit;
  const xMax = (width / 2 - pad) / unit;
  const tMax = (originY - pad) / unit;
  /** Height of the "now" line through event `e` at position x. */
  const now = (e: { x: number; t: number }, x: number) => e.t + beta * (x - e.x);

  const hover = useSceneHover(canvasRef, (mx, my) => {
    const x = (mx - cx) / unit;
    const near = (e: { x: number; t: number }) => Math.hypot(mx - px(e.x), my - py(e.t)) < u(14);
    if (near(EVENT_A)) return "tA";
    if (near(EVENT_B)) return "tB";
    if (Math.abs(my - py(now(EVENT_A, x))) < u(7)) return "tA";
    if (Math.abs(my - py(now(EVENT_B, x))) < u(7)) return "tB";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const tLow = (originY - (height - pad)) / unit;
    const line = (xa: number, ta: number, xb: number, tb: number) => {
      ctx.beginPath();
      ctx.moveTo(px(xa), py(ta));
      ctx.lineTo(px(xb), py(tb));
      ctx.stroke();
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(pad, pad, width - 2 * pad, height - 2 * pad);
    ctx.clip();

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let x = Math.ceil(-xMax); x <= xMax; x++) line(x, tLow, x, tMax);
    for (let ct = 0; ct <= tMax; ct++) line(-xMax, ct, xMax, ct);

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    line(0, tLow, 0, tMax);
    line(-xMax, 0, xMax, 0);

    // Light through the origin.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    line(tLow, tLow, tMax, tMax);
    line(-tLow, tLow, -tMax, tMax);

    // The platform's "now" through both events.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    ctx.setLineDash([u(5), u(4)]);
    line(-xMax, 2, xMax, 2);
    ctx.setLineDash([]);

    if (beta !== 0) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(key === "beta" ? 3 : 1.5);
      line(beta * tLow, tLow, beta * tMax, tMax);
      line(-xMax, -beta * xMax, xMax, beta * xMax);
      for (const [event, name] of [
        [EVENT_A, "tA"],
        [EVENT_B, "tB"],
      ] as const) {
        const focused = key === name || key === "gap";
        ctx.strokeStyle = focused || key === null ? tokens.magenta : hexToRgba(tokens.magenta, 0.5);
        ctx.lineWidth = u(focused ? 3 : 1.5);
        ctx.setLineDash([u(5), u(4)]);
        line(-xMax, now(event, -xMax), xMax, now(event, xMax));
      }
      ctx.setLineDash([]);
    }

    for (const [event, name] of [
      [EVENT_A, "tA"],
      [EVENT_B, "tB"],
    ] as const) {
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(px(event.x), py(event.t), u(key === name ? 7 : 5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Labels keep to the side that the tilted lines leave free: for β > 0 they
    // rise towards +x, so the space above A on the −x side and below B on the
    // +x side is empty; for β < 0 the other way round.
    const side = beta >= 0 ? 1 : -1;
    const label = (text: string, x: number, y: number, color: string, align: "left" | "center" | "right", font = tokens.fontHudSmall) =>
      drawLabel(ctx, text, x, y, { bounds, color, align, font, plate: tokens.bg, scale: tokens.scale });

    for (let ct = 1; ct <= tMax - 0.4; ct++) {
      label(String(ct), px(0) - side * u(6), py(ct), tokens.textLabel, side > 0 ? "right" : "left");
    }
    for (let x = Math.ceil(-xMax + 0.4); x <= xMax - 0.4; x++) {
      if (x !== 0) label(x < 0 ? `−${-x}` : String(x), px(x), py(0) + side * u(12), tokens.textLabel, "center");
    }
    label("ct", px(0) - side * u(6), pad + u(8), tokens.cyan, side > 0 ? "right" : "left", tokens.fontLabel);
    label("x", width - pad, py(0) + side * u(12), tokens.cyan, "right", tokens.fontLabel);
    if (beta !== 0) {
      // Outside the ct′ axis while there is room beside its upper end, inside it for a steep tilt.
      const tEnd = Math.min(tMax, xMax / Math.abs(beta));
      const outside = Math.abs(beta) * tEnd * unit + u(46) < width / 2;
      label(
        "ct′",
        px(beta * tEnd) + (outside ? side * u(8) : -side * u(14)),
        py(tEnd) + u(8),
        tokens.magenta,
        side > 0 === outside ? "left" : "right",
        tokens.fontLabel,
      );
      // On the half where the x′ axis rises: above it while it is flat, below it once there is room.
      const xAt = side * 1.5;
      const under = Math.abs(beta) >= 0.35 ? 1 : -1;
      label("x′", px(xAt), py(beta * xAt) + under * u(13), tokens.magenta, "center", tokens.fontLabel);
    }

    label("A", px(EVENT_A.x) + u(9), py(2) + side * u(14), tokens.amber, "left", tokens.fontHudLarge);
    label("B", px(EVENT_B.x) - u(9), py(2) - side * u(14), tokens.amber, "right", tokens.fontHudLarge);
    label(`t′ = ${tA.toFixed(2)} s`, px(EVENT_A.x) - u(8), py(2) - side * u(14), tokens.magenta, "right");
    label(`t′ = ${tB.toFixed(2)} s`, px(EVENT_B.x) + u(8), py(2) + side * u(14), tokens.magenta, "left");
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
              { label: t("tA"), value: `${tA.toFixed(2)} s`, color: "var(--color-magenta)", guideKey: "tA" },
              { label: t("tB"), value: `${tB.toFixed(2)} s`, color: "var(--color-magenta)", guideKey: "tB" },
              { label: t("gap"), value: `${signed(tB - tA)} s`, guideKey: "gap" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="β"
            ariaLabel={t("beta")}
            guideKey="beta"
            value={beta}
            min={-BETA_MAX}
            max={BETA_MAX}
            step={0.05}
            onChange={(value) => setBeta(Math.round(value * 100) / 100)}
            display={beta.toFixed(2).replace("-", "−")}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
