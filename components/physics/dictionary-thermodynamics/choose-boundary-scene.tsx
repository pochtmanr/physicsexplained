"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { BOUNDARIES, HEATER_RIG, boundaryAccount, rigTemperature, type Boundary } from "@/lib/physics/thermodynamics/dictionary-m2-1";
import { signed, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";

const MINUTES_MAX = 10;
const E_TOP = HEATER_RIG.powerW * MINUTES_MAX * 60;
const BARS = ["heat", "work", "change"] as const;

/**
 * Dictionary figure (thermodynamic system): a battery warms water through a
 * heater. The reader moves the boundary, and the same joules are heat, work or
 * nothing at all.
 */
export function ChooseBoundaryScene() {
  const t = useTranslations("scenes.chooseBoundary");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 380, minHeight: 290, initialWidth: 600, fullView: "fill" });
  const [boundary, setBoundary] = useState<Boundary>("water");
  const [minutes, setMinutes] = useState(5);
  const { Q, W, deltaU } = boundaryAccount(boundary, minutes * 60);
  const value = { heat: Q, work: W === 0 ? 0 : -W, change: deltaU } as const;
  const color = { heat: tokens.amber, work: tokens.cyan, change: tokens.mint } as const;
  const name = { heat: "Q", work: "−W", change: "ΔU" } as const;

  // ---- Layout: the apparatus, and beside it the account ----
  const u = (n: number) => n * tokens.scale;
  const rigW = width * 0.56;
  const cup = { left: rigW * 0.46, right: rigW - u(16), top: height * 0.24, bottom: height - u(40) };
  const water = { top: cup.top + (cup.bottom - cup.top) * 0.2 };
  const heater = { x: (cup.left + cup.right) / 2, half: (cup.right - cup.left) * 0.2, y: cup.bottom - (cup.bottom - water.top) * 0.3, h: u(9) };
  const battery = { left: u(14), right: Math.max(u(48), rigW * 0.27), top: height * 0.46, bottom: height * 0.72 };
  const gx = rigW + u(34);
  const gw = width - gx - u(6);
  const gy = u(30);
  const gh = height - gy - u(38);
  const lane = gw / 3;
  const yOf = (J: number) => gy + gh - (J / E_TOP) * gh;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x >= gx && x <= gx + gw && y >= gy) return BARS[Math.min(2, Math.floor((x - gx) / lane))];
    if (x > cup.left && x < cup.right && y > water.top && y < cup.bottom) return "temperature";
    return x < rigW ? "boundary" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;

    // ---- Water in an insulated cup ----
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "temperature" ? 0.32 : 0.18);
    ctx.fillRect(cup.left, water.top, cup.right - cup.left, cup.bottom - water.top);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(5);
    ctx.beginPath();
    ctx.moveTo(cup.left - u(2), cup.top);
    ctx.lineTo(cup.left - u(2), cup.bottom + u(2));
    ctx.lineTo(cup.right + u(2), cup.bottom + u(2));
    ctx.lineTo(cup.right + u(2), cup.top);
    ctx.closePath();
    ctx.stroke();
    // Wires, over the rim of the cup, then battery and heater
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    const over = cup.top - u(14);
    const wire = (bx: number, hx: number, y: number) => {
      ctx.beginPath();
      ctx.moveTo(bx, battery.top);
      ctx.lineTo(bx, y);
      ctx.lineTo(hx, y);
      ctx.lineTo(hx, heater.y);
      ctx.stroke();
    };
    const bw = battery.right - battery.left;
    wire(battery.left + bw * 0.25, heater.x + heater.half * 0.7, over - u(6));
    wire(battery.left + bw * 0.75, heater.x - heater.half * 0.7, over);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.25);
    ctx.fillRect(battery.left, battery.top, bw, battery.bottom - battery.top);
    ctx.strokeRect(battery.left, battery.top, bw, battery.bottom - battery.top);
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(heater.x - heater.half, heater.y - heater.h / 2, heater.half * 2, heater.h);
    drawLabel(ctx, t("battery"), (battery.left + battery.right) / 2, battery.bottom + u(12), { ...small, align: "center", direction: "inherit" });

    // ---- The boundary ----
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "boundary" ? 3 : 2);
    ctx.setLineDash([u(6), u(4)]);
    if (boundary === "everything") {
      ctx.strokeRect(u(4), over - u(16), rigW - u(8), height - u(18) - (over - u(16)));
    } else {
      ctx.strokeRect(cup.left + u(4), water.top + u(3), cup.right - cup.left - u(8), cup.bottom - water.top - u(7));
      if (boundary === "water") ctx.strokeRect(heater.x - heater.half - u(5), heater.y - heater.h / 2 - u(5), heater.half * 2 + u(10), heater.h + u(10));
    }
    ctx.setLineDash([]);
    // What crosses it
    if (boundary === "water" && minutes > 0) {
      for (const dx of [-0.6, 0, 0.6]) {
        const x = heater.x + dx * heater.half;
        const y = heater.y - heater.h / 2 - u(3);
        drawArrow(ctx, x, y, x, y - u(16), tokens.amber, u(2), u(6));
      }
    }
    if (boundary === "heater" && minutes > 0) drawArrow(ctx, heater.x - heater.half * 0.7, water.top - u(10), heater.x - heater.half * 0.7, water.top + u(12), tokens.cyan, u(3), u(8));
    drawLabel(ctx, `${rigTemperature(minutes * 60).toFixed(1)} °C`, heater.x, heater.y + (cup.bottom - heater.y) * 0.62, { ...small, color: tokens.textBright, align: "center" });

    // ---- The account ----
    drawLabel(ctx, "E (kJ)", gx - u(28), u(11), small);
    ctx.lineWidth = 1;
    for (const kJ of [0, 6, 12, 18, 24]) {
      ctx.strokeStyle = kJ === 0 ? tokens.axes : tokens.grid;
      strokeLine(ctx, gx, yOf(kJ * 1000), gx + gw, yOf(kJ * 1000));
      drawLabel(ctx, String(kJ), gx - u(6), yOf(kJ * 1000), { ...small, align: "right" });
    }
    BARS.forEach((bar, i) => {
      const x = gx + lane * (i + 0.5);
      const on = activeKey === bar;
      if (value[bar] > 0) {
        ctx.fillStyle = hexToRgba(color[bar], on ? 0.85 : 0.6);
        ctx.fillRect(x - lane * 0.3, yOf(value[bar]), lane * 0.6, yOf(0) - yOf(value[bar]));
      }
      drawLabel(ctx, name[bar], x, gy + gh + u(13), { ...small, color: color[bar], align: "center" });
    });
  });

  const kJ = (J: number) => `${signed(J === 0 ? 0 : J / 1000, 1)} kJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heat"), value: kJ(Q), color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: kJ(W), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("change"), value: kJ(deltaU), color: "var(--color-mint)", guideKey: "change" },
              { label: t("temperature"), value: `${rigTemperature(minutes * 60).toFixed(1)} °C`, guideKey: "temperature" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="boundary" label={t("boundary")} value={boundary} onChange={setBoundary} options={BOUNDARIES.map((key) => ({ key, label: t(key) }))} />
          <SceneSlider label={t("time")} guideKey="time" value={minutes} min={0} max={MINUTES_MAX} step={0.5} onChange={setMinutes} display={`${minutes} min`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
