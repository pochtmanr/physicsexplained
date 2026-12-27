"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { DEVICES, GRID, STATIONS, chainEnergies, type Device, type Station } from "@/lib/physics/thermodynamics/dictionary-m3-1";
import { ChoiceRow } from "./m14-choice-row";

const INPUT = 1000;
const ROWS = ["input", "station", "grid", "device"] as const;
const STATION_KEYS: readonly Station[] = ["coal", "combined", "hydro"];
const DEVICE_KEYS: readonly Device[] = ["motor", "heater", "lamp"];

/**
 * Dictionary figure (efficiency): 1000 J pass through a power station, the
 * grid and a device. Each stage keeps a share; the shares multiply.
 */
export function EfficiencyChainScene() {
  const t = useTranslations("scenes.efficiencyChain");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 350, minHeight: 270, initialWidth: 600, fullView: "fill" });
  const [station, setStation] = useState<Station>("coal");
  const [device, setDevice] = useState<Device>("motor");
  const stages = [STATIONS[station], GRID, DEVICES[device]];
  const energy = chainEnergies(INPUT, stages);
  const names = [t(station === "hydro" ? "inputWater" : "inputFuel"), t(`${station}Out`), t("gridOut"), t(`${device}Out`)];

  const u = (n: number) => n * tokens.scale;
  const left = u(14);
  const right = width - u(14);
  const top = u(8);
  const row = (height - top - u(8)) / ROWS.length;
  const barH = Math.min(row - u(28), u(52));
  const toW = (joules: number) => (joules / INPUT) * (right - left);
  const rowAt = (y: number) => Math.min(ROWS.length - 1, Math.max(0, Math.floor((y - top) / row)));
  const { activeKey } = useSceneHover(canvasRef, (_x, y) => (rowAt(y) === 0 ? "overall" : ROWS[rowAt(y)]));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    energy.forEach((joules, i) => {
      const y = top + i * row;
      const barY = y + u(22);
      const before = i === 0 ? joules : energy[i - 1];
      const strong = activeKey === ROWS[i] || (activeKey === "overall" && (i === 0 || i === 3));
      const w = toW(joules);
      ctx.fillStyle = hexToRgba(i === 3 ? tokens.mint : tokens.cyan, strong ? 0.85 : 0.6);
      ctx.fillRect(left, barY, Math.max(w, u(1.5)), barH);
      // What this stage lets go, hatched
      const lost = toW(before) - w;
      if (lost > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(left + w, barY, lost, barH);
        ctx.clip();
        ctx.fillStyle = hexToRgba(tokens.amber, strong ? 0.28 : 0.14);
        ctx.fillRect(left + w, barY, lost, barH);
        ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
        ctx.lineWidth = u(1);
        ctx.beginPath();
        for (let d = 0; d < lost + barH; d += u(8)) {
          ctx.moveTo(left + w + d, barY + barH);
          ctx.lineTo(left + w + d - barH, barY);
        }
        ctx.stroke();
        ctx.restore();
      }
      drawLabel(ctx, names[i], left, y + u(11), { bounds, color: tokens.textLabel, font: tokens.fontLabel, direction: "inherit" });
      drawLabel(ctx, `${joules.toFixed(0)} J`, right, y + u(11), { bounds, color: tokens.textBright, font: tokens.fontHud, align: "right" });
    });
  });

  const share = (eta: number) => `${Math.round(eta * 100)} %`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("station"), value: share(stages[0]), color: "var(--color-cyan)", guideKey: "station" },
              { label: t("grid"), value: share(stages[1]), color: "var(--color-cyan)", guideKey: "grid" },
              { label: t("device"), value: share(stages[2]), color: "var(--color-cyan)", guideKey: "device" },
              { label: t("overall"), value: `${((energy[3] / INPUT) * 100).toFixed(1)} %`, color: "var(--color-mint)", guideKey: "overall" },
              { label: t("lost"), value: `${(INPUT - energy[3]).toFixed(0)} J`, color: "var(--color-amber)", guideKey: "lost" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="pickStation" label={t("pickStation")} value={station} onChange={setStation} options={STATION_KEYS.map((key) => ({ key, label: t(key) }))} />
          <ChoiceRow guideKey="pickDevice" label={t("pickDevice")} value={device} onChange={setDevice} options={DEVICE_KEYS.map((key) => ({ key, label: t(key) }))} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
