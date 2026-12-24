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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatSi } from "@/lib/physics/format-si";
import {
  chargedSphereField,
  enclosedCharge,
  enclosedFlux,
  fieldJump,
  shellSurfaceDensity,
  sphereArea,
  type ChargedSphereKind,
} from "@/lib/physics/gauss";

/** The ball of the hard problem: 0.80 µC, radius 0.10 m. The shell carries the same. */
const Q = 0.8e-6;
const R = 0.1;
/** Largest Gaussian sphere, m. */
const R_MAX = 0.3;
/** Metres from the centre of the drawing to its nearest edge. */
const EXTENT = 0.335;
/** Length of the arrow for the strongest field, the one at the surface, in metres of the drawing. */
const ARROW = 0.12;
const ARROWS = 8;
/** Spacing of the + marks in the slice through the ball, m, and their number round the shell. */
const MARK_GAP = 0.028;
const SHELL_MARKS = 20;
/** Top of the graph, kN/C. */
const FIELD_MAX = 800;
/** Canvas width (at scale 1) from which the drawing and the graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;

const KINDS: readonly ChargedSphereKind[] = ["ball", "shell"];
const PEAK = chargedSphereField("ball", Q, R, R);

/** Places of the + marks, m from the centre: an even grid through the ball, or a ring for the shell. */
const MARKS: Record<ChargedSphereKind, readonly { x: number; y: number }[]> = {
  ball: Array.from({ length: 49 }, (_, i) => ({
    x: ((i % 7) - 3) * MARK_GAP,
    y: (Math.floor(i / 7) - 3) * MARK_GAP,
  })).filter((p) => Math.hypot(p.x, p.y) < 0.93 * R),
  shell: Array.from({ length: SHELL_MARKS }, (_, i) => {
    const a = (2 * Math.PI * i) / SHELL_MARKS;
    return { x: R * Math.cos(a), y: R * Math.sin(a) };
  }),
};

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.03d — a Gaussian sphere of any radius in and around a charged ball or a
 * charged shell, seen in cross-section, beside the graph of the field against
 * the distance from the centre. The charge inside the sphere sets the flux;
 * the flux shared over the sphere's area is the field.
 */
export function ChargedBallFieldScene() {
  const t = useTranslations("scenes.chargedBallField");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.5 : 0.48,
    maxHeight: tall ? 540 : 340,
    minHeight: tall ? 420 : 270,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [kind, setKind] = useState<ChargedSphereKind>("ball");
  const [radius, setRadius] = useState(0.05); // m
  const inside = enclosedCharge(kind, Q, R, radius);
  const field = chargedSphereField(kind, Q, R, radius);
  const jump = fieldJump(shellSurfaceDensity(Q, R));

  // ---- Cross-section ----
  const planW = stacked ? width : width * 0.46;
  const planH = stacked ? height * 0.54 : height;
  const pxPerM = Math.max(1, (Math.min(planW, planH) / 2 - u(6)) / EXTENT);
  const c = { x: planW / 2, y: planH / 2 };
  const surface = radius * pxPerM;
  const ball = R * pxPerM;
  const arrow = (ARROW * pxPerM * field) / PEAK;

  // ---- Graph ----
  const graphX = stacked ? 0 : planW;
  const graphY = stacked ? planH : 0;
  const plot = {
    left: graphX + u(38),
    right: width - u(16),
    top: graphY + u(32),
    bottom: height - u(40),
  };
  const toX = (r: number) => plot.left + (r / R_MAX) * (plot.right - plot.left);
  const toY = (e: number) => plot.bottom - (e / 1000 / FIELD_MAX) * (plot.bottom - plot.top);
  const point = { x: toX(radius), y: toY(field) };
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom + u(6);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (kind === "shell" && Math.abs(x - toX(R)) <= u(9) && y > toY(PEAK)) return "jump";
      return "field";
    }
    if (x > planW || y > planH) return null;
    const d = Math.hypot(x - c.x, y - c.y);
    if (Math.abs(d - surface) <= u(7)) return "radius";
    if (d > surface && d <= surface + arrow) return "field";
    if (d < Math.min(surface, ball)) return "enclosed";
    if (d <= ball + u(8)) return "kind";
    return d < surface ? "flux" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };
    const disc = (r: number) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    };

    // ---- The charged body ----
    if (kind === "ball") {
      ctx.fillStyle = hexToRgba(tokens.red, on("kind") ? 0.2 : 0.1);
      disc(ball);
      ctx.fill();
    }
    ctx.strokeStyle = hexToRgba(tokens.red, on("kind") ? 1 : 0.7);
    ctx.lineWidth = u(kind === "shell" ? 3 : 1.3);
    disc(ball);
    ctx.stroke();

    // The part of the ball the Gaussian sphere holds
    if (kind === "ball") {
      ctx.fillStyle = hexToRgba(tokens.amber, on("enclosed") ? 0.35 : 0.18);
      disc(Math.min(surface, ball));
      ctx.fill();
    }
    const arm = Math.min(u(4), Math.max(u(2), 0.007 * pxPerM));
    for (const mark of MARKS[kind]) {
      const held = Math.hypot(mark.x, mark.y) <= radius + 1e-9;
      const x = c.x + mark.x * pxPerM;
      const y = c.y - mark.y * pxPerM;
      ctx.strokeStyle = held ? tokens.textBright : hexToRgba(tokens.red, 0.75);
      ctx.lineWidth = u(held ? (on("enclosed") ? 2.4 : 1.8) : 1.1);
      line([{ x: x - arm, y }, { x: x + arm, y }]);
      line([{ x, y: y - arm }, { x, y: y + arm }]);
    }

    // ---- The Gaussian sphere and the field on it, one scale for all arrows ----
    const surfaceOn = on("radius") || on("flux") || on("area");
    ctx.strokeStyle = hexToRgba(tokens.amber, surfaceOn ? 1 : 0.85);
    ctx.lineWidth = u(surfaceOn ? 2.6 : 1.7);
    ctx.setLineDash([u(5), u(4)]);
    disc(surface);
    ctx.stroke();
    ctx.setLineDash([]);
    if (arrow > 0.5) {
      for (let k = 0; k < ARROWS; k++) {
        const a = (2 * Math.PI * k) / ARROWS;
        const dx = Math.cos(a);
        const dy = -Math.sin(a);
        drawArrow(
          ctx,
          c.x + dx * surface,
          c.y + dy * surface,
          c.x + dx * (surface + arrow),
          c.y + dy * (surface + arrow),
          tokens.cyan,
          u(on("field") || on("flux") ? 3 : 2),
          Math.min(u(8), 0.6 * arrow),
        );
      }
    }
    // Its name, half-way between two arrows
    const label = -Math.PI / 8;
    drawLabel(
      ctx,
      "r",
      c.x + Math.cos(label) * (surface + u(13)),
      c.y + Math.sin(label) * (surface + u(13)),
      { bounds, color: tokens.amber, font: tokens.fontLabel, align: "center", plate: tokens.bg1, scale },
    );

    // ---- Graph ----
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    for (let e = 0; e <= FIELD_MAX; e += 200) {
      line([{ x: plot.left, y: toY(e * 1000) }, { x: plot.right, y: toY(e * 1000) }]);
      drawLabel(ctx, String(e), plot.left - u(6), toY(e * 1000), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line([
      { x: plot.left, y: plot.top },
      { x: plot.left, y: plot.bottom },
      { x: plot.right, y: plot.bottom },
    ]);
    for (const r of [0, 0.1, 0.2, 0.3]) {
      line([{ x: toX(r), y: plot.bottom }, { x: toX(r), y: plot.bottom + u(4) }]);
      drawLabel(ctx, r === 0 ? "0" : r.toFixed(1), toX(r), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, "E (kN/C)", graphX + u(8), graphY + u(13), {
      bounds, color: tokens.cyan, font: tokens.fontLabel,
    });
    drawLabel(ctx, "r (m)", plot.right, plot.bottom + u(29), { ...small, align: "right" });
    // The surface of the body
    ctx.strokeStyle = hexToRgba(tokens.red, on("kind") ? 0.9 : 0.5);
    ctx.setLineDash([u(2), u(4)]);
    line([{ x: toX(R), y: plot.top }, { x: toX(R), y: plot.bottom }]);
    ctx.setLineDash([]);
    drawLabel(ctx, "R", toX(R), plot.top - u(8), {
      bounds, color: tokens.red, font: tokens.fontLabel, align: "center",
    });

    // The curve; inside R the other body's stays as a faint dashed line.
    const steps = 80;
    const outside = Array.from({ length: steps + 1 }, (_, i) => {
      const r = R + ((R_MAX - R) * i) / steps;
      return { x: toX(r), y: toY(chargedSphereField(kind, Q, R, r)) };
    });
    const within: Record<ChargedSphereKind, { x: number; y: number }[]> = {
      ball: [{ x: toX(0), y: toY(0) }, { x: toX(R), y: toY(PEAK) }],
      shell: [{ x: toX(0), y: toY(0) }, { x: toX(R), y: toY(0) }],
    };
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.4);
    ctx.lineWidth = u(1.2);
    ctx.setLineDash([u(4), u(4)]);
    line(within[kind === "ball" ? "shell" : "ball"]);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("field") ? 3.4 : 2.4);
    line(within[kind]);
    line(outside);

    if (kind === "shell") {
      const jumpOn = on("jump");
      ctx.strokeStyle = hexToRgba(tokens.magenta, jumpOn ? 1 : 0.8);
      ctx.lineWidth = u(jumpOn ? 3 : 1.6);
      ctx.setLineDash([u(5), u(3)]);
      line([{ x: toX(R), y: toY(0) }, { x: toX(R), y: toY(PEAK) }]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.6);
      ctx.beginPath();
      ctx.arc(toX(R), toY(0), u(3.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, "σ/ε₀", toX(R) - u(5), toY(0.32 * PEAK), {
        bounds, color: tokens.magenta, font: tokens.fontHudSmall, align: "right", plate: tokens.bg1, scale,
      });
      drawLabel(ctx, "E = 0", toX(R / 2), plot.bottom - u(11), {
        ...small, align: "center", plate: tokens.bg1, scale,
      });
    } else {
      drawLabel(ctx, "E ∝ r", plot.left + u(3), toY(0.82 * PEAK), { ...small, plate: tokens.bg1, scale });
    }
    drawLabel(ctx, "E ∝ 1/r²", toX(0.2), toY(chargedSphereField(kind, Q, R, 0.2)) - u(18), {
      ...small, plate: tokens.bg1, scale,
    });

    // Where the Gaussian sphere is on the graph
    ctx.strokeStyle = hexToRgba(tokens.amber, surfaceOn ? 1 : 0.7);
    ctx.lineWidth = u(surfaceOn ? 2 : 1.2);
    ctx.setLineDash([u(3), u(3)]);
    line([point, { x: point.x, y: plot.bottom }]);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(point.x, point.y, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("field")) drawFocusRing(ctx, point.x, point.y, u(9), tokens.cyan, scale);

    // Reading a value off the curve
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const r = Math.min(R_MAX, Math.max(0, ((pointer.x - plot.left) / (plot.right - plot.left)) * R_MAX));
      const e = chargedSphereField(kind, Q, R, r);
      const at = { x: toX(r), y: toY(e) };
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      line([{ x: plot.left, y: at.y }, at, { x: at.x, y: plot.bottom }]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { bounds, color: tokens.cyan, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, (e / 1000).toFixed(0), plot.left - u(3), at.y, { ...plate, align: "right" });
      drawLabel(ctx, r.toFixed(3), at.x, plot.bottom + u(13), { ...plate, align: "center" });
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
                label: t("enclosed"),
                value: `${(inside * 1e6).toFixed(3)} µC`,
                color: "var(--color-amber)",
                guideKey: "enclosed",
              },
              { label: "Φ = Q/ε₀", value: formatSi(enclosedFlux(inside), "N·m²/C"), guideKey: "flux" },
              { label: "4πr²", value: `${sphereArea(radius).toFixed(4)} m²`, guideKey: "area" },
              {
                label: "E = Φ/4πr²",
                value: formatSi(field, "N/C"),
                color: "var(--color-cyan)",
                guideKey: "field",
              },
              ...(kind === "shell"
                ? [
                    {
                      label: "σ/ε₀",
                      value: formatSi(jump, "N/C"),
                      color: "var(--color-magenta)",
                      guideKey: "jump",
                    },
                  ]
                : []),
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="kind">
            <span className="text-sm text-[var(--color-fg-2)]">{t("kind")}</span>
            {KINDS.map((k) => (
              <Button key={k} active={kind === k} onClick={() => setKind(k)}>
                {t(`kinds.${k}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label="r"
            ariaLabel={t("radius")}
            guideKey="radius"
            value={radius}
            min={0.01}
            max={R_MAX}
            step={0.005}
            onChange={setRadius}
            display={`${radius.toFixed(3)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
