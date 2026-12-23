"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { superscript } from "@/components/physics/black-body-radiation/plot-helpers";
import { formatLength, formatSpeed } from "@/components/physics/de-broglie-matter-waves/format";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ATOMIC_MASS_UNIT } from "@/lib/physics/constants";
import { MATTER_RECORDS, massInUnits, speedFromWavelength, type RecordId } from "@/lib/physics/quantum/matter-records";
import { wavelengthFromSpeed } from "@/lib/physics/quantum/matter-waves";

// Axis ends as exponents of ten: atomic mass units across, metres up.
const X_LO = -4;
const X_HI = 6;
const Y_LO = -15;
const Y_HI = -8;
const X_TICKS = [-3, 0, 3, 6] as const;
const Y_TICKS = [[-15, "1 fm"], [-12, "1 pm"], [-9, "1 nm"]] as const;
/** Side of its point on which each name stands, so that names clear the line and each other. */
const NAME_ABOVE: Readonly<Record<RecordId, boolean>> = {
  electron: false, neutron: true, helium: true, sodium: true, c60: true, porphyrin: true, cluster: false,
};

const formatMass = (u: number) =>
  u < 0.01 ? `${u.toFixed(5)} u` : u < 1000 ? `${Number(u.toPrecision(4))} u` : `${u.toLocaleString("en-US").replace(/,/g, "\u2009")} u`;

/**
 * Published matter-wave experiments on logarithmic axes: mass across,
 * wavelength up. The line is λ = h/mv for one speed, set by the slider; most
 * of the heavy particles lie close to the line for about 200 m/s.
 */
export function MatterRecordsScene() {
  const t = useTranslations("scenes.matterRecords");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [chosen, setChosen] = useState<RecordId>("c60");
  const [logSpeed, setLogSpeed] = useState(2.3);
  const speed = 10 ** logSpeed;
  const record = MATTER_RECORDS.find((r) => r.id === chosen)!;
  const recordSpeed = speedFromWavelength(record.mass, record.wavelength);

  const u = (n: number) => n * tokens.scale;
  const gx = u(46);
  const gy = u(28);
  const gw = width - gx - u(16);
  const gh = height - gy - u(46);
  const px = (e: number) => gx + ((e - X_LO) / (X_HI - X_LO)) * gw;
  const py = (l: number) => gy + ((Y_HI - l) / (Y_HI - Y_LO)) * gh;
  const place = (r: { mass: number; wavelength: number }) => ({
    x: px(Math.log10(massInUnits(r.mass))),
    y: py(Math.log10(r.wavelength)),
  });
  const lineAt = (e: number) => Math.log10(wavelengthFromSpeed(10 ** e * ATOMIC_MASS_UNIT, speed));
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (MATTER_RECORDS.some((r) => Math.hypot(place(r).x - x, place(r).y - y) < u(12))) return "experiment";
    const e = X_LO + ((x - gx) / gw) * (X_HI - X_LO);
    return Math.abs(py(lineAt(e)) - y) < u(10) ? "speed" : null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = tokens.fontHudSmall;

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const e of X_TICKS) {
      ctx.moveTo(px(e), gy);
      ctx.lineTo(px(e), gy + gh);
    }
    for (const [l] of Y_TICKS) {
      ctx.moveTo(gx, py(l));
      ctx.lineTo(gx + gw, py(l));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // λ = h/mv for the chosen speed
    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(key === "speed" ? 3 : 1.75);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(px(X_LO), py(lineAt(X_LO)));
    ctx.lineTo(px(X_HI), py(lineAt(X_HI)));
    ctx.stroke();
    ctx.restore();

    // The chosen experiment, read off on both axes
    const c = place(record);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "mass" || key === "wavelength" ? 1.75 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(gx, c.y);
    ctx.lineTo(c.x, c.y);
    ctx.lineTo(c.x, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const r of MATTER_RECORDS) {
      const p = place(r);
      const on = r.id === chosen;
      ctx.fillStyle = on ? tokens.cyan : tokens.magenta;
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(on ? 6 : 4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on && key === "experiment") drawFocusRing(ctx, p.x, p.y, u(11), tokens.cyan, tokens.scale);
    }
    for (const r of MATTER_RECORDS) {
      const p = place(r);
      const on = r.id === chosen;
      // A narrow plot names only the chosen point; the buttons name the rest.
      if (!on && gw < u(430)) continue;
      drawLabel(ctx, t(`name.${r.id}`), p.x, p.y + (NAME_ABOVE[r.id] ? -u(15) : u(16)), {
        bounds, color: on ? tokens.cyan : tokens.textDim, font: small, align: "center", direction: "inherit",
        plate: tokens.bg, scale: tokens.scale,
      });
    }

    for (const e of X_TICKS) {
      drawLabel(ctx, e === 0 ? "1" : `10${superscript(e)}`, px(e), gy + gh + u(12), {
        bounds, color: tokens.textLabel, font: small, align: "center",
      });
    }
    for (const [l, text] of Y_TICKS) {
      drawLabel(ctx, text, gx - u(6), py(l), { bounds, color: tokens.textLabel, font: small, align: "right" });
    }
    drawLabel(ctx, t("yAxis"), u(6), u(13), { bounds, color: tokens.textLabel, font: small, direction: "inherit" });
    drawLabel(ctx, t("xAxis"), gx + gw, gy + gh + u(31), {
      bounds, color: tokens.textLabel, font: small, align: "right", direction: "inherit",
    });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("year"), value: String(record.year), guideKey: "experiment" },
              { label: "m", value: formatMass(massInUnits(record.mass)), color: "var(--color-cyan)", guideKey: "mass" },
              { label: "λ", value: formatLength(record.wavelength), color: "var(--color-cyan)", guideKey: "wavelength" },
              { label: "v", value: formatSpeed(recordSpeed), guideKey: "recordSpeed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="experiment"
            value={chosen}
            options={MATTER_RECORDS.map((r) => ({ id: r.id, label: t(`name.${r.id}`) }))}
            onChange={setChosen}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={logSpeed}
            min={0}
            max={5}
            step={0.05}
            onChange={setLogSpeed}
            display={formatSpeed(speed)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
