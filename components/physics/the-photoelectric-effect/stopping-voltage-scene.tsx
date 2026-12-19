"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import {
  H_OVER_E,
  PHOTO_METALS,
  getPhotoMetal,
  thresholdFrequency,
  wavelengthFromFrequency,
  type PhotoMetal,
} from "@/lib/physics/quantum/photoelectric";
import { LinkRow } from "./link-row";

/** Plot range: frequency in 10¹⁴ Hz, stopping voltage in volts. */
const NU_LO = 0;
const NU_HI = 16;
const V_LO = -5;
const V_HI = 3.5;
/** Visible band edges, 10¹⁴ Hz (780 nm and 380 nm). */
const NU_VISIBLE_LO = 2.99792458e17 / 780 / 1e14;
const NU_VISIBLE_HI = 2.99792458e17 / 380 / 1e14;

const lineColor = (tokens: SceneTokens, id: PhotoMetal["id"]) =>
  ({ cs: tokens.cyan, na: tokens.amber, zn: tokens.mint, cu: tokens.purple })[id];
const CSS_COLOR: Record<PhotoMetal["id"], string> = {
  cs: "var(--color-cyan)",
  na: "var(--color-amber)",
  zn: "var(--color-mint)",
  cu: "var(--color-purple)",
};

/** h/e in units of V per 10¹⁴ Hz, the slope of each line on this plot. */
const SLOPE = H_OVER_E * 1e14;

/**
 * FIG.02b — stopping voltage against frequency, one line per metal. Every
 * line has the same slope h/e; each crosses the frequency axis at its own
 * threshold ν₀ = φ/h, and extended back it meets the voltage axis at −φ/e.
 * Computed from Einstein's equation, not measured data.
 */
export function StoppingVoltageScene() {
  const t = useTranslations("scenes.stoppingVoltage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 440,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [nu, setNu] = useState(10); // 10¹⁴ Hz
  const [metalId, setMetalId] = useState<PhotoMetal["id"]>("na");
  const metal = getPhotoMetal(metalId);
  const phi = metal.workFunctionEv;
  const nu0 = thresholdFrequency(phi) / 1e14;
  const vAt = (v: number, p: number) => SLOPE * v - p;
  const vsNow = Math.max(0, vAt(nu, phi));

  const u = (n: number) => n * tokens.scale;
  const padL = u(44);
  const padR = u(16);
  const padT = u(16);
  const padB = u(46); // tick row + visible strip + axis title
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const toX = (v: number) => padL + ((v - NU_LO) / (NU_HI - NU_LO)) * plotW;
  const toY = (vv: number) => padT + plotH - ((vv - V_LO) / (V_HI - V_LO)) * plotH;
  const fromX = (px: number) => NU_LO + ((px - padL) / plotW) * (NU_HI - NU_LO);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (Math.hypot(px - toX(nu0), py - toY(0)) <= reach) return "threshold";
    if (Math.hypot(px - toX(0), py - toY(-phi)) <= reach) return "intercept";
    if (Math.abs(px - toX(nu)) <= u(6) && py >= padT && py <= padT + plotH) return "frequency";
    if (px < padL || px > padL + plotW || py < padT || py > padT + plotH) return null;
    const f = fromX(px);
    if (Math.abs(py - toY(vAt(f, phi))) <= reach) return "slope";
    for (const m of PHOTO_METALS) {
      if (m.id !== metalId && Math.abs(py - toY(vAt(f, m.workFunctionEv))) <= reach) return "metal";
    }
    return null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const x0 = padL;
    const x1 = padL + plotW;
    const yTop = padT;
    const yBot = padT + plotH;

    // Grid
    const { ticks: vTicks, step: vStep } = niceTicks(V_LO, V_HI, plotH > u(240) ? 8 : 5);
    const { ticks: nTicks, step: nStep } = niceTicks(NU_LO, NU_HI, plotW > u(420) ? 8 : 4);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tk of vTicks) {
      if (tk === 0 || tk < V_LO || tk > V_HI) continue;
      ctx.moveTo(x0, toY(tk));
      ctx.lineTo(x1, toY(tk));
    }
    for (const tk of nTicks) {
      if (tk <= NU_LO || tk > NU_HI) continue;
      ctx.moveTo(toX(tk), yTop);
      ctx.lineTo(toX(tk), yBot);
    }
    ctx.stroke();
    // Axes: voltage axis at ν = 0, frequency axis at V = 0.
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(x0, yTop);
    ctx.lineTo(x0, yBot);
    ctx.moveTo(x0, toY(0));
    ctx.lineTo(x1, toY(0));
    ctx.stroke();

    // Visible band under the plot; IR and UV as labelled bands.
    const stripY = yBot + u(20);
    const stripH = u(6);
    const vx0 = toX(NU_VISIBLE_LO);
    const vx1 = toX(NU_VISIBLE_HI);
    for (let x = Math.floor(vx0); x < vx1; x++) {
      const c = wavelengthToRGB(wavelengthFromFrequency(fromX(x) * 1e14));
      ctx.fillStyle = `rgb(${c.r}, ${c.g}, ${c.b})`;
      ctx.fillRect(x, stripY, 1.5, stripH);
    }
    ctx.fillStyle = hexToRgba(tokens.axes, 0.18);
    ctx.fillRect(x0, stripY, vx0 - x0, stripH);
    ctx.fillStyle = hexToRgba(tokens.magenta, 0.22);
    ctx.fillRect(vx1, stripY, x1 - vx1, stripH);
    drawLabel(ctx, "IR", (x0 + vx0) / 2, stripY + stripH / 2, { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    drawLabel(ctx, "UV", (vx1 + x1) / 2, stripY + stripH / 2, { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });

    // Lines. Solid where electrons are emitted (ν > ν₀); dashed below the
    // axis, the extension back to the voltage intercept −φ/e.
    for (const m of PHOTO_METALS) {
      const p = m.workFunctionEv;
      const n0 = thresholdFrequency(p) / 1e14;
      const color = lineColor(tokens, m.id);
      const selected = m.id === metalId;
      const dim = !selected && activeKey !== "metal";
      ctx.strokeStyle = color;
      ctx.globalAlpha = dim ? 0.45 : 1;
      ctx.lineWidth = u(selected ? (activeKey === "slope" ? 3 : 2.25) : 1.5);
      const nEnd = Math.min(NU_HI, (V_HI + p) / SLOPE);
      ctx.beginPath();
      ctx.moveTo(toX(n0), toY(0));
      ctx.lineTo(toX(nEnd), toY(vAt(nEnd, p)));
      ctx.stroke();
      ctx.setLineDash([u(3), u(4)]);
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(-p));
      ctx.lineTo(toX(n0), toY(0));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      drawLabel(ctx, m.symbol, toX(nEnd) - u(4), toY(vAt(nEnd, p)) + u(2), {
        bounds,
        color,
        align: "right",
        baseline: "top",
        font: selected ? tokens.fontHudLarge : tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // Selected metal: threshold and intercept points.
    const color = lineColor(tokens, metalId);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(toX(nu0), toY(0), u(4), 0, Math.PI * 2);
    ctx.arc(toX(0), toY(-phi), u(4), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "threshold") {
      drawFocusRing(ctx, toX(nu0), toY(0), u(9), color, tokens.scale);
      drawLabel(ctx, `ν₀ = ${nu0.toFixed(2)}`, toX(nu0), toY(0) - u(14), {
        bounds, color, align: "center", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale,
      });
    }
    if (activeKey === "intercept") {
      drawFocusRing(ctx, toX(0), toY(-phi), u(9), color, tokens.scale);
      drawLabel(ctx, `−φ/e = −${phi.toFixed(2)} V`, toX(0) + u(12), toY(-phi), {
        bounds, color, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale,
      });
    }
    // Slope triangle over 4 × 10¹⁴ Hz while the slope is pointed at.
    if (activeKey === "slope") {
      const na = Math.max(nu0 + 0.5, 9);
      const nb = na + 4;
      if (vAt(nb, phi) < V_HI) {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(toX(na), toY(vAt(na, phi)));
        ctx.lineTo(toX(nb), toY(vAt(na, phi)));
        ctx.lineTo(toX(nb), toY(vAt(nb, phi)));
        ctx.stroke();
        drawLabel(ctx, "Δν = 4 × 10¹⁴ Hz", (toX(na) + toX(nb)) / 2, toY(vAt(na, phi)) + u(10), {
          bounds, color, align: "center", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale,
        });
        drawLabel(ctx, `ΔV = ${(SLOPE * 4).toFixed(2)} V`, toX(nb) + u(6), toY((vAt(na, phi) + vAt(nb, phi)) / 2), {
          bounds, color, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale,
        });
      }
    }

    // Frequency cursor.
    const cx = toX(nu);
    const cursorFocused = activeKey === "frequency";
    ctx.strokeStyle = cursorFocused ? tokens.textBright : tokens.axes;
    ctx.lineWidth = cursorFocused ? u(2) : u(1);
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx, yTop);
    ctx.lineTo(cx, yBot);
    ctx.stroke();
    ctx.setLineDash([]);
    if (vsNow > 0 && vAt(nu, phi) < V_HI) {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(cx, toY(vsNow), u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (activeKey === "stopping") drawFocusRing(ctx, cx, toY(vsNow), u(10), color, tokens.scale);
    }

    // Tick numbers and axis titles.
    for (const tk of vTicks) {
      if (tk < V_LO || tk > V_HI) continue;
      drawLabel(ctx, formatTick(tk, vStep), x0 - u(6), toY(tk), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const tk of nTicks) {
      if (tk < NU_LO || tk > NU_HI) continue;
      drawLabel(ctx, formatTick(tk, nStep), toX(tk), yBot + u(9), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, t("axisV"), x0 + u(6), yTop + u(2), { bounds, color: tokens.textDim, baseline: "top", font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale });
    drawLabel(ctx, t("axisNu"), x1, stripY + stripH + u(10), { bounds, color: tokens.textDim, align: "right", font: tokens.fontLabel });
    drawLabel(ctx, t("computed"), x1 - u(4), yBot - u(4), { bounds, color: tokens.textLabel, align: "right", baseline: "bottom", font: tokens.fontHudSmall, direction: "inherit" });

    // Measurement guidelines on the selected line.
    if (pointer && pointer.x >= x0 && pointer.x <= x1 && pointer.y >= yTop && pointer.y <= yBot) {
      const f = fromX(pointer.x);
      const val = vAt(f, phi);
      if (val >= V_LO && val <= V_HI) {
        const px = toX(f);
        const py = toY(val);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(x0, py);
        ctx.lineTo(px, py);
        ctx.lineTo(px, toY(0));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(px, py, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${val.toFixed(2)} V`, x0 + u(4), py, { bounds, color, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
        drawLabel(ctx, `${f.toFixed(2)}`, px, toY(0) + u(10), { bounds, color: tokens.textBright, align: "center", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      }
    }
  }, [tokens, width, height, nu, metalId, activeKey, pointer, t]);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("slope"), value: `${(H_OVER_E * 1e15).toFixed(3)} × 10⁻¹⁵ V·s`, color: CSS_COLOR[metalId], guideKey: "slope" },
              { label: <>ν<sub>0</sub> ({metal.symbol})</>, value: `${nu0.toFixed(2)} × 10¹⁴ Hz`, guideKey: "threshold" },
              { label: t("intercept"), value: `−${phi.toFixed(2)} V`, guideKey: "intercept" },
              {
                label: <>V<sub>s</sub></>,
                value: vsNow > 0 ? `${vsNow.toFixed(2)} V` : t("belowThreshold"),
                color: CSS_COLOR[metalId],
                guideKey: "stopping",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="ν"
            ariaLabel={t("frequency")}
            guideKey="frequency"
            value={nu}
            min={2}
            max={16}
            step={0.05}
            onChange={setNu}
            display={`${nu.toFixed(2)} × 10¹⁴ Hz · ${wavelengthFromFrequency(nu * 1e14).toFixed(0)} nm`}
          />
          <LinkRow guideKey="metal">
            <span className="text-xs text-[var(--color-fg-3)]">{t("metal")}</span>
            {PHOTO_METALS.map((m) => (
              <Button key={m.id} active={metalId === m.id} onClick={() => setMetalId(m.id)}>
                {t(`metals.${m.id}`)}
              </Button>
            ))}
          </LinkRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
