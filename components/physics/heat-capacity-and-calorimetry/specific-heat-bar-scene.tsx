"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  HEAT_SUBSTANCES,
  THREE_R,
  dulongPetitRatio,
  heatPerMoleOfAtoms,
  temperatureRise,
} from "@/lib/physics/thermodynamics/heat-capacity";

/** Ends and ticks of the value axis: J/(g·K), and J/(mol·K) per mole of atoms. */
const AXIS = {
  gram: { max: 4.5, ticks: [0, 1, 2, 3, 4], digits: 2 },
  mole: { max: 30, ticks: [0, 10, 20, 30], digits: 1 },
} as const;
type Unit = keyof typeof AXIS;
const ROWS = HEAT_SUBSTANCES.length;

/**
 * FIG.03a: specific heats of nine substances as horizontal bars, per gram or
 * per mole of atoms. Per gram water leads by far; per mole of atoms the
 * metals line up at 3R (Dulong and Petit), with diamond far short.
 */
export function SpecificHeatBarScene() {
  const t = useTranslations("scenes.specificHeatBar");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 360,
    minHeight: 320,
    fullView: "fill",
  });
  const [unit, setUnit] = useState<Unit>("gram");
  const [selected, setSelected] = useState(0);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(86), right: width - u(46), top: u(24), bottom: height - u(44) };
  const rowHeight = (plot.bottom - plot.top) / ROWS;
  const axis = AXIS[unit];
  const valueOf = (i: number) =>
    unit === "gram" ? HEAT_SUBSTANCES[i].specificHeat : heatPerMoleOfAtoms(HEAT_SUBSTANCES[i]);
  const toX = (value: number) => plot.left + (value / axis.max) * (plot.right - plot.left);
  const rowAt = (y: number) => {
    const row = Math.floor((y - plot.top) / rowHeight);
    return row >= 0 && row < ROWS ? row : null;
  };
  const quantityKey = unit === "gram" ? "perGram" : "perMole";

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (rowAt(y) === null) return null;
    if (x < plot.left) return "pick";
    if (unit === "mole" && Math.abs(x - toX(THREE_R)) <= u(9)) return "ratio";
    return quantityKey;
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

    // ---- Axis ----
    ctx.lineWidth = 1;
    for (const tick of axis.ticks) {
      ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
      line(toX(tick), plot.top, toX(tick), plot.bottom);
      drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(12), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t(`axis.${unit}`), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      color: on("unit") ? tokens.textBright : tokens.textDim,
      align: "center",
    });

    // ---- Dulong and Petit's value ----
    if (unit === "mole") {
      const x = toX(THREE_R);
      ctx.strokeStyle = on("ratio") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
      ctx.lineWidth = u(on("ratio") ? 2 : 1.25);
      ctx.setLineDash([u(5), u(4)]);
      line(x, plot.top - u(4), x, plot.bottom);
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
      drawLabel(ctx, `3R = ${THREE_R.toFixed(1)}`, x, u(11), { ...small, color: tokens.amber, align: "center" });
    }

    // ---- Bars ----
    const thickness = rowHeight * 0.58;
    for (let i = 0; i < ROWS; i++) {
      const mid = plot.top + (i + 0.5) * rowHeight;
      const end = toX(valueOf(i));
      const chosen = i === selected;
      ctx.fillStyle = chosen ? tokens.cyan : hexToRgba(tokens.textMute, 0.45);
      ctx.fillRect(plot.left, mid - thickness / 2, end - plot.left, thickness);
      if (chosen && on(quantityKey)) {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2);
        ctx.strokeRect(plot.left, mid - thickness / 2, end - plot.left, thickness);
        ctx.lineWidth = 1;
      }
      drawLabel(ctx, t(`substances.${HEAT_SUBSTANCES[i].id}`), plot.left - u(8), mid, {
        ...prose,
        color: chosen ? tokens.textBright : tokens.textDim,
        align: "right",
      });
      drawLabel(ctx, valueOf(i).toFixed(axis.digits), end + u(5), mid, {
        ...small,
        color: chosen ? tokens.cyan : tokens.textLabel,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }
    if (on("pick") || on("substance")) {
      const top = plot.top + selected * rowHeight;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(3), u(3)]);
      ctx.strokeRect(u(3), top + u(2), plot.left - u(6), rowHeight - u(4));
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
    }

    // ---- Measurement at the pointer ----
    if (pointer && pointer.x >= plot.left && pointer.x <= plot.right && rowAt(pointer.y) !== null) {
      ctx.strokeStyle = tokens.textBright;
      ctx.setLineDash([u(4), u(3)]);
      line(pointer.x, plot.top, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      const value = ((pointer.x - plot.left) / (plot.right - plot.left)) * axis.max;
      drawLabel(ctx, value.toFixed(axis.digits), pointer.x, plot.bottom + u(12), {
        ...small,
        color: tokens.textBright,
        align: "center",
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  const choose = (e: PointerEvent<HTMLCanvasElement>) => {
    const row = rowAt(e.clientY - e.currentTarget.getBoundingClientRect().top);
    if (row !== null) setSelected(row);
  };
  const step = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const move = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (move === 0) return;
    e.preventDefault();
    setSelected((row) => Math.min(ROWS - 1, Math.max(0, row + move)));
  };

  const chosen = HEAT_SUBSTANCES[selected];
  const { props: unitLink } = useFigureLinkTarget("unit", "scene");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            tabIndex={0}
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-pointer touch-manipulation`}
            style={{ width, height }}
            onPointerDown={choose}
            onKeyDown={step}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("substance"), value: t(`substances.${chosen.id}`), color: "var(--color-cyan)", guideKey: "substance" },
              { label: "c", value: `${chosen.specificHeat.toFixed(3)} J/(g·K)`, guideKey: "perGram" },
              { label: t("perMole"), value: `${heatPerMoleOfAtoms(chosen).toFixed(1)} J/(mol·K)`, guideKey: "perMole" },
              { label: t("ratio"), value: `${dulongPetitRatio(chosen).toFixed(2)} × 3R`, color: "var(--color-amber)", guideKey: "ratio" },
              { label: t("rise"), value: `${temperatureRise(1, 1, chosen.specificHeat).toFixed(2)} K`, guideKey: "rise" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...unitLink}>
            {(["gram", "mole"] as const).map((option) => (
              <Button key={option} active={unit === option} aria-pressed={unit === option} onClick={() => setUnit(option)}>
                {t(`units.${option}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
