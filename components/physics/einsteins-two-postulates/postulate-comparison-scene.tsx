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
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { PION_TEST, measuredLightSpeed, type LightTheory, type Mover } from "@/lib/physics/relativity/postulates";
import { ChoiceRow } from "./choice-row";

const Y_MAX = 2.2;
const THEORIES: readonly LightTheory[] = ["aether", "emission", "einstein"];
const PION_SPEED = PION_TEST.speed / SPEED_OF_LIGHT;

/**
 * FIG.04b — the speed of one beam of light as an observer measures it, in three theories: an aether with Galileo's rule, light
 * thrown by its source (Ritz), and Einstein's two postulates. A switch chooses who moves, the observer or the source. Each old
 * theory is flat for one switch position and sloped for the other: it keeps one postulate and loses the other.
 * All values from lib/physics/relativity/postulates.ts; the measured point is the CERN pion experiment of 1964.
 */
export function PostulateComparisonScene() {
  const t = useTranslations("scenes.postulateComparison");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mover, setMover] = useState<Mover>("observer");
  const [beta, setBeta] = useState(0.6);

  const u = (n: number) => n * tokens.scale;
  const gx = u(38);
  const gy = u(28);
  const gw = width - gx - u(16);
  const gh = height - gy - u(42);
  const toX = (b: number) => gx + ((b + 1) / 2) * gw;
  const toY = (s: number) => gy + gh - (s / Y_MAX) * gh;
  const speed = (theory: LightTheory, b = beta) => measuredLightSpeed(theory, mover, b);
  const color: Record<LightTheory, string> = {
    aether: tokens.amber,
    emission: tokens.magenta,
    einstein: tokens.cyan,
  };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx || px > gx + gw || py < gy || py > gy + gh) return null;
    if (mover === "source" && Math.hypot(px - toX(PION_TEST.sourceBeta), py - toY(PION_SPEED)) < u(12)) return "measured";
    const b = Math.max(-0.999, Math.min(0.999, ((px - gx) / gw) * 2 - 1));
    const hit = (["einstein", "emission", "aether"] as const).find((th) => Math.abs(toY(speed(th, b)) - py) < u(9));
    if (hit) return hit;
    return Math.abs(px - toX(beta)) < u(9) ? "speed" : null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall };

    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    ctx.beginPath();
    for (const s of [0.5, 1, 1.5, 2]) {
      ctx.moveTo(gx, toY(s));
      ctx.lineTo(gx + gw, toY(s));
    }
    for (const b of [-0.5, 0, 0.5, 1]) {
      ctx.moveTo(toX(b), gy);
      ctx.lineTo(toX(b), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Every prediction is a straight line in β. The emission line is drawn wide and pale so that a line lying on it still shows.
    for (const theory of ["emission", "aether", "einstein"] as const) {
      const focus = key === theory;
      const faded = key !== null && THEORIES.includes(key as LightTheory) && !focus;
      ctx.save();
      ctx.globalAlpha = faded ? 0.35 : theory === "emission" ? 0.6 : 1;
      ctx.strokeStyle = color[theory];
      ctx.lineWidth = theory === "emission" ? u(focus ? 7 : 5.5) : u(focus ? 3 : 2);
      if (theory === "aether") ctx.setLineDash([u(7), u(5)]);
      ctx.beginPath();
      ctx.moveTo(toX(-0.999), toY(speed(theory, -0.999)));
      ctx.lineTo(toX(0.999), toY(speed(theory, 0.999)));
      ctx.stroke();
      ctx.restore();
    }

    // The chosen speed
    const bx = toX(beta);
    ctx.strokeStyle = key === "speed" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = key === "speed" ? u(1.5) : 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(bx, gy);
    ctx.lineTo(bx, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const theory of ["emission", "aether", "einstein"] as const) {
      ctx.fillStyle = color[theory];
      ctx.beginPath();
      ctx.arc(bx, toY(speed(theory)), u(theory === "emission" ? 6 : 4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Measured point: a hollow square, unlike the dots of the predictions.
    if (mover === "source") {
      const mx = toX(PION_TEST.sourceBeta);
      const my = toY(PION_SPEED);
      const r = u(key === "measured" ? 7 : 5);
      ctx.fillStyle = tokens.bg;
      ctx.fillRect(mx - r, my - r, 2 * r, 2 * r);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.strokeRect(mx - r, my - r, 2 * r, 2 * r);
      drawLabel(ctx, t("measuredLabel"), mx - u(2), my - u(17), {
        ...small, color: tokens.textBright, align: "right", plate: tokens.bg, scale: tokens.scale, direction: "inherit",
      });
    }

    // Names of the lines, in the corners each switch position leaves empty.
    const name = (text: string, x: number, y: number, c: string, align: "left" | "right") =>
      drawLabel(ctx, text, x, y, { bounds, font: tokens.fontHudSmall, color: c, align, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });
    if (mover === "observer") {
      name(t("einstein"), gx + gw - u(4), toY(1) - u(14), tokens.cyan, "right");
      name(t("aether"), toX(-0.62) + u(12), toY(1.62) - u(12), tokens.amber, "left");
      name(t("emission"), toX(0.55) - u(12), toY(0.45) + u(8), tokens.magenta, "right");
    } else {
      name(t("einstein"), gx + u(6), toY(1) - u(14), tokens.cyan, "left");
      name(t("aether"), gx + u(6), toY(1) - u(32), tokens.amber, "left");
      name(t("emission"), toX(-0.55) + u(12), toY(0.45) + u(8), tokens.magenta, "left");
    }

    for (const s of [0, 0.5, 1, 1.5, 2]) {
      drawLabel(ctx, String(s), gx - u(6), toY(s), { ...small, color: tokens.textLabel, align: "right" });
    }
    for (const b of [-1, -0.5, 0, 0.5, 1]) {
      drawLabel(ctx, String(b).replace("-", "−"), toX(b), gy + gh + u(12), { ...small, color: tokens.textLabel, align: "center" });
    }
    drawLabel(ctx, t("yAxis"), gx, gy - u(14), { ...small, color: tokens.textLabel, direction: "inherit" });
    drawLabel(ctx, t(mover === "observer" ? "xObserver" : "xSource"), gx + gw, gy + gh + u(29), {
      ...small, color: tokens.textLabel, align: "right", direction: "inherit",
    });

    // Measurement line under the pointer: Einstein's value never changes, so the older rule in force is read off.
    const p = hover.pointer;
    if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
      const b = Math.max(-0.99, Math.min(0.99, ((p.x - gx) / gw) * 2 - 1));
      const s = speed("emission", b);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, toY(s));
      ctx.lineTo(toX(b), toY(s));
      ctx.lineTo(toX(b), gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale };
      drawLabel(ctx, `${s.toFixed(2)} c`, gx + u(4), toY(s) - u(10), { ...plate, color: tokens.magenta });
      drawLabel(ctx, b.toFixed(2).replace("-", "−"), toX(b), gy + gh - u(10), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const inC = (s: number) => `${s.toFixed(2)} c`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("aether"), value: inC(speed("aether")), color: "var(--color-amber)", guideKey: "aether" },
              { label: t("emission"), value: inC(speed("emission")), color: "var(--color-magenta)", guideKey: "emission" },
              { label: t("einstein"), value: inC(speed("einstein")), color: "var(--color-cyan)", guideKey: "einstein" },
              ...(mover === "source" ? [{ label: t("measured"), value: `${PION_SPEED.toFixed(4)} c`, guideKey: "measured" }] : []),
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="mover"
            label={t("mover")}
            value={mover}
            onChange={setMover}
            options={[
              { id: "observer", label: t("moverObserver") },
              { id: "source", label: t("moverSource") },
            ]}
          />
          <SceneSlider
            label="v/c"
            ariaLabel={t("speed")}
            guideKey="speed"
            value={beta}
            min={-0.99}
            max={0.99}
            step={0.01}
            onChange={setBeta}
            display={beta.toFixed(2).replace("-", "−")}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
