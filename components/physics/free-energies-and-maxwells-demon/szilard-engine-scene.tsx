"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { SceneShell } from "@/components/physics/dictionary-thermodynamics/m33-kit";
import { SZILARD, moleculePath, szilardState, type Half } from "@/lib/physics/thermodynamics/szilard-cycle";

const PATH = moleculePath();
/** Scale of the account, in zJ (10⁻²¹ J): widest at 500 K and twice the least heat. */
const SCALE = [-10, 5] as const;
const SCALE_TICKS = [-10, -5, 0, 5];
const zJ = (joules: number) => joules * 1e21;

/**
 * FIG.22c: Szilárd's engine, one cycle. The partition goes in first, then the
 * demon looks, the molecule pushes the partition away and lifts a weight, and
 * the note is wiped. The account below never ends above zero.
 */
export function SzilardEngineScene() {
  const t = useTranslations("scenes.szilardEngine");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 410, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [half, setHalf] = useState<Half>("A");
  const [T, setT] = useState(300);
  const [waste, setWaste] = useState(1);
  const end = useMemo(() => szilardState(PATH, SZILARD.end, half, T, waste), [half, T, waste]);

  // ---- Layout: the box with a weight at each end, the memory, the account ----
  const u = (n: number) => n * tokens.scale;
  const side = u(44);
  const boxH = Math.min((width - 2 * side) * 0.42, height - u(236));
  const boxW = Math.min(width - 2 * side, boxH * 3.2);
  const box = { x: (width - boxW) / 2, y: u(56) };
  const memory = { size: u(26), x: width / 2, y: box.y + boxH + u(12) };
  const rowsTop = memory.y + memory.size + u(12);
  const rowsBottom = height - u(30);
  const rowH = (rowsBottom - rowsTop) / 3;
  const barLeft = u(16);
  const barRight = width - u(16);
  const barX = (value: number) => barLeft + ((value - SCALE[0]) / (SCALE[1] - SCALE[0])) * (barRight - barLeft);
  const ROWS = ["work", "heat", "net"] as const;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y >= rowsTop && y < rowsBottom) return ROWS[Math.min(2, Math.floor((y - rowsTop) / rowH))];
    if (Math.abs(x - memory.x) < memory.size && y >= memory.y && y <= memory.y + memory.size) return "memory";
    if (y >= box.y - u(18) && y <= box.y + boxH) return x < box.x || x > box.x + boxW ? "work" : "half";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SZILARD.end,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      // The slider for the waste marks the bar it changes.
      const on = (key: string) => activeKey === key || (key === "heat" && activeKey === "waste");
      const s = szilardState(PATH, time, half, T, waste);
      const word = { bounds, font: tokens.fontLabel, direction: "inherit" } as const;
      drawLabel(ctx, t(`steps.${s.step}`), width / 2, u(14), { ...word, font: tokens.fontHudLarge, color: tokens.textBright, align: "center" });

      // ---- The box, its two halves and the room the molecule has ----
      const px = (share: number) => box.x + share * boxW;
      const wall = px(s.partition);
      if (s.inserted === 1 && s.memory) {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
        ctx.fillRect(half === "A" ? box.x : wall, box.y, half === "A" ? wall - box.x : box.x + boxW - wall, boxH);
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(on("half") ? 3 : 2);
      ctx.strokeRect(box.x, box.y, boxW, boxH);
      const corner = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
      drawLabel(ctx, "A", box.x + u(7), box.y + boxH - u(10), corner);
      drawLabel(ctx, "B", box.x + boxW - u(7), box.y + boxH - u(10), { ...corner, align: "right" });

      // ---- The partition, and the string that runs back over the pulley to the weight ----
      const cord = box.y - u(9);
      for (const end of ["A", "B"] as const) {
        const dir = end === "A" ? -1 : 1;
        const wheel = end === "A" ? box.x - u(14) : box.x + boxW + u(14);
        const used = end === half && s.memory !== null && s.inserted > 0 && time < SZILARD.out;
        const alpha = used ? 1 : 0.3;
        ctx.strokeStyle = hexToRgba(tokens.amber, alpha);
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(wheel, cord + u(5), u(5), 0, 2 * Math.PI);
        ctx.stroke();
        const lifted = end === half ? 2 * Math.abs(s.partition - 0.5) : 0;
        const weight = box.y + boxH - u(16) - lifted * (boxH - u(42));
        const rope = wheel + dir * u(5);
        strokeLine(ctx, rope, cord + u(5), rope, weight);
        if (used) {
          strokeLine(ctx, wheel, cord, wall, cord);
          strokeLine(ctx, wall, cord, wall, box.y);
        }
        ctx.fillStyle = hexToRgba(tokens.amber, alpha);
        ctx.fillRect(rope - u(8), weight, u(16), u(14));
        if (on("work") && end === half) drawFocusRing(ctx, rope, weight + u(7), u(12), tokens.amber, tokens.scale);
      }
      if (s.inserted > 0) {
        ctx.fillStyle = tokens.textBright;
        ctx.fillRect(wall - u(2), box.y, u(4), boxH * s.inserted);
      }
      if (time > SZILARD.push && time < SZILARD.stop) {
        const dir = half === "A" ? 1 : -1;
        // The arrow goes ahead of the piston and shortens when it nears the end wall.
        const room = (half === "A" ? box.x + boxW - wall : wall - box.x) - u(8);
        if (room > u(14)) drawArrow(ctx, wall + dir * u(5), box.y + boxH / 2, wall + dir * (u(5) + Math.min(u(34), room)), box.y + boxH / 2, tokens.amber, u(2.5), u(8));
      }
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(px(s.molecule), box.y + boxH * (0.5 + 0.3 * Math.sin(2.1 * time)), Math.min(u(6), SZILARD.radius * boxW), 0, 2 * Math.PI);
      ctx.fill();

      // ---- The memory: one cell ----
      const cellX = memory.x - memory.size / 2;
      ctx.strokeStyle = on("memory") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("memory") ? 2.5 : 1.5);
      ctx.strokeRect(cellX, memory.y, memory.size, memory.size);
      drawLabel(ctx, t("memoryName"), cellX - u(8), memory.y + memory.size / 2, { ...word, color: tokens.textDim, align: "right" });
      if (s.memory) {
        ctx.globalAlpha = 1 - 0.8 * s.faded;
        drawLabel(ctx, s.memory, memory.x, memory.y + memory.size / 2, { bounds, font: tokens.fontHudLarge, color: tokens.cyan, align: "center" });
        ctx.globalAlpha = 1;
      } else {
        drawLabel(ctx, t("blank"), cellX + memory.size + u(8), memory.y + memory.size / 2, { ...word, font: tokens.fontHudSmall, color: tokens.textLabel });
      }

      // ---- The account in zJ: work gained forward of zero, heat paid behind it ----
      ctx.lineWidth = 1;
      for (const tick of SCALE_TICKS) {
        ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
        strokeLine(ctx, barX(tick), rowsTop, barX(tick), rowsBottom);
        drawLabel(ctx, `${String(tick).replace("-", "−")}${tick === 5 ? " zJ" : ""}`, barX(tick), rowsBottom + u(12), { ...corner, align: "center" });
      }
      const values = { work: zJ(s.work), heat: -zJ(s.heat), net: zJ(s.net) };
      const goals = { work: zJ(end.work), heat: -zJ(end.heat), net: zJ(end.net) };
      const colors = { work: tokens.amber, heat: tokens.orange, net: tokens.textBright };
      ROWS.forEach((key, i) => {
        const y = rowsTop + i * rowH;
        const barH = Math.max(u(5), Math.min(u(12), rowH - u(18)));
        const barY = y + rowH - barH - u(2);
        // The name stands on the free side of zero.
        drawLabel(ctx, t(key), key === "work" ? barX(0) - u(8) : barX(0) + u(8), barY + barH / 2, {
          ...word, font: tokens.fontHudSmall, color: on(key) ? tokens.textBright : tokens.textDim, align: key === "work" ? "right" : "left",
        });
        if (key !== "net") {
          ctx.strokeStyle = hexToRgba(colors[key], 0.5);
          ctx.lineWidth = 1;
          ctx.strokeRect(Math.min(barX(0), barX(goals[key])), barY, Math.abs(barX(goals[key]) - barX(0)), barH);
        }
        ctx.fillStyle = colors[key];
        ctx.fillRect(Math.min(barX(0), barX(values[key])), barY, Math.max(Math.abs(barX(values[key]) - barX(0)), key === "net" ? u(2) : 0), barH);
        if (on(key)) {
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = u(1.5);
          ctx.strokeRect(Math.min(barX(0), barX(goals[key])) - u(2), barY - u(2), Math.abs(barX(goals[key]) - barX(0)) + u(4), barH + u(4));
        }
      });
    },
  });

  const s = szilardState(PATH, playback.time, half, T, waste);
  const energy = (joules: number) => `${signed(Math.abs(zJ(joules)) < 0.005 ? 0 : zJ(joules), 2)} zJ`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("work"), value: energy(s.work), color: "var(--color-amber)", guideKey: "work" },
            { label: t("heat"), value: energy(s.heat), color: "var(--color-orange)", guideKey: "heat" },
            { label: t("net"), value: energy(s.net), guideKey: "net" },
            { label: t("memory"), value: s.memory ?? t("blank"), color: s.memory ? "var(--color-cyan)" : undefined, guideKey: "memory" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="half" label={t("half")} value={half} onChange={setHalf} options={[{ key: "A", label: "A" }, { key: "B", label: "B" }]} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={100} max={500} step={10} onChange={setT} display={`${T} K`} />
        <SceneSlider label={t("waste")} guideKey="waste" value={waste} min={1} max={2} step={0.1} onChange={setWaste} display={`${waste.toFixed(1)} ×`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
