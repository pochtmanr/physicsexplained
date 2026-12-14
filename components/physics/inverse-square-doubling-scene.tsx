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
import { doublingFactor, relativeStrength } from "@/lib/physics/inverse-square";

const R_MAX = 8;
/** Bottom of the logarithmic axis, as a share of the strength at 1 m. */
const LOG_MIN = 0.001;
const LAWS = [
  { key: "line", power: 1, symbol: "1/r", css: "var(--color-cyan)" },
  { key: "point", power: 2, symbol: "1/r²", css: "var(--color-amber)" },
  { key: "magnet", power: 3, symbol: "1/r³", css: "var(--color-magenta)" },
] as const;
type LawKey = (typeof LAWS)[number]["key"];

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

const percent = (share: number) => `${(share * 100).toFixed(1)}%`;

/**
 * Strength against distance for a long lamp (1/r), a point source (1/r²) and
 * a small magnet (1/r³), with the drop from r to 2r marked. On the
 * logarithmic scale each law is a straight line.
 */
export function InverseSquareDoublingScene() {
  const t = useTranslations("scenes.inverseSquareDoubling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [r, setR] = useState(1);
  const [log, setLog] = useState(false);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- rows above the plot: title, key, the r and 2r marks.
  const titleRow = u(24);
  const keyRow = u(20);
  const markRow = u(22);
  const tickRow = u(24);
  const plot = {
    left: u(50),
    right: width - u(20),
    top: titleRow + keyRow + markRow,
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const toX = (d: number) =>
    plot.left + (log ? Math.log(d) / Math.log(R_MAX) : (d - 1) / (R_MAX - 1)) * plotW;
  const toR = (px: number) => {
    const f = (px - plot.left) / plotW;
    return log ? Math.pow(R_MAX, f) : 1 + f * (R_MAX - 1);
  };
  const toY = (share: number) =>
    plot.bottom - (log ? 1 - Math.log10(share) / Math.log10(LOG_MIN) : share) * plotH;
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top - u(9) && py <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    const at = toR(px);
    const near = LAWS.map((law) => ({
      key: law.key,
      gap: Math.abs(py - toY(relativeStrength(at, law.power))),
    })).sort((a, b) => a.gap - b.gap)[0]!;
    if (near.gap <= u(9)) return near.key;
    return [r, 2 * r].some((d) => Math.abs(px - toX(d)) <= u(7)) ? "distance" : null;
  });
  const focus: LawKey | null = LAWS.find((l) => l.key === activeKey)?.key ?? null;

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<LawKey, string> = {
      line: tokens.cyan,
      point: tokens.amber,
      magnet: tokens.magenta,
    };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    // Grid, axes and ticks
    const yTicks = log ? [1, 0.1, 0.01, 0.001] : [1, 0.75, 0.5, 0.25, 0];
    const xTicks = log ? [1, 2, 4, 8] : [1, 2, 3, 4, 5, 6, 7, 8];
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.beginPath();
    for (const y of yTicks) {
      ctx.moveTo(plot.left, toY(y));
      ctx.lineTo(plot.right, toY(y));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    for (const x of xTicks) {
      ctx.moveTo(toX(x), plot.bottom);
      ctx.lineTo(toX(x), plot.bottom + u(4));
    }
    ctx.stroke();
    for (const y of yTicks) {
      drawLabel(ctx, `${Number((y * 100).toPrecision(2))}%`, plot.left - u(6), toY(y), {
        ...small,
        align: "right",
      });
    }
    for (const x of xTicks) {
      drawLabel(ctx, x === R_MAX ? `${x} m` : String(x), toX(x), plot.bottom + tickRow * 0.6, {
        ...small,
        align: "center",
      });
    }

    // The two distances
    const marksOn = activeKey === "distance";
    ctx.strokeStyle = marksOn ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(marksOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    for (const d of [r, 2 * r]) {
      ctx.moveTo(toX(d), plot.top - u(5));
      ctx.lineTo(toX(d), plot.bottom);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Curves, with a point at each distance
    for (const law of LAWS) {
      const on = focus === law.key;
      const color = hexToRgba(colors[law.key], focus && !on ? 0.35 : 1);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const x = plot.left + (i / 160) * plotW;
        const y = toY(relativeStrength(toR(x), law.power));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (const d of [r, 2 * r]) {
        ctx.beginPath();
        ctx.arc(toX(d), toY(relativeStrength(d, law.power)), u(4), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // The drop from r to 2r, for the point source or the law pointed at
    const stepLaw = LAWS.find((l) => l.key === (focus ?? "point"))!;
    const yFrom = toY(relativeStrength(r, stepLaw.power));
    const yTo = toY(relativeStrength(2 * r, stepLaw.power));
    ctx.strokeStyle = colors[stepLaw.key];
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(toX(r), yFrom);
    ctx.lineTo(toX(2 * r), yFrom);
    ctx.lineTo(toX(2 * r), yTo);
    ctx.stroke();

    // Measurement at the pointer
    if (pointer && focus && inPlot(pointer.x, pointer.y)) {
      const law = LAWS.find((l) => l.key === focus)!;
      const at = toR(pointer.x);
      const y = toY(relativeStrength(at, law.power));
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[focus];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, percent(relativeStrength(at, law.power)), plot.left - u(2), y, {
        ...plate,
        color: colors[focus],
        align: "right",
      });
      drawLabel(ctx, `${at.toFixed(2)} m`, pointer.x, plot.bottom + tickRow * 0.6, {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }

    // Title, key and the names of the two distances
    drawLabel(ctx, t("axis"), u(8), titleRow / 2 + u(2), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    let x = u(8);
    const keyY = titleRow + keyRow / 2;
    for (const law of LAWS) {
      ctx.fillStyle = colors[law.key];
      ctx.fillRect(x, keyY - u(1.5), u(16), u(3));
      const box = drawLabel(ctx, law.symbol, x + u(22), keyY, {
        bounds,
        color: colors[law.key],
        font: tokens.fontHud,
      });
      x = box.x + box.width + u(20);
    }
    for (const [name, d] of [["r", r], ["2r", 2 * r]] as const) {
      drawLabel(ctx, name, toX(d), plot.top - u(13), {
        bounds,
        color: marksOn ? tokens.cyan : tokens.textBright,
        font: tokens.fontHud,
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
            items={LAWS.map((law) => ({
              label: t(law.key),
              value: `${percent(relativeStrength(r, law.power))} → ${percent(relativeStrength(2 * r, law.power))} (÷${doublingFactor(law.power)})`,
              color: law.css,
              guideKey: law.key,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={r}
            min={1}
            max={R_MAX / 2}
            step={0.1}
            onChange={setR}
            display={`r = ${r.toFixed(1)} m`}
          />
          <LinkedRow guideKey="scale">
            <Button active={!log} aria-pressed={!log} onClick={() => setLog(false)}>
              {t("linear")}
            </Button>
            <Button active={log} aria-pressed={log} onClick={() => setLog(true)}>
              {t("logarithmic")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
