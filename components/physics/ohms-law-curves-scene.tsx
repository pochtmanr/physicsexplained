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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LAMP, LED_VOLTAGE_MAX, partCurrent, type OhmPart } from "@/lib/physics/ohms-law";

const PARTS: readonly OhmPart[] = ["resistor", "lamp", "led"];
/** Ends of the axes, V and A. */
const V_TOP = 6;
const I_TOP = 0.1;
/** Canvas width (at scale 1) from which the circuit and the graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;

const milli = (i: number) => (i * 1000).toFixed(1);

function ohms(v: number, i: number): string {
  if (v <= 0) return "—";
  const r = v / i;
  if (!(r < 1e6)) return "> 1 MΩ";
  return r >= 1000 ? `${(r / 1000).toFixed(1)} kΩ` : `${r.toFixed(0)} Ω`;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A supply, an ammeter, a voltmeter and one part, beside the graph of current
 * against voltage for that part: straight for a resistor, bending over for a
 * filament lamp, and nearly a step for an LED. The dashed line from the origin
 * has the slope 1/R for the R = V/I of the moment.
 */
export function OhmsLawCurvesScene() {
  const t = useTranslations("scenes.ohmsLawCurves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.35 : 0.52,
    maxHeight: tall ? 540 : 360,
    minHeight: tall ? 480 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [part, setPart] = useState<OhmPart>("resistor");
  const [supply, setSupply] = useState(3);
  const [resistance, setResistance] = useState(100);

  const vMax = part === "led" ? LED_VOLTAGE_MAX : V_TOP;
  const volts = Math.min(supply, vMax);
  const amps = partCurrent(part, volts, resistance);

  // ---- The circuit ----
  const planW = stacked ? width : width * 0.44;
  const planH = stacked ? height * 0.42 : height;
  const loopW = Math.min(planW - u(24), u(330));
  const loopH = Math.min(planH - u(86), u(220));
  const top = (planH - loopH) / 2 - u(3);
  const bottom = top + loopH;
  const midY = (top + bottom) / 2;
  const supplyX = (planW - loopW) / 2 + u(22);
  const voltX = (planW + loopW) / 2 - u(40);
  const partX = supplyX + (voltX - supplyX) * 0.55;
  const ampX = (supplyX + partX) / 2;
  const meter = { w: u(76), h: u(26) };
  const inMeter = (x: number, y: number, cx: number, cy: number) =>
    Math.abs(x - cx) <= meter.w / 2 + u(3) && Math.abs(y - cy) <= meter.h / 2 + u(3);

  // ---- The graph ----
  const graphX = stacked ? 0 : planW;
  const graphY = stacked ? planH : 0;
  const plot = {
    left: graphX + u(38),
    right: width - u(18),
    top: graphY + u(34),
    bottom: height - u(44),
  };
  const toX = (v: number) => plot.left + (v / V_TOP) * (plot.right - plot.left);
  const toY = (i: number) => plot.bottom - (i / I_TOP) * (plot.bottom - plot.top);
  const point = { x: toX(volts), y: toY(amps) };
  /** Where the line from the origin through the point leaves the plot. */
  const rayEnd = amps > 0 ? Math.min(V_TOP, (I_TOP * volts) / amps) : 0;
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (Math.hypot(x - point.x, y - point.y) <= u(9)) return "current";
      if (Math.abs(x - point.x) <= u(5) && y > point.y) return "voltage";
      const v = ((x - plot.left) / (plot.right - plot.left)) * V_TOP;
      if (v <= vMax && Math.abs(y - toY(partCurrent(part, v, resistance))) <= u(8)) return "part";
      if (volts > 0 && v <= rayEnd && Math.abs(y - toY((amps * v) / volts)) <= u(8)) return "ratio";
      if (x < point.x && y > point.y) return "power";
      return "part";
    }
    if (x > planW || y > planH) return null;
    if (inMeter(x, y, ampX, top) || Math.abs(y - bottom) <= u(10)) return "current";
    if (inMeter(x, y, voltX, midY)) return "voltage";
    if (Math.abs(y - midY) <= u(34)) {
      if (Math.abs(x - partX) <= u(26)) return "part";
      if (Math.abs(x - supplyX) <= u(22)) return "voltage";
    }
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
    const on = (key: string) => activeKey === key;
    const line = (...points: readonly (readonly [number, number])[]) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
    };
    const disc = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
    };

    // ---- Circuit: wires first ----
    const plate = u(12);
    const half = part === "resistor" ? u(26) : part === "lamp" ? u(19) : u(13);
    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    line([supplyX, midY - plate], [supplyX, top], [voltX, top], [voltX, bottom], [supplyX, bottom], [
      supplyX,
      midY + plate,
    ]);
    line([partX, top], [partX, midY - half]);
    line([partX, midY + half], [partX, bottom]);
    ctx.fillStyle = tokens.textDim;
    for (const y of [top, bottom]) {
      disc(partX, y, u(3));
      ctx.fill();
    }

    // Supply: two cells, the long plates positive
    ctx.strokeStyle = on("voltage") ? tokens.blue : tokens.textBright;
    for (const [dy, w, thick] of [
      [-12, 14, 1.5],
      [-4, 7, 3],
      [4, 14, 1.5],
      [12, 7, 3],
    ]) {
      ctx.lineWidth = u(thick);
      line([supplyX - u(w), midY + u(dy)], [supplyX + u(w), midY + u(dy)]);
    }
    const sign = { bounds, color: tokens.textDim, font: tokens.fontHudLarge, align: "center" } as const;
    drawLabel(ctx, "+", supplyX + u(13), midY - u(26), sign);
    drawLabel(ctx, "−", supplyX + u(13), midY + u(26), sign);

    // The part, lit by the power it takes
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("part") || (on("resistance") && part === "resistor") ? 3 : 2);
    if (part === "resistor") {
      const steps = 6;
      const pitch = (2 * half) / steps;
      line(
        [partX, midY - half],
        ...Array.from(
          { length: steps },
          (_, i) => [partX + u(i % 2 === 0 ? 9 : -9), midY - half + (i + 0.5) * pitch] as const,
        ),
        [partX, midY + half],
      );
    } else if (part === "lamp") {
      const glow = (volts * amps) / (LAMP.voltage * LAMP.current);
      ctx.fillStyle = hexToRgba(tokens.amber, 0.25 * glow);
      disc(partX, midY, half + u(9));
      ctx.fill();
      ctx.fillStyle = hexToRgba(tokens.amber, 0.75 * glow);
      disc(partX, midY, half);
      ctx.fill();
      ctx.stroke();
      const d = half * Math.SQRT1_2;
      line([partX - d, midY - d], [partX + d, midY + d]);
      line([partX - d, midY + d], [partX + d, midY - d]);
    } else {
      const glow = Math.min(1, amps / 0.025);
      ctx.fillStyle = hexToRgba(tokens.red, 0.3 * glow);
      disc(partX, midY, u(24));
      ctx.fill();
      ctx.fillStyle = hexToRgba(tokens.red, 0.85 * glow);
      ctx.beginPath();
      ctx.moveTo(partX - u(13), midY - half);
      ctx.lineTo(partX + u(13), midY - half);
      ctx.lineTo(partX, midY + half);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      line([partX - u(13), midY + half], [partX + u(13), midY + half]);
      for (const dy of [-8, 2]) {
        const y = midY + u(dy);
        drawArrow(ctx, partX - u(16), y, partX - u(28), y - u(8), tokens.red, u(1.5), u(5));
      }
    }

    const drawMeter = (key: string, text: string, x: number, y: number, color: string) => {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) ? 3 : 1.5);
      ctx.beginPath();
      ctx.rect(x - meter.w / 2, y - meter.h / 2, meter.w, meter.h);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, text, x, y, { bounds, color, font: tokens.fontHudLarge, align: "center" });
    };
    drawMeter("current", `${milli(amps)} mA`, ampX, top, tokens.cyan);
    drawMeter("voltage", `${volts.toFixed(part === "led" ? 2 : 1)} V`, voltX, midY, tokens.blue);

    // Direction of the current, on the way back to the supply
    if (amps > 1e-4) {
      const length = Math.min(u(14) + (amps / I_TOP) * u(50), partX - supplyX - u(16));
      const x = (supplyX + partX) / 2;
      drawArrow(ctx, x + length / 2, bottom, x - length / 2, bottom, tokens.cyan, u(on("current") ? 4 : 3), u(9));
    }
    drawLabel(ctx, t("flow"), (supplyX + partX) / 2, bottom + u(17), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // ---- Graph ----
    if (on("power")) {
      ctx.fillStyle = hexToRgba(tokens.mint, 0.25);
      ctx.fillRect(plot.left, point.y, point.x - plot.left, plot.bottom - point.y);
    }
    ctx.lineWidth = 1;
    for (let i = 0; i <= 100; i += 20) {
      const y = toY(i / 1000);
      ctx.strokeStyle = i === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
      line([plot.left, y], [plot.right, y]);
      drawLabel(ctx, String(i), plot.left - u(6), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line([plot.left, plot.top], [plot.left, plot.bottom]);
    for (let v = 0; v <= V_TOP; v++) {
      line([toX(v), plot.bottom], [toX(v), plot.bottom + u(4)]);
      drawLabel(ctx, String(v), toX(v), plot.bottom + u(13), { ...small, align: "center" });
    }

    const focused = on("part") || on("ratio");
    ctx.strokeStyle = hexToRgba(tokens.cyan, on("ratio") ? 0.35 : 1);
    ctx.lineWidth = u(on("part") || (on("resistance") && part === "resistor") ? 3 : 2);
    // Closer together near zero, where the lamp's curve turns fastest
    line(
      ...Array.from({ length: 161 }, (_, k) => {
        const v = vMax * (k / 160) ** 2;
        return [toX(v), toY(partCurrent(part, v, resistance))] as const;
      }),
    );

    if (amps > 0) {
      ctx.strokeStyle = hexToRgba(tokens.amber, focused && !on("ratio") ? 0.35 : 1);
      ctx.lineWidth = u(on("ratio") ? 3 : 1.5);
      ctx.setLineDash([u(6), u(5)]);
      line([toX(0), toY(0)], [toX(rayEnd), toY((amps / volts) * rayEnd)]);
      ctx.setLineDash([]);
    }

    // The two readings, carried to the axes
    for (const key of ["voltage", "current"] as const) {
      ctx.strokeStyle = on(key) ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
      ctx.lineWidth = u(on(key) ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      if (key === "voltage") line([point.x, point.y], [point.x, plot.bottom]);
      else line([point.x, point.y], [plot.left, point.y]);
      ctx.setLineDash([]);
    }
    ctx.fillStyle = tokens.cyan;
    disc(point.x, point.y, u(5));
    ctx.fill();

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const v = ((pointer.x - plot.left) / (plot.right - plot.left)) * V_TOP;
      const i = v <= vMax ? partCurrent(part, v, resistance) : Infinity;
      if (i <= I_TOP) {
        const y = toY(i);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line([plot.left, y], [pointer.x, y], [pointer.x, plot.bottom]);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        disc(pointer.x, y, u(4));
        ctx.fill();
        ctx.stroke();
        const label = { ...small, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, (i * 1000).toFixed(0), plot.left - u(2), y, { ...label, color: tokens.cyan, align: "right" });
        drawLabel(ctx, v.toFixed(1), pointer.x, plot.bottom + u(13), {
          ...label,
          color: tokens.textBright,
          align: "center",
        });
      }
    }

    drawLabel(ctx, t("currentAxis"), graphX + u(8), graphY + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("voltageAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...small,
      align: "center",
      direction: "inherit",
    });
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
              {
                label: t("voltage"),
                value: `${volts.toFixed(part === "led" ? 2 : 1)} V`,
                color: "var(--color-blue)",
                guideKey: "voltage",
              },
              {
                label: t("current"),
                value: `${milli(amps)} mA`,
                color: "var(--color-cyan)",
                guideKey: "current",
              },
              {
                label: t("ratio"),
                value: part === "resistor" ? `${resistance} Ω` : ohms(volts, amps),
                color: "var(--color-amber)",
                guideKey: "ratio",
              },
              {
                label: t("power"),
                value: `${(volts * amps * 1000).toFixed(0)} mW`,
                color: "var(--color-mint)",
                guideKey: "power",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="part">
            {PARTS.map((p) => (
              <Button key={p} active={part === p} aria-pressed={part === p} onClick={() => setPart(p)}>
                {t(p)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("supply")}
            guideKey="supply"
            value={volts}
            min={0}
            max={vMax}
            step={part === "led" ? 0.01 : 0.1}
            onChange={setSupply}
            display={`V = ${volts.toFixed(part === "led" ? 2 : 1)} V`}
          />
          <SceneSlider
            label={t("resistance")}
            guideKey="resistance"
            value={resistance}
            min={60}
            max={600}
            step={10}
            onChange={(r) => {
              // The slider belongs to the resistor, so moving it puts that in
              setResistance(r);
              setPart("resistor");
            }}
            display={`R = ${resistance} Ω`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
