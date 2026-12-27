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
import {
  dot,
  drawPvAxes,
  drawStateGuides,
  pvFrame,
  strokePath,
  traceUnder,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { COPPER_HEAT, blockPath, expandWithBlock } from "@/lib/physics/thermodynamics/dictionary-reservoir";
import { GAS_T, GAS_V } from "@/lib/physics/thermodynamics/pv-paths";

const DURATION = 6;
const V_END = 0.025;
const V_MAX = 0.032;
const P_MAX = 300_000;
/** Mass of the copper block, kg; the slider moves in equal ratios. */
const MASS = { min: 0.01, max: 100, start: 0.1 };
/** Heat capacity that stands for a block without limit, J/K. */
const ENDLESS = 1e12;

const mass = (kg: number) => (kg < 0.995 ? `${Number((kg * 1000).toPrecision(2))} g` : `${Number(kg.toPrecision(2))} kg`);
const change = (k: number) => (k < 1e-9 ? "0 K" : `${k >= 10 ? k.toFixed(0) : Number(k.toPrecision(2))} K`);

/**
 * Heat reservoir, FIG.1 of the dictionary article: one mole of gas expands
 * from 10 to 25 L and takes heat from a copper block. The larger the block,
 * the less both cool, and the path moves from the adiabat to the isotherm.
 */
export function ReservoirSizeScene() {
  const t = useTranslations("scenes.reservoirSize");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 390,
    initialWidth: 600,
    fullView: "fill",
  });
  const [kg, setKg] = useState(MASS.start);
  const C = kg * COPPER_HEAT;

  // ── Layout: the cylinder on its block, and the diagram beside or below it ──
  const u = (n: number) => n * tokens.scale;
  const narrow = width < u(520);
  const side = narrow ? width : Math.min(width * 0.36, u(400));
  const floor = narrow ? height * 0.44 : height - u(8);
  const cylinder = { w: Math.min(side * 0.42, u(150)), top: u(10), base: floor * 0.58 };
  const middle = side / 2;
  const share = Math.cbrt(kg / MASS.max);
  const room = floor - u(20) - cylinder.base - u(4);
  const block = {
    w: Math.max(u(8), (side - u(24)) * share),
    h: Math.max(u(5), room * share),
    top: cylinder.base + u(3),
  };
  const plotTop = narrow ? floor + u(28) : u(28);
  const plotLeft = (narrow ? 0 : side) + u(40);
  const frame = pvFrame(
    { left: plotLeft, top: plotTop, width: width - plotLeft - u(14), height: height - u(28) - plotTop },
    V_MAX,
    P_MAX,
  );
  const volumeAt = (time: number) => GAS_V + ((V_END - GAS_V) * time) / DURATION;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.abs(x - middle) < block.w / 2 + u(6) && y > cylinder.base && y < block.top + block.h + u(8)) return "block";
    if (Math.abs(x - middle) < cylinder.w / 2 && y <= cylinder.base) return "temperature";
    if (!frame.inside(x, y)) return null;
    const V = frame.V(x);
    if (V < GAS_V || V > V_END) return null;
    return y >= frame.y(expandWithBlock(GAS_T, GAS_V, V, C).P) ? "work" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const V = volumeAt(time);
    const now = expandWithBlock(GAS_T, GAS_V, V, C);
    const on = (key: string) => activeKey === key;

    // ── Cylinder ──
    const x0 = middle - cylinder.w / 2;
    const pistonY = cylinder.base - (V / V_MAX) * (cylinder.base - cylinder.top);
    const chill = Math.min(1, (GAS_T - now.T) / 140);
    const tint = (y: number, h: number, x: number, w: number) => {
      ctx.fillStyle = hexToRgba(tokens.amber, 0.34 * (1 - chill));
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.4 * chill);
      ctx.fillRect(x, y, w, h);
    };
    tint(pistonY, cylinder.base - pistonY, x0, cylinder.w);
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(x0, pistonY - u(6), cylinder.w, u(6));
    ctx.fillRect(middle - u(2), cylinder.top - u(8), u(4), Math.max(0, pistonY - cylinder.top + u(4)));
    ctx.strokeStyle = on("temperature") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("temperature") ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(x0, cylinder.top);
    ctx.lineTo(x0, cylinder.base);
    ctx.lineTo(x0 + cylinder.w, cylinder.base);
    ctx.lineTo(x0 + cylinder.w, cylinder.top);
    ctx.stroke();
    drawLabel(ctx, t("gas"), middle, cylinder.base - u(13), {
      bounds,
      color: tokens.textBright,
      align: "center",
      font: tokens.fontLabel,
      direction: "inherit",
    });

    // ── Block: its size follows the cube root of the mass ──
    tint(block.top, block.h, middle - block.w / 2, block.w);
    ctx.strokeStyle = on("block") || on("mass") ? tokens.textBright : tokens.orange;
    ctx.lineWidth = u(on("block") || on("mass") ? 3 : 1.5);
    ctx.strokeRect(middle - block.w / 2, block.top, block.w, block.h);
    if (time > 0 && time < DURATION) {
      const ax = Math.min(side - u(8), x0 + cylinder.w + u(12));
      drawArrow(ctx, ax, cylinder.base + u(16), ax, cylinder.base - u(18), tokens.amber, u(on("heat") ? 3.5 : 2), u(7));
    }
    drawLabel(ctx, `${t("copper")}: ${mass(kg)}, ${now.T.toFixed(now.T > 299 ? 1 : 0)} K`, middle, floor - u(4), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    // ── Diagram ──
    drawPvAxes(ctx, tokens, frame, bounds);
    const limits = [
      { C: ENDLESS, color: tokens.amber },
      { C: 0, color: tokens.blue },
    ];
    ctx.setLineDash([u(5), u(4)]);
    ctx.lineWidth = u(1.5);
    for (const l of limits) {
      ctx.strokeStyle = l.color;
      strokePath(ctx, frame, blockPath(GAS_T, GAS_V, V_MAX, l.C));
    }
    ctx.setLineDash([]);
    if (time > 0) {
      const path = blockPath(GAS_T, GAS_V, V, C);
      traceUnder(ctx, frame, path);
      ctx.fillStyle = hexToRgba(tokens.mint, on("work") ? 0.35 : 0.16);
      ctx.fill();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on("work") ? 4 : 3);
      strokePath(ctx, frame, path);
    }
    dot(ctx, frame.x(V), frame.y(now.P), u(5), tokens.textBright);
    const name = { bounds, font: tokens.fontHudSmall, direction: "inherit", plate: tokens.bg1, scale: tokens.scale } as const;
    const above = expandWithBlock(GAS_T, GAS_V, 0.0175, ENDLESS).P;
    drawLabel(ctx, t("endless"), frame.x(0.0175) + u(8), frame.y(above) - u(14), { ...name, color: tokens.amber });
    const below = expandWithBlock(GAS_T, GAS_V, 0.0145, 0).P;
    drawLabel(ctx, t("none"), frame.x(0.0145) - u(8), frame.y(below) + u(14), { ...name, color: tokens.blue, align: "right" });
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = expandWithBlock(GAS_T, GAS_V, volumeAt(playback.time), C);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("temperature"), value: `${now.T.toFixed(1)} K`, guideKey: "temperature" },
              { label: t("drop"), value: change(GAS_T - now.T), guideKey: "block" },
              { label: t("heat"), value: `${Math.round(now.Q)} J`, color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: `${Math.round(now.W)} J`, color: "var(--color-mint)", guideKey: "work" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={Math.log10(kg)}
            min={Math.log10(MASS.min)}
            max={Math.log10(MASS.max)}
            step={0.01}
            onChange={(v) => setKg(10 ** v)}
            display={mass(kg)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
