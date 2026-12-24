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
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow } from "@/components/physics/image-charge-plane-scene";
import { ELECTRON_VOLT, ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { forceFromFixedPartner, forceOnRealCharge, workFromFixedPartner, workFromPlane } from "@/lib/physics/method-of-images";

const NANO = 1e-9;

/** One case: a charge, its slider range and the units it is shown in. Lengths are in `lengthUnit`. */
interface Case {
  q: number;
  lengthUnit: string;
  metres: number;
  dMin: number;
  dMax: number;
  dStep: number;
  dStart: number;
  /** Farthest height, and the end of the axis. */
  zMax: number;
  zStep: number;
  zStart: number;
  decimals: number;
  forceUnit: string;
  newtons: number;
  forceMax: number;
  energyUnit: string;
  joules: number;
}

const CASES = {
  /** The page's exam problem: 15 nC, 2.0 cm above a plate. */
  bead: {
    q: 15 * NANO, lengthUnit: "cm", metres: 1e-2, dMin: 1.5, dMax: 4, dStep: 0.1, dStart: 2, zMax: 20, zStep: 0.1, zStart: 8,
    decimals: 1, forceUnit: "mN", newtons: 1e-3, forceMax: 2.5, energyUnit: "µJ", joules: 1e-6,
  },
  /** An electron outside a metal, not nearer than about two atoms. */
  electron: {
    q: -ELEMENTARY_CHARGE, lengthUnit: "nm", metres: NANO, dMin: 0.4, dMax: 1, dStep: 0.05, dStart: 0.5, zMax: 5, zStep: 0.05, zStart: 2,
    decimals: 2, forceUnit: "eV/nm", newtons: ELECTRON_VOLT / NANO, forceMax: 2.5, energyUnit: "eV", joules: ELECTRON_VOLT,
  },
} satisfies Record<string, Case>;
type CaseKey = keyof typeof CASES;

/** Curve or area that a readout stands for. */
const LINKED: Record<string, "plane" | "pair"> = {
  force: "plane", work: "plane", total: "plane", plane: "plane", pairWork: "pair", pairTotal: "pair", pair: "pair",
};

/**
 * FIG.07c: the work to pull a charge off a grounded plane, as the area under
 * the force, beside the work to pull it from a real opposite charge that
 * stays where the image was. Both start with the same force. The image backs
 * away as the charge does, so its pull dies faster and the work is half.
 */
export function ImageEnergyScene() {
  const t = useTranslations("scenes.imageEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 460,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [caseKey, setCaseKey] = useState<CaseKey>("bead");
  const [d, setD] = useState<number>(CASES.bead.dStart);
  const [zWanted, setZ] = useState<number>(CASES.bead.zStart);
  const c: Case = CASES[caseKey];
  // The charge cannot be below where it starts.
  const z = Math.max(d, zWanted);

  const planeForce = (h: number) => -forceOnRealCharge(c.q, h * c.metres) / c.newtons;
  const pairForce = (h: number) => forceFromFixedPartner(c.q, d * c.metres, h * c.metres) / c.newtons;
  const work = workFromPlane(c.q, d * c.metres, z * c.metres) / c.joules;
  const pairWork = workFromFixedPartner(c.q, d * c.metres, z * c.metres) / c.joules;
  const total = workFromPlane(c.q, d * c.metres) / c.joules;
  const pairTotal = workFromFixedPartner(c.q, d * c.metres) / c.joules;
  const length = (v: number) => `${v.toFixed(c.decimals)} ${c.lengthUnit}`;
  const amount = (v: number, unit: string) => `${v === 0 ? "0" : v.toPrecision(3)} ${unit}`;

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const mid = width / 2;
  const chargeR = u(7);
  const stripPx = (h: number) => mid + (h / c.zMax) * (mid - chargeR - u(6));
  const rows = { plane: u(36), pair: u(84) };
  const plot = { left: u(40), right: width - u(16), top: u(128), bottom: height - u(42) };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const zPx = (h: number) => plot.left + (h / c.zMax) * plotW;
  const fPx = (f: number) => plot.bottom - (f / c.forceMax) * plotH;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (py < rows.plane + u(16)) return "plane";
    if (py < plot.top - u(20)) return "pair";
    if (px < plot.left || px > plot.right || py < plot.top || py > plot.bottom) return null;
    const h = ((px - plot.left) / plotW) * c.zMax;
    if (h <= 0) return null;
    const toPlane = Math.abs(fPx(planeForce(h)) - py);
    const toPair = Math.abs(fPx(pairForce(h)) - py);
    if (Math.min(toPlane, toPair) <= u(9)) return toPlane <= toPair ? "plane" : "pair";
    if (h >= d && h <= z && py > fPx(planeForce(h))) return "work";
    if (h >= d && h <= z && py > fPx(pairForce(h))) return "pairWork";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;
    const focus = activeKey === null ? null : (LINKED[activeKey] ?? null);
    const colors = { plane: tokens.cyan, pair: tokens.magenta };

    // ---- The two arrangements, seen from the side: height runs across ----
    ctx.fillStyle = hexToRgba(tokens.textDim, focus === "plane" ? 0.22 : 0.12);
    ctx.fillRect(0, rows.plane - u(13), mid, u(26));
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2.5);
    ctx.beginPath();
    ctx.moveTo(mid, rows.plane - u(13));
    ctx.lineTo(mid, rows.plane + u(13));
    ctx.stroke();
    for (const key of ["plane", "pair"] as const) {
      const y = rows[key];
      const partner = stripPx(key === "plane" ? -z : -d);
      const real = stripPx(z);
      ctx.strokeStyle = hexToRgba(colors[key], focus === key ? 1 : 0.7);
      ctx.lineWidth = focus === key ? u(2) : u(1.2);
      if (key === "pair") ctx.setLineDash([u(5), u(4)]);
      ctx.beginPath();
      ctx.moveTo(partner, y);
      ctx.lineTo(real, y);
      ctx.stroke();
      ctx.setLineDash(key === "plane" ? [u(3), u(3)] : []);
      drawChargeGlyph(ctx, tokens, partner, y, chargeR, -c.q, u(1.3));
      ctx.setLineDash([]);
      drawChargeGlyph(ctx, tokens, real, y, chargeR, c.q, u(1.5));
      if (on("distance") || on("height")) drawFocusRing(ctx, real, y, chargeR + u(3), tokens.cyan, scale);
      drawLabel(ctx, t(key === "plane" ? "rowPlane" : "rowPair"), u(8), y - u(22), {
        bounds, color: colors[key], font: tokens.fontHudSmall, align: "left", direction: "inherit", scale,
      });
      drawLabel(ctx, key === "plane" ? `2z = ${length(2 * z)}` : `z + d = ${length(z + d)}`, width - u(8), y - u(22), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale,
      });
    }

    // ---- Force against height ----
    const zAxis = niceTicks(0, c.zMax, 4);
    const fAxis = niceTicks(0, c.forceMax, 4);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of fAxis.ticks) {
      ctx.moveTo(plot.left, fPx(tick));
      ctx.lineTo(plot.right, fPx(tick));
    }
    ctx.stroke();

    const trace = (f: (h: number) => number, from: number, to: number) => {
      const n = 160;
      for (let i = 0; i <= n; i++) {
        const h = from + ((to - from) * i) / n;
        ctx.lineTo(zPx(h), fPx(f(h)));
      }
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plotW, plotH);
    ctx.clip();
    // Work against the plane: the area under its force. The pair's extra lies above it.
    ctx.fillStyle = hexToRgba(colors.plane, on("work") || on("share") ? 0.42 : 0.26);
    ctx.beginPath();
    ctx.moveTo(zPx(d), plot.bottom);
    trace(planeForce, d, z);
    ctx.lineTo(zPx(z), plot.bottom);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hexToRgba(colors.pair, on("pairWork") || on("share") ? 0.36 : 0.16);
    ctx.beginPath();
    ctx.moveTo(zPx(d), fPx(planeForce(d)));
    trace(pairForce, d, z);
    trace(planeForce, z, d);
    ctx.closePath();
    ctx.fill();
    const curve = (key: "plane" | "pair", from: number, to: number) => {
      ctx.strokeStyle = colors[key];
      ctx.lineWidth = focus === key ? u(3) : u(2);
      ctx.beginPath();
      ctx.moveTo(zPx(from), fPx((key === "plane" ? planeForce : pairForce)(from)));
      trace(key === "plane" ? planeForce : pairForce, from, to);
      ctx.stroke();
    };
    ctx.globalAlpha = focus === "plane" ? 0.35 : 1;
    ctx.setLineDash([u(6), u(4)]);
    curve("pair", d, c.zMax);
    ctx.setLineDash([]);
    ctx.globalAlpha = focus === "pair" ? 0.35 : 1;
    curve("plane", c.dMin * 0.5, c.zMax);
    ctx.globalAlpha = 1;
    ctx.restore();

    // Axes and numbers
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (const tick of fAxis.ticks) {
      drawLabel(ctx, formatTick(tick, fAxis.step), plot.left - u(6), fPx(tick), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale,
      });
    }
    for (const tick of zAxis.ticks) {
      drawLabel(ctx, formatTick(tick, zAxis.step), zPx(tick), plot.bottom + u(12), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale,
      });
    }
    drawLabel(ctx, `F, ${c.forceUnit}`, u(8), plot.top - u(14), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
    });
    drawLabel(ctx, `z, ${c.lengthUnit}`, (plot.left + plot.right) / 2, plot.bottom + u(29), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "center", scale,
    });

    // Where the pull starts and where it has got to
    const marker = (h: number, name: string, lit: boolean, side: "left" | "right") => {
      ctx.strokeStyle = lit ? tokens.amber : tokens.textDim;
      ctx.lineWidth = lit ? u(2) : u(1.2);
      ctx.beginPath();
      ctx.moveTo(zPx(h), plot.bottom + u(4));
      ctx.lineTo(zPx(h), fPx(h === d ? planeForce(h) : pairForce(h)));
      ctx.stroke();
      drawLabel(ctx, name, zPx(h) + (side === "left" ? -u(3) : u(3)), plot.bottom - u(10), {
        bounds, color: lit ? tokens.amber : tokens.textBright, font: tokens.fontLabel, align: side === "left" ? "right" : "left", plate: tokens.bg, scale,
      });
    };
    marker(d, "d", on("height"), "left");
    if (z > d) marker(z, "z", on("distance"), z > 0.9 * c.zMax ? "left" : "right");
    const dot = (y: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(zPx(z), y, u(3.5), 0, Math.PI * 2);
      ctx.fill();
    };
    dot(fPx(pairForce(z)), colors.pair);
    dot(fPx(planeForce(z)), colors.plane);
    if (on("force")) drawFocusRing(ctx, zPx(z), fPx(planeForce(z)), u(8), tokens.cyan, scale);

    // Read both curves at the pointer
    if (pointer && pointer.x >= zPx(d) && pointer.x <= plot.right && pointer.y >= plot.top && pointer.y <= plot.bottom) {
      const h = ((pointer.x - plot.left) / plotW) * c.zMax;
      const key = focus ?? "plane";
      const f = (key === "plane" ? planeForce : pairForce)(h);
      ctx.strokeStyle = colors[key];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, fPx(f));
      ctx.lineTo(pointer.x, fPx(f));
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, fPx(f), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, f.toPrecision(2), plot.left - u(3), fPx(f), {
        bounds, color: colors[key], font: tokens.fontHudSmall, align: "right", plate: tokens.bg1, scale,
      });
      drawLabel(ctx, h.toFixed(c.decimals), pointer.x, plot.bottom + u(12), {
        bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
      });
    }
  });

  const choose = (key: CaseKey) => {
    setCaseKey(key);
    setD(CASES[key].dStart);
    setZ(CASES[key].zStart);
  };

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
              { label: t("force"), value: amount(planeForce(z), c.forceUnit), guideKey: "force" },
              { label: t("work"), value: amount(work, c.energyUnit), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("pairWork"), value: amount(pairWork, c.energyUnit), color: "var(--color-magenta)", guideKey: "pairWork" },
              { label: t("share"), value: pairWork > 0 ? `${((100 * work) / pairWork).toFixed(1)}%` : "–", guideKey: "share" },
              { label: t("total"), value: amount(total, c.energyUnit), color: "var(--color-cyan)", guideKey: "total" },
              { label: t("pairTotal"), value: amount(pairTotal, c.energyUnit), color: "var(--color-magenta)", guideKey: "pairTotal" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="case">
            <span className="text-sm text-[var(--color-fg-2)]">{t("case")}</span>
            {(["bead", "electron"] as const).map((key) => (
              <Button key={key} active={caseKey === key} aria-pressed={caseKey === key} onClick={() => choose(key)}>
                {t(`cases.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider label="d" ariaLabel={t("height")} guideKey="height" value={d} min={c.dMin} max={c.dMax} step={c.dStep}
            onChange={setD} display={length(d)} />
          <SceneSlider label="z" ariaLabel={t("distance")} guideKey="distance" value={z} min={c.dMin} max={c.zMax} step={c.zStep}
            onChange={setZ} display={length(z)} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
