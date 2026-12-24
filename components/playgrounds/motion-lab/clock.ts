/**
 * The time cursor shared by the canvas, the time slider and the readings.
 * It lives outside React state so sixty frames a second do not render the page.
 */
export class LabClock {
  /** Positions of the time slider. A cursor at rest stands on one, so the picture, slider and readings agree. */
  static readonly STEPS = 1000;

  /** Position in the run, 0 at the start and 1 at the end. */
  share = 0;
  /** The run waits until this moment (performance.now), so a dragged slider does not set it off. */
  holdUntil = 0;
  private readonly listeners = new Set<() => void>();

  set(share: number) {
    this.share = Math.min(1, Math.max(0, share));
    for (const listener of this.listeners) listener();
  }

  /** Puts the cursor at rest at `share`, on the nearest slider position. */
  rest(share: number) {
    this.set(Math.round(share * LabClock.STEPS) / LabClock.STEPS);
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  /** Moves the cursor by `seconds` of the run. Returns true when the end is reached. */
  advance(seconds: number, duration: number): boolean {
    this.set(duration > 0 ? this.share + seconds / duration : 1);
    return this.share >= 1;
  }
}
