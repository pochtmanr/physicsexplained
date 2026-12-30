"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { stateProduct } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";

/**
 * Partition function, dictionary figure: two independent parts. The terms of
 * one lie along the bottom, those of the other up the side. Every pair of
 * states is a rectangle whose area is its term, so the areas add up to the
 * product of the two sums.
 */
export function StateProductScene() {
  const t = useTranslations("scenes.stateProduct");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 230, initialWidth: 640, fullView: "fill",
  });
  const [temperature, setTemperature] = useState(300);
  const [gapA, setGapA] = useState(25);
  const [gapB, setGapB] = useState(40);
  const { a, b, zA, zB, pairs } = stateProduct(gapA, gapB, temperature);

  // ---- Layout: one scale for both directions, so that areas are true ----
  const u = (n: number) => n * tokens.scale;
  const left = u(34);
  const bottom = height - u(42);
  const unit = Math.min((width - left - u(14)) / 4.1, (bottom - u(28)) / 2.05);
  const edgesB = b.reduce<number[]>((e, w) => [...e, e[e.length - 1] + w], [0]);
  const edgesA = a.reduce<number[]>((e, w) => [...e, e[e.length - 1] + w], [0]);
  const X = (v: number) => left + v * unit;
  const Y = (v: number) => bottom - v * unit;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(8) && y > Y(zA) && y < bottom) return "zA";
    if (y > bottom + u(4) && x > left && x < X(zB)) return "zB";
    return x >= left && x <= X(zB) && y <= bottom && y >= Y(zA) ? "pairs" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;

    // The room that is filled when every factor is 1.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeRect(X(0), Y(2), 4 * unit, 2 * unit);
    ctx.setLineDash([]);

    a.forEach((wa, i) =>
      b.forEach((wb, j) => {
        const x = X(edgesB[j]);
        const y = Y(edgesA[i + 1]);
        const w = wb * unit;
        const h = wa * unit;
        const here = pointer && pointer.x >= x && pointer.x < x + w && pointer.y >= y && pointer.y < y + h;
        ctx.fillStyle = hexToRgba(tokens.mint, here || activeKey === "pairs" ? 0.5 : (i + j) % 2 ? 0.2 : 0.34);
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = tokens.bg;
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, w, h);
        const text = (wa * wb).toFixed(2);
        if (w > u(34) && h > u(16)) {
          drawLabel(ctx, text, x + w / 2, y + h / 2, { ...small, color: tokens.textBright, align: "center" });
        }
      }),
    );

    // The terms of each part along its own axis.
    ctx.lineCap = "butt";
    b.forEach((wb, j) => {
      ctx.strokeStyle = hexToRgba(tokens.cyan, j % 2 ? 0.5 : 1);
      ctx.lineWidth = u(activeKey === "zB" || activeKey === "gapB" ? 7 : 5);
      strokeLine(ctx, X(edgesB[j]), bottom + u(5), X(edgesB[j + 1]), bottom + u(5));
      if (wb * unit > u(34)) drawLabel(ctx, wb.toFixed(2), X(edgesB[j] + wb / 2), bottom + u(18), { ...small, align: "center" });
    });
    a.forEach((wa, i) => {
      ctx.strokeStyle = hexToRgba(tokens.amber, i % 2 ? 0.5 : 1);
      ctx.lineWidth = u(activeKey === "zA" || activeKey === "gapA" ? 7 : 5);
      strokeLine(ctx, left - u(5), Y(edgesA[i]), left - u(5), Y(edgesA[i + 1]));
      if (wa * unit > u(14)) drawLabel(ctx, wa.toFixed(2), left - u(9), Y(edgesA[i] + wa / 2), { ...small, align: "right", margin: 0 });
    });
    drawLabel(ctx, t("axisB"), left, bottom + u(33), { ...small, color: tokens.cyan, direction: "inherit" });
    drawLabel(ctx, t("axisA"), u(4), Math.max(u(10), Y(2) - u(13)), { ...small, color: tokens.amber, direction: "inherit" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("zA"), value: zA.toFixed(3), color: "var(--color-amber)", guideKey: "zA" },
            { label: t("zB"), value: zB.toFixed(3), color: "var(--color-cyan)", guideKey: "zB" },
            { label: t("product"), value: (zA * zB).toFixed(3), guideKey: "product" },
            { label: t("pairs"), value: pairs.toFixed(3), color: "var(--color-mint)", guideKey: "pairs" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={50} max={2000} step={10} onChange={setTemperature} display={`${temperature} K`} />
        <SceneSlider label={t("gapA")} guideKey="gapA" value={gapA} min={5} max={100} step={5} onChange={setGapA} display={`${gapA} meV`} />
        <SceneSlider label={t("gapB")} guideKey="gapB" value={gapB} min={5} max={100} step={5} onChange={setGapB} display={`${gapB} meV`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
