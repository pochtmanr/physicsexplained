"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import { VISIBLE, crests, dopplerStretch, shifted } from "@/lib/physics/redshift";

/** Green light at the source, nm. */
const SENT = 550;
/** Ends of the wavelength strip, nm: all that ±0.95 c can reach. */
const STRIP: readonly [number, number] = [80, 3700];
/** One period of the source, scene seconds. */
const PERIOD = 0.9;
/** Rest wavelength as drawn, px. */
const CREST_GAP = 24;

const signed = (n: number, digits: number) =>
  `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

/**
 * FIG.10a: a light source moving along the line of sight. Its crests are
 * circles centred where the source was when each one left, so they are spread
 * out behind it and crowded ahead of it. Below, the sent and the received
 * wavelength to one scale, and where the received light falls in the spectrum.
 *
 *   λ_received = λ_sent · √((1+β)/(1−β)),  β > 0 when receding
 */
export function RedshiftBlueshiftScene() {
  const t = useTranslations("scenes.redshiftBlueshift");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 330,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [beta, setBeta] = useState(0.4);
  const stretch = dopplerStretch(beta);
  const received = shifted(SENT, stretch - 1);
  const color = beta > 0 ? tokens.red : beta < 0 ? tokens.blue : tokens.textDim;

  // ---- Layout ---- waves on top, then the two lengths, then the strip.
  const waveBottom = height - u(136);
  const source = { x: width * 0.46, y: waveBottom / 2 };
  const observer = { x: width - u(26), y: source.y };
  const bars = { left: u(34), sent: waveBottom + u(14), received: waveBottom + u(32) };
  const strip = { left: u(14), right: width - u(14), top: height - u(64), bottom: height - u(44) };
  const toX = (nm: number) =>
    strip.left +
    (Math.log(nm / STRIP[0]) / Math.log(STRIP[1] / STRIP[0])) * (strip.right - strip.left);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < waveBottom) {
      return Math.hypot(x - source.x, y - source.y) < u(30) ? "speed" : "crests";
    }
    return y < strip.top - u(18) ? "received" : "spectrum";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = {
      bounds,
      font: tokens.fontHudSmall,
      scale: tokens.scale,
      direction: "inherit",
    } as const;

    // ---- Crests ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, waveBottom);
    ctx.clip();
    const gap = u(CREST_GAP);
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const reach = (width * 1.2) / gap;
    for (const c of crests(beta, (time / (PERIOD * gamma)) % 1, reach)) {
      const fade = 1 - c.radius / reach;
      ctx.strokeStyle = hexToRgba(tokens.amber, (activeKey === "crests" ? 0.95 : 0.65) * fade);
      ctx.lineWidth = u(activeKey === "crests" ? 2 : 1.25);
      ctx.beginPath();
      ctx.arc(source.x + c.centre * gap, source.y, c.radius * gap, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Source, with its speed; observer
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(source.x, source.y, u(7), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "speed") {
      drawFocusRing(ctx, source.x, source.y, u(13), tokens.amber, tokens.scale);
    }
    if (beta !== 0) {
      const length = Math.max(u(9), Math.abs(beta) * u(80));
      const tip = source.x - Math.sign(beta) * length;
      const y = source.y - u(18);
      drawArrow(ctx, source.x, y, tip, y, tokens.textBright, u(activeKey === "speed" ? 3 : 2), u(8));
      drawLabel(ctx, "v", tip - Math.sign(beta) * u(10), y, {
        ...small,
        direction: "ltr",
        font: tokens.fontHudLarge,
        align: "center",
        color: tokens.textBright,
        plate: tokens.bg1,
      });
    }
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(observer.x, observer.y, u(6), 0, Math.PI * 2);
    ctx.fill();
    const name = { ...small, align: "center", color: tokens.textDim, plate: tokens.bg1 } as const;
    drawLabel(ctx, t("source"), source.x, source.y + u(22), name);
    drawLabel(ctx, t("observer"), observer.x, observer.y + u(22), name);

    // ---- The two wavelengths, to one scale ----
    const bar = (y: number, length: number, label: string, c: string, on: boolean) => {
      drawLabel(ctx, label, u(12), y, {
        ...small,
        direction: "ltr",
        font: tokens.fontHudLarge,
        color: c,
      });
      ctx.strokeStyle = c;
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(bars.left, y);
      ctx.lineTo(bars.left + length, y);
      for (const x of [bars.left, bars.left + length]) {
        ctx.moveTo(x, y - u(5));
        ctx.lineTo(x, y + u(5));
      }
      ctx.stroke();
      return bars.left + length + u(10);
    };
    const on = ["received", "ratio", "redshift"].includes(activeKey ?? "");
    const sentEnd = bar(bars.sent, gap, "λ₀", tokens.textDim, false);
    drawLabel(ctx, t("sentLabel"), sentEnd, bars.sent, { ...small, color: tokens.textDim });
    const receivedEnd = bar(bars.received, gap * stretch, "λ", color, on);
    drawLabel(ctx, t("receivedLabel"), receivedEnd, bars.received, { ...small, color });

    // ---- Where the light falls ----
    ctx.fillStyle = hexToRgba(tokens.axes, 0.22);
    ctx.fillRect(strip.left, strip.top, strip.right - strip.left, strip.bottom - strip.top);
    const from = toX(VISIBLE[0]);
    const to = toX(VISIBLE[1]);
    const rainbow = ctx.createLinearGradient(from, 0, to, 0);
    for (let i = 0; i <= 24; i++) {
      const { r, g, b } = wavelengthToRGB(VISIBLE[0] * (VISIBLE[1] / VISIBLE[0]) ** (i / 24));
      rainbow.addColorStop(i / 24, `rgb(${r}, ${g}, ${b})`);
    }
    ctx.fillStyle = rainbow;
    ctx.fillRect(from, strip.top, to - from, strip.bottom - strip.top);

    const mark = (nm: number, c: string, w: number) => {
      ctx.strokeStyle = tokens.bg1;
      ctx.lineWidth = u(w + 2);
      ctx.beginPath();
      ctx.moveTo(toX(nm), strip.top - u(5));
      ctx.lineTo(toX(nm), strip.bottom + u(5));
      ctx.stroke();
      ctx.strokeStyle = c;
      ctx.lineWidth = u(w);
      ctx.stroke();
    };
    mark(SENT, tokens.textDim, 1.5);
    mark(received, color, activeKey === "spectrum" || on ? 4 : 2.5);
    const value = { ...small, direction: "ltr", align: "center" } as const;
    drawLabel(ctx, `λ₀ ${SENT} nm`, toX(SENT), strip.top - u(13), { ...value, color: tokens.textDim });
    drawLabel(ctx, `λ ${received.toFixed(0)} nm`, toX(received), strip.bottom + u(13), {
      ...value,
      color,
    });
    const zone = { ...small, align: "center", color: tokens.textLabel } as const;
    const zoneY = height - u(12);
    drawLabel(ctx, t("ultraviolet"), (strip.left + from) / 2, zoneY, zone);
    drawLabel(ctx, t("visible"), (from + to) / 2, zoneY, zone);
    drawLabel(ctx, t("infrared"), (to + strip.right) / 2, zoneY, zone);
  };

  const playback = useScenePlayback({ elementRef: containerRef, duration: 20, draw });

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("redshift"), value: `z = ${signed(stretch - 1, 3)}`, guideKey: "redshift" },
              {
                label: t("received"),
                value: `${received.toFixed(0)} nm`,
                color: beta > 0 ? "var(--color-red)" : beta < 0 ? "var(--color-blue)" : undefined,
                guideKey: "received",
              },
              { label: t("ratio"), value: (1 / stretch).toFixed(3), guideKey: "ratio" },
            ]}
          />
          <p aria-live="polite" className="mt-1 px-2 text-xs text-[var(--color-fg-1)]">
            {t(beta > 0 ? "receding" : beta < 0 ? "approaching" : "still")}
          </p>
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={beta}
            min={-0.95}
            max={0.95}
            step={0.01}
            onChange={setBeta}
            display={`β = ${signed(beta, 2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
