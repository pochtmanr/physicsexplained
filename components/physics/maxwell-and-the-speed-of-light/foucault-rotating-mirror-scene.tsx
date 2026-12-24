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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FOUCAULT_1862,
  cFromImageShift,
  foucaultImageShift,
  foucaultRotation,
  roundTripTime,
} from "@/lib/physics/relativity/maxwell-c";

const SLIT = FOUCAULT_1862.slitDistance;
const TURNS_MAX = 600;
const DISTANCE_MIN = 4;
const DISTANCE_MAX = 30;
/** Every angle is drawn this many times larger than it is. */
const EXAGGERATION = 200;
/** Drawn slope of the most deflected beam: sets how much room it needs. */
const SLOPE_MAX = (foucaultImageShift(TURNS_MAX, DISTANCE_MAX, SLIT) / SLIT) * EXAGGERATION;

/** Scene times: the light reaches the mirror, comes back to it, reaches the slit; end of the run. */
const T_OUT = 0.7;
const T_BACK = 3.5;
const T_SLIT = 4.2;
const DURATION = 4.6;

/** Direction from the turning mirror to the fixed one, rad above the horizontal. */
const FIXED_AT = (75 * Math.PI) / 180;
/** The turning mirror's face at the moment the light first meets it. */
const FACE = (Math.PI + FIXED_AT) / 2 - Math.PI / 2;

const thousands = (v: number) => `${Math.round(v / 1e6)} 000 km/s`;

/**
 * FIG.02b — Foucault's rotating mirror, 1862. Light from the slit goes by the
 * turning mirror to a fixed one and back. The mirror has turned by Δθ
 * meanwhile, so the beam comes back turned by 2Δθ and the slit's image is
 * shifted by d = 8π n L r / c.
 */
export function FoucaultRotatingMirrorScene() {
  const t = useTranslations("scenes.foucaultMirror");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [turns, setTurns] = useState<number>(FOUCAULT_1862.turns);
  const [distance, setDistance] = useState<number>(FOUCAULT_1862.distance);

  const turned = foucaultRotation(distance, turns * 60);
  const shift = foucaultImageShift(turns, distance, SLIT);
  // The reader's micrometer: the shift to a hundredth of a millimetre.
  const readMm = Math.round(shift * 1e5) / 100;
  const measured = readMm >= 0.05 ? cFromImageShift(turns, distance, SLIT, readMm / 1e3) : null;

  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / 420));
  const mirrorY = height * 0.56;
  const room = height - mirrorY - u(18);
  const armPx = mirrorY - u(44);
  const sideL = u(58);
  const sideR = Math.max(u(64), armPx * Math.cos(FIXED_AT) + u(30));
  const slitToMirror = Math.min(width - sideL - sideR, room / SLOPE_MAX);
  const slitX = sideL + (width - sideL - sideR - slitToMirror) / 2;
  const mirrorX = slitX + slitToMirror;
  const fixed = { x: mirrorX + armPx * Math.cos(FIXED_AT), y: mirrorY - armPx * Math.sin(FIXED_AT) };
  /** Height on the drawing of an image shifted by d metres. */
  const imageY = (d: number) => mirrorY + (d / SLIT) * EXAGGERATION * slitToMirror;

  const segment = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
    const len2 = (bx - ax) ** 2 + (by - ay) ** 2;
    const k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / len2));
    return Math.hypot(x - ax - k * (bx - ax), y - ay - k * (by - ay));
  };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - mirrorX, y - mirrorY) < o(22)) return "turned";
    if (Math.abs(x - slitX) < u(14) && y > mirrorY - u(10) && y < imageY(shift) + u(12)) return "shift";
    if (segment(x, y, mirrorX, mirrorY, fixed.x, fixed.y) < u(12)) return "away";
    if (segment(x, y, slitX, imageY(shift), mirrorX, mirrorY) < u(9)) return "shift";
    if (segment(x, y, slitX, mirrorY, mirrorX, mirrorY) < u(9)) return "slit";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };
      const words = { ...small, direction: "inherit" as const };
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const image = imageY(shift);

      // ── Scale at the slit: the image's shift, in millimetres.
      ctx.strokeStyle = activeKey === "shift" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = 1;
      line(slitX, mirrorY, slitX, imageY(1.5e-3));
      for (let half = 0; half <= 3; half++) {
        const y = imageY(half * 0.5e-3);
        line(slitX - u(half % 2 ? 4 : 7), y, slitX, y);
        if (half === 2) drawLabel(ctx, "1 mm", slitX - u(11), y, { ...small, align: "right" });
        if (half === 0) drawLabel(ctx, "0", slitX - u(11), y, { ...small, align: "right" });
      }

      // ── The path at rest, dashed.
      ctx.strokeStyle = hexToRgba(tokens.amber, activeKey === "slit" || activeKey === "away" ? 0.9 : 0.45);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(4)]);
      line(slitX, mirrorY, mirrorX, mirrorY);
      line(mirrorX, mirrorY, fixed.x, fixed.y);
      ctx.setLineDash([]);

      // ── The light: where it has been, and where it is.
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      let at = { x: slitX, y: mirrorY };
      const go = (from: { x: number; y: number }, to: { x: number; y: number }, k: number) => {
        const share = Math.min(1, Math.max(0, k));
        at = { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
        line(from.x, from.y, at.x, at.y);
      };
      const slit = { x: slitX, y: mirrorY };
      const turning = { x: mirrorX, y: mirrorY };
      const half = (T_OUT + T_BACK) / 2;
      go(slit, turning, time / T_OUT);
      if (time > T_OUT) go(turning, fixed, (time - T_OUT) / (half - T_OUT));
      if (time > half) go(fixed, turning, (time - half) / (T_BACK - half));
      if (time > T_BACK) {
        ctx.lineWidth = u(activeKey === "shift" ? 3.5 : 2.5);
        go(turning, { x: slitX, y: image }, (time - T_BACK) / (T_SLIT - T_BACK));
      }
      ctx.fillStyle = tokens.amber;
      ctx.shadowColor = hexToRgba(tokens.amber, 0.7);
      ctx.shadowBlur = u(8);
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // ── The turning mirror, and dashed where it stood when the light left and returned.
      const face = (progress: number) => FACE + turned * EXAGGERATION * progress;
      const drawFace = (angle: number) => {
        const dx = Math.cos(angle) * o(20);
        const dy = -Math.sin(angle) * o(20);
        line(mirrorX - dx, mirrorY - dy, mirrorX + dx, mirrorY + dy);
      };
      ctx.strokeStyle = hexToRgba(tokens.magenta, activeKey === "turned" ? 1 : 0.55);
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(3), u(3)]);
      if (time > T_OUT) drawFace(face(0));
      if (time > T_BACK) drawFace(face(1));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = o(3.5);
      drawFace(face((time - T_OUT) / (T_BACK - T_OUT)));
      if (activeKey === "turned" || activeKey === "turns") {
        drawFocusRing(ctx, mirrorX, mirrorY, o(26), tokens.magenta, tokens.scale);
      }

      // ── The fixed mirror: hollow, centred on the turning one.
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = o(3.5);
      ctx.beginPath();
      ctx.arc(mirrorX, mirrorY, armPx + o(2), -FIXED_AT - 0.14, -FIXED_AT + 0.14);
      ctx.stroke();

      drawLabel(ctx, t("slit"), slitX, mirrorY - u(14), { ...words, align: "center" });
      drawLabel(ctx, t("turning"), mirrorX, mirrorY + o(20) + u(12), { ...words, align: "center" });
      drawLabel(ctx, t("fixed"), fixed.x, u(14), { ...words, align: "center" });
      drawLabel(ctx, "L", (mirrorX + fixed.x) / 2 + u(10), (mirrorY + fixed.y) / 2, {
        ...small,
        color: activeKey === "distance" ? tokens.textBright : tokens.textLabel,
      });
      drawLabel(ctx, "r", (slitX + mirrorX) / 2, mirrorY - u(12), { ...small, align: "center" });
    },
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
          <SceneControls playback={playback} note={t("note")} noteKey="enlarged" />
          <SceneReadout
            items={[
              { label: t("away"), value: `${(roundTripTime(distance) * 1e9).toFixed(0)} ns`, guideKey: "away" },
              {
                label: t("turned"),
                value: `${((turned * 180) / Math.PI).toFixed(4)}°`,
                color: "var(--color-magenta)",
                guideKey: "turned",
              },
              {
                label: t("shift"),
                value: `${readMm.toFixed(2)} mm`,
                color: "var(--color-amber)",
                guideKey: "shift",
              },
              { label: "r", value: `${SLIT.toFixed(3)} m`, guideKey: "slit" },
              { label: t("speed"), value: measured === null ? "—" : thousands(measured), guideKey: "speed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("turns")}
            guideKey="turns"
            value={turns}
            min={0}
            max={TURNS_MAX}
            step={10}
            onChange={setTurns}
            display={`${turns} /s`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={DISTANCE_MIN}
            max={DISTANCE_MAX}
            step={0.04}
            onChange={(v) => setDistance(Math.round(v * 100) / 100)}
            display={`${distance.toFixed(2)} m`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              active={turns === FOUCAULT_1862.turns && distance === FOUCAULT_1862.distance}
              onClick={() => {
                setTurns(FOUCAULT_1862.turns);
                setDistance(FOUCAULT_1862.distance);
              }}
            >
              {t("foucault")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
