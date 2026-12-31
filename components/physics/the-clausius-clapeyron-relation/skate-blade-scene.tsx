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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  iceHardness,
  meltingPointUnder,
  skateState,
} from "@/lib/physics/thermodynamics/clausius-clapeyron-figures";

/** Pressure axis, MPa, and temperature axis, °C. */
const P_TOP = 210;
const T_LOW = -30;
const T_HIGH = 1;
/** End of the melting line of ordinary ice, extra pressure in MPa. */
const LINE_END = 199.8;
/** The blade in the drawing, mm. */
const BLADE_LENGTH = 300;
const BLADE_WIDTH = 4;

const minus = (s: string) => s.replace("-", "−");

/**
 * FIG.25c — can a skate melt ice by pressure? The melting line of ice with the
 * skater's pressure on it. The pressure is weight over contact area, but never
 * more than the ice can bear (its hardness).
 */
export function SkateBladeScene() {
  const t = useTranslations("scenes.skateBlade");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 460,
    minHeight: 380,
    initialWidth: 600,
    fullView: "fill",
  });
  const [mass, setMass] = useState(70);
  const [areaLog, setAreaLog] = useState(Math.log10(200));
  const [ice, setIce] = useState(-5);

  const areaMm2 = Number(Math.pow(10, areaLog).toPrecision(2));
  const s = skateState(mass, areaMm2 * 1e-6, ice);
  const p = s.pressure / 1e6;
  const needed = s.needed === null ? null : s.needed / 1e6;

  const u = (n: number) => n * tokens.scale;
  const strip = u(92);
  const gx = u(44);
  const gy = strip + u(26);
  const gw = width - gx - u(16);
  const gh = height - gy - u(42);
  const toPx = (mpa: number, c: number) => ({
    x: gx + (mpa / P_TOP) * gw,
    y: gy + ((T_HIGH - c) / (T_HIGH - T_LOW)) * gh,
  });
  const mark = toPx(p, ice);
  const meltPx = toPx(p, s.meltsAt);
  const needPx = toPx(needed ?? P_TOP, ice);
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;

  // The blade, side view, to scale along its length.
  const bladeW = Math.min(gw * 0.8, u(420));
  const bladeX = (width - bladeW) / 2;
  const iceY = u(58);
  const contactMm = Math.min(BLADE_LENGTH, (s.area * 1e6) / 2 / BLADE_WIDTH);
  const contactW = Math.max(u(2), (contactMm / BLADE_LENGTH) * bladeW);
  const sink = s.yields ? u(3) : 0;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (y < strip) {
      if (Math.abs(x - width / 2) < contactW / 2 + u(8) && Math.abs(y - iceY) < u(9)) return "area";
      return y < iceY && x > bladeX && x < bladeX + bladeW ? "mass" : null;
    }
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - mark.x, y - mark.y) < u(11)) return "pressure";
    const c = T_HIGH - ((y - gy) / gh) * (T_HIGH - T_LOW);
    const mpa = ((x - gx) / gw) * P_TOP;
    if (Math.abs(y - mark.y) < u(7) && x > mark.x && x <= needPx.x) return "needed";
    if (mpa < LINE_END && Math.abs(toPx(0, meltingPointUnder(mpa * 1e6)).y - y) < u(9)) return "meltsAt";
    if (Math.abs(toPx(iceHardness(c) / 1e6, 0).x - x) < u(8)) return "hardness";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (pts: { x: number; y: number }[], color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineJoin = "round";
      ctx.beginPath();
      pts.forEach((q, i) => (i === 0 ? ctx.moveTo(q.x, q.y) : ctx.lineTo(q.x, q.y)));
      ctx.stroke();
    };

    // ── The blade on the ice ──
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
    ctx.fillRect(gx, iceY, gw, strip - iceY - u(2));
    const cx = width / 2;
    const bottom = iceY + sink;
    const heel = u(9);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.35);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = key === "mass" ? u(2) : 1;
    // The edge is flat where it touches and lifts slightly towards both ends.
    ctx.beginPath();
    ctx.moveTo(bladeX, bottom - heel - u(8));
    ctx.quadraticCurveTo(bladeX, bottom - u(2), cx - contactW / 2, bottom);
    ctx.lineTo(cx + contactW / 2, bottom);
    ctx.quadraticCurveTo(bladeX + bladeW, bottom - u(2), bladeX + bladeW, bottom - heel - u(8));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    line([{ x: cx - contactW / 2, y: bottom }, { x: cx + contactW / 2, y: bottom }], tokens.magenta, u(key === "area" || key === "pressure" ? 5 : 3));
    drawArrow(ctx, cx, u(8), cx, bottom - heel - u(10), key === "mass" ? tokens.textBright : tokens.amber, u(2), u(7));
    drawLabel(ctx, `${((mass * 9.80665) / 2).toFixed(0)} N`, cx + u(9), u(17), { ...small, color: tokens.amber });
    drawLabel(ctx, t("contact", { mm: contactMm < 10 ? contactMm.toFixed(1) : contactMm.toFixed(0) }), cx, iceY + u(20), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // ── The melting line ──
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let v = 0; v <= 200; v += 50) {
      const { x } = toPx(v, 0);
      ctx.moveTo(x, gy);
      ctx.lineTo(x, gy + gh);
    }
    for (let c = 0; c >= T_LOW; c -= 10) {
      const { y } = toPx(0, c);
      ctx.moveTo(gx, y);
      ctx.lineTo(gx + gw, y);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Pressures the ice cannot bear.
    const h0 = toPx(iceHardness(0) / 1e6, 0);
    const h1 = toPx(iceHardness(T_LOW) / 1e6, T_LOW);
    ctx.fillStyle = hexToRgba(tokens.amber, key === "hardness" ? 0.14 : 0.07);
    ctx.beginPath();
    ctx.moveTo(h0.x, h0.y);
    ctx.lineTo(h1.x, h1.y);
    ctx.lineTo(gx + gw, h1.y);
    ctx.lineTo(gx + gw, h0.y);
    ctx.closePath();
    ctx.fill();
    line([h0, h1], tokens.amber, u(key === "hardness" ? 3 : 1.5));

    const melt: { x: number; y: number }[] = [];
    for (let i = 0; i <= 80; i++) {
      const mpa = (i / 80) * LINE_END;
      melt.push(toPx(mpa, meltingPointUnder(mpa * 1e6)));
    }
    line(melt, tokens.cyan, u(key === "meltsAt" ? 3 : 2));

    // What is missing: along the pressure, and in temperature.
    ctx.setLineDash([u(4), u(3)]);
    line([mark, needPx], tokens.magenta, key === "needed" ? u(2) : 1);
    line([mark, meltPx], tokens.magenta, key === "meltsAt" ? u(2) : 1);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (needed !== null) {
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(needPx.x, needPx.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    if (key === "pressure" || key === "mass" || key === "area" || key === "ice") {
      drawFocusRing(ctx, mark.x, mark.y, u(10), tokens.magenta, tokens.scale);
    }

    // Labels: the words move out of the way of the dashed line.
    const word = (text: string, mpa: number, c: number) => {
      const q = toPx(mpa, c);
      drawLabel(ctx, text, q.x, q.y, { bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, direction: "inherit" });
    };
    word(t("water"), 172, ice < -7 ? -3 : -12);
    word(t("ice"), 80, ice > -16 ? -21 : -13);
    const q = toPx(iceHardness(-27.5) / 1e6, ice < -24 ? -20 : -27.5);
    drawLabel(ctx, t("givesWay"), q.x + u(8), q.y, { ...small, color: tokens.amber, direction: "inherit" });
    const plate = { ...small, color: tokens.magenta, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    if (needed === null) {
      drawLabel(ctx, t("never"), gx + gw - u(4), mark.y - u(12), { ...plate, align: "right" });
    } else if (needed < 100) {
      drawLabel(ctx, `${needed.toFixed(needed < 10 ? 1 : 0)} MPa`, needPx.x + u(10), needPx.y + (ice > -2 ? u(6) : 0), plate);
    } else {
      drawLabel(ctx, `${needed.toFixed(0)} MPa`, needPx.x - u(10), needPx.y + u(13), { ...plate, align: "right" });
    }

    for (let v = 0; v <= 200; v += 50) drawLabel(ctx, String(v), toPx(v, 0).x, gy + gh + u(12), { ...small, align: "center" });
    for (let c = 0; c >= T_LOW; c -= 10) drawLabel(ctx, minus(String(c)), gx - u(6), toPx(0, c).y, { ...small, align: "right" });
    drawLabel(ctx, "T (°C)", u(4), gy - u(13), small);
    drawLabel(ctx, t("pressureAxis"), gx + gw, gy + gh + u(29), { ...small, align: "right", direction: "inherit" });

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const mpa = ((pointer.x - gx) / gw) * P_TOP;
      if (mpa <= LINE_END) {
        const c = meltingPointUnder(mpa * 1e6);
        const r = toPx(mpa, c);
        ctx.setLineDash([u(4), u(3)]);
        line([{ x: gx, y: r.y }, r, { x: r.x, y: gy + gh }], tokens.cyan, 1);
        ctx.setLineDash([]);
        const read = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, `${minus(c.toFixed(1))} °C`, gx + u(4), r.y + u(10), read);
        drawLabel(ctx, `${mpa.toFixed(0)} MPa`, r.x, gy + gh - u(10), { ...read, align: "center" });
      }
    }
  });

  const melts = !(s.needed === null || s.pressure < s.needed);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("pressure"), value: `${p.toFixed(2)} MPa`, color: "var(--color-magenta)", guideKey: "pressure" },
              { label: t("hardness"), value: `${(s.hardness / 1e6).toFixed(1)} MPa`, color: "var(--color-amber)", guideKey: "hardness" },
              { label: t("meltsAt"), value: `${minus(s.meltsAt.toFixed(2))} °C`, color: "var(--color-cyan)", guideKey: "meltsAt" },
              { label: t("needed"), value: needed === null ? "—" : `${needed.toFixed(1)} MPa`, guideKey: "needed" },
              { label: t("result"), value: <span dir="auto">{t(melts ? "melts" : "stays")}</span>, guideKey: "result" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("mass")} guideKey="mass" value={mass} min={20} max={150} step={1} onChange={setMass} display={`${mass} kg`} />
          <SceneSlider
            label={t("area")}
            guideKey="area"
            value={areaLog}
            min={1}
            max={3}
            step={0.01}
            onChange={setAreaLog}
            display={`${areaMm2} mm²`}
          />
          <SceneSlider
            label={t("iceTemperature")}
            guideKey="ice"
            value={ice}
            min={T_LOW}
            max={-0.1}
            step={0.1}
            onChange={setIce}
            display={`${minus(ice.toFixed(1))} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
