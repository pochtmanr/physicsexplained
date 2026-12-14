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
import {
  conicKind,
  conicPoints,
  farthestFromNearest,
  nearestSpeedRatio,
} from "@/lib/physics/eccentricity";

const E_MAX = 3.5;
const PRESETS = [
  { key: "halley", e: 0.968 },
  { key: "parabolaPreset", e: 1 },
  { key: "oumuamua", e: 1.2 },
  { key: "borisov", e: 3.36 },
] as const;
/** What the canvas shows, in units of the nearest distance. */
const LEFT = -6.6;
const RIGHT = 2;
const HALF_HEIGHT = 3.2;
/** Length of the arrow for circular speed, in the same units. */
const ARROW = 1.1;

const formatE = (e: number) => String(Number(e.toFixed(3)));

function PresetRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Paths that all pass the Sun at the same nearest distance. Below e = 1 the
 * path closes, at 1 and above it stays open. The arrow is the speed at the
 * nearest point, which is what decides between them.
 */
export function EccentricityConicsScene() {
  const t = useTranslations("scenes.eccentricityConics");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 380,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [e, setE] = useState(0.5);
  const kind = conicKind(e);
  const open = e >= 1;
  const farthest = farthestFromNearest(1, e);
  const speed = nearestSpeedRatio(e);

  // ---- Layout ----
  const keyRow = u(28);
  const unit = Math.min(width / (RIGHT - LEFT), (height - keyRow) / (2 * HALF_HEIGHT));
  const sunX = width / 2 - ((LEFT + RIGHT) / 2) * unit;
  const sunY = keyRow + (height - keyRow) / 2;
  const toX = (x: number) => sunX + x * unit;
  const toY = (y: number) => sunY - y * unit;
  // Far enough to leave the canvas in every direction.
  const reachOut = (Math.hypot(width, height) / unit) * 1.1;
  const path = conicPoints(e, 1, reachOut);
  const border = conicPoints(1, 1, reachOut);
  const tipY = toY(ARROW * speed);
  const farX = toX(-farthest);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (Math.abs(px - toX(1)) <= reach && py <= sunY - u(6) && py >= tipY - reach) return "speed";
    if (Math.abs(py - sunY) <= u(7)) {
      if (px > sunX && px <= toX(1)) return "nearest";
      if (!open && px < sunX && px >= farX) return "farthest";
    }
    const gap = (points: { x: number; y: number }[]) =>
      Math.min(...points.map((p) => Math.hypot(px - toX(p.x), py - toY(p.y))));
    if (gap(path) <= reach) return "shape";
    return gap(border) <= reach ? "boundary" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
    const color = open ? tokens.magenta : tokens.cyan;
    const trace = (points: { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(toX(p.x), toY(p.y));
        else ctx.lineTo(toX(p.x), toY(p.y));
      });
      ctx.stroke();
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, keyRow, width, height - keyRow);
    ctx.clip();
    const boundaryOn = activeKey === "boundary";
    ctx.strokeStyle = boundaryOn ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(boundaryOn ? 2.5 : 1.25);
    ctx.setLineDash([u(4), u(4)]);
    trace(border);
    ctx.setLineDash([]);

    // Distances from the Sun, along the long axis
    const axis = (to: number, on: boolean, strong: string) => {
      ctx.strokeStyle = on ? strong : hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = on ? u(3) : 1;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(to, sunY);
      ctx.stroke();
    };
    axis(toX(1), activeKey === "nearest", tokens.mint);
    if (!open) axis(Math.max(-u(10), farX), activeKey === "farthest", tokens.purple);

    ctx.strokeStyle = color;
    ctx.lineWidth = u(activeKey === "shape" || activeKey === "eccentricity" ? 3.5 : 2.25);
    trace(path);
    ctx.restore();

    const speedOn = activeKey === "speed";
    drawArrow(ctx, toX(1), sunY, toX(1), tipY, tokens.mint, u(speedOn ? 3.5 : 2), u(8));
    drawLabel(ctx, speedOn ? `v = ${speed.toFixed(2)}` : "v", toX(1), tipY - u(11), {
      ...plate,
      color: tokens.mint,
      align: "center",
    });
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(toX(1), sunY, u(3.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(sunX, sunY, u(6), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, t("sun"), sunX, sunY + u(19), {
      ...plate,
      color: tokens.amber,
      align: "center",
      direction: "inherit",
    });

    // Key
    const y = u(14);
    let x = u(10);
    for (const [text, stroke, dashed] of [
      [t("path"), color, false],
      [t("boundaryKey"), tokens.textLabel, true],
    ] as const) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = u(dashed ? 1.25 : 2.5);
      ctx.setLineDash(dashed ? [u(3), u(3)] : []);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + u(18), y);
      ctx.stroke();
      ctx.setLineDash([]);
      const box = drawLabel(ctx, text, x + u(24), y, {
        bounds,
        color: stroke,
        font: tokens.fontHud,
        direction: "inherit",
      });
      x = box.x + box.width + u(16);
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
                label: t("shape"),
                value: t(kind),
                color: open ? "var(--color-magenta)" : "var(--color-cyan)",
                guideKey: "shape",
              },
              { label: t("nearest"), value: "1", guideKey: "nearest" },
              {
                label: t("farthest"),
                value: open ? "∞" : farthest.toFixed(1),
                guideKey: "farthest",
              },
              {
                label: t("speed"),
                value: `${speed.toFixed(2)} ×`,
                color: "var(--color-mint)",
                guideKey: "speed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("eccentricity")}
            guideKey="eccentricity"
            value={e}
            min={0}
            max={E_MAX}
            step={0.01}
            onChange={setE}
            display={`e = ${formatE(e)}`}
          />
          <PresetRow guideKey="examples">
            {PRESETS.map((preset) => (
              <Button
                key={preset.key}
                active={e === preset.e}
                aria-pressed={e === preset.e}
                onClick={() => setE(preset.e)}
              >
                {t(preset.key)}
              </Button>
            ))}
          </PresetRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
