import { Magnet, type MagnetSetup } from "./physics";

/**
 * A lattice in motion, held outside React state so that sixty frames a second
 * do not render the page. The panel hears of it a few times a second.
 */
export class MagnetRun {
  /** Time between two notices to the panel, ms. */
  static readonly NOTICE = 200;

  magnet: Magnet;
  /** Grows with every notice: what a reader of the run compares. */
  version = 0;
  private told = 0;
  private readonly listeners = new Set<() => void>();

  constructor(setup: MagnetSetup) {
    this.magnet = new Magnet(setup);
  }

  /** Begins again from the start the setup names. */
  restart(setup: MagnetSetup): void {
    this.magnet = new Magnet(setup);
    this.tell();
  }

  /** Moves on by `sweeps`; `now` is the time of the frame, ms. */
  advance(sweeps: number, now: number): void {
    this.magnet.advance(sweeps);
    if (now - this.told < MagnetRun.NOTICE) return;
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
