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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { NICKEL_ROW_SPACING, detectorCurrent, rowPeakAngle } from "@/lib/physics/quantum/electron-diffraction";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";

const RAD = Math.PI / 180;
/** Range of the collector in the 1927 tube, degrees from the incident beam. */
const PHI_MIN = 20;
const PHI_MAX = 90;
/** Collector current that reaches the arc on the polar plot (schematic units). */
const CURRENT_AT_ARC = 0.95;
const NARROW = 560;

const nm = (m: number) => `${(m * 1e9).toFixed(3)} nm`;

/**
 * FIG.07a — the Davisson–Germer tube. A gun fires electrons straight down on
 * a nickel crystal; a collector moves on an arc; the polar curve is the
 * current it records at each angle. Beside it, two neighbouring rows of
 * surface atoms and the extra path D sin φ of the wave from the farther one,
 * with the wavelength h/p as a bar on the same scale.
 *
 * The direction of the spur is computed (D sin φ = h/p). Its height and the
 * smooth background are schematic; the guide says so.
 */
export function DavissonGermerScene() {
  const t = useTranslations("scenes.davissonGermer");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  // Stacked on a phone, side by side from NARROW up; stacking needs height.
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 440,
    minHeight: stacked ? 430 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setStacked(width < NARROW), [width]);
  const [volts, setVolts] = useState(54);
  const [phiDeg, setPhiDeg] = useState(50);

  const phi = phiDeg * RAD;
  const lambda = electronWavelength(volts);
  const peak = rowPeakAngle(lambda)!; // λ < D over the whole slider
  const path = NICKEL_ROW_SPACING * Math.sin(phi);

  const u = (n: number) => n * tokens.scale;
  const wide = width >= NARROW;
  const pad = u(8);

  // ── Layout: the tube, and the rows of atoms beside it or below it.
  const split = wide ? width * 0.56 : height * 0.54;
  const tube = wide
    ? { x: pad, y: pad, w: split - pad * 2, h: height - pad * 2 }
    : { x: pad, y: pad, w: width - pad * 2, h: split - pad * 1.5 };
  const rows = wide
    ? { x: split + pad, y: pad, w: width - split - pad * 2, h: height - pad * 2 }
    : { x: pad, y: split + pad * 0.5, w: width - pad * 2, h: height - split - pad * 1.5 };

  // The spot the beam hits; the arc keeps room for the gun above and for the
  // word "detector" beside it.
  const R = Math.max(u(60), Math.min(tube.w - u(114), tube.h - u(76)));
  const slackX = Math.max(0, tube.w - u(114) - R);
  const slackY = Math.max(0, tube.h - u(76) - R);
  const ox = tube.x + u(34) + slackX / 2;
  const oy = tube.y + tube.h - u(28) - slackY / 2;
  const at = (angle: number, r: number) => ({ x: ox + r * Math.sin(angle), y: oy - r * Math.cos(angle) });
  const curveR = (angle: number) => (R * detectorCurrent(angle, volts)) / CURRENT_AT_ARC;

  // The rows: D is drawn as `dPx`; both bars use the same scale.
  const barsH = u(48);
  const rayRoom = rows.h - u(24) - barsH - u(8);
  const dPx = Math.max(u(36), Math.min(rows.w * 0.28, rayRoom * 0.72, u(120)));
  const rayL = Math.max(u(40), Math.min(rayRoom, rows.w * 0.94 - dPx * 1.7));
  const surfaceY = rows.y + rows.h - barsH - Math.max(0, rayRoom - rayL) / 2;
  const nearRow = { x: rows.x + dPx * 1.62, y: surfaceY };
  const farRow = { x: nearRow.x - dPx, y: surfaceY };
  const out = { x: Math.sin(phi), y: -Math.cos(phi) };
  const extraPx = dPx * Math.sin(phi);
  const foot = { x: farRow.x + out.x * extraPx, y: farRow.y + out.y * extraPx };
  const lambdaPx = (lambda / NICKEL_ROW_SPACING) * dPx;
  const barY1 = surfaceY + u(22);
  const barY2 = surfaceY + u(39);
  const barX = farRow.x;

  const hover = useSceneHover(canvasRef, (px, py) => {
    const det = at(phi, R);
    if (Math.hypot(px - det.x, py - det.y) < u(18)) return "detector";
    if (Math.abs(py - barY1) < u(8) && px > barX - u(6) && px < barX + dPx + u(8)) return "path";
    if (Math.abs(py - barY2) < u(8) && px > barX - u(6) && px < barX + dPx + u(8)) return "wavelength";
    if (Math.hypot(px - (farRow.x + foot.x) / 2, py - (farRow.y + foot.y) / 2) < extraPx / 2 + u(8)) return "path";
    const r = Math.hypot(px - ox, py - oy);
    const angle = Math.atan2(px - ox, oy - py);
    if (px < ox + u(12) && px > ox - u(24) && py < oy - R) return "voltage";
    if (angle > PHI_MIN * RAD - 0.05 && angle < PHI_MAX * RAD + 0.05 && r < R) {
      if (Math.abs(angle - peak) * r < u(12)) return "peak";
      if (r < curveR(angle) + u(9)) return "current";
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

    // Divider between the two parts
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (wide) {
      ctx.moveTo(split, pad);
      ctx.lineTo(split, height - pad);
    } else {
      ctx.moveTo(pad, split);
      ctx.lineTo(width - pad, split);
    }
    ctx.stroke();

    // ── The tube. Crystal: a block whose top face is the surface.
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.18);
    ctx.fillRect(ox - u(26), oy, u(52), u(20));
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(ox - u(26), oy);
    ctx.lineTo(ox + u(26), oy);
    ctx.stroke();

    // Arc of the collector, with a tick every 10°
    ctx.strokeStyle = key === "detector" ? tokens.textDim : tokens.axes;
    ctx.lineWidth = key === "detector" ? u(1.5) : 1;
    ctx.beginPath();
    ctx.arc(ox, oy, R, (PHI_MIN - 90) * RAD, (PHI_MAX - 90) * RAD);
    ctx.stroke();
    ctx.beginPath();
    for (let d = PHI_MIN; d <= PHI_MAX; d += 10) {
      const a = at(d * RAD, R - u(5));
      const b = at(d * RAD, R);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();

    // Predicted direction, D sin φ = λ
    const tip = at(peak, R);
    ctx.strokeStyle = key === "peak" ? tokens.magenta : hexToRgba(tokens.magenta, 0.7);
    ctx.lineWidth = u(key === "peak" ? 2 : 1);
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Polar curve of the current
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    for (let d = PHI_MIN; d <= PHI_MAX; d += 0.5) {
      const p = at(d * RAD, curveR(d * RAD));
      ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
    ctx.fill();
    ctx.beginPath();
    for (let d = PHI_MIN; d <= PHI_MAX; d += 0.5) {
      const p = at(d * RAD, curveR(d * RAD));
      if (d === PHI_MIN) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "current" ? 3 : 2);
    ctx.stroke();

    // Gun and incident beam
    const gunBottom = oy - R - u(6);
    const gunFocus = key === "voltage";
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = gunFocus ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(gunFocus ? 2 : 1.25);
    ctx.beginPath();
    ctx.rect(ox - u(11), gunBottom - u(26), u(22), u(26));
    ctx.fill();
    ctx.stroke();
    drawArrow(ctx, ox, gunBottom, ox, oy - u(2), gunFocus ? tokens.textBright : tokens.amber, u(2), u(8));

    // Detector: a small box facing the crystal, and its line of sight
    const det = at(phi, R);
    const read = at(phi, curveR(phi));
    ctx.strokeStyle = key === "detector" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(det.x, det.y);
    ctx.stroke();
    ctx.save();
    ctx.translate(det.x, det.y);
    ctx.rotate(phi);
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = key === "detector" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.rect(-u(8), -u(9), u(16), u(14));
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(read.x, read.y, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (key === "detector") drawFocusRing(ctx, det.x, det.y, u(16), tokens.textBright, tokens.scale);
    if (key === "current") drawFocusRing(ctx, read.x, read.y, u(9), tokens.cyan, tokens.scale);

    // Labels of the tube
    const name = { bounds, font: tokens.fontLabel, direction: "inherit" as const };
    drawLabel(ctx, t("gun"), ox + u(18), gunBottom - u(20), { ...name, color: gunFocus ? tokens.textBright : tokens.textDim });
    drawLabel(ctx, t("crystal"), ox + u(32), oy + u(13), { ...name, color: tokens.textDim });
    const lab = at(phi, R + u(19));
    drawLabel(ctx, t("detector"), lab.x, lab.y, { ...name, color: key === "detector" ? tokens.textBright : tokens.textDim });
    if (key === "peak") {
      const p = at(peak, R * 0.4);
      drawLabel(ctx, `${(peak / RAD).toFixed(1)}°`, p.x, p.y, {
        bounds, color: tokens.magenta, align: "center", font: tokens.fontHud, plate: tokens.bg1, scale: tokens.scale,
      });
    }

    // ── Rows of surface atoms
    drawLabel(ctx, t("rows"), rows.x, rows.y + u(8), { ...name, color: tokens.textDim });
    const pathFocus = key === "path" || key === "detector";
    ctx.lineWidth = u(1.5);
    for (const row of [farRow, nearRow]) {
      ctx.strokeStyle = tokens.amber;
      ctx.beginPath();
      ctx.moveTo(row.x, row.y - rayL);
      ctx.lineTo(row.x, row.y);
      ctx.stroke();
      drawArrow(ctx, row.x, row.y, row.x + out.x * rayL, row.y + out.y * rayL, tokens.cyan, u(1.5), u(8));
    }
    // Same distance to the detector from here on: the dashed perpendicular
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(nearRow.x, nearRow.y);
    ctx.lineTo(foot.x, foot.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(pathFocus ? 5 : 3.5);
    ctx.beginPath();
    ctx.moveTo(farRow.x, farRow.y);
    ctx.lineTo(foot.x, foot.y);
    ctx.stroke();
    ctx.fillStyle = tokens.textDim;
    for (let i = -1; i <= 3; i++) {
      const x = nearRow.x + i * dPx;
      if (x < rows.x + u(6) || x > rows.x + rows.w - u(6)) continue;
      ctx.beginPath();
      ctx.arc(x, surfaceY, u(5.5), 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, "D", (farRow.x + nearRow.x) / 2, surfaceY + u(10), {
      bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall,
    });

    // Two bars on the scale of D: extra path and wavelength
    const bar = (y: number, len: number, color: string, focus: boolean, text: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focus ? 6 : 4);
      ctx.beginPath();
      ctx.moveTo(barX, y);
      ctx.lineTo(barX + len, y);
      ctx.stroke();
      drawLabel(ctx, text, barX + dPx + u(8), y, { bounds, color, font: tokens.fontHudSmall });
    };
    bar(barY1, extraPx, tokens.textBright, pathFocus, `D sin φ ${nm(path)}`);
    bar(barY2, lambdaPx, tokens.magenta, key === "wavelength" || key === "voltage", `λ = h/p ${nm(lambda)}`);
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
              { label: "λ = h/p", value: nm(lambda), color: "var(--color-magenta)", guideKey: "wavelength" },
              { label: t("peak"), value: `${(peak / RAD).toFixed(1)}°`, color: "var(--color-magenta)", guideKey: "peak" },
              { label: "D sin φ", value: nm(path), guideKey: "path" },
              {
                label: t("current"),
                value: (detectorCurrent(phi, volts) / CURRENT_AT_ARC).toFixed(2),
                color: "var(--color-cyan)",
                guideKey: "current",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="V"
            ariaLabel={t("voltage")}
            guideKey="voltage"
            value={volts}
            min={40}
            max={68}
            step={1}
            onChange={setVolts}
            display={`${volts} V`}
          />
          <SceneSlider
            label="φ"
            ariaLabel={t("angle")}
            guideKey="detector"
            value={phiDeg}
            min={PHI_MIN}
            max={PHI_MAX}
            step={1}
            onChange={setPhiDeg}
            display={`${phiDeg}°`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              active={volts === 54 && phiDeg === 50}
              onClick={() => {
                setVolts(54);
                setPhiDeg(50);
              }}
            >
              {t("famous")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
