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
import { overlapState } from "@/lib/physics/thermodynamics/bose-condensation";
import { createRng, shuffled } from "@/lib/physics/thermodynamics/random";

/** Length of the slice of gas shown, m. */
const SLICE = 4e-6;
/** Most atoms on the slice, at the smallest spacing. */
const MOST = 20;

/** Places (in units of the spacing), phases and the order in which packets leave, once for all settings. */
const ROW = (() => {
  const rng = createRng(3101);
  const atoms = Array.from({ length: MOST }, (_, i) => ({ at: i + 0.5 + 0.5 * (rng() - 0.5), phase: 2 * Math.PI * rng() }));
  const rank = Array.from({ length: MOST }, () => 0);
  shuffled(rng, atoms.map((_, i) => i)).forEach((atom, place) => (rank[atom] = place));
  return atoms.map((a, i) => ({ ...a, rank: rank[i] }));
})();

const length = (metres: number) => `${Math.round(metres * 1e9)} nm`;
const nanokelvin = (T: number) =>
  T >= 0.9995e-6 ? `${(T * 1e6).toPrecision(2)} µK` : `${Math.round(T * 1e9)} nK`;

/**
 * FIG.31a — a row of rubidium atoms, each drawn as a wave packet one thermal
 * wavelength wide. Below the critical temperature of a gas of this density a
 * share of them leaves its packets for the one wave of the lowest state.
 */
export function DeBroglieOverlapScene() {
  const t = useTranslations("scenes.deBroglieOverlap");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 420, minHeight: 340, fullView: "fill" });
  const [logT, setLogT] = useState(-6.4);
  const [spacingNm, setSpacingNm] = useState(400);
  const T = 10 ** logT;
  const spacing = spacingNm * 1e-9;
  const { wavelength, degeneracy, Tc, condensed } = overlapState(T, spacing);

  // ---- Layout: two bands of waves and two rulers ----
  const u = (n: number) => n * tokens.scale;
  const left = u(10);
  const right = width - u(10);
  const scaleX = (right - left) / SLICE;
  const free = height - u(24 + 24 + 52);
  const upper = { top: u(24), height: free * 0.6 };
  const lower = { top: u(24) + free * 0.6 + u(24), height: free * 0.4 };
  const rulerY = [height - u(36), height - u(14)] as const;

  const packets = useMemo(() => {
    const row = ROW.slice(0, Math.round(SLICE / spacing));
    const gone = Math.round(condensed * row.length);
    // Ranks within this row decide who has joined the shared wave.
    const order = [...row].sort((a, b) => a.rank - b.rank).slice(0, gone);
    return row.map((a) => ({ ...a, joined: order.includes(a) }));
  }, [spacing, condensed]);

  const { activeKey } = useSceneHover(canvasRef, (_, y) => {
    if (y > (rulerY[0] + rulerY[1]) / 2) return "spacing";
    if (y > lower.top + lower.height + u(4)) return "wavelength";
    if (y > lower.top - u(18)) return "condensed";
    return y > upper.top ? "wavelength" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const prose = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" } as const;
    const stroke = (points: (x: number) => number, from: number, to: number) => {
      ctx.beginPath();
      for (let x = from; x <= to; x += 0.5) {
        if (x === from) ctx.moveTo(x, points(x));
        else ctx.lineTo(x, points(x));
      }
      ctx.stroke();
    };

    // ---- One packet for each atom that is still on its own ----
    const middle = upper.top + upper.height / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, upper.top, right - left, upper.height);
    ctx.clip();
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, middle);
    ctx.lineTo(right, middle);
    ctx.stroke();
    const lambda = wavelength * scaleX;
    for (const p of packets) {
      const x0 = left + p.at * spacing * scaleX;
      if (!p.joined) {
        // The envelope falls to half its height half a wavelength from the middle.
        const envelope = (x: number) => 0.44 * upper.height * 2 ** -(((x - x0) / (lambda / 2)) ** 2);
        const from = Math.max(left, x0 - 1.6 * lambda);
        const to = Math.min(right, x0 + 1.6 * lambda);
        ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "wavelength" ? 0.22 : 0.13);
        ctx.beginPath();
        for (let x = from; x <= to; x += 1) ctx.lineTo(x, middle - envelope(x));
        for (let x = to; x >= from; x -= 1) ctx.lineTo(x, middle + envelope(x));
        ctx.fill();
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.25);
        stroke((x) => middle - envelope(x) * Math.cos((2 * Math.PI * (x - x0)) / lambda + p.phase), from, to);
      }
      ctx.fillStyle = p.joined ? tokens.mint : tokens.textBright;
      ctx.beginPath();
      ctx.arc(x0, middle, u(2.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    drawLabel(ctx, t("own"), left, u(12), prose);

    // ---- The lowest state: one wave across the whole box ----
    const base = lower.top + lower.height;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(left, lower.top, right - left, lower.height);
    const wave = (x: number) => base - Math.sqrt(condensed) * 0.9 * lower.height * Math.sin((Math.PI * (x - left)) / (right - left));
    if (condensed > 0) {
      ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "condensed" ? 0.35 : 0.2);
      ctx.beginPath();
      ctx.moveTo(left, base);
      for (let x = left; x <= right; x += 1) ctx.lineTo(x, wave(x));
      ctx.lineTo(right, base);
      ctx.fill();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "condensed" ? 3 : 2);
      stroke(wave, left, right);
    }
    drawLabel(ctx, t("shared"), left, lower.top - u(11), prose);

    // ---- Rulers, on the scale of the picture ----
    const ruler = (y: number, metres: number, color: string, text: string, on: boolean) => {
      const end = left + metres * scaleX;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 3 : 1.75);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(end, y);
      ctx.moveTo(left, y - u(4));
      ctx.lineTo(left, y + u(4));
      ctx.moveTo(end, y - u(4));
      ctx.lineTo(end, y + u(4));
      ctx.stroke();
      drawLabel(ctx, text, end + u(8), y, { bounds, color, font: tokens.fontHudSmall });
    };
    ruler(rulerY[0], wavelength, tokens.cyan, `λ = ${length(wavelength)}`, activeKey === "wavelength");
    ruler(rulerY[1], spacing, tokens.amber, `d = ${length(spacing)}`, activeKey === "spacing");
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { wavelength: length(wavelength), spacing: length(spacing), share: Math.round(condensed * 100) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("wavelength"), value: length(wavelength), color: "var(--color-cyan)", guideKey: "wavelength" },
              { label: "nλ³", value: degeneracy < 0.01 ? degeneracy.toFixed(4) : degeneracy < 9.95 ? degeneracy.toFixed(2) : degeneracy.toFixed(0), guideKey: "degeneracy" },
              { label: t("critical"), value: nanokelvin(Tc), guideKey: "critical" },
              { label: t("condensed"), value: `${Math.round(condensed * 100)} %`, color: "var(--color-mint)", guideKey: "condensed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("temperature")} guideKey="temperature" value={logT} min={-7.7} max={-5} step={0.01} onChange={setLogT} display={nanokelvin(T)} />
          <SceneSlider label={t("spacing")} guideKey="spacing" value={spacingNm} min={200} max={800} step={10} onChange={setSpacingNm} display={`${spacingNm} nm`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
