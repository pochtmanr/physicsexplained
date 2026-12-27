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
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ZERO_CELSIUS } from "@/lib/physics/thermodynamics/entropy-ledger";
import { REAL_OCEAN_PLANT, oceanLedger } from "@/lib/physics/thermodynamics/second-law-figures";

/** Heat taken from the surface water while the engine runs, J. */
const HEAT = 1000;
/** Smallest gap kept between the two temperatures, K. */
const GAP = 1;
/** End of the scale of efficiencies. */
const SCALE_TOP = 0.1;
/** The published range holds for a gap near 22 K; below this limit it is left out. */
const REAL_FROM = 0.06;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * An engine that takes its heat from the sea. With the surface water alone it
 * stands still. With cold water from the deep it runs, and the two temperatures
 * limit the share of the heat it can turn into work.
 */
export function PerpetualMotionScene() {
  const t = useTranslations("scenes.perpetualMotion");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [deepOn, setDeepOn] = useState(false);
  const [surface, setSurface] = useState(25);
  const [deep, setDeep] = useState(5);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 390,
    minHeight: 350,
    initialWidth: 640,
    fullView: "fill",
  });
  const ledger = oceanLedger(HEAT, surface + ZERO_CELSIUS, deepOn ? deep + ZERO_CELSIUS : null);
  const showReal = ledger.limit >= REAL_FROM;

  // ---- Layout: the engine between two layers of water, then the scale ----
  const u = (n: number) => n * tokens.scale;
  const bar = u(28);
  const surfaceTop = u(10);
  const scaleH = u(76);
  const deepTop = height - scaleH - bar;
  const midY = (surfaceTop + bar + deepTop) / 2;
  const r = u(24);
  const cx = width * 0.3;
  const workFrom = cx + r + u(5);
  const workTo = Math.min(width - u(10), workFrom + u(180));
  const scaleX0 = u(16);
  const scaleX1 = width - u(28);
  const scaleY = height - u(30);
  const toX = (share: number) => scaleX0 + (share / SCALE_TOP) * (scaleX1 - scaleX0);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y <= surfaceTop + bar) return "surface";
    if (y >= deepTop && y <= deepTop + bar) return "deep";
    if (y > deepTop + bar) {
      const inReal =
        showReal && x >= toX(REAL_OCEAN_PLANT.low) - u(4) && x <= toX(REAL_OCEAN_PLANT.high) + u(4);
      return inReal ? "real" : "limit";
    }
    if (ledger.runs && x >= workFrom && x <= workTo && Math.abs(y - midY) <= u(24)) return "work";
    if (ledger.runs && y > midY + r && x >= cx - u(12) && x <= cx + u(76)) return "rejected";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const hud = { bounds, font: tokens.fontHud } as const;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    // ---- The two layers of water ----
    for (const [key, top, color, celsius, present] of [
      ["surface", surfaceTop, tokens.red, surface, true],
      ["deep", deepTop, tokens.blue, deep, deepOn],
    ] as const) {
      if (present) {
        ctx.fillStyle = hexToRgba(color, on(key) ? 0.4 : 0.25);
        ctx.fillRect(u(8), top, width - u(16), bar);
      }
      ctx.strokeStyle = present ? color : tokens.axes;
      ctx.lineWidth = u(on(key) ? 2 : 1);
      ctx.setLineDash(present ? [] : [u(4), u(4)]);
      ctx.strokeRect(u(8), top, width - u(16), bar);
      ctx.setLineDash([]);
      drawLabel(ctx, t(present ? key : "noDeep"), u(16), top + bar / 2, {
        ...hud,
        color: present ? tokens.textBright : tokens.textLabel,
        direction: "inherit",
      });
      if (present) {
        drawLabel(ctx, `${celsius} °C`, width - u(16), top + bar / 2, {
          ...hud,
          color: tokens.textBright,
          align: "right",
        });
      }
    }

    // ---- The engine ----
    const color = ledger.runs ? tokens.textDim : tokens.red;
    ctx.fillStyle = hexToRgba(color, 0.15);
    ctx.strokeStyle = color;
    ctx.lineWidth = u(2.5);
    ctx.beginPath();
    ctx.arc(cx, midY, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (ledger.runs) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, midY, u(5), 0, Math.PI * 2);
      ctx.fill();

      const gap = u(5);
      const arrow = (
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        joules: number,
        ink: string,
        strong: boolean,
      ) => {
        const w = u(1.5 + 4 * Math.sqrt(joules / HEAT)) + (strong ? u(1) : 0);
        drawArrow(ctx, x0, y0, x1, y1, ink, w, w * 1.6 + u(6));
      };
      const inFrom = surfaceTop + bar + gap;
      const inTo = midY - r - gap;
      const outFrom = midY + r + gap;
      const outTo = deepTop - gap;
      arrow(cx, inFrom, cx, inTo, ledger.heat, tokens.red, on("surface"));
      arrow(cx, outFrom, cx, outTo, ledger.rejected, tokens.blue, on("rejected"));
      arrow(workFrom, midY, workTo, midY, ledger.work, tokens.mint, on("work"));
      drawLabel(ctx, `${ledger.heat.toFixed(0)} J`, cx + u(16), (inFrom + inTo) / 2, {
        ...hud,
        color: tokens.red,
      });
      drawLabel(ctx, `≥ ${ledger.rejected.toFixed(0)} J`, cx + u(16), (outFrom + outTo) / 2, {
        ...hud,
        color: tokens.blue,
      });
      drawLabel(ctx, `≤ ${ledger.work.toFixed(0)} J`, (workFrom + workTo) / 2, midY - u(17), {
        ...hud,
        color: tokens.mint,
        align: "center",
      });
      drawLabel(ctx, t("work"), (workFrom + workTo) / 2, midY + u(17), {
        ...small,
        align: "center",
        direction: "inherit",
      });
    } else {
      const d = r * 0.5;
      ctx.lineWidth = u(4);
      ctx.beginPath();
      ctx.moveTo(cx - d, midY - d);
      ctx.lineTo(cx + d, midY + d);
      ctx.moveTo(cx - d, midY + d);
      ctx.lineTo(cx + d, midY - d);
      ctx.stroke();
      drawLabel(ctx, t("stalled"), workFrom + u(6), midY, {
        ...hud,
        color: tokens.textBright,
        direction: "inherit",
      });
    }

    // ---- The scale: the limit, and what real plants would reach ----
    drawLabel(ctx, t("scaleTitle"), scaleX0, deepTop + bar + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    const thick = u(10);
    ctx.fillStyle = hexToRgba(tokens.mint, on("limit") ? 0.5 : 0.3);
    ctx.fillRect(scaleX0, scaleY - thick / 2, toX(ledger.limit) - scaleX0, thick);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(scaleX0, scaleY - thick / 2, scaleX1 - scaleX0, thick);
    for (const percent of [0, 5, 10]) {
      const x = toX(percent / 100);
      ctx.beginPath();
      ctx.moveTo(x, scaleY + thick / 2);
      ctx.lineTo(x, scaleY + thick / 2 + u(4));
      ctx.stroke();
      drawLabel(ctx, `${percent}%`, x, scaleY + u(18), { ...small, align: "center" });
    }
    if (showReal) {
      const x0 = toX(REAL_OCEAN_PLANT.low);
      const x1 = toX(REAL_OCEAN_PLANT.high);
      ctx.fillStyle = hexToRgba(tokens.amber, on("real") ? 0.9 : 0.6);
      ctx.fillRect(x0, scaleY - thick / 2, x1 - x0, thick);
      drawLabel(ctx, t("realMark"), (x0 + x1) / 2, scaleY - u(14), {
        ...small,
        color: tokens.amber,
        align: "center",
        direction: "inherit",
      });
    }
    const limitX = toX(ledger.limit);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("limit") ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(limitX, scaleY - thick / 2 - u(3));
    ctx.lineTo(limitX, scaleY + thick / 2 + u(3));
    ctx.stroke();
    drawLabel(ctx, t("limitMark"), limitX, scaleY - u(14), {
      ...small,
      color: tokens.mint,
      align: "center",
      direction: "inherit",
    });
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
          <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
            {t(deepOn ? "runsText" : "stalledText")}
          </p>
          <SceneReadout
            items={[
              {
                label: t("limit"),
                value: `${(ledger.limit * 100).toFixed(1)}%`,
                color: "var(--color-mint)",
                guideKey: "limit",
              },
              {
                label: t("work"),
                value: ledger.runs ? `≤ ${ledger.work.toFixed(0)} J` : "0 J",
                color: "var(--color-mint)",
                guideKey: "work",
              },
              {
                label: t("rejected"),
                value: ledger.runs ? `≥ ${ledger.rejected.toFixed(0)} J` : "0 J",
                color: "var(--color-blue)",
                guideKey: "rejected",
              },
              {
                label: t("real"),
                value: showReal
                  ? `${REAL_OCEAN_PLANT.low * 100}–${REAL_OCEAN_PLANT.high * 100}%`
                  : "–",
                color: "var(--color-amber)",
                guideKey: "real",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="water">
            {(
              [
                ["surfaceOnly", false],
                ["withDeep", true],
              ] as const
            ).map(([key, value]) => (
              <Button
                key={key}
                active={deepOn === value}
                aria-pressed={deepOn === value}
                onClick={() => setDeepOn(value)}
              >
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("surface")}
            guideKey="surface"
            value={surface}
            min={10}
            max={30}
            step={1}
            onChange={(v) => setSurface(Math.max(deep + GAP, v))}
            display={`${surface} °C`}
          />
          <SceneSlider
            label={t("deep")}
            guideKey="deep"
            value={deep}
            min={2}
            max={24}
            step={1}
            onChange={(v) => {
              setDeep(Math.min(surface - GAP, v));
              setDeepOn(true);
            }}
            display={`${deep} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
