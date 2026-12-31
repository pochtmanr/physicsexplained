"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, mixHex, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { DISH, dishContrast, evenDish, patternThreshold, patternWavelength, stepDish } from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect } from "./m74-kit";

const COLUMNS = 96;
const ROWS = 60;
/** Time units of the model per second of the figure. */
const PACE = 2.4;
/** The run goes on for this long after the last change. */
const REST = 40;
const WINDOW = 60;
const SHADES = 24;
/** Amount of X that gets the strongest shade. */
const FULL = 9;
const THRESHOLD = patternThreshold(DISH.a, DISH.spreadX, DISH.spreadY);
const SPACING = patternWavelength(DISH.a, DISH.spreadX, DISH.spreadY);
const P_TICKS = ticks(0, 80, 20, (v) => `${v}%`);

const newRun = (b: number) => {
  const dish = evenDish(COLUMNS, ROWS, b, createRng(1968));
  return { dish, time: 0, changed: 0, log: [[0, 100 * dishContrast(dish)]] as [number, number][] };
};

/**
 * Dissipative structure, dictionary figure: a dish of the Brusselator fed from
 * outside. Above a threshold the even mixture breaks up into spots or stripes;
 * without supply the pattern fades.
 */
export function DishPatternScene() {
  const t = useTranslations("scenes.dishPattern");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.44, maxHeight: 400, minHeight: 370, initialWidth: 640, fullView: "fill" });
  const [supply, setSupply] = useState(8);
  const [fed, setFed] = useState(true);
  const run = useRef<ReturnType<typeof newRun> | null>(null);
  run.current ??= newRun(supply);

  const u = (n: number) => n * tokens.scale;
  const beside = width > u(520);
  const roomX = beside ? width * 0.52 : width - u(20);
  const roomY = beside ? height - u(60) : height * 0.5 - u(24);
  const cell = Math.min(roomX / COLUMNS, roomY / ROWS);
  const left = beside ? u(10) : (width - cell * COLUMNS) / 2;
  const box = { left, right: left + cell * COLUMNS, top: u(26), bottom: u(26) + cell * ROWS };
  const from = Math.max(0, run.current.time - WINDOW);
  const plot: Plot = beside
    ? { left: box.right + u(50), right: width - u(16), top: u(30), bottom: height - u(40), x: [from, from + WINDOW], y: [0, 85] }
    : { left: u(42), right: width - u(16), top: box.bottom + u(32), bottom: height - u(40), x: [from, from + WINDOW], y: [0, 85] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(box, x, y)) return "spacing";
    return inPlot(plot, x, y) ? "contrast" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: PACE,
    simulation: {
      reset: () => {
        run.current = newRun(supply);
        setFed(true);
      },
      isDone: () => run.current!.time >= run.current!.changed + REST,
      step: (dt) => {
        const r = run.current!;
        const steps = Math.min(30, Math.max(1, Math.round(dt / DISH.dt)));
        for (let i = 0; i < steps; i++) stepDish(r.dish, supply, fed);
        r.time += steps * DISH.dt;
        r.log.push([r.time, 100 * dishContrast(r.dish)]);
      },
    },
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const r = run.current!;
      const bounds = { width, height };
      const start = Math.max(0, r.time - WINDOW);
      const now: Plot = { ...plot, x: [start, start + WINDOW] };

      // ---- The dish, one square per cell, in 24 shades ----
      drawLabel(ctx, t("dishTitle"), (box.left + box.right) / 2, u(13), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit" });
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
      const cells: number[][] = Array.from({ length: SHADES + 1 }, () => []);
      r.dish.x.forEach((v, i) => cells[Math.min(SHADES, Math.max(0, Math.round((v / FULL) * SHADES)))].push(i));
      cells.forEach((list, shade) => {
        if (shade === 0 || list.length === 0) return;
        ctx.fillStyle = mixHex(tokens.bg1, tokens.amber, shade / SHADES, 1);
        ctx.beginPath();
        for (const i of list) ctx.rect(box.left + (i % COLUMNS) * cell, box.top + Math.floor(i / COLUMNS) * cell, cell + 0.6, cell + 0.6);
        ctx.fill();
      });
      ctx.strokeStyle = fed ? tokens.textDim : tokens.red;
      ctx.lineWidth = u(activeKey === "feed" ? 3 : 1.4);
      ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
      if (activeKey === "spacing") {
        // A bar as long as the spacing the threshold selects.
        const bar = (SPACING / DISH.cell) * cell;
        const y = box.bottom - u(10);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2.5);
        strokeLine(ctx, box.left + u(10), y, box.left + u(10) + bar, y);
        for (const x of [box.left + u(10), box.left + u(10) + bar]) strokeLine(ctx, x, y - u(4), x, y + u(4));
      }

      // ---- Unevenness against time ----
      const first = Math.ceil(start / 20) * 20;
      drawAxes(ctx, tokens, now, {
        bounds, xTicks: [0, 20, 40, 60].map((v) => first + v).filter((v) => v <= start + WINDOW).map((v) => ({ at: v, text: String(v) })),
        yTicks: P_TICKS, title: t("contrastAxis"), xTitle: t("timeAxis"),
      });
      const seen = r.log.filter(([time]) => time >= start);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "contrast" ? 3 : 2);
      polyline(ctx, seen.map(([time, v]) => [toX(now, time), toY(now, v)]));
      ctx.stroke();
      if (pointer && inPlot(now, pointer.x, pointer.y)) {
        const at = fromX(now, pointer.x);
        const point = seen.find(([time]) => time >= at);
        if (point) drawPlate(ctx, tokens, now, point[0], point[1], `${point[0].toFixed(0)}, ${point[1].toFixed(0)}%`, tokens.cyan, bounds);
      }
    },
  });

  const r = run.current;
  const contrast = r.log[r.log.length - 1][1];
  const state = !fed ? (contrast > 3 ? "fading" : "dead") : supply <= THRESHOLD ? "even" : contrast > 10 ? "pattern" : "growing";
  const changed = () => {
    run.current!.changed = run.current!.time;
    if (playback.status === "ended") playback.play();
  };
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} note={t("pace")} noteKey="pace" />
        <SceneReadout
          items={[
            { label: t("state"), value: t(`states.${state}`), guideKey: "state" },
            { label: t("contrast"), value: `${contrast.toFixed(0)}%`, color: "var(--color-cyan)", guideKey: "contrast" },
            { label: t("threshold"), value: THRESHOLD.toFixed(2), guideKey: "threshold" },
            { label: t("spacing"), value: SPACING.toFixed(1), guideKey: "spacing" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("supply")} guideKey="supply" value={supply} min={5} max={10} step={0.1} display={supply.toFixed(1)}
          onChange={(v) => {
            setSupply(Number(v.toFixed(1)));
            run.current!.changed = run.current!.time;
          }}
          onCommit={changed}
        />
        <ChoiceRow
          guideKey="feed" label={t("feed")} value={fed ? "on" : "cut"} options={[{ key: "on", label: t("feedOn") }, { key: "cut", label: t("feedCut") }]}
          onChange={(v) => {
            setFed(v === "on");
            changed();
          }}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
