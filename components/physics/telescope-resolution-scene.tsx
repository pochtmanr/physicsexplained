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
  drawLabel,
  formatTick,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  AIRY_FIRST_ZERO,
  GOOD_SEEING,
  airy,
  dipBetween,
  instrument,
  rayleighLimit,
  type InstrumentId,
} from "@/lib/physics/telescope";

// ── Ranges of the log–log graph ─────────────────────────────────────────
const D_LO = Math.log10(0.005);
const D_HI = Math.log10(20);
const A_LO = Math.log10(0.005);
const A_HI = Math.log10(60);
const D_TICKS: readonly [number, string][] = [
  [0.01, "1 cm"],
  [0.1, "10 cm"],
  [1, "1 m"],
  [10, "10 m"],
];
const A_TICKS: readonly [number, string][] = [
  [0.01, "0.01″"],
  [0.1, "0.1″"],
  [1, "1″"],
  [10, "10″"],
];
/** Marked instruments and where their names go, so they stay clear of the line and each other. */
const MARKS: readonly { id: InstrumentId; dx: number; dy: number; align: "left" | "right" }[] = [
  { id: "eye", dx: 8, dy: -5, align: "left" },
  { id: "galileo", dx: 8, dy: -3, align: "left" },
  { id: "hubble", dx: -8, dy: 6, align: "right" },
  { id: "keck", dx: -8, dy: 6, align: "right" },
  { id: "jwst", dx: -2, dy: -13, align: "left" },
];
const PRESETS: readonly InstrumentId[] = ["galileo", "hubble", "jwst"];
/** Smallest dark-ring radius drawn, in canvas pixels: a star cannot be finer than the screen. */
const MIN_SPOT = 3;

/** Brightness of the Airy pattern against v, tabulated once; beyond the table it is under 1/70,000. */
const V_MAX = 56;
const V_STEP = 0.02;
let airyTable: Float32Array | null = null;
function airyAt(v: number): number {
  airyTable ??= Float32Array.from({ length: V_MAX / V_STEP + 2 }, (_, i) => airy(i * V_STEP));
  const i = Math.abs(v) / V_STEP;
  if (i >= airyTable.length - 1) return 0;
  const k = Math.floor(i);
  return airyTable[k]! + (airyTable[k + 1]! - airyTable[k]!) * (i - k);
}

const round2 = (value: number) => Number(value.toPrecision(2));
/** An angle in arcseconds with two significant figures. */
function arcsec(value: number): string {
  const decimals = Math.max(0, Math.min(4, 1 - Math.floor(Math.log10(value))));
  return `${value.toFixed(decimals)}″`;
}
const metres = (d: number) => (d < 1 ? `${Number((d * 100).toPrecision(2))} cm` : `${Number(d.toPrecision(2))} m`);

/** Width of the field shown: a round angle at least 3.2 times the separation. */
function fieldFor(separation: number): number {
  const want = separation * 3.2;
  const power = 10 ** Math.floor(Math.log10(want));
  const lead = want / power;
  return (lead <= 1 ? 1 : lead <= 2 ? 2 : lead <= 5 ? 5 : 10) * power;
}

/** Two stars seen through a round aperture, beside the resolution of real telescopes. */
export function TelescopeResolutionScene() {
  const t = useTranslations("scenes.telescopeResolution");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 520,
    minHeight: 480,
    initialWidth: 560,
    fullView: "fill",
  });
  const [aperture, setAperture] = useState(2.4);
  const [wavelength, setWavelength] = useState(0.55);
  const [separation, setSeparation] = useState(0.07);

  const limit = rayleighLimit(wavelength, aperture);
  const resolved = separation >= limit;
  const dip = dipBetween(separation / limit);

  const u = (n: number) => n * tokens.scale;
  // Side by side when there is room, otherwise the graph goes below.
  const wide = width >= u(600);
  const gutter = u(44);
  const right = u(14);
  const title = u(22);
  const foot = u(22);
  const colW = wide ? width / 2 : width;
  const plotW = colW - gutter - right;
  const topH = wide ? height - u(6) : (height - u(6)) * 0.54;
  const room = topH - 2 * title - foot;
  const image = { x: gutter, y: title + u(2), w: plotW, h: room * 0.54 };
  const profile = { x: gutter, y: image.y + image.h + title, w: plotW, h: room * 0.46 };
  const log = wide
    ? { x: colW + gutter, y: title + u(2), w: plotW, h: height - u(8) - title - foot }
    : { x: gutter, y: topH + title + u(4), w: plotW, h: height - topH - title - foot - u(10) };

  const field = fieldFor(separation);
  const pxPerArcsec = plotW / field;
  /** v per canvas pixel from a star's centre, with a floor on the spot size. */
  const vPerPx = AIRY_FIRST_ZERO / Math.max(MIN_SPOT, limit * pxPerArcsec);
  const starOffset = (separation / 2) * pxPerArcsec;
  const logX = (d: number) => log.x + ((Math.log10(d) - D_LO) / (D_HI - D_LO)) * log.w;
  const logY = (a: number) => log.y + log.h - ((Math.log10(a) - A_LO) / (A_HI - A_LO)) * log.h;
  const inBox = (b: { x: number; y: number; w: number; h: number }, x: number, y: number) =>
    x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (inBox(image, x, y)) return "stars";
    if (inBox(profile, x, y)) return "dip";
    if (!inBox(log, x, y)) return null;
    if (Math.abs(y - logY(GOOD_SEEING)) <= u(6)) return "seeing";
    if (Math.abs(y - logY(separation)) <= u(5)) return "separation";
    return "limit";
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall };
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale };
    const heading = (text: string, x: number, y: number) =>
      drawLabel(ctx, text, x, y, {
        bounds,
        color: tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
    const segment = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    const brightness = (dx: number, dy: number) =>
      airyAt(Math.hypot(dx - starOffset, dy) * vPerPx) + airyAt(Math.hypot(dx + starOffset, dy) * vPerPx);
    let peak = 0;
    for (let x = 0; x <= starOffset + 2; x += 0.25) peak = Math.max(peak, brightness(x, 0));

    // ---- Picture of the two stars ----
    const nx = Math.max(1, Math.min(360, Math.round(image.w)));
    const ny = Math.max(1, Math.round((nx * image.h) / image.w));
    const off = document.createElement("canvas");
    off.width = nx;
    off.height = ny;
    const offCtx = off.getContext("2d");
    if (offCtx) {
      const data = offCtx.createImageData(nx, ny);
      const rgb = [1, 3, 5].map((i) => parseInt(tokens.amber.slice(i, i + 2), 16) || 0);
      const pitch = image.w / nx;
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < nx; i++) {
          const b = brightness((i + 0.5 - nx / 2) * pitch, (j + 0.5 - ny / 2) * pitch) / peak;
          const at = 4 * (j * nx + i);
          data.data[at] = rgb[0]!;
          data.data[at + 1] = rgb[1]!;
          data.data[at + 2] = rgb[2]!;
          // Faint rings are lifted, as in a long exposure.
          data.data[at + 3] = Math.round(255 * Math.min(1, b) ** 0.55);
        }
      }
      offCtx.putImageData(data, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, image.x, image.y, image.w, image.h);
    }
    const imageOn = activeKey === "stars";
    ctx.strokeStyle = imageOn ? tokens.cyan : tokens.gridHeavy;
    ctx.lineWidth = imageOn ? u(1.5) : 1;
    ctx.strokeRect(image.x, image.y, image.w, image.h);
    heading(t("pictureTitle"), image.x, image.y - title / 2);
    const mid = { x: image.x + image.w / 2, y: image.y + image.h / 2 };
    if (activeKey === "stars" || activeKey === "separation" || activeKey === "limit") {
      // Each star's true place, and the first dark ring round one of them.
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      for (const s of [-1, 1]) {
        const x = mid.x + s * starOffset;
        segment(x - u(4), mid.y, x + u(4), mid.y);
        segment(x, mid.y - u(4), x, mid.y + u(4));
      }
      if (activeKey === "limit") {
        ctx.save();
        ctx.beginPath();
        ctx.rect(image.x, image.y, image.w, image.h);
        ctx.clip();
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.arc(mid.x - starOffset, mid.y, AIRY_FIRST_ZERO / vPerPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // ---- Brightness along the line through them ----
    const bottom = profile.y + profile.h;
    const yOf = (b: number) => bottom - b * profile.h * 0.94;
    const { ticks, step } = niceTicks(-field / 2, field / 2, plotW > u(260) ? 5 : 4);
    const xOf = (a: number) => profile.x + profile.w / 2 + a * pxPerArcsec;
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const tick of ticks) segment(xOf(tick), profile.y, xOf(tick), bottom);
    for (const b of [0.5, 1]) segment(profile.x, yOf(b), profile.x + profile.w, yOf(b));
    ctx.strokeStyle = tokens.axes;
    segment(profile.x, profile.y, profile.x, bottom);
    segment(profile.x, bottom, profile.x + profile.w, bottom);
    const curve = (f: (dx: number) => number) => {
      ctx.beginPath();
      for (let x = 0; x <= profile.w; x += 0.5) {
        const y = yOf(f(x - profile.w / 2) / peak);
        if (x === 0) ctx.moveTo(profile.x + x, y);
        else ctx.lineTo(profile.x + x, y);
      }
      ctx.stroke();
    };
    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(3), u(3)]);
    for (const s of [-1, 1]) curve((dx) => airyAt((dx - s * starOffset) * vPerPx));
    ctx.setLineDash([]);
    const dipOn = activeKey === "dip";
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(dipOn ? 3 : 2);
    curve((dx) => brightness(dx, 0));
    heading(t("profileTitle"), profile.x, profile.y - title / 2);
    for (const b of [0, 0.5, 1]) {
      drawLabel(ctx, b === 0.5 ? "0.5" : String(b), profile.x - u(6), yOf(b), {
        ...small,
        color: tokens.textLabel,
        align: "right",
      });
    }
    for (const tick of ticks) {
      drawLabel(ctx, formatTick(tick, step).replace("-", "−"), xOf(tick), bottom + u(12), {
        ...small,
        color: tokens.textLabel,
        align: "center",
      });
    }
    drawLabel(ctx, "″", profile.x - u(20), bottom + u(12), {
      ...small,
      color: tokens.textLabel,
      align: "right",
    });
    if (pointer && inBox(profile, pointer.x, pointer.y)) {
      const dx = pointer.x - profile.x - profile.w / 2;
      const b = brightness(dx, 0) / peak;
      const y = yOf(b);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      segment(profile.x, y, pointer.x, y);
      segment(pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, b.toFixed(2), profile.x - u(4), y, { ...plate, color: tokens.amber, align: "right" });
      const a = dx / pxPerArcsec;
      drawLabel(ctx, `${a.toFixed(step < 0.1 ? 3 : step < 1 ? 2 : 1).replace("-", "−")}″`, pointer.x, bottom - u(3), {
        ...plate,
        color: tokens.textBright,
        align: "center",
        baseline: "bottom",
      });
    }

    // ---- Resolution against aperture, both axes logarithmic ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const [d] of D_TICKS) segment(logX(d), log.y, logX(d), log.y + log.h);
    for (const [a] of A_TICKS) segment(log.x, logY(a), log.x + log.w, logY(a));
    ctx.strokeStyle = tokens.axes;
    segment(log.x, log.y, log.x, log.y + log.h);
    segment(log.x, log.y + log.h, log.x + log.w, log.y + log.h);
    const limitLine = (um: number) => {
      const lo = 10 ** D_LO;
      const hi = 10 ** D_HI;
      segment(logX(lo), logY(rayleighLimit(um, lo)), logX(hi), logY(rayleighLimit(um, hi)));
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(log.x, log.y, log.w, log.h);
    ctx.clip();
    // Visible light for reference, and the wavelength chosen on the slider.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    limitLine(0.55);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "limit" || activeKey === "wavelength" ? 3 : 2);
    limitLine(wavelength);
    const seeingOn = activeKey === "seeing";
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(seeingOn ? 3 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    segment(log.x, logY(GOOD_SEEING), log.x + log.w, logY(GOOD_SEEING));
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "separation" ? 2.5 : 1);
    ctx.setLineDash([u(2), u(3)]);
    segment(log.x, logY(separation), log.x + log.w, logY(separation));
    ctx.setLineDash([]);
    ctx.restore();

    heading(t("graphTitle"), log.x, log.y - title / 2);
    for (const [d, text] of D_TICKS) {
      drawLabel(ctx, text, logX(d), log.y + log.h + u(12), {
        ...small,
        color: tokens.textLabel,
        align: "center",
      });
    }
    for (const [a, text] of A_TICKS) {
      drawLabel(ctx, text, log.x - u(5), logY(a), { ...small, color: tokens.textLabel, align: "right" });
    }
    drawLabel(ctx, t("seeingLine"), log.x + u(5), logY(GOOD_SEEING) - u(9), {
      ...small,
      color: tokens.red,
      direction: "inherit",
    });
    for (const mark of MARKS) {
      const i = instrument(mark.id);
      const at = { x: logX(i.aperture), y: logY(rayleighLimit(i.wavelength, i.aperture)) };
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(3), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, t(mark.id), at.x + u(mark.dx), at.y + u(mark.dy), {
        ...small,
        color: tokens.textDim,
        align: mark.align,
        direction: "inherit",
      });
    }
    // The telescope set on the sliders.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "aperture" ? 3 : 2);
    ctx.beginPath();
    ctx.arc(logX(aperture), logY(limit), u(6), 0, Math.PI * 2);
    ctx.stroke();
    if (activeKey === "aperture") {
      ctx.setLineDash([u(4), u(3)]);
      ctx.lineWidth = u(1);
      segment(logX(aperture), logY(limit), logX(aperture), log.y + log.h);
      ctx.setLineDash([]);
    }
    if (pointer && inBox(log, pointer.x, pointer.y)) {
      const d = 10 ** (D_LO + ((pointer.x - log.x) / log.w) * (D_HI - D_LO));
      const a = rayleighLimit(wavelength, d);
      const y = logY(a);
      if (y >= log.y && y <= log.y + log.h) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        segment(log.x, y, pointer.x, y);
        segment(pointer.x, y, pointer.x, log.y + log.h);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, arcsec(a), log.x - u(3), y, { ...plate, color: tokens.cyan, align: "right" });
        drawLabel(ctx, metres(d), pointer.x, log.y + log.h - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    }
  }, [tokens, width, height, aperture, wavelength, separation, activeKey, pointer, t]);

  const pick = (id: InstrumentId) => {
    const i = instrument(id);
    setAperture(i.aperture);
    setWavelength(i.wavelength);
  };
  const isSet = (id: InstrumentId) => {
    const i = instrument(id);
    return i.aperture === aperture && i.wavelength === wavelength;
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
              { label: t("limit"), value: arcsec(limit), color: "var(--color-cyan)", guideKey: "limit" },
              { label: t("dip"), value: `${(dip * 100).toFixed(0)} %`, color: "var(--color-amber)", guideKey: "dip" },
              {
                label: t("stars"),
                value: <span dir="auto">{t(resolved ? "resolved" : "blended")}</span>,
                guideKey: "stars",
              },
              {
                label: t("seeing"),
                value: arcsec(Math.max(limit, GOOD_SEEING)),
                color: "var(--color-red)",
                guideKey: "seeing",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((id) => (
              <Button key={id} active={isSet(id)} aria-pressed={isSet(id)} onClick={() => pick(id)}>
                {t(id)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("aperture")}
            guideKey="aperture"
            value={Math.log10(aperture)}
            min={-2}
            max={1}
            step={0.01}
            onChange={(v) => setAperture(round2(10 ** v))}
            display={metres(aperture)}
          />
          <SceneSlider
            label={t("wavelength")}
            guideKey="wavelength"
            value={wavelength}
            min={0.4}
            max={2.4}
            step={0.05}
            onChange={(v) => setWavelength(Number(v.toFixed(2)))}
            display={`${wavelength.toFixed(2)} µm`}
          />
          <SceneSlider
            label={t("separation")}
            guideKey="separation"
            value={Math.log10(separation)}
            min={-2}
            max={1.3}
            step={0.01}
            onChange={(v) => setSeparation(round2(10 ** v))}
            display={arcsec(separation)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
