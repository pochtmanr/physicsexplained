"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useFigureLinkTarget } from "@/components/physics/_shared/figure-link";
import {
  FRICTION_PAIRS,
  frictionAgainstPush,
  levelNormal,
  pushedBlockAt,
  timeToSlide,
  type FrictionPairId,
} from "@/lib/physics/static-kinetic";

const MAX_HEIGHT = 440;
/** The push grows by this much every second, N/s. */
const PUSH_RATE = 15;
/** The run ends when the block has slid this far, m. */
const TRACK_METRES = 3;
/** Both graph axes run to this force; every run ends below it. */
const F_MAX = 120;
/** Longest friction arrow: μs = 1 under the heaviest block (N). */
const FRICTION_MAX = 99;
/** Side of the block at scale 1. */
const BLOCK_SIZE = 28;
const PAIR_IDS = Object.keys(FRICTION_PAIRS) as FrictionPairId[];

function SurfaceRow({ children }: { children: ReactNode }) {
  const { props } = useFigureLinkTarget("surface", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A block on a level floor under a push that grows steadily from zero, above
 * the graph of friction against push. Static friction equals the push up to
 * μs·N; there the block slips, friction drops to μk·N and stays there.
 * The motion is a function of time, so it can be scrubbed.
 */
export function StaticKineticScene() {
  const t = useTranslations("scenes.staticKinetic");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: MAX_HEIGHT,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [pairId, setPairId] = useState<FrictionPairId>("wood");
  const [mass, setMass] = useState(10);
  const reducedMotion = useReducedMotion();

  const setupFor = (id: FrictionPairId, m: number) => ({ mass: m, ...FRICTION_PAIRS[id], pushRate: PUSH_RATE });
  const setup = setupFor(pairId, mass);
  const { muStatic, muKinetic } = setup;
  const normal = levelNormal(mass);
  const limit = muStatic * normal;
  const kinetic = muKinetic * normal;
  const tEnd = timeToSlide(TRACK_METRES, setup);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // The floor strip. Both arrows share one scale, and the strip always has
  // room for the longest friction arrow, the slide and the longest push.
  const blockSize = o(BLOCK_SIZE);
  const inner = width - u(24);
  const pxPerN = inner / 528;
  const startX = u(12) + FRICTION_MAX * pxPerN;
  const slidePx = inner - (FRICTION_MAX + F_MAX) * pxPerN - blockSize;
  const floorY = u(36) + blockSize;
  const leftAt = (x: number) => startX + (Math.min(x, TRACK_METRES) / TRACK_METRES) * slidePx;
  const pushY = floorY - blockSize * 0.62;
  const frictionY = floorY - o(5);

  // The graph.
  const gL = u(40);
  const gR = width - u(14);
  const gT = floorY + u(52);
  const gB = height - u(42);
  const gx = (f: number) => gL + (f / F_MAX) * (gR - gL);
  const gy = (f: number) => gB - (f / F_MAX) * (gB - gT);
  const lawAt = (push: number) => frictionAgainstPush(push, normal, muStatic, muKinetic);

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    const s = pushedBlockAt(timeRef.current, setup);
    const left = leftAt(s.x);
    if (py < floorY + u(6)) {
      if (px >= left && px <= left + blockSize && py >= floorY - blockSize) return "acceleration";
      if (px > left + blockSize && px <= left + blockSize + s.push * pxPerN + u(9)) return "push";
      if (px < left && px >= left - s.friction * pxPerN - u(9)) return "friction";
      return null;
    }
    if (px < gL || px > gR || py < gT || py > gB + u(20)) return null;
    if (py > gB - u(4)) return "push";
    const push = ((px - gL) / (gR - gL)) * F_MAX;
    if (Math.abs(py - gy(lawAt(push))) <= u(7)) return "friction";
    if (Math.abs(py - gy(limit)) <= u(8)) return "limit";
    if (Math.abs(py - gy(kinetic)) <= u(8)) return "kinetic";
    return "friction";
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: tEnd,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
      const s = pushedBlockAt(time, setup);
      const pushOn = activeKey === "push" || activeKey === "scrub";
      const frictionOn = activeKey === "friction";
      const limitsOn = activeKey === "surface" || activeKey === "mass";
      const limitOn = activeKey === "limit" || limitsOn;
      const kineticOn = activeKey === "kinetic" || limitsOn;

      // ---- Floor strip ----
      // Thickens downwards, away from the block.
      ctx.fillStyle = tokens.gridHeavy;
      ctx.fillRect(u(8), floorY, width - u(16), u(1.5));
      for (let m = 0; m <= TRACK_METRES; m++) {
        const px = leftAt(m);
        ctx.fillRect(px, floorY, 1, u(5));
        drawLabel(ctx, m === TRACK_METRES ? `${m} m` : String(m), px, floorY + u(14), { ...small, align: "center" });
      }
      const left = leftAt(s.x);
      ctx.fillStyle = s.sliding ? tokens.cyan : tokens.axes;
      ctx.fillRect(left, floorY - blockSize, blockSize, blockSize);
      if (activeKey === "acceleration") {
        drawFocusRing(ctx, left + blockSize / 2, floorY - blockSize / 2, blockSize * 0.75 + u(4), tokens.cyan, scale);
      }
      const arrow = (x0: number, x1: number, y: number, color: string, on: boolean) => {
        const len = Math.abs(x1 - x0);
        if (len < 0.5) return;
        drawArrow(ctx, x0, y, x1, y, color, o(on ? 3 : 2), Math.min(o(8), len));
      };
      const right = left + blockSize;
      arrow(right, right + s.push * pxPerN, pushY, tokens.amber, pushOn);
      arrow(left, left - s.friction * pxPerN, frictionY, tokens.magenta, frictionOn);
      if (s.push > 0) {
        drawLabel(ctx, t("pushArrow"), right + u(6), pushY - u(8) - o(4), {
          ...small, color: pushOn ? tokens.textBright : tokens.textLabel, direction: "inherit",
        });
        drawLabel(ctx, t("frictionArrow"), left - u(6), frictionY - u(8) - o(4), {
          ...small, color: frictionOn ? tokens.textBright : tokens.textLabel, align: "right", direction: "inherit", margin: 2,
        });
      }

      // ---- Graph ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gL, gT - u(4));
      ctx.lineTo(gL, gB);
      ctx.lineTo(gR, gB);
      ctx.stroke();
      const ticks = niceTicks(0, F_MAX, 4);
      for (const f of ticks.ticks) {
        const text = formatTick(f, ticks.step);
        ctx.beginPath();
        ctx.moveTo(gx(f), gB);
        ctx.lineTo(gx(f), gB + u(4));
        ctx.moveTo(gL - u(4), gy(f));
        ctx.lineTo(gL, gy(f));
        ctx.stroke();
        drawLabel(ctx, text, gx(f), gB + u(13), { ...small, align: "center" });
        drawLabel(ctx, text, gL - u(7), gy(f), { ...small, align: "right" });
      }

      // The two limits, across the whole graph.
      const level = (f: number, on: boolean) => {
        ctx.strokeStyle = on ? tokens.textBright : hexToRgba(tokens.axes, 0.6);
        ctx.lineWidth = on ? u(1.5) : 1;
        ctx.setLineDash([u(3), u(4)]);
        ctx.beginPath();
        ctx.moveTo(gL, gy(f));
        ctx.lineTo(gR, gy(f));
        ctx.stroke();
        ctx.setLineDash([]);
      };
      level(limit, limitOn);
      level(kinetic, kineticOn);

      // The law ahead of the push (faint), then the part already traced.
      const trace = (upTo: number) => {
        ctx.beginPath();
        ctx.moveTo(gx(0), gy(0));
        const rise = Math.min(upTo, limit);
        ctx.lineTo(gx(rise), gy(rise));
        if (upTo > limit) {
          ctx.lineTo(gx(limit), gy(kinetic));
          ctx.lineTo(gx(upTo), gy(kinetic));
        }
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.35);
      ctx.lineWidth = u(1.5);
      trace(F_MAX);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(frictionOn ? 3 : 2);
      trace(s.push);

      // Where the push is now.
      if (pushOn) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx(s.push), gy(s.friction));
        ctx.lineTo(gx(s.push), gB);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = tokens.magenta;
      ctx.beginPath();
      ctx.arc(gx(s.push), gy(s.friction), u(4), 0, Math.PI * 2);
      ctx.fill();

      // Names of the levels at the far end, where the traced curve is flat:
      // the limit above its line, the kinetic value below its own. Close to
      // the axis there is no room below, so one label names both.
      const roomBelow = gB - gy(kinetic) >= u(19);
      const limitName = roomBelow ? "μₛN" : muKinetic === muStatic ? "μₖN = μₛN" : "μₖN < μₛN";
      drawLabel(ctx, limitName, gR - u(2), gy(limit) - u(10), {
        ...small, align: "right", color: limitOn ? tokens.textBright : tokens.textLabel,
      });
      if (roomBelow) {
        drawLabel(ctx, "μₖN", gR - u(2), gy(kinetic) + u(10), {
          ...small, align: "right", color: kineticOn ? tokens.textBright : tokens.textLabel,
        });
      }
      drawLabel(ctx, t("frictionAxis"), u(6), gT - u(16), { ...small, direction: "inherit" });
      drawLabel(ctx, t("pushAxis"), (gL + gR) / 2, gB + u(30), { ...small, align: "center", direction: "inherit" });

      // Measurement guidelines.
      const p = pointer;
      if (p && p.x >= gL && p.x <= gR && p.y >= gT && p.y <= gB) {
        const push = ((p.x - gL) / (gR - gL)) * F_MAX;
        const f = lawAt(push);
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gL, gy(f));
        ctx.lineTo(p.x, gy(f));
        ctx.lineTo(p.x, gB);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, gy(f), u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, f.toFixed(0), gL - u(4), gy(f), { ...plate, color: tokens.magenta, align: "right" });
        drawLabel(ctx, `${push.toFixed(0)} N`, p.x, gB + u(13), { ...plate, color: tokens.textBright, align: "center" });
      }
    },
  });

  /** Keep the same fraction of the run: its length changes with the setup. */
  const keepPlace = (next: ReturnType<typeof setupFor>) =>
    playback.seek((playback.getTime() / tEnd) * timeToSlide(TRACK_METRES, next));
  const replayIfEnded = () => {
    if (playback.status === "ended" && !reducedMotion) playback.replay();
  };
  const choosePair = (id: FrictionPairId) => {
    if (id === pairId) return;
    keepPlace(setupFor(id, mass));
    setPairId(id);
    replayIfEnded();
  };
  const changeMass = (m: number) => {
    keepPlace(setupFor(pairId, m));
    setMass(m);
  };

  const now = pushedBlockAt(playback.time, setup);
  const newtons = (f: number) => `${f.toFixed(1)} N`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("push"), value: newtons(now.push), color: "var(--color-amber)", guideKey: "push" },
              { label: t("friction"), value: newtons(now.friction), color: "var(--color-magenta)", guideKey: "friction" },
              { label: <>μ<sub>s</sub>N</>, value: newtons(limit), guideKey: "limit" },
              { label: <>μ<sub>k</sub>N</>, value: newtons(kinetic), guideKey: "kinetic" },
              { label: "a", value: `${now.a.toFixed(2)} m/s²`, guideKey: "acceleration" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SurfaceRow>
            {PAIR_IDS.map((id) => (
              <Button key={id} active={pairId === id} aria-pressed={pairId === id} onClick={() => choosePair(id)}>
                {t(id)}
              </Button>
            ))}
          </SurfaceRow>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={2}
            max={10}
            step={0.5}
            onChange={changeMass}
            onCommit={replayIfEnded}
            display={`${mass.toFixed(1)} kg`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
