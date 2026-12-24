"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { EARTH_OMEGA } from "@/lib/physics/rotating-frame";
import { fullTurnHours } from "@/lib/physics/earth-rotation";
import { coneAngleSwept, tangentConeSector } from "@/lib/physics/moving-frames";

/** One turn of the Earth relative to the stars, hours, and hours shown per second. */
const DAY = fullTurnHours(90);
const HOURS_PER_SECOND = 2;
/** The marks left behind, hours apart. */
const MARK = 3;
/** Height from which the globe is seen, degrees above the equator. */
const VIEW = 28;
const RAD = Math.PI / 180;

type Vec3 = { x: number; y: number; z: number };

/**
 * Why the swing of a pendulum turns by 360° sin(latitude) in one turn of the
 * Earth: the cone that touches the globe along the circle of latitude, and the
 * same cone cut open and laid flat, where the swing keeps its direction.
 */
export function LatitudeConeScene() {
  const t = useTranslations("scenes.latitudeCone");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 440,
    minHeight: 440,
    initialWidth: 700,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(50);
  const sector = tangentConeSector(latitude);

  // ---- Layout ---- the globe, then the flat sector.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.2;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(26);
  const free = panelH - titleRow - u(10);
  const globeR = Math.min(panelW * 0.32, free * 0.34);
  const globe = { x: panelW / 2, y: titleRow + free - globeR - u(6) };
  const arrowLen = Math.max(u(16), globeR * 0.34);
  const flat = {
    x: (stacked ? 0 : panelW) + panelW / 2,
    y: (stacked ? panelH : 0) + titleRow + free / 2,
    // The swing arrows stand upright and reach past the arc by their own length.
    r: Math.min(panelW / 2 - u(22), free / 2 - arrowLen - u(4)),
  };

  /** Orthographic view of a point given in Earth radii, z along the axis. */
  const project = (p: Vec3) => ({
    x: globe.x + globeR * p.x,
    y: globe.y - globeR * (p.z * Math.cos(VIEW * RAD) + p.y * Math.sin(VIEW * RAD)),
    /** Positive on the side turned to the viewer. */
    depth: -p.y * Math.cos(VIEW * RAD) + p.z * Math.sin(VIEW * RAD),
  });
  const cosL = Math.cos(latitude * RAD);
  const sinL = Math.sin(latitude * RAD);
  /** Place on the circle of latitude; turning east runs towards +x on the near side. */
  const place = (turn: number): Vec3 => ({
    x: cosL * Math.sin(turn),
    y: -cosL * Math.cos(turn),
    z: sinL,
  });
  const north = (turn: number): Vec3 => ({
    x: -sinL * Math.sin(turn),
    y: sinL * Math.cos(turn),
    z: cosL,
  });
  const east = (turn: number): Vec3 => ({ x: Math.cos(turn), y: Math.sin(turn), z: 0 });
  /** Place on the flat sector: `swept` degrees round the tip from the start. */
  const onFlat = (swept: number, r = flat.r) => ({
    x: flat.x + r * Math.sin(swept * RAD),
    y: flat.y + r * Math.cos(swept * RAD),
  });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - flat.x, y - flat.y) <= flat.r + u(12)) {
      return Math.hypot(x - flat.x, y - flat.y) <= flat.r * 0.45 ? "sector" : "turned";
    }
    if (Math.hypot(x - globe.x, y - globe.y) <= globeR * 1.1) return "latitude";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DAY / HOURS_PER_SECOND,
    draw: (time) => {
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
      const hours = time * HOURS_PER_SECOND;
      const latOn = activeKey === "latitude";
      const turnedOn = activeKey === "turned";

      // ---- The globe and its cone ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, titleRow, panelW, panelH - titleRow);
      ctx.clip();
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(globe.x, globe.y, globeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const circle = (lat: number, color: string, lineWidth: number) => {
        for (const near of [false, true]) {
          ctx.strokeStyle = near ? color : hexToRgba(color, 0.3);
          ctx.lineWidth = lineWidth;
          ctx.beginPath();
          let pen = false;
          for (let i = 0; i <= 120; i++) {
            const a = (i / 120) * 2 * Math.PI;
            const p = project({
              x: Math.cos(lat * RAD) * Math.sin(a),
              y: -Math.cos(lat * RAD) * Math.cos(a),
              z: Math.sin(lat * RAD),
            });
            if (p.depth >= 0 === near) {
              if (pen) ctx.lineTo(p.x, p.y);
              else ctx.moveTo(p.x, p.y);
              pen = true;
            } else pen = false;
          }
          ctx.stroke();
        }
      };
      circle(0, tokens.axes, 1);
      circle(latitude, tokens.amber, u(latOn ? 3 : 2));
      // The cone: lines from the circle to its tip on the axis
      if (sinL < 0.999) {
        const tip = project({ x: 0, y: 0, z: 1 / sinL });
        ctx.strokeStyle = hexToRgba(tokens.amber, 0.45);
        ctx.lineWidth = u(1);
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
          const p = project(place((i / 12) * 2 * Math.PI));
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(tip.x, tip.y);
        }
        ctx.stroke();
      }
      /** The line of swing on the globe, `h` hours after the start. */
      const swingOnGlobe = (h: number, color: string, lineWidth: number) => {
        const turn = EARTH_OMEGA * h * 3600;
        const a = coneAngleSwept(latitude, h) * RAD;
        const at = place(turn);
        const n = north(turn);
        const e = east(turn);
        const s = arrowLen / globeR;
        const end = (sign: number) =>
          project({
            x: at.x + sign * s * (Math.cos(a) * n.x + Math.sin(a) * e.x),
            y: at.y + sign * s * (Math.cos(a) * n.y + Math.sin(a) * e.y),
            z: at.z + sign * s * (Math.cos(a) * n.z + Math.sin(a) * e.z),
          });
        const from = end(-1);
        const to = end(1);
        if (Math.hypot(to.x - from.x, to.y - from.y) < u(4)) return;
        drawArrow(ctx, from.x, from.y, to.x, to.y, color, lineWidth, u(6));
      };
      for (let h = 0; h < hours - 1e-6; h += MARK) {
        swingOnGlobe(h, hexToRgba(tokens.cyan, 0.35), u(1.5));
      }
      swingOnGlobe(hours, tokens.cyan, u(2.5));
      ctx.restore();
      drawLabel(ctx, t("globeTitle"), panelW / 2, u(14), title);

      // ---- The cone cut open and laid flat ----
      drawLabel(ctx, t("flatTitle"), flat.x, (stacked ? panelH : 0) + u(14), title);
      // Canvas angles: 90° points down, and east runs towards smaller angles.
      const down = 90 * RAD;
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "sector" ? 0.22 : 0.1);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "sector" ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(flat.x, flat.y);
      ctx.arc(flat.x, flat.y, flat.r, down, down - Math.min(sector, 359.99) * RAD, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // The way to the pole, here and now
      const swept = coneAngleSwept(latitude, hours);
      const here = onFlat(swept);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.moveTo(here.x, here.y);
      ctx.lineTo(flat.x, flat.y);
      ctx.stroke();
      ctx.setLineDash([]);
      // Angle between the way north and the swing
      if (swept > 3) {
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(turnedOn ? 3.5 : 2);
        ctx.beginPath();
        // North points from here to the tip; the swing points straight up.
        const northAngle = Math.atan2(flat.y - here.y, flat.x - here.x);
        ctx.arc(here.x, here.y, arrowLen * 0.6, northAngle, northAngle + swept * RAD);
        ctx.stroke();
      }
      const swingOnFlat = (h: number, color: string, lineWidth: number) => {
        const p = onFlat(coneAngleSwept(latitude, h));
        drawArrow(ctx, p.x, p.y + arrowLen, p.x, p.y - arrowLen, color, lineWidth, u(6));
      };
      for (let h = 0; h < hours - 1e-6; h += MARK) {
        swingOnFlat(h, hexToRgba(tokens.cyan, 0.35), u(1.5));
      }
      swingOnFlat(hours, tokens.cyan, u(turnedOn ? 3.5 : 2.5));
      drawLabel(ctx, `${sector.toFixed(0)}°`, flat.x, flat.y - (sector > 180 ? 0 : u(12)), {
        bounds,
        color: tokens.amber,
        font: tokens.fontHud,
        align: "center",
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    },
  });

  const hours = playback.time * HOURS_PER_SECOND;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" noteKey="scrub" note={t("clock")} />
          <SceneReadout
            items={[
              { label: t("elapsed"), value: `${hours.toFixed(1)} h`, guideKey: "scrub" },
              {
                label: t("turned"),
                value: `${coneAngleSwept(latitude, hours).toFixed(0)}°`,
                color: "var(--color-magenta)",
                guideKey: "turned",
              },
              {
                label: t("sector"),
                value: `${sector.toFixed(0)}°`,
                color: "var(--color-amber)",
                guideKey: "sector",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={10}
            max={90}
            step={5}
            onChange={setLatitude}
            display={`${latitude}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
