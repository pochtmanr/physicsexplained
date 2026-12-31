"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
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
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  BOX_K,
  CONDENSING_C,
  EVAPORATING_C,
  KITCHEN_K,
  REFRIGERANTS,
  REFRIGERANT_IMPACT,
  compressionCycle,
  type RefrigerantKey,
} from "@/lib/physics/thermodynamics/refrigerants";
import { fridgeCOPCarnot } from "@/lib/physics/thermodynamics/refrigeration";

const LAP_SECONDS = 10;
const TRACERS = 16;

const celsius = (c: number) => `${Math.round(c) < 0 ? "−" : ""}${Math.abs(Math.round(c))} °C`;
const bar = (p: number) => `${p.toFixed(p < 10 ? 2 : 1)} bar`;
const warming = (g: number) => (g === 0 ? "0" : g < 1 ? "< 1" : g.toLocaleString("en-US"));

/**
 * FIG.28b — the circuit of a refrigerator with a real refrigerant in it. The
 * filled part of the pipe is the share of the mass that is liquid. Heat and
 * work arrows are as thick as the energy they carry per kilogram.
 */
export function VapourCompressionScene() {
  const t = useTranslations("scenes.vapourCompression");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [fluid, setFluid] = useState<RefrigerantKey>("isobutane");
  const [cold, setCold] = useState<number>(-25);
  const [hot, setHot] = useState<number>(40);

  const r = compressionCycle(fluid, cold, hot);
  const limit = fridgeCOPCarnot(KITCHEN_K, BOX_K);
  const impact = REFRIGERANT_IMPACT[fluid];

  // ---- Layout: condenser on top, evaporator below, compressor at the end side ----
  const u = (n: number) => n * tokens.scale;
  const pipe = u(8);
  const top = u(56);
  const bottom = height - u(56);
  const loopW = Math.min(width - u(44), (bottom - top) * 2.6);
  const left = (width - loopW) / 2;
  const right = left + loopW;
  const middle = (top + bottom) / 2;
  const boxTop = bottom - u(48);

  const side = bottom - top;
  const lap = 2 * (loopW + side);
  /** Point a distance d along the circuit from the end of the evaporator: up, across, down, back. */
  const along = (d: number) => {
    const s = ((d % lap) + lap) % lap;
    if (s < side) return { x: right, y: bottom - s };
    if (s < side + loopW) return { x: right - (s - side), y: top };
    if (s < 2 * side + loopW) return { x: left, y: top + (s - side - loopW) };
    return { x: left + (s - 2 * side - loopW), y: bottom };
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - right, y - middle) < u(24)) return "work";
    if (Math.hypot(x - left, y - middle) < u(18)) return "flash";
    if (x < left - u(12) || x > right + u(12)) return null;
    if (Math.abs(y - top) < u(12) || y < top) return Math.abs(x - right) < u(60) && y > top - u(12) ? "discharge" : "heatOut";
    if (Math.abs(y - bottom) < u(12) || y > bottom) return "heatIn";
    if (Math.abs(x - right) < u(80) && y < middle - u(24)) return "discharge";
    if (y > boxTop || y < middle - u(24)) return "pressures";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);

    // Cold box around the evaporator.
    ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.fillRect(left - u(18), boxTop, loopW + u(36), height - u(3) - boxTop);
    ctx.strokeRect(left - u(18), boxTop, loopW + u(36), height - u(3) - boxTop);

    // Pipes: vapour tint everywhere, then the liquid share.
    const liquid = hexToRgba(tokens.blue, 0.75);
    const vapour = hexToRgba(tokens.textDim, 0.18);
    ctx.fillStyle = tokens.bg;
    const shell = [
      [left - pipe, top - pipe, loopW + 2 * pipe, 2 * pipe],
      [left - pipe, bottom - pipe, loopW + 2 * pipe, 2 * pipe],
      [left - pipe, top, 2 * pipe, side],
      [right - pipe, top, 2 * pipe, side],
    ] as const;
    for (const s of shell) ctx.fillRect(...s);
    ctx.fillStyle = vapour;
    for (const s of shell) ctx.fillRect(...s);
    ctx.fillStyle = liquid;
    // Condenser: vapour at the compressor's end, all liquid at the other.
    ctx.beginPath();
    ctx.moveTo(right - pipe, top + pipe);
    ctx.lineTo(left - pipe, top + pipe);
    ctx.lineTo(left - pipe, top - pipe);
    ctx.closePath();
    ctx.fill();
    // Liquid line down to the throttle; after it, part has flashed into vapour.
    const wet = 2 * pipe * (1 - r.flash);
    ctx.fillRect(left - pipe, top + pipe, 2 * pipe, middle - top - pipe);
    ctx.fillRect(left - pipe, middle, wet, bottom + pipe - wet - middle);
    // Evaporator: what is left boils away.
    ctx.beginPath();
    ctx.moveTo(left - pipe, bottom + pipe);
    ctx.lineTo(left - pipe, bottom + pipe - wet);
    ctx.lineTo(right - pipe, bottom + pipe);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.2);
    ctx.strokeRect(left - pipe, top - pipe, loopW + 2 * pipe, side + 2 * pipe);
    ctx.strokeRect(left + pipe, top + pipe, loopW - 2 * pipe, side - 2 * pipe);

    // Specks carried round the circuit.
    for (let i = 0; i < TRACERS; i++) {
      const p = along(lap * (i / TRACERS + time / LAP_SECONDS));
      dot(ctx, p.x, p.y, u(2.6), tokens.textBright);
    }

    // Compressor and throttle.
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("work") ? 4 : 2.5);
    ctx.beginPath();
    ctx.arc(right, middle, u(15), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(right - u(7), middle + u(6));
    ctx.lineTo(right, middle - u(7));
    ctx.lineTo(right + u(7), middle + u(6));
    ctx.closePath();
    ctx.fillStyle = tokens.amber;
    ctx.fill();
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("flash") ? 3 : 1.8);
    ctx.beginPath();
    ctx.moveTo(left - u(11), middle - u(11));
    ctx.lineTo(left + u(11), middle - u(11));
    ctx.lineTo(left - u(11), middle + u(11));
    ctx.lineTo(left + u(11), middle + u(11));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Energy arrows: thickness in proportion to the energy per kilogram.
    const thick = (q: number) => Math.max(u(1.5), (u(9) * q) / r.heatOut);
    const cx = (left + right) / 2;
    drawArrow(ctx, cx, top - pipe - u(2), cx, top - pipe - u(25), tokens.red, thick(r.heatOut) + u(on("heatOut") ? 2 : 0), u(13));
    drawArrow(ctx, cx, bottom + pipe + u(25), cx, bottom + pipe + u(3), tokens.blue, thick(r.heatIn) + u(on("heatIn") ? 2 : 0), u(12));
    drawArrow(ctx, right - u(62), middle, right - u(18), middle, tokens.amber, thick(r.work) + u(on("work") ? 2 : 0), u(11));

    const text = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };
    const kJ = (q: number) => `${Math.round(q)} kJ/kg`;
    drawLabel(ctx, kJ(r.heatOut), cx + u(14), top - pipe - u(16), { ...text, plate: undefined });
    drawLabel(ctx, kJ(r.heatIn), cx + u(14), bottom + pipe + u(15), { ...text, plate: undefined });
    drawLabel(ctx, t("kitchen"), cx - u(14), top - pipe - u(16), { ...small, align: "right", direction: "inherit" });
    drawLabel(ctx, t("box"), cx - u(14), bottom + pipe + u(15), { ...small, align: "right", direction: "inherit" });

    // States at the four corners: temperature over pressure.
    const strongP = on("pressures") ? tokens.textBright : tokens.textLabel;
    const corner = (x: number, y: number, align: "left" | "right", a: string, p: number, key: string) => {
      drawLabel(ctx, a, x, y - u(8), { ...text, plate: undefined, align, color: on(key) ? tokens.amber : tokens.textBright });
      drawLabel(ctx, bar(p), x, y + u(8), { ...small, align, color: strongP });
    };
    const inL = left + pipe + u(8);
    const inR = right - pipe - u(8);
    corner(inR, bottom - pipe - u(20), "right", `1 · ${celsius(cold)}`, r.lowPressure, "cold");
    corner(inR, top + pipe + u(20), "right", `2 · ${celsius(r.dischargeC)}`, r.highPressure, "discharge");
    corner(inL, top + pipe + u(20), "left", `3 · ${celsius(hot)}`, r.highPressure, "hot");
    corner(inL, bottom - pipe - u(20), "left", `4 · ${celsius(cold)}`, r.lowPressure, "cold");

    // Names of the parts around the middle of the circuit.
    drawLabel(ctx, t("throttle"), left + u(18), middle, { ...small, direction: "inherit" });
    drawLabel(ctx, kJ(r.work), right - u(22), middle + u(17), { ...text, plate: undefined, align: "right" });
    if (on("flash")) drawFocusRing(ctx, left, middle, u(20), tokens.textBright, tokens.scale);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: LAP_SECONDS });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("heatIn"), value: `${r.heatIn.toFixed(0)} kJ/kg`, color: "var(--color-blue)", guideKey: "heatIn" },
              { label: t("work"), value: `${r.work.toFixed(0)} kJ/kg`, color: "var(--color-amber)", guideKey: "work" },
              { label: t("heatOut"), value: `${r.heatOut.toFixed(0)} kJ/kg`, color: "var(--color-red)", guideKey: "heatOut" },
              { label: t("cop"), value: r.cop.toFixed(2), guideKey: "cop" },
              { label: t("share"), value: `${Math.round((100 * r.cop) / limit)} %`, guideKey: "share" },
              { label: t("pressures"), value: `${bar(r.lowPressure)} / ${bar(r.highPressure)}`, guideKey: "pressures" },
              { label: t("discharge"), value: celsius(r.dischargeC), guideKey: "discharge" },
              { label: t("flash"), value: `${Math.round(100 * r.flash)} %`, guideKey: "flash" },
              { label: t("gwp"), value: warming(impact.gwp), guideKey: "gwp" },
              { label: t("ozone"), value: String(impact.ozone), guideKey: "ozone" },
              { label: t("hazard"), value: <span dir="auto">{t(`hazards.${fluid}`)}</span>, guideKey: "hazard" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="fluid"
            label={t("fluid")}
            options={REFRIGERANTS.map((k) => ({ key: k, label: t(`fluids.${k}`) }))}
            value={fluid}
            onChange={setFluid}
          />
          <SceneSlider
            label={t("cold")}
            guideKey="cold"
            value={cold}
            min={EVAPORATING_C[0]}
            max={EVAPORATING_C[EVAPORATING_C.length - 1]}
            step={5}
            onChange={setCold}
            display={celsius(cold)}
          />
          <SceneSlider
            label={t("hot")}
            guideKey="hot"
            value={hot}
            min={CONDENSING_C[0]}
            max={CONDENSING_C[CONDENSING_C.length - 1]}
            step={5}
            onChange={setHot}
            display={celsius(hot)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
