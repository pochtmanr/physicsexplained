"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { CUBE_WEIGHT, STEEL_HARDNESS, faceLevel, hillHeights, trueContactArea } from "@/lib/physics/dry-friction";
import { FRICTION_PAIRS } from "@/lib/physics/static-kinetic";
import { GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const LOAD_MAX = 800;
/** Hills drawn under the broad face; the narrow one, a quarter of its area, covers a quarter of them. */
const HILLS = 40;
const FACES = { broad: { hills: HILLS, area: 0.01 }, narrow: { hills: HILLS / 4, area: 0.0025 } } as const;
type FaceId = keyof typeof FACES;
/** Hill widths flattened at the largest load: a drawing scale, the same for both faces. */
const WIDTH_AT_MAX = 4;
const HEIGHTS = hillHeights(HILLS);
const mm2 = (load: number) => trueContactArea(load, STEEL_HARDNESS) * 1e6;

/** Where two solids really touch: the hilltops of a rough floor, flattened until they carry the load. Static. */
export function FrictionContactScene() {
  const t = useTranslations("scenes.frictionContact");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [face, setFace] = useState<FaceId>("broad");
  const [load, setLoad] = useState(300);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const { hills, area } = FACES[face];
  const first = (HILLS - hills) / 2;
  const covered = HEIGHTS.slice(first, first + hills);
  const level = faceLevel(covered, (load / LOAD_MAX) * WIDTH_AT_MAX);

  const floorY = height * 0.46;
  const hillH = height * 0.16;
  const x0 = u(14);
  const pitch = (width - 2 * x0) / HILLS;
  const faceY = floorY - level * hillH;
  const blockTop = u(46);
  const blockL = x0 + first * pitch;
  const blockR = blockL + hills * pitch;
  const plot = makePlot(
    { left: u(48), right: width - u(16), top: floorY + u(50), bottom: height - u(40) },
    [0, LOAD_MAX], [0, 0.6],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return "area";
    if (y < blockTop) return "load";
    if (Math.abs(y - faceY) < u(9) && x > blockL && x < blockR) return "area";
    if (y < faceY && x > blockL && x < blockR) return "face";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const areaOn = activeKey === "area" || activeKey === "fraction";

    // The block, then the hills in front of nothing: each is cut off where the face rests on it.
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "face" ? 0.34 : 0.2);
    ctx.fillRect(blockL, blockTop, blockR - blockL, faceY - blockTop);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(blockL, blockTop, blockR - blockL, faceY - blockTop);
    ctx.fillStyle = hexToRgba(tokens.axes, 0.55);
    ctx.fillRect(x0, floorY, HILLS * pitch, u(12));
    HEIGHTS.forEach((h, i) => {
      const under = i >= first && i < first + hills;
      const top = under ? Math.min(h, level) : h;
      const half = ((1 - top / h) * pitch) / 2;
      const cx = x0 + (i + 0.5) * pitch;
      ctx.beginPath();
      ctx.moveTo(cx - pitch / 2, floorY);
      ctx.lineTo(cx - half, floorY - top * hillH);
      ctx.lineTo(cx + half, floorY - top * hillH);
      ctx.lineTo(cx + pitch / 2, floorY);
      ctx.closePath();
      ctx.fill();
    });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(areaOn ? 5 : 3.5);
    ctx.beginPath();
    covered.forEach((h, i) => {
      if (h <= level) return;
      const half = Math.max(u(0.5), ((1 - level / h) * pitch) / 2);
      const cx = blockL + (i + 0.5) * pitch;
      ctx.moveTo(cx - half, faceY);
      ctx.lineTo(cx + half, faceY);
    });
    ctx.stroke();
    const arrow = u(10) + (load / LOAD_MAX) * u(26);
    drawArrow(ctx, width / 2, blockTop - arrow, width / 2, blockTop, tokens.amber, u(activeKey === "load" ? 3.5 : 2.5), u(8));
    drawLabel(ctx, `${load} N`, width / 2 + u(12), blockTop - u(16), { ...small, color: tokens.amber, direction: "ltr" });
    drawLabel(ctx, t("section"), x0, floorY + u(23), small);

    drawPlot(ctx, tokens, plot, {
      xTicks: [0, 200, 400, 600, 800].map((v) => [v, String(v)] as const),
      yTicks: [0, 0.2, 0.4, 0.6].map((v) => [v, v.toFixed(1)] as const),
      xTitle: t("loadAxis"), yTitle: t("areaAxis"), bounds,
    });
    trace(ctx, plot, mm2, [0, LOAD_MAX], { color: tokens.magenta, width: u(areaOn ? 3 : 2) });
    dot(ctx, plot.x(load), plot.y(mm2(load)), u(5), tokens.magenta);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, mm2, { x: (v) => `${v.toFixed(0)} N`, y: (v) => v.toFixed(2) }, tokens.magenta, bounds);
    }
  });

  const contact = trueContactArea(load, STEEL_HARDNESS);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("area"), value: `${(contact * 1e6).toFixed(2)} mm²`, color: "var(--color-magenta)", guideKey: "area" },
            { label: t("fraction"), value: `1 : ${(Math.round(area / contact / 1000) * 1000).toLocaleString("en-US")}`, guideKey: "fraction" },
            { label: t("friction"), value: `${(FRICTION_PAIRS.steel.muKinetic * load).toFixed(0)} N`, guideKey: "friction" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="face">
          {(Object.keys(FACES) as FaceId[]).map((id) => (
            <Button key={id} active={face === id} aria-pressed={face === id} onClick={() => setFace(id)}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider
          label={t("load")} guideKey="load" value={load} min={Math.ceil(CUBE_WEIGHT)} max={LOAD_MAX} step={1}
          onChange={setLoad} display={`${load} N`}
        />
      </SceneControlGroup>
    </SceneFrame>
  );
}
