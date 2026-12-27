"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { vdwGas } from "@/lib/physics/thermodynamics/compressibility-isotherms";
import { diameterFromB, volumeShares } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { LINE_GASES, type LineGas } from "@/lib/physics/thermodynamics/gas-isobars";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell } from "./m33-kit";

const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };
const percent = (v: number) => `${v < 0.01 ? (100 * v).toFixed(2) : (100 * v).toFixed(1)}%`;
const litres = (v: number) => (v >= 10 ? `${v.toFixed(0)} L` : v >= 1 ? `${v.toFixed(1)} L` : `${v.toFixed(2)} L`);

/**
 * Van der Waals equation, dictionary figure: why the constant b is four times
 * the volume of the molecules. Two molecules at a chosen distance, the ball
 * the centre of one cannot enter, and what that costs a vessel.
 */
export function ExcludedVolumeScene() {
  const t = useTranslations("scenes.excludedVolume");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 400, minHeight: 310, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("nitrogen");
  const [distance, setDistance] = useState(1.6);
  const [volume, setVolume] = useState(0.25);
  const b = vdwGas(gas).b;
  const share = volumeShares(b, volume);
  const touching = distance <= 1.001;

  // ---- Layout: the pair above, the vessel as one bar below ----
  const u = (n: number) => n * tokens.scale;
  const barTop = height - u(58);
  const barHeight = u(18);
  const barLeft = u(12);
  const barWidth = width - u(24);
  const pairTop = u(30);
  const pairBottom = barTop - u(38);
  // Room for the ball (one diameter each way) and a second molecule 2 diameters off.
  const d = Math.min((pairBottom - pairTop) / 2, (width - u(24)) / 3.6);
  const ax = width / 2 - 0.75 * d;
  const ay = (pairTop + pairBottom) / 2;
  const bx = ax + distance * d;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y >= barTop - u(6) && y <= barTop + barHeight + u(6) && x >= barLeft && x <= barLeft + barWidth) {
      const f = (x - barLeft) / barWidth;
      return f <= share.own ? "own" : f <= share.lost ? "lost" : "free";
    }
    if (Math.hypot(x - bx, y - ay) <= d / 2) return "distance";
    if (Math.hypot(x - ax, y - ay) <= d / 2) return "diameter";
    return Math.hypot(x - ax, y - ay) <= d ? "lost" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const disc = (x: number, r: number) => {
      ctx.beginPath();
      ctx.arc(x, ay, r, 0, Math.PI * 2);
    };

    // ---- The ball closed to the other centre ----
    ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "lost" ? 0.26 : 0.13);
    disc(ax, d);
    ctx.fill();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "lost" ? 2.4 : 1.4);
    ctx.setLineDash([u(5), u(4)]);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [x, key] of [[ax, "diameter"], [bx, "distance"]] as const) {
      disc(x, d / 2);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === key ? 0.55 : 0.35);
      ctx.fill();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === key ? 3 : 1.8);
      ctx.stroke();
      disc(x, u(2.5));
      ctx.fillStyle = tokens.textBright;
      ctx.fill();
    }
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "distance" ? 2 : 1);
    strokeLine(ctx, ax, ay, bx, ay);
    drawLabel(ctx, t(touching ? "touching" : "closed"), width / 2, u(14), { ...text, color: tokens.magenta, align: "center" });

    // ---- The vessel ----
    drawLabel(ctx, t("vessel"), width / 2, barTop - u(16), { ...text, align: "center" });
    const parts = [
      { key: "own", from: 0, to: share.own, color: tokens.cyan, alpha: 0.75 },
      { key: "lost", from: share.own, to: share.lost, color: tokens.magenta, alpha: 0.4 },
      { key: "free", from: share.lost, to: 1, color: tokens.mint, alpha: 0.14 },
    ];
    for (const p of parts) {
      ctx.fillStyle = hexToRgba(p.color, Math.min(1, p.alpha + (activeKey === p.key ? 0.2 : 0)));
      ctx.fillRect(barLeft + p.from * barWidth, barTop, (p.to - p.from) * barWidth, barHeight);
    }
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(barLeft, barTop, barWidth, barHeight);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(2);
    const end = barLeft + share.lost * barWidth;
    strokeLine(ctx, end, barTop - u(4), end, barTop + barHeight + u(4));
    drawLabel(ctx, `nb = ${percent(share.lost)}`, barLeft, barTop + barHeight + u(16), { ...text, direction: undefined, color: tokens.magenta });
    drawLabel(ctx, `V − nb = ${percent(share.free)}`, barLeft + barWidth, barTop + barHeight + u(16), {
      ...text, direction: undefined, color: tokens.mint, align: "right",
    });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("diameter"), value: `${(diameterFromB(b) * 1e9).toFixed(2)} nm`, color: "var(--color-cyan)", guideKey: "diameter" },
            { label: t("own"), value: percent(share.own), color: "var(--color-cyan)", guideKey: "own" },
            { label: t("lost"), value: percent(share.lost), color: "var(--color-magenta)", guideKey: "lost" },
            { label: t("free"), value: percent(share.free), color: "var(--color-mint)", guideKey: "free" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("distance")} guideKey="distance" value={distance} min={1} max={2} step={0.01} onChange={setDistance} display={`${distance.toFixed(2)} d`} />
        <SceneSlider
          label={t("volume")} guideKey="volume" value={Math.log10(volume)} min={-1} max={1.4} step={0.01}
          onChange={(v) => setVolume(10 ** v)} display={litres(volume)}
        />
        <ChoiceRow guideKey="gas" label={t("gas")} options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
