"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OVERLAP_GASES, waveOverlap, type OverlapGas } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell } from "./m33-kit";
import { compact, kelvinText, lengthText } from "./m61-kit";

const GAS_NAMES = Object.keys(OVERLAP_GASES) as OverlapGas[];
/** Distance between neighbours on the screen at inline size, px. */
const PITCH = 58;
const LOG_T = [-8, 3] as const;

/**
 * Thermal de Broglie wavelength, dictionary figure: atoms at their mean
 * distance, each with a blur as wide as its thermal wavelength, to scale.
 */
export function WaveOverlapScene() {
  const t = useTranslations("scenes.waveOverlap");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52, maxHeight: 380, minHeight: 280, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<OverlapGas>("rubidium");
  const [logT, setLogT] = useState(Math.log10(OVERLAP_GASES.rubidium.T));
  const temperature = 10 ** logT;
  const { wavelength, spacing, ratio, crowding } = waveOverlap(gas, temperature);

  const u = (n: number) => n * tokens.scale;
  const pitch = u(PITCH);
  const area = { top: u(26), bottom: height - u(36) };
  const atoms = useMemo(() => {
    const rng = createRng(6404);
    const columns = Math.ceil(width / pitch) + 2;
    const rows = Math.ceil((area.bottom - area.top) / pitch) + 2;
    return Array.from({ length: columns * rows }, (_, i) => ({
      x: ((i % columns) - 0.5 + 0.5 * (rng() - 0.5)) * pitch,
      y: area.top + (Math.floor(i / columns) - 0.5 + 0.5 * (rng() - 0.5)) * pitch,
    }));
  }, [width, pitch, area.top, area.bottom]);

  const { activeKey } = useSceneHover(canvasRef, (x, y) =>
    y > area.bottom ? "spacing" : y < area.top ? null : atoms.some((a) => Math.hypot(a.x - x, a.y - y) < Math.max(u(8), (ratio * pitch) / 2)) ? "wavelength" : "spacing",
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const radius = (ratio * pitch) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, area.top, width, area.bottom - area.top);
    ctx.clip();
    // A blur far wider than the picture covers it evenly.
    if (radius > width) {
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.45);
      ctx.fillRect(0, area.top, width, area.bottom - area.top);
    } else {
      for (const a of atoms) {
        for (const part of [1, 0.75, 0.5, 0.25]) {
          ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "wavelength" ? 0.16 : 0.1);
          ctx.beginPath();
          ctx.arc(a.x, a.y, radius * part, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.fillStyle = tokens.textBright;
    for (const a of atoms) {
      ctx.beginPath();
      ctx.arc(a.x, a.y, u(1.8), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    drawLabel(ctx, t(crowding < 0.01 ? "apart" : crowding < 1 ? "close" : "merged"), u(6), u(12), { ...small, color: crowding < 0.01 ? tokens.textDim : tokens.amber, direction: "inherit" });
    // ---- Two rulers: the distance and the wavelength ----
    const y = height - u(14);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "spacing" ? 3 : 1.6);
    strokeLine(ctx, u(8), y, u(8) + pitch, y);
    strokeLine(ctx, u(8), y - u(4), u(8), y + u(4));
    strokeLine(ctx, u(8) + pitch, y - u(4), u(8) + pitch, y + u(4));
    drawLabel(ctx, `d = ${lengthText(spacing)}`, u(16) + pitch, y, { ...small, color: tokens.amber });
    drawLabel(ctx, `λ = ${lengthText(wavelength)}`, width - u(8), y, { ...small, color: tokens.cyan, align: "right" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("wavelength"), value: lengthText(wavelength), color: "var(--color-cyan)", guideKey: "wavelength" },
            { label: t("spacing"), value: lengthText(spacing), color: "var(--color-amber)", guideKey: "spacing" },
            { label: "nλ³", value: compact(crowding), guideKey: "crowding" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="gas"
          label={t("gas")}
          options={GAS_NAMES.map((key) => ({ key, label: t(`gases.${key}`) }))}
          value={gas}
          onChange={(key) => {
            setGas(key);
            setLogT(Math.log10(OVERLAP_GASES[key].T));
          }}
        />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={logT} min={LOG_T[0]} max={LOG_T[1]} step={0.01} onChange={setLogT} display={kelvinText(temperature)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
