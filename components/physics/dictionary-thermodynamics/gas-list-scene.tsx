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
import { GAS_LIST, listEnergy, listedGas, listedGasAt } from "@/lib/physics/thermodynamics/dictionary-m4-1";
import { signed } from "./heat-kit";
import { SceneShell } from "./m33-kit";

const COLUMNS = [
  { head: "x", unit: "nm", key: "place" },
  { head: "y", unit: "nm", key: "place" },
  { head: "vₓ", unit: "m/s", key: "motion" },
  { head: "vᵧ", unit: "m/s", key: "motion" },
] as const;

/**
 * Microstate, dictionary figure: a few nitrogen molecules in a flat box, and
 * beside them the complete list of their places and velocities, which is the
 * microstate. The list never stands still; the energy it adds up to does.
 */
export function GasListScene() {
  const t = useTranslations("scenes.gasList");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5, maxHeight: 400, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [n, setN] = useState(3);
  const gas = useMemo(() => listedGas(n), [n]);

  // ---- Layout: the box and its list, side by side or one above the other ----
  const u = (v: number) => v * tokens.scale;
  const beside = width > u(600);
  const row = beside ? Math.min(u(30), (height - u(60)) / (GAS_LIST.max + 2)) : u(17);
  const table = { height: row * (GAS_LIST.max + 1) + u(30), width: beside ? Math.min(width * 0.5, u(420)) : width - u(12) };
  const side = beside
    ? Math.min(height - u(16), width - table.width - u(30))
    : Math.min(width - u(16), height - table.height - u(16));
  const box = beside
    ? { left: (width - table.width - side) / 2, top: (height - side) / 2 }
    : { left: (width - side) / 2, top: u(8) };
  const list = beside
    ? { left: width - table.width, top: (height - table.height) / 2 }
    : { left: u(6), top: box.top + side + u(8) };
  const cell = (table.width - u(24)) / 4;
  const columnEnd = (c: number) => list.left + u(16) + cell * (c + 1);
  const rowY = (i: number) => list.top + u(30) + row * (i + 0.7);
  const r = u(9);
  const px = (nm: number) => box.left + r + (nm / GAS_LIST.side) * (side - 2 * r);
  const py = (nm: number) => box.top + side - r - (nm / GAS_LIST.side) * (side - 2 * r);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > box.left && x < box.left + side && y > box.top && y < box.top + side) return "molecules";
    if (x < list.left || y < list.top || y > list.top + table.height) return null;
    return x < columnEnd(1) + u(6) ? "place" : "motion";
  });
  const line = pointer && (activeKey === "place" || activeKey === "motion")
    ? Math.floor((pointer.y - list.top - u(30)) / row)
    : -1;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const now = listedGasAt(gas, time * GAS_LIST.rate);

    // ---- The box ----
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "molecules" ? 3 : 2);
    ctx.strokeRect(box.left, box.top, side, side);
    now.forEach((m, i) => {
      const [x, y] = [px(m.x), py(m.y)];
      const reach = (side * 0.2) / 500;
      const strong = activeKey === "motion" && (line < 0 || line >= n || line === i);
      drawArrow(ctx, x, y, x + m.vx * reach, y - m.vy * reach, tokens.amber, u(strong ? 2.6 : 1.4), u(7));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (line === i || (activeKey === "place" && (line < 0 || line >= n))) drawFocusRing(ctx, x, y, r + u(4), tokens.textBright, tokens.scale);
      drawLabel(ctx, String(i + 1), x, y, { bounds, font: tokens.fontHudSmall, color: tokens.bg, align: "center", margin: 0 });
    });

    // ---- The list ----
    const small = { bounds, font: tokens.fontHudSmall, align: "right" } as const;
    COLUMNS.forEach((c, i) => {
      const color = c.key === "place" ? tokens.cyan : tokens.amber;
      drawLabel(ctx, c.head, columnEnd(i), list.top + u(6), { ...small, color });
      drawLabel(ctx, c.unit, columnEnd(i), list.top + u(20), { ...small, color: tokens.textLabel });
      if (activeKey === c.key) {
        ctx.fillStyle = hexToRgba(color, 0.12);
        ctx.fillRect(columnEnd(i) - cell + u(8), list.top + u(30), cell - u(4), row * n);
      }
    });
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= n; i++) {
      const y = list.top + u(30) + row * i;
      ctx.beginPath();
      ctx.moveTo(list.left, y);
      ctx.lineTo(columnEnd(3) + u(4), y);
      ctx.stroke();
    }
    now.forEach((m, i) => {
      const y = rowY(i) - row * 0.2;
      drawLabel(ctx, String(i + 1), list.left + u(12), y, { ...small, color: tokens.textLabel });
      [m.x.toFixed(2), m.y.toFixed(2), signed(m.vx, 0), signed(m.vy, 0)].forEach((text, c) =>
        drawLabel(ctx, text, columnEnd(c), y, { ...small, color: line === i ? tokens.textBright : tokens.textDim }));
    });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: GAS_LIST.span / GAS_LIST.rate });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n })}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("numbers"), value: `4 × ${n} = ${4 * n}`, guideKey: "numbers" },
            { label: t("time"), value: `${(playback.time * GAS_LIST.rate).toFixed(0)} ps`, guideKey: "time" },
            { label: t("energy"), value: `${(listEnergy(gas) * 1e21).toFixed(1)} × 10⁻²¹ J`, color: "var(--color-mint)", guideKey: "energy" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("molecules")} guideKey="molecules" value={n} min={1} max={GAS_LIST.max} step={1} onChange={setN} />
      </SceneControlGroup>
    </SceneShell>
  );
}
