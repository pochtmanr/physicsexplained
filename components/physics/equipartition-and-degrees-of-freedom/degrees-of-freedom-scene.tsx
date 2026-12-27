"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { cvMolar, gamma } from "@/lib/physics/thermodynamics/equipartition";
import { DOF_CASES, activeTerms, bounce, type DofCaseId } from "@/lib/physics/thermodynamics/equipartition-figures";

const DURATION = 12;
const MAX_INLINE = 400;
type GroupKey = "translation" | "rotation" | "vibration";
interface Group {
  key: GroupKey;
  symbols: readonly string[];
  asleep: boolean;
}

/** The squares in the energy of each case, one tile each. */
const GROUPS: Record<DofCaseId, readonly Group[]> = {
  helium: [{ key: "translation", symbols: ["vx²", "vy²", "vz²"], asleep: false }],
  nitrogen: [
    { key: "translation", symbols: ["vx²", "vy²", "vz²"], asleep: false },
    { key: "rotation", symbols: ["ω₁²", "ω₂²"], asleep: false },
    { key: "vibration", symbols: ["u²", "s²"], asleep: true },
  ],
  hotNitrogen: [
    { key: "translation", symbols: ["vx²", "vy²", "vz²"], asleep: false },
    { key: "rotation", symbols: ["ω₁²", "ω₂²"], asleep: false },
    { key: "vibration", symbols: ["u²", "s²"], asleep: false },
  ],
  crystal: [
    { key: "translation", symbols: ["vx²", "vy²", "vz²"], asleep: false },
    { key: "vibration", symbols: ["x²", "y²", "z²"], asleep: false },
  ],
};

/** Two directions that span the tilted plane in which the pair turns, as drawn; `depth` is towards the viewer. */
const TURN_A = { x: 0.94, y: -0.26 };
const TURN_B = { x: 0.3, y: 0.72 };
/** The third direction of space, drawn obliquely. */
const Z_DIR = { x: -0.62, y: 0.5 };

/**
 * FIG.19a: the ways one molecule holds energy, drawn as motions and counted as
 * tiles. The motions are schematic; the count f and the heat capacity (f/2)R
 * are exact in classical physics.
 */
export function DegreesOfFreedomScene() {
  const t = useTranslations("scenes.degreesOfFreedom");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: MAX_INLINE, minHeight: 300, fullView: "fill" });
  const [caseId, setCaseId] = useState<DofCaseId>("nitrogen");
  const current = DOF_CASES.find((c) => c.id === caseId)!;
  const f = activeTerms(current);
  const crystal = caseId === "crystal";

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / MAX_INLINE));
  const groups = GROUPS[caseId];
  const count = groups.reduce((n, g) => n + g.symbols.length, 0);
  const gap = u(4);
  const groupGap = u(12);
  const tileW = Math.min(u(64), (width - u(16) - gap * (count - groups.length) - groupGap * (groups.length - 1)) / count);
  const tileH = u(38);
  const tileTop = height - u(8) - tileH;
  const labelY = tileTop - u(11);
  const rowW = tileW * count + gap * (count - groups.length) + groupGap * (groups.length - 1);
  let cursor = (width - rowW) / 2;
  const placed = groups.map((g) => {
    const x = cursor;
    const w = g.symbols.length * tileW + (g.symbols.length - 1) * gap;
    cursor += w + groupGap;
    return { ...g, x, w };
  });
  const area = { left: u(8), right: width - u(8), top: u(8), bottom: labelY - u(14) };
  const mid = { x: (area.left + area.right) / 2, y: (area.top + area.bottom) / 2 };
  const half = { x: (area.right - area.left) / 2, y: (area.bottom - area.top) / 2 };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < labelY - u(8)) return null;
    return placed.find((g) => x >= g.x && x <= g.x + g.w)?.key ?? null;
  });

  const color: Record<GroupKey, string> = { translation: tokens.cyan, rotation: tokens.amber, vibration: tokens.magenta };
  const focus = activeKey === "translation" || activeKey === "rotation" || activeKey === "vibration" ? activeKey : null;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const tint = (key: GroupKey) => (focus && focus !== key ? hexToRgba(color[key], 0.3) : color[key]);
    const wide = (key: GroupKey) => (focus === key ? o(3) : o(2));
    const arrow = (x: number, y: number, dx: number, dy: number, key: GroupKey) =>
      drawArrow(ctx, x, y, x + dx, y + dy, tint(key), wide(key), o(7));
    const atom = (x: number, y: number, r: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = o(1.5);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };
    /** Three arrows for the three directions of space, from the edge of an atom outwards. */
    const flight = (x: number, y: number, start: number, length: number) => {
      for (const [dx, dy] of [[1, 0], [0, -1], [Z_DIR.x * 0.9, Z_DIR.y * 0.9]])
        arrow(x + dx * start, y + dy * start, dx * length, dy * length, "translation");
    };

    // ---- The space the molecule moves in ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.strokeRect(area.left, area.top, area.right - area.left, area.bottom - area.top);

    if (crystal) {
      const cell = Math.max(o(30), Math.min(o(92), half.x - o(16), half.y - o(14)));
      const swing = cell * 0.13;
      const d = [Math.sin(time * 7.1), Math.sin(time * 6.3 + 1), Math.sin(time * 5.6 + 2)].map((s) => s * swing);
      const x = mid.x + d[0] + d[2] * Z_DIR.x;
      const y = mid.y + d[1] + d[2] * Z_DIR.y;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [Z_DIR.x, Z_DIR.y], [-Z_DIR.x, -Z_DIR.y]];
      ctx.strokeStyle = tint("vibration");
      ctx.lineWidth = focus === "vibration" ? o(2.4) : o(1.5);
      for (const [dx, dy] of dirs) {
        const ax = mid.x + dx * cell;
        const ay = mid.y + dy * cell;
        const len = Math.hypot(x - ax, y - ay);
        const ux = (x - ax) / len;
        const uy = (y - ay) / len;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        for (let i = 1; i < 10; i++) {
          const side = o(4) * (i % 2 === 0 ? 1 : -1);
          ctx.lineTo(ax + (ux * len * i) / 10 - uy * side, ay + (uy * len * i) / 10 + ux * side);
        }
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      for (const [dx, dy] of dirs) atom(mid.x + dx * cell, mid.y + dy * cell, o(8), tokens.textDim);
      atom(x, y, o(14), tokens.cyan);
      flight(x, y, o(14), o(20));
    } else {
      const reach = caseId === "helium" ? o(50) : o(56);
      const x = mid.x + bounce(time / 7) * Math.max(0, half.x - reach);
      const y = mid.y + bounce(time / 4.7 + 0.1) * Math.max(0, half.y - reach);
      if (caseId === "helium") {
        atom(x, y, o(14), tokens.cyan);
        flight(x, y, o(14), o(26));
      } else {
        const angle = time * 2.1;
        const bond = o(23) * (caseId === "hotNitrogen" ? 1 + 0.2 * Math.sin(time * 15) : 1);
        const at = (a: number, r: number) => ({
          x: x + r * (Math.cos(a) * TURN_A.x + Math.sin(a) * TURN_B.x),
          y: y + r * (Math.cos(a) * TURN_A.y + Math.sin(a) * TURN_B.y),
          depth: Math.sin(a),
        });
        const pair = [at(angle, bond), at(angle + Math.PI, bond)].sort((p, q) => p.depth - q.depth);
        // Which way it turns
        for (const start of [angle + 0.75, angle + Math.PI + 0.75]) {
          ctx.strokeStyle = tint("rotation");
          ctx.lineWidth = wide("rotation");
          ctx.beginPath();
          for (let i = 0; i <= 14; i++) {
            const p = at(start + i * 0.09, o(41));
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
          const p = at(start + 14 * 0.09, o(41));
          const q = at(start + 14 * 0.09 + 0.16, o(41));
          drawArrow(ctx, p.x, p.y, q.x, q.y, tint("rotation"), wide("rotation"), o(7));
        }
        ctx.strokeStyle = caseId === "hotNitrogen" ? tint("vibration") : tokens.textDim;
        ctx.lineWidth = focus === "vibration" ? o(6) : o(4);
        strokeLine(ctx, pair[0].x, pair[0].y, pair[1].x, pair[1].y);
        for (const p of pair) atom(p.x, p.y, o(11) * (1 + 0.14 * p.depth), tokens.cyan);
        flight(x, y, o(3), o(26));
      }
    }

    // ---- One tile for each square ----
    const base = { bounds: { width, height }, align: "center", font: tokens.fontHudSmall, scale: tokens.scale, margin: 2 } as const;
    for (const g of placed) {
      const lit = focus === g.key || activeKey === "count" || activeKey === "heat";
      drawLabel(ctx, t(crystal ? `crystalGroups.${g.key}` : `groups.${g.key}`), g.x + g.w / 2, labelY, {
        ...base,
        color: g.asleep ? tokens.textLabel : color[g.key],
        direction: "inherit",
      });
      g.symbols.forEach((symbol, i) => {
        const x = g.x + i * (tileW + gap);
        ctx.fillStyle = hexToRgba(color[g.key], g.asleep ? 0 : lit ? 0.32 : 0.14);
        ctx.fillRect(x, tileTop, tileW, tileH);
        ctx.strokeStyle = g.asleep ? tokens.textDim : color[g.key];
        ctx.lineWidth = lit && !g.asleep ? u(2) : 1;
        ctx.setLineDash(g.asleep ? [u(3), u(3)] : []);
        ctx.strokeRect(x, tileTop, tileW, tileH);
        ctx.setLineDash([]);
        const cx = x + tileW / 2;
        drawLabel(ctx, symbol, cx, tileTop + u(11), { ...base, color: g.asleep ? tokens.textLabel : tokens.textBright });
        drawLabel(ctx, g.asleep ? "≈ 0" : "½kT", cx, tileTop + u(27), { ...base, color: g.asleep ? tokens.textLabel : color[g.key] });
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const share = (n: number) => (n === 0 ? "0" : `${n} × ½kT`);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t(`aria.${caseId}`)} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("schematic")} noteKey="schematic" />
          <SceneReadout
            items={[
              { label: "f", value: String(f), guideKey: "count" },
              { label: "C_V", value: `${(f / 2).toFixed(1)} R = ${cvMolar(f).toFixed(1)} J/(mol·K)`, guideKey: "heat" },
              { label: "γ", value: current.gas ? gamma(f).toFixed(3) : "—", guideKey: "gamma" },
              {
                label: t(crystal ? "crystalGroups.translation" : "groups.translation"),
                value: share(current.translation),
                color: "var(--color-cyan)",
                guideKey: "translation",
              },
              { label: t("groups.rotation"), value: share(current.rotation), color: "var(--color-amber)", guideKey: "rotation" },
              {
                label: t(crystal ? "crystalGroups.vibration" : "groups.vibration"),
                value: share(current.vibration),
                color: "var(--color-magenta)",
                guideKey: "vibration",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="case"
            label={t("case")}
            value={caseId}
            onChange={setCaseId}
            options={DOF_CASES.map((c) => ({ key: c.id, label: t(`cases.${c.id}`) }))}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
