"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { beamAtoms, landing, traceSplitting, type BeamRule } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { ticks } from "./m53-kit";

const ATOMS = beamAtoms(2000, 1922);
const DURATION = 10;
/** Half the height of the plate that is shown, and the width of a bin, in mm. */
const REACH = 0.36;
const BIN = 0.02;
const BINS = Math.round((2 * REACH) / BIN);
const Z_TICKS = ticks(-0.2, 0.2, 0.2, (v) => (Math.abs(v) < 1e-9 ? "0" : `${v > 0 ? "+" : "−"}0.2`));

/**
 * Spin, dictionary figure: silver atoms pass Stern and Gerlach's magnet one by
 * one and land on a plate. With spin ½ they make two traces; free little
 * magnets would make one broad one.
 */
export function SilverBeamScene() {
  const t = useTranslations("scenes.silverBeam");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 460, minHeight: 380, initialWidth: 640, fullView: "fill" });
  const [gradient, setGradient] = useState(10);
  const [rule, setRule] = useState<BeamRule>("spin");
  const heights = useMemo(() => ATOMS.map((a) => 1e3 * landing(a, gradient * 100, rule)), [gradient, rule]);
  const peak = useMemo(() => {
    const bins = new Array<number>(BINS).fill(0);
    for (const z of heights) if (Math.abs(z) < REACH) bins[Math.floor((z + REACH) / BIN)]++;
    return Math.max(...bins);
  }, [heights]);

  const u = (n: number) => n * tokens.scale;
  const setup = { top: u(22), bottom: u(66) };
  const rows = { top: setup.bottom + u(34), bottom: height - u(12), y: [-REACH, REACH] as const };
  const left = u(44);
  const split = left + (width - left - u(14)) * 0.5;
  const plate: Plot = { ...rows, left, right: split - u(8), x: [0, 1] };
  const graph: Plot = { ...rows, left: split + u(8), right: width - u(14), x: [0, peak * 1.05] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < setup.bottom) return "gradient";
    if (inPlot(plate, x, y)) return "landed";
    if (!inPlot(graph, x, y)) return null;
    return Math.abs(y - toY(graph, 0)) < u(12) ? "middle" : "apart";
  });
  const landedAt = (clock: number) => Math.round((clock / DURATION) * ATOMS.length);

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
      const shown = landedAt(clock);

      // ---- The apparatus from the side, not to scale ----
      const y = (setup.top + setup.bottom) / 2;
      const [x0, x1] = [u(14), width - u(14)];
      const at = (f: number) => x0 + f * (x1 - x0);
      ctx.fillStyle = hexToRgba(tokens.textLabel, 0.35);
      ctx.fillRect(at(0), y - u(11), at(0.1) - at(0), u(22));
      const strong = activeKey === "gradient";
      ctx.fillStyle = hexToRgba(tokens.amber, strong ? 0.6 : 0.35);
      // One pole is an edge, the other a hollow: the field is stronger near the edge.
      ctx.beginPath();
      ctx.moveTo(at(0.38), setup.top); ctx.lineTo(at(0.74), setup.top); ctx.lineTo(at(0.74), y - u(12)); ctx.lineTo(at(0.38), y - u(12));
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(at(0.38), y + u(12), at(0.74) - at(0.38), setup.bottom - y - u(12));
      const spread = u(9) * Math.min(1, gradient / 10);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.6);
      strokeLine(ctx, at(0.1), y, at(0.38), y);
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(at(0.38), y);
        ctx.quadraticCurveTo(at(0.56), y, at(0.96), y - s * spread);
      }
      ctx.stroke();
      if (rule === "arrows") {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.3);
        ctx.beginPath();
        ctx.moveTo(at(0.38), y);
        ctx.quadraticCurveTo(at(0.56), y, at(0.96), y - spread);
        ctx.lineTo(at(0.96), y + spread);
        ctx.quadraticCurveTo(at(0.56), y, at(0.38), y);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(3);
      strokeLine(ctx, at(0.96), setup.top, at(0.96), setup.bottom);
      const names = setup.top - u(11);
      drawLabel(ctx, t("oven"), at(0), names, small);
      drawLabel(ctx, t("magnet"), at(0.56), names, { ...small, align: "center" });
      drawLabel(ctx, t("plate"), x1, names, { ...small, align: "right" });

      // ---- The plate, and the count at each height ----
      ctx.lineWidth = 1;
      for (const { at: z, text } of Z_TICKS) {
        ctx.strokeStyle = z === 0 ? tokens.axes : tokens.grid;
        strokeLine(ctx, plate.left, toY(plate, z), graph.right, toY(plate, z));
        drawLabel(ctx, text, plate.left - u(6), toY(plate, z), { ...small, align: "right", margin: 1 });
      }
      ctx.strokeStyle = tokens.axes;
      ctx.strokeRect(plate.left, plate.top, plate.right - plate.left, plate.bottom - plate.top);
      strokeLine(ctx, graph.left, graph.top, graph.left, graph.bottom);
      drawLabel(ctx, t("heightAxis"), u(6), rows.top - u(13), { ...small, color: tokens.textDim });
      drawLabel(ctx, t("countAxis"), graph.right, rows.top - u(13), { ...small, color: tokens.textDim, align: "right" });
      const bins = new Array<number>(BINS).fill(0);
      const r = u(1.1);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "landed" ? 0.95 : 0.65);
      for (let i = 0; i < shown; i++) {
        const z = heights[i];
        const bin = Math.floor((z + REACH) / BIN);
        if (bin < 0 || bin >= BINS) continue;
        bins[bin]++;
        ctx.fillRect(toX(plate, 0.04 + 0.92 * ATOMS[i].along) - r, toY(plate, z) - r, 2 * r, 2 * r);
      }
      const h = (graph.bottom - graph.top) / BINS;
      bins.forEach((n, i) => {
        const z = -REACH + (i + 0.5) * BIN;
        const middle = Math.abs(z) < BIN;
        ctx.fillStyle = middle && activeKey === "middle" ? tokens.magenta : hexToRgba(tokens.cyan, 0.6);
        ctx.fillRect(graph.left, toY(graph, z) - 0.42 * h, toX(graph, n) - graph.left, 0.84 * h);
      });
      const apart = 1e3 * traceSplitting(gradient * 100);
      if (rule === "spin" && gradient > 0) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "apart" ? 2.4 : 1.2);
        ctx.setLineDash([u(4), u(3)]);
        for (const s of [-1, 1]) if (apart / 2 < REACH) strokeLine(ctx, plate.left, toY(graph, (s * apart) / 2), graph.right, toY(graph, (s * apart) / 2));
        ctx.setLineDash([]);
      }
    },
  });
  const landed = landedAt(playback.time);
  const middle = heights.slice(0, landed).filter((z) => Math.abs(z) < BIN).length;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t(rule === "spin" ? "ariaSpin" : "ariaArrows")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("landed"), value: String(landed), color: "var(--color-cyan)", guideKey: "landed" },
            { label: t("apart"), value: rule === "spin" ? `${(1e3 * traceSplitting(gradient * 100)).toFixed(2)} mm` : "—", color: "var(--color-amber)", guideKey: "apart" },
            { label: t("middle"), value: landed > 0 ? `${((100 * middle) / landed).toFixed(0)}%` : "—", guideKey: "middle" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("gradient")} guideKey="gradient" value={gradient} min={0} max={20} step={1} onChange={setGradient} display={`${gradient} T/cm`} />
        <ChoiceRow guideKey="rule" label={t("rule")} value={rule} onChange={setRule} options={[{ key: "spin", label: t("spin") }, { key: "arrows", label: t("arrows") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
