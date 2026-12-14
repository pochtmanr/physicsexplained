"use client";

import { useEffect, useRef, useState } from "react";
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
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  relativeSpeed,
  relativeSunlight,
  speedContrast,
  sunlightContrast,
  widthRatio,
} from "@/lib/physics/eccentricity";
import { orbitPosition } from "@/lib/physics/kepler";

/** Seconds on the screen for one trip round the Sun. */
const DURATION = 10;
const E_MAX = 0.5;
/** Top of the graph: at e = 0.5 the sunlight reaches 4 times the circle's. */
const TOP = 4.2;
const PRESETS = [
  { key: "earth", e: 0.0167 },
  { key: "mars", e: 0.0934 },
  { key: "mercury", e: 0.2056 },
] as const;

const percent = (share: number) => `${(share * 100).toFixed(1)}%`;
const formatE = (e: number) => String(Number(e.toFixed(4)));
/** Where the planet is after a share of its trip, starting from the farthest point. */
const planetAt = (share: number, e: number) =>
  orbitPosition({ t: share + 0.5, a: 1, e, T: 1 });

function PresetRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A planet on its orbit beside a graph of the sunlight it gets and the speed
 * it has, over one trip. Both are shares of what a circular orbit with the
 * same period has all the way round.
 */
export function EccentricitySunlightScene() {
  const t = useTranslations("scenes.eccentricitySunlight");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // Stacked on a phone, side by side when there is room.
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: stacked ? 460 : 360,
    minHeight: stacked ? 440 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setStacked(width < 520 * scale), [width, scale]);
  const [e, setE] = useState(0.2056);

  // ---- Layout ----
  const orbit = stacked
    ? { w: width, h: height * 0.46 }
    : { w: width * 0.42, h: height };
  const plot = stacked
    ? { left: u(50), right: width - u(22), top: height * 0.46 + u(44), bottom: height - u(24) }
    : { left: width * 0.42 + u(54), right: width - u(22), top: u(50), bottom: height - u(26) };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  // Room around the orbit for the velocity arrow.
  const a = Math.max(u(40), Math.min(orbit.w / 2 - u(22), orbit.h / 2 - u(18)));
  const cx = orbit.w / 2;
  const cy = orbit.h / 2;
  const sunX = cx + a * e;
  const toX = (share: number) => plot.left + share * plotW;
  const toY = (value: number) => plot.bottom - (value / TOP) * plotH;
  const toShare = (px: number) => Math.min(1, Math.max(0, (px - plot.left) / plotW));
  const inPlot = (p: { x: number; y: number }) =>
    p.x >= plot.left && p.x <= plot.right && p.y >= plot.top && p.y <= plot.bottom;
  const sunlightAt = (share: number) => relativeSunlight(planetAt(share, e).r, 1);
  const speedAt = (share: number) => relativeSpeed(planetAt(share, e).r, 1);

  const getTimeRef = useRef<() => number>(() => 0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inPlot({ x: px, y: py })) {
      const at = toShare(px);
      const gaps = [
        { key: "sunlight", gap: Math.abs(py - toY(sunlightAt(at))) },
        { key: "speed", gap: Math.abs(py - toY(speedAt(at))) },
      ].sort((p, q) => p.gap - q.gap);
      return gaps[0]!.gap <= reach ? gaps[0]!.key : null;
    }
    const p = planetAt(getTimeRef.current() / DURATION, e);
    const x = sunX + p.x * a;
    const y = cy - p.y * a;
    if (Math.hypot(px - x, py - y) <= u(14)) return "speed";
    if (Math.hypot(px - sunX, py - cy) <= u(14)) return "sunlight";
    const level = Math.hypot((px - cx) / a, (py - cy) / (a * widthRatio(e)));
    return Math.abs(level - 1) * a <= reach ? "eccentricity" : null;
  });
  const sunlightOn = activeKey === "sunlight" || activeKey === "sunlightRatio";
  const speedOn = activeKey === "speed" || activeKey === "speedRatio";

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      const share = now / DURATION;
      const planet = planetAt(share, e);
      const px = sunX + planet.x * a;
      const py = cy - planet.y * a;

      // ---- The orbit ----
      ctx.strokeStyle = activeKey === "eccentricity" ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(activeKey === "eccentricity" ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.ellipse(cx, cy, a, a * widthRatio(e), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.amber, sunlightOn ? 1 : 0.6);
      ctx.lineWidth = u(sunlightOn ? 2.5 : 1);
      ctx.beginPath();
      ctx.moveTo(sunX, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(sunX, cy, u(7), 0, Math.PI * 2);
      ctx.fill();
      if (sunlightOn) drawFocusRing(ctx, sunX, cy, u(12), tokens.amber, scale);

      // Along the orbit, anticlockwise: (−sin θ, e + cos θ) is the direction
      // of the velocity at angle θ from the nearest point.
      const vx = -Math.sin(planet.theta);
      const vy = e + Math.cos(planet.theta);
      const length = (u(24) * relativeSpeed(planet.r, 1)) / Math.hypot(vx, vy);
      drawArrow(ctx, px, py, px + vx * length, py - vy * length, tokens.cyan, u(speedOn ? 3 : 2), u(6));
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(px, py, u(5), 0, Math.PI * 2);
      ctx.fill();

      // ---- The graph ----
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const value of [1, 2, 3, 4]) {
        ctx.moveTo(plot.left, toY(value));
        ctx.lineTo(plot.right, toY(value));
      }
      ctx.stroke();
      // 100%: what a circular orbit gets all the way round
      ctx.strokeStyle = tokens.textLabel;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(1));
      ctx.lineTo(plot.right, toY(1));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(plot.left, plot.top);
      ctx.lineTo(plot.left, plot.bottom);
      ctx.lineTo(plot.right, plot.bottom);
      ctx.stroke();
      for (const value of [0, 1, 2, 3, 4]) {
        drawLabel(ctx, `${value * 100}%`, plot.left - u(6), toY(value), { ...small, align: "right" });
      }
      // The ends are the farthest point, the middle the nearest.
      drawLabel(ctx, "0", toX(0), plot.bottom + u(13), { ...small, align: "center" });
      drawLabel(ctx, "½", toX(0.5), plot.bottom + u(13), { ...small, align: "center" });
      drawLabel(ctx, "1", toX(1), plot.bottom + u(13), { ...small, align: "center" });

      const curves = [
        { on: sunlightOn, dim: speedOn, color: tokens.amber, value: sunlightAt },
        { on: speedOn, dim: sunlightOn, color: tokens.cyan, value: speedAt },
      ];
      for (const curve of curves) {
        ctx.strokeStyle = hexToRgba(curve.color, curve.dim ? 0.35 : 1);
        ctx.lineWidth = u(curve.on ? 3 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const y = toY(curve.value(i / 160));
          if (i === 0) ctx.moveTo(toX(0), y);
          else ctx.lineTo(toX(i / 160), y);
        }
        ctx.stroke();
      }
      const scrubOn = activeKey === "scrub";
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(scrubOn ? 2 : 1);
      ctx.beginPath();
      ctx.moveTo(toX(share), plot.top);
      ctx.lineTo(toX(share), plot.bottom);
      ctx.stroke();
      for (const curve of curves) {
        ctx.fillStyle = curve.color;
        ctx.beginPath();
        ctx.arc(toX(share), toY(curve.value(share)), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Key, and what 100% stands for
      let x = plot.left - u(30);
      for (const [text, color] of [
        [t("sunlightKey"), tokens.amber],
        [t("speedKey"), tokens.cyan],
      ] as const) {
        const y = plot.top - u(34);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2.5);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + u(18), y);
        ctx.stroke();
        const box = drawLabel(ctx, text, x + u(24), y, {
          bounds,
          color,
          font: tokens.fontHud,
          direction: "inherit",
        });
        x = box.x + box.width + u(16);
      }
      drawLabel(ctx, t("circle"), plot.left - u(30), plot.top - u(16), {
        ...small,
        direction: "inherit",
      });

      // Measurement at the pointer
      const measured =
        activeKey === "sunlight" ? curves[0]! : activeKey === "speed" ? curves[1]! : null;
      if (pointer && measured && inPlot(pointer)) {
        const at = toShare(pointer.x);
        const y = toY(measured.value(at));
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = measured.color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, percent(measured.value(at)), plot.left + u(3), y, {
          ...plate,
          color: measured.color,
        });
        drawLabel(ctx, at.toFixed(2), pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;
  const share = playback.getTime() / DURATION;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("sunlight"),
                value: percent(sunlightAt(share)),
                color: "var(--color-amber)",
                guideKey: "sunlight",
              },
              {
                label: t("speed"),
                value: percent(speedAt(share)),
                color: "var(--color-cyan)",
                guideKey: "speed",
              },
              {
                label: t("sunlightRatio"),
                value: `${sunlightContrast(e).toFixed(2)} ×`,
                color: "var(--color-amber)",
                guideKey: "sunlightRatio",
              },
              {
                label: t("speedRatio"),
                value: `${speedContrast(e).toFixed(2)} ×`,
                color: "var(--color-cyan)",
                guideKey: "speedRatio",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("eccentricity")}
            guideKey="eccentricity"
            value={e}
            min={0}
            max={E_MAX}
            step={0.01}
            onChange={setE}
            display={`e = ${formatE(e)}`}
          />
          <PresetRow guideKey="examples">
            {PRESETS.map((preset) => (
              <Button
                key={preset.key}
                active={e === preset.e}
                aria-pressed={e === preset.e}
                onClick={() => setE(preset.e)}
              >
                {t(preset.key)}
              </Button>
            ))}
          </PresetRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
