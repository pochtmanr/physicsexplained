"use client";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { BRIDGE_T, PULSE_V, bridgeCameraRadius, kruskalRadius, outsideX, pulseEnd, throatRadius } from "./bridge";
import { LIGHT_MS, matter, profile, tideG, tunnelHalf, type Shape } from "./physics";
import type { Scene } from "./story";
import styles from "./side-panel.module.css";

/** Called with the scene of every frame; graphs move their markers without React. */
export type FrameListeners = RefObject<Set<(scene: Scene) => void>>;

const W = 300;
const H = 150;
const PAD = { left: 30, right: 10, top: 12, bottom: 22 };
const INNER = { w: W - PAD.left - PAD.right, h: H - PAD.top - PAD.bottom };

function useFrameScene(listeners: FrameListeners, onFrame: (scene: Scene) => void) {
  const latest = useRef(onFrame);
  latest.current = onFrame;
  useEffect(() => {
    const set = listeners.current;
    const listener = (scene: Scene) => latest.current(scene);
    set.add(listener);
    return () => {
      set.delete(listener);
    };
  }, [listeners]);
}

const toPath = (points: readonly (readonly [number, number])[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join("");

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

interface Series {
  color: string;
  label: string;
  value: (x: number) => number;
  dashed?: boolean;
}

/** Lines over the place l, with a dot on the first one where the traveller is. */
function LineGraph({
  title,
  series,
  reach,
  range,
  ticks,
  guide,
  listeners,
  xLabel,
}: {
  title: string;
  series: Series[];
  reach: number;
  range: [number, number];
  ticks: { at: number; label: string }[];
  guide?: { at: number; label: string };
  listeners: FrameListeners;
  xLabel: string;
}) {
  const dot = useRef<SVGCircleElement>(null);
  const x = (l: number) => PAD.left + ((l + reach) / (2 * reach)) * INNER.w;
  const y = (v: number) => PAD.top + (1 - (clamp(v, range[0], range[1]) - range[0]) / (range[1] - range[0])) * INNER.h;
  const paths = series.map((s) => {
    const points: [number, number][] = [];
    for (let i = 0; i <= 320; i++) {
      const l = -reach + (2 * reach * i) / 320;
      points.push([x(l), y(s.value(l))]);
    }
    return toPath(points);
  });
  useFrameScene(listeners, (scene) => {
    const l = clamp(scene.l, -reach, reach);
    dot.current?.setAttribute("cx", x(l).toFixed(1));
    dot.current?.setAttribute("cy", y(series[0].value(l)).toFixed(1));
  });
  return (
    <figure className={styles.graph}>
      <figcaption className={styles.graphTitle}>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="block h-auto w-full" direction="ltr">
        {ticks.map((tick) => (
          <g key={tick.label + tick.at}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(tick.at)} y2={y(tick.at)} className={styles.gridLine} />
            <text x={PAD.left - 5} y={y(tick.at) + 3} textAnchor="end" className={styles.tick}>{tick.label}</text>
          </g>
        ))}
        <line x1={x(0)} x2={x(0)} y1={PAD.top} y2={H - PAD.bottom} className={styles.gridLine} />
        {guide ? (
          <g>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(guide.at)} y2={y(guide.at)} className={styles.guideLine} />
            <text x={W - PAD.right - 2} y={y(guide.at) - 4} textAnchor="end" className={styles.guideText}>{guide.label}</text>
          </g>
        ) : null}
        {paths.map((d, i) => (
          <path key={series[i].label} d={d} fill="none" stroke={series[i].color} strokeWidth={1.6} strokeDasharray={series[i].dashed ? "4 3" : undefined} />
        ))}
        <circle ref={dot} r={4} cx={-20} fill="var(--color-fg-0)" stroke={series[0].color} strokeWidth={2} />
        <text x={W - PAD.right} y={H - 7} textAnchor="end" className={styles.tick}>{xLabel}</text>
      </svg>
      {series.length > 1 ? (
        <ul className={styles.keys}>
          {series.map((s) => (
            <li key={s.label}>
              <span style={{ background: s.color }} aria-hidden="true" />
              {s.label}
            </li>
          ))}
        </ul>
      ) : null}
    </figure>
  );
}

export interface GraphLabels {
  profile: string;
  matter: string;
  energy: string;
  pressure: string;
  sum: string;
  tide: string;
  oneG: string;
  place: string;
  kruskal: string;
  ours: string;
  other: string;
  singularity: string;
  pulse: string;
  you: string;
  throat: string;
  clock: string;
}

const trim = (v: number) => (Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1));

export function ShapeGraphs({ shape, throat, beta, labels, listeners }: { shape: Shape; throat: number; beta: number; labels: GraphLabels; listeners: FrameListeners }) {
  const a = tunnelHalf(shape);
  const near = a + (shape.kind === "ellis" ? 3 : clamp(shape.width * 4, 0.3, 4));
  const lows = useMemo(() => {
    let low = -1;
    let high = 0;
    let tide = 0;
    for (let i = 0; i <= 400; i++) {
      const l = (near * i) / 400;
      const m = matter(shape, l);
      low = Math.min(low, m.energy, m.sum);
      high = Math.max(high, m.energy);
      tide = Math.max(tide, tideG(shape, l, beta, throat));
    }
    return { low, high, tide };
  }, [shape, near, beta, throat]);
  const top = Math.ceil(Math.log10(Math.max(1e-30, lows.tide)) + 0.2);
  const log = (l: number) => Math.log10(Math.max(1e-40, tideG(shape, l, beta, throat)));
  const guideShown = top > 0 && top - 5 < 0;
  return (
    <>
      <LineGraph
        title={labels.profile}
        listeners={listeners}
        xLabel={labels.place}
        reach={a + 6}
        range={[0, 8]}
        ticks={[0, 1, 4, 8].map((at) => ({ at, label: String(at) }))}
        series={[{ color: "var(--color-cyan)", label: labels.profile, value: (l) => profile(shape, l).r }]}
      />
      <LineGraph
        title={labels.matter}
        listeners={listeners}
        xLabel={labels.place}
        reach={near}
        range={[lows.low * 1.05, Math.max(0.4, lows.high * 1.05, -lows.low * 0.08)]}
        ticks={[{ at: 0, label: "0" }, { at: lows.low, label: trim(lows.low) }]}
        series={[
          { color: "var(--color-magenta)", label: labels.sum, value: (l) => matter(shape, l).sum },
          { color: "var(--color-amber)", label: labels.energy, value: (l) => matter(shape, l).energy },
          { color: "var(--color-cyan)", label: labels.pressure, value: (l) => matter(shape, l).pressure, dashed: true },
        ]}
      />
      <LineGraph
        title={labels.tide}
        listeners={listeners}
        xLabel={labels.place}
        reach={near}
        range={[top - 5, top]}
        ticks={[top - 5, top - 3, top - 1].map((at) => ({ at, label: `1e${at}` }))}
        guide={guideShown ? { at: 0, label: labels.oneG } : undefined}
        series={[{ color: "var(--color-amber)", label: labels.tide, value: log }]}
      />
    </>
  );
}

const K = 2.1;
const SIZE = 300;
const kx = (X: number) => SIZE / 2 + (X / K) * (SIZE / 2);
const ky = (T: number) => SIZE / 2 - (T / K) * (SIZE / 2);

/** Kruskal's map: time up, space across, light at 45°. */
export function BridgeGraphs({ labels, listeners }: { labels: GraphLabels; listeners: FrameListeners }) {
  const now = useRef<SVGLineElement>(null);
  const light = useRef<SVGLineElement>(null);
  const photon = useRef<SVGCircleElement>(null);
  const you = useRef<SVGCircleElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const curve = (r: number, sign: number, side: boolean) => {
    const k = (r - 1) * Math.exp(r);
    const points: [number, number][] = [];
    for (let i = -60; i <= 60; i++) {
      const u = (i / 60) * K;
      const v = sign * Math.sqrt(Math.max(0, side ? k + u * u : -k + u * u));
      if (Math.abs(v) <= K * 1.05) points.push(side ? [kx(v), ky(u)] : [kx(u), ky(v)]);
    }
    return toPath(points);
  };
  const end = pulseEnd();
  const gx = (T: number) => PAD.left + ((T - BRIDGE_T[0]) / (BRIDGE_T[1] - BRIDGE_T[0])) * INNER.w;
  const gy = (r: number) => PAD.top + (1 - r / 1.1) * INNER.h;
  const throatPath = useMemo(() => {
    const points: [number, number][] = [];
    for (let i = 0; i <= 240; i++) {
      const T = BRIDGE_T[0] + ((BRIDGE_T[1] - BRIDGE_T[0]) * i) / 240;
      points.push([gx(T), gy(throatRadius(T))]);
    }
    return toPath(points);
  }, []);
  useFrameScene(listeners, (scene) => {
    const T = scene.time;
    now.current?.setAttribute("y1", ky(T).toFixed(1));
    now.current?.setAttribute("y2", ky(T).toFixed(1));
    const t = Math.min(T, end.T);
    const shown = scene.pulse > 0.05 ? "1" : "0";
    const from = BRIDGE_T[0];
    light.current?.setAttribute("x2", kx(PULSE_V - t).toFixed(1));
    light.current?.setAttribute("y2", ky(t).toFixed(1));
    light.current?.setAttribute("x1", kx(PULSE_V - from).toFixed(1));
    light.current?.setAttribute("y1", ky(from).toFixed(1));
    light.current?.setAttribute("opacity", shown);
    photon.current?.setAttribute("cx", kx(PULSE_V - t).toFixed(1));
    photon.current?.setAttribute("cy", ky(t).toFixed(1));
    photon.current?.setAttribute("opacity", kruskalRadius(t, PULSE_V - t) > 0.02 ? shown : "0");
    const X = outsideX(bridgeCameraRadius(scene.l), T);
    you.current?.setAttribute("cx", kx(Math.min(K * 0.97, X)).toFixed(1));
    you.current?.setAttribute("cy", ky(T).toFixed(1));
    dot.current?.setAttribute("cx", gx(T).toFixed(1));
    dot.current?.setAttribute("cy", gy(throatRadius(T)).toFixed(1));
  });
  return (
    <>
      <figure className={styles.graph}>
        <figcaption className={styles.graphTitle}>{labels.kruskal}</figcaption>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={labels.kruskal} className="block h-auto w-full" direction="ltr">
          <path d={`${curve(0, 1, false)}L${SIZE},0L0,0Z`} fill="var(--color-magenta)" opacity={0.12} />
          <path d={`${curve(0, -1, false)}L${SIZE},${SIZE}L0,${SIZE}Z`} fill="var(--color-magenta)" opacity={0.12} />
          {[1.3, 1.6, 1.9].flatMap((r) => [1, -1].map((s) => <path key={`${r}${s}`} d={curve(r, s, true)} className={styles.gridLine} fill="none" />))}
          {[0.6, 0.85].flatMap((r) => [1, -1].map((s) => <path key={`${r}${s}`} d={curve(r, s, false)} className={styles.gridLine} fill="none" />))}
          <line x1={0} y1={SIZE} x2={SIZE} y2={0} stroke="var(--color-fg-2)" strokeWidth={1} strokeDasharray="4 3" />
          <line x1={0} y1={0} x2={SIZE} y2={SIZE} stroke="var(--color-fg-2)" strokeWidth={1} strokeDasharray="4 3" />
          <path d={curve(0, 1, false)} fill="none" stroke="var(--color-magenta)" strokeWidth={2} />
          <path d={curve(0, -1, false)} fill="none" stroke="var(--color-magenta)" strokeWidth={2} />
          <line ref={now} x1={0} x2={SIZE} y1={-9} y2={-9} stroke="var(--color-cyan)" strokeWidth={1.5} />
          <line ref={light} stroke="var(--color-amber)" strokeWidth={2} opacity={0} />
          <circle ref={photon} r={4} fill="var(--color-amber)" opacity={0} />
          <circle ref={you} r={4} cx={-20} fill="var(--color-fg-0)" />
          <text x={SIZE / 2} y={24} textAnchor="middle" className={styles.regionText}>{labels.singularity}</text>
          <text x={SIZE - 8} y={SIZE / 2 + 22} textAnchor="end" className={styles.regionText}>{labels.ours}</text>
          <text x={8} y={SIZE / 2 + 22} className={styles.regionText}>{labels.other}</text>
        </svg>
        <ul className={styles.keys}>
          <li><span style={{ background: "var(--color-amber)" }} aria-hidden="true" />{labels.pulse}</li>
          <li><span style={{ background: "var(--color-fg-0)" }} aria-hidden="true" />{labels.you}</li>
        </ul>
      </figure>
      <figure className={styles.graph}>
        <figcaption className={styles.graphTitle}>{labels.throat}</figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={labels.throat} className="block h-auto w-full" direction="ltr">
          {[0, 0.5, 1].map((r) => (
            <g key={r}>
              <line x1={PAD.left} x2={W - PAD.right} y1={gy(r)} y2={gy(r)} className={styles.gridLine} />
              <text x={PAD.left - 5} y={gy(r) + 3} textAnchor="end" className={styles.tick}>{r}</text>
            </g>
          ))}
          <path d={throatPath} fill="none" stroke="var(--color-cyan)" strokeWidth={1.6} />
          <circle ref={dot} r={4} cx={-20} fill="var(--color-fg-0)" stroke="var(--color-cyan)" strokeWidth={2} />
          <text x={W - PAD.right} y={H - 7} textAnchor="end" className={styles.tick}>{labels.clock}</text>
        </svg>
      </figure>
    </>
  );
}

export const betaOf = (kms: number) => (kms * 1000) / LIGHT_MS;
