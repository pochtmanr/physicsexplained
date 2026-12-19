"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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
  useFigureLinkTarget,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  DEFAULT_CURRENT_PARAMS,
  HG_LOWEST_EV,
  HG_RESONANCE_EV,
  collectorCurrent,
  currentCurve,
  findDips,
  makeEnsemble,
} from "@/lib/physics/quantum/franck-hertz";

const MAX_V = 30;
const SAMPLES = 600;
type Level = "3P1" | "3P0";

/** A row of buttons that stands for one guide entry in the hover link. */
function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

export function FranckHertzCurveScene() {
  const t = useTranslations("scenes.franckHertzCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 280,
    initialWidth: 560,
    fullView: "fill",
  });
  const [level, setLevel] = useState<Level>("3P1");
  const [mfp, setMfp] = useState(DEFAULT_CURRENT_PARAMS.mfpRatio);
  const [contact, setContact] = useState(DEFAULT_CURRENT_PARAMS.contactV);
  const [cursor, setCursor] = useState(15);

  const ensemble = useMemo(() => makeEnsemble(1500, DEFAULT_CURRENT_PARAMS.spreadEv), []);
  const params = useMemo(
    () => ({
      ...DEFAULT_CURRENT_PARAMS,
      excitationEv: level === "3P1" ? HG_RESONANCE_EV : HG_LOWEST_EV,
      mfpRatio: mfp,
      contactV: contact,
    }),
    [level, mfp, contact],
  );
  const curve = useMemo(() => currentCurve(params, MAX_V, SAMPLES, ensemble), [params, ensemble]);
  const dips = useMemo(() => findDips(curve), [curve]);
  const iMax = Math.max(...curve.map((p) => p.i), 1e-9);
  const spacings = dips.slice(1).map((d, k) => d.v - dips[k].v);
  const meanSpacing =
    dips.length >= 2 ? (dips[dips.length - 1].v - dips[0].v) / (dips.length - 1) : null;
  const growth = spacings.length >= 2 ? spacings[spacings.length - 1] - spacings[0] : null;
  const cursorI = collectorCurrent(cursor, params, ensemble);

  const u = (n: number) => n * tokens.scale;
  const plotL = u(46);
  const plotR = width - u(14);
  const plotT = u(40); // room for the spacing dimension lines
  const plotB = height - u(34);
  const xOf = (v: number) => plotL + (v / MAX_V) * (plotR - plotL);
  const yOf = (i: number) => plotB - (i / (iMax * 1.08)) * (plotB - plotT);
  const dimY = plotT - u(16);

  const hover = useSceneHover(canvasRef, (px, py) => {
    for (let k = 0; k < dips.length; k++) {
      const x = xOf(dips[k].v);
      if (Math.abs(px - x) <= u(9) && py >= dimY - u(10) && py <= plotB) return k === 0 ? "firstDip" : "spacing";
    }
    if (py >= dimY - u(12) && py <= dimY + u(10) && px >= plotL && px <= plotR) return "spacing";
    if (Math.abs(px - xOf(cursor)) <= u(8) && py >= plotT && py <= plotB) return "cursor";
    if (contact > 0 && Math.abs(px - xOf(contact)) <= u(6) && py >= plotT && py <= plotB) return "contact";
    if (px >= plotL && px <= plotR && py >= plotT && py <= plotB) {
      const v = ((px - plotL) / (plotR - plotL)) * MAX_V;
      const k = Math.round((v / MAX_V) * SAMPLES);
      const p = curve[Math.min(Math.max(k, 0), SAMPLES)];
      if (Math.abs(yOf(p.i) - py) <= u(10)) return "current";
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

    // Grid and axes
    const { ticks: vTicks, step: vStep } = niceTicks(0, MAX_V, width > 480 ? 6 : 3);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const v of vTicks) {
      if (v === 0) continue;
      ctx.moveTo(xOf(v), plotT);
      ctx.lineTo(xOf(v), plotB);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(plotL, plotT);
    ctx.lineTo(plotL, plotB);
    ctx.lineTo(plotR, plotB);
    ctx.stroke();
    for (const v of vTicks) {
      drawLabel(ctx, formatTick(v, vStep), xOf(v), plotB + u(11), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("xAxis"), plotR, plotB + u(25), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      direction: "inherit",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, t("yAxis"), plotL + u(4), plotT + u(8), {
      bounds,
      color: tokens.textLabel,
      direction: "inherit",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // Contact potential: the voltage the electrons must first make up.
    if (contact > 0) {
      const focused = activeKey === "contact";
      ctx.fillStyle = hexToRgba(tokens.axes, focused ? 0.18 : 0.08);
      ctx.fillRect(plotL, plotT, xOf(contact) - plotL, plotB - plotT);
      ctx.strokeStyle = focused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = focused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(xOf(contact), plotT);
      ctx.lineTo(xOf(contact), plotB);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, "U_c", xOf(contact) + u(3), plotB - u(10), {
        bounds,
        color: focused ? tokens.textBright : tokens.textLabel,
        font: tokens.fontHudSmall,
      });
    }

    // Dip markers and dimension lines between neighbouring dips.
    const spacingFocus = activeKey === "spacing" || activeKey === "growth" || activeKey === "mfp";
    for (let k = 0; k < dips.length; k++) {
      const x = xOf(dips[k].v);
      const first = k === 0;
      const focus = (first && (activeKey === "firstDip" || activeKey === "contact")) || spacingFocus;
      ctx.strokeStyle = focus ? tokens.magenta : hexToRgba(tokens.magenta, 0.55);
      ctx.lineWidth = focus ? u(1.5) : 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x, dimY - u(6));
      ctx.lineTo(x, yOf(dips[k].i));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = tokens.fontHudSmall;
    for (let k = 1; k < dips.length; k++) {
      const x0 = xOf(dips[k - 1].v);
      const x1 = xOf(dips[k].v);
      const color = spacingFocus ? tokens.magenta : hexToRgba(tokens.magenta, 0.8);
      ctx.strokeStyle = color;
      ctx.lineWidth = spacingFocus ? u(1.5) : 1;
      ctx.beginPath();
      ctx.moveTo(x0, dimY);
      ctx.lineTo(x1, dimY);
      // Arrow heads
      for (const [x, dir] of [
        [x0, 1],
        [x1, -1],
      ] as const) {
        ctx.moveTo(x + dir * u(5), dimY - u(3));
        ctx.lineTo(x, dimY);
        ctx.lineTo(x + dir * u(5), dimY + u(3));
      }
      ctx.stroke();
      const label = (dips[k].v - dips[k - 1].v).toFixed(2);
      if (ctx.measureText(label).width + u(8) < x1 - x0) {
        drawLabel(ctx, label, (x0 + x1) / 2, dimY - u(9), {
          bounds,
          color,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
    }
    if (dips.length >= 2) {
      drawLabel(ctx, "ΔU (V)", plotL - u(4), dimY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }

    // The curve
    const curveFocus = activeKey === "current" || activeKey === "level";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(curveFocus ? 3 : 2);
    ctx.beginPath();
    curve.forEach((p, k) => {
      if (k === 0) ctx.moveTo(xOf(p.v), yOf(p.i));
      else ctx.lineTo(xOf(p.v), yOf(p.i));
    });
    ctx.stroke();

    // First dip ring
    if (dips.length > 0 && activeKey === "firstDip") {
      drawFocusRing(ctx, xOf(dips[0].v), yOf(dips[0].i), u(8), tokens.magenta, tokens.scale);
    }

    // Cursor: the accelerating voltage of FIG.05a.
    const cx = xOf(cursor);
    const cursorFocus = activeKey === "cursor";
    ctx.strokeStyle = cursorFocus ? tokens.amber : hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = cursorFocus ? u(2) : u(1.2);
    ctx.beginPath();
    ctx.moveTo(cx, plotT);
    ctx.lineTo(cx, plotB);
    ctx.stroke();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(cx, yOf(cursorI), u(4.5), 0, Math.PI * 2);
    ctx.fill();

    // Measurement guidelines under the pointer.
    if (pointer && pointer.x >= plotL && pointer.x <= plotR && pointer.y >= plotT && pointer.y <= plotB) {
      const v = ((pointer.x - plotL) / (plotR - plotL)) * MAX_V;
      const i = collectorCurrent(v, params, ensemble);
      const px = xOf(v);
      const py = yOf(i);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plotL, py);
      ctx.lineTo(px, py);
      ctx.lineTo(px, plotB);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(px, py, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, ((i / iMax) * 100).toFixed(0), plotL - u(4), py, {
        bounds,
        color: tokens.cyan,
        align: "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      drawLabel(ctx, `${v.toFixed(2)} V`, px, plotB - u(3), {
        bounds,
        color: tokens.textBright,
        align: "center",
        baseline: "bottom",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  }, [tokens, width, height, curve, dips, cursor, cursorI, contact, activeKey, pointer, params, ensemble, iMax, t]);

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
                label: t("firstDip"),
                value: dips.length > 0 ? `${dips[0].v.toFixed(2)} V` : "—",
                color: "var(--color-magenta)",
                guideKey: "firstDip",
              },
              {
                label: t("spacing"),
                value: meanSpacing !== null ? `${meanSpacing.toFixed(2)} V` : "—",
                color: "var(--color-magenta)",
                guideKey: "spacing",
              },
              {
                label: t("growth"),
                value: growth !== null ? `${growth >= 0 ? "+" : ""}${growth.toFixed(2)} V` : "—",
                guideKey: "growth",
              },
              {
                label: t("current"),
                value: `${((cursorI / iMax) * 100).toFixed(0)}`,
                color: "var(--color-cyan)",
                guideKey: "current",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="level">
            <span className="text-xs text-[var(--color-fg-3)]">{t("level")}</span>
            <Button active={level === "3P1"} onClick={() => setLevel("3P1")}>
              6³P₁ · {HG_RESONANCE_EV.toFixed(2)} eV
            </Button>
            <Button active={level === "3P0"} onClick={() => setLevel("3P0")}>
              6³P₀ · {HG_LOWEST_EV.toFixed(2)} eV
            </Button>
          </LinkedRow>
          <SceneSlider
            label="λ/L"
            ariaLabel={t("mfp")}
            guideKey="mfp"
            value={mfp}
            min={0.001}
            max={0.03}
            step={0.001}
            onChange={setMfp}
            display={mfp.toFixed(3)}
          />
          <SceneSlider
            label={<>U<sub>c</sub></>}
            ariaLabel={t("contact")}
            guideKey="contact"
            value={contact}
            min={0}
            max={3}
            step={0.1}
            onChange={setContact}
            display={`${contact.toFixed(1)} V`}
          />
          <SceneSlider
            label="U"
            ariaLabel={t("cursor")}
            guideKey="cursor"
            value={cursor}
            min={0}
            max={MAX_V}
            step={0.1}
            onChange={setCursor}
            display={`${cursor.toFixed(1)} V`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
