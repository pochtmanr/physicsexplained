"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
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
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ESCAPE_BODIES,
  circularSpeed,
  coastingSpeed,
  escapeSpeed,
  leftoverSpeed,
  turningDistance,
} from "@/lib/physics/escape-velocity";

const { gm, radius } = ESCAPE_BODIES.earth;
/** Right end of the distance axis, km from the centre of the Earth. */
const FAR = 500_000;
const SPAN = Math.log(FAR / radius);
const TOP = 12;
const SPEED_TICKS = [0, 2, 4, 6, 8, 10, 12];
/** In thousands of km. */
const DISTANCE_TICKS = [10, 20, 50, 100, 200, 500];
/** Beyond this the pull of the Sun and Moon makes the answer meaningless, km. */
const REPORT_LIMIT = 1_000_000;

/** Heights above the ground, km. */
const PLACES = [
  ["ground", 0],
  ["station", 400],
  ["geostationary", 35_786],
  ["moon", 378_000],
] as const;

const speedText = (v: number) => `${v.toFixed(2)} km/s`;
const kmText = (km: number) =>
  `${Number(km.toPrecision(3)).toLocaleString("en-US", { maximumFractionDigits: 0 })} km`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Speed against distance from the Earth. The escape speed falls with
 * distance, so a point of this graph is either above the curve, and leaves
 * for good, or below it. The cyan line is how the object coasts from there.
 */
export function EscapeHeightScene() {
  const t = useTranslations("scenes.escapeHeight");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 410,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [above, setAbove] = useState(0);
  const [speed, setSpeed] = useState(10);
  const from = radius + above;
  const escape = escapeSpeed(gm, from);
  const orbit = circularSpeed(gm, from);
  const left = leftoverSpeed(gm, from, speed);
  const turn = turningDistance(gm, from, speed);

  const plot = { left: u(34), right: width - u(16), top: u(30), bottom: height - u(46) };
  const toX = (r: number) => plot.left + (Math.log(r / radius) / SPAN) * (plot.right - plot.left);
  const toR = (x: number) => radius * Math.exp(((x - plot.left) / (plot.right - plot.left)) * SPAN);
  const toY = (v: number) => plot.bottom - (v / TOP) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const coasting = (r: number) => r >= from && r <= turn;
  const CURVES = [
    ["escape", (r: number) => escapeSpeed(gm, r), tokens.amber],
    ["orbit", (r: number) => circularSpeed(gm, r), tokens.mint],
    ["coast", (r: number) => (coasting(r) ? coastingSpeed(gm, from, speed, r) : NaN), tokens.cyan],
  ] as const;
  const nearest = (x: number, y: number) => {
    const gap = (c: (typeof CURVES)[number]) => {
      const v = c[1](toR(x));
      return Number.isNaN(v) ? Infinity : Math.abs(y - toY(v));
    };
    const curve = CURVES.reduce((a, b) => (gap(b) < gap(a) ? b : a));
    return { curve, gap: gap(curve) };
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - toX(from), y - toY(speed)) <= u(10)) return "speed";
    if (!inPlot(x, y)) return null;
    if (turn <= FAR && Math.hypot(x - toX(turn), y - toY(0)) <= u(10)) return "turn";
    const hit = nearest(x, y);
    if (hit.gap <= u(9)) return hit.curve[0];
    return Math.abs(x - toX(from)) <= u(5) ? "place" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const plate = { plate: tokens.bg1, scale: tokens.scale } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const trace = (f: (r: number) => number, lo: number, hi: number) => {
      for (let i = 0; i <= 240; i++) {
        const r = lo * (hi / lo) ** (i / 240);
        if (i === 0) ctx.moveTo(toX(r), toY(f(r)));
        else ctx.lineTo(toX(r), toY(f(r)));
      }
    };

    // ---- Everything above the escape speed leaves ----
    ctx.fillStyle = hexToRgba(tokens.amber, 0.1);
    ctx.beginPath();
    trace(CURVES[0][1], radius, FAR);
    ctx.lineTo(plot.right, plot.top);
    ctx.lineTo(plot.left, plot.top);
    ctx.closePath();
    ctx.fill();

    // ---- Grid and axes ----
    ctx.lineWidth = 1;
    for (const v of SPEED_TICKS) {
      ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
      line(plot.left, toY(v), plot.right, toY(v));
      drawLabel(ctx, String(v), plot.left - u(6), toY(v), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    for (const d of DISTANCE_TICKS) {
      const x = toX(d * 1000);
      line(x, plot.bottom, x, plot.bottom + u(4));
      drawLabel(ctx, String(d), x, plot.bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, t("speedAxis"), u(6), u(14), prose);
    drawLabel(ctx, t("distanceAxis"), (plot.left + plot.right) / 2, plot.bottom + u(34), {
      ...prose,
      align: "center",
    });

    // ---- The chosen place ----
    ctx.strokeStyle = on("place") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("place") ? 2 : 1);
    ctx.setLineDash([u(2), u(4)]);
    line(toX(from), plot.top, toX(from), plot.bottom);
    ctx.setLineDash([]);

    // ---- Curves ----
    const focused = CURVES.some(([key]) => on(key));
    for (const [key, f, color] of CURVES) {
      ctx.strokeStyle = hexToRgba(color, focused && !on(key) ? 0.4 : 1);
      ctx.lineWidth = u(on(key) ? 3.5 : key === "coast" ? 2.5 : 2);
      if (key === "orbit") ctx.setLineDash([u(6), u(4)]);
      ctx.beginPath();
      if (key !== "coast") {
        trace(f, radius, FAR);
      } else {
        // Ends on the axis where the object turns, or at the edge of the graph.
        trace((r) => coastingSpeed(gm, from, speed, r), from, Math.min(turn, FAR));
        if (turn <= FAR) ctx.lineTo(toX(turn), toY(0));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (turn <= FAR) {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(toX(turn), toY(0), u(on("turn") ? 6 : 4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // ---- Names of the two regions, clear of the chosen point ----
    const dotX = toX(from);
    const leavesAt = speed > 9.5 && dotX > plot.right - u(135) ? dotX - u(14) : plot.right - u(6);
    const returnsAt = speed < 2.5 && dotX < plot.left + u(105) ? dotX + u(14) : plot.left + u(12);
    drawLabel(ctx, t("leaves"), leavesAt, toY(11), {
      ...prose,
      ...plate,
      color: tokens.amber,
      align: "right",
    });
    drawLabel(ctx, t("returns"), returnsAt, toY(1), { ...prose, ...plate, color: tokens.textBright });

    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(dotX, toY(speed), u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("speed")) drawFocusRing(ctx, dotX, toY(speed), u(11), tokens.cyan, tokens.scale);

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const r = toR(pointer.x);
      const { curve } = nearest(pointer.x, pointer.y);
      const v = curve[1](r);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(v), pointer.x, toY(v));
      line(pointer.x, toY(v), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = curve[2];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, toY(v), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, v.toFixed(1), plot.left - u(2), toY(v), {
        ...small,
        ...plate,
        color: curve[2],
        align: "right",
      });
      drawLabel(ctx, (r / 1000).toFixed(r < 1e5 ? 1 : 0), pointer.x, plot.bottom + u(14), {
        ...small,
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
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
              {
                label: t("escape"),
                value: speedText(escape),
                color: "var(--color-amber)",
                guideKey: "escape",
              },
              { label: t("orbit"), value: speedText(orbit), color: "var(--color-mint)", guideKey: "orbit" },
              left === undefined
                ? {
                    label: t("turn"),
                    value:
                      turn - radius > REPORT_LIMIT
                        ? `> ${kmText(REPORT_LIMIT)}`
                        : kmText(turn - radius),
                    color: "var(--color-cyan)",
                    guideKey: "turn",
                  }
                : {
                    label: t("left"),
                    value: speedText(left),
                    color: "var(--color-cyan)",
                    guideKey: "coast",
                  },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="place">
            {PLACES.map(([key, h]) => (
              <Button key={key} active={above === h} aria-pressed={above === h} onClick={() => setAbove(h)}>
                {t(`places.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("height")}
            guideKey="place"
            value={(Math.log(from / radius) / SPAN) * 100}
            min={0}
            max={100}
            step={0.5}
            onChange={(s) => setAbove(Math.round(radius * (Math.exp((s / 100) * SPAN) - 1)))}
            display={kmText(above)}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={0.5}
            max={12}
            step={0.05}
            onChange={setSpeed}
            display={speedText(speed)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
