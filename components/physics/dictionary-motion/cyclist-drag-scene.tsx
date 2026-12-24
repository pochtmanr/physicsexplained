"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { RIDER_DRAG_AREA, riderDrag, riderPower, rollingForce, type RiderId } from "@/lib/physics/fluid-drag";
import { GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const KMH = 1 / 3.6;
const V_MAX = 45;
const P_MAX = 600;
const RIDERS = Object.keys(RIDER_DRAG_AREA) as RiderId[];

/** A cyclist on a level road: rolling resistance hardly changes, air drag grows with the square of the airspeed. Static. */
export function CyclistDragScene() {
  const t = useTranslations("scenes.cyclistDrag");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [rider, setRider] = useState<RiderId>("upright");
  const [kmh, setKmh] = useState(25);
  const [wind, setWind] = useState(0);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const v = kmh * KMH;
  const air = riderDrag(v, wind * KMH, rider);
  const power = riderPower(v, wind * KMH, rider);
  const total = (k: number) => riderPower(k * KMH, wind * KMH, rider);
  const rolling = (k: number) => rollingForce * k * KMH;
  const roadY = u(104);
  const cx = width * 0.5;
  const plot = makePlot(
    { left: u(48), right: width - u(16), top: roadY + u(46), bottom: height - u(40) }, [0, V_MAX], [0, P_MAX],
  );
  const arrow = (f: number) => Math.min(width * 0.36, (Math.abs(f) / 40) * width * 0.3);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) {
      return Math.abs(y - plot.y(rolling(plot.xAt(x)))) < Math.abs(y - plot.y(total(plot.xAt(x)))) ? "rolling" : "power";
    }
    if (y > roadY + u(8)) return null;
    if (Math.abs(x - cx) < u(34)) return "rider";
    return y > roadY - u(16) ? "rolling" : "air";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;

    // Air moving past the rider: streak length follows the airspeed.
    const airspeed = kmh + wind;
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.4);
    ctx.lineWidth = u(1);
    ctx.beginPath();
    const streak = (Math.min(80, Math.abs(airspeed)) / 80) * width * 0.12;
    for (let i = 0; i < 12; i++) {
      const x = (((i * 0.381966) % 1) * 0.92 + 0.04) * width;
      const y = u(24) + ((i * 5) % 12) * u(5.4);
      if (Math.abs(x - cx) < u(40) + streak / 2) continue;
      ctx.moveTo(x - streak / 2, y);
      ctx.lineTo(x + streak / 2, y);
    }
    ctx.stroke();
    ctx.fillStyle = tokens.gridHeavy;
    ctx.fillRect(u(8), roadY, width - u(16), u(2));

    // Rider, heading along the axis: wheels, frame, body in the chosen posture.
    const wheel = u(15);
    const line = (points: readonly (readonly [number, number])[], w: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(w);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      points.forEach(([a, b]) => ctx.lineTo(cx + u(a), roadY - u(b)));
      ctx.stroke();
      ctx.lineCap = "butt";
    };
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    for (const dx of [-22, 22]) {
      ctx.beginPath();
      ctx.arc(cx + u(dx), roadY - wheel, wheel, 0, Math.PI * 2);
      ctx.stroke();
    }
    line([[-22, 15], [-9, 36], [15, 36], [0, 14], [-22, 15]], 1.5, tokens.textDim);
    line([[15, 36], [22, 15]], 1.5, tokens.textDim);
    const up = rider === "upright";
    const shoulder = up ? ([0, 68] as const) : ([10, 56] as const);
    const bodyW = activeKey === "rider" ? 6.5 : 5;
    line([[0, 12], [5, 26], [-9, 42]], bodyW * 0.8, tokens.cyan);
    line([[-9, 42], shoulder], bodyW, tokens.cyan);
    line([shoulder, up ? [16, 46] : [20, 38]], bodyW * 0.7, tokens.cyan);
    dot(ctx, cx + u(shoulder[0] + (up ? 3 : 8)), roadY - u(shoulder[1] + (up ? 9 : 5)), u(6), tokens.cyan);
    if (rider === "drafting") {
      drawLabel(ctx, t("ahead"), cx, roadY + u(14), { ...small, color: tokens.textDim, align: "center" });
    }

    const airOn = activeKey === "air" || activeKey === "wind";
    const y = roadY - u(48);
    if (Math.abs(air) > 0.1) {
      const from = air > 0 ? cx - u(32) : cx + u(40);
      const to = from - Math.sign(air) * Math.max(u(9), arrow(air));
      drawArrow(ctx, from, y, to, y, tokens.magenta, u(airOn ? 4 : 2.5), u(8));
      drawLabel(ctx, `${Math.abs(air).toFixed(1)} N`, (from + to) / 2, y - u(13), { ...small, color: tokens.magenta, align: "center", direction: "ltr", plate: tokens.bg, scale });
    }
    const rx = cx - u(42);
    drawArrow(ctx, rx, roadY - u(6), rx - Math.max(u(9), arrow(rollingForce)), roadY - u(6), tokens.amber, u(activeKey === "rolling" ? 4 : 2.5), u(7));

    drawPlot(ctx, tokens, plot, {
      xTicks: [0, 10, 20, 30, 40].map((k) => [k, String(k)] as const),
      yTicks: [0, 200, 400, 600].map((k) => [k, String(k)] as const),
      xTitle: t("speedAxis"), yTitle: t("powerAxis"), bounds,
    });
    trace(ctx, plot, rolling, [0, V_MAX], { color: tokens.amber, width: u(activeKey === "rolling" ? 3 : 2) });
    for (const id of RIDERS) {
      if (id !== rider) trace(ctx, plot, (k) => riderPower(k * KMH, wind * KMH, id), [0, V_MAX], { color: hexToRgba(tokens.axes, 0.6), width: u(1) });
    }
    trace(ctx, plot, total, [0, V_MAX], { color: tokens.cyan, width: u(activeKey === "power" ? 3 : 2) });
    const over = power > P_MAX;
    dot(ctx, plot.x(kmh), over ? plot.top : plot.y(power), u(5), tokens.textBright, over ? tokens.bg1 : undefined);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      const f = activeKey === "rolling" ? rolling : total;
      probe(ctx, tokens, plot, pointer.x, f, { x: (k) => `${k.toFixed(0)} km/h`, y: (p) => p.toFixed(0) }, activeKey === "rolling" ? tokens.amber : tokens.cyan, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("air"), value: `${air.toFixed(1).replace("-", "−")} N`, color: "var(--color-magenta)", guideKey: "air" },
            { label: t("rolling"), value: `${rollingForce.toFixed(1)} N`, color: "var(--color-amber)", guideKey: "rolling" },
            { label: t("power"), value: `${power.toFixed(0)} W`, color: "var(--color-cyan)", guideKey: "power" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="rider">
          {RIDERS.map((id) => (
            <Button key={id} active={rider === id} aria-pressed={rider === id} onClick={() => setRider(id)}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("speed")} guideKey="speed" value={kmh} min={0} max={V_MAX} step={1} onChange={setKmh} display={`${kmh} km/h`} />
        <SceneSlider label={t("wind")} guideKey="wind" value={wind} min={-30} max={30} step={1} onChange={setWind}
          display={`${String(wind).replace("-", "−")} km/h`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
