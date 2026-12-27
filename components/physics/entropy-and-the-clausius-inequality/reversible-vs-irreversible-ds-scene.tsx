"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
import { STANDARD_ENGINE, engineAtShare } from "@/lib/physics/thermodynamics/entropy-figures";
import { ROWS_HEIGHT, drawEntropyRows, joules, rowAt, signed } from "./entropy-kit";

const HOT = { min: 350, max: 900 };
const COLD = { min: 200, max: 340 };
/** The largest entry, 1000 J into 200 K, is 5 J/K. */
const SCALE_MAX = 5.2;

/**
 * FIG.12d — 1000 J leaves a hot reservoir, once by plain conduction and once
 * through an engine. Work the engine does not deliver equals the entropy made,
 * times the temperature of the cold side.
 */
export function ReversibleVsIrreversibleDsScene() {
  const t = useTranslations("scenes.lostWork");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 410,
    minHeight: 330,
    fullView: "fill",
  });
  const [tHot, setHot] = useState<number>(STANDARD_ENGINE.tHot);
  const [tCold, setCold] = useState<number>(STANDARD_ENGINE.tCold);
  const [share, setShare] = useState(100);
  const heat = STANDARD_ENGINE.heat;
  const direct = engineAtShare(heat, tHot, tCold, 0);
  const engine = engineAtShare(heat, tHot, tCold, share / 100);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const columns = [
    { left: u(8), right: width / 2 - u(8) },
    { left: width / 2 + u(8), right: width - u(8) },
  ];
  const rowsTop = height - u(ROWS_HEIGHT + 4);
  const hot = { top: u(24), bottom: u(46) };
  const cold = { top: rowsTop - u(32), bottom: rowsTop - u(10) };
  /** Width of a stream that carries all the heat. */
  const full = Math.min(u(44), width * 0.14);
  const cy = (hot.bottom + cold.top) / 2;
  const rows = [
    { key: "tHot", label: t("hot"), color: tokens.red },
    { key: "tCold", label: t("cold"), color: tokens.blue },
    { key: "total", label: t("total"), color: tokens.amber },
  ];

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y > rowsTop) return rowAt(y, rowsTop, tokens.scale, rows);
    const right = columns[1];
    const mid = (right.left + right.right) / 2;
    if (y > hot.bottom && y < cold.top) {
      if (x > mid + full / 2) return "work";
      if (x > mid - full / 2) return y > cy ? "rejected" : "work";
      if (x < width / 2) return "lost";
    }
    if (y >= hot.top && y <= hot.bottom) return "tHot";
    if (y >= cold.top && y <= cold.bottom) return "tCold";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textBright } as const;
    const titles = [t("direct"), t("engine")];
    columns.forEach((c, i) => {
      const x = (c.left + c.right) / 2;
      drawLabel(ctx, titles[i], x, u(12), {
        bounds, font: tokens.fontLabel, color: tokens.textBright, align: "center", direction: "inherit",
      });
      for (const [bar, color, T, key] of [
        [hot, tokens.red, tHot, "tHot"],
        [cold, tokens.blue, tCold, "tCold"],
      ] as const) {
        const on = activeKey === key;
        ctx.fillStyle = hexToRgba(color, on ? 0.45 : 0.25);
        ctx.fillRect(c.left, bar.top, c.right - c.left, bar.bottom - bar.top);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on ? 2 : 1);
        ctx.strokeRect(c.left, bar.top, c.right - c.left, bar.bottom - bar.top);
        drawLabel(ctx, `${T} K`, x, (bar.top + bar.bottom) / 2, { ...small, align: "center" });
      }
    });

    const stream = (x: number, y0: number, y1: number, w: number, on: boolean) => {
      if (w < 0.3) return;
      ctx.fillStyle = hexToRgba(tokens.textLabel, on ? 0.65 : 0.38);
      ctx.fillRect(x, y0, w, y1 - y0);
      // A notch that points along the flow.
      ctx.fillStyle = tokens.bg;
      const n = Math.min(w / 2, u(9));
      const at = (y0 + y1) / 2;
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - n, at - n / 2);
      ctx.lineTo(x + w / 2, at + n / 2);
      ctx.lineTo(x + w / 2 + n, at - n / 2);
      ctx.lineTo(x + w / 2 + n, at - n / 2 + u(2.5));
      ctx.lineTo(x + w / 2, at + n / 2 + u(2.5));
      ctx.lineTo(x + w / 2 - n, at - n / 2 + u(2.5));
      ctx.closePath();
      ctx.fill();
    };

    // ---- Conduction: everything arrives below ----
    const a = (columns[0].left + columns[0].right) / 2;
    stream(a - full / 2, hot.bottom, cold.top, full, activeKey === "lost");
    drawLabel(ctx, joules(heat), a - full / 2 - u(5), cy, { ...small, align: "right" });

    // ---- The engine: part of the heat turns off as work ----
    const b = (columns[1].left + columns[1].right) / 2;
    const r = Math.max(u(15), full * 0.62);
    const down = (engine.rejected / heat) * full;
    const side = (engine.work / heat) * full;
    stream(b - full / 2, hot.bottom, cy, full, false);
    stream(b - full / 2, cy, cold.top, down, activeKey === "rejected");
    if (side > 0.3) {
      ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "work" ? 1 : 0.75);
      const tip = columns[1].right;
      const head = u(9);
      ctx.fillRect(b, cy - side / 2, tip - head - b, side);
      ctx.beginPath();
      ctx.moveTo(tip - head, cy - side / 2 - u(4));
      ctx.lineTo(tip, cy);
      ctx.lineTo(tip - head, cy + side / 2 + u(4));
      ctx.closePath();
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(b, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = tokens.bg;
    ctx.fill();
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    ctx.stroke();
    const above = (hot.bottom + cy - r) / 2;
    const below = (cy + r + cold.top) / 2;
    drawLabel(ctx, joules(heat), b - full / 2 - u(4), above, { ...small, align: "right" });
    drawLabel(ctx, joules(engine.rejected), b - full / 2 - u(4), below, { ...small, align: "right" });
    drawLabel(ctx, joules(engine.work), columns[1].right, above, { ...small, color: tokens.mint, align: "right" });

    drawEntropyRows(
      ctx,
      tokens,
      {
        top: rowsTop,
        title: t("title"),
        rows,
        max: SCALE_MAX,
        columns: [
          { ...columns[0], values: [direct.dsHot, direct.dsCold, direct.dsTotal] },
          { ...columns[1], values: [engine.dsHot, engine.dsCold, engine.dsTotal] },
        ],
      },
      ["lost", "engineLost", "engineTotal"].includes(activeKey ?? "") ? "total" : activeKey,
      bounds,
    );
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
              { label: t("directTotal"), value: `${signed(direct.dsTotal)} J/K`, color: "var(--color-amber)", guideKey: "total" },
              { label: t("directLost"), value: joules(direct.lost), guideKey: "lost" },
              { label: t("work"), value: joules(engine.work), color: "var(--color-mint)", guideKey: "work" },
              { label: t("rejected"), value: joules(engine.rejected), guideKey: "rejected" },
              { label: t("engineTotal"), value: `${signed(engine.dsTotal)} J/K`, color: "var(--color-amber)", guideKey: "engineTotal" },
              { label: t("engineLost"), value: joules(engine.lost), guideKey: "engineLost" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("tHot")}
            guideKey="tHot"
            value={tHot}
            min={HOT.min}
            max={HOT.max}
            step={10}
            onChange={setHot}
            display={`${tHot} K`}
          />
          <SceneSlider
            label={t("tCold")}
            guideKey="tCold"
            value={tCold}
            min={COLD.min}
            max={COLD.max}
            step={10}
            onChange={setCold}
            display={`${tCold} K`}
          />
          <SceneSlider
            label={t("share")}
            guideKey="share"
            value={share}
            min={0}
            max={100}
            step={5}
            onChange={setShare}
            display={`${share} %`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
