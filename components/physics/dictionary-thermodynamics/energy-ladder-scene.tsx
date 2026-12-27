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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { spreadLabels } from "@/lib/physics/thermodynamics/absolute-zero";
import {
  ENERGY_LADDER,
  convertEnergy,
  heightForEnergy,
  threeFigures,
  withSiPrefix,
  type EnergyKind,
} from "@/lib/physics/thermodynamics/heat-units";
import { LinkedRow, strokeLine } from "./heat-kit";

/** Ends of the axis and of the slider, as powers of ten of a joule. */
const LOG_TOP = 27.4;
const LOG_BOTTOM = -21.4;
const LOG_MAX = 27;
const LOG_MIN = -21;
/** Labelled powers of ten. */
const TICKS = [24, 18, 12, 6, 0, -6, -12, -18] as const;

/**
 * Energies on a scale of powers of ten, from the jostling of one molecule to
 * what the Sun gives off in a second, with one joule in the middle. The
 * readouts give the chosen energy in joules, food Calories and kilowatt-hours.
 */
export function EnergyLadderScene() {
  const t = useTranslations("scenes.energyLadder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.76,
    maxHeight: 500,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const [log, setLog] = useState(0);
  const joules = 10 ** log;

  // ---- Layout: one block in the middle, so that names stay near their values ----
  const u = (n: number) => n * tokens.scale;
  const blockWidth = Math.min(width, u(460));
  const blockLeft = (width - blockWidth) / 2;
  // On a phone the full names would run into the values: use the short ones.
  const names = blockWidth < u(350) ? "marksShort" : "marks";
  const tube = { left: blockLeft + u(58), width: u(12) };
  const tubeRight = tube.left + tube.width;
  const nameX = tubeRight + u(30);
  const valueX = blockLeft + blockWidth - u(8);
  const top = u(12);
  const bottom = height - u(14);
  const toY = (l: number) => top + ((LOG_TOP - l) / (LOG_TOP - LOG_BOTTOM)) * (bottom - top);
  const toLog = (y: number) => LOG_TOP - ((y - top) / (bottom - top)) * (LOG_TOP - LOG_BOTTOM);
  const marks = ENERGY_LADDER.map((m) => ({ ...m, y: toY(Math.log10(m.joules)) }));
  const rows = spreadLabels(marks.map((m) => m.y), u(17), top + u(6), bottom - u(6));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < top || y > bottom || x < blockLeft || x > valueX) return null;
    if (x <= tubeRight + u(4)) return Math.abs(y - toY(log)) <= u(9) ? "joules" : null;
    const i = rows.findIndex((row) => Math.abs(y - row) <= u(8.5));
    return marks[i]?.kind ?? null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall } as const;
    const colors: Record<EnergyKind, string> = {
      nature: tokens.amber,
      everyday: tokens.cyan,
      unit: tokens.textBright,
    };
    const kinds: readonly string[] = ["nature", "everyday", "unit"];

    // The scale: a tick for every factor of ten, a name for every million
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    for (let l = Math.ceil(LOG_BOTTOM); l <= LOG_TOP; l++) {
      const named = TICKS.some((tick) => tick === l);
      strokeLine(ctx, tube.left - u(named ? 7 : 3), toY(l), tube.left, toY(l));
    }
    for (const l of TICKS) {
      drawLabel(ctx, withSiPrefix(10 ** l, "J"), tube.left - u(10), toY(l), {
        ...small,
        color: tokens.textLabel,
        align: "right",
      });
    }

    // Filled up to the chosen energy
    const y = toY(log);
    const on = activeKey === "joules" || activeKey === "pointer";
    ctx.fillStyle = hexToRgba(tokens.axes, 0.25);
    ctx.fillRect(tube.left, top, tube.width, bottom - top);
    ctx.fillStyle = hexToRgba(tokens.mint, on ? 0.75 : 0.5);
    ctx.fillRect(tube.left, y, tube.width, bottom - y);
    ctx.strokeRect(tube.left, top, tube.width, bottom - top);

    marks.forEach((m, i) => {
      const row = rows[i]!;
      const lit = activeKey === m.kind;
      const faded = kinds.includes(activeKey ?? "") && !lit;
      ctx.strokeStyle = hexToRgba(colors[m.kind], faded ? 0.35 : lit ? 1 : 0.7);
      ctx.lineWidth = u(lit ? 2 : 1.25);
      // Units are told apart by a dashed leader as well as by colour.
      ctx.setLineDash(m.kind === "unit" ? [u(3), u(2)] : []);
      ctx.beginPath();
      ctx.moveTo(tube.left, m.y);
      ctx.lineTo(tubeRight + u(5), m.y);
      ctx.lineTo(nameX - u(9), row);
      ctx.lineTo(nameX - u(4), row);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, t(`${names}.${m.key}`), nameX, row, {
        ...small,
        color: lit || m.kind === "unit" ? tokens.textBright : tokens.textLabel,
        direction: "inherit",
      });
      drawLabel(ctx, withSiPrefix(m.joules, "J"), valueX, row, {
        ...small,
        color: m.kind === "unit" ? tokens.textLabel : colors[m.kind],
        align: "right",
      });
    });

    // The chosen energy, over the marks
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on ? 3.5 : 2.5);
    strokeLine(ctx, tube.left - u(3), y, tubeRight + u(3), y);

    // Measurement at the pointer, beside the tube
    if (pointer && pointer.y >= top && pointer.y <= bottom && pointer.x >= blockLeft && pointer.x <= tubeRight + u(4)) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, tube.left, pointer.y, tubeRight, pointer.y);
      ctx.setLineDash([]);
      drawLabel(ctx, withSiPrefix(10 ** toLog(pointer.y), "J"), tube.left - u(2), pointer.y, {
        ...small,
        color: tokens.textBright,
        plate: tokens.bg1,
        scale: tokens.scale,
        align: "right",
        margin: 0,
      });
    }
  });

  const step = (by: number) => setLog((l) => Math.min(LOG_MAX, Math.max(LOG_MIN, l + by)));

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("joules"), value: withSiPrefix(joules, "J"), color: "var(--color-mint)", guideKey: "joules" },
              { label: t("kcal"), value: `${threeFigures(convertEnergy(joules, "J", "kcal"))} kcal`, guideKey: "kcal" },
              { label: t("kwh"), value: `${threeFigures(convertEnergy(joules, "J", "kWh"))} kWh`, guideKey: "kwh" },
              { label: t("lift"), value: `${threeFigures(heightForEnergy(joules, 1))} m`, guideKey: "lift" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pointer")}
            guideKey="pointer"
            value={log}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.01}
            onChange={setLog}
            display={withSiPrefix(joules, "J")}
          />
          <LinkedRow guideKey="step">
            <Button disabled={log <= LOG_MIN} onClick={() => step(-3)}>
              {t("smaller")}
            </Button>
            <Button onClick={() => setLog(0)}>{t("one")}</Button>
            <Button disabled={log >= LOG_MAX} onClick={() => step(3)}>
              {t("larger")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
