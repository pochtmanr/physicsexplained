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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { superscript } from "@/components/physics/black-body-radiation/plot-helpers";
import { LinkRow } from "@/components/physics/the-photoelectric-effect/link-row";
import { ELECTRON_VOLT } from "@/lib/physics/constants";
import {
  ATOM_SIZE,
  BODY_MASS,
  BODY_SPEED,
  REFERENCE_SIZES,
  kineticFromSpeed,
  windowExponent,
  type MatterBody,
} from "@/lib/physics/quantum/matter-scale";
import { momentumFromSpeed, wavelengthFromSpeed } from "@/lib/physics/quantum/matter-waves";
import { formatEnergyEv, formatLength, formatSpeed, scientific } from "./format";

const BODIES: readonly MatterBody[] = ["electron", "proton", "neutron", "helium", "c60", "ball"];

/** Ruler ends and labelled ticks, as exponents of ten in metres. */
const PARTICLE_RULER = { lo: -15, hi: -3, ticks: [-15, -12, -9, -6, -3] };
const BALL_RULER = { lo: -36, hi: -3, ticks: [-35, -25, -15, -5] };

const UNIT_NAME: Record<number, string> = { [-15]: "1 fm", [-12]: "1 pm", [-9]: "1 nm", [-6]: "1 µm", [-3]: "1 mm" };

/** 10^exponent metres in words: "10 nm", or "10⁻³³ m" below a femtometre. */
function powerLength(exponent: number): string {
  if (exponent < -15 || exponent > -1) return `10${superscript(exponent)} m`;
  const base = Math.floor(exponent / 3) * 3;
  return UNIT_NAME[base].replace("1", String(10 ** (exponent - base)));
}

/**
 * FIG.06a — the wavelength h/p of a chosen body at a chosen speed: a snapshot
 * of the wave in a window one power of ten wide, and its length on a
 * logarithmic ruler among real sizes. The thrown ball needs a longer ruler.
 * Static: how the wave moves is FIG.09's subject.
 */
export function MatterWavelengthScene() {
  const t = useTranslations("scenes.matterWavelength");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [body, setBody] = useState<MatterBody>("electron");
  const [logSpeed, setLogSpeed] = useState(Math.log10(BODY_SPEED.electron.start));

  const range = BODY_SPEED[body];
  const speed = Math.min(range.max, Math.max(range.min, 10 ** logSpeed));
  const mass = BODY_MASS[body];
  const wavelength = wavelengthFromSpeed(mass, speed);
  const momentum = momentumFromSpeed(mass, speed);
  const kinetic = kineticFromSpeed(mass, speed);
  const windowExp = windowExponent(wavelength);

  const u = (n: number) => n * tokens.scale;
  const x0 = u(18);
  const x1 = width - u(18);
  const axisY = height - u(34);
  const waveTop = u(32);
  const waveBottom = height - u(140);
  const waveMid = (waveTop + waveBottom) / 2;
  const amp = Math.min((waveBottom - waveTop) / 2 - u(4), u(90));
  const ruler = body === "ball" ? BALL_RULER : PARTICLE_RULER;
  const rx = (exponent: number) => x0 + ((exponent - ruler.lo) / (ruler.hi - ruler.lo)) * (x1 - x0);
  const lambdaX = rx(Math.log10(wavelength));
  const atomX = rx(Math.log10(ATOM_SIZE));

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py > waveTop - u(8) && py < waveBottom + u(26)) return "wavelength";
    if (py > axisY - u(74) && py < axisY + u(26)) {
      if (Math.abs(px - lambdaX) < u(9)) return "wavelength";
      if (Math.abs(px - atomX) < u(16)) return "ratio";
    }
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = tokens.fontHudSmall;
    const focusWave = key === "wavelength" || key === "speed";

    // ── The wave, over a window 10^windowExp metres long.
    drawLabel(ctx, t("snapshot"), x0, u(14), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
    });
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0, waveMid);
    ctx.lineTo(x1, waveMid);
    ctx.stroke();
    const waves = 10 ** windowExp / wavelength;
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(focusWave ? 3 : 2);
    ctx.beginPath();
    const n = Math.max(240, Math.round((x1 - x0) / 2));
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      const x = x0 + s * (x1 - x0);
      const y = waveMid - amp * Math.sin(2 * Math.PI * waves * s);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Length of the window.
    const dimY = waveBottom + u(16);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    ctx.moveTo(x0, dimY);
    ctx.lineTo(x1, dimY);
    ctx.moveTo(x0, dimY - u(4));
    ctx.lineTo(x0, dimY + u(4));
    ctx.moveTo(x1, dimY - u(4));
    ctx.lineTo(x1, dimY + u(4));
    ctx.stroke();
    drawLabel(ctx, powerLength(windowExp), (x0 + x1) / 2, dimY, {
      bounds, color: tokens.textBright, font: small, align: "center", plate: tokens.bg, scale: tokens.scale,
    });

    // ── The ruler.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0, axisY);
    ctx.lineTo(x1, axisY);
    for (let e = ruler.lo; e <= ruler.hi; e++) {
      const major = ruler.ticks.includes(e);
      ctx.moveTo(rx(e), axisY);
      ctx.lineTo(rx(e), axisY + u(major ? 7 : 3));
    }
    ctx.stroke();
    for (const e of ruler.ticks) {
      drawLabel(ctx, UNIT_NAME[e] && body !== "ball" ? UNIT_NAME[e] : `10${superscript(e)} m`, rx(e), axisY + u(17), {
        bounds, color: tokens.textLabel, font: small, align: "center",
      });
    }

    // λ: stem first, so the size names stay readable where they meet it.
    const labelY = axisY - u(64);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(focusWave ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.moveTo(lambdaX, axisY);
    ctx.lineTo(lambdaX, labelY + u(8));
    ctx.stroke();

    // Real sizes, names on two rows by turns. The long ruler has no room for the cell.
    REFERENCE_SIZES.forEach(({ key: name, size }, i) => {
      if (body === "ball" && name === "cell") return;
      const x = rx(Math.log10(size));
      const row = body === "ball" ? (name === "atom" || name === "hair" ? 1 : 0) : i % 2;
      const y = axisY - u(row === 0 ? 18 : 40);
      const focus = name === "atom" && key === "ratio";
      ctx.strokeStyle = focus ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(focus ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(x, axisY);
      ctx.lineTo(x, y + u(7));
      ctx.stroke();
      drawLabel(ctx, t(`size.${name}`), x, y, {
        bounds, color: focus ? tokens.cyan : tokens.textDim, font: small, align: "center",
        plate: tokens.bg, scale: tokens.scale, direction: "inherit",
      });
    });

    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(lambdaX, axisY, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (focusWave) drawFocusRing(ctx, lambdaX, axisY, u(10), tokens.magenta, tokens.scale);
    drawLabel(ctx, `λ = ${formatLength(wavelength)}`, lambdaX, labelY, {
      bounds, color: tokens.magenta, font: tokens.fontHud, align: "center", plate: tokens.bg, scale: tokens.scale,
    });

    // Reading the ruler under the pointer.
    const p = hover.pointer;
    if (p && p.x >= x0 && p.x <= x1 && Math.abs(p.y - axisY) < u(26)) {
      const at = 10 ** (ruler.lo + ((p.x - x0) / (x1 - x0)) * (ruler.hi - ruler.lo));
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.8);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(p.x, axisY - u(26));
      ctx.lineTo(p.x, axisY + u(10));
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, formatLength(at), p.x, axisY + u(17), {
        bounds, color: tokens.textBright, font: small, align: "center", plate: tokens.bg1, scale: tokens.scale,
      });
    }
  });

  const ratio = wavelength / ATOM_SIZE;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "λ", value: formatLength(wavelength), color: "var(--color-magenta)", guideKey: "wavelength" },
              { label: "p", value: `${scientific(momentum)} kg·m/s`, guideKey: "momentum" },
              {
                label: "K",
                value: body === "ball" ? `${kinetic.toPrecision(3)} J` : formatEnergyEv(kinetic / ELECTRON_VOLT),
                guideKey: "energy",
              },
              {
                label: t("ratio"),
                value: ratio >= 0.01 && ratio < 1e4 ? (ratio >= 100 ? ratio.toFixed(0) : ratio.toPrecision(3)) : scientific(ratio, 2),
                guideKey: "ratio",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkRow guideKey="particle">
            {BODIES.map((b) => (
              <Button
                key={b}
                active={b === body}
                onClick={() => {
                  setBody(b);
                  setLogSpeed(Math.log10(BODY_SPEED[b].start));
                }}
              >
                {t(`body.${b}`)}
              </Button>
            ))}
          </LinkRow>
          <SceneSlider
            label="v"
            ariaLabel={t("speed")}
            guideKey="speed"
            value={logSpeed}
            min={Math.log10(range.min)}
            max={Math.log10(range.max)}
            step={0.01}
            onChange={setLogSpeed}
            display={formatSpeed(speed)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
