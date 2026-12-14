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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import {
  LINES,
  VISIBLE,
  modelFlux,
  shifted,
  sizeThen,
  type LineKey,
} from "@/lib/physics/redshift";

/** Ends of the wavelength axis, nm. Hα at the largest z still fits. */
const AXIS: readonly [number, number] = [100, 3500];
const TICKS = [100, 200, 500, 1000, 2000];
const Z_MAX = 4;
const CURVE_POINTS = 700;
/** Names that go in the lower of two rows, so that neighbours never touch. */
const LOWER_ROW: readonly LineKey[] = ["hb", "ha"];
const H_ALPHA = LINES[LINES.length - 1];

/**
 * A galaxy's spectrum as it was sent and, below it, as it is received. The
 * wavelength axis is logarithmic, so a redshift slides the whole pattern
 * without changing it; that pattern is how the lines are recognised.
 */
export function RedshiftSpectrumScene() {
  const t = useTranslations("scenes.redshiftSpectrum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 350,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [z, setZ] = useState(1);

  // ---- Layout ---- two panels on one wavelength axis
  const left = u(14);
  const right = width - u(14);
  const gap = u(42);
  const top = u(44);
  const bottom = height - u(56);
  const panel = (bottom - top - gap) / 2;
  const sent = { top, bottom: top + panel };
  const got = { top: bottom - panel, bottom };
  const span = Math.log(AXIS[1] / AXIS[0]);
  const toX = (nm: number) => left + (Math.log(nm / AXIS[0]) / span) * (right - left);
  const toNm = (x: number) => AXIS[0] * Math.exp(((x - left) / (right - left)) * span);
  const toY = (p: { top: number; bottom: number }, flux: number) =>
    p.bottom - flux * (p.bottom - p.top);
  const alpha = {
    x: toX(shifted(H_ALPHA.rest, z)),
    y: toY(got, modelFlux(H_ALPHA.rest)),
  };
  const within = (p: { top: number; bottom: number }, y: number) => y >= p.top && y <= p.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    if (Math.hypot(x - alpha.x, y - alpha.y) < u(12)) return "halpha";
    if (within(got, y)) return "received";
    if (within(sent, y)) return "emitted";
    if (y > sent.bottom && y < got.top) return "stretch";
    if (y > got.bottom && x >= toX(VISIBLE[0]) && x <= toX(VISIBLE[1])) return "visible";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const colors: Record<LineKey, string> = {
      lya: tokens.purple,
      ca: tokens.amber,
      hb: tokens.cyan,
      mg: tokens.mint,
      ha: tokens.red,
    };
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };

    // ---- The visible band, in its own colours ----
    const from = toX(VISIBLE[0]);
    const to = toX(VISIBLE[1]);
    const rainbow = ctx.createLinearGradient(from, 0, to, 0);
    const strength = activeKey === "visible" ? 0.45 : 0.25;
    for (let i = 0; i <= 24; i++) {
      const c = wavelengthToRGB(VISIBLE[0] * (VISIBLE[1] / VISIBLE[0]) ** (i / 24));
      rainbow.addColorStop(i / 24, `rgba(${c.r}, ${c.g}, ${c.b}, ${strength})`);
    }
    ctx.fillStyle = rainbow;
    for (const p of [sent, got]) ctx.fillRect(from, p.top, to - from, p.bottom - p.top);

    // ---- Axes ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.axes;
    for (const p of [sent, got]) line([{ x: left, y: p.bottom }, { x: right, y: p.bottom }]);
    for (const nm of TICKS) {
      for (const p of [sent, got]) {
        line([{ x: toX(nm), y: p.bottom }, { x: toX(nm), y: p.bottom + u(4) }]);
      }
      drawLabel(ctx, String(nm), toX(nm), got.bottom + u(13), {
        ...small,
        align: "center",
        color: tokens.textLabel,
      });
    }

    // ---- Where each line went ----
    for (const l of LINES) {
      const strong = activeKey === "stretch" || (activeKey === "halpha" && l.key === "ha");
      ctx.strokeStyle = hexToRgba(colors[l.key], strong ? 1 : 0.7);
      ctx.lineWidth = u(strong ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      line([
        { x: toX(l.rest), y: sent.bottom + u(5) },
        { x: toX(shifted(l.rest, z)), y: got.top - u(2) },
      ]);
      ctx.setLineDash([]);
    }

    // ---- The two spectra ----
    const curve = (p: { top: number; bottom: number }, stretch: number, c: string, w: number) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = u(w);
      line(
        Array.from({ length: CURVE_POINTS + 1 }, (_, i) => {
          const x = left + (i / CURVE_POINTS) * (right - left);
          return { x, y: toY(p, modelFlux(toNm(x) / stretch)) };
        }),
      );
    };
    curve(sent, 1, tokens.textDim, activeKey === "emitted" ? 2.5 : 1.5);
    curve(got, 1 + z, tokens.textBright, activeKey === "received" ? 3 : 2);

    // Names of the lines, in two rows over the upper spectrum
    for (const l of LINES) {
      drawLabel(ctx, l.symbol, toX(l.rest), sent.top - u(LOWER_ROW.includes(l.key) ? 8 : 21), {
        ...small,
        align: "center",
        color: colors[l.key],
      });
    }

    ctx.fillStyle = tokens.red;
    ctx.beginPath();
    ctx.arc(alpha.x, alpha.y, u(3.5), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "halpha") {
      drawFocusRing(ctx, alpha.x, alpha.y, u(9), tokens.red, tokens.scale);
    }

    // ---- Words ----
    const words = { ...small, direction: "inherit" } as const;
    const zone = { ...words, align: "center", color: tokens.textLabel } as const;
    const zoneY = got.bottom + u(29);
    drawLabel(ctx, t("ultraviolet"), (left + from) / 2, zoneY, zone);
    drawLabel(ctx, t("visible"), (from + to) / 2, zoneY, {
      ...zone,
      color: activeKey === "visible" ? tokens.textBright : tokens.textLabel,
    });
    drawLabel(ctx, t("infrared"), (to + right) / 2, zoneY, zone);
    drawLabel(ctx, t("wavelengthAxis"), (left + right) / 2, got.bottom + u(45), zone);
    // Under the faint ultraviolet end of each curve, where nothing is drawn
    const title = { ...words, font: tokens.fontLabel } as const;
    drawLabel(ctx, t("emittedTitle"), left + u(3), sent.bottom - u(10), {
      ...title,
      color: tokens.textDim,
    });
    drawLabel(ctx, t("receivedTitle"), left + u(3), got.bottom - u(10), {
      ...title,
      color: tokens.textBright,
    });

    // ---- Measurement at the pointer: the same feature in both spectra ----
    if (pointer && pointer.x >= left && pointer.x <= right) {
      const inSent = within(sent, pointer.y);
      if (inSent || within(got, pointer.y)) {
        const rest = inSent ? toNm(pointer.x) : toNm(pointer.x) / (1 + z);
        const points = [
          { p: sent, nm: rest },
          { p: got, nm: shifted(rest, z) },
        ];
        for (const { p, nm } of points) {
          const x = toX(nm);
          if (x < left || x > right) continue;
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line([{ x, y: toY(p, modelFlux(rest)) }, { x, y: p.bottom }]);
          ctx.setLineDash([]);
          drawLabel(ctx, `${nm.toFixed(0)} nm`, x, p.bottom + u(13), {
            ...small,
            align: "center",
            color: tokens.textBright,
            plate: tokens.bg1,
          });
        }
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
              { label: t("stretch"), value: `1 + z = ${(1 + z).toFixed(2)}`, guideKey: "stretch" },
              {
                label: t("halpha"),
                value: `${shifted(H_ALPHA.rest, z).toFixed(0)} nm`,
                color: "var(--color-red)",
                guideKey: "halpha",
              },
              { label: t("size"), value: `${(100 * sizeThen(z)).toFixed(0)}%`, guideKey: "size" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("redshift")}
            guideKey="redshift"
            value={z}
            min={0}
            max={Z_MAX}
            step={0.01}
            onChange={setZ}
            display={`z = ${z.toFixed(2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
