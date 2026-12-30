"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { hollowDot, signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "@/components/physics/dictionary-thermodynamics/m33-kit";
import { drawAxes, ticks, traceIn } from "@/components/physics/dictionary-thermodynamics/m44-kit";
import { DOOR, DOOR_FRAME } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { demonLedger, ledgerAt, type LedgerEntry } from "@/lib/physics/thermodynamics/demon-ledger";

/** Both halves start at 300 K. */
const START = 300;
const RATE = 1.5;
/** Cells of the notebook in one row. */
const COLUMNS = 64;
const MOST_CELLS = 640;

/**
 * FIG.22b: Maxwell's demon with its memory in the account. Fast molecules pass
 * from A to B and slow ones from B to A, so the entropy of the gas falls. Every
 * decision fills one cell of the memory; a full memory is wiped, and the
 * surroundings take at least ln 2 per cell.
 */
export function DemonLedgerScene() {
  const t = useTranslations("scenes.demonLedger");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 490, minHeight: 490, initialWidth: 640, fullView: "fill",
  });
  const [capacity, setCapacity] = useState(256);
  const [limit, setLimit] = useState(1);
  const ledger = useMemo(() => demonLedger(limit, capacity), [limit, capacity]);
  const entries = useMemo(() => ledger.run.frames.map((_, i) => ledgerAt(ledger, i)), [ledger]);
  const last = entries.length - 1;

  // ---- Layout: box and memory beside the graph, or above it on a phone ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(560);
  /** The box is half as high as wide; ten rows of cells need 10/64 of its width. */
  const tall = 0.5 + MOST_CELLS / COLUMNS / COLUMNS;
  const boxW = beside
    ? Math.min(width * 0.47, (height - u(60)) / tall)
    : Math.min(width - u(8), (height - u(260)) / tall);
  const boxH = boxW / 2;
  const cell = boxW / COLUMNS;
  const box = {
    x: beside ? u(4) : (width - boxW) / 2,
    y: beside ? (height - boxW * tall - u(28)) / 2 : u(22),
  };
  const memoryTop = box.y + boxH + u(26);
  const rows = capacity / COLUMNS;
  const plot: Plot = {
    left: beside ? box.x + boxW + u(48) : u(44),
    right: width - u(12),
    top: beside ? u(30) : memoryTop + (MOST_CELLS / COLUMNS) * cell + u(32),
    bottom: height - u(40),
    x: [0, DOOR.length],
    y: [-130, 420],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(plot, x, y)) {
      const e = entries[Math.round(((x - plot.left) / (plot.right - plot.left)) * last)];
      const near = (["gas", "memory", "surroundings", "total"] as const).map((key) => [Math.abs(y - toY(plot, e[key])), key] as const);
      return near.sort((a, b) => a[0] - b[0])[0][1];
    }
    if (x < box.x || x > box.x + boxW) return null;
    if (y >= memoryTop && y <= memoryTop + rows * cell) return "memory";
    if (y < box.y || y > box.y + boxH) return null;
    return Math.abs(x - box.x - boxW / 2) < u(10) ? "limit" : "gas";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DOOR.length,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = Math.min(last, Math.round(time / DOOR_FRAME));
      const { run, notes } = ledger;
      const on = (key: string) => activeKey === key;

      // ---- The gas ----
      const middle = box.x + boxW / 2;
      const kelvin = (share: number) => `${(START * share).toFixed(0)} K`;
      const name = { bounds, font: tokens.fontLabel, align: "center" } as const;
      drawLabel(ctx, `A  ${kelvin(run.tempA[now])}`, box.x + boxW / 4, box.y - u(11), { ...name, color: tokens.blue });
      drawLabel(ctx, `B  ${kelvin(run.tempB[now])}`, box.x + (3 * boxW) / 4, box.y - u(11), { ...name, color: tokens.red });
      if (on("gas")) {
        ctx.fillStyle = hexToRgba(tokens.magenta, 0.1);
        ctx.fillRect(box.x, box.y, boxW, boxH);
      }
      const frame = run.frames[now];
      const r = Math.max(u(1.7), boxW * 0.006);
      for (let i = 0; i < DOOR.molecules; i++) {
        ctx.beginPath();
        ctx.arc(box.x + frame[2 * i] * boxH, box.y + frame[2 * i + 1] * boxH, r, 0, 2 * Math.PI);
        if (run.fast[now][i]) {
          ctx.fillStyle = tokens.red;
          ctx.fill();
        } else {
          ctx.strokeStyle = tokens.blue;
          ctx.lineWidth = u(1.2);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.strokeRect(box.x, box.y, boxW, boxH);
      strokeLine(ctx, middle, box.y, middle, box.y + DOOR.from * boxH);
      strokeLine(ctx, middle, box.y + DOOR.to * boxH, middle, box.y + boxH);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("limit") ? 4 : 2);
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, middle, box.y + DOOR.from * boxH, middle, box.y + DOOR.to * boxH);
      ctx.setLineDash([]);

      // ---- The memory: a full cell for "let through", a low mark for "turned back" ----
      const e = entries[now];
      drawLabel(ctx, t("memoryTitle", { used: e.used, all: capacity }), box.x + boxW / 2, memoryTop - u(11), {
        ...name, color: tokens.textDim, direction: "inherit",
      });
      const first = e.wipes * capacity;
      ctx.fillStyle = tokens.cyan;
      for (let i = 0; i < e.used; i++) {
        const x = box.x + (i % COLUMNS) * cell;
        const y = memoryTop + Math.floor(i / COLUMNS) * cell;
        if (notes[first + i]) ctx.fillRect(x + cell * 0.12, y + cell * 0.12, cell * 0.76, cell * 0.76);
        else ctx.fillRect(x + cell * 0.12, y + cell * 0.64, cell * 0.76, cell * 0.24);
      }
      // Just after a wipe the frame of the memory stays marked for a moment.
      const before = entries[Math.max(0, now - Math.round(0.8 / DOOR_FRAME))];
      const wiped = before.wipes < e.wipes;
      ctx.strokeStyle = wiped ? tokens.orange : on("memory") || on("capacity") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(wiped || on("memory") || on("capacity") ? 2.5 : 1);
      ctx.strokeRect(box.x, memoryTop, boxW, rows * cell);

      // ---- The account ----
      drawAxes(ctx, tokens, plot, {
        bounds, xTicks: ticks([0, 6, 12, 18, 24]), yTicks: ticks([-100, 0, 100, 200, 300, 400]), title: t("entropyAxis"), xTitle: t("timeAxis"),
      });
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      strokeLine(ctx, plot.left, toY(plot, 0), plot.right, toY(plot, 0));
      const curve = (key: "gas" | "memory" | "surroundings" | "total", color: string, dash: number[], thick: number) => {
        const points = entries.map((entry: LedgerEntry, i) => [i * DOOR_FRAME, entry[key]] as const);
        ctx.setLineDash(dash.map(u));
        ctx.strokeStyle = hexToRgba(color, 0.28);
        ctx.lineWidth = u(1.2);
        traceIn(ctx, plot, points);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on(key) ? thick + 1 : thick);
        traceIn(ctx, plot, points.slice(0, now + 1));
        ctx.setLineDash([]);
        hollowDot(ctx, toX(plot, points[now][0]), toY(plot, points[now][1]), u(3.5), color, tokens.bg1, u(2));
      };
      curve("memory", tokens.cyan, [2, 3], 1.8);
      curve("surroundings", tokens.orange, [7, 4], 1.8);
      curve("total", tokens.textBright, [], 2.4);
      curve("gas", tokens.magenta, [], 2.4);
      if (pointer && inPlot(plot, pointer.x, pointer.y) && (activeKey === "gas" || activeKey === "memory" || activeKey === "surroundings" || activeKey === "total")) {
        const i = Math.round(((pointer.x - plot.left) / (plot.right - plot.left)) * last);
        const value = entries[i][activeKey];
        const color = { gas: tokens.magenta, memory: tokens.cyan, surroundings: tokens.orange, total: tokens.textBright }[activeKey];
        drawGuides(ctx, tokens, plot, { x: i * DOOR_FRAME, y: value, xText: (i * DOOR_FRAME).toFixed(1), yText: `${signed(value, 0)} k` }, color, bounds);
      }
    },
  });

  const e = entries[Math.min(last, Math.round(playback.time / DOOR_FRAME))];
  const inK = (value: number) => `${signed(Math.abs(value) < 0.05 ? 0 : value, 1)} k`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("gas"), value: inK(e.gas), color: "var(--color-magenta)", guideKey: "gas" },
            { label: t("memory"), value: inK(e.memory), color: "var(--color-cyan)", guideKey: "memory" },
            { label: t("surroundings"), value: inK(e.surroundings), color: "var(--color-orange)", guideKey: "surroundings" },
            { label: t("total"), value: inK(e.total), guideKey: "total" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("capacity")} guideKey="capacity" value={capacity} min={COLUMNS} max={MOST_CELLS} step={COLUMNS} onChange={setCapacity} display={t("bits", { count: capacity })} />
        <SceneSlider label={t("limit")} guideKey="limit" value={limit} min={0.6} max={1.4} step={0.1} onChange={setLimit} display={`${limit.toFixed(1)} ×`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
