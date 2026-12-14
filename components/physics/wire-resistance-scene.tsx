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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { RESISTIVITY, wireArea, wireResistance, type WireMaterial } from "@/lib/physics/ohms-law";

const LENGTH_MAX = 10; // m
const DIAMETER_MIN = 0.3; // mm
const DIAMETER_MAX = 1; // mm
/** Top and step of the resistance axis for each material, Ω. */
const AXIS: Record<WireMaterial, { top: number; step: number }> = {
  copper: { top: 2.5, step: 0.5 },
  aluminium: { top: 4, step: 1 },
  iron: { top: 15, step: 5 },
  nichrome: { top: 150, step: 50 },
};
const MATERIALS = Object.keys(AXIS) as WireMaterial[];
/** Canvas width (at scale 1) from which the two graphs fit in a row. */
const SIDE_BY_SIDE_WIDTH = 520;

type Side = "length" | "diameter";

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A round wire: its resistance against its length, a straight line, and
 * against its thickness, a curve that falls with the square. The wire itself
 * is drawn above the first graph and its end face above the second.
 */
export function WireResistanceScene() {
  const t = useTranslations("scenes.wireResistance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.5 : 0.5,
    maxHeight: tall ? 580 : 350,
    minHeight: tall ? 520 : 290,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [material, setMaterial] = useState<WireMaterial>("copper");
  const [length, setLength] = useState(5);
  const [diameter, setDiameter] = useState(0.5);

  const ohmsAt = (l: number, d: number) => wireResistance(RESISTIVITY[material], l, d / 1000);
  const ohms = ohmsAt(length, diameter);
  const digits = material === "copper" || material === "aluminium" ? 2 : 1;
  const axis = AXIS[material];

  // ---- Layout ---- each half: title, drawing, plot, axis.
  const halfW = stacked ? width : width / 2;
  const halfH = stacked ? height / 2 : height;
  const half = (side: Side) => {
    const x = side === "diameter" && !stacked ? halfW : 0;
    const y = side === "diameter" && stacked ? halfH : 0;
    return {
      x,
      y,
      left: x + u(42),
      right: x + halfW - u(24),
      wireY: y + u(44),
      top: y + u(72),
      bottom: y + halfH - u(44),
    };
  };
  const plots = { length: half("length"), diameter: half("diameter") };
  const range = { length: LENGTH_MAX, diameter: DIAMETER_MAX };
  const chosen = { length, diameter };
  const toX = (side: Side, v: number) =>
    plots[side].left + (v / range[side]) * (plots[side].right - plots[side].left);
  const toY = (side: Side, r: number) =>
    plots[side].bottom - (r / axis.top) * (plots[side].bottom - plots[side].top);
  const curve = (side: Side, v: number) =>
    side === "length" ? ohmsAt(v, diameter) : ohmsAt(length, v);
  /** One scale for both drawings of the thickness, px per mm. */
  const thick = u(26);
  const plotAt = (x: number, y: number) =>
    (["length", "diameter"] as const).find((s) => {
      const p = plots[s];
      return x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;
    });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const side = plotAt(x, y);
    if (side) {
      const px = toX(side, chosen[side]);
      return Math.abs(x - px) <= u(5) && y > toY(side, ohms) + u(8) ? side : "resistance";
    }
    const at = (s: Side) => Math.abs(y - plots[s].wireY) <= u(18);
    if (at("diameter") && Math.abs(x - toX("diameter", diameter)) <= u(20)) return "area";
    if (at("length") && x >= plots.length.left && x <= toX("length", length) + u(6)) return "length";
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
    const metal = {
      copper: tokens.orange,
      aluminium: tokens.textDim,
      iron: tokens.textLabel,
      nichrome: tokens.amber,
    }[material];

    for (const side of ["length", "diameter"] as const) {
      const p = plots[side];
      const x = toX(side, chosen[side]);
      const y = toY(side, ohms);

      // ---- Grid and axes ----
      ctx.lineWidth = 1;
      for (let r = 0; r <= axis.top + 1e-9; r += axis.step) {
        ctx.strokeStyle = r === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
        line([p.left, toY(side, r)], [p.right, toY(side, r)]);
        drawLabel(ctx, r.toFixed(axis.step < 1 ? 1 : 0), p.left - u(6), toY(side, r), {
          ...small,
          align: "right",
        });
      }
      ctx.strokeStyle = tokens.axes;
      line([p.left, p.top], [p.left, p.bottom]);
      for (let k = 0; k <= 5; k++) {
        const v = (k / 5) * range[side];
        line([toX(side, v), p.bottom], [toX(side, v), p.bottom + u(4)]);
        drawLabel(ctx, side === "length" ? String(v) : v.toFixed(1), toX(side, v), p.bottom + u(13), {
          ...small,
          align: "center",
        });
      }

      // ---- The wire from the side, or its end face ----
      const sizeOn = on(side) || (side === "diameter" && on("area"));
      ctx.fillStyle = hexToRgba(metal, on("material") ? 0.9 : 0.55);
      ctx.strokeStyle = sizeOn ? tokens.cyan : metal;
      ctx.lineWidth = u(sizeOn ? 2.5 : 1.25);
      ctx.beginPath();
      if (side === "length") ctx.rect(p.left, p.wireY - (diameter * thick) / 2, x - p.left, diameter * thick);
      else ctx.arc(x, p.wireY, (diameter * thick) / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // From the drawing down to the point of the graph, and on to the axis
      ctx.strokeStyle = on(side) ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
      ctx.lineWidth = u(on(side) ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line([x, p.wireY + (diameter * thick) / 2 + u(2)], [x, p.bottom]);
      ctx.setLineDash([]);

      // ---- Curve ----
      const from = side === "length" ? 0 : DIAMETER_MIN;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("resistance") ? 3 : 2);
      line(
        ...Array.from({ length: 81 }, (_, k) => {
          const v = from + (k / 80) * (range[side] - from);
          return [toX(side, v), toY(side, curve(side, v))] as const;
        }),
      );
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(x, y, u(5), 0, Math.PI * 2);
      ctx.fill();

      drawLabel(ctx, t("resistanceAxis"), p.x + u(8), p.y + u(14), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      drawLabel(ctx, t(side === "length" ? "lengthAxis" : "diameterAxis"), (p.left + p.right) / 2, p.bottom + u(31), {
        ...small,
        align: "center",
        direction: "inherit",
      });
    }

    // Measurement at the pointer
    const side = pointer ? plotAt(pointer.x, pointer.y) : undefined;
    if (pointer && side) {
      const p = plots[side];
      const v = ((pointer.x - p.left) / (p.right - p.left)) * range[side];
      if (side === "diameter" && v < DIAMETER_MIN) return;
      const r = curve(side, v);
      const y = toY(side, r);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line([p.left, y], [pointer.x, y], [pointer.x, p.bottom]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const label = { ...small, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, r.toFixed(digits), p.left - u(2), y, { ...label, color: tokens.cyan, align: "right" });
      drawLabel(ctx, v.toFixed(side === "length" ? 1 : 2), pointer.x, p.bottom + u(13), {
        ...label,
        color: tokens.textBright,
        align: "center",
      });
    }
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
                label: t("resistance"),
                value: `${ohms.toFixed(digits)} Ω`,
                color: "var(--color-cyan)",
                guideKey: "resistance",
              },
              {
                label: t("area"),
                value: `${(wireArea(diameter / 1000) * 1e6).toFixed(3)} mm²`,
                guideKey: "area",
              },
              {
                label: t("resistivity"),
                value: `${(RESISTIVITY[material] * 1e8).toFixed(material === "nichrome" ? 0 : 2)} × 10⁻⁸ Ω·m`,
                guideKey: "resistivity",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="material">
            {MATERIALS.map((m) => (
              <Button key={m} active={material === m} aria-pressed={material === m} onClick={() => setMaterial(m)}>
                {t(m)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={length}
            min={0.5}
            max={LENGTH_MAX}
            step={0.5}
            onChange={setLength}
            display={`L = ${length.toFixed(1)} m`}
          />
          <SceneSlider
            label={t("diameter")}
            guideKey="diameter"
            value={diameter}
            min={DIAMETER_MIN}
            max={DIAMETER_MAX}
            step={0.05}
            onChange={setDiameter}
            display={`d = ${diameter.toFixed(2)} mm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
