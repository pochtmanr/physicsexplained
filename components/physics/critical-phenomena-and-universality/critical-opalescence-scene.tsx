"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  mixHex,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CO2_CRITICAL,
  SLICE_POINTS,
  co2CorrelationLength,
  co2Gap,
  co2Permittivity,
  co2Turbidity,
  densitySlice,
  gravitySag,
  patchLifetime,
  scatteredShare,
} from "@/lib/physics/thermodynamics/critical-figures";

/** Side of the magnified slice and the vacuum wavelength of the light, m. */
const SLICE = 2e-6;
const LIGHT = 550e-9;
/** The slider holds −log₁₀ of the distance from T_c in kelvin, so it moves towards T_c. */
const NEAR = { min: -1, max: 3, start: 0 } as const;

function withUnit(value: number, units: readonly (readonly [number, string])[]): string {
  const [size, name] = units.find(([s]) => value >= s * 0.9995) ?? units[units.length - 1];
  return `${Number((value / size).toPrecision(2))} ${name}`;
}
const formatTime = (s: number) => withUnit(s, [[1e-3, "ms"], [1e-6, "µs"], [1e-9, "ns"], [1e-12, "ps"]]);
const formatKelvin = (K: number) => withUnit(K, [[1, "K"], [1e-3, "mK"]]);
const formatPercent = (share: number) => `${Number((share * 100).toPrecision(2))} %`;

/** Red, green and blue of a "#rrggbb" colour. */
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/**
 * FIG.26a — carbon dioxide close to its critical point. One side shows a cell
 * one centimetre deep with stripes behind it; the other a slice two
 * micrometres wide with patches at their real size.
 */
export function CriticalOpalescenceScene() {
  const t = useTranslations("scenes.criticalOpalescence");
  const { props: sideLink } = useFigureLinkTarget("side", "scene");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: 380,
    minHeight: 240,
    fullView: "fill",
  });
  const [near, setNear] = useState<number>(NEAR.start);
  const [above, setAbove] = useState(true);
  const kelvin = 10 ** -near;
  const reduced = ((above ? 1 : -1) * kelvin) / CO2_CRITICAL.tcK;
  const xi = co2CorrelationLength(reduced);
  const lost = scatteredShare(co2Turbidity(reduced, LIGHT));
  const gap = co2Gap(reduced);
  const sag = gravitySag(reduced);
  const field = useMemo(() => densitySlice(xi / SLICE), [xi]);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const side = Math.max(u(100), Math.min(height - u(68), (width - u(56)) * 0.68));
  const cellWidth = Math.min(side * 0.65, width - side - u(56));
  const top = u(28) + Math.max(0, (height - u(68) - side) / 2);
  const cell = { x: (width - cellWidth - side - u(24)) / 2, y: top, w: cellWidth, h: side };
  const slice = { x: cell.x + cellWidth + u(24), y: top };
  const wave = (LIGHT / Math.sqrt(co2Permittivity(CO2_CRITICAL.rhoC)) / SLICE) * side;
  const waveY = slice.y + side + u(18);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const inHeight = y >= top && y <= top + side;
    if (x >= cell.x && x <= cell.x + cell.w && inHeight) {
      return !above && Math.abs(y - (top + side / 2)) < u(10) ? "gap" : "scattered";
    }
    if (x >= slice.x && x <= slice.x + side) {
      if (inHeight) return "xi";
      if (Math.abs(y - waveY) < u(12)) return "light";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale, color: tokens.textBright, align: "center" } as const;
    /** From thin (0) to dense (1). */
    const share = gap / (2.6 * CO2_CRITICAL.rhoC);
    const colour = (density: number) => mixHex(tokens.amber, tokens.blue, Math.min(1, Math.max(0, density)), 0.45);

    // ---- The cell: stripes behind the fluid, then the light scattered on the way ----
    const middle = cell.y + cell.h / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(cell.x, cell.y, cell.w, cell.h);
    ctx.clip();
    ctx.fillStyle = colour(0.5 - share);
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h / 2);
    ctx.fillStyle = colour(0.5 + share);
    ctx.fillRect(cell.x, middle, cell.w, cell.h / 2);
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.75 * (1 - lost));
    ctx.lineWidth = u(3);
    ctx.beginPath();
    for (let x = cell.x - cell.h; x < cell.x + cell.w; x += u(16)) {
      ctx.moveTo(x, cell.y + cell.h);
      ctx.lineTo(x + cell.h, cell.y);
    }
    ctx.stroke();
    ctx.fillStyle = `rgb(255 255 255 / ${0.8 * lost})`;
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
    if (!above) {
      ctx.strokeStyle = activeKey === "gap" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(activeKey === "gap" ? 3 : 1.5);
      ctx.beginPath();
      ctx.moveTo(cell.x, middle);
      ctx.lineTo(cell.x + cell.w, middle);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = activeKey === "scattered" ? tokens.cyan : tokens.axes;
    ctx.lineWidth = activeKey === "scattered" ? u(2) : 1;
    ctx.strokeRect(cell.x, cell.y, cell.w, cell.h);
    const centre = cell.x + cell.w / 2;
    drawLabel(ctx, t("cell"), centre, cell.y - u(13), { ...small, align: "center" });
    if (above) drawLabel(ctx, t("oneFluid"), centre, middle, plate);
    else {
      drawLabel(ctx, t("vapour"), centre, cell.y + cell.h * 0.25, plate);
      drawLabel(ctx, t("liquid"), centre, cell.y + cell.h * 0.75, plate);
    }

    // ---- The magnified slice ----
    const sheet = document.createElement("canvas");
    sheet.width = SLICE_POINTS;
    sheet.height = SLICE_POINTS;
    const inner = sheet.getContext("2d");
    if (inner) {
      const thin = channels(tokens.amber);
      const dense = channels(tokens.blue);
      const image = inner.createImageData(SLICE_POINTS, SLICE_POINTS);
      field.forEach((v, i) => {
        const f = Math.min(1, Math.max(0, 0.5 + 0.22 * v));
        for (let c = 0; c < 3; c++) image.data[4 * i + c] = thin[c] + f * (dense[c] - thin[c]);
        image.data[4 * i + 3] = 215;
      });
      inner.putImageData(image, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(sheet, slice.x, slice.y, side, side);
    }
    ctx.strokeStyle = activeKey === "xi" ? tokens.cyan : tokens.axes;
    ctx.lineWidth = activeKey === "xi" ? u(2) : 1;
    ctx.strokeRect(slice.x, slice.y, side, side);
    drawLabel(ctx, t("slice"), slice.x + side / 2, slice.y - u(13), { ...small, align: "center" });

    // ---- ξ as a bar, and the light at the same scale ----
    const bar = Math.max(1, (xi / SLICE) * side);
    const barX = slice.x + u(10);
    const barY = slice.y + side - u(12);
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(barX - u(3), barY - u(4), bar + u(6), u(8));
    ctx.fillStyle = tokens.textBright;
    ctx.fillRect(barX, barY - u(1.5), bar, u(3));
    drawLabel(ctx, `ξ = ${Number((xi * 1e9).toPrecision(2))} nm`, barX - u(3), barY - u(7), {
      ...plate,
      align: "left",
      baseline: "bottom",
      direction: "ltr",
    });
    ctx.strokeStyle = activeKey === "light" ? tokens.textBright : tokens.green;
    ctx.lineWidth = u(activeKey === "light" ? 2.5 : 1.75);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const x = slice.x + (i / 60) * 2 * wave;
      const y = waveY - Math.sin((i / 60) * 4 * Math.PI) * u(6);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawLabel(ctx, t("light"), slice.x + 2 * wave + u(8), waveY, small);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(above ? "ariaAbove" : "ariaBelow", { distance: formatKelvin(kelvin) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("xi"), value: `${Number((xi * 1e9).toPrecision(2))} nm`, guideKey: "xi" },
              { label: t("scattered"), value: formatPercent(lost), guideKey: "scattered" },
              { label: t("lifetime"), value: formatTime(patchLifetime(reduced)), guideKey: "lifetime" },
              { label: t("gap"), value: `${Number(gap.toPrecision(2))} kg/m³`, guideKey: "gap" },
              { label: t("sag"), value: sag > 0.1 ? t("large") : formatPercent(sag), guideKey: "sag" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={near}
            min={NEAR.min}
            max={NEAR.max}
            step={0.05}
            onChange={setNear}
            display={formatKelvin(kelvin)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...sideLink}>
            <Button active={!above} aria-pressed={!above} onClick={() => setAbove(false)}>
              {t("below")}
            </Button>
            <Button active={above} aria-pressed={above} onClick={() => setAbove(true)}>
              {t("above")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
