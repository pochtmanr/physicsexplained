import { useId, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import styles from "./device-mockups.module.css";

/**
 * One screen per device: Home on iPhone, a topic on iPad, a playground on the
 * unfolded iPhone Duo. Raw captures (no App Store headlines), converted from
 * ios/fastlane/screenshot-studio/assets/shots/en-US.
 */
export const APP_SHOTS = {
  iphone: { src: "/images/app/iphone-home.avif", width: 780, height: 1688 },
  ipad: { src: "/images/app/ipad-topic.avif", width: 1600, height: 1112 },
  duo: { src: "/images/app/duo-playground.webp", width: 1200, height: 851 },
} as const;

export type AppDevice = keyof typeof APP_SHOTS;

interface FrameProps {
  alt: string;
  /** The `sizes` hint for the image: how wide the device is drawn. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

// The iPhone frame of the screenshot studio (render.mjs), in the units of its
// 410 × 850 drawing: a metal band, a black bezel and the Dynamic Island.
const BAND = { x: 1.4, y: 0.8, width: 407.4, height: 848.4, rx: 62 };
const BODY = { x: 5.8, y: 5.5, width: 396.8, height: 838.7, rx: 57 };
const HOLE = { x: 15.9, y: 15.7, width: 376, height: 817.8, rx: 50 };
const ISLAND = { x: 145.4, y: 26, width: 116.9, height: 34.6, rx: 17.3 };
const TICKS: ReadonlyArray<readonly [number, number, number, number]> = [
  [81, 0, 4.5, 6],
  [325.5, 844, 4.5, 6],
  [0, 82, 6, 4.5],
  [0, 762, 6, 4.5],
  [404, 83, 6, 4.5],
  [404, 764, 6, 4.5],
];

export function IphoneFrame({ alt, sizes, priority, className }: FrameProps) {
  const id = useId();
  const shot = APP_SHOTS.iphone;
  return (
    <div dir="ltr" className={clsx(styles.iphone, styles.shadow, className)}>
      <div className={styles.iphoneScreen}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={alt} sizes={sizes} priority={priority} />
      </div>
      <svg
        aria-hidden="true"
        className={styles.iphoneFrame}
        viewBox="0 0 410 850"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2E2F33" />
            <stop offset=".5" stopColor="#1D1E21" />
            <stop offset="1" stopColor="#303135" />
          </linearGradient>
          <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="410" height="850">
            <rect width="410" height="850" fill="#fff" />
            <rect {...HOLE} fill="#000" />
          </mask>
          <clipPath id={`${id}-shape`}>
            <rect {...BAND} />
          </clipPath>
        </defs>
        <g mask={`url(#${id}-cut)`}>
          <rect {...BAND} fill={`url(#${id}-band)`} />
          <rect x="2.2" y="1.6" width="405.8" height="846.8" rx="61.2" fill="none" stroke="#4A4C51" strokeWidth="1.4" />
          <g clipPath={`url(#${id}-shape)`}>
            {TICKS.map(([x, y, width, height]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} fill="#0C0C0E" />
            ))}
          </g>
          <rect {...BODY} fill="#050505" />
        </g>
        <rect {...ISLAND} fill="#000" />
      </svg>
    </div>
  );
}

export function IpadFrame({ alt, sizes, priority, className }: FrameProps) {
  const shot = APP_SHOTS.ipad;
  return (
    <div dir="ltr" className={clsx(styles.ipad, styles.shadow, className)}>
      <div className={styles.ipadScreen}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={alt} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

export function DuoShot({ alt, sizes, priority, className }: FrameProps) {
  const shot = APP_SHOTS.duo;
  return (
    <Image
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className={clsx(styles.duo, styles.shadow, className)}
    />
  );
}

/**
 * Where the line pattern sits behind one stage: zoomed in, turned and shifted.
 * Worked out from the seed, so every stage differs but a given one never
 * changes between the server's render and the next.
 */
function flowPlacement(seed: string): CSSProperties {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  return {
    "--flow-zoom": `${Math.round(240 + next() * 120)}%`,
    "--flow-turn": `${Math.round(next() * 360)}deg`,
    "--flow-x": `${Math.round((next() - 0.5) * 24)}%`,
    "--flow-y": `${Math.round((next() - 0.5) * 24)}%`,
  } as CSSProperties;
}

interface StageProps {
  /** Any stable name; it decides how the line pattern is zoomed, turned and shifted. */
  seed: string;
  className?: string;
  children: ReactNode;
}

/** A sunken area for a device, with the flow lines of the store screenshots behind. */
export function DeviceStage({ seed, className, children }: StageProps) {
  return (
    <div className={clsx(styles.stage, className)}>
      <span aria-hidden="true" className={styles.flow} style={flowPlacement(seed)} />
      {children}
    </div>
  );
}

interface TrioProps {
  alts: Record<AppDevice, string>;
  /** How wide the whole group is drawn, in `vw`: below `lg`, and from it. */
  width: { base: number; lg: number };
  priority?: boolean;
  /**
   * For a low stage: the three stand closer together, drawn wider than the
   * stage and pinned to its top, so the stage cuts off their feet.
   */
  cropped?: boolean;
  className?: string;
}

/** iPad behind, iPhone and the unfolded iPhone Duo in front: one app on three screens. */
export function DeviceTrio({ alts, width, priority, cropped, className }: TrioProps) {
  const sizes = (share: number) =>
    `(min-width: 1024px) ${Math.round(width.lg * share)}vw, ${Math.round(width.base * share)}vw`;
  return (
    <div dir="ltr" className={clsx(styles.trio, cropped && styles.trioCropped, className)}>
      <div className={styles.trioIpad}>
        <IpadFrame alt={alts.ipad} sizes={sizes(0.74)} priority={priority} />
      </div>
      <div className={styles.trioIphone}>
        <IphoneFrame alt={alts.iphone} sizes={sizes(0.19)} />
      </div>
      <div className={styles.trioDuo}>
        <DuoShot alt={alts.duo} sizes={sizes(0.44)} />
      </div>
    </div>
  );
}
