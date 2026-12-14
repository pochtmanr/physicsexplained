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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { plateRadius, tiltedCircle, tiltedCirclePoints } from "@/lib/physics/astrolabe";

/** Half-width of both panels in sphere radii: the lowest declination lands at 1.73. */
const REACH = 1.78;
const DECLINATIONS = [
  { key: "cancer", value: 23.4 },
  { key: "equator", value: 0 },
  { key: "capricorn", value: -23.4 },
] as const;
const TILTS = [
  { key: "ecliptic", value: 23.4 },
  { key: "horizon60", value: 30 },
] as const;
/** Points of the tilted circle projected one by one. */
const DOTS = 24;
/** Below this width the plate sits under the sphere, so the landing points can be dropped onto it. */
const STACK_BELOW = 560;

type Mode = "parallel" | "tilted";
const MODE_OF: Record<string, Mode> = {
  declination: "parallel",
  landing: "parallel",
  tilt: "tilted",
  centre: "tilted",
  radius: "tilted",
};

export function StereographicScene() {
  const t = useTranslations("scenes.stereographic");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [narrow, setNarrow] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: narrow ? 1.66 : 0.58,
    maxHeight: narrow ? 720 : 430,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setNarrow(width < STACK_BELOW), [width]);

  const [declination, setDeclination] = useState(23.4);
  const [tilt, setTilt] = useState(23.4);
  // The circle last touched is the one whose rays are drawn.
  const [mode, setMode] = useState<Mode>("parallel");
  const chooseDeclination = (v: number) => {
    setDeclination(v);
    setMode("parallel");
  };
  const chooseTilt = (v: number) => {
    setTilt(v);
    setMode("tilted");
  };

  const landing = plateRadius(declination);
  const circle = tiltedCircle(tilt);

  // ---- Layout: side view and plate, at one scale ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = height > width * 1.05;
  const titleRow = u(24);
  const panelW = stacked ? width : width / 2;
  const R = stacked
    ? Math.min((panelW - u(16)) / (2 * REACH), (height - titleRow * 2 - u(52)) / (2 + 2 * REACH))
    : Math.min((panelW - u(20)) / (2 * REACH), (height - titleRow - u(12)) / (2 * REACH));
  const side = stacked
    ? { x: width / 2, y: titleRow + u(18) + R }
    : { x: panelW / 2, y: titleRow + (height - titleRow) / 2 };
  const plate = stacked
    ? { x: width / 2, y: height - u(6) - R * REACH }
    : { x: panelW * 1.5, y: titleRow + (height - titleRow) / 2 };
  const plateTitleY = plate.y - R * REACH - u(8);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const ring = (x: number, r: number) => Math.abs(Math.hypot(px - x, py - plate.y) - r) < u(8);
    const parallelHit = () => {
      if (ring(plate.x, landing * R)) return "landing";
      for (const s of [1, -1]) {
        const x = side.x + s * landing * R;
        if (Math.hypot(px - x, py - side.y) < u(10)) return "landing";
      }
      const y = side.y - Math.sin((declination * Math.PI) / 180) * R;
      const half = Math.cos((declination * Math.PI) / 180) * R;
      return Math.abs(py - y) < u(7) && Math.abs(px - side.x) < half + u(8) ? "declination" : null;
    };
    const tiltedHit = () => {
      if (Math.hypot(px - plate.x - circle.centre * R, py - plate.y) < u(10)) return "centre";
      if (ring(plate.x + circle.centre * R, circle.r * R)) return "radius";
      const a = (tilt * Math.PI) / 180;
      const [dx, dy] = [px - side.x, side.y - py];
      const off = Math.abs(dx * Math.sin(a) - dy * Math.cos(a));
      return off < u(7) && Math.hypot(dx, dy) < R + u(8) ? "tilt" : null;
    };
    return mode === "parallel" ? (parallelHit() ?? tiltedHit()) : (tiltedHit() ?? parallelHit());
  });
  const { activeKey } = hover;
  const shown = (activeKey && MODE_OF[activeKey]) || mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const label = (text: string, x: number, y: number, extra = {}) =>
      drawLabel(ctx, text, x, y, {
        bounds,
        color: tokens.textLabel,
        direction: "inherit",
        font: tokens.fontHudSmall,
        scale,
        ...extra,
      });
    const south = { x: side.x, y: side.y + R };
    const isParallel = shown === "parallel";

    // Panel titles, each centred over its drawing.
    const title = { color: tokens.textDim, align: "center", font: tokens.fontLabel };
    label(t("sideTitle"), side.x, u(12), title);
    label(t("plateTitle"), plate.x, stacked ? plateTitleY : u(12), title);

    // ---- Sphere, from the side ----
    const shade = ctx.createRadialGradient(
      side.x - R * 0.35,
      side.y - R * 0.4,
      R * 0.1,
      side.x,
      side.y,
      R,
    );
    shade.addColorStop(0, hexToRgba(tokens.blue, 0.2));
    shade.addColorStop(1, hexToRgba(tokens.blue, 0.05));
    ctx.fillStyle = shade;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.25);
    ctx.beginPath();
    ctx.arc(side.x, side.y, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    line(side.x, side.y - R, side.x, side.y + R);
    ctx.setLineDash([]);
    // The plate, seen edge on.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    line(side.x - R * REACH, side.y, side.x + R * REACH, side.y);

    const drawSide = (kind: Mode, strong: boolean) => {
      const color = kind === "parallel" ? tokens.cyan : tokens.amber;
      const a = ((kind === "parallel" ? declination : tilt) * Math.PI) / 180;
      const ends =
        kind === "parallel"
          ? [
              { x: Math.cos(a), y: Math.sin(a), to: landing },
              { x: -Math.cos(a), y: Math.sin(a), to: -landing },
            ]
          : [
              { x: Math.cos(a), y: Math.sin(a), to: circle.near },
              { x: -Math.cos(a), y: -Math.sin(a), to: circle.far },
            ];
      ctx.globalAlpha = strong ? 1 : 0.35;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 2.5 : 1.5);
      line(
        side.x + ends[0].x * R,
        side.y - ends[0].y * R,
        side.x + ends[1].x * R,
        side.y - ends[1].y * R,
      );
      if (strong) {
        ends.forEach((p, i) => {
          const px = side.x + p.x * R;
          const py = side.y - p.y * R;
          const lx = side.x + p.to * R;
          // The ray ends at whichever is farther along it: the star or the plate.
          const beyond = p.y >= 0;
          ctx.lineWidth = u(i === 0 ? 1.75 : 1.25);
          ctx.setLineDash([u(5), u(4)]);
          line(south.x, south.y, beyond ? px : lx, beyond ? py : side.y);
          if (stacked) {
            // Drop the landing point onto the plate below.
            ctx.globalAlpha = 0.45;
            ctx.setLineDash([u(2), u(4)]);
            line(lx, side.y, lx, plate.y);
            ctx.globalAlpha = 1;
          }
          ctx.setLineDash([]);
          dot(px, py, u(4), color);
          ctx.fillStyle = tokens.bg;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(lx, side.y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      }
      ctx.globalAlpha = 1;
      if (activeKey === "landing" && kind === "parallel") {
        drawFocusRing(ctx, side.x + landing * R, side.y, u(9), color, scale);
      }
    };
    drawSide(isParallel ? "tilted" : "parallel", false);
    drawSide(shown, true);
    dot(side.x, side.y - R, u(3), tokens.textBright);
    dot(south.x, south.y, u(4.5), tokens.magenta);
    label(t("northPole"), side.x + u(8), side.y - R - u(8));
    label(t("southPole"), side.x + u(10), side.y + R + u(9), { color: tokens.magenta });

    // ---- Plate, from above ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    line(plate.x - R * REACH, plate.y, plate.x + R * REACH, plate.y);
    line(plate.x, plate.y - R * REACH, plate.x, plate.y + R * REACH);
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.arc(plate.x, plate.y, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(plate.x, plate.y, u(2.5), tokens.textBright);

    const drawPlate = (kind: Mode, strong: boolean) => {
      const color = kind === "parallel" ? tokens.cyan : tokens.amber;
      const c = kind === "parallel" ? { centre: 0, r: landing } : circle;
      ctx.globalAlpha = strong ? 1 : 0.35;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.arc(plate.x + c.centre * R, plate.y, c.r * R, 0, Math.PI * 2);
      if (strong) {
        ctx.fillStyle = hexToRgba(color, 0.08);
        ctx.fill();
      }
      ctx.stroke();
      if (strong && kind === "tilted") {
        for (const p of tiltedCirclePoints(tilt, DOTS)) {
          dot(plate.x + p.x * R, plate.y - p.y * R, u(3), color);
        }
        // The circle's own centre is not the pole.
        const x = plate.x + c.centre * R;
        ctx.lineWidth = u(1.75);
        line(x - u(5), plate.y - u(5), x + u(5), plate.y + u(5));
        line(x - u(5), plate.y + u(5), x + u(5), plate.y - u(5));
        if (activeKey === "centre") drawFocusRing(ctx, x, plate.y, u(11), color, scale);
        if (activeKey === "radius") line(x, plate.y, x, plate.y - c.r * R);
      }
      if (strong && kind === "parallel") {
        for (const s of [1, -1]) dot(plate.x + s * landing * R, plate.y, u(3.5), color);
        if (activeKey === "landing") line(plate.x, plate.y, plate.x + landing * R, plate.y);
      }
      ctx.globalAlpha = 1;
    };
    drawPlate(isParallel ? "tilted" : "parallel", false);
    drawPlate(shown, true);
    label(t("equatorLabel"), plate.x, plate.y + R + u(9), {
      align: "center",
      plate: hexToRgba(tokens.bg, 0.8),
    });
  });

  const { props: declinationLink } = useFigureLinkTarget("declination", "scene");
  const { props: tiltLink } = useFigureLinkTarget("tilt", "scene");
  // No minus sign on a value that rounds to zero.
  const degrees = (v: number) => `${v <= -0.05 ? "−" : ""}${Math.abs(v).toFixed(1)}°`;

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
                label: t("landing"),
                value: `${landing.toFixed(3)} R`,
                color: "var(--color-cyan)",
                guideKey: "landing",
              },
              {
                label: t("centre"),
                value: `${Math.abs(circle.centre).toFixed(3)} R`,
                color: "var(--color-amber)",
                guideKey: "centre",
              },
              {
                label: t("radius"),
                value: `${circle.r.toFixed(3)} R`,
                color: "var(--color-amber)",
                guideKey: "radius",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("declination")}
            guideKey="declination"
            value={declination}
            min={-30}
            max={90}
            step={0.1}
            onChange={chooseDeclination}
            display={degrees(declination)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...declinationLink}>
            {DECLINATIONS.map(({ key, value }) => (
              <Button
                key={key}
                active={shown === "parallel" && declination === value}
                onClick={() => chooseDeclination(value)}
              >
                {t(key)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("tilt")}
            guideKey="tilt"
            value={tilt}
            min={0}
            max={30}
            step={0.1}
            onChange={chooseTilt}
            display={degrees(tilt)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...tiltLink}>
            {TILTS.map(({ key, value }) => (
              <Button
                key={key}
                active={shown === "tilted" && tilt === value}
                onClick={() => chooseTilt(value)}
              >
                {t(key)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
