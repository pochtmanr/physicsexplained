import { GasBox, type BoxSetup } from "./gas-box";

/**
 * A box in motion, held outside React state so that sixty frames a second do
 * not render the page. The panel hears of it a few times a second.
 */
export class GasRun {
  /** Time between two notices to the panel, ms. */
  static readonly NOTICE = 200;

  box: GasBox;
  /** Grows with every notice: what a reader of the run compares. */
  version = 0;
  private told = 0;
  private readonly listeners = new Set<() => void>();

  constructor(setup: BoxSetup) {
    this.box = new GasBox(setup);
  }

  /** Fills the box anew. */
  restart(setup: BoxSetup): void {
    this.box = new GasBox(setup);
    this.tell();
  }

  /** Moves on by `ps`; `now` is the time of the frame, ms. */
  advance(ps: number, now: number): void {
    this.box.advance(this.box.now + ps);
    if (now - this.told < GasRun.NOTICE) return;
    this.told = now;
    this.tell();
  }

  tell(): void {
    this.version++;
    for (const listener of this.listeners) listener();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
}
