/**
 * Two ways to count the atoms in a mole.
 *
 * Crystal: X-rays give the size of the repeating cell, a balance gives the
 * density, and the ratio of a mole's mass to an atom's mass is N_A.
 *
 * Perrin (1908): equal grains in water settle like the air of an atmosphere.
 * How fast their number falls with height gives kT, and so N_A = RT/kT.
 *
 * SI units throughout.
 */

import { G_STANDARD } from "../fluids";
import { R_GAS } from "./ideal-gas";

/** Avogadro constant, 1/mol: exact since 20 May 2019. */
export const AVOGADRO = 6.02214076e23;

// ---- Crystals ---------------------------------------------------------------

export type CrystalId = "silicon" | "copper" | "iron" | "silicon28";

/** Where an atom of the cell sits, which decides how many cells share it. */
export type AtomSite = "corner" | "face" | "inside";

export const SITE_SHARE: Record<AtomSite, number> = { corner: 1 / 8, face: 1 / 2, inside: 1 };

export interface CellAtom {
  /** Position in units of the cell edge, 0 to 1. */
  position: readonly [number, number, number];
  site: AtomSite;
}

export interface Crystal {
  /** Edge of the cubic cell, m. */
  edge: number;
  /** kg/m³ */
  density: number;
  /** Mass of a mole of atoms, kg/mol. */
  molarMass: number;
  atoms: readonly CellAtom[];
}

const CORNERS: CellAtom[] = [0, 1].flatMap((x) =>
  [0, 1].flatMap((y) => [0, 1].map((z): CellAtom => ({ position: [x, y, z], site: "corner" }))),
);
const FACES: CellAtom[] = (
  [
    [0.5, 0.5, 0],
    [0.5, 0.5, 1],
    [0.5, 0, 0.5],
    [0.5, 1, 0.5],
    [0, 0.5, 0.5],
    [1, 0.5, 0.5],
  ] as const
).map((position) => ({ position, site: "face" }));
/** The four atoms inside the diamond cell. */
const DIAMOND_INSIDE: CellAtom[] = (
  [
    [0.25, 0.25, 0.25],
    [0.75, 0.75, 0.25],
    [0.75, 0.25, 0.75],
    [0.25, 0.75, 0.75],
  ] as const
).map((position) => ({ position, site: "inside" }));

const DIAMOND = [...CORNERS, ...FACES, ...DIAMOND_INSIDE];

/**
 * Natural elements at 20 °C: edge and density after Arblaster (2018), standard
 * atomic weights (IUPAC). silicon28: the enriched sphere S8, lattice parameter
 * from Andreas et al. (2011), density and molar mass from Azuma et al. (2015).
 */
export const CRYSTALS: Record<CrystalId, Crystal> = {
  silicon: { edge: 543.0986e-12, density: 2329.085, molarMass: 28.085e-3, atoms: DIAMOND },
  copper: { edge: 361.5e-12, density: 8935, molarMass: 63.546e-3, atoms: [...CORNERS, ...FACES] },
  iron: {
    edge: 286.65e-12,
    density: 7874,
    molarMass: 55.845e-3,
    atoms: [...CORNERS, { position: [0.5, 0.5, 0.5], site: "inside" }],
  },
  silicon28: {
    edge: 543.0996184e-12,
    density: 2320.070976,
    molarMass: 27.97697009e-3,
    atoms: DIAMOND,
  },
};

/** Atoms that belong to one cell, counting shared atoms by their share. */
export function atomsPerCell(atoms: readonly CellAtom[]): number {
  return atoms.reduce((n, a) => n + SITE_SHARE[a.site], 0);
}

/** Mass of one atom, kg: the mass of a cell divided by its atoms. */
export function atomMass({ edge, density, atoms }: Crystal): number {
  return (density * edge ** 3) / atomsPerCell(atoms);
}

/** Atoms in a mole, from the size of the cell and the density. */
export function avogadroFromCrystal(crystal: Crystal): number {
  return crystal.molarMass / atomMass(crystal);
}

// ---- Perrin's grains --------------------------------------------------------

/**
 * Perrin's most careful series: grains of gamboge resin in water at 20 °C,
 * 13,000 counted at four levels. Radius, density difference and result from
 * Mouvement brownien et réalité moléculaire (1909), §22 and §24.
 */
export const PERRIN = {
  radius: 0.212e-6,
  densityExcess: 206.7,
  temperature: 293.15,
  /** Depth of the cell, m. */
  depth: 100e-6,
  /** Height above the bottom (m) and count, with the lowest level set to 100. */
  counts: [
    { height: 5e-6, count: 100 },
    { height: 35e-6, count: 47 },
    { height: 65e-6, count: 22.6 },
    { height: 95e-6, count: 12 },
  ],
  /** His value of N_A from this series, 1/mol. */
  result: 7.05e23,
} as const;

/** Weight of one grain less the lift of the water, N. */
export function grainWeight(): number {
  return (4 / 3) * Math.PI * PERRIN.radius ** 3 * PERRIN.densityExcess * G_STANDARD;
}

/** Climb that divides the number of grains by e, for an assumed N_A, m. */
export function grainScaleHeight(avogadro: number): number {
  return (R_GAS * PERRIN.temperature) / (avogadro * grainWeight());
}

/** Expected count at a height, with 100 at the lowest level Perrin read. */
export function grainCount(height: number, avogadro: number): number {
  return 100 * Math.exp((PERRIN.counts[0].height - height) / grainScaleHeight(avogadro));
}

/** The largest factor (≥ 1) between a count and the curve for an assumed N_A. */
export function perrinMiss(avogadro: number): number {
  return Math.exp(
    Math.max(...PERRIN.counts.map((p) => Math.abs(Math.log(p.count / grainCount(p.height, avogadro))))),
  );
}

/**
 * Height of a grain, m, for a uniform number q in [0, 1): the inverse of the
 * share of grains below a height in a cell of finite depth.
 */
export function grainHeight(q: number, avogadro: number): number {
  const H = grainScaleHeight(avogadro);
  return -H * Math.log(1 - q * (1 - Math.exp(-PERRIN.depth / H)));
}
