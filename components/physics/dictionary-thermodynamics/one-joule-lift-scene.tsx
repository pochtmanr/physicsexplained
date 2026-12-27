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
  drawArrow,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ONE_JOULE_MASS_KG,
  heightForEnergy,
  liftWork,
  speedForEnergy,
  waterRise,
  weightNewtons,
} from "@/lib/physics/thermodynamics/heat-units";
import { LinkedRow, hollowDot, strokeLine } from "./heat-kit";

/** Top of the ruler and of the height axis, m. */
const HEIGHT_MAX = 2;
/** The mass that one joule lifts through a metre, in grams, as the slider shows it. */
const ONE_JOULE_GRAMS = Math.round(ONE_JOULE_MASS_KG * 1000);

/**
 * A weight lifted slowly beside a ruler, and the work done on it against the
 * height. With 102 g and one metre the work is one joule; the level line
 * shows where one joule is reached for any other mass.
 */
export function OneJouleLiftScene() {
  const t = useTranslations("scenes.oneJouleLift");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [grams, setGrams] = useState(ONE_JOULE_GRAMS);
  const [lift, setLift] = useState(1);

  const massKg = grams / 1000;
  const weight = weightNewtons(massKg);
  const work = liftWork(massKg, lift);
  const oneJouleAt = heightForEnergy(1, massKg);

  // ---- Layout: the ruler on one side, the graph on the other ----
  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / 380));
  const rigWidth = Math.max(u(104), Math.min(width * 0.26, u(180)));
  const top = u(30);
  const bottom = height - u(34);
  const rulerX = u(34);
  const bodyX = rulerX + (rigWidth - rulerX) / 2 + u(4);
  const toRulerY = (h: number) => bottom - (h / HEIGHT_MAX) * (bottom - top);
  const side = o(14) + o(10) * Math.cbrt(massKg);
  const left = rigWidth + u(44);
  const right = width - u(14);
  const { ticks, step } = niceTicks(0, Math.max(2.2, liftWork(massKg, HEIGHT_MAX) * 1.08), 4);
  const workTop = Math.max(ticks[ticks.length - 1]! + step * 0.4, liftWork(massKg, HEIGHT_MAX) * 1.08);
  const toX = (h: number) => left + (h / HEIGHT_MAX) * (right - left);
  const toH = (x: number) => ((x - left) / (right - left)) * HEIGHT_MAX;
  const toY = (j: number) => bottom - (j / workTop) * (bottom - top);
  const bodyY = toRulerY(lift);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < top - u(10) || y > bottom + u(10)) return null;
    if (x < rigWidth + u(6)) {
      if (Math.abs(x - bodyX) <= side && Math.abs(y - (bodyY - side / 2)) <= side) return "weight";
      if (x <= rulerX + u(12)) return "height";
      return null;
    }
    if (x < left - u(4) || x > right + u(4)) return null;
    if (Math.hypot(x - toX(lift), y - toY(work)) <= u(9)) return "work";
    if (Math.abs(y - toY(1)) <= u(6)) return "oneJoule";
    const h = Math.min(HEIGHT_MAX, Math.max(0, toH(x)));
    if (Math.abs(y - toY(liftWork(massKg, h))) <= u(9)) return "work";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const weightOn = activeKey === "weight" || activeKey === "mass";
    const heightOn = activeKey === "height";
    const workOn = activeKey === "work";
    const oneOn = activeKey === "oneJoule";

    // ---- The ruler and the weight ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, rulerX, top, rulerX, bottom);
    for (let i = 0; i <= 20; i++) {
      const h = i / 10;
      const major = i % 5 === 0;
      strokeLine(ctx, rulerX - u(major ? 6 : 3), toRulerY(h), rulerX, toRulerY(h));
      if (major) drawLabel(ctx, h.toFixed(1), rulerX - u(9), toRulerY(h), { ...small, align: "right" });
    }
    drawLabel(ctx, "m", rulerX - u(9), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel, align: "right" });
    // The floor, thickened downwards so the resting position does not move
    ctx.fillStyle = tokens.axes;
    ctx.fillRect(rulerX, bottom, rigWidth - rulerX, u(2));

    // How far it has been lifted
    ctx.strokeStyle = heightOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.6);
    ctx.lineWidth = u(heightOn ? 2 : 1.25);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, rulerX, bodyY, bodyX - side / 2, bodyY);
    ctx.setLineDash([]);
    if (lift > 0.06) {
      ctx.lineWidth = u(heightOn ? 2.5 : 1.5);
      strokeLine(ctx, rulerX + u(10), bottom, rulerX + u(10), bodyY);
    }

    // The weight, with the force that holds it up
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.3);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.75);
    ctx.fillRect(bodyX - side / 2, bodyY - side, side, side);
    ctx.strokeRect(bodyX - side / 2, bodyY - side, side, side);
    const arrow = u(16) + u(26) * Math.min(1, weight / 10);
    const tip = Math.max(u(8), bodyY - side - arrow);
    drawArrow(ctx, bodyX, bodyY - side - u(2), bodyX, tip, tokens.magenta, u(weightOn ? 3 : 2), u(8));
    drawLabel(ctx, "F", bodyX + u(8), (bodyY - side + tip) / 2, { ...small, color: tokens.magenta, font: tokens.fontLabel });
    if (weightOn) drawFocusRing(ctx, bodyX, bodyY - side / 2, side * 0.9, tokens.magenta, tokens.scale);

    // ---- The graph: work against height ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    for (const j of ticks.slice(1)) strokeLine(ctx, left, toY(j), right, toY(j));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, top, left, bottom);
    strokeLine(ctx, left, bottom, right, bottom);
    for (const j of ticks) drawLabel(ctx, formatTick(j, step), left - u(6), toY(j), { ...small, align: "right" });
    for (const h of [0, 0.5, 1, 1.5, 2]) {
      strokeLine(ctx, toX(h), bottom, toX(h), bottom + u(4));
      drawLabel(ctx, h.toFixed(1), toX(h), bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, t("workAxis"), left - u(28), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    drawLabel(ctx, t("heightAxis"), right, bottom + u(27), { ...small, color: tokens.textDim, align: "right", direction: "inherit" });

    // One joule: a level line, and the height at which this weight reaches it
    ctx.strokeStyle = hexToRgba(tokens.amber, oneOn ? 1 : 0.75);
    ctx.lineWidth = u(oneOn ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(3)]);
    strokeLine(ctx, left, toY(1), right, toY(1));
    if (oneJouleAt <= HEIGHT_MAX) strokeLine(ctx, toX(oneJouleAt), toY(1), toX(oneJouleAt), bottom);
    ctx.setLineDash([]);
    drawLabel(ctx, "1 J", right - u(4), toY(1) - u(9), { ...small, color: tokens.amber, align: "right", plate: tokens.bg1, scale: tokens.scale });

    // Work rises in a straight line whose slope is the weight
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.5);
    ctx.lineWidth = u(1.5);
    strokeLine(ctx, left, bottom, toX(HEIGHT_MAX), toY(liftWork(massKg, HEIGHT_MAX)));
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(workOn ? 3.5 : 2.5);
    strokeLine(ctx, left, bottom, toX(lift), toY(work));
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(toX(lift), toY(work), u(5), 0, Math.PI * 2);
    ctx.fill();
    if (workOn) drawFocusRing(ctx, toX(lift), toY(work), u(10), tokens.cyan, tokens.scale);

    // Measurement at the pointer, on the line
    if (pointer && pointer.x >= left && pointer.x <= right && pointer.y >= top && pointer.y <= bottom) {
      const h = toH(pointer.x);
      const j = liftWork(massKg, h);
      const y = toY(j);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, left, y, pointer.x, y);
      strokeLine(ctx, pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, y, u(4), tokens.cyan, tokens.bg1, u(2));
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, j.toFixed(2), left - u(2), y, { ...plate, color: tokens.cyan, align: "right" });
      drawLabel(ctx, h.toFixed(2), pointer.x, bottom + u(14), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const isOne = grams === ONE_JOULE_GRAMS && lift === 1;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("weight"), value: `${weight.toFixed(2)} N`, color: "var(--color-magenta)", guideKey: "weight" },
              { label: t("work"), value: `${work.toFixed(2)} J`, color: "var(--color-cyan)", guideKey: "work" },
              { label: t("oneJoule"), value: `${oneJouleAt.toFixed(2)} m`, color: "var(--color-amber)", guideKey: "oneJoule" },
              { label: t("water"), value: `${waterRise(work, 1).toFixed(2)} K`, guideKey: "water" },
              { label: t("speed"), value: `${speedForEnergy(work, massKg).toFixed(2)} m/s`, guideKey: "speed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("mass")} guideKey="mass" value={grams} min={20} max={1000} step={1} onChange={setGrams} display={`${grams} g`} />
          <SceneSlider label={t("height")} guideKey="height" value={lift} min={0} max={HEIGHT_MAX} step={0.01} onChange={setLift} display={`${lift.toFixed(2)} m`} />
          <LinkedRow guideKey="preset">
            <Button
              active={isOne}
              onClick={() => {
                setGrams(ONE_JOULE_GRAMS);
                setLift(1);
              }}
            >
              {t("preset")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
