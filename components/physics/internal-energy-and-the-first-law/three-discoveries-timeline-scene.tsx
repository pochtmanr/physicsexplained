"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared";
import { signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import {
  ENERGY_PUBLICATIONS,
  errorAgainstToday,
  type EnergyAuthor,
} from "@/lib/physics/thermodynamics/first-law-figures";
import { JOULES_PER_CALORIE_15C } from "@/lib/physics/thermodynamics/heat-from-work";

const MAX_HEIGHT = 360;
const YEAR_MIN = 1841;
const YEAR_MAX = 1851;
const VALUE_MIN = 3;
const VALUE_MAX = 5;
const VALUE_TICKS = [3, 3.5, 4, 4.5, 5] as const;

/** Each author has a shape as well as a colour. */
const COLORS: Record<EnergyAuthor, (t: SceneTokens) => string> = {
  mayer: (t) => t.amber,
  joule: (t) => t.cyan,
  colding: (t) => t.magenta,
  helmholtz: (t) => t.mint,
  clausius: (t) => t.blue,
};
const SIDES: Record<EnergyAuthor, { corners: number; turn: number }> = {
  mayer: { corners: 4, turn: 0 },
  joule: { corners: 0, turn: 0 },
  colding: { corners: 4, turn: Math.PI / 4 },
  helmholtz: { corners: 3, turn: -Math.PI / 2 },
  clausius: { corners: 3, turn: Math.PI / 2 },
};
/** Points whose author is named on the drawing: one for each cluster. */
const NAMED: ReadonlySet<string> = new Set(["mayer1842", "joule1843", "colding1843", "colding1847", "helmholtz1847", "clausius1850"]);

function drawMark(ctx: CanvasRenderingContext2D, author: EnergyAuthor, x: number, y: number, r: number) {
  const { corners, turn } = SIDES[author];
  ctx.beginPath();
  if (corners === 0) ctx.arc(x, y, r, 0, Math.PI * 2);
  for (let i = 0; i < corners; i++) {
    const angle = turn + (i * 2 * Math.PI) / corners;
    const px = x + r * 1.25 * Math.cos(angle);
    const py = y + r * 1.25 * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/**
 * Who published what, and when: the mechanical equivalent of heat that each
 * paper gave, against its date. Papers that gave no number of their own stand
 * in a row below the graph.
 */
export function ThreeDiscoveriesTimelineScene() {
  const t = useTranslations("scenes.threeDiscoveriesTimeline");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: MAX_HEIGHT,
    minHeight: 300,
    fullView: "fill",
  });
  const [selected, setSelected] = useState(0);
  const paper = ENERGY_PUBLICATIONS[selected];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const left = u(34);
  const right = width - u(10);
  const top = u(30);
  const bottom = height - u(84);
  const rowY = bottom + u(28);
  const toX = (year: number) => left + ((year - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * (right - left);
  const toY = (value: number) => bottom - ((value - VALUE_MIN) / (VALUE_MAX - VALUE_MIN)) * (bottom - top);
  const todayY = toY(JOULES_PER_CALORIE_15C);
  const points = ENERGY_PUBLICATIONS.map((p) => ({ ...p, x: toX(p.year), y: p.value === null ? rowY : toY(p.value) }));

  const nearest = (x: number, y: number) => {
    let best = -1;
    let reach = u(22);
    points.forEach((p, i) => {
      const distance = Math.hypot(p.x - x, p.y - y);
      if (distance < reach) {
        reach = distance;
        best = i;
      }
    });
    return best;
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const i = nearest(x, y);
    if (i >= 0) return points[i].value === null ? "noValue" : i === selected ? "value" : "paper";
    if (Math.abs(y - rowY) <= u(14)) return "noValue";
    return Math.abs(y - todayY) <= u(7) && x >= left ? "today" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    drawLabel(ctx, t("axis"), u(6), u(12), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    ctx.lineWidth = 1;
    for (const value of VALUE_TICKS) {
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      strokeLine(ctx, left, toY(value), right, toY(value));
      drawLabel(ctx, value.toFixed(1), left - u(5), toY(value), { ...small, align: "right" });
    }

    // Today's value
    const todayOn = activeKey === "today" || activeKey === "difference";
    ctx.strokeStyle = todayOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.6);
    ctx.lineWidth = u(todayOn ? 2.5 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, left, todayY, right, todayY);
    ctx.setLineDash([]);

    // The row of papers without a number
    if (activeKey === "noValue") {
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.08);
      ctx.fillRect(left, rowY - u(12), right - left, u(24));
    }
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
    ctx.lineWidth = 1;
    strokeLine(ctx, left, rowY, right, rowY);
    drawLabel(ctx, t("noNumber"), left, bottom + u(9), { ...small, direction: "inherit" });

    // Years
    const axisY = height - u(24);
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, axisY, right, axisY);
    for (let year = YEAR_MIN; year <= YEAR_MAX; year++) {
      const x = toX(year);
      strokeLine(ctx, x, axisY, x, axisY + u(4));
      if (year % 2 === 0) drawLabel(ctx, String(year), x, axisY + u(13), { ...small, align: "center" });
    }

    // How far the chosen value lies from today's
    const chosen = points[selected];
    if (chosen.value !== null) {
      ctx.strokeStyle = COLORS[chosen.author](tokens);
      ctx.lineWidth = u(activeKey === "difference" ? 3 : 1.5);
      strokeLine(ctx, chosen.x, chosen.y, chosen.x, todayY);
    }

    drawLabel(ctx, t("todayLabel", { value: JOULES_PER_CALORIE_15C.toFixed(3) }), left + u(3), todayY + u(12), {
      ...small,
      color: tokens.textBright,
      plate: tokens.bg1,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Helmholtz and Clausius stand close on a phone: the longer name leans back
    const lean = (author: EnergyAuthor) => (author === "helmholtz" ? u(19) : 0);
    points.forEach((p, i) => {
      const color = COLORS[p.author](tokens);
      drawMark(ctx, p.author, p.x, p.y, u(i === selected ? 6 : 4.5));
      ctx.fillStyle = color;
      ctx.fill();
      if (i === selected) drawFocusRing(ctx, p.x, p.y, u(activeKey === "value" || activeKey === "paper" ? 14 : 11), color, tokens.scale);
      else if (NAMED.has(p.key)) {
        // Below the point, except Joule's, which has room above
        const above = p.author === "joule";
        drawLabel(ctx, t(`authors.${p.author}`), p.x - lean(p.author), p.y + u(above ? -14 : 15), { ...small, color, align: "center", direction: "inherit" });
      }
    });
    const name = t(`authors.${chosen.author}`);
    const below = chosen.value === null || chosen.value < JOULES_PER_CALORIE_15C;
    // The 1844 point has its neighbour of 1843 just above it, so its label goes beside
    const beside = chosen.key === "joule1844";
    drawLabel(ctx, chosen.value === null ? name : `${name} ${chosen.value.toFixed(2)}`, chosen.x + (beside ? u(8) : -lean(chosen.author)), chosen.y + u(below ? 21 : beside ? -18 : -21), {
      bounds,
      color: COLORS[chosen.author](tokens),
      font: tokens.fontHud,
      align: beside ? "left" : "center",
      plate: tokens.bg1,
      scale: tokens.scale,
      direction: "inherit",
    });
  });

  const pick = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const i = nearest(event.clientX - box.left, event.clientY - box.top);
    if (i >= 0) setSelected(i);
  };
  const error = paper.value === null ? null : errorAgainstToday(paper.value) * 100;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-pointer`}
            style={{ width, height }}
            onPointerDown={pick}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("value"), value: paper.value === null ? "–" : `${paper.value.toFixed(2)} J/cal`, guideKey: "value" },
              {
                label: t("difference"),
                value: error === null ? "–" : `${error > 0 ? "+" : ""}${signed(error, 1)} %`,
                guideKey: "difference",
              },
            ]}
          />
          <div className="mt-2 min-h-24 px-2 text-sm leading-relaxed" aria-live="polite">
            <p className="text-[var(--color-fg-0)]">{t(`papers.${paper.key}.title`)}</p>
            <p className="mt-1 text-[var(--color-fg-2)]">{t(`papers.${paper.key}.text`)}</p>
          </div>
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("paper")}
            guideKey="paper"
            value={selected}
            min={0}
            max={ENERGY_PUBLICATIONS.length - 1}
            step={1}
            onChange={setSelected}
            display={`${selected + 1} / ${ENERGY_PUBLICATIONS.length}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
