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
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  lampFocus,
  largestMiss,
  largestTilt,
  rayDirections,
  tracePath,
  type Mirror,
  type Vec,
} from "@/lib/physics/focus-reflection";

/** Half the length of the ellipse, m. */
const A = 1;
/** Half the opening of the parabola, m. */
const RIM = 0.8;
const RAYS = 24;
/** Speed of the pulses, m/s: slow enough to follow. */
const SPEED = 0.5;
/** Every pulse from the focus of the ellipse has gone 2a by then. */
const T_MAX = (2 * A) / SPEED;
const MAX_HEIGHT = 380;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** Points along the mirror, in metres. */
function outline(m: Mirror): Vec[] {
  return Array.from({ length: 121 }, (_, i) => {
    if (m.kind === "ellipse") {
      const angle = (i / 120) * 2 * Math.PI;
      return {
        x: m.a * Math.cos(angle),
        y: m.a * Math.sqrt(1 - m.e * m.e) * Math.sin(angle),
      };
    }
    const y = (i / 60 - 1) * m.rim;
    return { x: (y * y) / (4 * m.f), y };
  });
}

/**
 * Pulses leave a lamp in all directions and bounce off an ellipse or a
 * parabola. From a focus they meet again at the other focus, or leave as one
 * straight front; from anywhere else they do not.
 */
export function FocusReflectionScene() {
  const t = useTranslations("scenes.focusReflection");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 300,
    initialWidth: 640,
    fullView: "ratio",
  });
  const [kind, setKind] = useState<Mirror["kind"]>("ellipse");
  const [e, setE] = useState(0.6);
  const [focal, setFocal] = useState(0.3);
  const [offset, setOffset] = useState(0);

  const mirror: Mirror =
    kind === "ellipse" ? { kind, a: A, e } : { kind, f: focal, rim: RIM };
  const focus = lampFocus(mirror);
  const lamp = { x: focus.x + offset, y: 0 };
  const rays = rayDirections(mirror, lamp, RAYS);
  const wall = outline(mirror);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ---- both mirrors fit a frame 2 m wide and 2 m high.
  const pxPerMetre = Math.min((width - u(28)) / 2, (height - u(20)) / 2);
  const midX = kind === "ellipse" ? 0 : 1;
  const toX = (x: number) => width / 2 + (x - midX) * pxPerMetre;
  const toY = (y: number) => height / 2 - y * pxPerMetre;
  const otherX = toX(-focus.x);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(11);
    if (kind === "ellipse" && Math.hypot(px - otherX, py - toY(0)) <= reach) return "miss";
    if (Math.hypot(px - toX(lamp.x), py - toY(0)) <= reach) return "offset";
    if (Math.hypot(px - toX(focus.x), py - toY(0)) <= reach) return "gap";
    if (wall.some((p) => Math.hypot(px - toX(p.x), py - toY(p.y)) <= u(9))) return "shape";
    return Math.abs(py - toY(0)) < pxPerMetre && Math.abs(px - width / 2) < pxPerMetre
      ? "path"
      : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const trace = (points: readonly Vec[]) => {
        points.forEach((p, i) => {
          if (i === 0) ctx.moveTo(toX(p.x), toY(p.y));
          else ctx.lineTo(toX(p.x), toY(p.y));
        });
      };

      // Axis
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(toX(midX - 1), toY(0));
      ctx.lineTo(toX(midX + 1), toY(0));
      ctx.stroke();

      // The whole way each pulse will go, very faint
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.16);
      ctx.beginPath();
      for (const d of rays) trace(tracePath(mirror, lamp, d, SPEED * T_MAX));
      ctx.stroke();

      // The way gone so far: gold before the first bounce, cyan after it
      const bright = activeKey === "path" || activeKey === "scrub";
      const paths = rays.map((d) => tracePath(mirror, lamp, d, SPEED * now));
      ctx.lineWidth = u(bright ? 1.75 : 1.25);
      ctx.strokeStyle = hexToRgba(tokens.amber, bright ? 0.95 : 0.6);
      ctx.beginPath();
      for (const path of paths) trace(path.slice(0, 2));
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.cyan, bright ? 0.95 : 0.6);
      ctx.beginPath();
      for (const path of paths) if (path.length > 2) trace(path.slice(1));
      ctx.stroke();

      // Mirror
      const shapeOn = activeKey === "shape" || activeKey === "form";
      ctx.strokeStyle = shapeOn ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(shapeOn ? 3 : 2);
      ctx.beginPath();
      trace(wall);
      ctx.stroke();

      // Foci: open rings, so that the lamp shows when it sits on one
      const foci = kind === "ellipse" ? [focus.x, -focus.x] : [focus.x];
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      for (const x of foci) {
        ctx.beginPath();
        ctx.arc(toX(x), toY(0), o(6), 0, Math.PI * 2);
        ctx.stroke();
        if (activeKey === "gap") {
          drawFocusRing(ctx, toX(x), toY(0), o(6) + u(5), tokens.cyan, scale);
        }
      }

      // Lamp and pulses
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(toX(lamp.x), toY(0), o(3.5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "offset") {
        drawFocusRing(ctx, toX(lamp.x), toY(0), o(6) + u(5), tokens.amber, scale);
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      for (const path of paths) {
        const p = path[path.length - 1]!;
        ctx.moveTo(toX(p.x) + o(2.5), toY(p.y));
        ctx.arc(toX(p.x), toY(p.y), o(2.5), 0, Math.PI * 2);
      }
      ctx.fill();
      if (activeKey === "miss" && kind === "ellipse") {
        const r = largestMiss(mirror, lamp, rays) * pxPerMetre;
        drawFocusRing(ctx, otherX, toY(0), Math.max(r, o(6) + u(5)), tokens.cyan, scale);
      }

      // Names of the foci, below them and turned away from each other
      const label = {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHud,
        plate: tokens.bg1,
        scale,
        baseline: "top",
      } as const;
      const labelY = toY(0) + o(6) + u(6);
      if (kind === "parabola") {
        drawLabel(ctx, "F", toX(focus.x), labelY, { ...label, align: "center" });
      } else if (e === 0) {
        drawLabel(ctx, "F₁ = F₂", toX(0), labelY, { ...label, align: "center" });
      } else {
        drawLabel(ctx, "F₁", toX(focus.x) - u(1), labelY, { ...label, align: "right" });
        drawLabel(ctx, "F₂", otherX + u(1), labelY, { ...label, align: "left" });
      }
    },
  });

  const cm = (metres: number) => `${(metres * 100).toFixed(0)} cm`;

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
                label: t("path"),
                value: `${(SPEED * playback.getTime()).toFixed(2)} m`,
                guideKey: "path",
              },
              kind === "ellipse"
                ? {
                    label: t("miss"),
                    value: cm(largestMiss(mirror, lamp, rays)),
                    color: "var(--color-cyan)",
                    guideKey: "miss",
                  }
                : {
                    label: t("tilt"),
                    value: `${((largestTilt(mirror, lamp, rays) * 180) / Math.PI).toFixed(0)}°`,
                    color: "var(--color-cyan)",
                    guideKey: "miss",
                  },
              kind === "ellipse"
                ? { label: t("gap"), value: cm(2 * A * e), guideKey: "gap" }
                : { label: t("focal"), value: cm(focal), guideKey: "gap" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="form">
            {(["ellipse", "parabola"] as const).map((k) => (
              <Button key={k} active={kind === k} aria-pressed={kind === k} onClick={() => setKind(k)}>
                {t(k)}
              </Button>
            ))}
          </LinkedRow>
          {kind === "ellipse" ? (
            <SceneSlider
              label={t("stretch")}
              guideKey="shape"
              value={e}
              min={0}
              max={0.85}
              step={0.05}
              onChange={setE}
              display={`e = ${e.toFixed(2)}`}
            />
          ) : (
            <SceneSlider
              label={t("depth")}
              guideKey="shape"
              value={focal}
              min={0.15}
              max={0.6}
              step={0.05}
              onChange={setFocal}
              display={`f = ${cm(focal)}`}
            />
          )}
          <SceneSlider
            label={t("offset")}
            guideKey="offset"
            value={offset}
            min={0}
            max={0.2}
            step={0.01}
            onChange={setOffset}
            display={cm(offset)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
