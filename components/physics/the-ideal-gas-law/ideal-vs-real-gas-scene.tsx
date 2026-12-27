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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  Z_ISOTHERMS,
  Z_P_MAX,
  Z_P_MIN,
  realCondensation,
  realZ,
  vdwCondensation,
  vdwGas,
  vdwZ,
  zIsotherm,
} from "@/lib/physics/thermodynamics/compressibility-isotherms";
import { LINE_GASES, type LineGas } from "@/lib/physics/thermodynamics/gas-isobars";

const Z_TOP = 2.2;
const Z_TICKS = [0, 0.5, 1, 1.5, 2];
const P_TICKS = [1, 10, 100, 1000];
/** Every gas has this isotherm, so that they can be compared. */
const COMMON_KELVIN = 300;
const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };

const barText = (p: number) => `${p < 10 ? p.toFixed(1) : p.toFixed(0)} bar`;

/**
 * FIG.16c — the compressibility factor Z = PV/nRT of four gases against
 * pressure, from reference data, with the van der Waals equation beside it.
 * Below the critical temperature both curves step down at one pressure, where
 * the gas turns liquid.
 */
export function IdealVsRealGasScene() {
  const t = useTranslations("scenes.idealVsRealGas");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("nitrogen");
  const [kelvin, setKelvin] = useState(200);
  const [pressure, setPressure] = useState(100);

  const params = vdwGas(gas);
  const split = useMemo(() => vdwCondensation(params, kelvin), [params, kelvin]);
  const step = realCondensation(gas, kelvin);
  const zReal = realZ(gas, kelvin, pressure);
  const zVdw = vdwZ(params, kelvin, pressure, split);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const left = u(34);
  const right = width - u(14);
  const top = u(28);
  const bottom = height - u(42);
  const span = Math.log(Z_P_MAX / Z_P_MIN);
  const toX = (p: number) => left + (Math.log(p / Z_P_MIN) / span) * (right - left);
  const toP = (x: number) => Z_P_MIN * Math.exp(((x - left) / (right - left)) * span);
  const toY = (z: number) => bottom - (z / Z_TOP) * (bottom - top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right || y < top || y > bottom) return null;
    const p = toP(x);
    const near = [
      { key: "real", d: Math.abs(y - toY(realZ(gas, kelvin, p))) },
      { key: "vdw", d: Math.abs(y - toY(vdwZ(params, kelvin, p, split))) },
      { key: "ideal", d: Math.abs(y - toY(1)) },
    ].reduce((a, b) => (b.d < a.d ? b : a));
    if (near.d <= u(9)) return near.key;
    return Math.abs(x - toX(pressure)) <= u(7) ? "pressure" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const stroke = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const fade = (key: string) =>
      activeKey !== null && ["real", "vdw", "ideal"].includes(activeKey) && activeKey !== key ? 0.35 : 1;

    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const z of Z_TICKS) if (z !== 1) stroke(left, toY(z), right, toY(z));
    for (const p of P_TICKS) stroke(toX(p), top, toX(p), bottom);
    ctx.strokeStyle = tokens.gridHeavy;
    stroke(left, top, left, bottom);
    stroke(left, bottom, right, bottom);

    // The chosen pressure.
    ctx.strokeStyle = activeKey === "pressure" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "pressure" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    stroke(toX(pressure), top, toX(pressure), bottom);

    // The ideal gas: Z = 1 at every pressure.
    ctx.strokeStyle = hexToRgba(tokens.amber, fade("ideal"));
    ctx.lineWidth = u(activeKey === "ideal" ? 3 : 1.5);
    ctx.setLineDash([u(6), u(4)]);
    stroke(left, toY(1), right, toY(1));
    ctx.setLineDash([]);

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    /** One curve in up to two pieces, joined by a dashed step where gas turns liquid. */
    const curve = (z: (p: number) => number, cut: { bar: number; gas: number; liquid: number } | null, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.beginPath();
      const n = 240;
      let liquid = false;
      ctx.moveTo(toX(Z_P_MIN), toY(z(Z_P_MIN)));
      for (let i = 1; i <= n; i++) {
        const p = Z_P_MIN * Math.exp((span * i) / n);
        if (cut && !liquid && p > cut.bar) {
          liquid = true;
          ctx.lineTo(toX(cut.bar), toY(cut.gas));
          ctx.moveTo(toX(cut.bar), toY(cut.liquid));
        }
        ctx.lineTo(toX(p), toY(z(p)));
      }
      ctx.stroke();
      if (cut) {
        ctx.setLineDash([u(2), u(3)]);
        stroke(toX(cut.bar), toY(cut.gas), toX(cut.bar), toY(cut.liquid));
        ctx.setLineDash([]);
      }
    };
    curve((p) => vdwZ(params, kelvin, p, split), split, hexToRgba(tokens.magenta, fade("vdw")), u(activeKey === "vdw" ? 3 : 1.5));
    const cyan = hexToRgba(tokens.cyan, fade("real"));
    curve((p) => realZ(gas, kelvin, p), step, cyan, u(activeKey === "real" ? 3.5 : 2));
    ctx.fillStyle = cyan;
    let last = { x: -Infinity, y: -Infinity };
    for (const piece of zIsotherm(gas, kelvin).pieces) {
      for (const [p, z] of piece) {
        const at = { x: toX(p), y: toY(z) };
        if (Math.hypot(at.x - last.x, at.y - last.y) < u(12)) continue;
        last = at;
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    for (const [key, z, color] of [
      ["vdw", zVdw, tokens.magenta],
      ["real", zReal, tokens.cyan],
    ] as const) {
      if (z > Z_TOP) continue;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(toX(pressure), toY(z), u(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === key) {
        drawFocusRing(ctx, toX(pressure), toY(z), u(9), color, tokens.scale);
      }
    }

    for (const z of Z_TICKS) drawLabel(ctx, z.toFixed(1), left - u(6), toY(z), { ...small, align: "right" });
    for (const p of P_TICKS) {
      drawLabel(ctx, String(p), toX(p), bottom + u(12), { ...small, align: p === Z_P_MAX ? "right" : "center" });
    }
    drawLabel(ctx, "Z = PV/nRT", left, top - u(13), small);
    drawLabel(ctx, t("pressureAxis"), right, bottom + u(29), { ...small, align: "right", direction: "inherit" });
    // Low and before the step the corner is empty at every temperature that has one.
    if (step) {
      drawLabel(ctx, t("condenses"), toX(step.bar) - u(8), toY(0.22), {
        ...plate,
        color: tokens.cyan,
        align: "right",
        direction: "inherit",
      });
    }

    // Names, in the upper corner at low pressure, where every curve is still near 1.
    (["real", "vdw", "ideal"] as const).forEach((key, i) => {
      const y = top + u(11 + 16 * i);
      const color = { real: tokens.cyan, vdw: tokens.magenta, ideal: tokens.amber }[key];
      const x = left + u(8);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(key === "real" ? 2 : 1.5);
      ctx.setLineDash(key === "ideal" ? [u(5), u(3)] : []);
      stroke(x, y, x + u(16), y);
      ctx.setLineDash([]);
      if (key === "real") {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + u(8), y, u(3), 0, Math.PI * 2);
        ctx.fill();
      }
      drawLabel(ctx, key === "real" ? `${SYMBOL[gas]}, ${kelvin} K` : t(`names.${key}`), x + u(22), y, {
        ...plate,
        color,
        direction: key === "real" ? undefined : "inherit",
      });
    });

    if (pointer && (activeKey === "real" || activeKey === "vdw")) {
      const p = toP(pointer.x);
      const z = activeKey === "real" ? realZ(gas, kelvin, p) : vdwZ(params, kelvin, p, split);
      if (z <= Z_TOP) {
        const color = activeKey === "real" ? tokens.cyan : tokens.magenta;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        stroke(left, toY(z), pointer.x, toY(z));
        stroke(pointer.x, toY(z), pointer.x, bottom);
        ctx.setLineDash([]);
        drawLabel(ctx, z.toFixed(2), left + u(4), toY(z) - u(10), { ...plate, color });
        drawLabel(ctx, barText(p), pointer.x, bottom - u(10), { ...plate, color, align: "center" });
      }
    }
  });

  const chooseGas = (next: LineGas) => {
    setGas(next);
    if (!Z_ISOTHERMS[next].some((i) => i.kelvin === kelvin)) setKelvin(COMMON_KELVIN);
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("readout.real"), value: zReal.toFixed(2), color: "var(--color-cyan)", guideKey: "real" },
              { label: t("readout.vdw"), value: zVdw.toFixed(2), color: "var(--color-magenta)", guideKey: "vdw" },
              { label: t("readout.ideal"), value: "1.00", color: "var(--color-amber)", guideKey: "ideal" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pressure")}
            guideKey="pressure"
            value={Math.log10(pressure)}
            min={0}
            max={3}
            step={0.01}
            onChange={(v) => setPressure(Math.min(Z_P_MAX, Math.max(Z_P_MIN, 10 ** v)))}
            display={barText(pressure)}
          />
          <OptionRow
            guideKey="temperature"
            label={t("temperature")}
            options={Z_ISOTHERMS[gas].map((i) => ({ key: String(i.kelvin), label: `${i.kelvin} K` }))}
            value={String(kelvin)}
            onChange={(k) => setKelvin(Number(k))}
          />
          <OptionRow
            guideKey="gas"
            label={t("gas")}
            options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))}
            value={gas}
            onChange={chooseGas}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
