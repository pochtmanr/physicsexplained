/** Free exploring: what the reader has set, and the picture easing towards it. */
import { CAMERA_OUT } from "./physics";
import { LIMITS, type ViewId, type WormholeState } from "./schema";
import { REST, type Numbers, type Scene } from "./story";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Farthest place from the middle the traveller can go, on either side. */
export const placeEnd = (s: Pick<WormholeState, "length">) => CAMERA_OUT + s.length / 2;

/** The three places a trip can go to. */
export type Stop = "ours" | "throat" | "other";
export const STOPS: readonly Stop[] = ["ours", "throat", "other"];
/** How far from the mouth a trip ends: where the reader started. */
const STOP_OUT = 6;

const tunnel = (s: Pick<WormholeState, "length">) => s.length / 2;

export const stopPlace = (s: Pick<WormholeState, "length">, stop: Stop) =>
  stop === "throat" ? 0 : (stop === "ours" ? 1 : -1) * (STOP_OUT + tunnel(s));

/** Which of the three the traveller is at now. Anywhere in the tunnel is the throat. */
export function stopAt(s: Pick<WormholeState, "length" | "l">): Stop {
  if (s.l > tunnel(s) + 0.05) return "ours";
  return s.l < -tunnel(s) - 0.05 ? "other" : "throat";
}

/**
 * The place after a step: forward (below 0) is the way the traveller looks,
 * whichever side they are on, so steps forward lead in, through and out. Near
 * the throat the steps are smaller; they are not rounded, or a slow scroll
 * would stand still there.
 */
export function walk(state: WormholeState, lookYaw: number, amount: number): number {
  const ahead = Math.cos(lookYaw) >= 0 ? 1 : -1;
  const l = state.l + ahead * amount * (0.4 + Math.abs(state.l));
  const end = placeEnd(state);
  return clamp(l, -end, end);
}

/** The turn of the head that faces the mouth from this place, nearest to `from`. */
export function facing(l: number, from: number): number {
  const target = l < 0 ? Math.PI : 0;
  return target + Math.round((from - target) / (2 * Math.PI)) * 2 * Math.PI;
}

/** Whether the mouth is behind the traveller. */
export const isAway = (l: number, lookYaw: number) => Math.cos(lookYaw) * (l < 0 ? -1 : 1) < -0.2;

/** Keeps settings that depend on each other possible. */
export function fit(state: WormholeState): WormholeState {
  const end = placeEnd(state);
  return { ...state, l: clamp(state.l, -end, end) };
}

/** The camera of each view, which is not part of the address. */
export type Aim = Pick<
  Numbers,
  "yaw" | "elevation" | "lookYaw" | "lookPitch" | "shapeYaw" | "shapeTilt" | "shapeAway" | "outYaw" | "outTilt" | "outAway" | "fov"
>;

export const DEFAULT_AIM: Aim = {
  yaw: REST.yaw,
  elevation: REST.elevation,
  lookYaw: 0,
  lookPitch: 0,
  shapeYaw: REST.shapeYaw,
  shapeTilt: REST.shapeTilt,
  shapeAway: REST.shapeAway,
  outYaw: REST.outYaw,
  outTilt: REST.outTilt,
  outAway: REST.outAway,
  fov: 55,
};

const AIM_FIELDS = Object.keys(DEFAULT_AIM) as (keyof Aim)[];
const FIELDS = Object.keys(REST) as (keyof Numbers)[];

export const secondOf = (view: ViewId): ViewId => (view === "eye" ? "shape" : "eye");
/** The view that fills the screen. */
export const seenView = (s: Scene): ViewId => (s.grow > 0.5 ? s.second : s.main);

/** Where exploring takes over from the story. */
export function fromStory(scene: Scene, state: WormholeState): { state: WormholeState; aim: Aim } {
  return {
    state: fit({
      ...state,
      mode: "explore",
      l: Math.round(scene.l * 100) / 100,
      length: clamp(Math.round(scene.a * 200) / 100, LIMITS.length.min, LIMITS.length.max),
      width: clamp(Math.round(scene.width * 100) / 100, LIMITS.width.min, LIMITS.width.max),
      view: seenView(scene),
      grid: scene.grid > 0.5,
      rings: scene.rings > 0.5,
      markers: scene.markers > 0.5,
      exotic: scene.exotic > 0.5,
    }),
    aim: Object.fromEntries(AIM_FIELDS.map((f) => [f, scene[f]])) as unknown as Aim,
  };
}

/** The numbers the settings ask for. */
function goal(state: WormholeState, aim: Aim): Numbers {
  const on = (flag: boolean) => (flag ? 1 : 0);
  return {
    ...REST,
    ...aim,
    a: state.length / 2,
    width: state.width,
    l: state.l,
    grid: on(state.grid),
    rings: on(state.rings),
    markers: on(state.markers),
    rays: on(state.rays),
    spread: 1,
    images: on(state.rays && state.markers),
    exotic: on(state.exotic),
  };
}

const smooth = (x: number) => x * x * (3 - 2 * x);
const SWAP_SECONDS = 0.7;

/** Eases one picture into the next, so no setting makes it jump. */
export class Explorer {
  private scene: Scene | null = null;
  private swap = 0;

  /** Starts from a picture already on the screen. */
  take(scene: Scene) {
    const view = seenView(scene);
    this.scene = { ...scene, main: view, second: secondOf(view), grow: 0, inset: view === scene.main ? scene.inset : 0 };
    this.swap = 0;
  }

  step(state: WormholeState, aim: Aim, dt: number, still: boolean): Scene {
    const want = goal(state, aim);
    if (!this.scene) {
      this.scene = { ...want, kind: "film", main: state.view, second: secondOf(state.view), grow: 0, inset: state.inset ? 1 : 0 };
      return this.scene;
    }
    const s = this.scene;
    const near = (from: number, to: number, rate: number) => (still ? to : to + (from - to) * Math.exp(-rate * dt));
    for (const f of FIELDS) {
      if (f === "light" || f === "grow" || f === "inset") continue;
      if (f === "width" || f === "shapeAway" || f === "outAway") s[f] = Math.exp(near(Math.log(s[f]), Math.log(want[f]), 8));
      else s[f] = near(s[f], want[f], 10);
    }
    s.light = still ? 1 : Math.min(1, s.light + dt * 4);

    if (s.main !== state.view) {
      if (s.second !== state.view) {
        s.second = state.view;
        s.inset = 0;
        this.swap = 0;
      }
      this.swap = still ? 1 : Math.min(1, this.swap + dt / SWAP_SECONDS);
      s.grow = smooth(this.swap);
      if (this.swap >= 1) {
        s.main = state.view;
        s.second = secondOf(state.view);
        s.grow = 0;
        s.inset = 0;
        this.swap = 0;
      }
    } else {
      // The reader changed their mind half way.
      if (this.swap > 0) this.swap = still ? 0 : Math.max(0, this.swap - dt / SWAP_SECONDS);
      s.grow = smooth(this.swap);
      if (this.swap === 0 && s.second !== secondOf(state.view)) {
        s.second = secondOf(state.view);
        s.inset = 0;
      }
      s.inset = near(s.inset, state.inset ? 1 : 0, 7);
    }
    return s;
  }
}
