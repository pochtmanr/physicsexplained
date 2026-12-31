"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { PLUG_GASES, PLUG_PRESSURES, PLUG_START, plugRun, type PlugGas } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";

const SECONDS = 7;
const DOTS = 44;
/** Ends of the thermometer, K. */
const [T_LOW, T_HIGH] = [240, 310];

const kelvin = (v: number) => `${v.toFixed(1)} K`;
const signed = (v: number, digits: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(digits)}`;

/**
 * Joule–Thomson effect, dictionary figure: one mole of real gas pressed
 * through a porous plug between two pistons, with the work of both and the
 * temperature behind the plug.
 */
export function PorousPlugScene() {
  const t = useTranslations("scenes.porousPlug");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 360, minHeight: 280, initialWidth: 620, fullView: "fill" });
  const [gas, setGas] = useState<PlugGas>("nitrogen");
  const [bar, setBar] = useState<number>(40);
  const r = plugRun(gas, bar);

  const u = (n: number) => n * tokens.scale;
  const axisY = height - u(34);
  const top = u(48);
  const bottom = axisY - u(48);
  const middle = (top + bottom) / 2;
  const narrow = Math.min(u(20), (bottom - top) / 4);
  const wide = (bottom - top) / 2;
  const [start, end] = [u(16), width - u(16)];
  const plugW = Math.min(u(34), width * 0.09);
  const plugX = start + (end - start) * 0.46;
  const inLength = plugX - start - u(12);
  const outLength = end - plugX - plugW - u(12);
  const tx = (k: number) => u(24) + ((k - T_LOW) / (T_HIGH - T_LOW)) * (width - u(48));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y > axisY - u(30)) return Math.abs(x - tx(r.out)) < u(12) ? "out" : "change";
    if (y < top - u(6) || y > bottom + u(6)) return null;
    if (x > plugX - u(4) && x < plugX + plugW + u(4)) return "energy";
    return x < plugX ? "pushedIn" : "pushedOut";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const done = Math.min(1, Math.max(0, time / SECONDS));
    const pistonIn = plugX - (1 - done) * inLength;
    const pistonOut = plugX + plugW + u(3) + done * outLength;

    // ---- The insulated tube, narrow before the plug and wide behind it ----
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.25);
    const wall = u(7);
    ctx.fillRect(start, middle - narrow - wall, plugX - start, wall);
    ctx.fillRect(start, middle + narrow, plugX - start, wall);
    ctx.fillRect(plugX, middle - wide - wall, end - plugX, wall);
    ctx.fillRect(plugX, middle + wide, end - plugX, wall);
    ctx.fillRect(plugX - wall, middle - wide - wall, wall, wide - narrow + wall);
    ctx.fillRect(plugX - wall, middle + narrow, wall, wide - narrow + wall);

    // ---- The gas ----
    ctx.fillStyle = hexToRgba(tokens.amber, on("pushedIn") ? 0.24 : 0.14);
    ctx.fillRect(pistonIn, middle - narrow, plugX - pistonIn, 2 * narrow);
    ctx.fillStyle = hexToRgba(r.change < 0 ? tokens.blue : tokens.red, on("pushedOut") ? 0.24 : 0.14);
    ctx.fillRect(plugX + plugW, middle - wide, pistonOut - plugX - plugW, 2 * wide);
    for (let i = 0; i < DOTS; i++) {
      const rank = (i + 0.5) / DOTS;
      // A fixed scatter across the tube, with a small shiver.
      const across = 2 * ((i * 0.618034) % 1) - 1;
      const shiver = 0.05 * Math.sin(9 * time + i * 2.4);
      if (rank > done) {
        dot(ctx, plugX - (rank - done) * inLength, middle + (across * 0.82 + shiver) * narrow, u(2), tokens.textBright);
      } else {
        dot(ctx, plugX + plugW + u(3) + (done - rank) * outLength, middle + (across * 0.86 + shiver) * wide, u(2), tokens.textBright);
      }
    }

    // ---- The plug ----
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(plugX, middle - wide, plugW, 2 * wide);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plugX, middle - wide, plugW, 2 * wide);
    ctx.clip();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.2);
    for (let y = middle - wide - plugW; y < middle + wide + plugW; y += u(7)) {
      strokeLine(ctx, plugX, y, plugX + plugW, y + plugW * 0.6);
      strokeLine(ctx, plugX, y + plugW * 0.6, plugX + plugW, y);
    }
    ctx.restore();
    ctx.strokeStyle = on("energy") ? tokens.cyan : tokens.textLabel;
    ctx.lineWidth = u(on("energy") ? 3 : 1.4);
    ctx.strokeRect(plugX, middle - wide, plugW, 2 * wide);

    // ---- Pistons ----
    ctx.fillStyle = tokens.textLabel;
    ctx.fillRect(pistonIn - u(6), middle - narrow, u(6), 2 * narrow);
    ctx.fillRect(pistonOut, middle - wide, u(6), 2 * wide);
    drawArrow(ctx, start - u(12), middle, Math.max(start - u(3), pistonIn - u(8)), middle, tokens.amber, u(on("pushedIn") ? 4 : 2.6), u(8));

    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" as const };
    drawLabel(ctx, `${bar} bar, ${PLUG_START} K`, start, u(14), { ...small, direction: "ltr", color: tokens.textBright });
    drawLabel(ctx, `1 bar, ${kelvin(r.out)}`, end, u(14), { ...small, direction: "ltr", align: "right", color: tokens.textBright });
    drawLabel(ctx, t("plug"), plugX + plugW / 2, top - wall - u(9), { ...small, align: "center", color: tokens.textLabel });

    // ---- Thermometer ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, tx(T_LOW), axisY, tx(T_HIGH), axisY);
    for (let k = T_LOW; k <= T_HIGH; k += 10) {
      const major = k % 20 === 0;
      strokeLine(ctx, tx(k), axisY, tx(k), axisY + u(major ? 5 : 3));
      if (major) drawLabel(ctx, `${k} K`, tx(k), axisY + u(15), { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center", margin: 1 });
    }
    const now = PLUG_START + r.change;
    ctx.strokeStyle = r.change < 0 ? tokens.blue : tokens.red;
    ctx.lineWidth = u(on("change") ? 6 : 4);
    strokeLine(ctx, tx(PLUG_START), axisY - u(9), tx(now), axisY - u(9));
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(tx(PLUG_START) - u(1.5), axisY - u(17), u(3), u(17));
    dot(ctx, tx(now), axisY - u(9), u(5), r.change < 0 ? tokens.blue : tokens.red);
    if (on("out")) drawFocusRing(ctx, tx(now), axisY - u(9), u(10), tokens.textBright, tokens.scale);
    drawLabel(ctx, `${signed(r.change, 1)} K`, Math.min(tx(now), tx(PLUG_START)) - u(12), axisY - u(12), { bounds, font: tokens.fontLabel, color: tokens.textBright, align: "right" });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: SECONDS });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} />
        <SceneReadout
          items={[
            { label: t("out"), value: kelvin(r.out), guideKey: "out" },
            { label: t("change"), value: `${signed(r.change, 1)} K`, color: r.change < 0 ? "var(--color-blue)" : "var(--color-red)", guideKey: "change" },
            { label: t("pushedIn"), value: `${r.pushedIn} J/mol`, color: "var(--color-amber)", guideKey: "pushedIn" },
            { label: t("pushedOut"), value: `${r.pushedOut} J/mol`, guideKey: "pushedOut" },
            { label: t("energy"), value: `${signed(r.energyChange, 0)} J/mol`, color: "var(--color-cyan)", guideKey: "energy" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="gas" label={t("gas")} options={PLUG_GASES.map((k) => ({ key: k, label: t(`gases.${k}`) }))} value={gas} onChange={setGas} />
        <SceneSlider label={t("pressure")} guideKey="pressure" value={bar} min={PLUG_PRESSURES[0]} max={PLUG_PRESSURES[PLUG_PRESSURES.length - 1]} step={5} onChange={setBar} display={`${bar} bar`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
