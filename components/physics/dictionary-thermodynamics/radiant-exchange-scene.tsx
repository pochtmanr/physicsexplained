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
import {
  RADIANT_SURFACES,
  absorbedFlux,
  emittedFlux,
  netFlux,
  peakWavelength,
  type RadiantSurfaceKey,
} from "@/lib/physics/thermodynamics/radiant-exchange";
import { ChoiceRow } from "./m14-choice-row";

const SURFACES: readonly RadiantSurfaceKey[] = ["blackBody", "skin", "whitePaint", "oxidizedCopper", "aluminiumFoil", "polishedSilver"];
const ZERO_C = 273.15;
const T_MIN = -50;
const T_MAX = 200;
const Q_MAX = 3000;
const X_TICKS = [-50, 0, 50, 100, 150, 200];
const Y_TICKS = [0, 1000, 2000, 3000];

const celsius = (v: number) => `${v.toFixed(0).replace("-", "−")} °C`;
const watts = (q: number) => `${q.toFixed(Math.abs(q) >= 100 ? 0 : 1).replace("-", "−")} W/m²`;

/**
 * Thermal radiation, FIG.1 of the dictionary article — one square metre of a
 * surface in a room. The curve is what the surface emits at each temperature,
 * εσT⁴. Its height at the surface's own temperature is the emitted power, its
 * height at the temperature of the surroundings is the absorbed power, and
 * the gap between the two is the net loss. A grey surface in a large
 * enclosure at one temperature.
 */
export function RadiantExchangeScene() {
  const t = useTranslations("scenes.radiantExchange");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [surface, setSurface] = useState<RadiantSurfaceKey>("whitePaint");
  const [bodyC, setBodyC] = useState(80);
  const [roomC, setRoomC] = useState(20);

  const eps = RADIANT_SURFACES[surface];
  const emitted = emittedFlux(eps, bodyC + ZERO_C);
  const absorbed = absorbedFlux(eps, roomC + ZERO_C);
  const net = netFlux(eps, bodyC + ZERO_C, roomC + ZERO_C);
  const peakMicron = peakWavelength(bodyC + ZERO_C) * 1e6;

  // Layout, shared by the drawing and the hit test.
  const u = (n: number) => n * tokens.scale;
  const gx = u(46);
  const gy = u(26);
  const gw = width - gx - u(14);
  const gh = height - gy - u(34);
  const xOf = (c: number) => gx + ((c - T_MIN) / (T_MAX - T_MIN)) * gw;
  const yOf = (q: number) => gy + gh - (Math.min(q, Q_MAX) / Q_MAX) * gh;
  const reach = u(11);
  const bodyAt = { x: xOf(bodyC), y: yOf(emitted) };
  const roomAt = { x: xOf(roomC), y: yOf(absorbed) };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx - reach || px > gx + gw + reach || py < gy - reach || py > gy + gh + reach) return null;
    if (Math.hypot(px - bodyAt.x, py - bodyAt.y) <= reach) return "emitted";
    if (Math.hypot(px - roomAt.x, py - roomAt.y) <= reach) return "absorbed";
    if (Math.abs(px - bodyAt.x) <= reach && py >= Math.min(bodyAt.y, roomAt.y) && py <= Math.max(bodyAt.y, roomAt.y)) return "net";
    if (Math.abs(px - roomAt.x) <= reach * 0.6) return "surroundings";
    return "surface";
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // Grid and axes.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const q of Y_TICKS.slice(1)) {
      ctx.moveTo(gx, yOf(q));
      ctx.lineTo(gx + gw, yOf(q));
    }
    for (const c of X_TICKS.slice(1)) {
      ctx.moveTo(xOf(c), gy);
      ctx.lineTo(xOf(c), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    const curve = (e: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const c = T_MIN + ((T_MAX - T_MIN) * i) / 100;
        const x = xOf(c);
        const y = yOf(emittedFlux(e, c + ZERO_C));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };
    // The black body, as the upper limit.
    ctx.setLineDash([u(5), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    ctx.lineWidth = u(1.5);
    curve(1);
    ctx.stroke();
    ctx.setLineDash([]);
    // The chosen surface.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(key === "surface" ? 3.5 : 2.5);
    ctx.lineJoin = "round";
    curve(eps);
    ctx.stroke();

    // Surroundings: where on the same curve the absorbed power is read.
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "surroundings" || key === "absorbed" ? 2 : 1);
    ctx.beginPath();
    ctx.moveTo(roomAt.x, gy + gh);
    ctx.lineTo(roomAt.x, roomAt.y);
    ctx.lineTo(bodyAt.x, roomAt.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // The net loss: the gap at the surface's own temperature.
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(key === "net" ? 5 : 3.5);
    ctx.lineCap = "butt";
    ctx.beginPath();
    ctx.moveTo(bodyAt.x, roomAt.y);
    ctx.lineTo(bodyAt.x, bodyAt.y);
    ctx.stroke();

    // The two points.
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.rect(roomAt.x - u(4.5), roomAt.y - u(4.5), u(9), u(9));
    ctx.fill();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(bodyAt.x, bodyAt.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "emitted" || key === "body") drawFocusRing(ctx, bodyAt.x, bodyAt.y, u(9), tokens.amber, tokens.scale);
    if (key === "absorbed") drawFocusRing(ctx, roomAt.x, roomAt.y, u(9), tokens.cyan, tokens.scale);

    // Axis numbers and names.
    for (const q of Y_TICKS) {
      drawLabel(ctx, String(q), gx - u(6), yOf(q), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const c of X_TICKS) {
      drawLabel(ctx, String(c).replace("-", "−"), xOf(c), gy + gh + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "W/m²", gx, gy - u(12), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "T (°C)", gx + gw, gy + gh + u(25), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    // The three tags give way to one another: the surroundings' tag leaves its
    // point free, the surface's tag clears it, the black body's clears both.
    const line = u(14);
    ctx.font = tokens.fontHudSmall;
    const widthOf = (s: string) => ctx.measureText(s).width + u(8);
    const surfaceW = widthOf(t("surfaceTag"));
    const roomTagY = roomAt.y > gy + gh - u(24) ? roomAt.y - line : gy + gh - u(11);
    let surfaceTagY = bodyAt.y - line > gy ? bodyAt.y - line : bodyAt.y + line;
    const roomW = widthOf(t("surroundingsTag"));
    // Where the tags end up once they are kept inside the canvas.
    const inside = (x: number, w: number) => Math.min(width - w / 2, Math.max(w / 2, x));
    if (Math.abs(inside(bodyAt.x, surfaceW) - inside(roomAt.x, roomW)) < (surfaceW + roomW) / 2 && Math.abs(surfaceTagY - roomTagY) < line) {
      surfaceTagY = roomTagY - line;
    }
    const blackW = widthOf(t("blackBodyCurve"));
    let blackTagY = yOf(emittedFlux(1, 118 + ZERO_C)) - u(12);
    if (Math.abs(bodyAt.x - (xOf(118) - blackW / 2)) < (surfaceW + blackW) / 2 && Math.abs(surfaceTagY - blackTagY) < line) {
      blackTagY = surfaceTagY - line;
    }
    drawLabel(ctx, t("blackBodyCurve"), xOf(118), blackTagY, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
      plate: tokens.bg1,
      scale: tokens.scale,
    });
    drawLabel(ctx, t("surfaceTag"), bodyAt.x, surfaceTagY, {
      bounds,
      color: tokens.amber,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
      plate: tokens.bg1,
      scale: tokens.scale,
    });
    drawLabel(ctx, t("surroundingsTag"), roomAt.x, roomTagY, {
      bounds,
      color: tokens.cyan,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
      plate: tokens.bg1,
      scale: tokens.scale,
    });

    // Measurement guidelines.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const c = T_MIN + ((pointer.x - gx) / gw) * (T_MAX - T_MIN);
      const q = emittedFlux(eps, c + ZERO_C);
      const at = { x: xOf(c), y: yOf(q) };
      ctx.strokeStyle = tokens.amber;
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
      ctx.arc(at.x, at.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, watts(q), gx + u(4), at.y - u(10), { bounds, color: tokens.amber, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, celsius(c), at.x, gy + gh - u(24), {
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
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("emitted"), value: watts(emitted), color: "var(--color-amber)", guideKey: "emitted" },
              { label: t("absorbed"), value: watts(absorbed), color: "var(--color-cyan)", guideKey: "absorbed" },
              { label: t("net"), value: watts(net), color: "var(--color-magenta)", guideKey: "net" },
              { label: "ε", value: eps.toFixed(2), guideKey: "surface" },
              { label: "λ_max", value: `${peakMicron.toFixed(1)} µm`, guideKey: "peak" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="surface"
            label={t("surface")}
            options={SURFACES.map((s) => ({ key: s, label: t(`surfaces.${s}`) }))}
            value={surface}
            onChange={setSurface}
          />
          <SceneSlider
            label={t("bodyShort")}
            ariaLabel={t("body")}
            guideKey="body"
            value={bodyC}
            min={T_MIN}
            max={T_MAX}
            step={1}
            onChange={setBodyC}
            display={celsius(bodyC)}
          />
          <SceneSlider
            label={t("surroundingsShort")}
            ariaLabel={t("surroundings")}
            guideKey="surroundings"
            value={roomC}
            min={T_MIN}
            max={T_MAX}
            step={1}
            onChange={setRoomC}
            display={celsius(roomC)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
