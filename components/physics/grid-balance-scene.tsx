"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow, dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import {
  BRITAIN_2019,
  GRID_DURATION,
  SHED_AT,
  gridRun,
  gridStateAt,
  lowestFrequency,
} from "@/lib/physics/electromagnetism/mains-frequency";

const T_TICKS = [0, 10, 20, 30, 40, 50, 60];
const F_TICKS = [48, 49, 50, 51];

/**
 * A 50 Hz grid that loses part of its generation: two bars for what is made
 * and what is used, and the frequency of the whole grid in the minute after.
 */
export function GridBalanceScene() {
  const t = useTranslations("scenes.gridBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.85,
    maxHeight: 400,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [shortage, setShortage] = useState(3);
  const [inertia, setInertia] = useState(6);
  const [reserve, setReserve] = useState(4);
  const run = useMemo(() => gridRun({ shortage, inertia, reserve }), [shortage, inertia, reserve]);
  const lowest = useMemo(() => lowestFrequency(run), [run]);

  // ---- Layout: two bars above, the graph below ----
  const u = (n: number) => n * tokens.scale;
  const barLeft = u(36);
  const barRight = width - u(14);
  const barH = u(16);
  const madeY = u(28);
  const usedY = madeY + barH + u(26);
  const barX = (percent: number) => barLeft + (percent / 110) * (barRight - barLeft);
  const plot = makePlot(
    { left: barLeft, right: barRight, top: usedY + barH + u(38), bottom: height - u(38) },
    [0, GRID_DURATION],
    [47.8, 51.8],
  );

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(SHED_AT)) < u(6) ? "shed" : "frequency";
    if (y < madeY + barH + u(4)) return "generation";
    return y < usedY + barH + u(4) ? "demand" : null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: GRID_DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const on = (key: string) => activeKey === key;
      const now = gridStateAt(run, time);

      // ---- Bars ----
      const bar = (key: string, y: number, percent: number, color: string) => {
        ctx.fillStyle = hexToRgba(color, on(key) ? 0.6 : 0.35);
        ctx.fillRect(barLeft, y, barX(percent) - barLeft, barH);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on(key) ? 2.5 : 1.25);
        ctx.strokeRect(barLeft, y, barX(percent) - barLeft, barH);
        drawLabel(ctx, t(key), barLeft, y - u(10), {
          bounds,
          color,
          font: tokens.fontLabel,
          direction: "inherit",
        });
        drawLabel(ctx, `${percent.toFixed(1)}%`, barRight, y - u(10), {
          bounds,
          color,
          font: tokens.fontLabel,
          align: "right",
        });
      };
      bar("generation", madeY, now.generation, tokens.cyan);
      bar("demand", usedY, now.demand, tokens.amber);
      // Where both stood before the fault.
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, barX(100), madeY, barX(100), usedY + barH);
      ctx.setLineDash([]);

      // ---- Graph ----
      drawFrame(pen, plot, {
        xTicks: T_TICKS,
        yTicks: F_TICKS,
        yTitle: t("frequencyAxis"),
        xTitle: t("time"),
        direction: "inherit",
      });
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      line(ctx, plot.left, plot.y(50), plot.right, plot.y(50));
      ctx.strokeStyle = on("shed") ? tokens.magenta : hexToRgba(tokens.magenta, 0.7);
      ctx.lineWidth = u(on("shed") ? 2.5 : 1.25);
      ctx.setLineDash([u(5), u(4)]);
      line(ctx, plot.left, plot.y(SHED_AT), plot.right, plot.y(SHED_AT));
      ctx.setLineDash([]);
      drawLabel(ctx, t("shedLine"), plot.right - u(4), plot.y(SHED_AT) + u(11), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontHudSmall,
        align: "right",
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
      const frequencyAt = (at: number) => gridStateAt(run, at).frequency;
      // The whole run faint, the part already played in full.
      drawCurve(pen, plot, frequencyAt, { color: hexToRgba(tokens.textBright, 0.3), width: u(1.5), samples: 500 });
      if (time > 0) {
        drawCurve(pen, plot, frequencyAt, {
          color: tokens.textBright,
          width: u(on("frequency") ? 3.5 : 2.25),
          samples: 500,
          to: time,
        });
      }
      dot(ctx, plot.x(time), plot.y(now.frequency), u(5), tokens.textBright);

      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const at = plot.xAt(pointer.x);
        drawProbe(pen, plot, at, frequencyAt(at), tokens.textBright, at.toFixed(0), frequencyAt(at).toFixed(2));
      }
    },
  });

  const now = gridStateAt(run, playback.time);
  const isBritain =
    shortage === BRITAIN_2019.shortage && inertia === BRITAIN_2019.inertia && reserve === BRITAIN_2019.reserve;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("frequency"), value: `${now.frequency.toFixed(2)} Hz`, guideKey: "frequency" },
              {
                label: t("balance"),
                value: `${fixed(now.generation - now.demand, 1)}%`,
                guideKey: "balance",
              },
              { label: t("lowest"), value: `${lowest.toFixed(2)} Hz`, guideKey: "lowest" },
              {
                label: t("shed"),
                value: now.shed ? t("yes") : t("no"),
                color: "var(--color-magenta)",
                guideKey: "shed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="britain">
            <Button
              active={isBritain}
              aria-pressed={isBritain}
              onClick={() => {
                setShortage(BRITAIN_2019.shortage);
                setInertia(BRITAIN_2019.inertia);
                setReserve(BRITAIN_2019.reserve);
              }}
            >
              {t("britain")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("shortage")}
            guideKey="shortage"
            value={shortage}
            min={-4}
            max={10}
            step={0.1}
            onChange={setShortage}
            display={`${fixed(shortage, 1)}%`}
          />
          <SceneSlider
            label={t("reserve")}
            guideKey="reserve"
            value={reserve}
            min={0}
            max={8}
            step={0.1}
            onChange={setReserve}
            display={`${reserve.toFixed(1)}%`}
          />
          <SceneSlider
            label={t("inertia")}
            guideKey="inertia"
            value={inertia}
            min={1}
            max={10}
            step={0.1}
            onChange={setInertia}
            display={`${inertia.toFixed(1)} s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
