"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
import {
  WATER_WARMING,
  bathTemperatures,
  warmingAt,
  warmingLedger,
} from "@/lib/physics/thermodynamics/dictionary-reservoir";

const DURATION = 8;
const MAX_BATHS = 20;
const MADE_MAX = 120;
const X_TICKS = [20, 40, 60, 80, 100];
const Y_TICKS = [0, 40, 80, 120];
const ZERO_C = 273.15;
const celsius = (k: number) => k - ZERO_C;

/**
 * Irreversible process, dictionary figure: a kilogram of water is warmed from
 * 20 to 100 °C by N baths in turn. The graph is the entropy made so far. More
 * and closer baths make less, and only an endless row of them would make none.
 */
export function HeatingInStepsScene() {
  const t = useTranslations("scenes.heatingInSteps");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 390,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [baths, setBaths] = useState(1);

  const u = (n: number) => n * tokens.scale;
  const row = { left: u(14), right: width - u(14), top: u(28), bottom: height * 0.32 };
  const slot = (row.right - row.left) / baths;
  const plot = { left: u(42), right: width - u(16), top: row.bottom + u(36), bottom: height - u(40) };
  const lowC = celsius(WATER_WARMING.from);
  const highC = celsius(WATER_WARMING.to);
  const toX = (c: number) => plot.left + ((c - lowC) / (highC - lowC)) * (plot.right - plot.left);
  const toY = (s: number) => plot.bottom - (s / MADE_MAX) * (plot.bottom - plot.top);
  const temperatures = bathTemperatures(baths);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y >= row.top && y <= row.bottom) return "baths";
    if (x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom) return "made";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const now = warmingAt(baths, time / DURATION);

    // ── The row of baths, and the vessel in one of them ──
    temperatures.forEach((Tb, i) => {
      const x = row.left + i * slot;
      const gap = Math.min(u(3), slot * 0.12);
      const heat = (celsius(Tb) - lowC) / (highC - lowC);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.35 * (1 - heat));
      ctx.fillRect(x + gap, row.top, slot - 2 * gap, row.bottom - row.top);
      ctx.fillStyle = hexToRgba(tokens.red, 0.4 * heat);
      ctx.fillRect(x + gap, row.top, slot - 2 * gap, row.bottom - row.top);
      ctx.strokeStyle = i === now.bath ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(i === now.bath ? 2 : 1);
      ctx.strokeRect(x + gap, row.top, slot - 2 * gap, row.bottom - row.top);
    });
    const bx = row.left + (now.bath + 0.5) * slot;
    const w = Math.min(slot * 0.5, u(46));
    const h = (row.bottom - row.top) * 0.6;
    const top = row.top + (row.bottom - row.top) * 0.2;
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(bx - w / 2, top, w, h);
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.35);
    ctx.fillRect(bx - w / 2, top + h * 0.2, w, h * 0.8);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "water" ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(bx - w / 2, top);
    ctx.lineTo(bx - w / 2, top + h);
    ctx.lineTo(bx + w / 2, top + h);
    ctx.lineTo(bx + w / 2, top);
    ctx.stroke();
    drawLabel(ctx, `${t("bath")} ${celsius(temperatures[now.bath]).toFixed(0)} °C`, bx, row.top - u(12), {
      ...small,
      align: "center",
      direction: "inherit",
      color: tokens.textBright,
    });

    // ── Entropy made so far ──
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const s of Y_TICKS) {
      ctx.moveTo(plot.left, toY(s));
      ctx.lineTo(plot.right, toY(s));
    }
    for (const c of X_TICKS) {
      ctx.moveTo(toX(c), plot.top);
      ctx.lineTo(toX(c), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    const curve = (N: number, until: number) => {
      const steps = 200;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const c = lowC + ((until - lowC) * i) / steps;
        const T = Math.min(WATER_WARMING.to, c + ZERO_C);
        const y = toY(warmingLedger(N, T).made);
        if (i === 0) ctx.moveTo(toX(c), y);
        else ctx.lineTo(toX(c), y);
      }
      ctx.stroke();
    };
    if (baths > 1) {
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(5), u(4)]);
      curve(1, highC);
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "made" ? 4 : 2.5);
    ctx.lineJoin = "round";
    const c = celsius(now.T);
    const made = warmingLedger(baths, now.T).made;
    if (time > 0) curve(baths, c);
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(toX(c), toY(made), u(4.5), 0, Math.PI * 2);
    ctx.fill();

    for (const s of Y_TICKS) drawLabel(ctx, String(s), plot.left - u(6), toY(s), { ...small, align: "right" });
    for (const k of X_TICKS) drawLabel(ctx, String(k), toX(k), plot.bottom + u(11), { ...small, align: "center" });
    drawLabel(ctx, t("madeAxis"), plot.left, plot.top - u(13), { ...small, direction: "inherit" });
    drawLabel(ctx, t("waterAxis"), plot.right, plot.bottom + u(28), { ...small, align: "right", direction: "inherit" });
    if (baths > 1) {
      drawLabel(ctx, t("oneBath"), toX(52), toY(80) - u(10), {
        ...small,
        color: tokens.amber,
        align: "right",
        direction: "inherit",
      });
    }

    // Measurement guidelines.
    if (pointer && pointer.x >= plot.left && pointer.x <= plot.right && pointer.y >= plot.top && pointer.y <= plot.bottom) {
      const pc = lowC + ((pointer.x - plot.left) / (plot.right - plot.left)) * (highC - lowC);
      if (pc <= c) {
        const s = warmingLedger(baths, pc + ZERO_C).made;
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, toY(s));
        ctx.lineTo(toX(pc), toY(s));
        ctx.lineTo(toX(pc), plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, `${s.toFixed(1)} J/K`, plot.left + u(4), toY(s) - u(10), plate);
        drawLabel(ctx, `${pc.toFixed(0)} °C`, toX(pc), plot.bottom - u(10), { ...plate, align: "center" });
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const { T } = warmingAt(baths, playback.time / DURATION);
  const ledger = warmingLedger(baths, T);
  const entropy = (s: number) => `${s.toFixed(1)} J/K`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("water"), value: `${celsius(T).toFixed(0)} °C`, color: "var(--color-cyan)", guideKey: "water" },
              { label: t("gained"), value: entropy(ledger.water), guideKey: "gained" },
              { label: t("given"), value: entropy(ledger.baths), guideKey: "given" },
              { label: t("made"), value: entropy(ledger.made), color: "var(--color-mint)", guideKey: "made" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("baths")}
            guideKey="baths"
            value={baths}
            min={1}
            max={MAX_BATHS}
            step={1}
            onChange={setBaths}
            display={String(baths)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
