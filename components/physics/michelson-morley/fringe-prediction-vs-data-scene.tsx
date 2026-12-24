"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedGroup } from "@/components/physics/michelson-morley/linked-group";
import {
  EARTH_ORBITAL_SPEED,
  change1887,
  fittedChange1887,
  points1887,
  predictionAtMark,
  type SeriesId,
} from "@/lib/physics/relativity/michelson-morley";

const EARTH_KMS = EARTH_ORBITAL_SPEED / 1000;
const SERIES: readonly SeriesId[] = ["noon", "evening"];
/** Half-height of the graph in fringes, whole and magnified. */
const FULL = 0.25;
const MAGNIFIED = 0.05;

/**
 * FIG.03c — the readings of July 1887 against the wave a wind of aether should draw. The points are
 * the paper's own table (p. 340), folded and freed of drift as its authors did.
 */
export function FringePredictionVsDataScene() {
  const t = useTranslations("scenes.fringePredictionVsData");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 280,
    fullView: "fill",
  });
  /** Speed of the wind along the floor, km/s. */
  const [wind, setWind] = useState(EARTH_KMS);
  const [magnified, setMagnified] = useState(false);

  const data = useMemo(
    () => ({ noon: points1887("noon"), evening: points1887("evening") }),
    [],
  );
  const fitted = useMemo(
    () => ({ noon: fittedChange1887("noon"), evening: fittedChange1887("evening") }),
    [],
  );

  const u = (n: number) => n * tokens.scale;
  const range = magnified ? MAGNIFIED : FULL;
  const plot = { x: u(48), y: u(44), w: width - u(48) - u(16), h: height - u(44) - u(42) };
  const toX = (angle: number) => plot.x + (angle / 180) * plot.w;
  const toY = (shift: number) => plot.y + plot.h / 2 - (shift / range) * (plot.h / 2);
  // The two series stand side by side, so that their error bars do not cover each other.
  const place = (series: SeriesId, i: number) => {
    const p = data[series][i];
    return { x: toX(p.angle) + (series === "noon" ? -u(4) : u(4)), y: toY(p.shift) };
  };
  const nearest = (x: number, y: number) => {
    let best: { series: SeriesId; i: number; d: number } | null = null;
    for (const series of SERIES) {
      for (let i = 0; i < data[series].length; i++) {
        const at = place(series, i);
        const d = Math.hypot(at.x - x, at.y - y);
        if (d <= u(10) && (!best || d < best.d)) best = { series, i, d };
      }
    }
    return best;
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    const point = nearest(x, y);
    if (point) return point.series;
    if (x < plot.x || x > plot.x + plot.w || y < plot.y || y > plot.y + plot.h) return null;
    const angle = ((x - plot.x) / plot.w) * 180;
    return Math.abs(toY(predictionAtMark(angle, wind * 1000)) - y) <= u(9) ? "expected" : null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<SeriesId, string> = { noon: tokens.cyan, evening: tokens.magenta };
    const windOn = activeKey === "expected" || activeKey === "wind";
    const seriesOn = activeKey === "noon" || activeKey === "evening" ? activeKey : null;

    const marker = (series: SeriesId, x: number, y: number) => {
      ctx.lineWidth = u(1.75);
      ctx.strokeStyle = colors[series];
      ctx.fillStyle = series === "noon" ? colors.noon : tokens.bg;
      ctx.beginPath();
      if (series === "noon") ctx.arc(x, y, u(3.5), 0, Math.PI * 2);
      else ctx.rect(x - u(3.5), y - u(3.5), u(7), u(7));
      ctx.fill();
      ctx.stroke();
    };

    // Key, above the plot: two kinds of point and one dashed curve.
    let keyX = u(12);
    const keyY = u(13);
    for (const series of SERIES) {
      marker(series, keyX, keyY);
      const box = drawLabel(ctx, t(series), keyX + u(9), keyY, {
        bounds,
        color: seriesOn === series ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontHudSmall,
      });
      keyX = box.x + box.width + u(18);
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(2);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(keyX - u(4), keyY);
    ctx.lineTo(keyX + u(18), keyY);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, t("expected"), keyX + u(24), keyY, {
      bounds,
      color: windOn ? tokens.textBright : tokens.textDim,
      direction: "inherit",
      font: tokens.fontHudSmall,
    });

    // Grid and numbers.
    const { ticks, step } = niceTicks(-range, range, 5);
    ctx.lineWidth = 1;
    for (const tick of ticks) {
      const y = toY(tick);
      ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
      ctx.beginPath();
      ctx.moveTo(plot.x, y);
      ctx.lineTo(plot.x + plot.w, y);
      ctx.stroke();
      drawLabel(ctx, `${tick > 0 ? "+" : tick < 0 ? "−" : ""}${formatTick(Math.abs(tick), step)}`, plot.x - u(6), y, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    for (let angle = 0; angle <= 180; angle += 45) {
      const x = toX(angle);
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(x, plot.y);
      ctx.lineTo(x, plot.y + plot.h);
      ctx.stroke();
      drawLabel(ctx, `${angle}°`, x, plot.y + plot.h + u(11), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("yAxis"), u(6), u(32), {
      bounds,
      color: tokens.textDim,
      direction: "inherit",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, t("xAxis"), plot.x + plot.w / 2, height - u(11), {
      bounds,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
      font: tokens.fontHudSmall,
    });

    // The expected wave; magnified, it runs out of the frame.
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.x, plot.y, plot.w, plot.h);
    ctx.clip();
    ctx.globalAlpha = seriesOn ? 0.45 : 1;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(windOn ? 3 : 2);
    ctx.setLineDash([u(8), u(5)]);
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const y = toY(predictionAtMark(i, wind * 1000));
      if (i === 0) ctx.moveTo(toX(i), y);
      else ctx.lineTo(toX(i), y);
    }
    ctx.stroke();
    ctx.restore();

    // The readings, with the scatter of the three days as error bars.
    for (const series of SERIES) {
      const points = data[series];
      ctx.globalAlpha = seriesOn && seriesOn !== series ? 0.35 : 1;
      ctx.strokeStyle = hexToRgba(colors[series], 0.55);
      ctx.lineWidth = u(seriesOn === series ? 2 : 1);
      ctx.beginPath();
      points.forEach((_, i) => {
        const { x, y } = place(series, i);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      points.forEach((p, i) => {
        const { x, y } = place(series, i);
        ctx.strokeStyle = colors[series];
        ctx.lineWidth = u(1.25);
        ctx.beginPath();
        ctx.moveTo(x, toY(p.shift - p.error));
        ctx.lineTo(x, toY(p.shift + p.error));
        ctx.stroke();
        marker(series, x, y);
      });
      ctx.globalAlpha = 1;
    }

    // Reading off one point.
    const point = pointer ? nearest(pointer.x, pointer.y) : null;
    if (point) {
      const { x, y } = place(point.series, point.i);
      const p = data[point.series][point.i];
      drawFocusRing(ctx, x, y, u(8), colors[point.series], tokens.scale);
      drawLabel(ctx, `${p.shift < 0 ? "−" : ""}${Math.abs(p.shift).toFixed(3)} ± ${p.error.toFixed(3)}`, x, y - u(22), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokens, width, height, wind, magnified, activeKey, pointer, data, t]);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("expectedChange"), value: change1887(wind * 1000).toFixed(3), color: "var(--color-amber)", guideKey: "expected" },
              { label: t("noonChange"), value: fitted.noon.toFixed(3), color: "var(--color-cyan)", guideKey: "noon" },
              { label: t("eveningChange"), value: fitted.evening.toFixed(3), color: "var(--color-magenta)", guideKey: "evening" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("wind")}
            guideKey="wind"
            value={wind}
            min={0}
            max={30}
            step={0.02}
            onChange={setWind}
            display={`${wind.toFixed(1)} km/s`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={wind === EARTH_KMS} onClick={() => setWind(EARTH_KMS)}>
              {t("earthSpeed")}
            </Button>
            <LinkedGroup guideKey="magnify">
              <Button active={magnified} aria-pressed={magnified} onClick={() => setMagnified(!magnified)}>
                {t("magnify")}
              </Button>
            </LinkedGroup>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
