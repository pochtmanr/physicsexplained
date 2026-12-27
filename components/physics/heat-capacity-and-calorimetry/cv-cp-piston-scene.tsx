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
  mixHex,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  GAS_START_TEMPERATURE,
  heatAtConstantPressure,
  heatAtConstantVolume,
  type GasKind,
  type HeatedGas,
} from "@/lib/physics/thermodynamics/heat-capacity";
import { createRng } from "@/lib/physics/thermodynamics/random";

const HEAT_MAX = 3000;
/** Share of the cylinder's height that the gas fills before any heat goes in. */
const START_FILL = 0.6;
/** Temperature rise at which the gas is drawn at its warmest tint, K. */
const WARMEST = 250;
const KINDS: readonly GasKind[] = ["monatomic", "diatomic"];
/** Fixed places for the dots that stand for molecules, as fractions of the gas column. */
const DOTS = (() => {
  const rng = createRng(7);
  return Array.from({ length: 30 }, () => ({ x: rng(), y: rng() }));
})();

type Column = "sealed" | "free";

/**
 * FIG.03c: one mole of ideal gas in each of two cylinders, the same heat into
 * both. With the piston pinned all the heat raises the temperature; under a
 * free piston part of it leaves as work, so the gas warms less. The piston's
 * rise is to scale.
 */
export function CvCpPistonScene() {
  const t = useTranslations("scenes.cvCpPiston");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 380,
    minHeight: 320,
    fullView: "fill",
  });
  const [heat, setHeat] = useState(1000);
  const [kind, setKind] = useState<GasKind>("monatomic");

  const gas: Record<Column, HeatedGas> = {
    sealed: heatAtConstantVolume(heat, kind),
    free: heatAtConstantPressure(heat, kind),
  };

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const gap = u(12);
  const columnWidth = (width - 3 * gap) / 2;
  const cylinderTop = u(28);
  const cylinderBase = height - u(74);
  const cylinderHeight = cylinderBase - cylinderTop;
  const cylinderWidth = Math.min(columnWidth * 0.7, cylinderHeight * 0.8);
  const piston = Math.max(u(8), cylinderHeight * 0.04);
  const startHeight = START_FILL * (cylinderHeight - piston);
  const barTop = height - u(50);
  const barHeight = u(15);
  const barMax = columnWidth - u(8);
  const layout = (column: Column) => {
    const centre = gap + columnWidth / 2 + (column === "free" ? columnWidth + gap : 0);
    const left = centre - cylinderWidth / 2;
    const gasTop = cylinderBase - startHeight * gas[column].volumeRatio;
    const barLeft = centre - barMax / 2;
    const internalEnd = barLeft + (gas[column].internal / HEAT_MAX) * barMax;
    const workEnd = internalEnd + (gas[column].work / HEAT_MAX) * barMax;
    return { centre, left, right: left + cylinderWidth, gasTop, barLeft, internalEnd, workEnd };
  };
  const columns: Record<Column, ReturnType<typeof layout>> = { sealed: layout("sealed"), free: layout("free") };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    for (const column of ["sealed", "free"] as const) {
      const c = columns[column];
      if (y >= barTop - u(4) && y <= barTop + barHeight + u(4)) {
        if (x >= c.barLeft && x <= c.internalEnd) return "internal";
        if (x > c.internalEnd && x <= c.workEnd) return "work";
        continue;
      }
      if (x < c.left || x > c.right) continue;
      if (y >= c.gasTop && y <= cylinderBase) return column === "sealed" ? "sealedRise" : "freeRise";
      if (y >= c.gasTop - piston - u(6) && y < c.gasTop) return column === "sealed" ? "pressure" : "work";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    for (const column of ["sealed", "free"] as const) {
      const c = columns[column];
      const state = gas[column];
      const sealed = column === "sealed";
      const riseKey = sealed ? "sealedRise" : "freeRise";
      drawLabel(ctx, t(sealed ? "sealedTitle" : "freeTitle"), c.centre, u(13), { ...prose, align: "center" });

      // ---- Gas ----
      const warmth = Math.min(1, state.rise / WARMEST);
      ctx.fillStyle = mixHex(tokens.blue, tokens.red, warmth, 0.22 + 0.3 * warmth);
      ctx.fillRect(c.left, c.gasTop, cylinderWidth, cylinderBase - c.gasTop);
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.55);
      const dot = u(1.6);
      for (const d of DOTS) {
        ctx.beginPath();
        ctx.arc(
          c.left + dot + d.x * (cylinderWidth - 2 * dot),
          c.gasTop + dot + d.y * (cylinderBase - c.gasTop - 2 * dot),
          dot,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      if (on(riseKey)) {
        ctx.strokeStyle = tokens.red;
        ctx.lineWidth = u(2);
        ctx.strokeRect(c.left + u(1), c.gasTop + u(1), cylinderWidth - u(2), cylinderBase - c.gasTop - u(2));
      }

      // ---- Cylinder and piston ----
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(c.left, cylinderTop);
      ctx.lineTo(c.left, cylinderBase);
      ctx.lineTo(c.right, cylinderBase);
      ctx.lineTo(c.right, cylinderTop);
      ctx.stroke();
      const startY = cylinderBase - startHeight;
      const pistonLit = on(sealed ? "pressure" : "work");
      ctx.fillStyle = pistonLit ? tokens.cyan : tokens.textLabel;
      ctx.fillRect(c.left + u(1), c.gasTop - piston, cylinderWidth - u(2), piston);
      if (sealed) {
        // Pins through the wall hold this piston where it is.
        ctx.fillStyle = on("pressure") ? tokens.cyan : tokens.textBright;
        for (const x of [c.left - u(5), c.right - u(3)]) ctx.fillRect(x, c.gasTop - piston - u(4), u(8), u(4));
      } else {
        // Where the piston started, and how far it has risen.
        ctx.strokeStyle = tokens.textLabel;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(3), u(3)]);
        line(c.left - u(8), startY, c.right + u(8), startY);
        ctx.setLineDash([]);
        if (startY - c.gasTop > u(9)) {
          drawArrow(ctx, c.right + u(8), startY, c.right + u(8), c.gasTop, tokens.cyan, u(on("work") ? 2.5 : 1.5), u(6));
        }
      }
      drawLabel(ctx, `${(GAS_START_TEMPERATURE + state.rise).toFixed(0)} K`, c.centre, (c.gasTop + cylinderBase) / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudLarge,
        align: "center",
        plate: tokens.bg,
        scale: tokens.scale,
      });

      // ---- Where the heat went ----
      if (heat > 0) {
        drawArrow(ctx, c.centre, barTop - u(3), c.centre, cylinderBase + u(4), tokens.amber, u(on("heat") ? 2.5 : 1.5), u(6));
        ctx.fillStyle = on("internal") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
        ctx.fillRect(c.barLeft, barTop, c.internalEnd - c.barLeft, barHeight);
        ctx.fillStyle = on("work") ? tokens.cyan : hexToRgba(tokens.cyan, 0.8);
        ctx.fillRect(c.internalEnd, barTop, c.workEnd - c.internalEnd, barHeight);
        const inside = { bounds, color: tokens.bg, font: tokens.fontHudSmall, align: "center" } as const;
        if (c.internalEnd - c.barLeft >= u(24)) drawLabel(ctx, "ΔU", (c.barLeft + c.internalEnd) / 2, barTop + barHeight / 2, inside);
        if (c.workEnd - c.internalEnd >= u(18)) drawLabel(ctx, "W", (c.internalEnd + c.workEnd) / 2, barTop + barHeight / 2, inside);
      }
      ctx.strokeStyle = tokens.panelBorder;
      ctx.lineWidth = 1;
      ctx.strokeRect(c.barLeft, barTop, barMax, barHeight);
      drawLabel(ctx, sealed ? "Q = ΔU" : "Q = ΔU + W", c.centre, barTop + barHeight + u(13), { ...small, align: "center" });
    }
  });

  const { props: gasLink } = useFigureLinkTarget("gas", "scene");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("sealedRise"), value: `+${gas.sealed.rise.toFixed(1)} K`, color: "var(--color-red)", guideKey: "sealedRise" },
              { label: t("freeRise"), value: `+${gas.free.rise.toFixed(1)} K`, color: "var(--color-red)", guideKey: "freeRise" },
              { label: t("internal"), value: `${gas.free.internal.toFixed(0)} J`, color: "var(--color-amber)", guideKey: "internal" },
              { label: t("work"), value: `${gas.free.work.toFixed(0)} J`, color: "var(--color-cyan)", guideKey: "work" },
              { label: t("pressure"), value: `× ${gas.sealed.pressureRatio.toFixed(2)}`, guideKey: "pressure" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("heat")}
            guideKey="heat"
            value={heat}
            min={0}
            max={HEAT_MAX}
            step={50}
            onChange={setHeat}
            display={`${heat} J`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            {KINDS.map((option) => (
              <Button key={option} active={kind === option} aria-pressed={kind === option} onClick={() => setKind(option)}>
                {t(`gases.${option}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
