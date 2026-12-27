/**
 * FIG.16c — the compressibility factor Z = PV/nRT of four real gases, and of
 * the van der Waals equation beside them.
 *
 * The points come from the isotherms of the NIST Chemistry WebBook,
 * "Thermophysical Properties of Fluid Systems", read 2026-12-27: reference
 * equations fitted to measurements. They are thinned so that Z taken as linear
 * in the pressure between them stays within 0.0035 of the full table.
 *
 * Below the critical temperature the van der Waals equation is not used as it
 * stands, since it would give loops and even negative pressures. Its liquid
 * and gas are joined at the one pressure where they can exist side by side
 * (Maxwell's equal-area rule).
 */
import { R_GAS, VDW_GASES, type VanDerWaalsGas } from "./ideal-gas";
import type { LineGas } from "./gas-isobars";

/** [pressure in bar, Z]. Two pieces where the gas turns liquid: gas, then liquid. */
export type ZPiece = readonly (readonly [number, number])[];
export interface ZIsotherm {
  kelvin: number;
  pieces: readonly ZPiece[];
}

export const Z_P_MIN = 1;
export const Z_P_MAX = 1000;

export const Z_ISOTHERMS: Readonly<Record<LineGas, readonly ZIsotherm[]>> = {
  helium: [
    {
      kelvin: 15,
      pieces: [
        [
          [1, 0.9923], [5, 0.9651], [9, 0.9461], [12.5, 0.9415], [15, 0.9456], [22.5, 0.9826], [27.5, 1.0214],
          [32.5, 1.0689], [40, 1.1508], [47.5, 1.2401], [100, 1.9049], [125, 2.2132], [150, 2.5126],
          [175, 2.8038], [225, 3.365], [275, 3.9031], [300, 4.1648], [350, 4.6757], [400, 5.172],
          [475, 5.8938], [525, 6.3614], [600, 7.0456], [650, 7.4914], [725, 8.1466], [800, 8.7866],
          [850, 9.2056], [925, 9.8243], [1000, 10.4316],
        ],
      ],
    },
    {
      kelvin: 30,
      pieces: [
        [
          [1, 1.0015], [15, 1.0297], [27.5, 1.0678], [45, 1.1386], [65, 1.2321], [100, 1.4115], [225, 2.0806],
          [300, 2.4686], [400, 2.9669], [525, 3.5646], [625, 4.0266], [750, 4.5875], [875, 5.1325],
          [1000, 5.6644],
        ],
      ],
    },
    {
      kelvin: 100,
      pieces: [
        [
          [1, 1.0014], [300, 1.4305], [500, 1.7061], [725, 2.0006], [1000, 2.3448],
        ],
      ],
    },
    {
      kelvin: 300,
      pieces: [
        [
          [1, 1.0005], [475, 1.2146], [1000, 1.4332],
        ],
      ],
    },
    {
      kelvin: 600,
      pieces: [
        [
          [1, 1.0002], [1000, 1.2011],
        ],
      ],
    },
  ],
  hydrogen: [
    {
      kelvin: 40,
      pieces: [
        [
          [1, 0.9848], [7, 0.8869], [12.5, 0.7854], [22.5, 0.5711], [25, 0.527], [27.5, 0.4997], [30, 0.4884],
          [32.5, 0.4883], [37.5, 0.506], [50, 0.586], [100, 0.9566], [150, 1.3115], [175, 1.482],
          [225, 1.8116], [275, 2.1285], [325, 2.4351], [375, 2.7331], [425, 3.0235], [475, 3.3075],
          [550, 3.7226], [625, 4.1267], [700, 4.521], [775, 4.9071], [850, 5.2854], [1000, 6.0226],
        ],
      ],
    },
    {
      kelvin: 60,
      pieces: [
        [
          [1, 0.9956], [15, 0.9357], [27.5, 0.8907], [40, 0.8599], [50, 0.8485], [60, 0.8492], [72.5, 0.8655],
          [85, 0.8948], [97.5, 0.933], [125, 1.0341], [150, 1.1353], [275, 1.6576], [350, 1.9607],
          [425, 2.2539], [525, 2.6307], [625, 2.9942], [750, 3.4321], [875, 3.8554], [1000, 4.2659],
        ],
      ],
    },
    {
      kelvin: 110,
      pieces: [
        [
          [1, 1.0001], [45, 1.0143], [87.5, 1.0504], [150, 1.1344], [200, 1.218], [300, 1.4059], [525, 1.85],
          [675, 2.1398], [825, 2.4207], [1000, 2.7375],
        ],
      ],
    },
    {
      kelvin: 300,
      pieces: [
        [
          [1, 1.0006], [225, 1.1385], [1000, 1.6415],
        ],
      ],
    },
    {
      kelvin: 600,
      pieces: [
        [
          [1, 1.0003], [1000, 1.3206],
        ],
      ],
    },
  ],
  nitrogen: [
    {
      kelvin: 110,
      pieces: [
        [
          [1, 0.9852], [5, 0.9218], [9, 0.8494], [12.5, 0.774], [14.658, 0.7174],
        ],
        [
          [14.658, 0.0722], [47.5, 0.2227], [85, 0.3841], [175, 0.7461], [275, 1.1232], [400, 1.5711],
          [525, 2.0003], [675, 2.4971], [825, 2.9783], [1000, 3.5237],
        ],
      ],
    },
    {
      kelvin: 150,
      pieces: [
        [
          [1, 0.9943], [25, 0.8447], [57.5, 0.6117], [67.5, 0.5551], [75, 0.5306], [82.5, 0.5214],
          [90, 0.5231], [100, 0.5359], [125, 0.591], [150, 0.6579], [350, 1.2201], [450, 1.4885],
          [550, 1.7485], [650, 2.0014], [775, 2.3093], [1000, 2.8443],
        ],
      ],
    },
    {
      kelvin: 200,
      pieces: [
        [
          [1, 0.9978], [32.5, 0.9336], [57.5, 0.8901], [80, 0.8607], [100, 0.8447], [125, 0.8397],
          [150, 0.8503], [175, 0.8733], [200, 0.9052], [250, 0.9847], [300, 1.0752], [700, 1.8441],
          [1000, 2.3939],
        ],
      ],
    },
    {
      kelvin: 300,
      pieces: [
        [
          [1, 0.9998], [75, 0.9994], [150, 1.0257], [225, 1.0758], [300, 1.143], [400, 1.2486], [500, 1.3639],
          [1000, 1.9673],
        ],
      ],
    },
    {
      kelvin: 600,
      pieces: [
        [
          [1, 1.0004], [150, 1.0691], [350, 1.1739], [1000, 1.5501],
        ],
      ],
    },
  ],
  carbonDioxide: [
    {
      kelvin: 280,
      pieces: [
        [
          [1, 0.9939], [15, 0.901], [25, 0.8234], [35, 0.7286], [41.607, 0.6461],
        ],
        [
          [41.607, 0.089], [125, 0.2475], [200, 0.3807], [300, 0.5501], [425, 0.7528], [700, 1.176],
          [1000, 1.6137],
        ],
      ],
    },
    {
      kelvin: 300,
      pieces: [
        [
          [1, 0.9951], [15, 0.923], [27.5, 0.8508], [37.5, 0.7853], [47.5, 0.7088], [55, 0.6389], [60, 0.5807],
          [62.5, 0.5448], [65, 0.4995], [67.131, 0.441],
        ],
        [
          [67.131, 0.1744], [75, 0.1803], [87.5, 0.1992], [200, 0.3897], [300, 0.5515], [500, 0.8574],
          [725, 1.1827], [1000, 1.5622],
        ],
      ],
    },
    {
      kelvin: 350,
      pieces: [
        [
          [1, 0.9971], [30, 0.9092], [55, 0.8267], [125, 0.5688], [150, 0.505], [175, 0.485], [200, 0.4925],
          [250, 0.5384], [300, 0.5978], [675, 1.0763], [1000, 1.4715],
        ],
      ],
    },
    {
      kelvin: 450,
      pieces: [
        [
          [1, 0.9988], [100, 0.8936], [175, 0.8367], [200, 0.825], [250, 0.8146], [275, 0.8156], [325, 0.828],
          [400, 0.8665], [525, 0.9595], [675, 1.0901], [1000, 1.3887],
        ],
      ],
    },
    {
      kelvin: 600,
      pieces: [
        [
          [1, 0.9997], [100, 0.9809], [200, 0.9775], [300, 0.9913], [400, 1.021], [525, 1.0753], [650, 1.1417],
          [1000, 1.3577],
        ],
      ],
    },
  ],
};

const VDW_NAME: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };
const BAR = 1e5;

export function vdwGas(gas: LineGas): VanDerWaalsGas {
  return VDW_GASES.find((g) => g.name === VDW_NAME[gas])!;
}

export function zIsotherm(gas: LineGas, kelvin: number): ZIsotherm {
  const found = Z_ISOTHERMS[gas].find((i) => i.kelvin === kelvin);
  if (!found) throw new RangeError("no isotherm at this temperature");
  return found;
}

/** Z of the real gas (or of its liquid) at a pressure in bar. */
export function realZ(gas: LineGas, kelvin: number, bar: number): number {
  const { pieces } = zIsotherm(gas, kelvin);
  const p = Math.min(Z_P_MAX, Math.max(Z_P_MIN, bar));
  const piece = pieces.find((s) => p <= s[s.length - 1]![0]) ?? pieces[pieces.length - 1]!;
  for (let i = 1; i < piece.length; i++) {
    const [Pa, Za] = piece[i - 1]!;
    const [Pb, Zb] = piece[i]!;
    if (p <= Pb) return Za + ((p - Pa) / (Pb - Pa)) * (Zb - Za);
  }
  return piece[piece.length - 1]![1];
}

export interface Condensation {
  bar: number;
  /** Z of the gas and of the liquid at that pressure. */
  gas: number;
  liquid: number;
}

/** Where the real gas turns liquid at this temperature, or null if it never does. */
export function realCondensation(gas: LineGas, kelvin: number): Condensation | null {
  const { pieces } = zIsotherm(gas, kelvin);
  if (pieces.length < 2) return null;
  const end = pieces[0]![pieces[0]!.length - 1]!;
  return { bar: end[0], gas: end[1], liquid: pieces[1]![0]![1] };
}

/** Temperature at which attraction and size cancel in a thin gas: T_B = a/(Rb). */
export function vdwBoyleTemperature(g: VanDerWaalsGas): number {
  return g.a / (R_GAS * g.b);
}

/** Critical temperature of the van der Waals equation, 8a/(27Rb). */
export function vdwCriticalTemperature(g: VanDerWaalsGas): number {
  return (8 * g.a) / (27 * R_GAS * g.b);
}

/**
 * Molar volumes (m³) that satisfy the van der Waals equation at P (Pa) and T,
 * smallest first: the real roots of v³ − (b + RT/P)v² + (a/P)v − ab/P = 0
 * that are larger than b.
 */
export function vdwVolumes(g: VanDerWaalsGas, kelvin: number, pascal: number): number[] {
  const c2 = -(g.b + (R_GAS * kelvin) / pascal);
  const c1 = g.a / pascal;
  const c0 = (-g.a * g.b) / pascal;
  const shift = -c2 / 3;
  const p = c1 - (c2 * c2) / 3;
  const q = (2 * c2 ** 3) / 27 - (c2 * c1) / 3 + c0;
  const disc = (q * q) / 4 + p ** 3 / 27;
  if (disc >= 0) {
    // One real root. The larger cube root first, so that nothing cancels.
    const w = Math.cbrt(-q / 2 - Math.sign(q || 1) * Math.sqrt(disc));
    return [shift + (w === 0 ? 0 : w - p / (3 * w))].filter((v) => v > g.b);
  }
  const m = 2 * Math.sqrt(-p / 3);
  const angle = Math.acos(Math.max(-1, Math.min(1, (3 * q) / (p * m)))) / 3;
  return [0, 1, 2]
    .map((k) => shift + m * Math.cos(angle - (2 * Math.PI * k) / 3))
    .filter((v) => v > g.b)
    .sort((x, y) => x - y);
}

/**
 * Where van der Waals gas and liquid share the vessel: the pressure at which
 * the area under the isotherm between them equals P(v_gas − v_liquid).
 * Null at and above the critical temperature.
 */
export function vdwCondensation(g: VanDerWaalsGas, kelvin: number): Condensation | null {
  if (kelvin >= vdwCriticalTemperature(g)) return null;
  const RT = R_GAS * kelvin;
  /** Area under the isotherm less the rectangle; falls as P rises. */
  const excess = (pascal: number, v: readonly number[]) => {
    const [liquid, , gas] = v as [number, number, number];
    const area = RT * Math.log((gas - g.b) / (liquid - g.b)) + g.a / gas - g.a / liquid;
    return area - pascal * (gas - liquid);
  };
  // Below the critical point the pressure sought is below P_c = a/27b².
  let low = 0;
  let high = g.a / (27 * g.b * g.b);
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const v = vdwVolumes(g, kelvin, mid);
    // With a single root, gas means the pressure is too low and liquid too high.
    const tooLow = v.length === 3 ? excess(mid, v) > 0 : v[0]! > 3 * g.b;
    if (tooLow) low = mid;
    else high = mid;
  }
  const pascal = (low + high) / 2;
  const v = vdwVolumes(g, kelvin, pascal);
  return { bar: pascal / BAR, gas: (pascal * v[v.length - 1]!) / RT, liquid: (pascal * v[0]!) / RT };
}

/** Z of the van der Waals equation at a pressure in bar; `split` from vdwCondensation. */
export function vdwZ(g: VanDerWaalsGas, kelvin: number, bar: number, split: Condensation | null): number {
  const v = vdwVolumes(g, kelvin, bar * BAR);
  const chosen = split && bar > split.bar ? v[0]! : v[v.length - 1]!;
  return (bar * BAR * chosen) / (R_GAS * kelvin);
}
