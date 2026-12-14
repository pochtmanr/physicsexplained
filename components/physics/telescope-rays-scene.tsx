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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  EYE_PUPIL_MM,
  exitPupil,
  exitPupilDistance,
  foldAtFlat,
  lightGain,
  magnification,
  traceTelescopeRay,
  type RayPoint,
} from "@/lib/physics/telescope";

/** Focal length of the objective lens or main mirror, in mm. */
const FOCAL = 400;
/** Angle of the second star from the axis, in degrees. */
const STAR_ANGLE = 0.5;
/**
 * Heights and angles are drawn this many times larger than lengths along the
 * axis, or the star's half degree would not be visible. The optics is linear
 * in both, so the enlarged drawing is itself a correct telescope.
 */
const STRETCH = 3;
/** Distance from the main mirror to the small flat one, in mm. */
const FLAT_AT = 240;
/** How much of the incoming light is drawn, in mm before the lens or mirror. */
const LEAD_LENS = 70;
const LEAD_MIRROR = 560;
/** Where the drawn light ends, in mm along its path. */
const END_Z = 622;
/** Half the largest aperture as drawn, and the tube around it, in mm. */
const MAX_HALF = (100 * STRETCH) / 2;
const TUBE_GAP = 9;

type Design = "refractor" | "reflector";
interface Point {
  x: number;
  y: number;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** Distance from a point to a polyline. */
function distanceTo(p: Point, line: Point[]): number {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1]!;
    const b = line[i]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const s = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(p.x - a.x - s * dx, p.y - a.y - s * dy));
  }
  return best;
}

/** Light from two stars through a refractor or a Newtonian reflector. */
export function TelescopeRaysScene() {
  const t = useTranslations("scenes.telescopeRays");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.82,
    maxHeight: 460,
    minHeight: 280,
    initialWidth: 560,
    fullView: "fill",
  });
  const [design, setDesign] = useState<Design>("refractor");
  const [aperture, setAperture] = useState(60);
  const [eyepiece, setEyepiece] = useState(40);

  const power = magnification(FOCAL, eyepiece);
  const beam = exitPupil(aperture, FOCAL, eyepiece);
  const enters = Math.min(1, (EYE_PUPIL_MM / beam) ** 2);

  const u = (n: number) => n * tokens.scale;
  const isLens = design === "refractor";
  const slope = ((STAR_ANGLE * Math.PI) / 180) * STRETCH;
  const half = (aperture * STRETCH) / 2;
  /** Where the eye sits: the plane in which the beams of both stars cross. */
  const eyeZ = FOCAL + eyepiece + exitPupilDistance(FOCAL, eyepiece);
  /** Widest extent of either drawing, so switching or sliding never rescales it. */
  const scale = Math.min(
    (width - u(24)) / 690,
    (height - u(24)) / 552,
  );

  // Model millimetres → canvas pixels.
  const lensLeft = width / 2 - (690 * scale) / 2 + LEAD_LENS * scale;
  const mirrorX = width / 2 + 285 * scale;
  const axisY = isLens ? height / 2 + u(10) : height - u(12) - (MAX_HALF + TUBE_GAP + 6) * scale;
  const toPx = (p: RayPoint): Point =>
    isLens
      ? { x: lensLeft + p.z * scale, y: axisY - p.y * scale }
      : { x: mirrorX - p.z * scale, y: axisY - p.y * scale };

  /** Rays of one star as canvas polylines; `open` is false when the iris stops one. */
  const raysOf = (starSlope: number) => {
    // The small flat mirror shades the middle of the main one, so no ray starts there.
    const heights = isLens ? [-0.94, 0, 0.94] : [-0.94, -0.76, 0.78, 0.94];
    return heights.map((f) => {
      const y = f * half;
      const path = traceTelescopeRay({
        y,
        slope: starSlope,
        fo: FOCAL,
        fe: eyepiece,
        zStart: isLens ? -LEAD_LENS : -LEAD_MIRROR,
        zEnd: END_Z,
      });
      const last = path[3]!;
      const end = path[4]!;
      const atEye = last.y + ((end.y - last.y) * (eyeZ - last.z)) / (end.z - last.z);
      const open = Math.abs(atEye) <= (EYE_PUPIL_MM * STRETCH) / 2 + 1e-6;
      if (!open) path[4] = { z: eyeZ, y: atEye };
      if (isLens) return { points: path.map(toPx), open };
      // The incoming stretch runs down the tube towards the mirror; after the
      // mirror the light comes back up it and turns at the flat.
      const incoming = { z: LEAD_MIRROR, y: path[0]!.y };
      const sag = (y * y) / (4 * FOCAL);
      const back = [{ z: sag, y }, ...path.slice(2)];
      return { points: [incoming, ...foldAtFlat(back, FLAT_AT)].map(toPx), open };
    });
  };
  const axisRays = raysOf(0);
  const starRays = raysOf(slope);

  /** Centre of something at distance z along the light path, and the way light travels there. */
  const place = (z: number) => {
    if (isLens) return { ...toPx({ z, y: 0 }), along: { x: 1, y: 0 } };
    const p = toPx({ z: FLAT_AT, y: z - FLAT_AT });
    return { ...p, along: { x: 0, y: -1 } };
  };
  const eyeLens = place(FOCAL + eyepiece);
  const eyeSpot = place(eyeZ);
  const eyeLensHalf =
    Math.max(half / power + slope * (FOCAL + eyepiece), (EYE_PUPIL_MM * STRETCH) / 2) + 8;

  const hover = useSceneHover(canvasRef, (x, y) => {
    const near = (p: Point, r: number) => Math.hypot(x - p.x, y - p.y) <= r;
    if (near(eyeSpot, Math.max(u(14), 24 * scale))) return "exitPupil";
    if (near(eyeLens, Math.max(u(12), (eyeLensHalf + 4) * scale))) return "eyepiece";
    const front = toPx({ z: 0, y: 0 });
    if (Math.abs(x - front.x) <= u(12) && Math.abs(y - front.y) <= half * scale + u(6)) return "aperture";
    const p = { x, y };
    if (starRays.some((r) => distanceTo(p, r.points) <= u(5))) return "angle";
    if (axisRays.some((r) => distanceTo(p, r.points) <= u(5))) return "light";
    return null;
  });
  const { activeKey } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const line = (points: Point[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };
    const model = (z: number, y: number) => toPx({ z, y });
    /** A segment across the light at the eyepiece end: offsets in model mm. */
    const across = (c: { x: number; y: number; along: Point }, from: number, to: number) => {
      const n = { x: -c.along.y, y: c.along.x };
      line([
        { x: c.x + n.x * from * scale, y: c.y + n.y * from * scale },
        { x: c.x + n.x * to * scale, y: c.y + n.y * to * scale },
      ]);
    };
    const lens = (c: { x: number; y: number; along: Point }, h: number, bulge: number, on: boolean) => {
      const n = { x: -c.along.y, y: c.along.x };
      const tip = (s: number) => ({ x: c.x + n.x * s * h * scale, y: c.y + n.y * s * h * scale });
      const belly = (s: number) => ({
        x: c.x + c.along.x * s * 2 * bulge * scale,
        y: c.y + c.along.y * s * 2 * bulge * scale,
      });
      const a = tip(1);
      const b = tip(-1);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(belly(1).x, belly(1).y, b.x, b.y);
      ctx.quadraticCurveTo(belly(-1).x, belly(-1).y, a.x, a.y);
      ctx.fillStyle = hexToRgba(tokens.blue, on ? 0.45 : 0.22);
      ctx.fill();
      ctx.strokeStyle = on ? tokens.textBright : tokens.blue;
      ctx.lineWidth = u(on ? 2 : 1.25);
      ctx.stroke();
    };
    const opticsOn = activeKey === "aperture" || activeKey === "light";

    // ---- Axis ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(6), u(3), u(1), u(3)]);
    if (isLens) line([model(-LEAD_LENS, 0), model(END_Z, 0)]);
    else {
      line([model(LEAD_MIRROR, 0), model(0, 0)]);
      line([model(FLAT_AT, 0), model(FLAT_AT, END_Z - FLAT_AT)]);
    }
    ctx.setLineDash([]);

    // ---- Tube ----
    const wall = half + TUBE_GAP;
    const neck = eyeLensHalf + 3;
    ctx.strokeStyle = activeKey === "design" ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = u(1.5);
    if (isLens) {
      const joint = FOCAL * 0.72;
      const inner = Math.min(wall, neck);
      for (const s of [1, -1]) {
        line([
          model(-6, s * wall),
          model(joint, s * wall),
          model(joint, s * inner),
          model(FOCAL + eyepiece + 4, s * inner),
        ]);
      }
    } else {
      const mouth = 478;
      const top = FOCAL + eyepiece + 4 - FLAT_AT;
      line([model(mouth, -wall), model(-12, -wall), model(-12, wall), model(FLAT_AT - neck, wall), model(FLAT_AT - neck, top)]);
      line([model(mouth, wall), model(FLAT_AT + neck, wall), model(FLAT_AT + neck, top)]);
    }

    // ---- Light ----
    const bundle = (rays: typeof axisRays, color: string, on: boolean, dim: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2 : 1.25);
      ctx.globalAlpha = dim ? 0.35 : 1;
      for (const ray of rays) line(ray.points);
      ctx.globalAlpha = 1;
    };
    const starOn = activeKey === "angle" || activeKey === "magnification";
    const axisOn = activeKey === "light";
    bundle(axisRays, tokens.amber, axisOn, starOn);
    bundle(starRays, tokens.magenta, starOn, axisOn);

    // ---- Glass and mirrors ----
    const front = model(0, 0);
    if (isLens) {
      lens({ ...front, along: { x: 1, y: 0 } }, half + 4, 7, opticsOn);
    } else {
      const edge = half + 5;
      ctx.strokeStyle = opticsOn ? tokens.textBright : tokens.blue;
      ctx.lineWidth = u(opticsOn ? 4 : 3);
      const arc: Point[] = [];
      for (let k = -12; k <= 12; k++) {
        const y = (edge * k) / 12;
        arc.push(model((y * y) / (4 * FOCAL), y));
      }
      line(arc);
      // The flat reaches just past the outermost rays that meet it.
      const reach = (h: number, m: number) => {
        const edgeLine = (image: number, start: number) => {
          const k = (image - start) / FOCAL;
          return (start + k * FLAT_AT) / (1 - k);
        };
        return edgeLine(m * FOCAL, h);
      };
      const ends = [reach(half, 0), reach(half, slope), reach(-half, 0), reach(-half, slope)];
      const hi = Math.max(...ends) + 2;
      const lo = Math.min(...ends) - 2;
      ctx.strokeStyle = activeKey === "design" ? tokens.textBright : tokens.blue;
      ctx.lineWidth = u(3);
      line([model(FLAT_AT + hi, hi), model(FLAT_AT + lo, lo)]);
    }
    lens(eyeLens, eyeLensHalf, 4, activeKey === "eyepiece" || activeKey === "magnification");

    // ---- Focal plane and the eye's pupil ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    across(place(FOCAL), -22, 22);
    ctx.setLineDash([]);
    const gapHalf = (EYE_PUPIL_MM * STRETCH) / 2;
    const irisEnd = Math.max(gapHalf + 14, (beam * STRETCH) / 2 + 6);
    const eyeOn = activeKey === "exitPupil" || activeKey === "enters";
    ctx.strokeStyle = eyeOn ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(eyeOn ? 4 : 3);
    across(eyeSpot, gapHalf, irisEnd);
    across(eyeSpot, -gapHalf, -irisEnd);

    // ---- Names and angles ----
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" as const };
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale };
    const legendX = u(8);
    drawLabel(ctx, t("starAxis"), legendX, u(14), { ...small, color: tokens.amber });
    drawLabel(ctx, t("starOff", { angle: STAR_ANGLE }), legendX, u(30), { ...small, color: tokens.magenta });
    const focus = place(FOCAL);
    if (isLens) {
      drawLabel(ctx, t("focus"), focus.x, focus.y + (eyeLensHalf + 3) * scale + u(11), {
        ...plate,
        color: tokens.mint,
        align: "center",
      });
      drawLabel(ctx, t("eye"), eyeSpot.x, eyeSpot.y - irisEnd * scale - u(10), {
        ...plate,
        color: tokens.textDim,
        align: "center",
      });
    } else {
      drawLabel(ctx, t("focus"), focus.x - (neck + 4) * scale - u(4), focus.y, {
        ...plate,
        color: tokens.mint,
        align: "right",
      });
      drawLabel(ctx, t("eye"), eyeSpot.x - irisEnd * scale - u(6), eyeSpot.y, {
        ...plate,
        color: tokens.textDim,
        align: "right",
      });
    }
    // The angle at which the off-axis star leaves, beside its middle ray.
    const spread = END_Z - FOCAL - eyepiece;
    const exitHeight = slope * (FOCAL + eyepiece) - slope * power * spread;
    const tip = isLens ? model(END_Z, exitHeight) : model(FLAT_AT + exitHeight, END_Z - FLAT_AT);
    drawLabel(
      ctx,
      `${(power * STAR_ANGLE).toFixed(1)}°`,
      isLens ? tip.x : tip.x + u(8),
      isLens ? tip.y + u(12) : tip.y + u(6),
      {
        ...plate,
        color: starOn ? tokens.textBright : tokens.magenta,
        align: isLens ? "right" : "left",
        direction: "ltr",
      },
    );
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(isLens ? "ariaRefractor" : "ariaReflector")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("magnification"), value: `${power.toFixed(1)}×`, guideKey: "magnification" },
              {
                label: t("angle"),
                value: `${STAR_ANGLE}° → ${(power * STAR_ANGLE).toFixed(1)}°`,
                color: "var(--color-magenta)",
                guideKey: "angle",
              },
              {
                label: t("light"),
                value: `${lightGain(aperture).toFixed(0)}×`,
                color: "var(--color-amber)",
                guideKey: "light",
              },
              { label: t("exitPupil"), value: `${beam.toFixed(1)} mm`, guideKey: "exitPupil" },
              { label: t("enters"), value: `${(enters * 100).toFixed(0)} %`, guideKey: "enters" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="design">
            <Button active={isLens} aria-pressed={isLens} onClick={() => setDesign("refractor")}>
              {t("refractor")}
            </Button>
            <Button active={!isLens} aria-pressed={!isLens} onClick={() => setDesign("reflector")}>
              {t("reflector")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("aperture")}
            guideKey="aperture"
            value={aperture}
            min={30}
            max={100}
            step={5}
            onChange={setAperture}
            display={`${aperture} mm`}
          />
          <SceneSlider
            label={t("eyepiece")}
            guideKey="eyepiece"
            value={eyepiece}
            min={20}
            max={80}
            step={5}
            onChange={setEyepiece}
            display={`${eyepiece} mm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
