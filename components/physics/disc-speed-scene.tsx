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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { DISCS, discOmega, discSpeed, radPerSecondToRpm, type DiscKind } from "@/lib/physics/disc-speed";

const KINDS = ["record", "cd"] as const;
/** The swept sector shows this much real time, seconds. */
const SWEEP_SECONDS = 0.1;
/** A CD makes up to 8 turns a second, too fast to follow. */
const RATE = 0.25;
/** Direction of the reading head from the centre (canvas angle, y down). */
const HEAD_ANGLE = -Math.PI / 5;
/** Radius axis, mm. */
const R_MAX = 150;
const R_TICKS = [0, 50, 100, 150];

const GRAPHS = {
  omega: { title: "ω (rad/s)", max: 60, ticks: [0, 20, 40, 60], digits: 1, f: discOmega },
  speed: { title: "v (m/s)", max: 1.5, ticks: [0, 0.5, 1, 1.5], digits: 2, f: discSpeed },
} as const;
type GraphKey = keyof typeof GRAPHS;
const GRAPH_KEYS = ["omega", "speed"] as const;

function DiscRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A vinyl record and a compact disc being read at distance r from the centre,
 * with ω and v against r. The record keeps ω and lets v change; the CD keeps
 * v and lets ω change.
 */
export function DiscSpeedScene() {
  const t = useTranslations("scenes.discSpeed");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.3,
    maxHeight: 430,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [kind, setKind] = useState<DiscKind>("record");
  /** Reading position as a share of the playing band, so it survives a change of disc. */
  const [share, setShare] = useState(0.7);
  const thetaRef = useRef(0);

  const disc = DISCS[kind];
  const r = disc.inner + share * (disc.outer - disc.inner);
  const omega = discOmega(kind, r);
  const speed = discSpeed(kind, r);

  // ---- Layout: disc beside the graphs, or above them when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(500);
  const discW = wide ? width * 0.44 : width;
  const discH = wide ? height : height * 0.4;
  const cx = discW / 2;
  const cy = discH / 2;
  const discR = Math.max(u(30), Math.min(discW, discH) / 2 - u(10));
  const toDiscPx = (metres: number) => (metres / disc.edge) * discR;
  const headR = toDiscPx(r);
  const head = { x: cx + headR * Math.cos(HEAD_ANGLE), y: cy + headR * Math.sin(HEAD_ANGLE) };
  const sweep = omega * SWEEP_SECONDS;

  const left = (wide ? discW : 0) + u(40);
  const right = width - u(14);
  const areaTop = wide ? u(6) : discH;
  const titleRow = u(20);
  const axisRow = u(34);
  const plotH = (height - areaTop - 2 * titleRow - axisRow) / 2;
  const plots = {
    omega: { top: areaTop + titleRow, bottom: areaTop + titleRow + plotH },
    speed: { top: areaTop + 2 * titleRow + plotH, bottom: areaTop + 2 * (titleRow + plotH) },
  };
  const toX = (mm: number) => left + (mm / R_MAX) * (right - left);
  const toY = (key: GraphKey, value: number) =>
    plots[key].bottom - (value / GRAPHS[key].max) * (plots[key].bottom - plots[key].top);
  const graphAt = (x: number, y: number): GraphKey | null =>
    x < left || x > right
      ? null
      : (GRAPH_KEYS.find((key) => y >= plots[key].top - titleRow / 2 && y <= plots[key].bottom) ?? null);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - head.x, y - head.y) <= u(12)) return "radius";
    const dist = Math.hypot(x - cx, y - cy);
    if (dist <= discR + u(4)) {
      const past = (Math.atan2(y - cy, x - cx) - HEAD_ANGLE + 4 * Math.PI) % (2 * Math.PI);
      if (past <= sweep) {
        if (Math.abs(dist - headR) <= u(9)) return "speed";
        if (dist < headR) return "omega";
      }
      return "disc";
    }
    return graphAt(x, y);
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: RATE,
    simulation: {
      step: (dt) => {
        thetaRef.current = (thetaRef.current + omega * dt) % (2 * Math.PI);
      },
      reset: () => {
        thetaRef.current = 0;
      },
      isDone: () => false,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const circle = (radius: number) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      };
      const colors = { omega: tokens.amber, speed: tokens.cyan };

      // ---- Disc: the playing band is tinted ----
      const inner = toDiscPx(disc.inner);
      const outer = toDiscPx(disc.outer);
      ctx.strokeStyle = hexToRgba(tokens.textMute, on("disc") ? 0.35 : 0.18);
      ctx.lineWidth = outer - inner;
      circle((inner + outer) / 2);
      ctx.stroke();
      ctx.strokeStyle = on("disc") ? tokens.cyan : tokens.textMute;
      ctx.lineWidth = u(on("disc") ? 3 : 2);
      circle(discR);
      ctx.stroke();

      // The slice that passes the head in a tenth of a second.
      ctx.fillStyle = hexToRgba(colors.omega, on("omega") ? 0.4 : 0.2);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, headR, HEAD_ANGLE, HEAD_ANGLE + sweep);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = colors.speed;
      ctx.lineWidth = u(on("speed") ? 5 : 3);
      ctx.beginPath();
      ctx.arc(cx, cy, headR, HEAD_ANGLE, HEAD_ANGLE + sweep);
      ctx.stroke();

      // One painted line, to show the turning.
      const theta = thetaRef.current;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      line(cx, cy, cx + discR * Math.cos(theta), cy + discR * Math.sin(theta));
      ctx.fillStyle = tokens.bg;
      circle(u(4));
      ctx.fill();
      ctx.stroke();

      // Reading head, and its distance from the centre while pointed at.
      if (on("radius")) {
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(2);
        line(cx, cy, head.x, head.y);
        drawFocusRing(ctx, head.x, head.y, u(11), tokens.magenta, tokens.scale);
      }
      ctx.fillStyle = tokens.magenta;
      ctx.beginPath();
      ctx.arc(head.x, head.y, u(5.5), 0, Math.PI * 2);
      ctx.fill();

      // ---- Graphs ----
      for (const key of GRAPH_KEYS) {
        const { title, ticks, f, digits } = GRAPHS[key];
        const { top, bottom } = plots[key];
        ctx.lineWidth = 1;
        for (const value of ticks) {
          ctx.strokeStyle = value === 0 ? tokens.axes : tokens.grid;
          line(left, toY(key, value), right, toY(key, value));
          drawLabel(ctx, String(value), left - u(6), toY(key, value), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(left, top, left, bottom);
        for (const mm of R_TICKS) line(toX(mm), bottom, toX(mm), bottom + u(3));
        drawLabel(ctx, title, left, top - titleRow / 2, { bounds, color: colors[key], font: tokens.fontLabel });

        const color = colors[key];
        for (const k of KINDS) {
          const spec = DISCS[k];
          ctx.strokeStyle = k === kind ? color : hexToRgba(color, 0.4);
          ctx.lineWidth = u(k === kind ? (on(key) ? 3.5 : 2.5) : 1.5);
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const at = spec.inner + (i / 40) * (spec.outer - spec.inner);
            if (i === 0) ctx.moveTo(toX(at * 1000), toY(key, f(k, at)));
            else ctx.lineTo(toX(at * 1000), toY(key, f(k, at)));
          }
          ctx.stroke();
        }
        // On the record v is proportional to r: the line aims at zero.
        if (key === "speed") {
          ctx.strokeStyle = hexToRgba(color, 0.4);
          ctx.lineWidth = u(1);
          ctx.setLineDash([u(2), u(4)]);
          const from = DISCS.record.inner;
          line(toX(0), toY(key, 0), toX(from * 1000), toY(key, f("record", from)));
          ctx.setLineDash([]);
        }
        const name = (k: DiscKind, mm: number, value: number, dy: number) =>
          drawLabel(ctx, t(k), toX(mm), toY(key, value) + dy, {
            bounds,
            color: k === kind ? tokens.textBright : tokens.textLabel,
            font: tokens.fontLabel,
            direction: "inherit",
          });
        name("cd", 63, key === "omega" ? 40 : 1.3, 0);
        name("record", 90, f("record", 0.103), -u(15));

        // Where the head is now.
        const x = toX(r * 1000);
        const y = toY(key, f(kind, r));
        ctx.strokeStyle = on("radius") ? tokens.magenta : hexToRgba(tokens.magenta, 0.5);
        ctx.lineWidth = u(on("radius") ? 1.75 : 1);
        ctx.setLineDash([u(3), u(3)]);
        line(x, top, x, bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();

        // Measurement at the pointer, on the curve of the chosen disc.
        if (pointer && graphAt(pointer.x, pointer.y) === key) {
          const mm = ((pointer.x - left) / (right - left)) * R_MAX;
          const at = Math.min(disc.outer, Math.max(disc.inner, mm / 1000));
          const value = f(kind, at);
          const px = toX(at * 1000);
          const py = toY(key, value);
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(left, py, px, py);
          line(px, py, px, bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(px, py, u(4.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
          drawLabel(ctx, value.toFixed(digits), left - u(2), py, { ...plate, color, align: "right" });
          drawLabel(ctx, `${(at * 1000).toFixed(0)} mm`, px, bottom - u(3), {
            ...plate,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
          });
        }
      }
      for (const mm of R_TICKS) {
        drawLabel(ctx, String(mm), toX(mm), plots.speed.bottom + u(11), { ...small, align: "center" });
      }
      drawLabel(ctx, "r (mm)", (left + right) / 2, plots.speed.bottom + u(25), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
      });
    },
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
          <SceneControls playback={playback} note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: "ω", value: `${omega.toFixed(2)} rad/s`, color: "var(--color-amber)", guideKey: "omega" },
              { label: t("rpm"), value: `${radPerSecondToRpm(omega).toFixed(1)}`, guideKey: "rpm" },
              { label: "v = ωr", value: `${speed.toFixed(2)} m/s`, color: "var(--color-cyan)", guideKey: "speed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <DiscRow guideKey="disc">
            {KINDS.map((k) => (
              <Button key={k} active={kind === k} aria-pressed={kind === k} onClick={() => setKind(k)}>
                {t(k)}
              </Button>
            ))}
          </DiscRow>
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            value={share}
            min={0}
            max={1}
            step={0.01}
            onChange={setShare}
            display={`r = ${(r * 1000).toFixed(0)} mm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
