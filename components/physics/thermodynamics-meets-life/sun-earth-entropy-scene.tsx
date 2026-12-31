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
import { powerOfTen } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { EARTH_ALBEDO, planetBudget } from "@/lib/physics/thermodynamics/life-figures";

const scientific = (v: number, unit: string) => {
  const exponent = Math.floor(Math.log10(v));
  return `${(v / 10 ** exponent).toFixed(2)} × ${powerOfTen(exponent)} ${unit}`;
};

/**
 * FIG.33a — an Earth-sized planet takes in sunlight and sends out infrared.
 * The two bands of energy are equal. The band of entropy going out is wider
 * than the one coming in by T_sun/T_planet, and so is the number of photons.
 */
export function SunEarthEntropyScene() {
  const t = useTranslations("scenes.sunEarthEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 400, minHeight: 320, fullView: "fill" });
  const [albedo, setAlbedo] = useState(EARTH_ALBEDO);
  const [distance, setDistance] = useState(1);
  const now = planetBudget(albedo, distance);
  const photons = Math.round(now.ratio);

  // ---- Layout: a heading, then three rows of title, bands and values ----
  const u = (n: number) => n * tokens.scale;
  const heading = u(12);
  const room = height - u(24) - 3 * u(40) - u(6);
  const shares = { energy: 0.24, entropy: 0.48, photons: 0.28 } as const;
  let y = u(24);
  const row = (key: keyof typeof shares) => {
    const title = y + u(10);
    const top = y + u(20);
    const band = room * shares[key];
    y += u(40) + band;
    return { title, top, band, mid: top + band / 2, value: top + band + u(10) };
  };
  const rows = { energy: row("energy"), entropy: row("entropy"), photons: row("photons") };
  const planet = { x: width / 2, half: u(17) };
  const reach = { from: u(8), to: planet.x - planet.half - u(3), out: planet.x + planet.half + u(3), end: width - u(8) };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (Math.abs(px - planet.x) < planet.half && py > rows.energy.top) return "temperature";
    const over = (r: typeof rows.energy) => py > r.title - u(8) && py < r.value + u(8);
    if (over(rows.energy)) return "power";
    if (over(rows.entropy)) return px < planet.x ? "entropyIn" : "entropyOut";
    if (over(rows.photons)) return "ratio";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" } as const;

    const band = (x0: number, x1: number, mid: number, thickness: number, color: string, strong: boolean) => {
      const head = Math.min(u(14), (x1 - x0) / 3);
      const h = thickness / 2;
      ctx.beginPath();
      ctx.moveTo(x0, mid - h);
      ctx.lineTo(x1 - head, mid - h);
      ctx.lineTo(x1, mid);
      ctx.lineTo(x1 - head, mid + h);
      ctx.lineTo(x0, mid + h);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(color, strong ? 0.75 : 0.45);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 2 : 1);
      ctx.stroke();
    };

    // ---- The planet, across all three rows ----
    const top = rows.energy.top - u(2);
    const bottom = rows.photons.top + rows.photons.band + u(2);
    ctx.beginPath();
    ctx.roundRect?.(planet.x - planet.half, top, planet.half * 2, bottom - top, planet.half);
    ctx.fillStyle = hexToRgba(tokens.cyan, on("temperature") ? 0.35 : 0.18);
    ctx.fill();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("temperature") ? 2.5 : 1.25);
    ctx.stroke();

    drawLabel(ctx, t("sunlight"), reach.from, heading, { ...small, color: tokens.amber });
    drawLabel(ctx, t("planet"), planet.x, heading, { ...small, color: tokens.cyan, align: "center" });
    drawLabel(ctx, t("infrared"), reach.end, heading, { ...small, color: tokens.magenta, align: "right" });

    const { energy, entropy, photons: light } = rows;
    band(reach.from, reach.to, energy.mid, energy.band, tokens.amber, on("power"));
    band(reach.out, reach.end, energy.mid, energy.band, tokens.magenta, on("power"));
    band(reach.from, reach.to, entropy.mid, entropy.band / now.ratio, tokens.amber, on("entropyIn"));
    band(reach.out, reach.end, entropy.mid, entropy.band, tokens.magenta, on("entropyOut"));

    // ---- Photons: one in, `photons` out ----
    const lines = Math.max(2, Math.min(4, Math.floor(light.band / u(9))));
    const perLine = Math.ceil(photons / lines);
    const gapX = Math.min(u(12), (reach.end - reach.out - u(8)) / perLine);
    const gapY = Math.min(u(12), light.band / lines);
    const r = Math.min(u(3.5), gapX * 0.38, gapY * 0.38);
    const dot = (px: number, py: number, color: string) => {
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const inX = (reach.from + reach.to) / 2;
    dot(inX, light.mid, tokens.amber);
    if (on("ratio")) drawFocusRing(ctx, inX, light.mid, u(9), tokens.amber, tokens.scale);
    for (let i = 0; i < photons; i++) {
      const column = Math.floor(i / lines);
      dot(reach.out + u(8) + column * gapX, light.mid + ((i % lines) - (lines - 1) / 2) * gapY, tokens.magenta);
    }

    // ---- Titles over the planet, values under the bands ----
    const plate = { ...small, align: "center", plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, t("energyRow"), planet.x, energy.title, plate);
    drawLabel(ctx, t("entropyRow"), planet.x, entropy.title, plate);
    drawLabel(ctx, t("photonRow"), planet.x, light.title, plate);
    const value = (text: string, side: "in" | "out", at: number) =>
      drawLabel(ctx, text, side === "in" ? reach.from : reach.end, at, {
        ...small,
        direction: "ltr",
        color: tokens.textBright,
        align: side === "in" ? "left" : "right",
      });
    value(scientific(now.power, "W"), "in", energy.value);
    value(scientific(now.power, "W"), "out", energy.value);
    value(scientific(now.entropyIn, "W/K"), "in", entropy.value);
    value(scientific(now.entropyOut, "W/K"), "out", entropy.value);
    value("1", "in", light.value);
    value(String(photons), "out", light.value);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { ratio: now.ratio.toFixed(1) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("power"), value: scientific(now.power, "W"), guideKey: "power" },
              { label: t("temperature"), value: `${now.temperature.toFixed(0)} K`, color: "var(--color-cyan)", guideKey: "temperature" },
              { label: t("entropyIn"), value: scientific(now.entropyIn, "W/K"), color: "var(--color-amber)", guideKey: "entropyIn" },
              { label: t("entropyOut"), value: scientific(now.entropyOut, "W/K"), color: "var(--color-magenta)", guideKey: "entropyOut" },
              { label: t("ratio"), value: now.ratio.toFixed(1), guideKey: "ratio" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("albedo")}
            guideKey="albedo"
            value={albedo}
            min={0}
            max={0.9}
            step={0.05}
            onChange={setAlbedo}
            display={`${Math.round(albedo * 100)} %`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={0.4}
            max={5}
            step={0.1}
            onChange={setDistance}
            display={t("times", { n: distance.toFixed(1) })}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
