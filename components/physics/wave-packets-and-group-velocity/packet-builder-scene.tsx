"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  builderWaves,
  copyDistance,
  copyWidth,
  wavenumberSpread,
  type SpectrumShape,
} from "@/lib/physics/quantum/packet-figures";
import { sumComponents } from "@/lib/physics/quantum/wave-packet";
import { ChoiceRow } from "./choice-row";

// Lengths in nanometres, wavenumbers in 1/nm: an electron of wavelength 1 nm.
const K0 = 2 * Math.PI;
const X_MAX = 10;
const X_TICKS = [-10, -5, 0, 5, 10];
const K_MIN = 1;
const K_MAX = 11.6;
const K_TICKS = [2, 4, 6, 8, 10];
const MAX_WAVES = 31;

/** FIG.09a — a packet is a sum of waves. Static: every curve is the sum at one moment. */
export function PacketBuilderScene() {
  const t = useTranslations("scenes.packetBuilder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 460,
    minHeight: 430,
    initialWidth: 600,
    fullView: "fill",
  });
  const [count, setCount] = useState(7);
  const [sigmaK, setSigmaK] = useState(0.6);
  const [shape, setShape] = useState<SpectrumShape>("bell");

  const waves = useMemo(() => builderWaves(K0, sigmaK, count, shape), [sigmaK, count, shape]);
  const single = count === 1;
  const measured = useMemo(
    () => ({ sigmaX: copyWidth(waves), sigmaK: wavenumberSpread(waves), copies: copyDistance(waves) }),
    [waves],
  );

  // ── Layout. Wide: waves over sum, spectrum beside them. Narrow: a stack.
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(560);
  const pad = u(16);
  const title = u(24);
  const ticks = u(20);
  const colW = wide ? (width - 3 * pad) * 0.64 : width - 2 * pad;
  const free = height - (wide ? 2 * title + ticks : 3 * title + 2 * ticks) - u(4);
  const wavesBox = { x: pad, y: title, w: colW, h: free * (wide ? 0.36 : 0.28) };
  const sumBox = { x: pad, y: wavesBox.y + wavesBox.h + title, w: colW, h: free * (wide ? 0.64 : 0.42) };
  const specBox = wide
    ? { x: 2 * pad + colW, y: title, w: width - 3 * pad - colW, h: height - title - ticks - u(4) }
    : { x: pad, y: sumBox.y + sumBox.h + ticks + title, w: colW, h: free * 0.3 };
  const xPx = (x: number) => sumBox.x + ((x + X_MAX) / (2 * X_MAX)) * sumBox.w;
  const kPx = (k: number) => specBox.x + ((k - K_MIN) / (K_MAX - K_MIN)) * specBox.w;

  const inside = (b: { x: number; y: number; w: number; h: number }, x: number, y: number) =>
    x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (inside(wavesBox, px, py)) return "count";
    if (inside(specBox, px, py)) return "sigmaK";
    if (!inside(sumBox, px, py) || single) return null;
    const x = Math.abs(px - xPx(0)) / (xPx(1) - xPx(0));
    if (x <= measured.sigmaX) return "sigmaX";
    return Math.abs(x - measured.copies) < Math.min(measured.copies / 2, 1.5) ? "copies" : null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale };
    const heading = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };

    // ── The waves, one row each: a sample when there are too many to read.
    const peak = Math.max(...waves.map((w) => w.amplitude));
    const visible = waves.filter((w) => w.amplitude > 0.02 * peak);
    const rows = Math.min(visible.length, Math.max(3, Math.floor(wavesBox.h / u(12))), 9);
    const shown = Array.from({ length: rows }, (_, i) => visible[rows === 1 ? 0 : Math.round((i * (visible.length - 1)) / (rows - 1))]);
    const rowH = Math.min(wavesBox.h / rows, u(40));
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(key === "count" ? 1.8 : 1.1);
    shown.forEach((w, i) => {
      const y0 = wavesBox.y + wavesBox.h / 2 + (i - (rows - 1) / 2) * rowH;
      const amp = (rowH * 0.42 * w.amplitude) / peak;
      ctx.beginPath();
      for (let px = 0; px <= wavesBox.w; px++) {
        const y = y0 - amp * Math.cos(w.k * ((px / wavesBox.w) * 2 * X_MAX - X_MAX));
        if (px === 0) ctx.moveTo(wavesBox.x, y);
        else ctx.lineTo(wavesBox.x + px, y);
      }
      ctx.stroke();
    });

    // The place where every wave has a crest.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(xPx(0), wavesBox.y);
    ctx.lineTo(xPx(0), wavesBox.y + wavesBox.h);
    ctx.stroke();
    ctx.setLineDash([]);

    // ── The sum, inside its envelope.
    const mid = sumBox.y + sumBox.h / 2;
    const amp = sumBox.h / 2 - u(21);
    ctx.strokeStyle = tokens.grid;
    ctx.beginPath();
    for (const x of X_TICKS) {
      ctx.moveTo(xPx(x), sumBox.y);
      ctx.lineTo(xPx(x), sumBox.y + sumBox.h);
    }
    ctx.moveTo(sumBox.x, mid);
    ctx.lineTo(sumBox.x + sumBox.w, mid);
    ctx.stroke();
    const n = Math.ceil(sumBox.w * 1.5);
    const values = Array.from({ length: n + 1 }, (_, i) => sumComponents((i / n) * 2 * X_MAX - X_MAX, waves));
    const trace = (value: (v: { re: number; envelope: number }) => number) => {
      ctx.beginPath();
      values.forEach((v, i) => {
        const px = sumBox.x + (i / n) * sumBox.w;
        if (i === 0) ctx.moveTo(px, mid - amp * value(v));
        else ctx.lineTo(px, mid - amp * value(v));
      });
      ctx.stroke();
    };
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(key === "copies" ? 2.5 : 1.5);
    trace((v) => v.envelope);
    trace((v) => -v.envelope);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.6);
    trace((v) => v.re);

    const bracket = (x0: number, x1: number, y: number, color: string, on: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 3 : 1.8);
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      ctx.moveTo(x0, y - u(4));
      ctx.lineTo(x0, y + u(4));
      ctx.moveTo(x1, y - u(4));
      ctx.lineTo(x1, y + u(4));
      ctx.stroke();
    };
    if (!single) {
      const base = sumBox.y + sumBox.h;
      const s = measured.sigmaX;
      bracket(xPx(-s), xPx(s), base - u(15), tokens.amber, key === "sigmaX" || key === "product");
      drawLabel(ctx, "2σₓ", xPx(0), base - u(4), { ...small, color: tokens.amber, align: "center", plate: tokens.bg });
      if (measured.copies < X_MAX - 1)
        for (const side of [-1, 1])
          drawLabel(ctx, t("copy"), xPx(side * measured.copies), sumBox.y + u(8), {
            ...small,
            color: key === "copies" ? tokens.textBright : tokens.textLabel,
            align: "center",
            plate: tokens.bg,
            direction: "inherit",
          });
    }

    // ── The spectrum: one bar per wave.
    const floor = specBox.y + specBox.h;
    const barH = specBox.h - u(28);
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(specBox.x, floor);
    ctx.lineTo(specBox.x + specBox.w, floor);
    ctx.stroke();
    const pointer = hover.pointer;
    const nearest =
      pointer && inside(specBox, pointer.x, pointer.y)
        ? waves.reduce((a, b) => (Math.abs(kPx(b.k) - pointer.x) < Math.abs(kPx(a.k) - pointer.x) ? b : a))
        : null;
    for (const w of waves) {
      const h = (barH * w.amplitude) / peak;
      ctx.strokeStyle = nearest && nearest !== w ? hexToRgba(tokens.magenta, 0.4) : tokens.magenta;
      ctx.lineWidth = u(count > 20 ? 1.5 : 2);
      ctx.beginPath();
      ctx.moveTo(kPx(w.k), floor);
      ctx.lineTo(kPx(w.k), floor - h);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.arc(kPx(w.k), floor - h, u(count > 20 ? 2 : 2.6), 0, Math.PI * 2);
      ctx.fill();
    }
    if (!single) {
      bracket(kPx(K0 - measured.sigmaK), kPx(K0 + measured.sigmaK), specBox.y + u(16), tokens.magenta, key === "sigmaK" || key === "spread" || key === "product");
      drawLabel(ctx, "2σₖ", kPx(K0), specBox.y + u(5), { ...small, color: tokens.magenta, align: "center" });
    }

    // ── Titles and numbers.
    drawLabel(ctx, rows < count ? t("wavesSome", { shown: rows, count }) : t("waves"), wavesBox.x, u(12), heading);
    drawLabel(ctx, t("sum"), sumBox.x, sumBox.y - u(12), heading);
    drawLabel(ctx, t("spectrum"), specBox.x, specBox.y - u(12), heading);
    for (const x of X_TICKS)
      drawLabel(ctx, String(x).replace("-", "−"), xPx(x), sumBox.y + sumBox.h + u(12), { ...small, color: tokens.textLabel, align: "center" });
    for (const k of K_TICKS)
      drawLabel(ctx, String(k), kPx(k), floor + u(10), { ...small, color: tokens.textLabel, align: "center" });
    if (nearest)
      drawLabel(ctx, `k = ${nearest.k.toFixed(2)}, λ = ${(K0 / nearest.k).toFixed(2)} nm`, kPx(nearest.k), floor - u(10), {
        ...small,
        color: tokens.textBright,
        align: "center",
        plate: tokens.bg1,
      });
  });

  const nm = (v: number) => `${v.toFixed(2)} nm`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "σₓ", value: single ? "∞" : nm(measured.sigmaX), color: "var(--color-amber)", guideKey: "sigmaX" },
              { label: "σₖ", value: `${measured.sigmaK.toFixed(2)} nm⁻¹`, color: "var(--color-magenta)", guideKey: "sigmaK" },
              { label: "σₓ·σₖ", value: single ? "–" : (measured.sigmaX * measured.sigmaK).toFixed(2), guideKey: "product" },
              { label: t("copies"), value: single ? "–" : `${measured.copies.toFixed(1)} nm`, guideKey: "copies" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("count")} guideKey="count" value={count} min={1} max={MAX_WAVES} step={1} onChange={setCount} display={String(count)} />
          <SceneSlider
            label={t("spread")}
            guideKey="spread"
            value={sigmaK}
            min={0.3}
            max={1.2}
            step={0.05}
            onChange={setSigmaK}
            display={`${sigmaK.toFixed(2)} nm⁻¹`}
          />
          <ChoiceRow
            guideKey="shape"
            value={shape}
            onChange={setShape}
            options={[
              { id: "bell", label: t("bell") },
              { id: "equal", label: t("equal") },
            ]}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
