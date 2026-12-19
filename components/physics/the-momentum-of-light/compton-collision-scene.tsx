"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
import { ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { MO_K_ALPHA, comptonEvent } from "@/lib/physics/quantum/compton-quantum";

/** Scene seconds: the photon travels in, they collide, both fly apart. */
const DURATION = 4.5;
/** Scene time of the collision. */
const T_HIT = 1.6;
/** Wavelength slider range, pm. */
const LAMBDA_MIN = 5;
const LAMBDA_MAX = 120;
const MO_K_ALPHA_PM = MO_K_ALPHA * 1e12;

/** Distance from point (px, py) to the segment a–b. */
function segmentDistance(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const s = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + s * dx), py - (ay + s * dy));
}

/**
 * FIG.03b — one Compton collision. An X-ray photon (wavelength slider) hits
 * an electron at rest; the scattered photon leaves at θ, the electron recoils
 * at φ on the other side of the axis. Beside it, the momentum triangle
 * p = p′ + p_e drawn to scale. All numbers from
 * `lib/physics/quantum/compton-quantum.ts`.
 *
 * The motion is a function of time and the current θ, so moving either
 * slider mid-flight bends the paths without restarting the run.
 */
export function ComptonCollisionScene() {
  const t = useTranslations("scenes.comptonCollision");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 440,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [lambdaPm, setLambdaPm] = useState(MO_K_ALPHA_PM);
  const [thetaDeg, setThetaDeg] = useState(90);

  const theta = (thetaDeg * Math.PI) / 180;
  const ev = comptonEvent(lambdaPm * 1e-12, theta);
  const phi = ev.recoilAngle;
  const ratio = ev.lambdaIn / ev.lambdaOut; // |p′| / |p|

  const u = (n: number) => n * tokens.scale;

  // ── Layout: collision on one side, momentum triangle on the other; stacked
  // when the canvas is narrow.
  const wide = width >= 560;
  const pad = u(16);
  const zoneA = wide
    ? { x: pad, y: pad, w: width * 0.6 - pad * 1.5, h: height - pad * 2 }
    : { x: pad, y: pad, w: width - pad * 2, h: height * 0.6 - pad * 1.5 };
  const zoneB = wide
    ? { x: width * 0.6 + pad * 0.5, y: pad, w: width * 0.4 - pad * 1.5, h: height - pad * 2 }
    : { x: pad, y: height * 0.6 + pad * 0.5, w: width - pad * 2, h: height * 0.4 - pad * 1.5 };

  const cx = zoneA.x + zoneA.w * 0.5;
  const cy = zoneA.y + zoneA.h * 0.5;
  const startX = zoneA.x + u(10);
  const reach = Math.min(zoneA.w * 0.5, zoneA.h * 0.5) - u(14);
  const photonSpeed = (cx - startX) / T_HIT;
  // The electron is drawn far faster than it moves (a 575 eV electron does
  // about 5 % of c); its drawn speed is proportional to its momentum, and its
  // direction is exact. At θ = 0 it gets nothing and stays put.
  const electronSpeed = photonSpeed * 0.3 * (ev.electronMomentum / ev.pIn.x);
  const outDir = { x: Math.cos(theta), y: -Math.sin(theta) };
  const eDir = { x: Math.cos(phi), y: Math.sin(phi) };
  const rayLen = reach;

  // Triangle geometry (to scale): p along +x, p′ at θ (drawn upwards), p_e
  // closing it from the tip of p′ to the tip of p.
  const triTitleH = u(22);
  const triL = Math.max(u(20), Math.min(zoneB.w * 0.44, zoneB.h - triTitleH - u(30)));
  const triO = { x: zoneB.x + zoneB.w * 0.5, y: zoneB.y + zoneB.h - u(18) };
  const tipP = { x: triO.x + triL, y: triO.y };
  const tipPOut = {
    x: triO.x + triL * ratio * Math.cos(theta),
    y: triO.y - triL * ratio * Math.sin(theta),
  };

  const hover = useSceneHover(canvasRef, (px, py) => {
    const near = u(10);
    if (segmentDistance(px, py, startX, cy, cx, cy) < near) return "lambdaIn";
    if (segmentDistance(px, py, cx, cy, cx + outDir.x * rayLen, cy + outDir.y * rayLen) < near)
      return "lambdaOut";
    if (segmentDistance(px, py, cx, cy, cx + eDir.x * rayLen, cy + eDir.y * rayLen) < near)
      return "kinetic";
    if (Math.hypot(px - cx, py - cy) < u(34)) return "angle";
    if (segmentDistance(px, py, triO.x, triO.y, tipP.x, tipP.y) < near) return "lambdaIn";
    if (segmentDistance(px, py, triO.x, triO.y, tipPOut.x, tipPOut.y) < near) return "lambdaOut";
    if (segmentDistance(px, py, tipPOut.x, tipPOut.y, tipP.x, tipP.y) < near) return "recoilAngle";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const after = time >= T_HIT;

      // Zone divider
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (wide) {
        ctx.moveTo(width * 0.6, pad);
        ctx.lineTo(width * 0.6, height - pad);
      } else {
        ctx.moveTo(pad, height * 0.6);
        ctx.lineTo(width - pad, height * 0.6);
      }
      ctx.stroke();

      // Incident axis, and its continuation (θ is measured from it).
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(startX, cy);
      ctx.lineTo(cx + reach, cy);
      ctx.stroke();
      // Paths the two particles will take.
      ctx.strokeStyle = hexToRgba(tokens.magenta, key === "lambdaOut" ? 0.9 : 0.4);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + outDir.x * rayLen, cy + outDir.y * rayLen);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.cyan, key === "kinetic" || key === "recoilAngle" ? 0.9 : 0.4);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + eDir.x * rayLen, cy + eDir.y * rayLen);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle arcs: θ from the axis to the scattered photon, φ to the electron.
      const arcR = u(26);
      ctx.lineWidth = key === "angle" ? u(2.5) : u(1.25);
      ctx.strokeStyle = key === "angle" ? tokens.textBright : tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, -theta, 0);
      ctx.stroke();
      drawLabel(ctx, "θ", cx + (arcR + u(10)) * Math.cos(theta / 2), cy - (arcR + u(10)) * Math.sin(theta / 2), {
        bounds,
        color: key === "angle" ? tokens.textBright : tokens.textDim,
        align: "center",
        font: tokens.fontHud,
      });
      ctx.lineWidth = key === "recoilAngle" ? u(2.5) : u(1.25);
      ctx.strokeStyle = key === "recoilAngle" ? tokens.cyan : hexToRgba(tokens.cyan, 0.7);
      ctx.beginPath();
      ctx.arc(cx, cy, arcR * 0.7, 0, phi);
      ctx.stroke();
      drawLabel(ctx, "φ", cx + (arcR * 0.7 + u(9)) * Math.cos(phi / 2), cy + (arcR * 0.7 + u(9)) * Math.sin(phi / 2), {
        bounds,
        color: tokens.cyan,
        align: "center",
        font: tokens.fontHud,
      });

      // Photon packets. The drawn wiggle is not to scale (X-rays are
      // picometres long), but the two drawn wavelengths are in the true
      // ratio λ′/λ, so the stretch is honest.
      const wigIn = u(13);
      const drawPacket = (x0: number, y0: number, dx: number, dy: number, wig: number, focused: boolean) => {
        const half = u(34);
        const amp = u(7);
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(focused ? 2.6 : 1.8);
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const s = -half + (2 * half * i) / 80;
          const env = Math.cos((s / half) * (Math.PI / 2)) ** 2;
          const off = amp * env * Math.sin((2 * Math.PI * s) / wig - time * 9);
          const px = x0 + dx * s - dy * off;
          const py = y0 + dy * s + dx * off;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      };

      if (!after) {
        const x = startX + photonSpeed * time;
        drawPacket(x, cy, 1, 0, wigIn, key === "lambdaIn" || key === "wavelength");
        drawLabel(ctx, `λ`, x, cy - u(18), { bounds, color: tokens.magenta, align: "center", font: tokens.fontHud });
      } else {
        const d = Math.min(photonSpeed * (time - T_HIT), rayLen);
        const ox = cx + outDir.x * d;
        const oy = cy + outDir.y * d;
        if (d > u(20)) {
          drawPacket(ox, oy, outDir.x, outDir.y, wigIn / ratio, key === "lambdaOut");
          drawLabel(ctx, "λ′", ox - outDir.y * u(18), oy + outDir.x * u(18) - u(2), {
            bounds,
            color: tokens.magenta,
            align: "center",
            font: tokens.fontHud,
          });
        }
        // Flash at the impact point for a moment.
        const flash = Math.max(0, 1 - (time - T_HIT) / 0.4);
        if (flash > 0) {
          ctx.fillStyle = hexToRgba(tokens.amber, 0.5 * flash);
          ctx.beginPath();
          ctx.arc(cx, cy, u(18) * (1 + (1 - flash)), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Electron: at rest until the hit, then off along φ.
      const de = after ? Math.min(electronSpeed * (time - T_HIT), rayLen * 0.8) : 0;
      const ex = cx + eDir.x * de;
      const ey = cy + eDir.y * de;
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(ex, ey, u(7), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, "e⁻", ex + u(10), ey + u(12), { bounds, color: tokens.cyan, font: tokens.fontHud });
      if (key === "kinetic") drawFocusRing(ctx, ex, ey, u(14), tokens.cyan, tokens.scale);

      drawLabel(ctx, t("collision"), zoneA.x, zoneA.y + u(6), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // ── Momentum triangle, to scale.
      drawLabel(ctx, t("triangle"), zoneB.x, zoneB.y + u(6), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      const head = u(9);
      drawArrow(ctx, triO.x, triO.y, tipP.x, tipP.y, tokens.magenta, u(key === "lambdaIn" ? 3 : 2), head);
      drawArrow(ctx, triO.x, triO.y, tipPOut.x, tipPOut.y, hexToRgba(tokens.magenta, 0.75), u(key === "lambdaOut" ? 3 : 2), head);
      drawArrow(ctx, tipPOut.x, tipPOut.y, tipP.x, tipP.y, tokens.cyan, u(key === "recoilAngle" || key === "kinetic" ? 3 : 2), head);
      drawLabel(ctx, "p = h/λ", (triO.x + tipP.x) / 2, triO.y + u(11), {
        bounds,
        color: tokens.magenta,
        align: "center",
        font: tokens.fontHudSmall,
      });
      drawLabel(ctx, "p′ = h/λ′", (triO.x + tipPOut.x) / 2 - u(8), (triO.y + tipPOut.y) / 2, {
        bounds,
        color: tokens.magenta,
        align: "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      drawLabel(ctx, "pₑ", (tipPOut.x + tipP.x) / 2 + u(8), (tipPOut.y + tipP.y) / 2, {
        bounds,
        color: tokens.cyan,
        align: "left",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    },
  });

  const pm = (m: number) => `${(m * 1e12).toFixed(2)} pm`;
  const kineticEv = ev.kinetic / ELEMENTARY_CHARGE;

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
              { label: "λ", value: pm(ev.lambdaIn), color: "var(--color-magenta)", guideKey: "lambdaIn" },
              { label: "λ′", value: pm(ev.lambdaOut), color: "var(--color-magenta)", guideKey: "lambdaOut" },
              { label: "Δλ", value: pm(ev.shift), guideKey: "shift" },
              {
                label: t("kinetic"),
                value: kineticEv >= 1e4 ? `${(kineticEv / 1e3).toFixed(1)} keV` : `${kineticEv.toFixed(0)} eV`,
                color: "var(--color-cyan)",
                guideKey: "kinetic",
              },
              {
                label: "φ",
                value: `${((phi * 180) / Math.PI).toFixed(1)}°`,
                color: "var(--color-cyan)",
                guideKey: "recoilAngle",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="λ"
            ariaLabel={t("wavelength")}
            guideKey="wavelength"
            value={lambdaPm}
            min={LAMBDA_MIN}
            max={LAMBDA_MAX}
            step={0.1}
            onChange={setLambdaPm}
            display={`${lambdaPm.toFixed(1)} pm`}
          />
          <SceneSlider
            label="θ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={thetaDeg}
            min={0}
            max={180}
            step={1}
            onChange={setThetaDeg}
            display={`${thetaDeg}°`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={Math.abs(lambdaPm - MO_K_ALPHA_PM) < 0.05} onClick={() => setLambdaPm(MO_K_ALPHA_PM)}>
              {t("moKAlpha")}
            </Button>
            <span className="text-xs text-[var(--color-fg-2)]">{t("note")}</span>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
