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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { freeLevelPath, horizontalCoriolis } from "@/lib/physics/coriolis";
import { levelSpin, toDegreesPerHour, verticalSpin } from "@/lib/physics/earth-rotation";
import { EARTH_OMEGA } from "@/lib/physics/rotating-frame";

/** Speed of the four winds, m/s. */
const WIND = 10;
/** Free motion shown in the view from above, s. */
const PATH_TIME = 3 * 3600;
/** Length of the spin arrow, as a share of the globe's radius. */
const SPIN_LENGTH = 0.55;
const RAD = Math.PI / 180;
const HEADINGS = ["N", "E", "S", "W"] as const;

/**
 * FIG.06d — why the deflection depends on latitude. A cut through the globe
 * splits the Earth's spin at one place into a part along the vertical and a
 * part along the ground; beside it, winds setting out four ways from there.
 */
export function CoriolisGlobeScene() {
  const t = useTranslations("scenes.coriolisGlobe");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 410,
    minHeight: 410,
    initialWidth: 700,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(45);

  // ---- Layout ---- two pictures, side by side or one above the other.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.25;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(24);
  const globe = {
    cx: panelW / 2 - u(10),
    // Room for the spin arrow above the pole.
    r: Math.min((panelW / 2 - u(56)) / 1.12, (panelH - titleRow - u(22)) / (2 + SPIN_LENGTH)),
  };
  const globeCy = panelH - u(10) - globe.r - (panelH - titleRow - u(22) - globe.r * (2 + SPIN_LENGTH)) / 2;
  const view = {
    cx: stacked ? width / 2 : panelW * 1.5,
    top: stacked ? panelH : 0,
    cy: (stacked ? panelH : 0) + titleRow + (panelH - titleRow) / 2,
    r: Math.min(panelW / 2, (panelH - titleRow) / 2) - u(17),
  };
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, globe.r / 140));

  const sin = Math.sin(latitude * RAD);
  const cos = Math.cos(latitude * RAD);
  const south = latitude < 0;
  const place = { x: globe.cx + globe.r * cos, y: globeCy - globe.r * sin };
  const perSpin = (SPIN_LENGTH * globe.r) / EARTH_OMEGA;
  const spinTip = { x: place.x, y: place.y - EARTH_OMEGA * perSpin };
  // Along the vertical of the place: outwards in the north, into the ground in the south.
  const up = verticalSpin(latitude) * perSpin;
  const upTip = { x: place.x + up * cos, y: place.y - up * sin };
  const level = levelSpin(latitude) * perSpin;
  const levelTip = { x: place.x - level * sin, y: place.y - level * cos };

  /** A point of the free path of one wind: `ahead` and `side` turned to its heading. */
  const windAt = (heading: number, f: number) => {
    const p = freeLevelPath(latitude, WIND, PATH_TIME * f);
    const perM = (view.r * 0.82) / (WIND * PATH_TIME);
    const ahead = view.r * 0.12 + p.y * perM;
    const side = p.x * perM;
    const a = heading * 90 * RAD;
    return {
      x: view.cx + ahead * Math.sin(a) + side * Math.cos(a),
      y: view.cy - ahead * Math.cos(a) + side * Math.sin(a),
    };
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - view.cx, y - view.cy) <= view.r + u(8)) return "accel";
    const onLine = (to: { x: number; y: number }) =>
      [0.3, 0.6, 0.9].some(
        (f) => Math.hypot(x - place.x - (to.x - place.x) * f, y - place.y - (to.y - place.y) * f) <= u(8),
      );
    if (Math.abs(up) > u(6) && onLine(upTip)) return "vertical";
    if (Math.hypot(x - globe.cx, y - globeCy) <= globe.r + u(8)) return "latitude";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const title = {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    } as const;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    // ---- The globe, cut through its axis ----
    drawLabel(ctx, t("globeTitle"), panelW / 2, titleRow / 2 + u(2), title);
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = o(2);
    ctx.beginPath();
    ctx.arc(globe.cx, globeCy, globe.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.setLineDash([u(5), u(4)]);
    line({ x: globe.cx, y: globeCy - globe.r - u(12) }, { x: globe.cx, y: globeCy + globe.r + u(6) });
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    line({ x: globe.cx - globe.r, y: globeCy }, { x: globe.cx + globe.r, y: globeCy });
    ctx.setLineDash([]);
    drawLabel(ctx, "N", globe.cx - u(6), globeCy - globe.r + u(11), { ...small, align: "right" });
    drawLabel(ctx, "S", globe.cx - u(6), globeCy + globe.r - u(11), { ...small, align: "right" });
    drawLabel(ctx, t("equator"), globe.cx - globe.r * 0.5, globeCy + u(9), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // The latitude: its radius and the angle from the equator
    const latOn = activeKey === "latitude";
    ctx.strokeStyle = latOn ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(latOn ? 2 : 1);
    line({ x: globe.cx, y: globeCy }, place);
    if (Math.abs(latitude) >= 20) {
      const arcR = globe.r * 0.3;
      ctx.beginPath();
      ctx.arc(globe.cx, globeCy, arcR, 0, -latitude * RAD, !south);
      ctx.stroke();
      const mid = (-latitude * RAD) / 2;
      drawLabel(ctx, "φ", globe.cx + (arcR + u(9)) * Math.cos(mid), globeCy + (arcR + u(9)) * Math.sin(mid), {
        ...small,
        color: latOn ? tokens.cyan : tokens.textLabel,
        align: "center",
      });
    }

    // The Earth's spin at the place, and its two parts
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.7);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    line(upTip, spinTip);
    line(levelTip, spinTip);
    ctx.setLineDash([]);
    if (level > u(8)) drawArrow(ctx, place.x, place.y, levelTip.x, levelTip.y, tokens.textDim, u(1.5), u(7));
    drawArrow(ctx, place.x, place.y, spinTip.x, spinTip.y, tokens.textBright, u(2), u(8));
    const upOn = activeKey === "vertical" || activeKey === "accel";
    if (Math.abs(up) > u(8)) {
      drawArrow(ctx, place.x, place.y, upTip.x, upTip.y, tokens.magenta, u(upOn ? 4 : 2.5), u(8));
    }
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(place.x, place.y, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    // Names on opposite sides of their arrows, so they never meet.
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, "Ω", spinTip.x + (south ? u(6) : -u(6)), spinTip.y, {
      ...plate,
      color: tokens.textBright,
      align: south ? "left" : "right",
    });
    if (Math.abs(up) > u(8)) {
      drawLabel(ctx, "Ω sin φ", upTip.x + (south ? -u(6) : u(6)), upTip.y, {
        ...plate,
        color: tokens.magenta,
        align: south ? "right" : "left",
      });
    }

    // ---- Winds that set out from there, seen from above ----
    drawLabel(ctx, t("viewTitle"), view.cx, view.top + titleRow / 2 + u(2), title);
    const windOn = activeKey === "accel" || activeKey === "drift";
    HEADINGS.forEach((name, heading) => {
      const a = heading * 90 * RAD;
      const out = (d: number) => ({ x: view.cx + d * Math.sin(a), y: view.cy - d * Math.cos(a) });
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.7);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      line(out(view.r * 0.12), out(view.r * 0.94));
      ctx.setLineDash([]);
      const letter = out(view.r + u(7));
      drawLabel(ctx, name, letter.x, letter.y, { ...small, align: "center" });

      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(windOn ? 3.5 : 2.5);
      ctx.beginPath();
      for (let i = 0; i <= 38; i++) {
        const p = windAt(heading, i / 40);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      const before = windAt(heading, 0.94);
      const tip = windAt(heading, 1);
      drawArrow(ctx, before.x, before.y, tip.x, tip.y, tokens.cyan, u(windOn ? 3.5 : 2.5), u(9));
    });
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(view.cx, view.cy, u(4.5), 0, Math.PI * 2);
    ctx.fill();
  });

  const turn = Math.abs(toDegreesPerHour(verticalSpin(latitude)));
  const accel = Math.abs(horizontalCoriolis(latitude, WIND)) * 1000;
  const drift = Math.abs(freeLevelPath(latitude, WIND, 3600).x) / 1000;
  const side = latitude > 0 ? t("toRight") : latitude < 0 ? t("toLeft") : "";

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
                label: t("vertical"),
                value: `${turn.toFixed(1)}°/h`,
                color: "var(--color-magenta)",
                guideKey: "vertical",
              },
              { label: t("accel"), value: `${accel.toFixed(2)} mm/s²`, guideKey: "accel" },
              {
                label: t("drift"),
                value: `${drift.toFixed(1)} km ${side}`.trim(),
                color: "var(--color-cyan)",
                guideKey: "drift",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={-90}
            max={90}
            step={1}
            onChange={setLatitude}
            display={`${south ? "−" : ""}${Math.abs(latitude)}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
