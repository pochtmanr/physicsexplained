"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  AIR_ATTRACTION,
  JOULE_1845,
  JOULE_RUN,
  jouleResult,
  jouleStateAt,
} from "@/lib/physics/thermodynamics/sealed-gas";

/** Water around the vessels, kg: the slider is logarithmic and ends at Joule's 16½ lb. */
const WATER_MIN = 0.01;
const WATER_MAX = JOULE_1845.water;
/** Ends of the scale for the water's change, K. */
const S_MIN = -2;
const S_MAX = 0.5;
const S_TICKS = [-2, -1.5, -1, -0.5, 0, 0.5];
const PA_PER_ATM = 101_325;

const celsius = (kelvin: number) => kelvin - 273.15;
const minus = (text: string) => text.replace("-", "−");
const whole = (v: number) => {
  const text = v.toFixed(0);
  return text === "-0" ? "0" : minus(text);
};
/** Two significant figures, so that a change of thousandths of a kelvin still shows. */
const change = (v: number) => (Math.abs(v) < 1e-9 ? "0" : minus(Number(v.toPrecision(2)).toString()));
const mass = (kg: number) => (kg < 1 ? `${(kg * 1000).toFixed(0)} g` : `${kg.toFixed(1)} kg`);

/**
 * FIG.08b — Joule's free expansion of 1845. Compressed air bursts into an
 * empty vessel under water. The reader chooses the gas and the amount of
 * water, and sees why Joule's thermometer could not show the cooling of air.
 */
export function JouleFreeExpansionScene() {
  const t = useTranslations("scenes.jouleFreeExpansion");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 380,
    minHeight: 300,
    fullView: "fill",
  });
  const [ideal, setIdeal] = useState(false);
  const [water, setWater] = useState<number>(WATER_MAX);
  const a = ideal ? 0 : AIR_ATTRACTION;
  const result = jouleResult(a, water);

  // ---- Layout: the bath above, the scale of the water's change below ----
  const u = (n: number) => n * tokens.scale;
  const bath = { left: u(8), right: width - u(8), top: u(8), bottom: height - u(78) };
  const cy = (bath.top + bath.bottom) / 2;
  const r = Math.min((bath.bottom - bath.top) * 0.36, width * 0.17);
  const vessels = [
    { key: "first", x: width * 0.27 },
    { key: "second", x: width * 0.73 },
  ] as const;
  // The jacket of water grows with the cube root of its mass, to fill the bath at Joule's value.
  const share = Math.cbrt(water / WATER_MAX);
  const mix = (tight: number, full: number) => tight + (full - tight) * share;
  const jacket = {
    left: mix(vessels[0].x - r - u(5), bath.left),
    right: mix(vessels[1].x + r + u(5), bath.right),
    top: mix(cy - r - u(5), bath.top),
    bottom: mix(cy + r + u(5), bath.bottom),
  };
  const scaleY = height - u(32);
  const scale = { left: u(24), right: width - u(24) };
  const toX = (k: number) => scale.left + ((k - S_MIN) / (S_MAX - S_MIN)) * (scale.right - scale.left);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    for (const v of vessels) if (Math.hypot(x - v.x, y - cy) < r + u(4)) return v.key;
    if (y > scaleY - u(28)) return "water";
    if (x > jacket.left && x < jacket.right && y > jacket.top && y < jacket.bottom) return "mass";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const now = jouleStateAt(time, a, water);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Water ----
    ctx.fillStyle = hexToRgba(tokens.blue, on("mass") ? 0.24 : 0.14);
    ctx.strokeStyle = on("mass") ? tokens.blue : tokens.axes;
    ctx.lineWidth = u(on("mass") ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.rect(jacket.left, jacket.top, jacket.right - jacket.left, jacket.bottom - jacket.top);
    ctx.fill();
    ctx.stroke();
    drawLabel(ctx, t("bath"), width / 2, cy + r * 0.72, { ...prose, align: "center" });

    // ---- Pipe and tap ----
    const pipe = u(5);
    const [x1, x2] = [vessels[0].x + r, vessels[1].x - r];
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(x1 - u(2), cy - pipe, x2 - x1 + u(4), pipe * 2);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    line(x1, cy - pipe, x2, cy - pipe);
    line(x1, cy + pipe, x2, cy + pipe);
    const open = time > JOULE_RUN.open;
    const mid = width / 2;
    ctx.strokeStyle = open ? tokens.mint : tokens.amber;
    ctx.lineWidth = u(3);
    if (!open) line(mid, cy - pipe, mid, cy + pipe);
    line(mid, cy - pipe, mid, cy - u(16));
    // The handle lies along the pipe when the tap is open and across it when shut.
    if (open) line(mid - u(9), cy - u(16), mid + u(9), cy - u(16));
    else line(mid, cy - u(16), mid, cy - u(26));
    if (open && now.rush < 1) {
      const reach = Math.min(u(14), (x2 - x1) / 2 - u(1));
      drawArrow(ctx, mid - reach, cy, mid + reach, cy, tokens.textBright, u(1.5), u(6));
    }

    // ---- Vessels: shade for pressure, tint for warmer or colder than the start ----
    const states = [
      { temperature: now.t1 as number | null, pressure: now.p1 },
      { temperature: now.t2, pressure: now.p2 },
    ];
    vessels.forEach((v, i) => {
      const { temperature, pressure } = states[i];
      ctx.beginPath();
      ctx.arc(v.x, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = tokens.bg;
      ctx.fill();
      const fill = pressure / JOULE_1845.p1;
      ctx.fillStyle = hexToRgba(tokens.textLabel, 0.3 * fill);
      ctx.fill();
      if (temperature !== null) {
        const delta = temperature - JOULE_1845.t0;
        const strength = Math.min(1, Math.abs(delta) / 60) * 0.4;
        ctx.fillStyle = hexToRgba(delta < 0 ? tokens.cyan : tokens.red, strength);
        ctx.fill();
      }
      ctx.strokeStyle = on(v.key) ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(on(v.key) ? 4 : 3);
      ctx.stroke();
      if (on(v.key)) drawFocusRing(ctx, v.x, cy, r + u(5), tokens.textBright, tokens.scale);
      if (temperature === null) {
        drawLabel(ctx, t("empty"), v.x, cy, { ...prose, align: "center" });
      } else {
        drawLabel(ctx, `${whole(celsius(temperature))} °C`, v.x, cy - u(9), {
          ...prose,
          direction: "ltr",
          color: tokens.textBright,
          align: "center",
        });
        drawLabel(ctx, `${(pressure / PA_PER_ATM).toFixed(1)} atm`, v.x, cy + u(9), { ...small, align: "center" });
      }
    });

    // ---- Change of the water ----
    drawLabel(ctx, t("scaleTitle"), width / 2, scaleY - u(32), { ...prose, align: "center" });
    ctx.strokeStyle = on("water") ? tokens.blue : tokens.axes;
    ctx.lineWidth = u(on("water") ? 2 : 1);
    line(scale.left, scaleY, scale.right, scaleY);
    for (const k of S_TICKS) {
      line(toX(k), scaleY, toX(k), scaleY + u(4));
      drawLabel(ctx, minus(String(k)), toX(k), scaleY + u(14), { ...small, align: "center" });
    }
    const x = toX(now.water);
    if (Math.abs(x - toX(0)) > 1) {
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(3);
      line(toX(0), scaleY, x, scaleY);
    }
    ctx.fillStyle = tokens.blue;
    ctx.beginPath();
    ctx.moveTo(x, scaleY - u(2));
    ctx.lineTo(x - u(5), scaleY - u(13));
    ctx.lineTo(x + u(5), scaleY - u(13));
    ctx.closePath();
    ctx.fill();
    if (on("water") || on("steps")) drawFocusRing(ctx, x, scaleY - u(8), u(11), tokens.blue, tokens.scale);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: JOULE_RUN.duration });
  const shown = jouleStateAt(playback.time, a, water);
  const { props: gasLink } = useFigureLinkTarget("gas", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("first"), value: `${whole(celsius(shown.t1))} °C`, guideKey: "first" },
              {
                label: t("second"),
                value: shown.t2 === null ? "—" : `${whole(celsius(shown.t2))} °C`,
                guideKey: "second",
              },
              { label: t("gasChange"), value: `${change(result.gas)} K`, guideKey: "gasChange" },
              {
                label: t("water"),
                value: `${change(result.water)} K`,
                color: "var(--color-blue)",
                guideKey: "water",
              },
              { label: t("steps"), value: result.steps < 10 ? result.steps.toFixed(1) : result.steps.toFixed(0), guideKey: "steps" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            <Button active={!ideal} aria-pressed={!ideal} onClick={() => setIdeal(false)}>
              {t("air")}
            </Button>
            <Button active={ideal} aria-pressed={ideal} onClick={() => setIdeal(true)}>
              {t("ideal")}
            </Button>
          </div>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={Math.log10(water)}
            min={Math.log10(WATER_MIN)}
            max={Math.log10(WATER_MAX)}
            step={0.001}
            onChange={(v) => setWater(Math.min(WATER_MAX, Math.max(WATER_MIN, 10 ** v)))}
            display={mass(water)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
