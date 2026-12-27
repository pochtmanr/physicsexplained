"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLocale, useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { usePanelOpen } from "@/components/playgrounds/_panel";
import { PlaygroundLoading } from "@/components/playgrounds/_panel/playground-loading";
import { AdaptiveResolution } from "@/components/playgrounds/black-hole/black-hole-scene";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { BRIDGE_T } from "./bridge";
import { MAX_ELEVATION } from "./camera";
import { Controls } from "./controls";
import { Button } from "@/components/ui/button";
import { Eye } from "@/components/ui/icons";
import { DEFAULT_AIM, Explorer, facing, fit, fromStory, isAway, secondOf, seenView, stopAt, stopPlace, walk, type Aim, type Stop } from "./explore";
import type { FrameListeners } from "./graphs";
import type { WormholeKind } from "./physics";
import { wormholeSchema, type WormholeState } from "./schema";
import { SidePanel, type DragMode } from "./side-panel";
import { Stage, type Layout } from "./stage";
import { CHAPTERS, captionAlpha, captionAt, storyScene, type Scene } from "./story";
import { StoryPlayer } from "./story-player";
import { WhereNote } from "./where-note";
import styles from "./wormhole.module.css";

const INFO_OPEN_KEY = "play.wormhole.infoOpen";
/** On a slow connection, or without WebGL, the loader still has to go. */
const LOADER_TIMEOUT_MS = 8000;
/** Throat radii a second on the way through. */
const FLIGHT_SPEED = 1.1;
/** Kruskal time a second after light is sent into the bridge. */
const BRIDGE_SPEED = 0.24;
/** Radians a second when the traveller turns round. */
const TURN_SPEED = 2.4;
/** How often a moving value is written back to the controls. */
const WRITE_EVERY = 0.12;
/** Wide enough for the side card to stand beside the picture. */
const WIDE = 768;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** The place of the inset and of the picture's middle, for this size and this chrome. */
function layoutFor(width: number, height: number, rtl: boolean, sideWidth: number, footHeight: number): Layout {
  const margin = width < WIDE ? 10 : 16;
  const w = clamp(width * (height > width ? 0.42 : 0.3), 110, 380);
  const h = w * 0.62;
  return {
    width,
    height,
    inset: { x: rtl ? margin : width - margin - w, y: margin, width: w, height: h },
    shift: [((rtl ? -1 : 1) * sideWidth) / Math.max(1, width), (0.7 * footHeight) / Math.max(1, height)],
  };
}

type Tick = (stage: Stage, width: number, height: number, delta: number) => void;

/** Takes over drawing from the canvas: one call a frame. */
function Drawing({ tick, onProgress, onReady }: { tick: RefObject<Tick>; onProgress: (progress: number) => void; onReady: () => void }) {
  const gl = useThree((s) => s.gl);
  const stage = useRef<Stage | null>(null);
  const frames = useRef(0);
  useEffect(
    () => () => {
      stage.current?.dispose();
      stage.current = null;
    },
    [gl],
  );
  // A priority above 0 turns the canvas's own render off.
  useFrame(({ size }, delta) => {
    stage.current ??= new Stage(gl, onProgress);
    tick.current(stage.current, size.width, size.height, Math.min(delta, 0.1));
    // The first picture people see already has its images.
    if (stage.current.images.settled) frames.current += 1;
    if (frames.current === 2) onReady();
  }, 1);
  return null;
}

export function WormholePlayground() {
  const [state, setState, resetUrlState] = usePlaygroundState(wormholeSchema, "short");
  const t = useTranslations("play.wormhole");
  const rtl = useLocale() === "he";
  const reduced = useReducedMotion();
  const story = state.mode === "story";

  const [drawn, setDrawn] = useState(false);
  const [progress, setProgress] = useState(0);
  /** The same as `drawn`, for the frame loop: nothing moves behind the loader. */
  const open = useRef(false);
  const reveal = useRef(() => {
    open.current = true;
    setDrawn(true);
  });
  useEffect(() => {
    const timer = setTimeout(reveal.current, LOADER_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  /** The story plays, or the trip is under way. */
  const [playing, setPlaying] = useState(story);
  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);
  const [finished, setFinished] = useState(false);
  const [caption, setCaption] = useState(-1);
  const [dragMode, setDragMode] = useState<DragMode>("orbit");
  const [clean, setClean] = useState(false);
  /** The mouth is behind the traveller. */
  const [away, setAway] = useState(false);

  const host = useRef<HTMLDivElement>(null);
  const insetButton = useRef<HTMLButtonElement>(null);
  const captionLine = useRef<HTMLParagraphElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const listeners: FrameListeners = useRef(new Set<(scene: Scene) => void>());

  /** The newest settings, also between two renders. */
  const latest = useRef(state);
  useEffect(() => {
    latest.current = state;
  }, [state]);
  const update = (next: Partial<WormholeState>) => {
    latest.current = fit({ ...latest.current, ...next });
    setState(latest.current);
  };

  const seconds = useRef(0);
  const clock = useRef(0);
  const written = useRef(0);
  const scene = useRef<Scene>(storyScene(state.chapter, 0));
  const explorer = useRef(new Explorer());
  const aim = useRef<Aim>({ ...DEFAULT_AIM });
  /** Where the trip goes. */
  const target = useRef<Stop>("other");
  /** The turn of the head under way. */
  const turning = useRef<number | null>(null);
  const [sent, setSent] = useState(false);
  /** A look round during the story; it goes back by itself. */
  const nudge = useRef({ yaw: 0, tilt: 0 });
  const shift = useRef<[number, number] | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef(0);

  // A link or the back button can change the chapter from outside.
  const chapterSeen = useRef(state.chapter);
  useEffect(() => {
    if (chapterSeen.current === state.chapter) return;
    chapterSeen.current = state.chapter;
    seconds.current = 0;
  }, [state.chapter]);

  function goToChapter(chapter: number, play = !reduced) {
    chapterSeen.current = chapter;
    seconds.current = 0;
    nudge.current = { yaw: 0, tilt: 0 };
    setFinished(false);
    setCaption(-1);
    setPlaying(play);
    // The story sets the picture itself; only the reader's own numbers stay.
    const { throat, speed, inset, rays } = latest.current;
    update({ ...wormholeSchema.parse({}), throat, speed, inset, rays, mode: "story", chapter });
  }

  function leaveStory() {
    const taken = fromStory(scene.current, latest.current);
    aim.current = taken.aim;
    explorer.current.take(scene.current);
    turning.current = null;
    setPlaying(false);
    setSent(scene.current.pulse > 0.5);
    update(taken.state);
  }

  /** Flies to one of the three places, looking the way it goes. */
  function flyTo(stop: Stop) {
    const now = latest.current;
    const place = stopPlace(now, stop);
    if (now.kind === "bridge" || Math.abs(place - now.l) < 0.01) return;
    target.current = stop;
    const { lookYaw } = aim.current;
    turning.current = facing(place < now.l ? 1 : -1, lookYaw);
    aim.current.lookPitch = 0;
    setPlaying(true);
  }

  function turnRound() {
    const { lookYaw } = aim.current;
    const { l } = latest.current;
    turning.current = isAway(l, lookYaw) ? facing(l, lookYaw) : facing(l, lookYaw) + Math.PI;
    aim.current.lookPitch = 0;
  }

  function run() {
    if (playing) {
      setPlaying(false);
      turning.current = null;
      return;
    }
    const now = latest.current;
    if (now.kind === "bridge") {
      if (!sent || now.time >= BRIDGE_T[1] - 0.02) update({ time: BRIDGE_T[0] });
      setSent(true);
      setPlaying(true);
      return;
    }
    // Carry on where the trip was going; from an end, to the other end.
    const at = stopAt(now);
    flyTo(at === "ours" ? "other" : at === "other" ? "ours" : target.current === "ours" ? "ours" : "other");
  }

  function toggle() {
    if (!story) {
      run();
      return;
    }
    if (!playing && seconds.current >= CHAPTERS[state.chapter - 1].seconds) goToChapter(finished ? 1 : state.chapter, true);
    else setPlaying(!playing);
  }

  /** Back to our side and to the first view, with the reader's settings kept. */
  function goHome() {
    aim.current = { ...DEFAULT_AIM };
    turning.current = null;
    setPlaying(false);
    update({ l: stopPlace(latest.current, "ours") });
  }

  function reset() {
    aim.current = { ...DEFAULT_AIM };
    turning.current = null;
    setPlaying(false);
    setSent(false);
    resetUrlState();
    // The address without settings is the story; reset stays in free exploring.
    update({ ...wormholeSchema.parse({}), mode: "explore" });
  }

  const chapterText = (index: number) => {
    const last = CHAPTERS[state.chapter - 1].captions.length;
    return index < 0 ? "" : t(`story.chapters.${state.chapter}.captions.${Math.min(last, index + 1)}`);
  };

  const tick = useRef<Tick>(() => {});
  tick.current = (stage, width, height, passed) => {
    const now = latest.current;
    const delta = open.current ? passed : 0;
    stage.images.step(passed, !open.current);
    clock.current += delta;
    let shaderSeconds = clock.current;
    let alpha = 0;
    if (now.mode === "story") {
      const length = CHAPTERS[now.chapter - 1].seconds;
      if (playing) {
        seconds.current = Math.min(length, seconds.current + delta);
        if (seconds.current >= length) {
          if (now.chapter < CHAPTERS.length) goToChapter(now.chapter + 1, true);
          else {
            setPlaying(false);
            setFinished(true);
          }
        }
      }
      const { chapter } = latest.current;
      const time = seconds.current;
      const next = storyScene(chapter, time);
      if (!pointers.current.size) {
        const k = Math.exp(-2.5 * delta);
        nudge.current.yaw *= k;
        nudge.current.tilt *= k;
      }
      const { yaw, tilt } = nudge.current;
      next.yaw += yaw;
      next.elevation = clamp(next.elevation + tilt, -MAX_ELEVATION, MAX_ELEVATION);
      next.shapeYaw -= yaw;
      next.shapeTilt = clamp(next.shapeTilt + tilt, -MAX_ELEVATION, MAX_ELEVATION);
      next.outYaw -= yaw;
      next.outTilt = clamp(next.outTilt + tilt, 0.08, MAX_ELEVATION);
      scene.current = next;
      const index = captionAt(chapter, time);
      if (index !== caption) setCaption(index);
      alpha = captionAlpha(chapter, time);
      if (scrub.current) {
        scrub.current.value = String(time);
        scrub.current.style.setProperty("--range-frac", (time / CHAPTERS[chapter - 1].seconds).toFixed(4));
      }
      // The same second of the story shows the same twinkle.
      shaderSeconds = CHAPTERS.slice(0, chapter - 1).reduce((sum, c) => sum + c.seconds, 0) + time;
    } else {
      if (playing) {
        const moving = { ...now };
        let done = false;
        if (now.kind === "bridge") {
          moving.time = Math.min(BRIDGE_T[1], now.time + BRIDGE_SPEED * delta);
          done = moving.time >= BRIDGE_T[1];
        } else {
          const place = stopPlace(now, target.current);
          const step = FLIGHT_SPEED * delta;
          done = Math.abs(place - now.l) <= step;
          moving.l = done ? place : now.l + Math.sign(place - now.l) * step;
          // At the end of the trip, look back at the mouth.
          if (done && target.current !== "throat") turning.current = facing(place, aim.current.lookYaw);
        }
        latest.current = moving;
        written.current += delta;
        if (done || written.current > WRITE_EVERY) {
          written.current = 0;
          update({ l: moving.l, time: moving.time });
        }
        if (done) setPlaying(false);
      }
      if (turning.current !== null) {
        const left = turning.current - aim.current.lookYaw;
        const step = reduced ? Infinity : TURN_SPEED * delta;
        if (Math.abs(left) <= step) {
          aim.current.lookYaw = turning.current;
          turning.current = null;
        } else aim.current.lookYaw += Math.sign(left) * step;
      }
      const behind = now.view === "eye" && turning.current === null && isAway(latest.current.l, aim.current.lookYaw);
      if (behind !== away) setAway(behind);
      scene.current = explorer.current.step(latest.current, aim.current, sent, delta, reduced);
    }

    // Leave the middle of the free space to the picture.
    const wide = width >= WIDE;
    const side = !clean && !story && infoOpen && wide ? Math.min(400, width * 0.4) : 0;
    const foot = clean || !story ? 0 : wide ? 230 : 260;
    const goal = layoutFor(width, height, rtl, side, foot);
    const at = (shift.current ??= [...goal.shift]);
    const k = reduced ? 0 : Math.exp(-6 * delta);
    at[0] = goal.shift[0] + (at[0] - goal.shift[0]) * k;
    at[1] = goal.shift[1] + (at[1] - goal.shift[1]) * k;
    const layout: Layout = { ...goal, shift: [at[0], at[1]] };
    const s = scene.current;
    stage.render(s, layout, shaderSeconds);

    if (captionLine.current) captionLine.current.style.opacity = alpha.toFixed(2);
    const button = insetButton.current;
    if (button) {
      const { x, y, width: w, height: h } = layout.inset;
      const shown = s.inset > 0.97 && s.grow < 0.01 && s.light > 0.95;
      Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, visibility: shown ? "visible" : "hidden" });
    }
    for (const listener of listeners.current) listener(s);
  };

  /* ---------------------------------------------------------- pointer and keys */

  /** Forward (below 0) or back. In the drawn views, closer or farther. */
  function move(amount: number) {
    const now = latest.current;
    const view = seenView(scene.current);
    if (view === "shape") aim.current.shapeAway = clamp(aim.current.shapeAway * Math.exp(amount), 5, 60);
    else if (view === "outside") aim.current.outAway = clamp(aim.current.outAway * Math.exp(amount), 5, 34);
    else {
      setPlaying(false);
      update({ l: walk(now, turning.current ?? aim.current.lookYaw, amount) });
    }
  }

  function turn(dx: number, dy: number) {
    if (story) {
      nudge.current.yaw = clamp(nudge.current.yaw - dx, -2.5, 2.5);
      nudge.current.tilt = clamp(nudge.current.tilt + dy, -1, 1);
      return;
    }
    const a = aim.current;
    const view = seenView(scene.current);
    if (view === "shape") {
      a.shapeYaw -= dx;
      a.shapeTilt = clamp(a.shapeTilt + dy, -MAX_ELEVATION, MAX_ELEVATION);
    } else if (view === "outside") {
      a.outYaw -= dx;
      a.outTilt = clamp(a.outTilt + dy, 0.08, MAX_ELEVATION);
    } else if (dragMode === "look") {
      turning.current = null;
      a.lookYaw -= dx * 0.8;
      a.lookPitch = clamp(a.lookPitch + dy * 0.8, -1.4, 1.4);
    } else {
      a.yaw -= dx;
      a.elevation = clamp(a.elevation + dy, -MAX_ELEVATION, MAX_ELEVATION);
    }
  }

  const act = useRef({ move, clean, story });
  act.current = { move, clean, story };

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (act.current.story) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      act.current.move(clamp(event.deltaY * unit, -600, 600) * 0.0015);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest("textarea, select, [contenteditable], input:not([type=range])")) return;
      // The key's place, so that it also works on a Hebrew layout.
      if (event.code === "KeyH") {
        setClean(!act.current.clean);
      } else if (event.key === "Escape" && act.current.clean) setClean(false);
      else return;
      event.preventDefault();
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      element.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const spread = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) pinch.current = spread();
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const before = pointers.current.get(event.pointerId);
    if (!before) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 1) {
      turn((event.clientX - before.x) * 0.005, (event.clientY - before.y) * 0.005);
      return;
    }
    const distance = spread();
    if (!story && pinch.current > 0 && distance > 0) move(-Math.log(distance / pinch.current));
    pinch.current = distance;
  }

  function pointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    pinch.current = 0;
  }

  const second = secondOf(state.view);
  return (
    <div className="absolute inset-0">
      <div className={styles.well} data-clean={clean || undefined}>
        <div className={styles.frame}>
          <div
            ref={host}
            role="application"
            aria-label={t("canvasLabel")}
            tabIndex={0}
            className={styles.scene}
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerUp}
            onPointerCancel={pointerUp}
            onKeyDown={(event) => {
              if (event.ctrlKey || event.metaKey || event.altKey) return;
              const step = 0.12;
              if (event.key === "ArrowLeft") turn(-step, 0);
              else if (event.key === "ArrowRight") turn(step, 0);
              else if (event.key === "ArrowUp") turn(0, step);
              else if (event.key === "ArrowDown") turn(0, -step);
              else if ((event.key === "+" || event.key === "=") && !story) move(-0.15);
              else if (event.key === "-" && !story) move(0.15);
              else if (event.key === " ") toggle();
              else if (event.key === "Home" && !story) goHome();
              else return;
              event.preventDefault();
            }}
          >
            <Canvas flat dpr={[0.75, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
              <Drawing tick={tick} onProgress={setProgress} onReady={reveal.current} />
              <AdaptiveResolution max={1.5} />
            </Canvas>
          </div>
          <button
            ref={insetButton}
            type="button"
            className={styles.inset}
            style={{ visibility: "hidden" }}
            disabled={story}
            aria-label={t("swapTo", { view: t(`views.${second}`) })}
            onClick={() => update({ view: second })}
          >
            {story || clean ? null : <span>{t(`views.${second}`)}</span>}
          </button>
          {clean && story ? (
            <p ref={captionLine} className={styles.cleanCaption}>
              {chapterText(caption)}
            </p>
          ) : null}
        </div>
        {/* Carries on from the page's loader, so it shows at once, no fade-in. */}
        <div
          aria-hidden={drawn}
          className="pointer-events-none absolute inset-0 bg-black transition-[opacity,visibility] duration-500 motion-reduce:transition-none [&_[role=status]]:animate-none [&_[role=status]]:opacity-100"
          style={{ opacity: drawn ? 0 : 1, visibility: drawn ? "hidden" : "visible" }}
        >
          <PlaygroundLoading progress={progress} />
        </div>
      </div>

      {clean ? null : (
        <SidePanel
          state={state}
          open={!story && infoOpen}
          dragMode={dragMode}
          listeners={listeners}
          onOpenChange={(open) => {
            if (story) leaveStory();
            changeInfoOpen(open);
          }}
          onChange={(next) => {
            // Setting the place by hand ends the trip.
            if (next.l !== undefined || next.time !== undefined || next.length !== undefined) setPlaying(false);
            update(next);
          }}
          onKind={(kind: WormholeKind) => {
            setPlaying(false);
            setSent(false);
            aim.current.lookYaw = 0;
            aim.current.lookPitch = 0;
            turning.current = null;
            update({ kind, l: kind === "bridge" ? Math.max(5, Math.abs(latest.current.l)) : latest.current.l, time: kind === "bridge" ? 0 : latest.current.time });
          }}
          onDragMode={setDragMode}
          away={away}
          onLookBack={turnRound}
          onFly={flyTo}
          onStory={() => goToChapter(finished ? 1 : state.chapter)}
        />
      )}
      {clean || story || playing ? null : (
        <WhereNote stop={stopAt(state)} away={away} bridge={state.kind === "bridge"} onTurn={turnRound} onHome={() => flyTo("ours")} />
      )}
      {clean ? (
        <Button variant="secondary" size="sm" className={styles.showControls} onClick={() => setClean(false)}>
          <Eye size={14} aria-hidden="true" />
          {t("showControls")}
        </Button>
      ) : story ? (
        <StoryPlayer
          chapter={state.chapter}
          caption={caption}
          playing={playing}
          finished={finished}
          scrubRef={scrub}
          onChapter={goToChapter}
          onToggle={toggle}
          onScrub={(at) => {
            seconds.current = at;
            setFinished(false);
          }}
          onExplore={leaveStory}
          onClean={() => setClean(true)}
        />
      ) : (
        <Controls
          state={state}
          running={playing}
          onRun={run}
          onFly={flyTo}
          onStory={() => goToChapter(finished ? 1 : state.chapter)}
          onReset={reset}
          onChange={(next) => {
            setPlaying(false);
            update(next);
          }}
          onClean={() => setClean(true)}
        />
      )}
    </div>
  );
}
