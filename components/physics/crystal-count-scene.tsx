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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CRYSTALS,
  SITE_SHARE,
  atomMass,
  atomsPerCell,
  avogadroFromCrystal,
  type AtomSite,
  type CrystalId,
} from "@/lib/physics/thermodynamics/avogadro";

const IDS = Object.keys(CRYSTALS) as CrystalId[];
/** Digits the measured values support. */
const DIGITS: Record<CrystalId, number> = { silicon: 3, copper: 3, iron: 3, silicon28: 6 };
/** Bond length in cell edges, for the crystal whose bonds help the eye. */
const DIAMOND_BOND = Math.sqrt(3) / 4;
const TILT = (20 * Math.PI) / 180;
const SITES: AtomSite[] = ["corner", "face", "inside"];
const SHARE_TEXT: Record<AtomSite, string> = { corner: "⅛", face: "½", inside: "1" };
const LEVELS = [0, 1] as const;
/** The twelve edges of the unit cube, as pairs of corners. */
const EDGES = LEVELS.flatMap((a) =>
  LEVELS.flatMap((b): [Vec, Vec][] => [
    [[0, a, b], [1, a, b]],
    [[a, 0, b], [a, 1, b]],
    [[a, b, 0], [a, b, 1]],
  ]),
);

type Vec = readonly [number, number, number];

/** Turns the cube about its upright axis, tilts it towards the viewer, and drops the depth. */
function project([x, y, z]: Vec, turn: number) {
  const px = x - 0.5;
  const py = y - 0.5;
  const pz = z - 0.5;
  const across = px * Math.cos(turn) - py * Math.sin(turn);
  const away = px * Math.sin(turn) + py * Math.cos(turn);
  return {
    x: across,
    y: -(pz * Math.cos(TILT) + away * Math.sin(TILT)),
    /** Larger is nearer. */
    near: -(away * Math.cos(TILT)) + pz * Math.sin(TILT),
  };
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * The repeating cell of a crystal and the sum that gives Avogadro's number:
 * atoms per cell, the size of the cell from X-rays, the density from a balance.
 */
export function CrystalCountScene() {
  const t = useTranslations("scenes.crystalCount");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 350,
    initialWidth: 640,
    fullView: "fill",
  });
  const [id, setId] = useState<CrystalId>("silicon");
  const [turn, setTurn] = useState(24);

  const crystal = CRYSTALS[id];
  const mass = atomMass(crystal);

  // ---- Layout: the cube, with the count beside it or, on a phone, below ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(520);
  const rows = SITES.filter((site) => crystal.atoms.some((a) => a.site === site));
  const ledgerW = u(200);
  const rowH = u(20);
  const ledgerH = rowH * 4 + u(8);
  const area = beside
    ? { x: 0, y: 0, w: width - ledgerW - u(24), h: height }
    : { x: 0, y: 0, w: width, h: height - ledgerH - u(12) };
  // Turned 45° the cube is √2 wide; tilted, it is cos 20° + √2·sin 20° = 1.42 tall; the rest is
  // room for the atoms at its corners.
  const side = (Math.min(area.w, area.h) - u(16)) / 1.6;
  const centre = { x: area.x + area.w / 2, y: area.y + area.h / 2 };
  const ledger = beside
    ? { x: width - ledgerW - u(12), y: height / 2 - ledgerH / 2 }
    : { x: Math.max(u(12), (width - ledgerW) / 2), y: height - ledgerH - u(4) };
  const place = (p: Vec) => {
    const q = project(p, (turn * Math.PI) / 180);
    return { x: centre.x + q.x * side, y: centre.y + q.y * side, near: q.near };
  };
  const radius = (near: number) => side * 0.062 * (1 + 0.25 * near);
  const atoms = crystal.atoms
    .map((a) => ({ ...a, ...place(a.position) }))
    .sort((a, b) => a.near - b.near);

  const siteAt = (x: number, y: number): AtomSite | null =>
    [...atoms].reverse().find((a) => Math.hypot(x - a.x, y - a.y) < radius(a.near) + u(4))?.site ?? null;
  const rowAt = (x: number, y: number): AtomSite | null =>
    x >= ledger.x && x <= ledger.x + ledgerW ? (rows[Math.floor((y - ledger.y) / rowH)] ?? null) : null;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => (siteAt(x, y) || rowAt(x, y) ? "count" : null));
  const pointed = pointer ? (siteAt(pointer.x, pointer.y) ?? rowAt(pointer.x, pointer.y)) : null;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<AtomSite, string> = { corner: tokens.cyan, face: tokens.mint, inside: tokens.amber };

    // ---- The cell ----
    const nearest = Math.max(...LEVELS.flatMap((x) => LEVELS.map((y) => place([x, y, 0]).near)));
    for (const [a, b] of EDGES) {
      const p = place(a);
      const q = place(b);
      // The upright edge closest to the reader carries the length of the cell.
      const upright = a[0] === b[0] && a[1] === b[1];
      const ruler = upright && Math.abs(p.near - nearest) < 1e-9;
      const lit = ruler && activeKey === "edge";
      ctx.strokeStyle = lit ? tokens.magenta : hexToRgba(tokens.axes, 0.6 + 0.28 * (p.near + q.near));
      ctx.lineWidth = u(lit ? 3 : 1.25);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }
    if (crystal.atoms.some((a) => a.site === "face") && crystal.atoms.some((a) => a.site === "inside")) {
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.55);
      ctx.lineWidth = u(2);
      for (const a of atoms.filter((atom) => atom.site === "inside")) {
        for (const b of atoms) {
          const d = Math.hypot(...a.position.map((v, i) => v - b.position[i]));
          if (Math.abs(d - DIAMOND_BOND) > 1e-6) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for (const a of atoms) {
      ctx.globalAlpha = pointed && pointed !== a.site ? 0.3 : 1;
      ctx.beginPath();
      ctx.arc(a.x, a.y, radius(a.near), 0, Math.PI * 2);
      ctx.fillStyle = colors[a.site];
      ctx.fill();
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(1.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // ---- The count ----
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const value = { bounds, color: tokens.textBright, font: tokens.fontLabel, align: "right" } as const;
    rows.forEach((site, i) => {
      const y = ledger.y + rowH * (i + 0.5);
      const n = crystal.atoms.filter((a) => a.site === site).length;
      const lit = pointed === site || activeKey === "count";
      ctx.fillStyle = colors[site];
      ctx.beginPath();
      ctx.arc(ledger.x + u(6), y, u(lit ? 6 : 4.5), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, t(`sites.${site}`), ledger.x + u(18), y, prose);
      drawLabel(ctx, `${n} × ${SHARE_TEXT[site]} = ${n * SITE_SHARE[site]}`, ledger.x + ledgerW, y, value);
    });
    const lineY = ledger.y + rowH * rows.length + u(3);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ledger.x, lineY);
    ctx.lineTo(ledger.x + ledgerW, lineY);
    ctx.stroke();
    drawLabel(ctx, t("perCell"), ledger.x + u(18), lineY + rowH / 2 + u(2), prose);
    drawLabel(ctx, String(atomsPerCell(crystal.atoms)), ledger.x + ledgerW, lineY + rowH / 2 + u(2), value);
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
              { label: t("count"), value: String(atomsPerCell(crystal.atoms)), guideKey: "count" },
              {
                label: t("edge"),
                value: `${(crystal.edge * 1e12).toFixed(id === "silicon28" ? 4 : 2)} pm`,
                color: "var(--color-magenta)",
                guideKey: "edge",
              },
              {
                label: t("density"),
                value: `${(crystal.density / 1000).toFixed(id === "silicon28" ? 6 : 3)} g/cm³`,
                guideKey: "density",
              },
              { label: t("atom"), value: `${(mass * 1e26).toFixed(3)} × 10⁻²³ g`, guideKey: "atom" },
              { label: t("mole"), value: `${(crystal.molarMass * 1000).toFixed(3)} g`, guideKey: "mole" },
              {
                label: t("result"),
                value: `${(avogadroFromCrystal(crystal) / 1e23).toFixed(DIGITS[id])} × 10²³`,
                color: "var(--color-cyan)",
                guideKey: "result",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("turn")}
            guideKey="turn"
            value={turn}
            min={0}
            max={90}
            step={1}
            onChange={setTurn}
            display={`${turn}°`}
          />
          <LinkedRow guideKey="crystal">
            {IDS.map((key) => (
              <Button key={key} active={id === key} aria-pressed={id === key} onClick={() => setId(key)}>
                {t(`crystals.${key}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
