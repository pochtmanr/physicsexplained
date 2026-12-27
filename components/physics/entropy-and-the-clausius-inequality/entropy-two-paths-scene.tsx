"use client";

import { useMemo, useRef, useState } from "react";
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
  TWO_PATHS,
  bounce,
  makeDrifters,
  released,
  slowRatio,
  twoPathsLedger,
} from "@/lib/physics/thermodynamics/entropy-figures";
import { ROWS_HEIGHT, drawEntropyRows, joules, rowAt, signed } from "./entropy-kit";

const RATIO = { min: 1.25, max: 5 };
const PRESETS = [2, 2.5, 5];
/** Room for the largest volume, its piston and the arrow that shows it moving. */
const ROOM = 5.9;
const SCALE_MAX = 14;
/** Speed of the drawn molecules, in first volumes per second and unit of drift; the same in both vessels. */
const SPEED = 9;

/**
 * FIG.12a — the same gas between the same two states, once by free expansion
 * and once slowly on a bath. The gas gains the same entropy both times; the
 * surroundings pay for it only on the slow path.
 */
export function EntropyTwoPathsScene() {
  const t = useTranslations("scenes.entropyTwoPaths");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 390,
    minHeight: 310,
    fullView: "fill",
  });
  const [ratio, setRatio] = useState(2.5);
  const drifters = useMemo(() => makeDrifters(46, 7), []);
  const ledger = twoPathsLedger(ratio);

  // ---- Layout: two columns of vessels above, the account of entropy below ----
  const u = (n: number) => n * tokens.scale;
  const columns = [
    { left: u(8), right: width / 2 - u(8) },
    { left: width / 2 + u(8), right: width - u(8) },
  ];
  const rowsTop = height - u(ROWS_HEIGHT + 4);
  const vessel = { top: u(26), bottom: rowsTop - u(28) };
  const unit = (columns[0].right - columns[0].left) / ROOM;
  const rows = [
    { key: "gas", label: t("gas"), color: tokens.cyan },
    { key: "surroundings", label: t("surroundings"), color: tokens.blue },
    { key: "total", label: t("total"), color: tokens.amber },
  ];

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y > rowsTop) return rowAt(y, rowsTop, tokens.scale, rows);
    if (y > vessel.top && y < vessel.bottom) return x < width / 2 ? "gas" : "work";
    if (y >= vessel.bottom && x > width / 2) return "work";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const caption = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const wall = (x0: number, x1: number) => {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.strokeRect(x0, vessel.top, x1 - x0, vessel.bottom - vessel.top);
    };
    const grain = (x: number, y: number) => {
      ctx.beginPath();
      ctx.arc(x, y, u(2), 0, Math.PI * 2);
      ctx.fill();
    };
    const inner = u(4);
    const h = vessel.bottom - vessel.top - 2 * inner;
    const heightAt = (y: number, vy: number) => vessel.top + inner + bounce(y, vy * 2, time, 0, 1).x * h;
    const marks = [t("free"), t("slow")];
    columns.forEach((c, i) =>
      drawLabel(ctx, marks[i], (c.left + c.right) / 2, u(12), {
        bounds, font: tokens.fontLabel, color: tokens.textBright, align: "center", direction: "inherit",
      }),
    );

    // ---- Free expansion: a wall is taken away ----
    const a = columns[0];
    const end = a.left + unit * ratio;
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "gas" ? 0.16 : 0.07);
    ctx.fillRect(a.left, vessel.top, end - a.left, vessel.bottom - vessel.top);
    wall(a.left, end);
    ctx.strokeStyle = time < TWO_PATHS.open ? tokens.amber : hexToRgba(tokens.amber, 0.5);
    ctx.lineWidth = u(time < TWO_PATHS.open ? 3 : 1);
    ctx.setLineDash(time < TWO_PATHS.open ? [] : [u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(a.left + unit, vessel.top);
    ctx.lineTo(a.left + unit, vessel.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.cyan;
    const pad = Math.min(0.2, inner / unit);
    for (const p of drifters) {
      const lo = pad;
      const x = released(lo + p.x * (1 - 2 * pad), p.vx * SPEED, time, TWO_PATHS.open, lo, 1 - pad, lo, ratio - pad);
      grain(a.left + x * unit, heightAt(p.y, p.vy));
    }
    drawLabel(ctx, t("noHeat"), (a.left + a.right) / 2, vessel.bottom + u(13), { ...caption, align: "center" });

    // ---- The slow path: a piston, and a bath under the cylinder ----
    const b = columns[1];
    const now = slowRatio(ratio, time);
    const piston = b.left + unit * now;
    const moving = time > TWO_PATHS.open && time < TWO_PATHS.slow;
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "gas" ? 0.16 : 0.07);
    ctx.fillRect(b.left, vessel.top, piston - b.left, vessel.bottom - vessel.top);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(b.right, vessel.top);
    ctx.lineTo(b.left, vessel.top);
    ctx.lineTo(b.left, vessel.bottom);
    ctx.lineTo(b.right, vessel.bottom);
    ctx.stroke();
    ctx.fillStyle = tokens.cyan;
    for (const p of drifters) {
      const f = bounce(p.x, (p.vx * SPEED * 2) / (1 + ratio), time, 0, 1).x;
      grain(b.left + (pad + f * (now - 2 * pad)) * unit, heightAt(p.y, p.vy));
    }
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(piston, vessel.top + u(1), u(5), vessel.bottom - vessel.top - u(2));
    ctx.fillStyle = hexToRgba(tokens.blue, activeKey === "surroundings" || activeKey === "work" ? 0.4 : 0.22);
    ctx.fillRect(b.left, vessel.bottom + u(4), b.right - b.left, u(18));
    drawLabel(ctx, t("bath"), (b.left + b.right) / 2, vessel.bottom + u(13), {
      ...caption, color: tokens.textBright, align: "center",
    });
    if (moving || activeKey === "work") {
      const mid = (vessel.top + vessel.bottom) / 2;
      drawArrow(ctx, piston + u(4), mid, piston + u(16), mid, tokens.amber, u(2), u(6));
      drawArrow(ctx, b.left + unit * 0.5, vessel.bottom + u(6), b.left + unit * 0.5, vessel.bottom - u(16), tokens.red, u(2), u(6));
    }

    // ---- Entropy ----
    const slow = twoPathsLedger(now);
    const settled = time >= TWO_PATHS.settled;
    const free = time <= TWO_PATHS.open ? 0 : settled ? ledger.gas : null;
    drawEntropyRows(
      ctx,
      tokens,
      {
        top: rowsTop,
        title: t("title"),
        rows,
        max: SCALE_MAX,
        columns: [
          { ...columns[0], values: [free, 0, free] },
          { ...columns[1], values: [slow.gas, slow.surroundingsSlow, 0] },
        ],
      },
      activeKey,
      bounds,
    );
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: TWO_PATHS.duration });
  const { props: presetLink } = useFigureLinkTarget("ratio", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("gasEnd"), value: `${signed(ledger.gas)} J/K`, color: "var(--color-cyan)", guideKey: "gas" },
              {
                label: t("surroundingsEnd"),
                value: `${signed(ledger.surroundingsSlow)} J/K`,
                color: "var(--color-blue)",
                guideKey: "surroundings",
              },
              { label: t("totalEnd"), value: `${signed(ledger.totalFree)} J/K`, color: "var(--color-amber)", guideKey: "total" },
              { label: t("work"), value: joules(ledger.work), guideKey: "work" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={ratio}
            min={RATIO.min}
            max={RATIO.max}
            step={0.05}
            onChange={setRatio}
            display={`${ratio.toFixed(2)} (${(TWO_PATHS.V1 * ratio).toFixed(1)} L)`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...presetLink}>
            {PRESETS.map((r) => (
              <Button key={r} active={ratio === r} aria-pressed={ratio === r} onClick={() => setRatio(r)}>
                {`× ${r}`}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
