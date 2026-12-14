"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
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
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  VEGA_DECLINATION,
  heldQuadrant,
  latitudeFromMeridian,
  meridianAltitude,
  plumbReading,
  scaleMark,
  type Point,
} from "@/lib/physics/quadrant";

const TARGETS = ["polaris", "sun", "vega"] as const;
type Target = (typeof TARGETS)[number];

/** Slider step, and how close the sights must be to count as lined up, degrees. */
const TILT_STEP = 0.5;
const SIGHT_TOLERANCE = 0.3;
/** Polaris is taken to stand exactly at the pole, the Sun to be on the equator. */
const DECLINATION: Record<Target, number> = { polaris: 90, sun: 0, vega: VEGA_DECLINATION };

const targetAltitude = (target: Target, latitude: number) =>
  target === "polaris" ? latitude : meridianAltitude(latitude, DECLINATION[target]);

export function QuadrantScene() {
  const t = useTranslations("scenes.quadrant");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draggingRef = useRef(false);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [tilt, setTilt] = useState(25);
  const [latitude, setLatitude] = useState(52);
  const [target, setTarget] = useState<Target>("polaris");

  const altitude = targetAltitude(target, latitude);
  const sighted = Math.abs(tilt - altitude) <= SIGHT_TOLERANCE;
  const held = heldQuadrant(tilt);
  const reading = plumbReading(held);
  const found =
    target === "polaris"
      ? reading
      : latitudeFromMeridian(reading, DECLINATION[target], latitude >= DECLINATION[target]);

  // ---- Layout: the eye, the sky's arc about it and the instrument ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // Wanted: room above the eye for the sky, and below it for the plumb bob.
  const INSTRUMENT = 0.62;
  const skyFromHeight = (height - u(30) - u(44)) / (1 + 1.2 * INSTRUMENT);
  const skyFromWidth = width - u(56) - u(34);
  const skyR = Math.max(u(120), Math.min(skyFromHeight, skyFromWidth));
  const R = skyR * INSTRUMENT;
  const eye = {
    x: Math.max(u(56), (width - skyR) / 2 - u(10)),
    y: Math.min(height - u(44) - R * 1.2, Math.max(u(30) + skyR, height * 0.5)),
  };
  const place = (p: Point) => ({ x: eye.x + p.x * R, y: eye.y - p.y * R });
  const onSky = (deg: number, r = skyR) => {
    const a = (deg * Math.PI) / 180;
    return { x: eye.x + r * Math.cos(a), y: eye.y - r * Math.sin(a) };
  };
  const corner = place(held.corner);
  const zeroEnd = place(held.zeroEnd);
  const star = onSky(altitude);
  const groundY = height - u(14);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (Math.hypot(px - star.x, py - star.y) < u(18)) return "target";
    const mark = place(scaleMark(tilt, reading));
    if (Math.hypot(px - mark.x, py - mark.y) < u(16)) return "altitude";
    if (Math.abs(px - corner.x) < u(8) && py > corner.y && py < mark.y + u(26)) return "altitude";
    if (Math.abs(Math.hypot(px - eye.x, py - eye.y) - skyR) < u(10) && py <= eye.y) return "place";
    const d = Math.hypot(px - corner.x, py - corner.y);
    if (d <= R + u(8)) return "tilt";
    return null;
  });
  const { activeKey } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const line = (a: Point, b: Point) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };
    const isSun = target === "sun";
    const bodyColor = isSun ? tokens.amber : tokens.textBright;

    // Sky: a soft quarter disc with a scale of altitude along its edge.
    const glow = ctx.createRadialGradient(eye.x, eye.y, 0, eye.x, eye.y, skyR);
    glow.addColorStop(0, hexToRgba(tokens.blue, 0));
    glow.addColorStop(1, hexToRgba(isSun ? tokens.amber : tokens.blue, 0.1));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.moveTo(eye.x, eye.y);
    ctx.arc(eye.x, eye.y, skyR, -Math.PI / 2, 0);
    ctx.fill();
    ctx.strokeStyle = activeKey === "place" ? tokens.cyan : tokens.gridHeavy;
    ctx.lineWidth = activeKey === "place" ? u(1.5) : 1;
    ctx.beginPath();
    ctx.arc(eye.x, eye.y, skyR, -Math.PI / 2, 0);
    ctx.stroke();
    ctx.lineWidth = 1;
    for (let a = 0; a <= 90; a += 10) {
      ctx.strokeStyle = tokens.axes;
      line(onSky(a), onSky(a, skyR + u(a % 30 === 0 ? 7 : 4)));
      // A number gives way to the star standing at it, and to the name of a high one.
      const clear = altitude < 60 ? u(20) / (skyR * 0.01745) : 21;
      if (a % 30 === 0 && Math.abs(a - altitude) >= clear) {
        const at = onSky(a, skyR + u(18));
        drawLabel(ctx, `${a}°`, at.x, at.y, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
          margin: 2,
        });
      }
    }

    // Horizon through the eye, and the ground.
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(3), u(4)]);
    line({ x: u(8), y: eye.y }, { x: eye.x + skyR, y: eye.y });
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    line({ x: u(8), y: groundY }, { x: width - u(8), y: groundY });

    // The observer. With the Sun the face is kept well below the line of the sights.
    const head = isSun
      ? { x: eye.x - u(26), y: eye.y + u(30) }
      : { x: eye.x - u(13), y: eye.y + u(2) };
    ctx.strokeStyle = tokens.textDim;
    ctx.fillStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(head.x, head.y, u(10), 0, Math.PI * 2);
    ctx.fill();
    const hip = { x: head.x - u(4), y: head.y + (groundY - head.y) * 0.55 };
    const shoulder = { x: head.x - u(1), y: head.y + u(18) };
    line({ x: head.x, y: head.y + u(10) }, hip);
    line(hip, { x: hip.x - u(9), y: groundY });
    line(hip, { x: hip.x + u(10), y: groundY });
    const grip = place({ x: held.corner.x * 0.3, y: held.corner.y * 0.3 });
    line(shoulder, grip);
    ctx.lineCap = "butt";

    // Line of sight, or the sunbeam coming the other way.
    const beam = onSky(tilt, skyR + u(4));
    ctx.strokeStyle = sighted ? (isSun ? tokens.amber : tokens.mint) : tokens.textMute;
    ctx.lineWidth = u(sighted ? 2 : 1.25);
    ctx.setLineDash([u(6), u(5)]);
    if (!isSun || sighted) line(corner, sighted ? star : beam);
    ctx.setLineDash([]);

    // The quarter disc.
    const start = Math.atan2(zeroEnd.y - corner.y, zeroEnd.x - corner.x);
    const end = start + Math.PI / 2;
    const focusTilt = activeKey === "tilt";
    ctx.beginPath();
    ctx.moveTo(corner.x, corner.y);
    ctx.arc(corner.x, corner.y, R, start, end);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.amber, 0.12);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(focusTilt ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
    ctx.beginPath();
    ctx.arc(corner.x, corner.y, R * 0.86, start, end);
    ctx.stroke();

    // Scale: every 5°, and every degree where there is room.
    const fine = R * 0.01745 >= u(3.2);
    ctx.strokeStyle = tokens.amber;
    for (let d = 0; d <= 90; d += fine ? 1 : 5) {
      const inner = d % 10 === 0 ? 0.86 : d % 5 === 0 ? 0.91 : 0.95;
      line(place(scaleMark(tilt, d, inner)), place(scaleMark(tilt, d)));
    }
    for (let d = 0; d <= 90; d += 30) {
      if (Math.abs(d - reading) < 9) continue; // the plumb line passes here
      const at = place(scaleMark(tilt, d === 0 ? 4 : d === 90 ? 85 : d, 0.76));
      drawLabel(ctx, String(d), at.x, at.y, {
        bounds,
        color: tokens.textDim,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }

    // Two sights standing on the edge.
    const a = (tilt * Math.PI) / 180;
    const normal = { x: -Math.sin(a), y: -Math.cos(a) };
    for (const f of [0.1, 0.92]) {
      const foot = place({ x: held.corner.x * f, y: held.corner.y * f });
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(4);
      line(
        { x: foot.x - normal.x * u(2), y: foot.y - normal.y * u(2) },
        { x: foot.x + normal.x * u(8), y: foot.y + normal.y * u(8) },
      );
      if (isSun && sighted && f < 0.5) {
        // The spot of light through the front sight, on the rear one.
        ctx.fillStyle = tokens.amber;
        ctx.shadowColor = tokens.amber;
        ctx.shadowBlur = u(10);
        ctx.beginPath();
        ctx.arc(foot.x, foot.y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Plumb line and the mark it crosses.
    const mark = place(scaleMark(tilt, reading));
    const focusPlumb = activeKey === "altitude" || activeKey === "latitude";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(focusPlumb ? 3 : 1.75);
    const bobY = corner.y + R * 1.1;
    line(corner, { x: corner.x, y: bobY });
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.moveTo(corner.x - u(5), bobY);
    ctx.lineTo(corner.x + u(5), bobY);
    ctx.lineTo(corner.x, bobY + u(13));
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, u(3.5), 0, Math.PI * 2);
    ctx.fill();
    if (focusPlumb) drawFocusRing(ctx, mark.x, mark.y, u(10), tokens.cyan, scale);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(corner.x, corner.y, u(3), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, `${reading.toFixed(1)}°`, mark.x + u(9), mark.y + u(8), {
      bounds,
      color: tokens.cyan,
      font: tokens.fontHud,
      plate: tokens.bg1,
      scale,
    });

    // The angle above the horizon, while it is asked about.
    if (activeKey === "altitude" || activeKey === "tilt") {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, skyR * 0.9, -a, 0);
      ctx.stroke();
    }

    // The body in the sky.
    ctx.fillStyle = bodyColor;
    ctx.shadowColor = bodyColor;
    ctx.shadowBlur = u(isSun ? 18 : 10);
    ctx.beginPath();
    if (isSun) ctx.arc(star.x, star.y, u(9), 0, Math.PI * 2);
    else {
      for (let i = 0; i < 8; i++) {
        const r = u(i % 2 === 0 ? 8 : 2.6);
        const b = (i * Math.PI) / 4;
        ctx.lineTo(star.x + r * Math.sin(b), star.y - r * Math.cos(b));
      }
      ctx.closePath();
    }
    ctx.fill();
    ctx.shadowBlur = 0;
    if (activeKey === "target" || activeKey === "sighted") {
      drawFocusRing(ctx, star.x, star.y, u(15), bodyColor, scale);
    }
    const low = altitude < 60;
    drawLabel(ctx, t(`name.${target}`), low ? star.x - u(14) : star.x + u(14), star.y - u(low ? 14 : 4), {
      bounds,
      color: tokens.textBright,
      align: low ? "right" : "left",
      direction: "inherit",
      font: tokens.fontHudLarge,
      plate: tokens.bg1,
      scale,
    });
  });

  // Dragging turns the sights towards the pointer; the slider does the same by keyboard.
  const pointAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - box.left - eye.x;
    const dy = eye.y - (e.clientY - box.top);
    const deg = (Math.atan2(dy, Math.max(dx, 0)) * 180) / Math.PI;
    setTilt(Math.min(90, Math.max(0, Math.round(deg / TILT_STEP) * TILT_STEP)));
  };

  const { props: targetLink } = useFigureLinkTarget("target", "scene");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            // Touch: a sideways drag turns the instrument, an upright one scrolls the page.
            style={{ width, height, cursor: "grab", touchAction: "pan-y" }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              if (e.pointerType !== "touch") pointAt(e);
            }}
            onPointerMove={(e) => draggingRef.current && pointAt(e)}
            onPointerUp={() => (draggingRef.current = false)}
            onPointerCancel={() => (draggingRef.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("altitude"),
                value: `${reading.toFixed(1)}°`,
                color: "var(--color-cyan)",
                guideKey: "altitude",
              },
              {
                label: t("sighted"),
                value: sighted ? t("yes") : t("no"),
                color: sighted ? "var(--color-mint)" : undefined,
                guideKey: "sighted",
              },
              {
                label: t("latitude"),
                value: sighted ? `${found.toFixed(1)}°` : "–",
                guideKey: "latitude",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("tilt")}
            guideKey="tilt"
            value={tilt}
            min={0}
            max={90}
            step={TILT_STEP}
            onChange={setTilt}
            display={`${tilt.toFixed(1)}°`}
          />
          <SceneSlider
            label={t("place")}
            guideKey="place"
            value={latitude}
            min={5}
            max={75}
            step={1}
            onChange={setLatitude}
            display={`${latitude}°`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...targetLink}>
            {TARGETS.map((key) => (
              <Button key={key} active={target === key} onClick={() => setTarget(key)}>
                {t(key)}
              </Button>
            ))}
            <Button
              onClick={() => setTilt(Math.round(altitude / TILT_STEP) * TILT_STEP)}
              disabled={sighted}
            >
              {t("lineUp")}
            </Button>
          </div>
          <p className="text-xs text-[var(--color-fg-2)]">{t(`note.${target}`)}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
