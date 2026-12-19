"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
import { bohrRadiusM } from "@/lib/physics/quantum/bohr";
import {
  correspondenceRatio,
  jumpFrequencyHz,
  orbitalFrequencyHz,
} from "@/lib/physics/quantum/correspondence";

/** Range of the graph: n on a log axis, the ratio on a linear one. */
const N_MAX = 1000;
const LOG_LO = 0; // n = 1
const LOG_HI = Math.log10(N_MAX);
const Y_LO = 0.8;
const Y_HI = 3.4;
const STEPS = [1, 2, 3] as const;
/** Below this n every integer level gets a dot on the chosen curve. */
const DOTS_UP_TO = 30;

function formatHz(f: number): string {
  const units: [number, string][] = [
    [1e15, "PHz"],
    [1e12, "THz"],
    [1e9, "GHz"],
    [1e6, "MHz"],
  ];
  for (const [scale, unit] of units) {
    if (f >= scale) return `${(f / scale).toPrecision(4)} ${unit}`;
  }
  return `${(f / 1e3).toPrecision(4)} kHz`;
}

function formatSize(m: number): string {
  return m >= 1e-6 ? `${(m * 1e6).toPrecision(3)} µm` : `${(m * 1e9).toPrecision(3)} nm`;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

export function BohrCorrespondenceScene() {
  const t = useTranslations("scenes.bohrCorrespondence");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 280,
    initialWidth: 560,
    fullView: "fill",
  });
  const [n, setN] = useState(10);
  const [dn, setDn] = useState<(typeof STEPS)[number]>(1);

  const u = (v: number) => v * tokens.scale;
  const plotL = u(46);
  const plotR = width - u(14);
  const plotT = u(18);
  const plotB = height - u(36);
  const xOf = (nn: number) => plotL + ((Math.log10(nn) - LOG_LO) / (LOG_HI - LOG_LO)) * (plotR - plotL);
  const nOf = (x: number) => 10 ** (LOG_LO + ((x - plotL) / (plotR - plotL)) * (LOG_HI - LOG_LO));
  const yOf = (r: number) => plotB - ((r - Y_LO) / (Y_HI - Y_LO)) * (plotB - plotT);

  const ratio = correspondenceRatio(n, dn);
  const fOrb = orbitalFrequencyHz(n);
  const nu = jumpFrequencyHz(n, n - dn);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const sx = xOf(n);
    const sy = yOf(Math.min(ratio, Y_HI));
    if (Math.hypot(px - sx, py - sy) <= u(10)) return "jump";
    if (px < plotL || px > plotR || py < plotT - u(4) || py > plotB + u(4)) return null;
    const nn = nOf(px);
    if (nn > dn && Math.abs(py - yOf(correspondenceRatio(nn, dn))) <= u(9)) return "ratio";
    if (Math.abs(py - yOf(1)) <= u(9)) return "orbit";
    return null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // Axes and ticks
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotL, plotT);
    ctx.lineTo(plotL, plotB);
    ctx.lineTo(plotR, plotB);
    ctx.stroke();
    const { ticks, step } = niceTicks(Y_LO, Y_HI, plotB - plotT > u(220) ? 6 : 4);
    for (const tick of ticks) {
      const y = yOf(tick);
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(plotL, y);
      ctx.lineTo(plotR, y);
      ctx.stroke();
      drawLabel(ctx, formatTick(tick, step), plotL - u(5), y, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    for (const nn of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) {
      const x = xOf(nn);
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(x, plotB);
      ctx.lineTo(x, plotB + u(4));
      ctx.stroke();
      drawLabel(ctx, String(nn), x, plotB + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("nAxis"), plotR, plotB + u(27), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      direction: "inherit",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, "ν / (Δn · f_orb)", plotL + u(6), plotT, {
      bounds,
      color: tokens.textLabel,
      direction: "ltr",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // Classical line: the orbit radiates at f_orb and its harmonics.
    const orbitFocus = activeKey === "orbit";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(orbitFocus ? 3 : 1.5);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(plotL, yOf(1));
    ctx.lineTo(plotR, yOf(1));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, t("classical"), plotR - u(4), yOf(1) - u(10), {
      bounds,
      color: orbitFocus ? tokens.textBright : tokens.cyan,
      align: "right",
      direction: "inherit",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // Quantum curves, one per Δn; the chosen one in full strength.
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotL, plotT, plotR - plotL, plotB - plotT);
    ctx.clip();
    const curveFocus = activeKey === "ratio" || activeKey === "dn";
    for (const s of STEPS) {
      const chosen = s === dn;
      ctx.strokeStyle = chosen ? tokens.magenta : hexToRgba(tokens.magenta, 0.35);
      ctx.lineWidth = chosen ? u(curveFocus ? 3 : 2) : u(1.25);
      ctx.beginPath();
      const samples = 240;
      const lo = Math.log10(s + 1);
      for (let k = 0; k <= samples; k++) {
        const nn = 10 ** (lo + ((LOG_HI - lo) * k) / samples);
        const x = xOf(nn);
        const y = yOf(Math.min(correspondenceRatio(nn, s), Y_HI + 1));
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Real levels are whole numbers: dots on the chosen curve.
    ctx.fillStyle = tokens.magenta;
    for (let k = dn + 1; k <= DOTS_UP_TO; k++) {
      const r = correspondenceRatio(k, dn);
      if (r > Y_HI) continue;
      ctx.beginPath();
      ctx.arc(xOf(k), yOf(r), u(2.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Labels of the three curves near their start.
    for (const s of STEPS) {
      const nn = s === 1 ? 2.6 : s === 2 ? 6 : 10;
      const r = correspondenceRatio(nn, s);
      if (r > Y_HI) continue;
      drawLabel(ctx, `Δn = ${s}`, xOf(nn) + u(6), yOf(r) - u(9), {
        bounds,
        color: s === dn ? tokens.magenta : tokens.textLabel,
        direction: "ltr",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // Guidelines to the axes, at a point on the chosen curve.
    const guide = (nn: number, color: string) => {
      const r = correspondenceRatio(nn, dn);
      if (r > Y_HI) return;
      const x = xOf(nn);
      const y = yOf(r);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plotL, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, plotB);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, r.toFixed(3), plotL + u(2), y, {
        bounds,
        color,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      drawLabel(ctx, `n = ${Math.round(nn)}`, x, plotB - u(9), {
        bounds,
        color,
        align: "center",
        direction: "ltr",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    };

    if (pointer && pointer.x >= plotL && pointer.x <= plotR && pointer.y >= plotT && pointer.y <= plotB) {
      const nn = Math.round(nOf(pointer.x));
      if (nn > dn) {
        guide(nn, tokens.magenta);
        const r = correspondenceRatio(nn, dn);
        if (r <= Y_HI) {
          ctx.strokeStyle = tokens.magenta;
          ctx.lineWidth = u(1.5);
          ctx.beginPath();
          ctx.arc(xOf(nn), yOf(r), u(4), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else {
      guide(n, tokens.textDim);
    }

    // The chosen level.
    const sx = xOf(n);
    const sy = yOf(Math.min(ratio, Y_HI));
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(sx, sy, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "jump" || activeKey === "n") {
      drawFocusRing(ctx, sx, sy, u(10), tokens.magenta, tokens.scale);
    }
  }, [tokens, width, height, n, dn, ratio, activeKey, pointer, t]);

  const sliderMin = Math.log10(dn + 1);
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
              { label: t("jump"), value: `${n} → ${n - dn}`, guideKey: "jump" },
              { label: t("orbit"), value: formatHz(fOrb), color: "var(--color-cyan)", guideKey: "orbit" },
              { label: t("photon"), value: formatHz(nu), color: "var(--color-magenta)", guideKey: "photon" },
              { label: t("ratio"), value: ratio.toFixed(4), color: "var(--color-magenta)", guideKey: "ratio" },
              { label: t("size"), value: formatSize(2 * bohrRadiusM(n)), guideKey: "size" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="n"
            ariaLabel={t("upper")}
            guideKey="n"
            value={Math.log10(n)}
            min={sliderMin}
            max={LOG_HI}
            step={0.001}
            onChange={(s) => setN(Math.max(dn + 1, Math.min(N_MAX, Math.round(10 ** s))))}
            display={`n = ${n}`}
          />
          <LinkedRow guideKey="dn">
            <span className="text-sm text-[var(--color-fg-2)]">{t("step")}</span>
            {STEPS.map((s) => (
              <Button
                key={s}
                active={dn === s}
                onClick={() => {
                  setDn(s);
                  setN((v) => Math.max(v, s + 1));
                }}
              >
                {`Δn = ${s}`}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
