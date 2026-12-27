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
  growthExponent,
  homeShare,
  mixingCount,
  powerOfTen,
  startDiscs,
  stepDiscs,
} from "@/lib/physics/thermodynamics/boltzmann-figures";

type Wall = "start" | "open" | "back";

const MOLES = { min: 0.1, max: 2, step: 0.1 } as const;
const DS_MAX = mixingCount(MOLES.max, 0.5, 0.5, false).change;
/** Cells drawn in each half of the box, across and up. */
const CELLS = { across: 6, up: 5 } as const;
const ROW = 30;
const LEDGER = 20 + 3 * ROW;

const signed = (v: number) => (Math.abs(v) < 0.05 ? "0" : `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}`);

/**
 * FIG.14b — two gases and a wall, counted. Nothing has a value until the wall
 * goes. Then every molecule has more cells to be in, which raises the entropy;
 * for one gas on both sides, swaps that change nothing take the same amount
 * off again. Putting the wall back does not sort the gases.
 */
export function MultiplicityToEntropyScene() {
  const t = useTranslations("scenes.multiplicityToEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 340,
    fullView: "fill",
  });
  const [same, setSame] = useState(false);
  const [moles, setMoles] = useState(1);
  const [wall, setWall] = useState<Wall>("start");
  const wallRef = useRef<Wall>(wall);
  wallRef.current = wall;
  const discsRef = useRef(startDiscs());

  const count = () =>
    wallRef.current === "start" ? null : mixingCount(moles, homeShare(discsRef.current, "a"), homeShare(discsRef.current, "b"), same);

  // ---- Layout: the box above, the account of the entropy below ----
  const u = (n: number) => n * tokens.scale;
  const ledgerTop = height - u(LEDGER);
  const box = { left: u(8), right: width - u(8), top: u(24), bottom: ledgerTop - u(8) };
  const middle = (box.left + box.right) / 2;
  const rowTop = (i: number) => ledgerTop + u(20 + i * ROW);
  const rows = [
    { key: "room", color: tokens.amber },
    { key: "swaps", color: tokens.blue },
    { key: "change", color: tokens.mint },
  ] as const;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y > box.top && y < box.bottom) return Math.abs(x - middle) < u(10) ? "wall" : "gases";
    const i = Math.floor((y - rowTop(0)) / u(ROW));
    return rows[i]?.key ?? null;
  });

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, margin: 0 } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const open = wall === "open";

    // ---- Box, cells, wall and molecules ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i < 2 * CELLS.across; i++) {
      const x = box.left + (i / (2 * CELLS.across)) * (box.right - box.left);
      line(x, box.top, x, box.bottom);
    }
    for (let i = 1; i < CELLS.up; i++) {
      const y = box.top + (i / CELLS.up) * (box.bottom - box.top);
      line(box.left, y, box.right, y);
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
    ctx.strokeStyle = open ? hexToRgba(tokens.textLabel, 0.6) : tokens.textBright;
    ctx.lineWidth = u((open ? 1 : 3) + (activeKey === "wall" ? 1.5 : 0));
    ctx.setLineDash(open ? [u(4), u(4)] : []);
    line(middle, box.top, middle, box.bottom);
    ctx.setLineDash([]);
    const r = u(2.6);
    const inner = r + u(2);
    for (const d of discsRef.current) {
      const half = d.x < 0.5 ? 0 : 1;
      // Each half has its own margin, so that no disc is drawn across the wall.
      const lo = half === 0 ? box.left : middle;
      const x = lo + inner + (d.x - half / 2) * 2 * (middle - box.left - 2 * inner);
      const y = box.top + inner + d.y * (box.bottom - box.top - 2 * inner);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (d.gas === "a" || same) {
        ctx.fillStyle = tokens.red;
        ctx.fill();
      } else {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.4);
        ctx.stroke();
      }
    }
    const title = { bounds, font: tokens.fontLabel, direction: "inherit" } as const;
    if (wall === "start" || same) {
      drawLabel(ctx, `● ${t("gasA")}`, box.left, u(12), { ...title, color: tokens.red });
      drawLabel(ctx, same ? `● ${t("gasA")}` : `○ ${t("gasB")}`, box.right, u(12), {
        ...title, color: same ? tokens.red : tokens.cyan, align: "right",
      });
    } else {
      drawLabel(ctx, `● ${t("gasA")}  ○ ${t("gasB")}`, middle, u(12), { ...title, color: tokens.textDim, align: "center" });
    }

    // ---- The account ----
    const stage = wall === "start" ? "stageStart" : wall === "open" ? "stageOpen" : same ? "stageBackSame" : "stageBack";
    drawLabel(ctx, t(stage), middle, ledgerTop + u(8), {
      ...title, margin: 0, color: tokens.textBright, align: "center",
    });
    const now = count();
    const halfSpan = middle - box.left;
    rows.forEach((row, i) => {
      const y = rowTop(i);
      const on = activeKey === row.key;
      drawLabel(ctx, t(row.key), box.left, y + u(6), {
        ...small, color: on ? tokens.textBright : tokens.textLabel, direction: "inherit",
      });
      ctx.fillStyle = hexToRgba(tokens.textLabel, on ? 0.22 : 0.09);
      ctx.fillRect(box.left, y + u(14), 2 * halfSpan, u(9));
      if (now) {
        const value = now[row.key];
        const length = (value / DS_MAX) * halfSpan;
        ctx.fillStyle = row.color;
        ctx.fillRect(Math.min(middle, middle + length), y + u(14), Math.abs(length), u(9));
        drawLabel(ctx, `${signed(value)} J/K`, box.right, y + u(6), { ...small, color: tokens.textBright, align: "right" });
      }
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(middle - u(0.75), y + u(12), u(1.5), u(13));
    });
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        discsRef.current = stepDiscs(discsRef.current, dt, wallRef.current === "open");
      },
      reset: () => {
        discsRef.current = startDiscs();
        wallRef.current = "start";
        setWall("start");
      },
      isDone: () => false,
    },
  });
  const moveWall = () => {
    setWall(wall === "open" ? "back" : "open");
    if (playback.status !== "playing") playback.play();
  };

  const now = count();
  const none = "–";
  const jk = (v: number | undefined) => (v === undefined ? none : `${signed(v)} J/K`);
  const growth = !now ? none : now.change < 0.05 ? "1" : `10^(${powerOfTen(growthExponent(now.change))})`;
  const even = same ? 0 : mixingCount(moles, 0.5, 0.5, false).change;
  const { props: gasLink } = useFigureLinkTarget("gases", "scene");
  const { props: wallLink } = useFigureLinkTarget("wall", "scene");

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("room"), value: jk(now?.room), color: "var(--color-amber)", guideKey: "room" },
              { label: t("swaps"), value: jk(now?.swaps), color: "var(--color-blue)", guideKey: "swaps" },
              { label: t("change"), value: jk(now?.change), color: "var(--color-mint)", guideKey: "change" },
              { label: t("growth"), value: growth, guideKey: "growth" },
              { label: t("even"), value: now ? jk(even) : none, guideKey: "even" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...wallLink}>
            <Button onClick={moveWall}>{wall === "open" ? t("putBack") : t("takeAway")}</Button>
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            <Button active={!same} aria-pressed={!same} onClick={() => setSame(false)}>
              {t("different")}
            </Button>
            <Button active={same} aria-pressed={same} onClick={() => setSame(true)}>
              {t("same")}
            </Button>
          </div>
          <SceneSlider
            label={t("amount")}
            guideKey="amount"
            value={moles}
            min={MOLES.min}
            max={MOLES.max}
            step={MOLES.step}
            onChange={setMoles}
            display={`${moles.toFixed(1)} mol`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
