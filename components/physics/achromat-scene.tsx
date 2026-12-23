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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  LINE_UM,
  colourSpread,
  doubletCurvatures,
  doubletPowers,
  focalShift,
  glass,
  type GlassName,
} from "@/lib/physics/optical-glass";

/** Focal length of the lens for yellow light, mm. */
const F_MM = 100;
/** Half the width of the lens and the thinnest part of each glass, mm. */
const LENS = { half: 12.5, crownEdge: 1.2, flintCentre: 1.6 };
/** Where the focus can lie on the axis of the graph, mm. */
const NORMAL = { lo: -3, hi: 2 };
const MAGNIFIED = { lo: -0.3, hi: 0.7 };
const MAGNIFY = (NORMAL.hi - NORMAL.lo) / (MAGNIFIED.hi - MAGNIFIED.lo);
const NM = { lo: 400, hi: 700, ticks: [400, 500, 600, 700] };
const CROWNS = ["N-BK7", "N-FK51A"] as const satisfies readonly GlassName[];
const FLINTS = ["N-F2", "N-SF11"] as const satisfies readonly GlassName[];
const LINES = ["F", "d", "C"] as const;

const minus = (s: string) => s.replace("-", "−");

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A crown lens and the flint lens that corrects its colours. Above, three
 * colours of light come to a focus; below, on the same horizontal axis, the
 * position of the focus for every visible wavelength.
 */
export function AchromatScene() {
  const t = useTranslations("scenes.achromat");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.9,
    maxHeight: 460,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [crownName, setCrownName] = useState<(typeof CROWNS)[number]>("N-BK7");
  const [flintName, setFlintName] = useState<(typeof FLINTS)[number]>("N-F2");
  const [percent, setPercent] = useState(0);
  const [magnify, setMagnify] = useState(false);

  const crown = glass(crownName);
  const flint = glass(flintName);
  const correction = percent / 100;
  const powers = doubletPowers(crown, flint, correction);
  const spread = colourSpread(crown, flint, correction, F_MM);
  const single = colourSpread(crown, flint, 0, F_MM);
  // Away from full correction the foci would leave the magnified axis.
  const canMagnify = percent >= 90 && percent <= 110;
  const axis = magnify && canMagnify ? MAGNIFIED : NORMAL;
  const shiftAt = (um: number) => focalShift(crown, flint, correction, um, F_MM);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const lensX = Math.max(u(40), width * 0.09);
  const plot = { left: lensX + u(38), right: width - u(14), bottom: height - u(42) };
  const rays = { top: u(8), bottom: height * 0.38 };
  const graphTop = rays.bottom + u(30);
  const axisY = (rays.top + rays.bottom) / 2;
  const lensHalf = (rays.bottom - rays.top) / 2 - u(10);
  const toX = (mm: number) => plot.left + ((mm - axis.lo) / (axis.hi - axis.lo)) * (plot.right - plot.left);
  const toY = (nm: number) => plot.bottom - ((nm - NM.lo) / (NM.hi - NM.lo)) * (plot.bottom - graphTop);
  const inGraph = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= graphTop && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y <= rays.bottom) {
      if (Math.abs(x - lensX) > u(26)) return "colours";
      return x <= lensX + u(2) ? "crown" : "flint";
    }
    return inGraph(x, y) ? "spread" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const color = { F: tokens.blue, d: tokens.amber, C: tokens.red };
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const foci = LINES.map((key) => ({ key, um: LINE_UM[key], mm: shiftAt(LINE_UM[key]) }));

    // ---- Light through the lens ----
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(8), u(4), u(2), u(4)]);
    line(0, axisY, width, axisY);
    ctx.setLineDash([]);
    const rim = lensHalf * 0.86;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    for (const s of [-1, 1]) line(0, axisY + s * rim, lensX, axisY + s * rim);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, rays.bottom + u(4));
    ctx.clip();
    for (const f of foci) {
      const x = toX(f.mm);
      ctx.strokeStyle = hexToRgba(color[f.key], 0.85);
      ctx.lineWidth = u(on("colours") ? 2.25 : 1.5);
      const slope = rim / (x - lensX);
      for (const s of [-1, 1]) line(lensX, axisY + s * rim, width, axisY - s * slope * (width - x));
    }
    ctx.restore();

    // The lens to scale: its curvatures come from the powers and the glasses.
    const px = lensHalf / LENS.half;
    const [c1, c2, c3] = doubletCurvatures(crown, flint, correction, F_MM);
    const sag = (c: number, y: number) => (c * y * y) / 2;
    const vertex1 = -(LENS.crownEdge + sag(c1, LENS.half) - sag(c2, LENS.half));
    const face = (c: number, vertex: number, from: number, to: number) => {
      for (let i = 0; i <= 20; i++) {
        const y = from + (i / 20) * (to - from);
        ctx.lineTo(lensX + (vertex + sag(c, y)) * px, axisY + y * px);
      }
    };
    const body = (ca: number, va: number, cb: number, vb: number, fill: string, strong: boolean) => {
      ctx.beginPath();
      face(ca, va, -LENS.half, LENS.half);
      face(cb, vb, LENS.half, -LENS.half);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(fill, strong ? 0.5 : 0.28);
      ctx.fill();
      ctx.strokeStyle = fill;
      ctx.lineWidth = u(strong ? 2.25 : 1.25);
      ctx.stroke();
    };
    body(c1, vertex1, c2, 0, tokens.cyan, on("crown"));
    if (percent > 0) body(c2, 0, c3, LENS.flintCentre, tokens.magenta, on("flint") || on("correction"));

    // ---- Graph: focus against wavelength ----
    const { ticks, step } = niceTicks(axis.lo, axis.hi, 5);
    ctx.lineWidth = 1;
    for (const mm of ticks) {
      ctx.strokeStyle = mm === 0 ? tokens.axes : tokens.grid;
      line(toX(mm), graphTop, toX(mm), plot.bottom);
      drawLabel(ctx, minus(formatTick(mm, step)), toX(mm), plot.bottom + u(13), { ...small, align: "center" });
    }
    for (const nm of NM.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(nm), plot.right, toY(nm));
      drawLabel(ctx, String(nm), plot.left - u(6), toY(nm), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, graphTop, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("wavelengthAxis"), u(6), graphTop - u(14), prose);
    drawLabel(ctx, t("shiftAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, 0, plot.right - plot.left, height);
    ctx.clip();
    if (on("spread")) {
      const mms = Array.from({ length: 61 }, (_, i) => shiftAt(LINE_UM.F + (i / 60) * (LINE_UM.C - LINE_UM.F)));
      const lo = toX(Math.min(...mms));
      const hi = toX(Math.max(...mms));
      ctx.fillStyle = hexToRgba(tokens.mint, 0.25);
      ctx.fillRect(lo, graphTop, Math.max(hi - lo, u(1.5)), plot.bottom - graphTop);
    }
    const curve = (s: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const nm = NM.lo + (i / 80) * (NM.hi - NM.lo);
        const x = toX(focalShift(crown, flint, s, nm / 1000, F_MM));
        if (i === 0) ctx.moveTo(x, toY(nm));
        else ctx.lineTo(x, toY(nm));
      }
      ctx.stroke();
    };
    if (percent > 0) {
      ctx.strokeStyle = hexToRgba(tokens.cyan, on("single") ? 1 : 0.55);
      ctx.lineWidth = u(on("single") ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      curve(0);
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("spread") ? 3 : 2);
    curve(correction);
    for (const f of foci) {
      const x = toX(f.mm);
      const y = toY(f.um * 1000);
      ctx.strokeStyle = hexToRgba(color[f.key], 0.6);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(3)]);
      line(x, axisY, x, y);
      ctx.setLineDash([]);
      ctx.fillStyle = color[f.key];
      for (const [cy, r] of [[axisY, 3], [y, 4.5]] as const) {
        ctx.beginPath();
        ctx.arc(x, cy, u(r), 0, Math.PI * 2);
        ctx.fill();
      }
      if (on("colours")) drawFocusRing(ctx, x, axisY, u(8), color[f.key], tokens.scale);
    }
    ctx.restore();
    for (const f of foci) {
      drawLabel(ctx, f.key, plot.right - u(4), toY(f.um * 1000), {
        bounds,
        color: color[f.key],
        font: tokens.fontLabel,
        align: "right",
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // ---- Measurement at the pointer ----
    if (pointer && inGraph(pointer.x, pointer.y)) {
      const nm = NM.lo + ((plot.bottom - pointer.y) / (plot.bottom - graphTop)) * (NM.hi - NM.lo);
      const mm = shiftAt(nm / 1000);
      const x = toX(mm);
      if (x >= plot.left && x <= plot.right) {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, pointer.y, x, pointer.y);
        line(x, pointer.y, x, plot.bottom);
        ctx.setLineDash([]);
        const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, nm.toFixed(0), plot.left - u(2), pointer.y, { ...plate, align: "right" });
        drawLabel(ctx, minus(mm.toFixed(2)), x, plot.bottom + u(13), { ...plate, align: "center" });
      }
    }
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
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("crown"),
                value: `f = ${(F_MM / powers.crown).toFixed(1)} mm`,
                color: "var(--color-cyan)",
                guideKey: "crown",
              },
              {
                label: t("flint"),
                value: percent === 0 ? "—" : `f = ${minus((F_MM / powers.flint).toFixed(1))} mm`,
                color: "var(--color-magenta)",
                guideKey: "flint",
              },
              { label: t("spread"), value: `${spread.toFixed(2)} mm`, color: "var(--color-mint)", guideKey: "spread" },
              { label: t("single"), value: `${single.toFixed(2)} mm`, guideKey: "single" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("correction")}
            guideKey="correction"
            value={percent}
            min={0}
            max={130}
            step={1}
            onChange={setPercent}
            display={`${percent}%`}
          />
          <LinkedRow guideKey="states">
            <Button active={percent === 0} aria-pressed={percent === 0} onClick={() => setPercent(0)}>
              {t("one")}
            </Button>
            <Button active={percent === 100} aria-pressed={percent === 100} onClick={() => setPercent(100)}>
              {t("full")}
            </Button>
            <Button
              active={magnify && canMagnify}
              aria-pressed={magnify && canMagnify}
              disabled={!canMagnify}
              onClick={() => setMagnify((m) => !m)}
            >
              {t("magnify", { times: MAGNIFY.toFixed(0) })}
            </Button>
          </LinkedRow>
          <LinkedRow guideKey="glasses">
            {CROWNS.map((g) => (
              <Button key={g} active={g === crownName} aria-pressed={g === crownName} onClick={() => setCrownName(g)}>
                <span dir="ltr">{g}</span>
              </Button>
            ))}
            <span aria-hidden="true" className="text-sm text-[var(--color-fg-2)]">+</span>
            {FLINTS.map((g) => (
              <Button key={g} active={g === flintName} aria-pressed={g === flintName} onClick={() => setFlintName(g)}>
                <span dir="ltr">{g}</span>
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
