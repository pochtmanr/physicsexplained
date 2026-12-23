"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { FCC_REFLECTIONS } from "@/lib/physics/quantum/electron-diffraction";
import { goldRings, magnetShift, ringSpots, thomsonProduct } from "@/lib/physics/quantum/crystal-figures";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";

/** Half the side of the plate, metres: holds the fifth ring at 10 kV. */
const PLATE_HALF = 0.037;
/** Finite width of the beam on the plate, metres. */
const BLUR = 0.35e-3;
/** Reflecting crystals at each step of the slider. */
const CRYSTALS = [5, 15, 50, 150, 500, 1500, 5000];
/** Directions of the ring labels, degrees, so that no two are neighbours. */
const LABEL_DEG = [-90, -18, 54, 126, 198];

/** The magnet button, wired to its guide entry like a slider. */
function MagnetToggle({ on, onChange, label }: { on: boolean; onChange: (on: boolean) => void; label: string }) {
  const { props } = useFigureLinkTarget("magnet", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      <Button active={on} aria-pressed={on} onClick={() => onChange(!on)}>
        {label}
      </Button>
    </div>
  );
}

/**
 * FIG.07c — G. P. Thomson's rings. A beam of fast electrons crosses a gold
 * foil made of many small crystals; each crystal that happens to sit at a
 * Bragg angle sends one spot to the plate, and all of them together draw
 * rings. Side view and plate share one vertical scale in millimetres, so each
 * cone meets the plate at its ring.
 *
 * Radii are computed (relativistic h/p, gold cell, 32.5 cm to the plate). How
 * the spots are shared between the rings, and the size of the magnet's push,
 * are schematic.
 */
export function ThomsonRingsScene() {
  const t = useTranslations("scenes.thomsonRings");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [kv, setKv] = useState(30);
  const [step, setStep] = useState(5);
  const [magnet, setMagnet] = useState(false);

  const volts = kv * 1000;
  const lambda = electronWavelength(volts);
  const rings = goldRings(volts);
  const shift = magnet ? magnetShift(volts) : 0;
  const spots = useMemo(() => ringSpots(CRYSTALS[step]!), [step]);

  const u = (n: number) => n * tokens.scale;
  const pad = u(8);
  // ── Layout: the plate, seen face on, is a square at the end of the canvas;
  // the side view takes the rest, on the same vertical scale.
  const side = Math.min(height - pad * 2 - u(20), width * 0.64 - pad);
  const plate = { x: width - pad - side, y: pad + u(20) + (height - pad * 2 - u(20) - side) / 2, s: side };
  const cx = plate.x + side / 2;
  const cy = plate.y + side / 2;
  const px = side / 2 / PLATE_HALF; // pixels per metre
  const midY = cy - shift * px; // where the undeflected spot lands
  const edgeX = plate.x - u(16); // the plate seen edge-on
  const foilX = pad + (edgeX - pad) * 0.34;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (x >= plate.x && x <= plate.x + side && y >= plate.y && y <= plate.y + side) {
      const r = Math.hypot(x - cx, y - midY);
      if (r < u(9)) return "wavelength";
      if (Math.abs(r - rings[0]! * px) < u(6)) return "ring111";
      if (Math.abs(r - rings[2]! * px) < u(6)) return "ring220";
      return "crystals";
    }
    if (Math.abs(x - foilX) < u(10)) return "crystals";
    if (x < foilX && Math.abs(y - cy) < u(10)) return "voltage";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const focusRing = key === "ring111" ? 0 : key === "ring220" ? 2 : -1;

    // ── Side view: beam, foil, cones to the plate's edge
    ctx.strokeStyle = key === "voltage" ? tokens.textBright : tokens.amber;
    ctx.lineWidth = u(key === "voltage" ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(pad, cy);
    ctx.lineTo(foilX, cy);
    ctx.lineTo(edgeX, midY);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, plate.y, edgeX, side);
    ctx.clip();
    rings.forEach((r, i) => {
      const focus = i === focusRing;
      ctx.strokeStyle = focus ? tokens.magenta : hexToRgba(tokens.cyan, 0.45);
      ctx.lineWidth = u(focus ? 2 : 1);
      ctx.beginPath();
      for (const sign of [-1, 1]) {
        ctx.moveTo(foilX, cy);
        ctx.lineTo(edgeX, midY + sign * r * px);
      }
      ctx.stroke();
    });
    ctx.restore();
    // Foil, drawn as a dashed line of small crystals
    ctx.strokeStyle = key === "crystals" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(4);
    ctx.setLineDash([u(3), u(1.5)]);
    ctx.beginPath();
    ctx.moveTo(foilX, cy - u(22));
    ctx.lineTo(foilX, cy + u(22));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    ctx.beginPath();
    ctx.moveTo(edgeX, plate.y);
    ctx.lineTo(edgeX, plate.y + side);
    ctx.stroke();

    // ── Plate, face on
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(plate.x, plate.y, side, side);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.clip();
    if (focusRing >= 0) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(cx, midY, rings[focusRing]! * px, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Few spots are drawn large, many small, so both ends stay readable.
    const dot = u(spots.length <= 50 ? 2.2 : spots.length <= 500 ? 1.5 : 1);
    ctx.fillStyle = hexToRgba(tokens.cyan, spots.length > 1500 ? 0.55 : 0.85);
    for (const s of spots) {
      const r = (rings[s.ring]! + s.jitter * BLUR) * px;
      ctx.fillRect(cx + r * Math.cos(s.azimuth) - dot / 2, midY + r * Math.sin(s.azimuth) - dot / 2, dot, dot);
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(cx, midY, u(4), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Where the undeflected beam would land without the magnet
    if (magnet) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(cx - u(5), cy);
      ctx.lineTo(cx + u(5), cy);
      ctx.moveTo(cx, cy - u(5));
      ctx.lineTo(cx, cy + u(5));
      ctx.stroke();
    }

    // Scale bar and names of the rings
    const bar = 0.01 * px;
    const bx = plate.x + u(8);
    const by = plate.y + side - u(8);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bar, by);
    ctx.stroke();
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale };
    drawLabel(ctx, "10 mm", bx, by - u(11), { ...small, color: tokens.textLabel });
    if (rings[0]! * px > u(26)) {
      FCC_REFLECTIONS.forEach((hkl, i) => {
        const a = (LABEL_DEG[i]! * Math.PI) / 180;
        const r = rings[i]! * px + u(i === 0 || i === 2 ? -11 : 11);
        const x = cx + r * Math.cos(a);
        const y = midY + r * Math.sin(a);
        if (x < plate.x + u(16) || x > plate.x + side - u(16) || y < plate.y + u(10) || y > plate.y + side - u(26)) return;
        drawLabel(ctx, hkl.join(""), x, y, {
          ...small, color: i === focusRing ? tokens.magenta : tokens.textDim, align: "center",
        });
      });
    }

    // Names of the parts
    const name = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" as const };
    drawLabel(ctx, t("foil"), foilX, cy + u(34), { ...name, align: "center", plate: tokens.bg1, scale: tokens.scale });
    drawLabel(ctx, t("beam"), pad, cy - u(33), { ...name, color: key === "voltage" ? tokens.textBright : tokens.textDim });
    drawLabel(ctx, t("plate"), cx, plate.y - u(11), { ...name, align: "center" });
    drawLabel(ctx, "32.5 cm", (foilX + edgeX) / 2, plate.y - u(11), { ...name, font: tokens.fontHudSmall, align: "center", direction: "ltr" });

    // Radius from the central spot to the pointer
    if (pointer && pointer.x > plate.x && pointer.x < plate.x + side && pointer.y > plate.y && pointer.y < plate.y + side) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cx, midY);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.stroke();
      ctx.setLineDash([]);
      const r = Math.hypot(pointer.x - cx, pointer.y - midY) / px;
      drawLabel(ctx, `${(r * 1000).toFixed(1)} mm`, pointer.x, pointer.y - u(14), {
        ...small, color: tokens.textBright, align: "center", plate: tokens.bg1,
      });
    }
  });

  const mm = (m: number) => `${(m * 1000).toFixed(1)} mm`;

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
              { label: "λ = h/p", value: `${(lambda * 1e12).toFixed(2)} pm`, guideKey: "wavelength" },
              { label: "r₁₁₁", value: mm(rings[0]!), color: "var(--color-cyan)", guideKey: "ring111" },
              { label: "r₂₂₀", value: mm(rings[2]!), color: "var(--color-cyan)", guideKey: "ring220" },
              { label: t("product"), value: `${thomsonProduct(rings[0]!, volts).toFixed(0)} cm·√V`, guideKey: "product" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="V"
            ariaLabel={t("voltage")}
            guideKey="voltage"
            value={kv}
            min={10}
            max={60}
            step={1}
            onChange={setKv}
            display={`${kv} kV`}
          />
          <SceneSlider
            label={t("crystals")}
            guideKey="crystals"
            value={step}
            min={0}
            max={CRYSTALS.length - 1}
            step={1}
            onChange={setStep}
            display={String(CRYSTALS[step]!)}
          />
          <MagnetToggle on={magnet} onChange={setMagnet} label={t("magnet")} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
