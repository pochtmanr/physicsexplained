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
  mixHex,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
  type ScenePlayback,
} from "@/components/physics/_shared";
import {
  BLOCK_MAX_TEMPERATURE,
  CALORIMETER_METALS,
  CUP_DIAMETER,
  CUP_HEIGHT,
  CUP_WATER_TEMPERATURE,
  MIXTURE_CONTACT_TIME,
  MIXTURE_DURATION,
  cubeSide,
  mixtureState,
  substance,
  waterDepth,
  type SubstanceId,
} from "@/lib/physics/thermodynamics/heat-capacity";

/** Temperature axis, °C. */
const T_LO = 10;
const T_HI = 108;
const T_TICKS = [20, 40, 60, 80, 100];
const TIME_TICKS = [0, 5, 10];
/** The drawing of the cup, in centimetres: wall, room above the rim for the hanging block, margins. */
const WALL = 0.6;
const HANG_ROOM = 5.8;
const DRAWN_WIDTH = CUP_DIAMETER + 2 * WALL + 1.4;
const DRAWN_HEIGHT = CUP_HEIGHT + WALL + HANG_ROOM + 0.4;
/** How far above the cup floor the block comes to rest, cm. */
const REST_GAP = 0.3;
const STEPS = 100;

/**
 * FIG.03b: the method of mixtures. A hot metal block goes into 200 g of water
 * at 20 °C; both temperatures run to the value fixed by the heat balance.
 * The cup and the block are drawn to scale.
 */
export function CalorimeterMixtureScene() {
  const t = useTranslations("scenes.calorimeterMixture");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    fullView: "fill",
  });
  const [metal, setMetal] = useState<SubstanceId>("copper");
  const [mass, setMass] = useState(150);
  const [startTemperature, setStartTemperature] = useState(BLOCK_MAX_TEMPERATURE);

  const material = substance(metal);
  const block = { mass, specificHeat: material.specificHeat, temperature: startTemperature };
  const stateAt = (time: number) => mixtureState(block, time);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const panelWidth = Math.min(width * 0.34, u(250));
  const cm = Math.min(panelWidth / DRAWN_WIDTH, (height - u(16)) / DRAWN_HEIGHT);
  const cupCentre = u(8) + panelWidth / 2;
  const floorY = height / 2 + (DRAWN_HEIGHT * cm) / 2 - (WALL + 0.2) * cm;
  const rimY = floorY - CUP_HEIGHT * cm;
  const cupLeft = cupCentre - (CUP_DIAMETER / 2) * cm;
  const cupRight = cupCentre + (CUP_DIAMETER / 2) * cm;
  const side = cubeSide(mass, material.density ?? 1);
  /** Height of the block's underside above the cup floor, cm, and the water depth with it. */
  const blockAt = (time: number) => {
    const fall = Math.min(1, Math.max(0, time / MIXTURE_CONTACT_TIME));
    const eased = fall * fall * (3 - 2 * fall);
    const hung = CUP_HEIGHT + 0.8;
    const under = hung + (REST_GAP - hung) * eased;
    const wet = Math.min(side, Math.max(0, waterDepth() - under));
    return { under, depth: waterDepth(side * side * wet) };
  };

  const plot = { left: u(8) + panelWidth + u(40), right: width - u(12), top: u(24), bottom: height - u(42) };
  const toX = (time: number) => plot.left + (time / MIXTURE_DURATION) * (plot.right - plot.left);
  const toTime = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * MIXTURE_DURATION;
  const toY = (T: number) => plot.bottom - ((T - T_LO) / (T_HI - T_LO)) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  /** Which line of the graph lies under a point: the final level where the curves have merged. */
  const curveAt = (x: number, y: number): "blockTemp" | "waterTemp" | "final" | null => {
    const s = stateAt(toTime(x));
    const reach = u(9);
    const nearBlock = Math.abs(y - toY(s.block)) <= reach;
    const nearWater = Math.abs(y - toY(s.water)) <= reach;
    if (nearBlock && nearWater) return "final";
    if (nearBlock) return "blockTemp";
    if (nearWater) return "waterTemp";
    return Math.abs(y - toY(s.final)) <= reach ? "final" : null;
  };

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return curveAt(x, y);
    if (x < cupLeft || x > cupRight) return null;
    const now = blockAt(playbackRef.current?.getTime() ?? 0);
    const blockTop = floorY - (now.under + side) * cm;
    const blockBottom = floorY - now.under * cm;
    if (Math.abs(x - cupCentre) <= (side * cm) / 2 + u(4) && y >= blockTop - u(4) && y <= blockBottom + u(4)) {
      return "blockTemp";
    }
    return y <= floorY && y >= floorY - now.depth * cm ? "waterTemp" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const now = stateAt(time);
    const warmth = (T: number) =>
      Math.min(1, Math.max(0, (T - CUP_WATER_TEMPERATURE) / (BLOCK_MAX_TEMPERATURE - CUP_WATER_TEMPERATURE)));
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Cup, to scale ----
    const place = blockAt(time);
    const surfaceY = floorY - place.depth * cm;
    const half = (side * cm) / 2;
    const blockBottom = floorY - place.under * cm;
    const blockTop = blockBottom - side * cm;
    ctx.fillStyle = mixHex(tokens.blue, tokens.red, warmth(now.water) * 0.6, on("waterTemp") ? 0.5 : 0.3);
    ctx.fillRect(cupLeft, surfaceY, cupRight - cupLeft, floorY - surfaceY);
    ctx.strokeStyle = on("waterTemp") ? tokens.blue : hexToRgba(tokens.blue, 0.7);
    ctx.lineWidth = u(on("waterTemp") ? 2 : 1);
    line(cupLeft, surfaceY, cupRight, surfaceY);
    // Double wall: the inner cup and the jacket that keeps the heat in.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(cupLeft, rimY);
    ctx.lineTo(cupLeft, floorY);
    ctx.lineTo(cupRight, floorY);
    ctx.lineTo(cupRight, rimY);
    ctx.stroke();
    ctx.strokeStyle = tokens.panelBorder;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cupLeft - WALL * cm, rimY);
    ctx.lineTo(cupLeft - WALL * cm, floorY + WALL * cm);
    ctx.lineTo(cupRight + WALL * cm, floorY + WALL * cm);
    ctx.lineTo(cupRight + WALL * cm, rimY);
    ctx.stroke();
    ctx.setLineDash([]);
    // Thread and block.
    ctx.strokeStyle = tokens.textLabel;
    line(cupCentre, floorY - (DRAWN_HEIGHT - WALL - 0.4) * cm, cupCentre, blockTop);
    ctx.fillStyle = mixHex(tokens.blue, tokens.red, warmth(now.block), 0.9);
    ctx.fillRect(cupCentre - half, blockTop, 2 * half, 2 * half);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1);
    ctx.strokeRect(cupCentre - half, blockTop, 2 * half, 2 * half);
    if (on("blockTemp") || on("metal") || on("mass") || on("startTemp")) {
      drawFocusRing(ctx, cupCentre, blockTop + half, half * 1.42 + u(4), tokens.red, tokens.scale);
    }
    // Heat leaves the block for the water while they differ.
    if (time > MIXTURE_CONTACT_TIME && now.block - now.water > 0.5) {
      const reachX = Math.min(cupRight - u(3), cupCentre + half + u(on("heat") ? 20 : 14));
      if (reachX > cupCentre + half + u(6)) {
        drawArrow(ctx, cupCentre + half + u(2), blockTop + half, reachX, blockTop + half, tokens.amber, u(on("heat") ? 2.5 : 1.5), u(6));
      }
    }

    // ---- Graph ----
    ctx.lineWidth = 1;
    for (const T of T_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(T), plot.right, toY(T));
      drawLabel(ctx, String(T), plot.left - u(6), toY(T), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const tick of TIME_TICKS) {
      line(toX(tick), plot.bottom, toX(tick), plot.bottom + u(4));
      drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("temperatureAxis"), plot.left - u(34), u(10), prose);
    drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    const finalY = toY(now.final);
    ctx.strokeStyle = on("final") ? tokens.mint : hexToRgba(tokens.mint, 0.85);
    ctx.lineWidth = u(on("final") ? 2 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, finalY, plot.right, finalY);
    ctx.setLineDash([]);

    const focused = on("blockTemp") || on("waterTemp");
    const curve = (key: "blockTemp" | "waterTemp", color: string, pick: (time: number) => number) => {
      ctx.strokeStyle = focused && !on(key) ? hexToRgba(color, 0.35) : color;
      ctx.lineWidth = u(on(key) ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const at = (i / STEPS) * MIXTURE_DURATION;
        if (i === 0) ctx.moveTo(toX(at), toY(pick(at)));
        else ctx.lineTo(toX(at), toY(pick(at)));
      }
      ctx.stroke();
    };
    curve("waterTemp", tokens.blue, (at) => stateAt(at).water);
    curve("blockTemp", tokens.red, (at) => stateAt(at).block);

    // The moment shown in the cup.
    const nowX = toX(Math.min(time, MIXTURE_DURATION));
    ctx.strokeStyle = on("scrub") ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
    line(nowX, plot.top, nowX, plot.bottom);
    for (const [T, color] of [
      [now.water, tokens.blue],
      [now.block, tokens.red],
    ] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(nowX, toY(T), u(4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Names, after the curves so that nothing runs over them.
    const plate = { plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, t("block"), plot.left + u(6), toY(startTemperature) - u(11), { ...prose, ...plate, color: tokens.red });
    drawLabel(ctx, t("water"), plot.left + u(6), toY(CUP_WATER_TEMPERATURE) + u(12), { ...prose, ...plate, color: tokens.blue });
    drawLabel(ctx, t("final"), plot.right - u(4), finalY - u(11), { ...prose, ...plate, color: tokens.mint, align: "right" });

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = toTime(pointer.x);
      const s = stateAt(at);
      const nearBlock = Math.abs(pointer.y - toY(s.block)) <= Math.abs(pointer.y - toY(s.water));
      const value = nearBlock ? s.block : s.water;
      const color = nearBlock ? tokens.red : tokens.blue;
      const y = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(1), plot.left - u(2), y, { ...box, color, align: "right" });
      drawLabel(ctx, at.toFixed(1), pointer.x, plot.bottom + u(13), { ...box, color: tokens.textBright, align: "center" });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, duration: MIXTURE_DURATION, draw });
  playbackRef.current = playback;
  const shown = stateAt(playback.time);
  const { props: metalLink } = useFigureLinkTarget("metal", "scene");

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
              { label: t("block"), value: `${shown.block.toFixed(1)} °C`, color: "var(--color-red)", guideKey: "blockTemp" },
              { label: t("water"), value: `${shown.water.toFixed(1)} °C`, color: "var(--color-blue)", guideKey: "waterTemp" },
              { label: t("final"), value: `${shown.final.toFixed(1)} °C`, color: "var(--color-mint)", guideKey: "final" },
              { label: t("heat"), value: `${shown.heat.toFixed(0)} J`, color: "var(--color-amber)", guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...metalLink}>
            {CALORIMETER_METALS.map((id) => (
              <Button key={id} active={metal === id} aria-pressed={metal === id} onClick={() => setMetal(id)}>
                {t(`metals.${id}`)}
              </Button>
            ))}
            <span dir="ltr" className="font-mono text-xs tabular-nums text-[var(--color-fg-2)]">
              c = {material.specificHeat.toFixed(3)} J/(g·K)
            </span>
          </div>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={20}
            max={300}
            step={10}
            onChange={setMass}
            display={`${mass} g`}
          />
          <SceneSlider
            label={t("startTemp")}
            guideKey="startTemp"
            value={startTemperature}
            min={30}
            max={BLOCK_MAX_TEMPERATURE}
            step={5}
            onChange={setStartTemperature}
            display={`${startTemperature} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
