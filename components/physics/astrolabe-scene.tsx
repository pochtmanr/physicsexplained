"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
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
import {
  OBLIQUITY,
  PLATE_EDGE,
  STARS,
  almucantar,
  altitudeOnPlate,
  eclipticCircle,
  eclipticPoint,
  horizontal,
  plateRadius,
  project,
  siderealAngle,
  sunOnDay,
  verticalCircle,
  zenith,
  type PlateCircle,
  type PlatePoint,
  type StarName,
} from "@/lib/physics/astrolabe";

const DAY_HOURS = 24;
/** Scene hours per second while the sky is turning. */
const HOURS_PER_SECOND = 1;
const wrapHours = (h: number) => ((h % DAY_HOURS) + DAY_HOURS) % DAY_HOURS;
const TAU = Math.PI * 2;

function formatClock(hours: number): string {
  const minutes = Math.round(wrapHours(hours) * 60) % (DAY_HOURS * 60);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}
const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/**
 * A working planispheric astrolabe. The plate (cyan) belongs to one latitude;
 * the rete (amber) carries the stars and the ecliptic and turns once a day.
 * The projection and its orientation are described in lib/physics/astrolabe.ts.
 */
export function AstrolabeScene() {
  const t = useTranslations("scenes.astrolabe");
  const locale = useLocale();
  const starId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.08,
    maxHeight: 600,
    minHeight: 330,
    initialWidth: 560,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(52);
  const [day, setDay] = useState(15);
  const [starName, setStarName] = useState<StarName>("Aldebaran");
  // Apparent solar time. A ref, because the playback clock turns it between renders.
  const hoursRef = useRef(20);
  const turnedRef = useRef(0);
  const [, repaint] = useState(0);
  const setHours = (h: number) => {
    hoursRef.current = h;
    repaint((n) => n + 1);
  };

  const sun = sunOnDay(day);
  const star = STARS.find((s) => s.name === starName)!;

  // ---- Layout: the disc, with its throne and ring above it ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const throneH = u(34);
  const discR = Math.min(width / 2 - u(6), (height - throneH - u(8)) / 2);
  const cx = width / 2;
  const cy = throneH + u(2) + discR;
  const rimW = Math.max(u(18), discR * 0.1);
  const plateR = discR - rimW;
  /** Pixels per equator radius. */
  const R = plateR / PLATE_EDGE;
  const toPx = (p: PlatePoint) => ({ x: cx + p.x * R, y: cy - p.y * R });

  /** Where everything on the rete is at a time. */
  const skyAt = (hours: number) => {
    const lst = siderealAngle(sun.ra, hours);
    const sunAt = project(sun.dec, lst - sun.ra);
    const starAt = project(star.dec, lst - star.ra);
    return { lst, sunAt, starAt };
  };

  const hover = useSceneHover(canvasRef, (px, py) => {
    const { lst, sunAt, starAt } = skyAt(hoursRef.current);
    const near = (p: PlatePoint, reach: number) => {
      const at = toPx(p);
      return Math.hypot(px - at.x, py - at.y) < reach;
    };
    if (near(starAt, u(14))) return "altitude";
    if (near(sunAt, u(13))) return "sunAltitude";
    for (const s of STARS) if (near(project(s.dec, lst - s.ra), u(11))) return "star";
    const d = Math.hypot(px - cx, py - cy);
    if (d > discR) return null;
    if (d > plateR) return "clock";
    const ecliptic = eclipticCircle(lst);
    const e = toPx(ecliptic);
    if (Math.abs(Math.hypot(px - e.x, py - e.y) - ecliptic.r * R) < u(7)) return "date";
    const horizon = almucantar(latitude, 0);
    const h = toPx(horizon);
    if (Math.abs(Math.hypot(px - h.x, py - h.y) - horizon.r * R) < u(8)) return "latitude";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: HOURS_PER_SECOND,
    autoplay: false,
    simulation: {
      step: (dt) => {
        hoursRef.current = wrapHours(hoursRef.current + dt);
        turnedRef.current += dt;
      },
      // Replay turns one more day from wherever the rete stands.
      reset: () => {
        turnedRef.current = 0;
      },
      isDone: () => turnedRef.current >= DAY_HOURS,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const hours = hoursRef.current;
      const { lst, sunAt, starAt } = skyAt(hours);

      const trace = (c: PlateCircle) => {
        const at = toPx(c);
        ctx.beginPath();
        ctx.arc(at.x, at.y, c.r * R, 0, TAU);
      };
      const ring = (r: number) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, TAU);
      };
      const segment = (a: { x: number; y: number }, b: { x: number; y: number }) => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      };
      /** A point at a distance from the pole, at an angle clockwise from noon. */
      const polar = (r: number, deg: number) => {
        const a = (deg * Math.PI) / 180;
        return { x: cx + r * Math.sin(a), y: cy - r * Math.cos(a) };
      };
      const horizon = almucantar(latitude, 0);

      // ---- Throne and ring ----
      ctx.strokeStyle = tokens.amber;
      ctx.fillStyle = hexToRgba(tokens.amber, 0.14);
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      const top = cy - discR;
      ctx.moveTo(cx - u(34), top + u(5));
      ctx.quadraticCurveTo(cx - u(15), top - u(1), cx - u(13), top - u(9));
      ctx.quadraticCurveTo(cx, top - u(21), cx + u(13), top - u(9));
      ctx.quadraticCurveTo(cx + u(15), top - u(1), cx + u(34), top + u(5));
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, top - u(22), u(8), 0, TAU);
      ctx.stroke();

      // ---- Mater: the rim with its 24 hours ----
      const focusClock = activeKey === "clock" || activeKey === "time";
      ring(discR);
      ctx.fillStyle = tokens.bg1;
      ctx.fill();
      const brass = ctx.createRadialGradient(cx, cy, plateR, cx, cy, discR);
      brass.addColorStop(0, hexToRgba(tokens.amber, 0.1));
      brass.addColorStop(1, hexToRgba(tokens.amber, 0.26));
      ctx.fillStyle = brass;
      ctx.fill();
      ctx.lineWidth = u(focusClock ? 2.5 : 1.5);
      ctx.stroke();
      const everyHour = plateR * (TAU / DAY_HOURS) > u(34);
      ctx.strokeStyle = tokens.amber;
      for (let q = 0; q < DAY_HOURS * 4; q++) {
        const deg = (q / (DAY_HOURS * 4)) * 360;
        ctx.lineWidth = q % 4 === 0 ? u(1.25) : 1;
        segment(polar(plateR, deg), polar(plateR + u(q % 4 === 0 ? 5 : 2.5), deg));
      }
      for (let h = 0; h < DAY_HOURS; h += everyHour ? 1 : 3) {
        // Noon is at the top and the hours run clockwise, as the Sun does.
        const at = polar(plateR + u(5) + (rimW - u(5)) / 2, (h - 12) * 15);
        drawLabel(ctx, String(h), at.x, at.y, {
          bounds,
          color: focusClock || h === 12 ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }

      // ---- Plate ----
      ctx.save();
      ring(plateR);
      ctx.fillStyle = tokens.bg;
      ctx.fill();
      ctx.clip();
      // Below the horizon is shaded; above it is sky.
      ctx.fillStyle = hexToRgba(tokens.axes, 0.13);
      ctx.fillRect(cx - plateR, cy - plateR, plateR * 2, plateR * 2);
      trace(horizon);
      ctx.fillStyle = tokens.bg;
      ctx.fill();
      ctx.fillStyle = hexToRgba(tokens.blue, 0.09);
      ctx.fill();

      // The tropics and the equator, all round.
      ctx.lineWidth = 1;
      for (const dec of [OBLIQUITY, 0, -OBLIQUITY]) {
        ring(plateRadius(dec) * R);
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.75);
        ctx.stroke();
      }
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.45);
      segment({ x: cx, y: cy - plateR }, { x: cx, y: cy + plateR });
      segment({ x: cx - plateR, y: cy }, { x: cx + plateR, y: cy });

      // Altitude circles and vertical circles, inside the horizon only.
      ctx.save();
      trace(horizon);
      ctx.clip();
      const focusPlate = activeKey === "latitude";
      const fine = R > u(130);
      for (let alt = fine ? 5 : 10; alt < 90; alt += fine ? 5 : 10) {
        trace(almucantar(latitude, alt));
        const alpha = alt % 30 === 0 ? 0.6 : alt % 10 === 0 ? 0.34 : 0.17;
        ctx.strokeStyle = hexToRgba(tokens.cyan, alpha + (focusPlate ? 0.2 : 0));
        ctx.stroke();
      }
      for (const angle of [30, 60, 90, 120, 150]) {
        trace(verticalCircle(latitude, angle));
        ctx.strokeStyle = hexToRgba(tokens.cyan, 0.2);
        ctx.stroke();
      }
      ctx.restore();
      trace(horizon);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(focusPlate ? 3.5 : 2);
      ctx.stroke();
      const z = toPx(zenith(latitude));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(z.x, z.y, u(2), 0, TAU);
      ctx.fill();

      // The chosen star's own altitude circle.
      const altitude = altitudeOnPlate(starAt, latitude);
      const up = altitude >= 0;
      if (up) {
        trace(almucantar(latitude, Math.min(altitude, 89.9)));
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(activeKey === "altitude" ? 2.5 : 1.5);
        ctx.setLineDash([u(5), u(4)]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // ---- Rete: the ecliptic ring ----
      const ecliptic = eclipticCircle(lst);
      const focusEcliptic = activeKey === "date";
      const e = toPx(ecliptic);
      const outer = ecliptic.r * R;
      const inner = outer - Math.max(u(6), R * 0.1);
      ctx.beginPath();
      ctx.arc(e.x, e.y, outer, 0, TAU);
      ctx.arc(e.x, e.y, inner, 0, TAU, true);
      ctx.fillStyle = hexToRgba(tokens.amber, focusEcliptic ? 0.42 : 0.26);
      ctx.fill();
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(focusEcliptic ? 2.25 : 1.4);
      ctx.beginPath();
      ctx.arc(e.x, e.y, outer, 0, TAU);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(e.x, e.y, inner, 0, TAU);
      ctx.stroke();
      // Twelve signs of 30°, each in three: unequal on the ring, as the projection makes them.
      for (let l = 0; l < 360; l += 10) {
        const { ra, dec } = eclipticPoint(l);
        const at = toPx(project(dec, lst - ra));
        const reach = (outer - inner) * (l % 30 === 0 ? 1 : 0.45);
        const d = Math.hypot(at.x - e.x, at.y - e.y);
        segment(at, {
          x: at.x - ((at.x - e.x) / d) * reach,
          y: at.y - ((at.y - e.y) / d) * reach,
        });
      }
      // The bar that carries the ring on the pin: through the solstices.
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.45);
      ctx.lineWidth = u(1.5);
      segment(toPx(project(OBLIQUITY, lst - 90)), toPx(project(-OBLIQUITY, lst - 270)));
      ctx.lineWidth = u(3);
      ring(plateR - u(1.5));
      ctx.stroke();

      // Star pointers: flames that grow from the nearest metal and end at the star.
      for (const s of STARS) {
        const tip = toPx(project(s.dec, lst - s.ra));
        const chosen = s.name === starName;
        const toE = Math.hypot(tip.x - e.x, tip.y - e.y);
        const fromPole = Math.hypot(tip.x - cx, tip.y - cy);
        const inside = toE < inner;
        const gapRing = inside ? inner - toE : toE - outer;
        const gapRim = plateR - fromPole;
        const onRing = gapRing <= gapRim;
        const origin = onRing ? e : { x: cx, y: cy };
        const d = onRing ? toE : fromPole;
        const baseR = onRing ? (inside ? inner : outer) : plateR - u(3);
        const dir = { x: (tip.x - origin.x) / d, y: (tip.y - origin.y) / d };
        const base = { x: origin.x + dir.x * baseR, y: origin.y + dir.y * baseR };
        const len = Math.hypot(tip.x - base.x, tip.y - base.y);
        if (len > u(2)) {
          const side = { x: -dir.y, y: dir.x };
          const w = Math.min(u(6), u(2) + len * 0.12);
          const mid = { x: (base.x + tip.x) / 2, y: (base.y + tip.y) / 2 };
          const bend = len * 0.2;
          ctx.beginPath();
          ctx.moveTo(base.x + side.x * w, base.y + side.y * w);
          ctx.quadraticCurveTo(mid.x + side.x * (bend + w / 2), mid.y + side.y * (bend + w / 2), tip.x, tip.y);
          ctx.quadraticCurveTo(mid.x + side.x * (bend - w), mid.y + side.y * (bend - w), base.x - side.x * w, base.y - side.y * w);
          ctx.closePath();
          ctx.fillStyle = hexToRgba(tokens.amber, chosen ? 0.6 : 0.38);
          ctx.fill();
          ctx.strokeStyle = hexToRgba(tokens.amber, 0.9);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      for (const s of STARS) {
        const tip = toPx(project(s.dec, lst - s.ra));
        const chosen = s.name === starName;
        ctx.fillStyle = chosen ? tokens.mint : tokens.textBright;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, u(chosen ? 4 : 2.6), 0, TAU);
        ctx.fill();
        if (chosen) drawFocusRing(ctx, tip.x, tip.y, u(9), tokens.mint, scale);
        else if (activeKey === "star") {
          drawFocusRing(ctx, tip.x, tip.y, u(7), tokens.textDim, scale);
        }
      }
      ctx.restore();

      // ---- Rule: from the pin through the Sun to the hour on the rim ----
      const sunAngle = (hours - 12) * 15;
      ctx.strokeStyle = focusClock ? tokens.cyan : hexToRgba(tokens.textBright, 0.55);
      ctx.lineWidth = u(focusClock ? 2.25 : 1.25);
      segment({ x: cx, y: cy }, polar(plateR + u(6), sunAngle));
      const point = polar(plateR + u(7), sunAngle);
      const [l, r] = [polar(plateR - u(3), sunAngle - 2.2), polar(plateR - u(3), sunAngle + 2.2)];
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      ctx.lineTo(l.x, l.y);
      ctx.lineTo(r.x, r.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(cx, cy, u(4), 0, TAU);
      ctx.fill();

      const sunPx = toPx(sunAt);
      ctx.fillStyle = tokens.amber;
      ctx.shadowColor = tokens.amber;
      ctx.shadowBlur = u(12);
      ctx.beginPath();
      ctx.arc(sunPx.x, sunPx.y, u(6), 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(1);
      ctx.stroke();
      if (activeKey === "sunAltitude") {
        drawFocusRing(ctx, sunPx.x, sunPx.y, u(12), tokens.amber, scale);
      }

      // ---- Names. Each takes the first free place beside its mark, or is left out ----
      const taken: Box[] = [
        { x: sunPx.x - u(7), y: sunPx.y - u(7), width: u(14), height: u(14) },
      ];
      const name = (
        text: string,
        at: { x: number; y: number },
        gap: number,
        color: string,
        must = false,
        font = tokens.fontHudSmall,
      ) => {
        ctx.font = font;
        const w = ctx.measureText(text).width + u(8);
        const h = u(16);
        const spots: Box[] = [
          { x: at.x + gap, y: at.y - h / 2, width: w, height: h },
          { x: at.x - gap - w, y: at.y - h / 2, width: w, height: h },
          { x: at.x - w / 2, y: at.y - gap - h, width: w, height: h },
          { x: at.x - w / 2, y: at.y + gap, width: w, height: h },
        ];
        const fits = (b: Box) =>
          [b.x, b.x + b.width].every((x) =>
            [b.y, b.y + b.height].every((y) => Math.hypot(x - cx, y - cy) < plateR),
          ) && !taken.some((other) => overlaps(b, other));
        const spot = spots.find(fits) ?? (must ? spots[at.x > cx ? 1 : 0] : undefined);
        if (!spot) return;
        taken.push(
          drawLabel(ctx, text, spot.x, spot.y + h / 2, {
            bounds,
            color,
            direction: "inherit",
            font,
            plate: hexToRgba(tokens.bg, 0.78),
            scale,
          }),
        );
      };
      const starPx = toPx(starAt);
      // Star names are catalogue names; the number is read off the plate.
      name(
        up ? `${t(`stars.${starName}`)} ${altitude.toFixed(0)}°` : t(`stars.${starName}`),
        starPx,
        u(11),
        tokens.mint,
        true,
        tokens.fontHud,
      );
      name(t("sun"), sunPx, u(9), tokens.amber);
      // Compass points where the horizon meets the meridian and the equator.
      const compass: [string, PlatePoint][] = [
        [t("east"), { x: -1, y: 0 }],
        [t("west"), { x: 1, y: 0 }],
        [t("north"), project(90 - latitude, 180)],
      ];
      for (const [text, p] of compass) {
        const at = toPx(p);
        name(text, { x: at.x, y: at.y + u(10) }, u(3), tokens.cyan);
      }
      name(t("south"), { x: cx, y: cy - plateR + u(6) }, u(5), tokens.cyan);
      for (const s of STARS) {
        if (s.name === starName) continue;
        const p = project(s.dec, lst - s.ra);
        const visible = altitudeOnPlate(p, latitude) >= 0;
        name(t(`stars.${s.name}`), toPx(p), u(5), visible ? tokens.textDim : tokens.textLabel);
      }
    },
  });

  // ---- Turning the rete by hand, and choosing a star by pointing at it ----
  const dragRef = useRef<{ angle: number } | null>(null);
  const angleOf = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    return { x, y, deg: (Math.atan2(x - cx, cy - y) * 180) / Math.PI };
  };
  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    const { x, y, deg } = angleOf(e);
    const { lst } = skyAt(hoursRef.current);
    const picked = STARS.find((s) => {
      const at = toPx(project(s.dec, lst - s.ra));
      return Math.hypot(x - at.x, y - at.y) < u(e.pointerType === "touch" ? 18 : 11);
    });
    if (picked) setStarName(picked.name);
    if (Math.hypot(x - cx, y - cy) > discR) return;
    dragRef.current = { angle: deg };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const { deg } = angleOf(e);
    const turn = ((deg - drag.angle + 540) % 360) - 180;
    drag.angle = deg;
    if (turn === 0) return;
    playback.pause();
    setHours(wrapHours(hoursRef.current + turn / 15));
  };
  const endDrag = () => {
    dragRef.current = null;
  };

  // ---- Readouts ----
  const hours = hoursRef.current;
  const { lst, sunAt, starAt } = skyAt(hours);
  const altitude = altitudeOnPlate(starAt, latitude);
  const { azimuth } = horizontal(star.dec, lst - star.ra, latitude);
  const sunAltitude = altitudeOnPlate(sunAt, latitude);
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(Date.UTC(2025, 0, day));
  // No minus sign on a value that rounds to zero.
  const degrees = (v: number) => `${v <= -0.05 ? "−" : ""}${Math.abs(v).toFixed(1)}°`;

  const { props: starLink } = useFigureLinkTarget("star", "scene");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            // Touch: a sideways drag turns the rete, an upright one scrolls the page.
            style={{ width, height, cursor: "grab", touchAction: "pan-y" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} note={t("turning")} noteKey="turning" />
          <SceneReadout
            items={[
              {
                label: t(`stars.${starName}`),
                value: degrees(altitude),
                color: "var(--color-mint)",
                guideKey: "altitude",
              },
              {
                label: t("visible"),
                value:
                  altitude < 0
                    ? t("belowHorizon")
                    : sunAltitude > -6
                      ? t("upInDaylight")
                      : `${t("up")}, ${azimuth.toFixed(0)}°`,
                guideKey: "visible",
              },
              {
                label: t("sunAltitude"),
                value: degrees(sunAltitude),
                color: "var(--color-amber)",
                guideKey: "sunAltitude",
              },
              { label: t("clock"), value: formatClock(hours), guideKey: "clock" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex items-center gap-3" {...starLink}>
            <label
              htmlFor={starId}
              className="text-sm text-[var(--color-fg-2)]"
            >
              {t("star")}
            </label>
            <select
              id={starId}
              value={starName}
              onChange={(e) => setStarName(e.target.value as StarName)}
              className="min-w-0 flex-1 rounded-[var(--radius-control)] border border-[var(--color-fg-4)] bg-transparent px-2 py-1.5 text-sm text-[var(--color-fg-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
            >
              {STARS.map((s) => (
                <option key={s.name} value={s.name} className="bg-[var(--color-bg-1)]">
                  {t(`stars.${s.name}`)}
                </option>
              ))}
            </select>
          </div>
          <SceneSlider
            label={t("time")}
            guideKey="time"
            value={hours}
            min={0}
            max={23.95}
            step={0.05}
            onChange={(h) => {
              playback.pause();
              setHours(h);
            }}
            display={formatClock(hours)}
          />
          <SceneSlider
            label={t("date")}
            guideKey="date"
            value={day}
            min={1}
            max={365}
            step={1}
            onChange={setDay}
            display={date}
          />
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={20}
            max={65}
            step={1}
            onChange={setLatitude}
            display={`${latitude}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
