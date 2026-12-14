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
import {
  TEMPERATURE_LADDER,
  celsiusText,
  rubidiumSpeed,
  spreadLabels,
  withPrefix,
  type LadderKind,
} from "@/lib/physics/thermodynamics/absolute-zero";

/** Ends of the axis and of the slider, as powers of ten of a kelvin. */
const LOG_TOP = 7.6;
const LOG_BOTTOM = -12.3;
const LOG_MAX = 7.5;
const LOG_MIN = -12;
const ROOM = Math.log10(293.15);
/** Labelled powers of ten. */
const TICKS = [6, 3, 0, -3, -6, -9, -12] as const;

const kelvinAt = (log: number) => 10 ** log;

function StepRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("step", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Temperatures on a scale of powers of ten, from the core of the Sun to the
 * coldest atoms made so far. Equal steps divide by ten, so zero is nowhere on
 * it: it would lie infinitely far down.
 */
export function TemperatureLadderScene() {
  const t = useTranslations("scenes.temperatureLadder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 480,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [log, setLog] = useState(ROOM);
  const kelvin = kelvinAt(log);

  // ---- Layout: one block in the middle, so that names stay near their values ----
  const u = (n: number) => n * tokens.scale;
  const blockWidth = Math.min(width, u(440));
  const blockLeft = (width - blockWidth) / 2;
  const tube = { left: blockLeft + u(58), width: u(12) };
  const tubeRight = tube.left + tube.width;
  const nameX = tubeRight + u(30);
  const valueX = blockLeft + blockWidth - u(8);
  const top = u(12);
  const bottom = height - u(34);
  const toY = (l: number) => top + ((LOG_TOP - l) / (LOG_TOP - LOG_BOTTOM)) * (bottom - top);
  const toLog = (y: number) => LOG_TOP - ((y - top) / (bottom - top)) * (LOG_TOP - LOG_BOTTOM);
  const marks = TEMPERATURE_LADDER.map((m) => ({ ...m, y: toY(Math.log10(m.kelvin)) }));
  const rows = spreadLabels(marks.map((m) => m.y), u(17), top + u(6), bottom - u(6));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < top || y > bottom || x < blockLeft || x > valueX) return null;
    if (x <= tubeRight + u(4)) return Math.abs(y - toY(log)) <= u(9) ? "kelvin" : null;
    const i = rows.findIndex((row) => Math.abs(y - row) <= u(8.5));
    const kind = marks[i]?.kind;
    return kind === "nature" || kind === "lab" ? kind : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const colors: Record<LadderKind, string> = {
      nature: tokens.amber,
      lab: tokens.cyan,
      reference: tokens.textDim,
    };

    // The scale: a tick for every factor of ten, a name for every thousand
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    for (let l = Math.ceil(LOG_BOTTOM); l <= LOG_TOP; l++) {
      const named = TICKS.some((tick) => tick === l);
      line(tube.left - u(named ? 7 : 4), toY(l), tube.left, toY(l));
    }
    for (const l of TICKS) {
      drawLabel(ctx, withPrefix(10 ** l, "K"), tube.left - u(10), toY(l), {
        ...small,
        color: tokens.textLabel,
        align: "right",
      });
    }

    // Filled up to the chosen temperature
    const y = toY(log);
    const on = activeKey === "kelvin" || activeKey === "pointer";
    ctx.fillStyle = hexToRgba(tokens.axes, 0.25);
    ctx.fillRect(tube.left, top, tube.width, bottom - top);
    ctx.fillStyle = hexToRgba(tokens.mint, on ? 0.75 : 0.5);
    ctx.fillRect(tube.left, y, tube.width, bottom - y);
    ctx.strokeRect(tube.left, top, tube.width, bottom - top);

    marks.forEach((m, i) => {
      const row = rows[i]!;
      const lit = activeKey === m.kind;
      const faded = (activeKey === "nature" || activeKey === "lab") && !lit;
      ctx.strokeStyle = hexToRgba(colors[m.kind], faded ? 0.35 : lit ? 1 : 0.7);
      ctx.lineWidth = u(lit ? 2 : 1.25);
      ctx.beginPath();
      ctx.moveTo(tube.left, m.y);
      ctx.lineTo(tubeRight + u(5), m.y);
      ctx.lineTo(nameX - u(9), row);
      ctx.lineTo(nameX - u(4), row);
      ctx.stroke();
      drawLabel(ctx, t(`marks.${m.key}`), nameX, row, {
        ...small,
        color: lit ? tokens.textBright : tokens.textLabel,
        direction: "inherit",
      });
      drawLabel(ctx, m.value, valueX, row, {
        ...small,
        color: m.kind === "reference" ? tokens.textLabel : colors[m.kind],
        align: "right",
      });
    });

    // The chosen temperature, over the marks
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on ? 3.5 : 2.5);
    line(tube.left - u(3), y, tubeRight + u(3), y);

    drawLabel(ctx, t("noBottom"), blockLeft + blockWidth / 2, height - u(13), {
      ...small,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });

    // Measurement at the pointer, beside the tube
    if (pointer && pointer.y >= top && pointer.y <= bottom && pointer.x >= blockLeft && pointer.x <= tubeRight + u(4)) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(tube.left, pointer.y, tubeRight, pointer.y);
      ctx.setLineDash([]);
      drawLabel(ctx, withPrefix(kelvinAt(toLog(pointer.y)), "K"), tube.left - u(2), pointer.y, {
        ...small,
        color: tokens.textBright,
        plate: tokens.bg1,
        scale: tokens.scale,
        align: "right",
        margin: 0,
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
                label: t("kelvin"),
                value: withPrefix(kelvin, "K"),
                color: "var(--color-mint)",
                guideKey: "kelvin",
              },
              { label: t("celsius"), value: celsiusText(kelvin), guideKey: "celsius" },
              {
                label: t("speed"),
                value: withPrefix(rubidiumSpeed(kelvin), "m/s"),
                guideKey: "speed",
              },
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
            display={withPrefix(kelvin, "K")}
          />
          <StepRow>
            <Button disabled={log <= LOG_MIN} onClick={() => setLog((l) => Math.max(LOG_MIN, l - 1))}>
              {t("colder")}
            </Button>
            <Button onClick={() => setLog(ROOM)}>{t("room")}</Button>
          </StepRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
