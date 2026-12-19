"use client";

import { useRef, useState, type ReactNode } from "react";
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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  GOLD_RADIUS_FM,
  closestApproachHeadOnFm,
  deflectionAngle,
  minimumDistance,
  rutherfordPosition,
} from "@/lib/physics/quantum/bohr";

/** Half the width of the view, in femtometres. */
const VIEW_HALF_FM = 200;
/** Half the height the view must hold, in femtometres (the b slider's range plus room). */
const VIEW_HALF_HEIGHT_FM = 135;
/** Largest impact parameter on the slider, fm. */
const B_MAX_FM = 120;
/** Beam: impact parameters spread evenly over ±BEAM_B_FM. */
const BEAM_B_FM = 130;
const BEAM_COUNT = 48;
/** One pass across the view, scene seconds. */
const PASS_SECONDS = 4;
/** Beam: a new particle every BEAM_GAP seconds. */
const BEAM_GAP = 0.16;
const BEAM_SECONDS = (BEAM_COUNT - 1) * BEAM_GAP + PASS_SECONDS;

type Mode = "single" | "beam";

/** Evenly spread, unordered impact parameters for the beam (golden-ratio sequence). */
const BEAM_B: readonly number[] = Array.from({ length: BEAM_COUNT }, (_, i) => {
  const f = (i * 0.6180339887 + 0.31) % 1;
  return BEAM_B_FM * (2 * f - 1);
});

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

const deg = (rad: number) => (rad * 180) / Math.PI;

/**
 * FIG.04a — Rutherford scattering. Alpha particles fly past a gold nucleus on
 * exact repulsive Coulomb hyperbolas (`rutherfordPosition`). One particle at a
 * chosen impact parameter b, or a beam spread evenly over ±130 fm in which
 * about one particle in ten comes back. Lengths are true femtometres; the alpha's dot is
 * not to scale, and the atom's electrons lie some 10⁵ fm away, far outside.
 *
 * The motion is a function of time for the current energy and b, so changing
 * either moves the particle onto its new path without restarting the run.
 */
export function RutherfordScatteringScene() {
  const t = useTranslations("scenes.rutherfordScattering");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [energy, setEnergy] = useState(7.7);
  const [bFm, setBFm] = useState(20);
  const [mode, setMode] = useState<Mode>("single");

  const u = (n: number) => n * tokens.scale;

  const d = closestApproachHeadOnFm(energy);
  const theta = deflectionAngle(bFm, d);
  const rMin = minimumDistance(bFm, d);

  // Layout: the nucleus in the middle, one length scale for both axes.
  const cx = width / 2;
  const cy = height / 2;
  const pxPerFm = Math.min((width / 2 - u(12)) / VIEW_HALF_FM, (height / 2 - u(10)) / VIEW_HALF_HEIGHT_FM);
  const toPx = (xFm: number, yFm: number) => ({ x: cx + xFm * pxPerFm, y: cy - yFm * pxPerFm });
  /** Half the time window, in units of d/v₀: long enough to cross the whole view. */
  const edgeFm = Math.hypot(width / 2, height / 2) / pxPerFm + 10;
  const tauHalf = edgeFm / d;
  /** Position in fm of a particle with impact parameter b (signed) at τ. */
  const at = (b: number, tau: number) => {
    const p = rutherfordPosition(Math.abs(b) / d, tau);
    return { x: p.x * d, y: (b < 0 ? -p.y : p.y) * d };
  };
  const tauAt = (sceneT: number) => -tauHalf + (2 * tauHalf * sceneT) / PASS_SECONDS;

  // Where things are drawn, for the hover test.
  const bracketX = toPx(-VIEW_HALF_FM * 0.82, 0).x;
  const centre = toPx(-d / 2, bFm); // where the two asymptotes cross
  const arcR = u(34);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const nucleus = toPx(0, 0);
    const r = Math.hypot(px - nucleus.x, py - nucleus.y);
    if (mode === "single") {
      if (Math.hypot(px - centre.x, py - centre.y) <= arcR + u(8)) return "deflection";
      if (Math.abs(px - bracketX) <= u(10) && py <= nucleus.y + u(4) && py >= toPx(0, bFm).y - u(4))
        return "impact";
      if (Math.abs(r - rMin * pxPerFm) <= u(6)) return "closest";
    }
    if (r <= Math.max(d * pxPerFm, u(8)) + u(4)) return "headOn";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: mode === "single" ? PASS_SECONDS : BEAM_SECONDS,
    draw: (sceneT) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const nucleus = toPx(0, 0);

      // Scale bar: 50 fm, in a corner.
      const barFm = 50;
      const barY = height - u(14);
      const barX0 = u(14);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(barX0, barY - u(4));
      ctx.lineTo(barX0, barY);
      ctx.lineTo(barX0 + barFm * pxPerFm, barY);
      ctx.lineTo(barX0 + barFm * pxPerFm, barY - u(4));
      ctx.stroke();
      drawLabel(ctx, "50 fm", barX0 + barFm * pxPerFm + u(6), barY - u(2), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
      });

      // Head-on closest approach d: the circle no alpha of this energy can enter.
      const dFocus = activeKey === "headOn" || activeKey === "energy";
      ctx.strokeStyle = dFocus ? tokens.amber : hexToRgba(tokens.amber, 0.45);
      ctx.lineWidth = u(dFocus ? 1.5 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.arc(nucleus.x, nucleus.y, d * pxPerFm, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, "d", nucleus.x + d * pxPerFm * 0.71 + u(4), nucleus.y + d * pxPerFm * 0.71 + u(6), {
        bounds,
        color: dFocus ? tokens.textBright : tokens.textLabel,
        font: tokens.fontHudSmall,
      });

      // Gold nucleus, to scale (R ≈ 7 fm).
      ctx.fillStyle = tokens.orange;
      ctx.beginPath();
      ctx.arc(nucleus.x, nucleus.y, Math.max(GOLD_RADIUS_FM * pxPerFm, u(2.5)), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, t("nucleus"), nucleus.x, nucleus.y + Math.max(d * pxPerFm, u(10)) + u(10), {
        bounds,
        color: tokens.textDim,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      const alphaR = u(3.5);

      if (mode === "single") {
        // Whole path, faint; the part already flown, solid.
        const tauNow = tauAt(sceneT);
        const steps = 240;
        ctx.strokeStyle = hexToRgba(tokens.cyan, 0.3);
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(4), u(4)]);
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const p = toPx(...xy(at(bFm, -tauHalf + (2 * tauHalf * i) / steps)));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const tau = -tauHalf + ((tauNow + tauHalf) * i) / steps;
          const p = toPx(...xy(at(bFm, tau)));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Incoming line of flight at height b, and the bracket that measures b.
        const bFocus = activeKey === "impact";
        const lineY = toPx(0, bFm).y;
        ctx.strokeStyle = bFocus ? tokens.textBright : tokens.gridHeavy;
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(2), u(4)]);
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
        ctx.moveTo(0, nucleus.y);
        ctx.lineTo(nucleus.x, nucleus.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = bFocus ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(bFocus ? 2 : 1.5);
        ctx.beginPath();
        ctx.moveTo(bracketX - u(4), lineY);
        ctx.lineTo(bracketX + u(4), lineY);
        ctx.moveTo(bracketX, lineY);
        ctx.lineTo(bracketX, nucleus.y);
        ctx.moveTo(bracketX - u(4), nucleus.y);
        ctx.lineTo(bracketX + u(4), nucleus.y);
        ctx.stroke();
        if (bFm > 3) {
          drawLabel(ctx, "b", bracketX + u(7), (lineY + nucleus.y) / 2, {
            bounds,
            color: bFocus ? tokens.textBright : tokens.textLabel,
            font: tokens.fontHud,
          });
        }

        // Deflection angle θ at the crossing of the two asymptotes.
        const thFocus = activeKey === "deflection";
        const outLen = u(70);
        ctx.strokeStyle = thFocus ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(centre.x, centre.y);
        ctx.lineTo(centre.x + outLen, centre.y);
        ctx.moveTo(centre.x, centre.y);
        ctx.lineTo(centre.x + outLen * Math.cos(theta), centre.y - outLen * Math.sin(theta));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = thFocus ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(thFocus ? 2 : 1.5);
        ctx.beginPath();
        ctx.arc(centre.x, centre.y, arcR, -theta, 0);
        ctx.stroke();
        drawLabel(
          ctx,
          "θ",
          centre.x + (arcR + u(9)) * Math.cos(theta / 2),
          centre.y - (arcR + u(9)) * Math.sin(theta / 2),
          { bounds, color: thFocus ? tokens.textBright : tokens.textLabel, align: "center", font: tokens.fontHud },
        );

        // Closest approach r_min.
        const pMin = toPx(...xy(at(bFm, 0)));
        if (activeKey === "closest") {
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = u(1);
          ctx.beginPath();
          ctx.moveTo(nucleus.x, nucleus.y);
          ctx.lineTo(pMin.x, pMin.y);
          ctx.stroke();
          drawFocusRing(ctx, pMin.x, pMin.y, u(8), tokens.textBright, tokens.scale);
        }

        // The alpha particle.
        const p = toPx(...xy(at(bFm, tauNow)));
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(p.x, p.y, alphaR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Beam: particles launched one after another, each on its own hyperbola.
        for (let i = 0; i < BEAM_COUNT; i++) {
          const local = sceneT - i * BEAM_GAP;
          if (local < 0) continue;
          const b = BEAM_B[i];
          const tauNow = tauAt(Math.min(local, PASS_SECONDS));
          const back = deflectionAngle(Math.abs(b), d) > Math.PI / 2;
          const color = back ? tokens.amber : tokens.cyan;
          ctx.strokeStyle = hexToRgba(color, back ? 0.8 : 0.35);
          ctx.lineWidth = u(back ? 1.5 : 1);
          ctx.beginPath();
          const steps = 80;
          for (let k = 0; k <= steps; k++) {
            const tau = -tauHalf + ((tauNow + tauHalf) * k) / steps;
            const q = toPx(...xy(at(b, tau)));
            if (k === 0) ctx.moveTo(q.x, q.y);
            else ctx.lineTo(q.x, q.y);
          }
          ctx.stroke();
          if (local < PASS_SECONDS) {
            const q = toPx(...xy(at(b, tauNow)));
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(q.x, q.y, alphaR * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    },
  });

  // Beam counts, from what has been launched so far.
  const launched =
    mode === "beam" ? Math.min(BEAM_COUNT, Math.floor(playback.time / BEAM_GAP) + 1) : 0;
  let wide = 0;
  let back = 0;
  for (let i = 0; i < launched; i++) {
    const th = deflectionAngle(Math.abs(BEAM_B[i]), d);
    if (th > Math.PI / 6) wide++;
    if (th > Math.PI / 2) back++;
  }

  const pickMode = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    playback.replay();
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
          <SceneControls playback={playback} note={t("slowMotion")} noteKey="slowMotion" />
          <SceneReadout
            items={
              mode === "single"
                ? [
                    { label: "θ", value: `${deg(theta).toFixed(1)}°`, guideKey: "deflection" },
                    { label: "b", value: `${bFm.toFixed(0)} fm`, guideKey: "impact" },
                    { label: "d", value: `${d.toFixed(1)} fm`, color: "var(--color-amber)", guideKey: "headOn" },
                    { label: t("closest"), value: `${rMin.toFixed(1)} fm`, guideKey: "closest" },
                  ]
                : [
                    { label: t("fired"), value: `${launched} / ${BEAM_COUNT}`, guideKey: "fired" },
                    { label: t("wide"), value: String(wide), guideKey: "wide" },
                    { label: t("back"), value: String(back), color: "var(--color-amber)", guideKey: "back" },
                    { label: "d", value: `${d.toFixed(1)} fm`, color: "var(--color-amber)", guideKey: "headOn" },
                  ]
            }
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="mode">
            <Button active={mode === "single"} onClick={() => pickMode("single")}>
              {t("single")}
            </Button>
            <Button active={mode === "beam"} onClick={() => pickMode("beam")}>
              {t("beam")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("energy")}
            guideKey="energy"
            value={energy}
            min={4}
            max={9}
            step={0.1}
            onChange={setEnergy}
            display={`${energy.toFixed(1)} MeV`}
          />
          {mode === "single" ? (
            <SceneSlider
              label="b"
              ariaLabel={t("impact")}
              guideKey="impact"
              value={bFm}
              min={0}
              max={B_MAX_FM}
              step={1}
              onChange={setBFm}
              display={`${bFm} fm`}
            />
          ) : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}

function xy(p: { x: number; y: number }): [number, number] {
  return [p.x, p.y];
}
