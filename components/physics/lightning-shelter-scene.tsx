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
  SceneStage,
  drawArrow,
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

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/**
 * One strike: flash, then the current runs off, then a pause. Seconds of
 * scene time, about ten thousand times slower than a real stroke: the
 * current falls to 1/e in 0.55 s here and in about 55 µs in this model.
 */
const DURATION = 3.2;
const FLASH = 0.25;
const FLOW = 2.2;
/** A typical peak current of a lightning stroke, A. */
const PEAK = 30e3;

type Body = "metal" | "convertible" | "fibreglass";
const BODIES: readonly Body[] = ["metal", "convertible", "fibreglass"];

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

interface Pt {
  x: number;
  y: number;
}

/** Point a fraction f along a polyline. */
function along(points: readonly Pt[], f: number): Pt {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  let target = Math.max(0, Math.min(1, f)) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (target <= lengths[i]) {
      const t = lengths[i] ? target / lengths[i] : 0;
      return { x: points[i].x + (points[i + 1].x - points[i].x) * t, y: points[i].y + (points[i + 1].y - points[i].y) * t };
    }
    target -= lengths[i];
  }
  return points[points.length - 1];
}

/**
 * Lightning strikes a car. With a closed metal body the current runs over the
 * outside of the shell and reaches the ground through the wheels, and the
 * cabin's field stays close to zero. Take the roof away, or make the body of
 * fibreglass, and the current's shortest way to the ground runs through the
 * cabin.
 */
export function LightningShelterScene() {
  const t = useTranslations("scenes.lightningShelter");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [body, setBody] = useState<Body>("metal");

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const groundY = height * 0.84;
  const carW = Math.min(width * 0.8, height * 1.5);
  const cx = width / 2;
  const left = cx - carW / 2;
  const right = cx + carW / 2;
  const sillY = groundY - carW * 0.07; // bottom of the body
  const beltY = groundY - carW * 0.22; // window line
  const roofY = groundY - carW * 0.36;
  const roofL = left + carW * 0.27;
  const roofR = left + carW * 0.7;
  const strike: Pt = { x: cx - carW * 0.02, y: body === "convertible" ? beltY + carW * 0.02 : roofY };
  const wheelR = carW * 0.07;
  const wheels = [left + carW * 0.2, right - carW * 0.2];
  const cabin = { x: roofL + carW * 0.02, y: roofY + carW * 0.03, w: roofR - roofL - carW * 0.04, h: sillY - roofY - carW * 0.06 };
  const shielded = body === "metal";

  // Current paths: over the shell on both sides, or straight through the cabin.
  const paths: Pt[][] = shielded
    ? [
        [strike, { x: roofL, y: roofY }, { x: left + carW * 0.12, y: beltY }, { x: left, y: beltY + carW * 0.03 }, { x: left + carW * 0.02, y: sillY }, { x: wheels[0], y: groundY - wheelR }],
        [strike, { x: roofR, y: roofY }, { x: right - carW * 0.1, y: beltY }, { x: right, y: beltY + carW * 0.03 }, { x: right - carW * 0.02, y: sillY }, { x: wheels[1], y: groundY - wheelR }],
      ]
    : [[strike, { x: strike.x, y: sillY }]];

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (py < roofY - u(6) && Math.abs(px - strike.x) < width * 0.12) return "bolt";
    if (px > cabin.x && px < cabin.x + cabin.w && py > cabin.y && py < cabin.y + cabin.h) return "cabin";
    if (py > groundY - u(2)) return "ground";
    if (px > left - u(6) && px < right + u(6) && py > roofY - u(6) && py < groundY) return "shell";
    return null;
  });

  const current = (time: number) => {
    if (time < FLASH) return PEAK;
    const s = (time - FLASH) / FLOW;
    return s < 1 ? PEAK * Math.exp(-4 * s) : 0;
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    loop: true,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (k: string) => activeKey === k;
      const flash = time < FLASH;
      const flowing = time >= FLASH && time < FLASH + FLOW;

      // Ground
      ctx.strokeStyle = on("ground") ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      // Cabin: field inside
      const cabinColor = shielded ? tokens.cyan : tokens.red;
      ctx.fillStyle = hexToRgba(cabinColor, on("cabin") || on("field") ? 0.18 : 0.08);
      ctx.fillRect(cabin.x, cabin.y, cabin.w, cabin.h);
      if (!shielded && (flash || flowing)) {
        const strength = current(time) / PEAK;
        for (let i = 0; i < 3; i++) {
          const x = cabin.x + ((i + 0.5) / 3) * cabin.w;
          drawArrow(ctx, x, cabin.y + cabin.h * 0.2, x, cabin.y + cabin.h * (0.2 + 0.6 * Math.max(0.15, strength)),
            tokens.red, u(1.6), u(7));
        }
      }
      drawLabel(ctx, shielded ? "E ≈ 0" : t("unshielded"), cabin.x + cabin.w / 2, cabin.y + cabin.h / 2 + u(4), {
        bounds, color: shielded ? tokens.cyan : tokens.red, font: tokens.fontHudLarge, align: "center", plate: tokens.bg1, scale,
      });

      // Body
      const shellColor = body === "fibreglass" ? tokens.textDim : tokens.textBright;
      ctx.strokeStyle = on("shell") ? tokens.amber : shellColor;
      ctx.lineWidth = body === "fibreglass" ? u(1.5) : u(3);
      if (body === "fibreglass") ctx.setLineDash([u(5), u(4)]);
      ctx.beginPath();
      ctx.moveTo(left + carW * 0.02, sillY);
      ctx.lineTo(left, beltY + carW * 0.03);
      ctx.lineTo(left + carW * 0.12, beltY);
      if (body === "convertible") {
        ctx.lineTo(right - carW * 0.1, beltY);
      } else {
        ctx.lineTo(roofL, roofY);
        ctx.lineTo(roofR, roofY);
        ctx.lineTo(right - carW * 0.1, beltY);
      }
      ctx.lineTo(right, beltY + carW * 0.03);
      ctx.lineTo(right - carW * 0.02, sillY);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      for (const wx of wheels) {
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(wx, groundY - wheelR, wheelR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Bolt
      if (flash || on("bolt")) {
        const pts: Pt[] = [];
        const n = 9;
        for (let i = 0; i <= n; i++) {
          const f = i / n;
          const jitter = i === 0 || i === n ? 0 : Math.sin(i * 12.9898 + 4.1) * width * 0.04;
          pts.push({ x: strike.x + jitter, y: f * strike.y });
        }
        ctx.strokeStyle = hexToRgba(tokens.amber, flash ? 1 : 0.5);
        ctx.lineWidth = u(3);
        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        if (flash) {
          ctx.fillStyle = hexToRgba(tokens.amber, 0.08);
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Current: dots running along each path, then a spark to the ground.
      if (flowing || on("current") || on("path")) {
        const phase = flowing ? (time - FLASH) / FLOW : 0.5;
        for (const path of paths) {
          for (let k = 0; k < 6; k++) {
            const f = (phase * 3 + k / 6) % 1;
            const p = along(path, f);
            ctx.fillStyle = tokens.amber;
            ctx.beginPath();
            ctx.arc(p.x, p.y, u(3.2), 0, Math.PI * 2);
            ctx.fill();
          }
          const end = path[path.length - 1];
          ctx.strokeStyle = hexToRgba(tokens.amber, 0.9);
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.moveTo(end.x, end.y);
          ctx.lineTo(end.x + u(3), (end.y + groundY) / 2);
          ctx.lineTo(end.x - u(2), groundY);
          ctx.stroke();
        }
      }
      if (on("cabin")) drawFocusRing(ctx, cabin.x + cabin.w / 2, cabin.y + cabin.h / 2, u(14), tokens.cyan, scale);
    },
  });

  const now = current(playback.time);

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
          <SceneControls playback={playback} note={t("slow")} />
          <SceneReadout
            items={[
              { label: t("current"), value: `${(now / 1e3).toFixed(0)} kA`, color: "var(--color-amber)", guideKey: "current" },
              { label: t("path"), value: shielded ? t("paths.shell") : t("paths.cabin"), guideKey: "path" },
              {
                label: t("field"),
                value: shielded ? "≈ 0" : t("large"),
                color: shielded ? "var(--color-cyan)" : "var(--color-red)",
                guideKey: "field",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="body">
            <span className="text-sm text-[var(--color-fg-2)]">{t("body")}</span>
            {BODIES.map((b) => (
              <Button key={b} active={body === b} aria-pressed={body === b} onClick={() => setBody(b)}>
                {t(`bodies.${b}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
