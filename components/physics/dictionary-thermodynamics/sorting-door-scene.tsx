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
import { DOOR, DOOR_FRAME, doorRun } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, ticks, traceIn } from "./m44-kit";

/** Both halves start at 300 K. */
const START = 300;
const RATE = 1.5;

/**
 * Maxwell's demon, dictionary figure: a door in the wall between two halves of
 * a gas. The demon lets fast molecules one way and slow ones the other. The
 * temperatures part and the entropy of the gas, worked out from both halves,
 * goes down. An open door does nothing of the kind.
 */
export function SortingDoorScene() {
  const t = useTranslations("scenes.sortingDoor");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 440, minHeight: 440, initialWidth: 640, fullView: "fill",
  });
  const [keeper, setKeeper] = useState<"demon" | "open">("demon");
  const [limit, setLimit] = useState(1);
  const run = useMemo(() => doorRun(limit * Math.SQRT2, keeper === "demon"), [limit, keeper]);
  const last = run.frames.length - 1;

  // ---- Layout: the box beside the graphs, or above them on a phone ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(560);
  const boxW = beside
    ? Math.min(width * 0.47, 2 * (height - u(34)))
    : Math.min(width - u(8), (height - u(210)) * 2);
  const boxH = boxW / 2;
  const box = { x: beside ? u(4) : (width - boxW) / 2, y: beside ? (height - boxH) / 2 + u(8) : u(22) };
  const left = beside ? box.x + boxW + u(48) : u(42);
  const right = width - u(12);
  const top = beside ? u(28) : box.y + boxH + u(30);
  const usable = height - u(40) - top - u(34);
  const temps: Plot = { left, right, top, bottom: top + usable * 0.55, x: [0, DOOR.length], y: [0, 950] };
  const entropy: Plot = { left, right, top: temps.bottom + u(34), bottom: height - u(40), x: [0, DOOR.length], y: [-125, 6] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(temps, x, y)) {
      const i = Math.round(((x - left) / (right - left)) * last);
      return Math.abs(y - toY(temps, START * run.tempB[i])) < Math.abs(y - toY(temps, START * run.tempA[i])) ? "hot" : "cold";
    }
    if (inPlot(entropy, x, y)) return "entropy";
    if (y < box.y || y > box.y + boxH || x < box.x || x > box.x + boxW) return null;
    if (Math.abs(x - box.x - boxW / 2) < u(10)) return "keeper";
    return x < box.x + boxW / 2 ? "cold" : "hot";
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

      // ---- The box, the wall and the door ----
      const middle = box.x + boxW / 2;
      const name = { bounds, font: tokens.fontLabel, align: "center", direction: "inherit" } as const;
      drawLabel(ctx, "A", box.x + boxW / 4, box.y - u(11), { ...name, color: tokens.blue });
      drawLabel(ctx, "B", box.x + (3 * boxW) / 4, box.y - u(11), { ...name, color: tokens.red });
      if (activeKey === "cold" || activeKey === "hot") {
        ctx.fillStyle = hexToRgba(activeKey === "cold" ? tokens.blue : tokens.red, 0.12);
        ctx.fillRect(activeKey === "cold" ? box.x : middle, box.y, boxW / 2, boxH);
      }
      const frame = run.frames[now];
      const r = Math.max(u(1.7), boxW * 0.006);
      for (let i = 0; i < DOOR.molecules; i++) {
        const x = box.x + frame[2 * i] * boxH;
        const y = box.y + frame[2 * i + 1] * boxH;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * Math.PI);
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
      if (keeper === "demon") {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "keeper" ? 4 : 2);
        ctx.setLineDash([u(3), u(3)]);
        strokeLine(ctx, middle, box.y + DOOR.from * boxH, middle, box.y + DOOR.to * boxH);
        ctx.setLineDash([]);
      }

      // ---- The two temperatures and the entropy of the gas ----
      drawAxes(ctx, tokens, temps, { bounds, xTicks: [], yTicks: ticks([0, 300, 600, 900]), title: t("tempAxis") });
      drawAxes(ctx, tokens, entropy, {
        bounds, xTicks: ticks([0, 6, 12, 18, 24]), yTicks: ticks([-100, -50, 0]), title: t("entropyAxis"), xTitle: t("timeAxis"),
      });
      const curve = (p: Plot, values: readonly number[], scale: number, color: string, key: string) => {
        const points = values.map((v, i) => [i * DOOR_FRAME, v * scale] as const);
        ctx.strokeStyle = hexToRgba(color, 0.3);
        ctx.lineWidth = u(1.3);
        traceIn(ctx, p, points);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(activeKey === key ? 3.2 : 2.2);
        traceIn(ctx, p, points.slice(0, now + 1));
        hollowDot(ctx, toX(p, points[now][0]), toY(p, points[now][1]), u(3.5), color, tokens.bg1, u(2));
      };
      curve(temps, run.tempA, START, tokens.blue, "cold");
      curve(temps, run.tempB, START, tokens.red, "hot");
      curve(entropy, run.entropy, 1, tokens.magenta, "entropy");
      if (pointer && activeKey === "entropy" && inPlot(entropy, pointer.x, pointer.y)) {
        const i = Math.round(((pointer.x - left) / (right - left)) * last);
        drawGuides(ctx, tokens, entropy, {
          x: i * DOOR_FRAME, y: run.entropy[i], xText: (i * DOOR_FRAME).toFixed(1), yText: `${signed(run.entropy[i], 0)} k`,
        }, tokens.magenta, bounds);
      }
    },
  });
  const now = Math.min(last, Math.round(playback.time / DOOR_FRAME));
  const kelvin = (T: number) => `${(START * T).toFixed(0)} K`;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("cold"), value: kelvin(run.tempA[now]), color: "var(--color-blue)", guideKey: "cold" },
            { label: t("hot"), value: kelvin(run.tempB[now]), color: "var(--color-red)", guideKey: "hot" },
            { label: t("entropy"), value: `${signed(Math.abs(run.entropy[now]) < 0.05 ? 0 : run.entropy[now], 1)} k`, color: "var(--color-magenta)", guideKey: "entropy" },
            { label: t("judged"), value: t("of", { passed: run.passed[now], judged: run.judged[now] }), guideKey: "judged" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="keeper" label={t("keeper")} value={keeper} onChange={setKeeper}
          options={[{ key: "demon", label: t("demon") }, { key: "open", label: t("open") }]} />
        <SceneSlider label={t("limit")} guideKey="limit" value={limit} min={0.6} max={1.4} step={0.1} onChange={setLimit} display={`${limit.toFixed(1)} ×`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
