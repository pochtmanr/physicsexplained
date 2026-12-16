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
import {
  PRESETS,
  SOLAR_RS_KM,
  compareHorizon,
} from "@/components/playgrounds/black-hole/presets";
import {
  M_SUN_KG,
  horizonMeanDensity,
  horizonTidalG,
} from "@/lib/physics/relativity/the-event-horizon";
import { formatPow } from "@/lib/physics/format-pow";
import { formatSi } from "@/lib/physics/format-si";

const TAU = Math.PI * 2;
/** Inline height cap. */
const MAX_HEIGHT = 340;
/** Slider range, log₁₀ of the mass in Suns: from about the Earth to past M87*. */
const LOG_MIN = -6;
const LOG_MAX = 10;
/** The Earth's mass in Suns. */
const EARTH_SOLAR = 5.972e24 / M_SUN_KG;
/** Below this radius (px) a circle gets a dashed ring so it can be found. */
const FIND_RADIUS = 3;

const MARKS = [
  { id: "earth", massSolar: EARTH_SOLAR },
  { id: "sun", massSolar: 1 },
  { id: "cygX1", massSolar: PRESETS["cyg-x1"].massSolar },
  { id: "sgrA", massSolar: PRESETS["sgr-a"].massSolar },
  { id: "m87", massSolar: PRESETS.m87.massSolar },
] as const;

/**
 * FIG.44d — the horizon to scale.
 *
 * The horizon of a hole of mass M (r_s = 2GM/c², 2.95 km per Sun) drawn
 * beside the largest familiar thing it is wider than: a city, the Earth, the
 * Sun, the Earth's orbit or Neptune's, the same comparisons as in the black
 * hole playground (`compareHorizon`). Both circles share one scale. Readouts
 * add two numbers that fall as 1/M²: the mass over the volume inside r_s, and
 * the head-to-foot stretch at the horizon.
 */
export function HorizonScaleScene() {
  const t = useTranslations("scenes.horizonScale");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.48,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 640,
    fullView: "fill",
  });
  const [logM, setLogM] = useState(Math.log10(PRESETS["sgr-a"].massSolar));
  const massSolar = 10 ** logM;
  const rsKm = massSolar * SOLAR_RS_KM;
  const cmp = compareHorizon(2 * rsKm);
  const massKg = massSolar * M_SUN_KG;
  const density = horizonMeanDensity(massKg);
  const tidal = horizonTidalG(massKg);

  // ---- Layout: two circles on a baseline, the larger as big as fits ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const padT = u(18);
  const labelH = u(30);
  const baseline = height - labelH;
  const gap = u(40);
  const size = Math.max(u(20), Math.min(baseline - padT, (width - 2 * u(24) - gap) / 2));
  const horizonD = cmp.ratio >= 1 ? size : size * cmp.ratio;
  const refD = cmp.ratio >= 1 ? size / cmp.ratio : size;
  const start = (width - (horizonD + gap + refD)) / 2;
  const horizon = { cx: start + horizonD / 2, cy: baseline - horizonD / 2, r: horizonD / 2 };
  const ref = { cx: start + horizonD + gap + refD / 2, cy: baseline - refD / 2, r: refD / 2 };
  const orbit = cmp.ref.kind === "orbit";

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const reach = u(9);
    if (Math.hypot(x - horizon.cx, y - horizon.cy) <= Math.max(horizon.r, FIND_RADIUS * 3) + reach) {
      return "radius";
    }
    if (Math.hypot(x - ref.cx, y - ref.cy) <= Math.max(ref.r, FIND_RADIUS * 3) + reach) {
      return "comparison";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(u(12), baseline + 0.5);
    ctx.lineTo(width - u(12), baseline + 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // The horizon: a tinted disc with an amber edge.
    ctx.fillStyle = hexToRgba(tokens.amber, 0.18);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = on("radius") ? u(3) : u(1.5);
    ctx.beginPath();
    ctx.arc(horizon.cx, horizon.cy, Math.max(horizon.r, 0.5), 0, TAU);
    ctx.fill();
    ctx.stroke();

    // The thing it is compared with.
    const refColor = cmp.ref.id === "sun" ? tokens.amber : tokens.cyan;
    if (orbit) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = on("comparison") ? u(3) : u(1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.arc(ref.cx, ref.cy, Math.max(ref.r, 0.5), 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      // The Sun at the centre, as a marker; not to scale.
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(ref.cx, ref.cy, u(2.5), 0, TAU);
      ctx.fill();
    } else {
      ctx.fillStyle = hexToRgba(refColor, 0.45);
      ctx.strokeStyle = refColor;
      ctx.lineWidth = on("comparison") ? u(3) : u(1.2);
      ctx.beginPath();
      ctx.arc(ref.cx, ref.cy, Math.max(ref.r, 0.5), 0, TAU);
      ctx.fill();
      ctx.stroke();
    }

    for (const c of [horizon, ref]) {
      if (c.r >= FIND_RADIUS) continue;
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(2)]);
      ctx.beginPath();
      ctx.arc(c.cx, c.cy, u(9), 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (on("radius")) drawFocusRing(ctx, horizon.cx, horizon.cy, Math.max(horizon.r, u(9)) + u(5), tokens.amber, scale);
    if (on("comparison")) drawFocusRing(ctx, ref.cx, ref.cy, Math.max(ref.r, u(9)) + u(5), tokens.cyan, scale);

    drawLabel(ctx, t("horizon"), horizon.cx, baseline + u(8), {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudLarge,
      align: "center",
      baseline: "top",
      scale,
    });
    drawLabel(ctx, t(`refs.${cmp.ref.id}`), ref.cx, baseline + u(8), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudLarge,
      align: "center",
      baseline: "top",
      scale,
    });
  }, [tokens, width, height, activeKey, scale, baseline, horizon.cx, horizon.cy, horizon.r, ref.cx, ref.cy, ref.r, orbit, cmp.ref.id, t]);

  const ratio = cmp.ratio >= 1 ? cmp.ratio : 1 / cmp.ratio;
  const comparison = t(cmp.ratio >= 1 ? "bigger" : "smaller", {
    ratio: formatPow(ratio, ratio < 10 ? 2 : 3),
    name: t(`refs.${cmp.ref.id}`),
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
              { label: "M", value: `${formatPow(massSolar)} M☉`, guideKey: "mass" },
              { label: "r_s", value: formatSi(rsKm * 1000, "m"), color: "var(--color-amber)", guideKey: "radius" },
              { label: t("comparisonLabel"), value: comparison, guideKey: "comparison" },
              { label: t("densityLabel"), value: `${formatPow(density)} kg/m³`, guideKey: "density" },
              { label: t("tidalLabel"), value: `${formatPow(tidal)} g/m`, guideKey: "tidal" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="M"
            ariaLabel={t("mass")}
            guideKey="mass"
            value={logM}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.01}
            onChange={setLogM}
            display={`${formatPow(massSolar, 2)} M☉`}
          />
          <div className="flex flex-wrap gap-2">
            {MARKS.map((m) => (
              <Button
                key={m.id}
                size="sm"
                active={Math.abs(logM - Math.log10(m.massSolar)) < 0.005}
                onClick={() => setLogM(Math.log10(m.massSolar))}
              >
                {t(`marks.${m.id}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
