/**
 * Standing sound waves in a straight pipe of length L with an open end at
 * x = L. The end at x = 0 is either open too or closed. Displacement and
 * pressure are given as shares of their largest values.
 */

export type PipeEnd = "open" | "closed";

export interface PipeMode {
  end: PipeEnd;
  /** 1 for the lowest note, 2 for the next one up, and so on. */
  n: number;
}

/** How many quarter wavelengths fit in the pipe: 2, 4, 6… or 1, 3, 5… */
export function pipeQuarters({ end, n }: PipeMode): number {
  return end === "open" ? 2 * n : 2 * n - 1;
}

/** Frequency in Hz for speed of sound c. */
export function pipeFrequency(mode: PipeMode, length: number, c: number): number {
  return (pipeQuarters(mode) * c) / (4 * length);
}

/** Distance between neighbouring antinodes of the same kind, half a wavelength. */
export function pipeAntinodeSpacing(mode: PipeMode, length: number): number {
  return (2 * length) / pipeQuarters(mode);
}

/** Displacement of the air along the pipe at the moment of its largest swing; u = x/L. */
export function pipeDisplacement(mode: PipeMode, u: number): number {
  const angle = (pipeQuarters(mode) * Math.PI * u) / 2;
  return mode.end === "open" ? Math.cos(angle) : Math.sin(angle);
}

/** Excess pressure at that same moment. It goes as minus the slope of the displacement. */
export function pipePressure(mode: PipeMode, u: number): number {
  const angle = (pipeQuarters(mode) * Math.PI * u) / 2;
  return mode.end === "open" ? Math.sin(angle) : -Math.cos(angle);
}

/** Places u = x/L where the air moves most, and where the pressure swings most. */
export function pipeAntinodes(mode: PipeMode): { displacement: number[]; pressure: number[] } {
  const quarters = pipeQuarters(mode);
  const displacement: number[] = [];
  const pressure: number[] = [];
  for (let i = 0; i <= quarters; i++) {
    const even = i % 2 === 0;
    (even === (mode.end === "open") ? displacement : pressure).push(i / quarters);
  }
  return { displacement, pressure };
}
