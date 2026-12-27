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
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { ENGINE_COMPARISONS, carnotLimitOf, type EngineComparison } from "@/lib/physics/thermodynamics/carnot";

const percent = (fraction: number) => `${Math.round(fraction * 100)} %`;
/** Small limits need a decimal. */
const limitPercent = (fraction: number) => (fraction < 0.1 ? `${(fraction * 100).toFixed(1)} %` : percent(fraction));

/**
 * FIG.09c — real engines against 1 − T_c/T_h for the hottest and coldest
 * temperatures they work with. Dashed outline: the limit. Solid bar: the
 * efficiency. Muscle is not a heat engine and is drawn hatched.
 */
export function EngineEfficiencyBarsScene() {
  const t = useTranslations("scenes.engineEfficiencyBars");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 380,
    minHeight: 310,
    initialWidth: 600,
    fullView: "fill",
  });
  const [picked, setPicked] = useState<EngineComparison["id"]>("coal");
  const engine = ENGINE_COMPARISONS.find((c) => c.id === picked) ?? ENGINE_COMPARISONS[0];
  const limit = carnotLimitOf(engine);

  // ---- Layout: one row per machine, its name above its bar ----
  const u = (n: number) => n * tokens.scale;
  const left = u(16);
  const right = width - u(20);
  const top = u(8);
  const axisY = height - u(26);
  const row = (axisY - top) / ENGINE_COMPARISONS.length;
  const barH = Math.min(row - u(26), u(34));
  const toX = (fraction: number) => left + fraction * (right - left);
  const rowAt = (y: number) => {
    const i = Math.floor((y - top) / row);
    return i >= 0 && i < ENGINE_COMPARISONS.length ? i : -1;
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const i = rowAt(y);
    if (i < 0) return null;
    const c = ENGINE_COMPARISONS[i];
    if (y < top + i * row + u(20)) return "machine";
    const actual = toX(c.actualEfficiency);
    if (x <= actual) return "actual";
    return x <= toX(carnotLimitOf(c)) ? "limit" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      ctx.moveTo(toX(f), top);
      ctx.lineTo(toX(f), axisY);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(left, axisY);
    ctx.lineTo(right, axisY);
    ctx.stroke();
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      drawLabel(ctx, `${f * 100} %`, toX(f), axisY + u(13), { ...small, align: "center" });
    }

    ENGINE_COMPARISONS.forEach((c, i) => {
      const y = top + i * row;
      const barY = y + u(20);
      const chosen = c.id === picked;
      if (chosen) {
        ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "machine" ? 0.16 : 0.08);
        ctx.fillRect(left - u(8), y, right - left + u(16), row - u(2));
      }
      const color = c.isHeatEngine ? tokens.cyan : tokens.amber;
      const w = toX(c.actualEfficiency) - left;
      ctx.fillStyle = hexToRgba(color, (c.isHeatEngine ? 0.55 : 0.22) + (chosen && activeKey === "actual" ? 0.3 : 0));
      ctx.fillRect(left, barY, w, barH);
      if (!c.isHeatEngine) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(left, barY, w, barH);
        ctx.clip();
        ctx.strokeStyle = hexToRgba(color, 0.7);
        ctx.lineWidth = u(1);
        ctx.beginPath();
        for (let d = 0; d < w + barH; d += u(8)) {
          ctx.moveTo(left + d, barY + barH);
          ctx.lineTo(left + d - barH, barY);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = chosen && (activeKey === "limit" || activeKey === "share") ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(chosen && activeKey === "limit" ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(3)]);
      ctx.strokeRect(left, barY, toX(carnotLimitOf(c)) - left, barH);
      ctx.setLineDash([]);

      drawLabel(ctx, t(c.id), left, y + u(10), {
        bounds,
        color: chosen ? tokens.textBright : tokens.textLabel,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      drawLabel(ctx, `${percent(c.actualEfficiency)} / ${limitPercent(carnotLimitOf(c))}`, right, y + u(10), {
        ...small,
        color: chosen ? tokens.textBright : tokens.textLabel,
        align: "right",
      });
    });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height, cursor: "pointer" }}
            onClick={(e) => {
              const i = rowAt(e.clientY - e.currentTarget.getBoundingClientRect().top);
              if (i >= 0) setPicked(ENGINE_COMPARISONS[i].id);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("temperatures"), value: `${Math.round(engine.tHot)} K / ${Math.round(engine.tCold)} K`, guideKey: "temperatures" },
              { label: t("actual"), value: percent(engine.actualEfficiency), color: engine.isHeatEngine ? "var(--color-cyan)" : "var(--color-amber)", guideKey: "actual" },
              { label: t("limit"), value: limitPercent(limit), guideKey: "limit" },
              {
                label: t("share"),
                value: engine.isHeatEngine ? `${Math.round((engine.actualEfficiency / limit) * 100)} %` : <span dir="auto">{t("noLimit")}</span>,
                guideKey: "share",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="machine"
            label={t("machine")}
            options={ENGINE_COMPARISONS.map((c) => ({ key: c.id, label: t(c.id) }))}
            value={picked}
            onChange={setPicked}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
