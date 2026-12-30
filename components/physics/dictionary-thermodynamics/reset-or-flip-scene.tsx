"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { CELLS, RESET, bitsOf, cellFrame, cellsAfter, resetHeat, type CellAction } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell } from "./m33-kit";
import { fillDot } from "./m62-kit";

const T = 300;
const binary = (n: number) => bitsOf(n).join("");

/**
 * Landauer's principle, main dictionary figure: eight one-molecule memories.
 * A reset presses every molecule into the half that means 0, whatever was
 * there. A flip turns the boxes round and forgets nothing.
 */
export function ResetOrFlipScene() {
  const t = useTranslations("scenes.resetOrFlip");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 390, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [start, setStart] = useState(178);
  const [action, setAction] = useState<CellAction>("reset");

  // ---- Layout: two columns of four boxes, the heat of all eight below ----
  const u = (n: number) => n * tokens.scale;
  const gapX = u(34);
  const boxW = (width - u(20) - gapX) / 2 - u(18);
  const top = u(28);
  const barY = height - u(46);
  const rowH = (barY - u(26) - top) / 4;
  const boxH = Math.min(rowH - u(8), boxW * 0.42);
  const place = (i: number) => ({
    x: u(10) + Math.floor(i / 4) * (boxW + u(18) + gapX),
    y: top + (i % 4) * rowH + (rowH - boxH) / 2,
  });
  const barL = u(12);
  const barR = width - u(12);
  /** The bar ends at 25 zJ. */
  const barX = (zJ: number) => barL + (zJ / 25) * (barR - barL);

  const { activeKey } = useSceneHover(canvasRef, (_x, y) => {
    if (y > barY - u(20)) return "heat";
    return y > top ? (playback.getTime() < RESET.open ? "before" : "after") : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RESET.end,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const word = { bounds, font: tokens.fontHudSmall, direction: "inherit" } as const;
      const step = time < RESET.open ? "stored" : time < RESET.pressed ? action : "done";
      drawLabel(ctx, t(`steps.${step}`), width / 2, u(13), { ...word, font: tokens.fontLabel, color: tokens.textBright, align: "center" });
      const pressing = action === "reset" && time > RESET.press && time < RESET.pressed;

      bitsOf(start).forEach((bit, i) => {
        const { x, y } = place(i);
        const f = cellFrame(i, bit, action, time);
        ctx.save();
        ctx.translate(x + boxW / 2, y + boxH / 2);
        // A turning box is squeezed a little, so that its corners stay in its row.
        const fit = 1 - Math.sin(Math.PI * f.turn) * (1 - Math.min(1, (rowH - u(4)) / Math.hypot(boxW, boxH)));
        ctx.rotate(Math.PI * f.turn);
        ctx.scale(fit, fit);
        const at = (v: number) => (v - 0.5) * boxW;
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
        ctx.fillRect(at(f.from), -boxH / 2, at(f.to) - at(f.from), boxH);
        ctx.strokeStyle = activeKey === "before" || activeKey === "after" ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(1.6);
        ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
        if (f.wall) strokeLine(ctx, 0, -boxH / 2, 0, boxH / 2);
        if (f.piston < 1) {
          ctx.fillStyle = tokens.amber;
          ctx.fillRect(at(f.piston), -boxH / 2 + u(1), u(4), boxH - u(2));
        }
        fillDot(ctx, at(f.molecule), boxH * 0.24 * Math.sin(1.7 * time + i), Math.min(u(4.5), boxH * 0.16), tokens.cyan);
        ctx.restore();
        if (pressing) {
          const px = x + f.piston * boxW + u(4);
          const room = x + boxW - px;
          if (room > u(9)) drawArrow(ctx, px + Math.min(room, u(20)), y + boxH / 2, px, y + boxH / 2, tokens.amber, u(2), u(6));
        }
        // The value that the box holds, once it can be read.
        const value = time < RESET.open ? String(bit) : time >= RESET.pressed ? String(bitsOf(cellsAfter(start, action))[i]) : "?";
        const known = value !== "?";
        drawLabel(ctx, known ? value : "·", x + boxW + u(11), y + boxH / 2, {
          bounds, font: tokens.fontHudLarge, color: known ? tokens.cyan : tokens.textLabel, align: "center",
        });
      });

      // ---- The heat of all eight, against the least for a reset ----
      const zJ = resetHeat(time, T, action) * 1e21;
      const goal = resetHeat(RESET.end, T, "reset") * 1e21;
      drawLabel(ctx, t("heatBar"), barL, barY - u(11), { ...word, color: tokens.textLabel });
      ctx.fillStyle = tokens.orange;
      ctx.fillRect(barL, barY, barX(zJ) - barL, u(12));
      ctx.strokeStyle = activeKey === "heat" ? tokens.textBright : tokens.orange;
      ctx.lineWidth = u(activeKey === "heat" ? 2 : 1);
      ctx.strokeRect(barL, barY, barX(goal) - barL, u(12));
      for (const tick of [0, 5, 10, 15, 20]) {
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        strokeLine(ctx, barX(tick), barY + u(14), barX(tick), barY + u(18));
        drawLabel(ctx, tick === 20 ? "20 zJ" : String(tick), barX(tick), barY + u(27), { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center" });
      }
    },
  });

  const time = playback.time;
  const done = time >= RESET.pressed;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("before"), value: binary(start), color: "var(--color-cyan)", guideKey: "before" },
            { label: t("after"), value: done ? binary(cellsAfter(start, action)) : "–", color: "var(--color-cyan)", guideKey: "after" },
            { label: t("heat"), value: `${(resetHeat(time, T, action) * 1e21).toFixed(2)} zJ`, color: "var(--color-orange)", guideKey: "heat" },
            { label: t("back"), value: done ? t(action === "flip" ? "yes" : "no") : "–", guideKey: "back" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="action" label={t("action")} value={action} onChange={setAction} options={[{ key: "reset", label: t("reset") }, { key: "flip", label: t("flip") }]} />
        <SceneSlider label={t("start")} guideKey="start" value={start} min={0} max={2 ** CELLS - 1} step={1} onChange={setStart} display={String(start)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
