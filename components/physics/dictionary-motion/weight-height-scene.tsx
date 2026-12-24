"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { EARTH_RADIUS_M } from "@/lib/physics/constants";
import { orbitSpeed, weightAtHeight } from "@/lib/physics/weight-readings";
import {
  FigureFrame,
  TWO_PART_SIZE,
  drawGraphFrame,
  inBox,
  plotOn,
  sample,
  segment,
  trace,
  twoParts,
} from "./picture-and-graph";

const MASS = 70;
const SURFACE = weightAtHeight(MASS, 0);
const R_KM = EARTH_RADIUS_M / 1000;
const FARTHEST = 40000;
/** Heights with a name, km; the last two rounded to the slider's step. */
const PLACES = { ground: 0, station: 400, gps: 20200, geostationary: 35800 } as const;
type Place = keyof typeof PLACES;
type Support = "tower" | "orbit";

/**
 * The weight of one person at any height above the Earth, and what a scale
 * under them would show: all of it on a tower, none of it in orbit. A still
 * drawing.
 */
export function WeightHeightScene() {
  const t = useTranslations("scenes.weightHeight");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [km, setKm] = useState<number>(PLACES.station);
  const [support, setSupport] = useState<Support>("orbit");
  const weight = weightAtHeight(MASS, km * 1000);
  const reading = support === "tower" ? weight : 0;
  const place = (Object.keys(PLACES) as Place[]).find((p) => PLACES[p] === km) ?? null;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.54);

  // ---- The Earth, the height and the person, one scale; it follows the height ----
  const pictureH = picture.bottom - picture.top;
  const perKm = (pictureH / 2 - u(26)) / (R_KM + km);
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2 + u(12);
  const earth = R_KM * perKm;
  const person = { x: cx, y: cy - (R_KM + km) * perKm };
  const perN = (pictureH * 0.3) / SURFACE;

  const plot = plotOn(graph, bounds, [0, FARTHEST], [0, 750]);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) {
      return support === "orbit" && Math.abs(y - graph.bottom) <= u(8) ? "reading" : "weight";
    }
    if (Math.abs(x - cx) <= u(10) && y >= person.y && y <= person.y + weight * perN) return "weight";
    if (Math.hypot(x - person.x, y - person.y) <= u(16)) return "reading";
    const r = Math.hypot(x - cx, y - cy);
    if (support === "orbit" && Math.abs(r - (R_KM + km) * perKm) <= u(9)) return "speed";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const weightOn = activeKey === "weight";
    const readingOn = activeKey === "reading";

    // ---- The Earth ----
    ctx.fillStyle = hexToRgba(tokens.blue, 0.22);
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.arc(cx, cy, earth, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    if (support === "tower") {
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(3);
      segment(ctx, cx, cy - earth, cx, person.y);
      ctx.lineWidth = u(3);
      segment(ctx, cx - u(13), person.y + u(2), cx + u(13), person.y + u(2));
    } else {
      const on = activeKey === "speed";
      ctx.strokeStyle = on ? tokens.amber : tokens.textLabel;
      ctx.lineWidth = u(on ? 2 : 1);
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.arc(cx, cy, (R_KM + km) * perKm, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);
      drawArrow(ctx, person.x + u(6), person.y, person.x + u(46), person.y, tokens.amber, u(on ? 3.5 : 2), u(8));
      drawLabel(ctx, "v", person.x + u(52), person.y, { bounds, color: tokens.amber, font: tokens.fontLabel });
    }
    drawArrow(ctx, cx, person.y, cx, person.y + Math.max(weight * perN, u(8)), tokens.magenta, u(weightOn ? 5 : 3), Math.min(u(10), Math.max(weight * perN, u(8))));
    drawLabel(ctx, "W", cx - u(10), person.y + Math.max(weight * perN, u(8)) / 2 + u(6), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontLabel,
      align: "right",
      plate: tokens.bg1,
      scale,
    });
    drawDot(ctx, person.x, person.y, u(5), tokens.textBright);
    if (readingOn) drawFocusRing(ctx, person.x, person.y, u(11), tokens.cyan, scale);

    // ---- Weight and reading against height ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 10000, 20000, 30000, 40000], step: 10000 },
      y: { ticks: [0, 200, 400, 600], step: 200 },
      xUnit: " km",
    });
    const curve = (x: number) => weightAtHeight(MASS, x * 1000);
    const points = sample(curve, 0, FARTHEST, 160);
    trace(ctx, points, plot.toX, plot.toY, tokens.magenta, u(weightOn ? 3.5 : 2.25));
    const cyanWidth = u(readingOn ? 3.5 : 2.25);
    if (support === "tower") {
      trace(ctx, points, plot.toX, plot.toY, tokens.cyan, cyanWidth, [u(6), u(6)]);
    } else {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = cyanWidth;
      segment(ctx, graph.left, graph.bottom, graph.right, graph.bottom);
    }
    if (pointer && inBox(graph, pointer.x, pointer.y)) {
      const at = ((pointer.x - graph.left) / (graph.right - graph.left)) * FARTHEST;
      drawMeasurement(ctx, tokens, plot, {
        x: at,
        y: curve(at),
        xText: at.toFixed(0),
        yText: curve(at).toFixed(0),
        color: tokens.magenta,
      });
    } else {
      const x = plot.toX(km);
      drawDot(ctx, x, plot.toY(weight), u(5.5), tokens.magenta);
      drawDot(ctx, x, plot.toY(reading), u(support === "tower" ? 3 : 5), tokens.cyan);
      if (activeKey === "height" || weightOn) {
        drawFocusRing(ctx, x, plot.toY(weight), u(11), tokens.magenta, scale);
      }
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            {
              label: t("weight"),
              value: `${weight.toFixed(1)} N (${((100 * weight) / SURFACE).toFixed(1)}%)`,
              color: "var(--color-magenta)",
              guideKey: "weight",
            },
            { label: t("reading"), value: `${reading.toFixed(1)} N`, color: "var(--color-cyan)", guideKey: "reading" },
            {
              label: t("speed"),
              value: support === "tower" ? "0 km/s" : `${(orbitSpeed(km * 1000) / 1000).toFixed(2)} km/s`,
              color: "var(--color-amber)",
              guideKey: "speed",
            },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="support"
          value={support}
          options={[
            { id: "tower", label: t("tower") },
            { id: "orbit", label: t("orbit") },
          ]}
          onChange={setSupport}
        />
        <SceneSlider
          label={t("height")}
          guideKey="height"
          value={km}
          min={0}
          max={FARTHEST}
          step={100}
          onChange={setKm}
          display={`${km} km`}
        />
        <ChoiceRow<Place | "">
          guideKey="places"
          value={place ?? ""}
          options={(Object.keys(PLACES) as Place[]).map((id) => ({ id, label: t(id) }))}
          onChange={(id) => id !== "" && setKm(PLACES[id])}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
