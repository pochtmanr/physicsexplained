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
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ModeRow } from "@/components/physics/capacitor-mode-row";
import {
  batteryWork,
  handWork,
  plateState,
  type PlateMode,
  type PlateSetup,
  type PlateState,
} from "@/lib/physics/plate-separation";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height; the drawing, six graphs and the energy account need this much on a phone too. */
const HEIGHT = 460;
/** 100 cm² plates, charged to 100 V at a gap of 1 mm. */
const SETUP: PlateSetup = { area: 0.01, d0: 1e-3, V0: 100 };
/** Gap range, mm. */
const D_MIN = 0.5;
const D_MAX = 5;
const MM = 1e-3;

/** The graphs, by guide key, with the quantity each one plots. */
const GRAPHS = [
  { key: "capacitance", symbol: "C", unit: "F" },
  { key: "charge", symbol: "Q", unit: "C" },
  { key: "voltageOut", symbol: "V", unit: "V" },
  { key: "field", symbol: "E", unit: "V/m" },
  { key: "force", symbol: "F", unit: "N" },
  { key: "energy", symbol: "U", unit: "J" },
] as const satisfies readonly { key: string; symbol: keyof PlateState; unit: string }[];

const ACCOUNT = ["start", "hand", "battery", "energy"] as const;

/**
 * FIG.05d — the plates of a charged capacitor moved apart or together, with the
 * battery connected (V fixed) or removed (Q fixed). Six graphs give C, Q, V, E,
 * the pull F and the stored energy U against the gap, each as a multiple of its
 * starting value; the bars add the work of the hand and of the battery to the
 * starting energy and land on ½CV².
 */
export function PlateSeparationScene() {
  const t = useTranslations("scenes.plateSeparation");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: HEIGHT,
    minHeight: HEIGHT,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mode, setMode] = useState<PlateMode>("isolated");
  const [gapMm, setGapMm] = useState(2);

  const start = plateState(SETUP, SETUP.d0, mode);
  const now = plateState(SETUP, gapMm * MM, mode);
  const byHand = handWork(SETUP, gapMm * MM, mode);
  const byBattery = batteryWork(SETUP, gapMm * MM, mode);

  // ---- Layout: drawing, graphs, energy account ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const wide = width >= u(560);
  const leftW = width * 0.4;
  const pic = wide
    ? { x: u(8), y: u(6), w: leftW - u(8), h: height * 0.5 }
    : { x: u(8), y: u(4), w: width - u(16), h: height * 0.31 };
  const plots = wide
    ? { x: leftW + u(18), y: u(6), w: width - leftW - u(26), h: height - u(12) }
    : { x: u(8), y: height * 0.32, w: width - u(16), h: height * 0.41 };
  const acc = wide
    ? { x: u(8), y: height * 0.5 + u(16), w: leftW - u(8), h: height * 0.5 - u(20) }
    : { x: u(8), y: height * 0.74, w: width - u(16), h: height * 0.26 - u(4) };

  // Drawing: a fixed plate (+) and one that moves (−)
  const plateT = u(12);
  const pxPerMm = (pic.w - u(26) - 2 * plateT - u(52)) / D_MAX;
  const fixedX = pic.x + u(26);
  const innerX = fixedX + plateT;
  const movingX = innerX + gapMm * pxPerMm;
  const plateTop = pic.y + u(36);
  const plateBot = pic.y + pic.h - u(50);
  const plateH = plateBot - plateTop;
  const forceY = pic.y + u(25);
  const wireY = pic.y + pic.h - u(28);
  const midX = (innerX + movingX) / 2;

  // Graphs: three across, two down
  const cellW = (plots.w - u(20)) / 3;
  const cellH = (plots.h - u(22)) / 2;
  const plotAt = (i: number) => {
    const x = plots.x + (i % 3) * (cellW + u(10));
    const y = plots.y + Math.floor(i / 3) * (cellH + u(8));
    return { cellX: x, cellY: y, x: x + u(14), y: y + u(18), w: cellW - u(16), h: cellH - u(20) };
  };

  // Energy account: start, hand, battery, now
  const bars = { x: acc.x + u(34), y: acc.y + u(18), w: acc.w - u(38), h: acc.h - u(38) };
  const uTop = start.U * (mode === "isolated" ? 5.2 : 2.1);
  const barY = (e: number) => bars.y + bars.h - (e / uTop) * bars.h;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    for (let i = 0; i < GRAPHS.length; i++) {
      const p = plotAt(i);
      if (px >= p.cellX && px <= p.x + p.w && py >= p.cellY && py <= p.y + p.h) return GRAPHS[i].key;
    }
    if (px >= bars.x && px <= bars.x + bars.w && py >= bars.y && py <= bars.y + bars.h + u(18)) {
      return ACCOUNT[Math.min(3, Math.floor(((px - bars.x) / bars.w) * 4))];
    }
    if (Math.abs(py - forceY) <= u(14) && px > pic.x && px < pic.x + pic.w) {
      return px < movingX + plateT / 2 ? "force" : "hand";
    }
    if (py >= plateTop && py <= plateBot) {
      if (px >= innerX && px <= movingX) return "field";
      if (px >= fixedX - u(4) && px <= movingX + plateT + u(4)) return "plates";
    }
    if (Math.abs(py - wireY) <= u(14) && px >= fixedX && px <= movingX + plateT) return "mode";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;
    const line = (points: readonly (readonly [number, number])[]) => {
      ctx.beginPath();
      points.forEach(([x, y], k) => (k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
    };

    // ---- Wires, and the battery or the break ----
    const fixedMid = fixedX + plateT / 2;
    const movingMid = movingX + plateT / 2;
    const wire = on("mode") ? tokens.textBright : tokens.textDim;
    ctx.strokeStyle = wire;
    ctx.fillStyle = wire;
    ctx.lineWidth = u(1.2);
    const half = u(3);
    line([[fixedMid, plateBot], [fixedMid, wireY], [midX - half, wireY]]);
    line([[movingMid, plateBot], [movingMid, wireY], [midX + half, wireY]]);
    if (mode === "battery") {
      // Long thin line: the + terminal, on the + plate's side
      line([[midX - half, wireY - u(9)], [midX - half, wireY + u(9)]]);
      ctx.lineWidth = u(3);
      line([[midX + half, wireY - u(5)], [midX + half, wireY + u(5)]]);
    } else {
      for (const x of [midX - half, midX + half]) {
        ctx.beginPath();
        ctx.arc(x, wireY, u(2), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawLabel(ctx, mode === "battery" ? `${SETUP.V0} V` : t("cut"), midX, wireY + u(18), {
      bounds, color: wire, font: tokens.fontHudSmall, align: "center", scale,
    });

    // ---- Field lines: their number follows the charge, so their spacing shows E ----
    const base = Math.max(4, Math.round(plateH / u(12)));
    const lines = Math.max(1, Math.round((base * now.Q) / start.Q));
    for (let i = 0; i < lines; i++) {
      const y = plateTop + ((i + 0.5) / lines) * plateH;
      drawArrow(ctx, innerX + u(2), y, movingX - u(2), y, hexToRgba(tokens.cyan, on("field") ? 1 : 0.65),
        on("field") ? u(1.8) : u(1.2), u(5));
    }

    // ---- Plates ----
    ctx.font = tokens.fontLabel;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const [x, color, sign] of [[fixedX, tokens.red, "+"], [movingX, tokens.blue, "−"]] as const) {
      ctx.fillStyle = hexToRgba(color, on("plates") ? 0.5 : 0.28);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.2);
      ctx.fillRect(x, plateTop, plateT, plateH);
      ctx.strokeRect(x, plateTop, plateT, plateH);
      ctx.fillStyle = tokens.textBright;
      for (let i = 0; i < 3; i++) ctx.fillText(sign, x + plateT / 2, plateTop + ((i + 0.5) / 3) * plateH);
    }
    ctx.textBaseline = "alphabetic";

    // ---- Forces on the moving plate, both on one scale ----
    const reach = u(14) * (now.F / start.F);
    const head = Math.min(u(6), reach * 0.6);
    drawArrow(ctx, movingMid, forceY, movingMid - reach, forceY, tokens.magenta, on("force") ? u(2.6) : u(1.8), head);
    drawArrow(ctx, movingMid, forceY, movingMid + reach, forceY, tokens.orange, on("hand") ? u(2.6) : u(1.8), head);
    ctx.fillStyle = tokens.textDim;
    ctx.beginPath();
    ctx.arc(movingMid, forceY, u(2), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, "F", movingMid - u(6), forceY - u(14), {
      bounds, color: tokens.magenta, font: tokens.fontLabel, align: "right", scale,
    });
    drawLabel(ctx, t("bars.hand"), movingMid + u(6), forceY - u(14), {
      bounds, color: tokens.orange, font: tokens.fontLabel, align: "left", scale,
    });

    // The gap, measured while its slider is pointed at
    if (on("gap")) {
      const y = plateTop + plateH / 2;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      line([[innerX, y], [movingX, y]]);
      line([[innerX, y - u(5)], [innerX, y + u(5)]]);
      line([[movingX, y - u(5)], [movingX, y + u(5)]]);
      drawLabel(ctx, `d = ${gapMm.toFixed(1)} mm`, midX, y - u(14), {
        bounds, color: tokens.amber, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
      });
    }

    // ---- Six graphs against the gap ----
    const colors = [tokens.purple, tokens.red, tokens.mint, tokens.cyan, tokens.magenta, tokens.amber];
    const focus = GRAPHS.some((g) => on(g.key));
    GRAPHS.forEach((g, i) => {
      const p = plotAt(i);
      const f = (mm: number) => plateState(SETUP, mm * MM, mode)[g.symbol] / start[g.symbol];
      const peak = Math.max(f(D_MIN), f(D_MAX));
      const top = peak < 1.001 ? 2 : peak;
      const gx = (mm: number) => p.x + (mm / D_MAX) * p.w;
      const gy = (r: number) => p.y + p.h - (r / (top * 1.06)) * p.h;
      const lit = on(g.key);

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      line([[p.x, p.y], [p.x, p.y + p.h], [p.x + p.w, p.y + p.h]]);
      // The starting value and the starting gap
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.45);
      ctx.setLineDash([u(2), u(3)]);
      line([[p.x, gy(1)], [p.x + p.w, gy(1)]]);
      line([[gx(1), p.y], [gx(1), p.y + p.h]]);
      ctx.setLineDash([]);

      ctx.strokeStyle = focus && !lit ? hexToRgba(colors[i], 0.35) : colors[i];
      ctx.lineWidth = lit ? u(3) : u(2);
      line(Array.from({ length: 61 }, (_, k) => {
        const mm = D_MIN + (k / 60) * (D_MAX - D_MIN);
        return [gx(mm), gy(f(mm))] as const;
      }));
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.arc(gx(gapMm), gy(f(gapMm)), u(4), 0, Math.PI * 2);
      ctx.fill();

      drawLabel(ctx, `${g.symbol} / ${g.symbol}₀`, p.cellX, p.cellY + u(8), {
        bounds, color: lit ? tokens.textBright : tokens.textDim, font: tokens.fontLabel, scale,
      });
      for (const r of [1, top]) {
        drawLabel(ctx, String(Math.round(r)), p.x - u(5), gy(r), {
          bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", margin: 0, scale,
        });
      }
      if (i >= 3) {
        const y = p.y + p.h + u(9);
        drawLabel(ctx, "1", gx(1), y, { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale });
        drawLabel(ctx, `${D_MAX} mm`, p.x + p.w, y, { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale });
      }

      // Reading the graph under the pointer
      if (lit && pointer && pointer.x >= p.x && pointer.x <= p.x + p.w && pointer.y >= p.cellY && pointer.y <= p.y + p.h) {
        const mm = Math.min(D_MAX, Math.max(D_MIN, ((pointer.x - p.x) / p.w) * D_MAX));
        const [x, y] = [gx(mm), gy(f(mm))];
        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line([[p.x, y], [x, y], [x, p.y + p.h]]);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const labelY = y - p.y > u(26) ? y - u(14) : y + u(14);
        drawLabel(ctx, formatSi(plateState(SETUP, mm * MM, mode)[g.symbol], g.unit), p.x + p.w / 2, labelY, {
          bounds, color: colors[i], font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
        });
        drawLabel(ctx, `${mm.toFixed(1)} mm`, x, p.y + p.h - u(2), {
          bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center", baseline: "bottom", plate: tokens.bg1, scale,
        });
      }
    });

    // ---- The energy account ----
    drawLabel(ctx, t("account"), acc.x, acc.y + u(6), { bounds, color: tokens.textDim, font: tokens.fontLabel, scale });
    const { ticks, step } = niceTicks(0, uTop * 1e9, bars.h > u(110) ? 4 : 2);
    ctx.lineWidth = 1;
    for (const tick of ticks) {
      const y = barY(tick * 1e-9);
      ctx.strokeStyle = tick === 0 ? tokens.gridHeavy : tokens.grid;
      line([[bars.x, y], [bars.x + bars.w, y]]);
      drawLabel(ctx, formatTick(tick, step), bars.x - u(5), y, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", margin: 0, scale,
      });
    }
    const afterHand = start.U + byHand;
    const spans = [[0, start.U], [start.U, afterHand], [afterHand, afterHand + byBattery], [0, now.U]] as const;
    const barColors = [tokens.textDim, tokens.orange, tokens.blue, tokens.amber];
    const slot = bars.w / 4;
    const barW = Math.min(slot * 0.62, u(60));
    spans.forEach(([from, to], k) => {
      const x = bars.x + (k + 0.5) * slot;
      const [y0, y1] = [barY(from), barY(to)];
      const lit = on(ACCOUNT[k]);
      ctx.fillStyle = hexToRgba(barColors[k], lit ? 0.75 : 0.45);
      ctx.fillRect(x - barW / 2, Math.min(y0, y1), barW, Math.abs(y1 - y0));
      ctx.strokeStyle = barColors[k];
      ctx.lineWidth = u(1.5);
      line([[x - barW / 2, y1], [x + barW / 2, y1]]);
      // Work done (up) or taken back (down)
      if ((k === 1 || k === 2) && Math.abs(y1 - y0) > u(10)) {
        const pad = Math.sign(y1 - y0) * u(2);
        drawArrow(ctx, x, y0 + pad, x, y1 - pad, tokens.textBright, u(1.5), u(5));
      }
      // The level each bar hands to the next
      if (k < 3) {
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(3)]);
        line([[x + barW / 2, y1], [x + slot - barW / 2, y1]]);
        ctx.setLineDash([]);
      }
      drawLabel(ctx, t(`bars.${ACCOUNT[k]}`), x, bars.y + bars.h + u(11), {
        bounds, color: lit ? tokens.textBright : tokens.textDim, font: tokens.fontHudSmall, align: "center", scale,
      });
    });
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
              { label: "C", value: formatSi(now.C, "F"), color: "var(--color-purple)", guideKey: "capacitance" },
              { label: "Q", value: formatSi(now.Q, "C"), color: "var(--color-red)", guideKey: "charge" },
              { label: "V", value: formatSi(now.V, "V"), color: "var(--color-mint)", guideKey: "voltageOut" },
              { label: "E", value: formatSi(now.E, "V/m"), color: "var(--color-cyan)", guideKey: "field" },
              { label: "F", value: formatSi(now.F, "N"), color: "var(--color-magenta)", guideKey: "force" },
              { label: t("bars.start"), value: formatSi(start.U, "J"), guideKey: "start" },
              { label: t("bars.hand"), value: formatSi(byHand, "J"), color: "var(--color-orange)", guideKey: "hand" },
              { label: t("bars.battery"), value: formatSi(byBattery, "J"), color: "var(--color-blue)", guideKey: "battery" },
              { label: "U", value: formatSi(now.U, "J"), color: "var(--color-amber)", guideKey: "energy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow guideKey="mode" label={t("mode")} value={mode} onChange={setMode}
            options={[
              { value: "battery", label: t("modes.battery") },
              { value: "isolated", label: t("modes.isolated") },
            ]} />
          <SceneSlider label="d" ariaLabel={t("gap")} guideKey="gap" value={gapMm} min={D_MIN} max={D_MAX} step={0.1}
            onChange={setGapMm} display={`${gapMm.toFixed(1)} mm`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
