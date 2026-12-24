"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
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
import {
  EARTH_ORBITAL_SPEED,
  JULY_1887,
  LIMIT_1887_CERTAIN,
  change1887,
  earthLongitude,
  earthVelocity,
  speedThroughAether,
} from "@/lib/physics/relativity/michelson-morley";

/** One year of the picture, in seconds. */
const YEAR = 12;
/** Largest drift of the Sun through the aether, km/s. */
const DRIFT_MAX = 60;
/** An arrow for this speed (km/s) is as long as the radius of the orbit. */
const ARROW_KMS = 90;
/** Scene pixels per second for each km/s of drift, for the grains of aether. */
const GRAIN_SPEED = 0.35;

/**
 * FIG.03d — why one week in July was not enough. The Sun is at rest in the picture. If the whole
 * solar system drifts through the aether, the wind on the Earth changes through the year.
 */
export function AetherWindAttemptScene() {
  const t = useTranslations("scenes.aetherWindAttempt");
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: 400,
    minHeight: 390,
    fullView: "fill",
  });
  /** Speed of the Sun through the aether, km/s. */
  const [drift, setDrift] = useState(0);
  const u = (n: number) => n * tokens.scale;

  const month = (part: number, style: "long" | "narrow") =>
    new Intl.DateTimeFormat(locale, { month: style, timeZone: "UTC" }).format(
      new Date(Date.UTC(1887, 0, 1 + Math.min(364, Math.floor(part * 365)))),
    );
  const windAt = (part: number) => {
    const v = speedThroughAether(part, drift * 1000);
    return Math.hypot(v.x, v.y);
  };

  // Orbit beside the graph on a wide canvas, above it on a narrow one.
  const wide = width >= u(520);
  const sky = { w: wide ? width * 0.48 : width, h: wide ? height : height * 0.55 };
  const sunX = sky.w / 2;
  const sunY = sky.h / 2;
  const radius = (Math.min(sky.w, sky.h) / 2 - u(10)) / 1.42;
  const graphLeft = wide ? sky.w + u(44) : u(48);
  const graphTop = wide ? u(44) : sky.h + u(36);
  const plot = {
    x: graphLeft,
    y: graphTop,
    w: width - graphLeft - u(14),
    h: height - graphTop - u(26),
  };
  const top = Math.max(0.5, 1.12 * change1887(EARTH_ORBITAL_SPEED + drift * 1000));
  const toX = (part: number) => plot.x + part * plot.w;
  const toY = (value: number) => plot.y + plot.h - (value / top) * plot.h;
  const limit = LIMIT_1887_CERTAIN * change1887();

  const partRef = useRef(0);
  const hover = useSceneHover(canvasRef, (x, y) => {
    if (x >= plot.x && y >= plot.y - u(20)) {
      if (Math.abs(x - toX(JULY_1887)) <= u(8)) return "july";
      return Math.abs(y - toY(limit)) <= u(6) ? "limit" : "change";
    }
    const a = earthLongitude(partRef.current);
    if (Math.hypot(x - sunX - radius * Math.cos(a), y - sunY + radius * Math.sin(a)) <= u(26)) return "wind";
    return x <= sky.w && y <= sky.h ? "drift" : null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: YEAR,
    draw: (time) => {
      const part = time / YEAR;
      partRef.current = part;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // Grains of aether, streaming past the Sun against its drift.
      const july = earthVelocity(JULY_1887);
      const flow = { x: july.x / EARTH_ORBITAL_SPEED, y: -july.y / EARTH_ORBITAL_SPEED };
      const gap = u(26);
      const moved = time * drift * GRAIN_SPEED * tokens.scale;
      const wrap = (n: number, m: number) => ((n % m) + m) % m;
      const cols = Math.ceil(sky.w / gap) + 1;
      const lines = Math.ceil(sky.h / gap) + 1;
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "drift" ? 0.8 : 0.35);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, sky.w, sky.h);
      ctx.clip();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < lines; j++) {
          const x = wrap(i * gap + moved * flow.x, cols * gap) - gap / 2;
          const y = wrap(j * gap + moved * flow.y, lines * gap) - gap / 2;
          ctx.beginPath();
          ctx.arc(x, y, u(1.25), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Orbit and Sun.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.orange;
      ctx.beginPath();
      ctx.arc(sunX, sunY, u(8), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, t("sun"), sunX, sunY + u(18), {
        bounds,
        color: tokens.textDim,
        align: "center",
        direction: "inherit",
        font: tokens.fontHudSmall,
      });

      // The Earth, its motion round the Sun (thin) and the wind it meets (thick).
      const a = earthLongitude(part);
      const ex = sunX + radius * Math.cos(a);
      const ey = sunY - radius * Math.sin(a);
      const perKms = radius / ARROW_KMS;
      const orbital = earthVelocity(part);
      const own = speedThroughAether(part, drift * 1000);
      const windOn = activeKey === "wind";
      drawArrow(ctx, ex, ey, ex + (orbital.x / 1000) * perKms, ey - (orbital.y / 1000) * perKms, tokens.cyan, u(1.25), u(6));
      const wx = (-own.x / 1000) * perKms;
      const wy = (own.y / 1000) * perKms;
      if (Math.hypot(wx, wy) > u(3)) drawArrow(ctx, ex, ey, ex + wx, ey + wy, tokens.amber, u(windOn ? 4 : 3), u(9));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(ex, ey, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (windOn) drawFocusRing(ctx, ex, ey, u(10), tokens.amber, tokens.scale);

      // Graph: expected change of the fringes through the year.
      const { ticks, step } = niceTicks(0, top, 4);
      ctx.lineWidth = 1;
      for (const tick of ticks) {
        ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
        ctx.beginPath();
        ctx.moveTo(plot.x, toY(tick));
        ctx.lineTo(plot.x + plot.w, toY(tick));
        ctx.stroke();
        drawLabel(ctx, formatTick(tick, step), plot.x - u(6), toY(tick), {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, t("yAxis"), plot.x - u(30), plot.y - u(24), {
        bounds,
        color: activeKey === "change" ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontHudSmall,
      });
      for (let m = 0; m < 12; m++) {
        drawLabel(ctx, month((m + 0.5) / 12, "narrow"), toX((m + 0.5) / 12), plot.y + plot.h + u(12), {
          bounds,
          color: tokens.textLabel,
          align: "center",
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
      }

      // The days of 1887, and what they allowed.
      const julyOn = activeKey === "july";
      ctx.strokeStyle = julyOn ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(julyOn ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(toX(JULY_1887), plot.y);
      ctx.lineTo(toX(JULY_1887), plot.y + plot.h);
      ctx.stroke();
      drawLabel(ctx, t("july"), toX(JULY_1887), plot.y - u(8), {
        bounds,
        color: julyOn ? tokens.textBright : tokens.textDim,
        align: "center",
        direction: "inherit",
        font: tokens.fontHudSmall,
      });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "limit" ? 3 : 1.5);
      ctx.setLineDash([u(5), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.x, toY(limit));
      ctx.lineTo(plot.x + plot.w, toY(limit));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "change" ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const y = toY(change1887(windAt(i / 120)));
        if (i === 0) ctx.moveTo(toX(0), y);
        else ctx.lineTo(toX(i / 120), y);
      }
      ctx.stroke();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(toX(part), toY(change1887(windAt(part))), u(4.5), 0, Math.PI * 2);
      ctx.fill();
    },
  });

  const part = Math.min(playback.time / YEAR, 1);
  const wind = windAt(part);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={month(part, "long")} />
          <SceneReadout
            items={[
              { label: t("wind"), value: `${(wind / 1000).toFixed(1)} km/s`, color: "var(--color-amber)", guideKey: "wind" },
              { label: t("change"), value: change1887(wind).toFixed(2), color: "var(--color-amber)", guideKey: "change" },
              { label: t("limit"), value: `< ${limit.toFixed(2)}`, color: "var(--color-mint)", guideKey: "limit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("drift")}
            guideKey="drift"
            value={drift}
            min={0}
            max={DRIFT_MAX}
            step={1}
            onChange={setDrift}
            display={`${drift} km/s`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={drift === 0} onClick={() => setDrift(0)}>
              {t("sunAtRest")}
            </Button>
            <Button active={drift === 30} onClick={() => setDrift(30)}>
              {t("worstCase")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
