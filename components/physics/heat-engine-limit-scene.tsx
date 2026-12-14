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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ZERO_CELSIUS, engineLedger } from "@/lib/physics/thermodynamics/entropy-ledger";

/** Heat taken from the hot side, J. */
const HEAT = 1000;
/** Ends of the entropy axis, J/K: the extremes the sliders can reach fit. */
const ENTROPY_LOW = -3;
const ENTROPY_TOP = 3.5;
/** Canvas width (at scale 1) below which the engine sits above the graph. */
const STACK_BELOW = 520;

/** Real stations, with the efficiencies in the article's table. */
const STATIONS = [
  { key: "coal", hot: 565, cold: 25, share: 36 },
  { key: "nuclear", hot: 300, cold: 25, share: 30 },
  { key: "geothermal", hot: 250, cold: 80, share: 16 },
] as const;

const signed = (value: number) => {
  const text = Math.abs(value).toFixed(2);
  if (Number(text) === 0) return text;
  return `${value < 0 ? "−" : "+"}${text}`;
};

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * An engine between a hot and a cold side, asked for a share of work the
 * reader sets. The graph shows the total entropy change against that share:
 * it reaches zero at the Carnot limit, and anything beyond is refused.
 */
export function HeatEngineLimitScene() {
  const t = useTranslations("scenes.heatEngineLimit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.58,
    maxHeight: tall ? 540 : 390,
    minHeight: tall ? 490 : 350,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [hot, setHot] = useState(565);
  const [cold, setCold] = useState(25);
  const [share, setShare] = useState(36);
  const tHot = hot + ZERO_CELSIUS;
  const tCold = cold + ZERO_CELSIUS;
  const at = (percent: number) => engineLedger(HEAT, tHot, tCold, percent / 100);
  const now = at(share);
  const limit = now.limit * 100;

  // ---- Layout: the engine, then the graph ----
  const panelW = stacked ? width : width * 0.42;
  const panelH = stacked ? height * 0.48 : height;
  const bar = u(26);
  const hotTop = u(10);
  const coldTop = panelH - u(10) - bar;
  const engineR = u(24);
  const engine = { x: panelW * 0.36, y: panelH / 2 };
  /** Width of the arrow that carries all the heat. */
  const arrowMax = u(26);

  const titleRow = u(26);
  const left = (stacked ? 0 : panelW) + u(40);
  const right = width - u(18);
  const plot = { top: (stacked ? panelH : 0) + titleRow, bottom: height - u(42) };
  const toX = (percent: number) => left + (percent / 100) * (right - left);
  const toShare = (x: number) => ((x - left) / (right - left)) * 100;
  const toY = (s: number) =>
    plot.bottom - ((s - ENTROPY_LOW) / (ENTROPY_TOP - ENTROPY_LOW)) * (plot.bottom - plot.top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= left && x <= right && y >= plot.top - u(4) && y <= plot.bottom) {
      if (Math.hypot(x - toX(share), y - toY(now.dsTotal)) <= u(10)) return "share";
      if (Math.abs(x - toX(limit)) <= u(6)) return "limit";
      return "total";
    }
    if (x > panelW || y > panelH) return null;
    if (y <= hotTop + bar) return "hot";
    if (y >= coldTop) return "cold";
    if (Math.abs(y - engine.y) <= engineR && x >= engine.x - engineR) return "work";
    return y < engine.y ? "hot" : "rejected";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const on = (key: string) => activeKey === key;

    // ---- Hot and cold sides ----
    for (const [key, top, color, celsius] of [
      ["hot", hotTop, tokens.red, hot],
      ["cold", coldTop, tokens.blue, cold],
    ] as const) {
      const strong = on(key) || on(key === "hot" ? "dsHot" : "dsCold");
      ctx.fillStyle = hexToRgba(color, strong ? 0.4 : 0.25);
      ctx.fillRect(u(8), top, panelW - u(16), bar);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 2 : 1);
      ctx.strokeRect(u(8), top, panelW - u(16), bar);
      drawLabel(ctx, t(`${key}Side`), u(16), top + bar / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
      drawLabel(ctx, `${celsius} °C`, panelW - u(16), top + bar / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHud,
        align: "right",
      });
    }

    // ---- Arrows, as wide as the energy they carry ----
    const flow = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      joules: number,
      color: string,
      strong: boolean,
    ) => {
      if (joules < 1) return;
      const w = Math.max(u(1.5), arrowMax * (joules / HEAT));
      const length = Math.hypot(x1 - x0, y1 - y0);
      const head = Math.min(length * 0.45, Math.max(u(8), w * 0.9));
      const ux = (x1 - x0) / length;
      const uy = (y1 - y0) / length;
      const bx = x1 - ux * head;
      const by = y1 - uy * head;
      const spread = Math.max(u(5), w / 2 + u(4));
      ctx.fillStyle = hexToRgba(color, strong ? 1 : 0.8);
      ctx.beginPath();
      ctx.moveTo(x0 - uy * (w / 2), y0 + ux * (w / 2));
      ctx.lineTo(bx - uy * (w / 2), by + ux * (w / 2));
      ctx.lineTo(bx - uy * spread, by + ux * spread);
      ctx.lineTo(x1, y1);
      ctx.lineTo(bx + uy * spread, by - ux * spread);
      ctx.lineTo(bx + uy * (w / 2), by - ux * (w / 2));
      ctx.lineTo(x0 + uy * (w / 2), y0 - ux * (w / 2));
      ctx.closePath();
      ctx.fill();
    };
    const gap = u(3);
    flow(engine.x, hotTop + bar + gap, engine.x, engine.y - engineR - gap, HEAT, tokens.red, on("hot"));
    flow(
      engine.x,
      engine.y + engineR + gap,
      engine.x,
      coldTop - gap,
      now.rejected,
      tokens.blue,
      on("rejected"),
    );
    flow(
      engine.x + engineR + gap,
      engine.y,
      panelW - u(10),
      engine.y,
      now.work,
      tokens.mint,
      on("work"),
    );

    // Names and amounts: beside the upright arrows, above and below the other
    const beside = engine.x + arrowMax / 2 + u(10);
    const upper = (hotTop + bar + engine.y - engineR) / 2;
    const lower = (engine.y + engineR + coldTop) / 2;
    for (const [key, joules, x, y0, y1, color] of [
      ["heatIn", HEAT, beside, upper - u(7), upper + u(7), tokens.red],
      ["rejected", now.rejected, beside, lower - u(3), lower + u(11), tokens.blue],
    ] as const) {
      drawLabel(ctx, t(key), x, y0, { ...small, direction: "inherit" });
      drawLabel(ctx, `${joules.toFixed(0)} J`, x, y1, { bounds, color, font: tokens.fontHud });
    }
    const workX = engine.x + engineR + u(8);
    drawLabel(ctx, t("work"), workX, engine.y - arrowMax / 2 - u(8), {
      ...small,
      direction: "inherit",
    });
    drawLabel(ctx, `${now.work.toFixed(0)} J`, workX, engine.y + arrowMax / 2 + u(10), {
      bounds,
      color: tokens.mint,
      font: tokens.fontHud,
    });

    // ---- The engine: a flywheel, crossed out when it asks too much ----
    const body = now.allowed ? tokens.textDim : tokens.red;
    ctx.fillStyle = tokens.bg1;
    ctx.beginPath();
    ctx.arc(engine.x, engine.y, engineR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(body, 0.15);
    ctx.fill();
    ctx.strokeStyle = body;
    ctx.lineWidth = u(2.5);
    ctx.stroke();
    if (now.allowed) {
      ctx.lineWidth = u(1.5);
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        const dx = engineR * Math.cos(a);
        const dy = engineR * Math.sin(a);
        line(engine.x - dx, engine.y - dy, engine.x + dx, engine.y + dy);
      }
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(engine.x, engine.y, u(5), 0, Math.PI * 2);
      ctx.fill();
    } else {
      const d = engineR * 0.5;
      ctx.lineWidth = u(4);
      line(engine.x - d, engine.y - d, engine.x + d, engine.y + d);
      line(engine.x - d, engine.y + d, engine.x + d, engine.y - d);
    }

    // ---- Graph: total entropy change against the share turned into work ----
    ctx.fillStyle = hexToRgba(tokens.red, on("limit") ? 0.2 : 0.12);
    ctx.fillRect(toX(limit), plot.top, right - toX(limit), plot.bottom - plot.top);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const s of [-2, -1, 1, 2, 3]) line(left, toY(s), right, toY(s));
    ctx.strokeStyle = tokens.axes;
    line(left, plot.top, left, plot.bottom);
    line(left, plot.bottom, right, plot.bottom);
    ctx.lineWidth = u(1.5);
    line(left, toY(0), right, toY(0));
    ctx.lineWidth = 1;
    for (const s of [-2, 0, 2]) {
      drawLabel(ctx, String(s).replace("-", "−"), left - u(6), toY(s), { ...small, align: "right" });
    }
    for (const p of [0, 25, 50, 75, 100]) {
      line(toX(p), plot.bottom, toX(p), plot.bottom + u(4));
      drawLabel(ctx, String(p), toX(p), plot.bottom + u(13), { ...small, align: "center" });
    }

    ctx.strokeStyle = on("limit") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
    ctx.lineWidth = u(on("limit") ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    line(toX(limit), plot.top, toX(limit), plot.bottom);
    ctx.setLineDash([]);

    ctx.lineWidth = u(on("total") ? 3.5 : 2.5);
    ctx.strokeStyle = tokens.mint;
    line(toX(0), toY(at(0).dsTotal), toX(limit), toY(0));
    ctx.strokeStyle = tokens.red;
    line(toX(limit), toY(0), toX(100), toY(at(100).dsTotal));

    const color = now.allowed ? tokens.mint : tokens.red;
    const spot = { x: toX(share), y: toY(now.dsTotal) };
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.55);
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    line(spot.x, spot.y, spot.x, toY(0));
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("share")) drawFocusRing(ctx, spot.x, spot.y, u(11), color, tokens.scale);

    drawLabel(ctx, t("entropyAxis"), left - u(32), plot.top - titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("shareAxis"), (left + right) / 2, plot.bottom + u(30), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // Measurement at the pointer
    if (
      pointer &&
      pointer.x >= left &&
      pointer.x <= right &&
      pointer.y >= plot.top &&
      pointer.y <= plot.bottom
    ) {
      const percent = toShare(pointer.x);
      const value = at(percent).dsTotal;
      const y = toY(value);
      const ink = percent <= limit ? tokens.mint : tokens.red;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = ink;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = {
        bounds,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      } as const;
      drawLabel(ctx, value.toFixed(1).replace("-", "−"), left - u(2), y, {
        ...plate,
        color: ink,
        align: "right",
      });
      drawLabel(ctx, percent.toFixed(0), pointer.x, plot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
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
            items={[
              {
                label: t("limit"),
                value: `${limit.toFixed(1)}%`,
                color: "var(--color-amber)",
                guideKey: "limit",
              },
              {
                label: t("work"),
                value: `${now.work.toFixed(0)} J`,
                color: "var(--color-mint)",
                guideKey: "work",
              },
              {
                label: t("rejected"),
                value: `${now.rejected.toFixed(0)} J`,
                color: "var(--color-blue)",
                guideKey: "rejected",
              },
              { label: t("dsHot"), value: `${signed(now.dsHot)} J/K`, guideKey: "dsHot" },
              { label: t("dsCold"), value: `${signed(now.dsCold)} J/K`, guideKey: "dsCold" },
              {
                label: t("total"),
                value: `${signed(now.dsTotal)} J/K`,
                color: now.allowed ? "var(--color-mint)" : "var(--color-red)",
                guideKey: "total",
              },
            ]}
          />
          <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
            {now.allowed ? t("possible") : t("impossible")}
          </p>
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="stations">
            {STATIONS.map((s) => (
              <Button
                key={s.key}
                active={hot === s.hot && cold === s.cold && share === s.share}
                aria-pressed={hot === s.hot && cold === s.cold && share === s.share}
                onClick={() => {
                  setHot(s.hot);
                  setCold(s.cold);
                  setShare(s.share);
                }}
              >
                {t(s.key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("share")}
            guideKey="share"
            value={share}
            min={0}
            max={100}
            step={1}
            onChange={setShare}
            display={`${share}%`}
          />
          <SceneSlider
            label={t("hotSide")}
            guideKey="hot"
            value={hot}
            min={100}
            max={1500}
            step={5}
            onChange={setHot}
            display={`${hot} °C`}
          />
          <SceneSlider
            label={t("coldSide")}
            guideKey="cold"
            value={cold}
            min={0}
            max={80}
            step={1}
            onChange={setCold}
            display={`${cold} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
