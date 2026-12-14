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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useAnimationFrame } from "@/lib/animation/use-animation-frame";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { restingBody } from "@/lib/physics/buoyancy";

/** The body is a cube of one litre, 10 cm along each edge, m³. */
const VOLUME = 1e-3;
/** Densities, kg/m³. */
const BODIES = [
  ["cork", 240],
  ["ice", 917],
  ["steel", 7850],
] as const;
const FLUIDS = [
  ["fresh", 1000],
  ["sea", 1025],
  ["deadSea", 1240],
  ["mercury", 13546],
] as const;
/** Right end of the density ratio axis. */
const RATIO_TOP = 2;
/** Canvas width (at scale 1) below which the tank sits above the graph. */
const STACK_BELOW = 520;

const density = (v: number) => `${v.toLocaleString("en-US")} kg/m³`;
const newtons = (v: number) => `${v.toFixed(v < 100 ? 1 : 0)} N`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A litre of any material let go in a tank of any liquid. It floats at the
 * depth where the push of the liquid equals its weight, or sinks to the
 * floor; beside it, the share under the surface against the density ratio.
 */
export function BuoyancyScene() {
  const t = useTranslations("scenes.buoyancy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.3 : 0.58,
    maxHeight: tall ? 500 : 400,
    minHeight: tall ? 450 : 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [body, setBody] = useState<number>(917);
  const [fluid, setFluid] = useState<number>(1000);
  const ratio = body / fluid;
  const rest = restingBody(body, fluid, VOLUME);

  // ---- Layout ----
  const tank = {
    left: u(12),
    right: (stacked ? width : width * 0.42) - u(12),
    top: u(10),
    bottom: (stacked ? height * 0.48 : height) - u(12),
  };
  const tankW = tank.right - tank.left;
  const tankH = tank.bottom - tank.top;
  const edge = Math.min(tankH / 3.4, tankW * 0.42);
  const surface = tank.top + tankH * 0.33;
  const blockX = (tank.left + tank.right - edge) / 2;
  const plot = {
    left: (stacked ? 0 : tank.right) + u(48),
    right: width - u(18),
    top: (stacked ? tank.bottom : 0) + u(32),
    bottom: height - u(44),
  };
  const toX = (r: number) => plot.left + (r / RATIO_TOP) * (plot.right - plot.left);
  const toRatio = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * RATIO_TOP;
  const toY = (f: number) => plot.bottom - f * (plot.bottom - plot.top);

  // How far the bottom of the block ends up below the surface, in edges.
  const floor = (tank.bottom - surface) / edge;
  const target =
    rest.outcome === "floats" ? rest.fraction : rest.outcome === "hovers" ? (1 + floor) / 2 : floor;

  // The block glides to its new place; the numbers are those of the end.
  const shownRef = useRef(target);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (reducedMotion) shownRef.current = target;
    setMoving(shownRef.current !== target);
  }, [target, reducedMotion]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const { left, right, top, bottom } = plot;
    if (x >= left && x <= right && y >= top - u(6) && y <= bottom) {
      const near = Math.abs(y - toY(Math.min(1, toRatio(x)))) <= u(10);
      return near ? "fraction" : "ratio";
    }
    if (x < tank.left || x > tank.right || y < tank.top || y > tank.bottom) return null;
    const foot = surface + shownRef.current * edge;
    if (y >= foot - edge && y <= foot) {
      if (x >= blockX && x <= blockX + edge) return y > surface ? "fraction" : "body";
      if (x < blockX && x > blockX - u(28)) return "weight";
      if (x > blockX && x < blockX + edge + u(28)) {
        return foot - y < (rest.support / rest.weight) * edge ? "support" : "upthrust";
      }
    }
    return y > surface ? "fluid" : null;
  });
  const on = (key: string) => activeKey === key;

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Tank ----
    // A denser liquid is drawn darker.
    const shade = 0.12 + 0.2 * Math.min(1, Math.max(0, Math.log10(fluid / 500) / 1.45));
    ctx.fillStyle = hexToRgba(tokens.blue, on("fluid") ? shade + 0.12 : shade);
    ctx.fillRect(tank.left, surface, tankW, tank.bottom - surface);
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(1.5);
    line(tank.left, surface, tank.right, surface);

    const foot = surface + shownRef.current * edge;
    const top = foot - edge;
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(blockX, top, edge, edge);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.4);
    ctx.fillRect(blockX, top, edge, edge);
    const wet = Math.max(top, surface);
    ctx.fillStyle = hexToRgba(tokens.cyan, on("fraction") ? 0.8 : 0.5);
    ctx.fillRect(blockX, wet, edge, foot - wet);
    ctx.strokeStyle = on("body") ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(on("body") ? 2.5 : 1.25);
    ctx.strokeRect(blockX, top, edge, edge);

    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(tank.left, tank.top);
    ctx.lineTo(tank.left, tank.bottom);
    ctx.lineTo(tank.right, tank.bottom);
    ctx.lineTo(tank.right, tank.top);
    ctx.stroke();

    // Forces beside the block. Weight is always one edge long, and the two
    // pushes are to the same scale, so together they reach the same length.
    const arrow = (key: string, x: number, from: number, to: number, color: string) => {
      const length = Math.abs(to - from);
      if (length < 1) return;
      drawArrow(ctx, x, from, x, to, color, u(on(key) ? 4 : 2.5), Math.min(u(9), length));
    };
    const pushX = blockX + edge + u(14);
    const held = (rest.support / rest.weight) * edge;
    arrow("weight", blockX - u(14), top, foot, tokens.amber);
    arrow("support", pushX, foot, foot - held, tokens.mint);
    arrow("upthrust", pushX, foot - held, top, tokens.cyan);

    // ---- Graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const f of [0.5, 1]) line(plot.left, toY(f), plot.right, toY(f));
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const f of [0, 0.5, 1]) {
      drawLabel(ctx, `${f * 100}%`, plot.left - u(6), toY(f), { ...small, align: "right" });
    }
    for (const r of [0, 0.5, 1, 1.5, 2]) {
      line(toX(r), plot.bottom, toX(r), plot.bottom + u(4));
      drawLabel(ctx, String(r), toX(r), plot.bottom + u(14), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(4), u(4)]);
    line(toX(1), plot.top, toX(1), plot.bottom);
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("fraction") ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(1), toY(1));
    ctx.lineTo(toX(RATIO_TOP), toY(1));
    ctx.stroke();

    // Where this body stands. Past the end of the axis, an arrow says so.
    const x = toX(Math.min(ratio, RATIO_TOP));
    const y = toY(rest.fraction);
    ctx.strokeStyle = on("ratio") ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(on("ratio") ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, y, x, plot.bottom);
    line(plot.left, y, x, y);
    ctx.setLineDash([]);
    if (ratio > RATIO_TOP) {
      drawArrow(ctx, x - u(18), y, x + u(10), y, tokens.textBright, u(2.5), u(9));
    } else {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const plate = { plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, t("floats"), toX(0.68), toY(0.16), { ...prose, ...plate, align: "center" });
    drawLabel(ctx, t("sinks"), toX(1.5), toY(0.16), { ...prose, ...plate, align: "center" });
    drawLabel(ctx, t("fractionAxis"), plot.left - u(40), plot.top - u(17), prose);
    drawLabel(ctx, t("ratioAxis"), (plot.left + plot.right) / 2, plot.bottom + u(33), {
      ...prose,
      align: "center",
    });

    // Measurement at the pointer
    if (
      pointer &&
      pointer.x >= plot.left &&
      pointer.x <= plot.right &&
      pointer.y >= plot.top &&
      pointer.y <= plot.bottom
    ) {
      const r = toRatio(pointer.x);
      const f = Math.min(1, r);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(f), pointer.x, toY(f));
      line(pointer.x, toY(f), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, toY(f), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, `${(f * 100).toFixed(0)}%`, plot.left - u(2), toY(f), {
        ...small,
        ...plate,
        color: tokens.cyan,
        align: "right",
      });
      drawLabel(ctx, r.toFixed(2), pointer.x, plot.bottom + u(14), {
        ...small,
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
  };

  useAnimationFrame({
    elementRef: containerRef,
    paused: !moving,
    onFrame: (_elapsed, dt) => {
      const left = target - shownRef.current;
      if (Math.abs(left) < 0.003) {
        shownRef.current = target;
        setMoving(false);
      } else {
        shownRef.current += left * Math.min(1, 7 * dt);
      }
      draw();
    },
  });
  useEffect(draw);

  // The sliders run over powers of ten, because the densities do.
  const pick = (set: (v: number) => void) => (log: number) =>
    set(Number((10 ** log).toPrecision(3)));
  const percent = rest.fraction * 100;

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
                label: t("fraction"),
                value: `${percent < 10 ? percent.toFixed(1) : percent.toFixed(0)}%`,
                color: "var(--color-cyan)",
                guideKey: "fraction",
              },
              { label: t("ratio"), value: ratio.toFixed(ratio < 0.1 ? 3 : 2), guideKey: "ratio" },
              {
                label: t("weight"),
                value: newtons(rest.weight),
                color: "var(--color-amber)",
                guideKey: "weight",
              },
              {
                label: t("upthrust"),
                value: newtons(rest.upthrust),
                color: "var(--color-cyan)",
                guideKey: "upthrust",
              },
              {
                label: t("support"),
                value: newtons(rest.support),
                color: "var(--color-mint)",
                guideKey: "support",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="body">
            {BODIES.map(([key, value]) => (
              <Button key={key} active={body === value} onClick={() => setBody(value)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("body")}
            guideKey="body"
            value={Math.log10(body)}
            min={2}
            max={4.3}
            step={0.005}
            onChange={pick(setBody)}
            display={density(body)}
          />
          <LinkedRow guideKey="fluid">
            {FLUIDS.map(([key, value]) => (
              <Button key={key} active={fluid === value} onClick={() => setFluid(value)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("fluid")}
            guideKey="fluid"
            value={Math.log10(fluid)}
            min={2.7}
            max={4.15}
            step={0.005}
            onChange={pick(setFluid)}
            display={density(fluid)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
