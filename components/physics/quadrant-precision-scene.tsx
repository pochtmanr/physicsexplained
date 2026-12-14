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
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  EYE_LIMIT_MM,
  arcLengthMm,
  finestReadableArcmin,
  finestStep,
  transversalDots,
} from "@/lib/physics/quadrant";

/** Real instruments: radius in metres. The names are translated. */
const INSTRUMENTS = [
  { key: "pocket", r: 0.067 },
  { key: "tycho", r: 2 },
  { key: "samarkand", r: 40 },
] as const;

// Axes of the graph, both logarithmic.
const R_MIN = 0.05;
const R_MAX = 50;
const L_MIN = 0.01;
const L_MAX = 20;
/** Width of scale shown in the magnified patch, mm. */
const PATCH_MM = 12;
/** Divisions an instrument maker would cut, arcminutes. */
const STEPS = [60, 30, 10, 5, 1, 1 / 6];
/** Lines closer than this are left out of the patch, mm. */
const LINE_GAP_MM = 0.2;
/** With transversals the lines can stay at least this far apart, mm. */
const MAIN_STEPS = [60, 10, 1];
const MAIN_GAP_MM = 1;
const PARTS = 10;
/** The pointer stands this many tenths past a division. */
const POINTER_PART = 6;

const formatRadius = (r: number) => (r < 1 ? `${(r * 100).toFixed(1)} cm` : `${r.toFixed(2)} m`);
const formatMm = (mm: number) =>
  mm < 0.1 ? `${mm.toFixed(3)} mm` : mm < 10 ? `${mm.toFixed(2)} mm` : `${mm.toFixed(1)} mm`;
const formatAngle = (arcmin: number) =>
  arcmin >= 1 ? `${arcmin.toFixed(1)}′` : `${(arcmin * 60).toFixed(1)}″`;
/** An angle on the scale such as 40°06′36″, from arcminutes. */
function formatDms(arcmin: number): string {
  const total = Math.round(arcmin * 60);
  const two = (n: number) => String(n).padStart(2, "0");
  const [d, m, s] = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60];
  return `${d}°${m || s ? `${two(m)}′` : ""}${s ? `${two(s)}″` : ""}`;
}

export function QuadrantPrecisionScene() {
  const t = useTranslations("scenes.quadrantPrecision");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8,
    maxHeight: 500,
    minHeight: 430,
    initialWidth: 600,
    fullView: "fill",
  });
  const [radius, setRadius] = useState(2);
  const [transversals, setTransversals] = useState(true);

  const arcminute = arcLengthMm(radius, 1);

  // ---- Layout: the graph above, the patch of scale below ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const patchH = Math.max(u(110), height * 0.25);
  const patch = {
    left: u(12),
    right: width - u(12),
    top: height - patchH - u(8) + u(40),
    bottom: height - u(8),
  };
  const plot = {
    left: u(48),
    right: width - u(16),
    top: u(28),
    bottom: patch.top - u(40) - u(42),
  };
  const toX = (r: number) =>
    plot.left + (Math.log(r / R_MIN) / Math.log(R_MAX / R_MIN)) * (plot.right - plot.left);
  const toY = (mm: number) =>
    plot.bottom - (Math.log(mm / L_MIN) / Math.log(L_MAX / L_MIN)) * (plot.bottom - plot.top);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py > plot.bottom + u(30)) return transversals ? "transversals" : "arcminute";
    for (const { r } of INSTRUMENTS) {
      if (Math.hypot(px - toX(r), py - toY(arcLengthMm(r, 1))) < u(12)) return "instrument";
    }
    if (px < plot.left || px > plot.right || py < plot.top || py > plot.bottom) return null;
    if (Math.abs(py - toY(EYE_LIMIT_MM)) < u(8)) return "finest";
    if (Math.abs(px - toX(radius)) < u(8)) return "radius";
    return "arcminute";
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Graph ----
    const limitY = toY(EYE_LIMIT_MM);
    ctx.fillStyle = hexToRgba(tokens.red, 0.07);
    ctx.fillRect(plot.left, limitY, plot.right - plot.left, plot.bottom - limitY);
    ctx.lineWidth = 1;
    for (const r of [0.1, 1, 10]) {
      ctx.strokeStyle = tokens.grid;
      line(toX(r), plot.top, toX(r), plot.bottom);
      drawLabel(ctx, `${r} m`, toX(r), plot.bottom + u(12), { ...small, align: "center" });
    }
    for (const mm of [0.01, 0.1, 1, 10]) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(mm), plot.right, toY(mm));
      drawLabel(ctx, String(mm), plot.left - u(6), toY(mm), { ...small, align: "right" });
    }
    // Short marks at 2 to 9 of every decade show that the axes are logarithmic.
    ctx.strokeStyle = tokens.axes;
    for (let k = 1; k < 10; k++) {
      for (const p of [0.01, 0.1, 1, 10]) {
        if (k * p >= R_MIN && k * p <= R_MAX) {
          line(toX(k * p), plot.bottom, toX(k * p), plot.bottom - u(k === 1 ? 6 : 3));
        }
        if (k * p >= L_MIN && k * p <= L_MAX) {
          line(plot.left, toY(k * p), plot.left + u(k === 1 ? 6 : 3), toY(k * p));
        }
      }
    }
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();

    drawLabel(ctx, t("graphTitle"), u(8), u(12), {
      bounds,
      color: tokens.textDim,
      direction: "inherit",
      font: tokens.fontLabel,
    });
    drawLabel(ctx, t("radiusAxis"), plot.right, plot.bottom + u(27), {
      ...small,
      align: "right",
      direction: "inherit",
    });

    // The eye's limit.
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(activeKey === "finest" ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, limitY, plot.right, limitY);
    ctx.setLineDash([]);
    drawLabel(ctx, t("eyeLimit"), plot.right - u(4), limitY + u(11), {
      ...small,
      color: tokens.red,
      align: "right",
      direction: "inherit",
    });

    // The law: length grows in step with the radius.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "arcminute" || activeKey === "degree" ? 3 : 2);
    line(
      toX(R_MIN),
      toY(arcLengthMm(R_MIN, 1)),
      toX(R_MAX),
      toY(arcLengthMm(R_MAX, 1)),
    );

    // Cursor at the chosen radius.
    const cursor = { x: toX(radius), y: toY(arcminute) };
    ctx.strokeStyle = activeKey === "radius" ? tokens.cyan : tokens.axes;
    ctx.lineWidth = activeKey === "radius" ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cursor.x, plot.bottom);
    ctx.lineTo(cursor.x, cursor.y);
    ctx.lineTo(plot.left, cursor.y);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const { key, r } of INSTRUMENTS) {
      const x = toX(r);
      const y = toY(arcLengthMm(r, 1));
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "instrument") drawFocusRing(ctx, x, y, u(9), tokens.amber, scale);
      // Above and left of the line, or below and right of it for the one at the left edge.
      const right = key !== "pocket";
      drawLabel(ctx, t(key), right ? x - u(9) : x + u(11), right ? y - u(9) : y + u(5), {
        bounds,
        color: tokens.amber,
        align: right ? "right" : "left",
        direction: "inherit",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      });
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.fillStyle = tokens.bg1;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(cursor.x, cursor.y, u(6.5), 0, Math.PI * 2);
    ctx.stroke();

    // Measurement guidelines under the pointer.
    if (
      pointer &&
      pointer.x >= plot.left &&
      pointer.x <= plot.right &&
      pointer.y >= plot.top &&
      pointer.y <= plot.bottom
    ) {
      const r = R_MIN * (R_MAX / R_MIN) ** ((pointer.x - plot.left) / (plot.right - plot.left));
      const mm = arcLengthMm(r, 1);
      const y = toY(mm);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, formatMm(mm), plot.left + u(2), y, { ...plate, color: tokens.cyan });
      drawLabel(ctx, formatRadius(r), pointer.x, plot.bottom - u(3), {
        ...plate,
        color: tokens.textBright,
        align: "center",
        baseline: "bottom",
      });
    }

    // ---- Magnified patch ----
    const pxPerMm = (patch.right - patch.left) / PATCH_MM;
    const limb = { top: patch.top, bottom: patch.bottom - u(22) };
    drawLabel(ctx, t("patchTitle"), u(8), patch.top - u(27), {
      bounds,
      color: tokens.textDim,
      direction: "inherit",
      font: tokens.fontLabel,
    });
    ctx.fillStyle = hexToRgba(tokens.amber, 0.1);
    ctx.fillRect(patch.left, limb.top, patch.right - patch.left, limb.bottom - limb.top);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    line(patch.left, limb.top, patch.right, limb.top);
    line(patch.left, limb.bottom, patch.right, limb.bottom);

    const main = finestStep(radius, MAIN_STEPS, MAIN_GAP_MM);
    const fine = finestStep(radius, STEPS, LINE_GAP_MM);
    const base = 40 * 60; // the patch is cut out near 40°
    const readingAt = base + (main * POINTER_PART) / PARTS;
    const centre = (patch.left + patch.right) / 2;
    const xOf = (arcmin: number) =>
      centre + arcLengthMm(radius, arcmin - readingAt) * pxPerMm;
    const halfSpan = PATCH_MM / 2 / arcLengthMm(radius, 1);

    ctx.save();
    ctx.beginPath();
    ctx.rect(patch.left, limb.top - u(16), patch.right - patch.left, limb.bottom - limb.top + u(20));
    ctx.clip();
    if (!transversals) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1;
      const from = Math.ceil((readingAt - halfSpan - base) / fine);
      const to = Math.floor((readingAt + halfSpan - base) / fine);
      for (let i = from; i <= to; i++) {
        const x = xOf(base + i * fine);
        line(x, limb.top, x, limb.top + (limb.bottom - limb.top) * 0.45);
      }
    }
    const first = Math.floor((readingAt - halfSpan - base) / main) - 1;
    const last = Math.ceil((readingAt + halfSpan - base) / main) + 1;
    const focusDots = activeKey === "transversals";
    if (transversals) {
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.3);
      ctx.lineWidth = 1;
      for (let k = 1; k < PARTS; k++) {
        const y = limb.top + ((limb.bottom - limb.top) * k) / PARTS;
        line(patch.left, y, patch.right, y);
      }
    }
    for (let i = first; i <= last; i++) {
      const x = xOf(base + i * main);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      line(x, limb.top, x, limb.bottom);
      if (!transversals) continue;
      const step = arcLengthMm(radius, main) * pxPerMm;
      ctx.fillStyle = tokens.mint;
      for (const { along, down } of transversalDots(PARTS)) {
        ctx.beginPath();
        ctx.arc(
          x + along * step,
          limb.top + down * (limb.bottom - limb.top),
          u(focusDots ? 2.6 : 1.8),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    ctx.restore();

    // Numbers on the main divisions, as many as fit, in order from the left.
    let free = patch.left;
    ctx.font = tokens.fontHudSmall;
    for (let i = first; i <= last; i++) {
      const text = formatDms(base + i * main);
      const w = ctx.measureText(text).width;
      const x = xOf(base + i * main);
      if (x - w / 2 < free || x + w / 2 > patch.right) continue;
      drawLabel(ctx, text, x, limb.top - u(9), { ...small, align: "center" });
      free = x + w / 2 + u(8);
    }

    // The pointer's edge, and what it reads.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    line(centre, limb.top, centre, limb.bottom + u(6));
    if (transversals) {
      const y = limb.top + ((limb.bottom - limb.top) * POINTER_PART) / PARTS;
      drawFocusRing(ctx, centre, y, u(7), tokens.mint, scale);
    }
    drawLabel(ctx, formatDms(readingAt), centre, limb.bottom + u(14), {
      bounds,
      color: tokens.cyan,
      align: "center",
      font: tokens.fontHud,
    });
    // Scale bar.
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(1.5);
    const barY = limb.bottom + u(14);
    line(patch.left, barY, patch.left + pxPerMm, barY);
    drawLabel(ctx, "1 mm", patch.left + pxPerMm + u(6), barY, small);
  });

  const { props: instrumentLink } = useFigureLinkTarget("instrument", "scene");
  const { props: transversalLink } = useFigureLinkTarget("transversals", "scene");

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
                label: t("arcminute"),
                value: formatMm(arcminute),
                color: "var(--color-cyan)",
                guideKey: "arcminute",
              },
              {
                label: t("degree"),
                value: formatMm(arcLengthMm(radius, 60)),
                guideKey: "degree",
              },
              {
                label: t("finest"),
                value: formatAngle(finestReadableArcmin(radius)),
                color: "var(--color-red)",
                guideKey: "finest",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            // Even steps of the slider multiply the radius by the same factor.
            value={Math.log10(radius)}
            min={-1.3}
            max={1.6}
            step={0.01}
            onChange={(v) => setRadius(10 ** v)}
            display={formatRadius(radius)}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...instrumentLink}>
            {INSTRUMENTS.map(({ key, r }) => (
              <Button key={key} active={radius === r} onClick={() => setRadius(r)}>
                {t(key)}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...transversalLink}>
            <Button
              active={transversals}
              aria-pressed={transversals}
              onClick={() => setTransversals((on) => !on)}
            >
              {t("transversals")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
