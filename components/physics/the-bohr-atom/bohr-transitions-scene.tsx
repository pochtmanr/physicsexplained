"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  VISIBLE_MAX_NM,
  VISIBLE_MIN_NM,
  hydrogenEnergyEv,
  hydrogenLine,
  visibleLineColor,
} from "@/lib/physics/quantum/bohr";

const N_MAX = 6;
/** Run: the electron circles the upper orbit, drops at JUMP_AT, then circles the lower one. */
const RUN_SECONDS = 4;
const JUMP_AT = 1.2;
/** Revolutions per scene second on n = 1; orbit n turns 1/n³ as fast, as in the model. */
const REV_PER_S_N1 = 0.66;
/** Photon speed across the canvas, in canvas widths per scene second. */
const PHOTON_SPEED = 0.45;

/**
 * FIG.04b — a Bohr transition. Hydrogen's first six orbits, radii in the true
 * ratio n² (the nucleus and electron dots are not to scale). The electron
 * circles an upper orbit, drops to a lower one, and a photon leaves carrying
 * the difference: its colour is the line's own colour when visible, and a
 * neutral mark labelled UV or IR when not.
 *
 * Pick the levels with the sliders, or click an orbit to excite the electron
 * there. Energies include the proton's finite mass (E₁ = −13.598 eV).
 */
export function BohrTransitionsScene() {
  const t = useTranslations("scenes.bohrTransitions");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [upper, setUpper] = useState(3);
  const [lower, setLower] = useState(2);

  const u = (n: number) => n * tokens.scale;

  // The atom sits a little off centre so the photon has room to travel.
  const cx = Math.min(width * 0.36, width / 2);
  const cy = height / 2;
  const rMaxPx = Math.min(cx - u(14), height / 2 - u(14));
  const r1 = rMaxPx / (N_MAX * N_MAX);
  const orbitR = (n: number) => n * n * r1;

  const line = hydrogenLine(upper, lower);
  const color = visibleLineColor(line.vacuumNm);
  const band = line.vacuumNm < VISIBLE_MIN_NM ? "UV" : line.vacuumNm > VISIBLE_MAX_NM ? "IR" : null;

  /** Orbit nearest a point, if the point is close to it. */
  const orbitAt = (px: number, py: number): number | null => {
    const r = Math.hypot(px - cx, py - cy);
    let best: number | null = null;
    let bestGap = u(7);
    for (let n = 1; n <= N_MAX; n++) {
      const gap = Math.abs(r - orbitR(n));
      if (gap < bestGap) {
        bestGap = gap;
        best = n;
      }
    }
    return best;
  };

  const electronAngle = (n: number, sceneT: number) => -2 * Math.PI * (REV_PER_S_N1 / n ** 3) * sceneT - 0.6;
  const photonPos = (sceneT: number) => {
    const a = electronAngle(upper, JUMP_AT);
    const start = { x: cx + orbitR(upper) * Math.cos(a), y: cy + orbitR(upper) * Math.sin(a) };
    const dist = (sceneT - JUMP_AT) * PHOTON_SPEED * width;
    // The photon heads outward along the line from the nucleus through the jump.
    return { x: start.x + dist * Math.cos(a), y: start.y + dist * Math.sin(a), angle: a };
  };

  const hover = useSceneHover(canvasRef, (px, py) => {
    const n = orbitAt(px, py);
    if (n === upper) return "upper";
    if (n === lower) return "lower";
    const tNow = playbackRef.current?.getTime() ?? 0;
    if (tNow > JUMP_AT) {
      const p = photonPos(tNow);
      // The label shows the air wavelength where one exists, so point at that readout.
      if (Math.hypot(px - p.x, py - p.y) <= u(40)) return line.airNm === null ? "wavelength" : "airWavelength";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_SECONDS,
    draw: (sceneT) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // Orbits: quantised, in the branch accent. The two in play are stronger.
      for (let n = 1; n <= N_MAX; n++) {
        const inPlay = n === upper || n === lower;
        const focus = (n === upper && activeKey === "upper") || (n === lower && activeKey === "lower");
        ctx.strokeStyle = inPlay ? tokens.magenta : hexToRgba(tokens.magenta, 0.35);
        ctx.lineWidth = u(focus ? 2.5 : inPlay ? 1.5 : 1);
        ctx.beginPath();
        ctx.arc(cx, cy, orbitR(n), 0, Math.PI * 2);
        ctx.stroke();
        // Labels along a ray up and outward; inner ones are tiny, so step out.
        const la = -Math.PI / 3;
        const lr = orbitR(n) + u(7);
        drawLabel(ctx, String(n), cx + lr * Math.cos(la) + (n <= 2 ? u(4) * n : 0), cy + lr * Math.sin(la), {
          bounds,
          color: inPlay ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
          plate: n <= 2 ? tokens.bg : undefined,
          scale: tokens.scale,
        });
      }
      drawLabel(ctx, "n", cx + (orbitR(N_MAX) + u(18)) * Math.cos(-Math.PI / 3), cy + (orbitR(N_MAX) + u(18)) * Math.sin(-Math.PI / 3), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });

      // Nucleus (a proton; drawn far larger than its true 0.84 fm).
      ctx.fillStyle = tokens.orange;
      ctx.beginPath();
      ctx.arc(cx, cy, u(2.5), 0, Math.PI * 2);
      ctx.fill();

      // Electron.
      const onUpper = sceneT < JUMP_AT;
      const n = onUpper ? upper : lower;
      const a = electronAngle(n, sceneT);
      const ex = cx + orbitR(n) * Math.cos(a);
      const ey = cy + orbitR(n) * Math.sin(a);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(ex, ey, u(3.5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === (onUpper ? "upper" : "lower")) drawFocusRing(ctx, ex, ey, u(9), tokens.textBright, tokens.scale);

      // The jump itself: no path between orbits, just a brief flash on both.
      const flash = Math.max(0, 1 - Math.abs(sceneT - JUMP_AT) / 0.15);
      if (flash > 0) {
        ctx.strokeStyle = hexToRgba(tokens.magenta, flash);
        ctx.lineWidth = u(3);
        for (const m of [upper, lower]) {
          ctx.beginPath();
          ctx.arc(cx, cy, orbitR(m), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Photon: a short wave train moving outward. Its wiggle grows with λ on
      // a log scale (not to scale: the real wavelength is ~10⁴ orbits wide).
      if (sceneT > JUMP_AT) {
        const photonFocus = activeKey === "wavelength" || activeKey === "airWavelength";
        const p = photonPos(sceneT);
        const ink = color ?? tokens.textDim;
        const train = u(56);
        const wiggle = u(5 + 9 * Math.log10(line.vacuumNm / 90) / Math.log10(25));
        const amp = u(5);
        const cos = Math.cos(p.angle);
        const sin = Math.sin(p.angle);
        ctx.strokeStyle = ink;
        ctx.lineWidth = u(photonFocus ? 2.5 : 1.8);
        if (!color) ctx.setLineDash([u(3), u(2)]);
        ctx.beginPath();
        for (let s = 0; s <= train; s += 1) {
          const along = s - train;
          const envelope = Math.sin((Math.PI * s) / train);
          const side = amp * envelope * Math.sin((2 * Math.PI * s) / wiggle);
          const x = p.x + along * cos - side * sin;
          const y = p.y + along * sin + side * cos;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        const label = `${band ? `${band} ` : ""}${(line.airNm ?? line.vacuumNm).toFixed(1)} nm`;
        drawLabel(ctx, label, p.x - (train / 2) * cos, p.y - (train / 2) * sin - u(16), {
          bounds,
          color: photonFocus ? tokens.textBright : tokens.textDim,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
    },
  });
  const playbackRef = useRef(playback);
  playbackRef.current = playback;

  const chooseUpper = (n: number) => {
    setUpper(n);
    if (lower >= n) setLower(n - 1);
  };
  const chooseLower = (n: number) => {
    setLower(n);
    if (upper <= n) setUpper(n + 1);
  };

  // Clicking an orbit excites the electron there, then lets it fall back.
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const n = orbitAt(e.clientX - rect.left, e.clientY - rect.top);
    if (n === null || n === 1) return;
    setUpper(n);
    if (lower >= n) setLower(1);
    playback.replay();
  };

  const series = t(`series.${line.series}`);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height, cursor: "pointer" }}
            onPointerDown={onPointerDown}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} note={t("slowMotion")} noteKey="slowMotion" />
          <SceneReadout
            items={[
              { label: <>E<sub>{upper}</sub></>, value: `${hydrogenEnergyEv(upper).toFixed(3)} eV`, color: "var(--color-magenta)", guideKey: "upperEnergy" },
              { label: <>E<sub>{lower}</sub></>, value: `${hydrogenEnergyEv(lower).toFixed(3)} eV`, color: "var(--color-magenta)", guideKey: "lowerEnergy" },
              { label: "ΔE = hν", value: `${line.energyEv.toFixed(3)} eV`, guideKey: "photonEnergy" },
              { label: t("vacuum"), value: `${line.vacuumNm.toFixed(2)} nm`, guideKey: "wavelength" },
              {
                label: t("air"),
                value: line.airNm === null ? t("vacuumOnly") : `${line.airNm.toFixed(2)} nm`,
                guideKey: "airWavelength",
              },
              { label: t("seriesLabel"), value: band ? `${series} · ${band}` : series, guideKey: "series" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("upper")}
            guideKey="upper"
            value={upper}
            min={2}
            max={N_MAX}
            step={1}
            onChange={chooseUpper}
            display={`n = ${upper}`}
          />
          <SceneSlider
            label={t("lower")}
            guideKey="lower"
            value={lower}
            min={1}
            max={N_MAX - 1}
            step={1}
            onChange={chooseLower}
            display={`n = ${lower}`}
          />
          <p className="text-xs text-[var(--color-fg-2)]">{t("clickHint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
