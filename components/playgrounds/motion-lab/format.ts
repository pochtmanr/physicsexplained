/** Three significant figures, without the exponent form of toPrecision. */
export function roundSig(value: number, digits = 3): number {
  return Number(value.toPrecision(digits));
}

/** A number for reading: about three figures, a true minus, no "−0". */
export function numberText(value: number): string {
  const size = Math.abs(value);
  const digits = size >= 99.95 ? 0 : size >= 9.995 ? 1 : 2;
  const text = value.toFixed(digits);
  return Number(text) === 0 ? (0).toFixed(digits) : text.replace("-", "−");
}

/** A length: millimetres under 1 cm, centimetres under 1 m. */
export function lengthText(metres: number): string {
  if (metres > 0 && metres < 0.01) return `${roundSig(metres * 1000)} mm`;
  if (metres > 0 && metres < 1) return `${roundSig(metres * 100)} cm`;
  return `${metres < 1000 ? numberText(metres) : Math.round(metres)} m`;
}

export function massText(kg: number): string {
  return kg < 1 ? `${roundSig(kg * 1000)} g` : `${roundSig(kg)} kg`;
}

export function speedText(v: number): string {
  return `${numberText(v)} m/s`;
}

export function angleText(degrees: number): string {
  return `${Math.round(degrees)}°`.replace("-", "−");
}

/** The largest 1, 2 or 5 times a power of ten that is not above `value`. */
export function niceBelow(value: number): number {
  if (!(value > 0) || !Number.isFinite(value)) return 1;
  const power = 10 ** Math.floor(Math.log10(value) + 1e-9);
  const lead = value / power;
  return roundSig((lead >= 5 - 1e-9 ? 5 : lead >= 2 - 1e-9 ? 2 : 1) * power, 1);
}

export interface Travel {
  /** Number of slider positions after the first. */
  steps: number;
  toValue: (position: number) => number;
  toPosition: (value: number) => number;
}

/**
 * A slider that moves by equal factors from `min` to `max`, rounded to three
 * figures. With `zero` its first position is 0 and the next is `min`.
 */
export function logTravel(min: number, max: number, zero = false, steps = 300): Travel {
  const first = zero ? 1 : 0;
  const span = Math.log(max / min);
  return {
    steps,
    toValue: (position) =>
      position < first ? 0 : roundSig(min * Math.exp((span * (position - first)) / (steps - first))),
    toPosition: (value) =>
      value < min
        ? 0
        : Math.min(steps, first + Math.round(((steps - first) * Math.log(value / min)) / span)),
  };
}
