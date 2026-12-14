"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { inducedCharge } from "@/lib/physics/faraday-cage";

const SIDES = 120;
/** The conductor: a smooth lump. Its mean radius is the unit of length. */
const OUTLINE = Array.from({ length: SIDES }, (_, i) => {
  const angle = (2 * Math.PI * i) / SIDES;
  const r =
    1 +
    0.18 * Math.sin(2 * angle + 0.4) +
    0.12 * Math.sin(3 * angle + 1.7) +
    0.06 * Math.sin(5 * angle - 0.9);
  return { x: r * Math.cos(angle), y: r * Math.sin(angle) };
});
/** Nearest and farthest place of the outside charge, from the middle of the conductor. */
const NEAR = 1.7;
const FAR = 3.6;
/** Longest bar on the rim, drawn for the nearest place of the charge. */
const BAR = 0.36;
const peak = (density: readonly number[]) => Math.max(...density.map(Math.abs));
const SCALE = BAR / peak(inducedCharge(OUTLINE, { x: NEAR, y: 0 }).density);

/**
 * A neutral lump of metal, in cross-section, beside a positive charge. Bars
 * on the rim show the charge it draws to each place: negative on the near
 * side, positive on the far side, and always zero in total.
 */
export function ConductorChargeDistributionScene() {
  const t = useTranslations("scenes.conductorChargeDistribution");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 200,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const [distance, setDistance] = useState(2.2);
  const rim = useMemo(() => inducedCharge(OUTLINE, { x: distance, y: 0 }), [distance]);

  // ---- Layout: 1.25 units to the left of the conductor's middle, 3.9 to the right ----
  const unit = Math.min((width - u(16)) / 5.15, (height - u(16)) / 3.1);
  const cx = (width - 5.15 * unit) / 2 + 1.25 * unit;
  const cy = height / 2;
  const chargeR = Math.max(u(9), 0.16 * unit);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const x = (px - cx) / unit;
    const y = (cy - py) / unit;
    if (Math.hypot(x - distance, y) * unit <= chargeR + u(6)) return "distance";
    let best = 0;
    rim.middle.forEach((m, i) => {
      if (Math.hypot(m.x - x, m.y - y) < Math.hypot(rim.middle[best].x - x, rim.middle[best].y - y)) best = i;
    });
    const m = rim.middle[best];
    const inside = Math.hypot(x, y) < Math.hypot(m.x, m.y);
    const gap = Math.hypot(m.x - x, m.y - y);
    if (gap <= u(6) / unit || (!inside && gap <= BAR)) return rim.density[best] < 0 ? "negative" : "positive";
    return inside ? "inside" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const toX = (x: number) => cx + x * unit;
    const toY = (y: number) => cy - y * unit;

    ctx.beginPath();
    OUTLINE.forEach((p, i) => (i === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.textDim, on("inside") ? 0.35 : 0.2);
    ctx.fill();

    // Bars stand on the rim, at right angles to it.
    const focused = on("negative") || on("positive");
    OUTLINE.forEach((a, i) => {
      const b = OUTLINE[(i + 1) % SIDES];
      const d = rim.density[i];
      const l = rim.length[i];
      const nx = ((b.y - a.y) / l) * Math.abs(d) * SCALE;
      const ny = (-(b.x - a.x) / l) * Math.abs(d) * SCALE;
      const key = d < 0 ? "negative" : "positive";
      ctx.fillStyle = hexToRgba(d < 0 ? tokens.blue : tokens.red, focused && !on(key) ? 0.35 : 0.85);
      ctx.beginPath();
      ctx.moveTo(toX(a.x), toY(a.y));
      ctx.lineTo(toX(a.x + nx), toY(a.y + ny));
      ctx.lineTo(toX(b.x + nx), toY(b.y + ny));
      ctx.lineTo(toX(b.x), toY(b.y));
      ctx.closePath();
      ctx.fill();
    });
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    OUTLINE.forEach((p, i) => (i === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
    ctx.closePath();
    ctx.stroke();

    const x = toX(distance);
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(x, cy, chargeR, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - chargeR / 2, cy);
    ctx.lineTo(x + chargeR / 2, cy);
    ctx.moveTo(x, cy - chargeR / 2);
    ctx.lineTo(x, cy + chargeR / 2);
    ctx.stroke();
    if (on("distance")) drawFocusRing(ctx, x, cy, chargeR + u(5), tokens.cyan, tokens.scale);
  }, [tokens, width, height, rim, distance, activeKey, unit, cx, cy, chargeR]);

  const moved = rim.density.reduce((sum, d, i) => sum + Math.max(0, d * rim.length[i]), 0);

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
                label: t("negative"),
                value: `−${Math.round(100 * moved)}%`,
                color: "var(--color-blue)",
                guideKey: "negative",
              },
              {
                label: t("positive"),
                value: `+${Math.round(100 * moved)}%`,
                color: "var(--color-red)",
                guideKey: "positive",
              },
              { label: t("inside"), value: "0", guideKey: "inside" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={NEAR}
            max={FAR}
            step={0.05}
            onChange={setDistance}
            display={distance.toFixed(2)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
