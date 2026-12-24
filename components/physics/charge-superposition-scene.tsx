"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawArrow,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { coulombForce, superpose, type Charge } from "@/lib/physics/coulomb";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the view grows past it in full view. */
const MAX_HEIGHT = 420;
/** Metres the view always shows across and up, around the test charge. */
const VIEW_W = 3.2;
const VIEW_H = 2.08;
/** Test charge, C, and each source, µC. */
const TEST_Q = 1e-9;
const SOURCE_UC = 1;
/** Sources may not be dropped closer than this to the test charge, m. */
const KEEP_OUT = 0.08;

interface Source {
  id: number;
  /** Metres from the test charge, y up. */
  x: number;
  y: number;
  /** µC */
  q: number;
}

let nextId = 1;
const START: Source[] = [
  { id: nextId++, x: -0.6, y: 0.3, q: SOURCE_UC },
  { id: nextId++, x: 0.5, y: -0.3, q: -SOURCE_UC },
];

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.01c — superposition. A 1 nC test charge sits in the middle; each
 * source pushes or pulls it with its own Coulomb force (thin arrows), and the
 * force it feels is their vector sum (amber). All arrows share one linear
 * scale, set so the longest fits, so the sum can be read off as a sum.
 *
 * Tap empty space to add a source of the chosen sign, drag a source to move
 * it, tap a source without dragging to remove it.
 */
export function ChargeSuperpositionScene() {
  const t = useTranslations("scenes.chargeSuperposition");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.65,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [sources, setSources] = useState<Source[]>(START);
  const [nextSign, setNextSign] = useState<1 | -1>(1);
  const drag = useRef<{ id: number; moved: boolean; startX: number; startY: number } | null>(null);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const objectScale = Math.min(2, Math.max(scale, pxPerM / 200));
  const o = (n: number) => n * objectScale;
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (s: { x: number; y: number }) => ({ x: cx + s.x * pxPerM, y: cy - s.y * pxPerM });
  const toM = (px: number, py: number) => ({ x: (px - cx) / pxPerM, y: (cy - py) / pxPerM });
  const sourceR = o(12);

  const physical: Charge[] = sources.map((s) => ({ q: s.q * 1e-6, x: s.x, y: s.y }));
  const test: Charge = { q: TEST_Q, x: 0, y: 0 };
  const parts = physical.map((s) => coulombForce(s, test));
  const total = superpose(physical, test);
  const totalMag = Math.hypot(total.x, total.y);
  // One linear scale for every arrow: the longest reaches `maxLen`.
  const longest = Math.max(totalMag, ...parts.map((f) => Math.hypot(f.x, f.y)), 1e-30);
  const maxLen = Math.min(width, height) * 0.36;
  const pxPerN = maxLen / longest;
  const tip = (f: { x: number; y: number }) => ({ x: cx + f.x * pxPerN, y: cy - f.y * pxPerN });

  const sourceAt = (px: number, py: number, reach: number) =>
    sources.find((s) => {
      const p = toPx(s);
      return Math.hypot(p.x - px, p.y - py) <= sourceR + reach;
    });

  /** Distance from (px, py) to the segment from the test charge to `end`. */
  const nearSegment = (px: number, py: number, end: { x: number; y: number }) => {
    const dx = end.x - cx;
    const dy = end.y - cy;
    const len2 = dx * dx + dy * dy;
    if (len2 < 1) return Infinity;
    const k = Math.max(0, Math.min(1, ((px - cx) * dx + (py - cy) * dy) / len2));
    return Math.hypot(px - (cx + k * dx), py - (cy + k * dy));
  };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (Math.hypot(px - cx, py - cy) <= u(9) + reach) return "test";
    if (sourceAt(px, py, reach)) return "sources";
    if (totalMag > 0 && nearSegment(px, py, tip(total)) <= reach) return "resultant";
    if (parts.some((f) => nearSegment(px, py, tip(f)) <= reach)) return "parts";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;

    // Metre grid, faint
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let m = Math.ceil(-width / 2 / pxPerM / 0.5) * 0.5; m * pxPerM <= width / 2; m += 0.5) {
      ctx.moveTo(cx + m * pxPerM, 0);
      ctx.lineTo(cx + m * pxPerM, height);
    }
    for (let m = Math.ceil(-height / 2 / pxPerM / 0.5) * 0.5; m * pxPerM <= height / 2; m += 0.5) {
      ctx.moveTo(0, cy + m * pxPerM);
      ctx.lineTo(width, cy + m * pxPerM);
    }
    ctx.stroke();

    // Each source's own force on the test charge
    const partsAlpha = on("parts") ? 0.95 : on("resultant") ? 0.3 : 0.6;
    sources.forEach((s, i) => {
      const end = tip(parts[i]);
      const color = s.q > 0 ? tokens.red : tokens.blue;
      drawArrow(ctx, cx, cy, end.x, end.y, hexToRgba(color, partsAlpha), on("parts") ? u(2.5) : u(1.5), u(7));
    });

    // Sources
    for (const s of sources) {
      const p = toPx(s);
      const color = s.q > 0 ? tokens.red : tokens.blue;
      ctx.fillStyle = hexToRgba(color, 0.22);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(p.x, p.y, sourceR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const arm = sourceR * 0.45;
      ctx.beginPath();
      ctx.moveTo(p.x - arm, p.y);
      ctx.lineTo(p.x + arm, p.y);
      if (s.q > 0) {
        ctx.moveTo(p.x, p.y - arm);
        ctx.lineTo(p.x, p.y + arm);
      }
      ctx.stroke();
      if (on("sources")) drawFocusRing(ctx, p.x, p.y, sourceR + u(5), tokens.cyan, scale);
    }

    // The resultant
    if (totalMag > 0) {
      const end = tip(total);
      const faded = on("parts");
      drawArrow(
        ctx, cx, cy, end.x, end.y,
        faded ? hexToRgba(tokens.amber, 0.4) : tokens.amber,
        on("resultant") ? u(3.5) : u(2.5),
        u(10),
      );
    }

    // Test charge
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(cx, cy, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, u(8), 0, Math.PI * 2);
    ctx.stroke();
    if (on("test")) drawFocusRing(ctx, cx, cy, u(13), tokens.cyan, scale);
  });

  // ---- Pointer: tap to add, drag to move, tap a source to remove ----
  const local = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { px: e.clientX - rect.left, py: e.clientY - rect.top };
  };
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { px, py } = local(e);
    const hit = sourceAt(px, py, u(6));
    if (hit) {
      drag.current = { id: hit.id, moved: false, startX: px, startY: py };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else {
      drag.current = null;
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    if (!d) return;
    const { px, py } = local(e);
    if (!d.moved && Math.hypot(px - d.startX, py - d.startY) < u(4)) return;
    d.moved = true;
    const m = toM(
      Math.min(Math.max(px, sourceR), width - sourceR),
      Math.min(Math.max(py, sourceR), height - sourceR),
    );
    if (Math.hypot(m.x, m.y) < KEEP_OUT) return;
    setSources((prev) => prev.map((s) => (s.id === d.id ? { ...s, x: m.x, y: m.y } : s)));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    drag.current = null;
    const { px, py } = local(e);
    if (d) {
      if (!d.moved) setSources((prev) => prev.filter((s) => s.id !== d.id));
      return;
    }
    const m = toM(px, py);
    if (Math.hypot(m.x, m.y) < KEEP_OUT) return;
    setSources((prev) => [...prev, { id: nextId++, x: m.x, y: m.y, q: nextSign * SOURCE_UC }]);
  };

  // Direction measured from the +x axis, counter-clockwise, as in a maths diagram.
  const angle = (Math.atan2(total.y, total.x) * 180) / Math.PI;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-crosshair`}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (drag.current = null)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("sourceCount"), value: String(sources.length), guideKey: "sources" },
              {
                label: t("total"),
                value: formatSi(totalMag, "N"),
                color: "var(--color-amber)",
                guideKey: "resultant",
              },
              {
                label: t("direction"),
                value: totalMag > 0 ? `${Math.round(angle).toString().replace("-", "−")}°` : "—",
                guideKey: "direction",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="sign">
            <span className="text-sm text-[var(--color-fg-2)]">{t("next")}</span>
            <Button active={nextSign === 1} aria-pressed={nextSign === 1} onClick={() => setNextSign(1)}>
              +1 µC
            </Button>
            <Button active={nextSign === -1} aria-pressed={nextSign === -1} onClick={() => setNextSign(-1)}>
              −1 µC
            </Button>
            <Button variant="ghost" onClick={() => setSources([])}>
              {t("clear")}
            </Button>
          </LinkedRow>
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
