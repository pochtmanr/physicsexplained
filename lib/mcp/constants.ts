// Physical constants the MCP server answers with. Values and uncertainties are
// copied from the NIST table of the 2022 CODATA adjustment
// (https://physics.nist.gov/cuu/Constants/Table/allascii.txt); a test checks
// the ones that figures also use against lib/physics/constants.ts.

export interface PhysicalConstant {
  id: string;
  name: string;
  /** LaTeX of the usual symbol. */
  symbol: string;
  value: number;
  /** The digits as NIST prints them. "..." marks an exact value cut short. */
  printed: string;
  /** Standard uncertainty as NIST prints it; null for an exact value. */
  uncertainty: string | null;
  /** SI unit; "1" for a pure number. */
  unit: string;
  /** Other words people look it up by. */
  aliases: readonly string[];
}

export const CONSTANTS_SOURCE = {
  label: "CODATA 2022 recommended values, NIST",
  url: "https://physics.nist.gov/cuu/Constants/",
} as const;

const c = (
  id: string,
  name: string,
  symbol: string,
  value: number,
  printed: string,
  uncertainty: string | null,
  unit: string,
  aliases: readonly string[] = [],
): PhysicalConstant => ({ id, name, symbol, value, printed, uncertainty, unit, aliases });

export const CONSTANTS: readonly PhysicalConstant[] = [
  c("speed-of-light", "Speed of light in vacuum", "c", 299792458, "299 792 458", null, "m/s", ["c", "light speed"]),
  c("planck-constant", "Planck constant", "h", 6.62607015e-34, "6.626 070 15 e-34", null, "J/Hz", ["h", "planck"]),
  c("reduced-planck-constant", "Reduced Planck constant", "\\hbar", 6.62607015e-34 / (2 * Math.PI), "1.054 571 817... e-34", null, "J·s", ["hbar", "h-bar", "dirac constant"]),
  c("elementary-charge", "Elementary charge", "e", 1.602176634e-19, "1.602 176 634 e-19", null, "C", ["e", "electron charge", "proton charge"]),
  c("boltzmann-constant", "Boltzmann constant", "k_B", 1.380649e-23, "1.380 649 e-23", null, "J/K", ["k", "kb", "k_b"]),
  c("avogadro-constant", "Avogadro constant", "N_A", 6.02214076e23, "6.022 140 76 e23", null, "1/mol", ["na", "n_a", "avogadro number"]),
  c("molar-gas-constant", "Molar gas constant", "R", 8.314462618, "8.314 462 618...", null, "J/(mol·K)", ["r", "gas constant", "ideal gas constant"]),
  c("gravitational-constant", "Newtonian constant of gravitation", "G", 6.6743e-11, "6.674 30 e-11", "0.000 15 e-11", "m³/(kg·s²)", ["g", "big g", "newton constant", "gravitational constant"]),
  c("standard-gravity", "Standard acceleration of gravity", "g_n", 9.80665, "9.806 65", null, "m/s²", ["g", "little g", "g0", "standard gravity", "acceleration of free fall"]),
  c("vacuum-permittivity", "Vacuum electric permittivity", "\\varepsilon_0", 8.8541878188e-12, "8.854 187 8188 e-12", "0.000 000 0014 e-12", "F/m", ["epsilon0", "epsilon_0", "eps0", "electric constant", "permittivity of free space"]),
  c("vacuum-permeability", "Vacuum magnetic permeability", "\\mu_0", 1.25663706127e-6, "1.256 637 061 27 e-6", "0.000 000 000 20 e-6", "N/A²", ["mu0", "mu_0", "magnetic constant", "permeability of free space"]),
  c("fine-structure-constant", "Fine-structure constant", "\\alpha", 7.2973525643e-3, "7.297 352 5643 e-3", "0.000 000 0011 e-3", "1", ["alpha"]),
  c("inverse-fine-structure-constant", "Inverse fine-structure constant", "\\alpha^{-1}", 137.035999177, "137.035 999 177", "0.000 000 021", "1", ["1/alpha", "137"]),
  c("electron-mass", "Electron mass", "m_e", 9.1093837139e-31, "9.109 383 7139 e-31", "0.000 000 0028 e-31", "kg", ["me", "m_e"]),
  c("proton-mass", "Proton mass", "m_p", 1.67262192595e-27, "1.672 621 925 95 e-27", "0.000 000 000 52 e-27", "kg", ["mp", "m_p"]),
  c("neutron-mass", "Neutron mass", "m_n", 1.67492750056e-27, "1.674 927 500 56 e-27", "0.000 000 000 85 e-27", "kg", ["mn", "m_n"]),
  c("muon-mass", "Muon mass", "m_\\mu", 1.883531627e-28, "1.883 531 627 e-28", "0.000 000 042 e-28", "kg", ["m_mu"]),
  c("deuteron-mass", "Deuteron mass", "m_d", 3.3435837768e-27, "3.343 583 7768 e-27", "0.000 000 0010 e-27", "kg", ["m_d"]),
  c("alpha-particle-mass", "Alpha particle mass", "m_\\alpha", 6.644657345e-27, "6.644 657 3450 e-27", "0.000 000 0021 e-27", "kg", ["m_alpha", "helium nucleus mass"]),
  c("atomic-mass-constant", "Atomic mass constant", "m_u", 1.66053906892e-27, "1.660 539 068 92 e-27", "0.000 000 000 52 e-27", "kg", ["u", "amu", "dalton", "atomic mass unit", "unified atomic mass unit"]),
  c("proton-electron-mass-ratio", "Proton-electron mass ratio", "m_p/m_e", 1836.152673426, "1836.152 673 426", "0.000 000 032", "1", ["mp/me"]),
  c("electron-mass-energy-mev", "Electron mass energy equivalent", "m_e c^2", 0.51099895069, "0.510 998 950 69", "0.000 000 000 16", "MeV", ["electron rest energy", "511 kev"]),
  c("rydberg-constant", "Rydberg constant", "R_\\infty", 10973731.568157, "10 973 731.568 157", "0.000 012", "1/m", ["rydberg", "r_inf"]),
  c("bohr-radius", "Bohr radius", "a_0", 5.29177210544e-11, "5.291 772 105 44 e-11", "0.000 000 000 82 e-11", "m", ["a0", "a_0"]),
  c("bohr-magneton", "Bohr magneton", "\\mu_B", 9.2740100657e-24, "9.274 010 0657 e-24", "0.000 000 0029 e-24", "J/T", ["mu_b"]),
  c("nuclear-magneton", "Nuclear magneton", "\\mu_N", 5.0507837393e-27, "5.050 783 7393 e-27", "0.000 000 0016 e-27", "J/T", ["mu_n"]),
  c("hartree-energy", "Hartree energy", "E_h", 4.359744722206e-18, "4.359 744 722 2060 e-18", "0.000 000 000 0048 e-18", "J", ["hartree"]),
  c("compton-wavelength", "Compton wavelength of the electron", "\\lambda_C", 2.42631023538e-12, "2.426 310 235 38 e-12", "0.000 000 000 76 e-12", "m", ["lambda_c"]),
  c("classical-electron-radius", "Classical electron radius", "r_e", 2.8179403205e-15, "2.817 940 3205 e-15", "0.000 000 0013 e-15", "m", ["r_e"]),
  c("thomson-cross-section", "Thomson cross section", "\\sigma_e", 6.6524587051e-29, "6.652 458 7051 e-29", "0.000 000 0062 e-29", "m²", ["sigma_e", "sigma_t"]),
  c("electron-g-factor", "Electron g factor", "g_e", -2.00231930436092, "-2.002 319 304 360 92", "0.000 000 000 000 36", "1", ["g_e"]),
  c("stefan-boltzmann-constant", "Stefan-Boltzmann constant", "\\sigma", 5.670374419e-8, "5.670 374 419... e-8", null, "W/(m²·K⁴)", ["sigma", "stefan boltzmann"]),
  c("wien-displacement-constant", "Wien wavelength displacement law constant", "b", 2.897771955e-3, "2.897 771 955... e-3", null, "m·K", ["wien", "b"]),
  c("first-radiation-constant", "First radiation constant", "c_1", 3.741771852e-16, "3.741 771 852... e-16", null, "W·m²", ["c1"]),
  c("second-radiation-constant", "Second radiation constant", "c_2", 1.438776877e-2, "1.438 776 877... e-2", null, "m·K", ["c2"]),
  c("faraday-constant", "Faraday constant", "F", 96485.33212, "96 485.332 12...", null, "C/mol", ["f", "faraday"]),
  c("electron-volt", "Electron volt", "\\mathrm{eV}", 1.602176634e-19, "1.602 176 634 e-19", null, "J", ["ev", "electronvolt"]),
  c("standard-atmosphere", "Standard atmosphere", "\\mathrm{atm}", 101325, "101 325", null, "Pa", ["atm", "atmospheric pressure"]),
  c("molar-volume-ideal-gas", "Molar volume of an ideal gas (273.15 K, 101.325 kPa)", "V_m", 22.41396954e-3, "22.413 969 54... e-3", null, "m³/mol", ["vm", "molar volume"]),
  c("josephson-constant", "Josephson constant", "K_J", 483597.8484e9, "483 597.848 4... e9", null, "Hz/V", ["k_j"]),
  c("von-klitzing-constant", "von Klitzing constant", "R_K", 25812.80745, "25 812.807 45...", null, "Ω", ["r_k", "quantum of resistance"]),
  c("magnetic-flux-quantum", "Magnetic flux quantum", "\\Phi_0", 2.067833848e-15, "2.067 833 848... e-15", null, "Wb", ["phi_0", "flux quantum"]),
  c("vacuum-impedance", "Characteristic impedance of vacuum", "Z_0", 376.730313412, "376.730 313 412", "0.000 000 059", "Ω", ["z0", "z_0", "impedance of free space"]),
  c("planck-length", "Planck length", "l_P", 1.616255e-35, "1.616 255 e-35", "0.000 018 e-35", "m", ["l_p"]),
  c("planck-mass", "Planck mass", "m_P", 2.176434e-8, "2.176 434 e-8", "0.000 024 e-8", "kg", ["m_planck"]),
  c("planck-time", "Planck time", "t_P", 5.391247e-44, "5.391 247 e-44", "0.000 060 e-44", "s", ["t_p"]),
  c("planck-temperature", "Planck temperature", "T_P", 1.416784e32, "1.416 784 e32", "0.000 016 e32", "K", ["t_planck"]),
];

/** Symbols as people type them, and Hebrew names, by the id they mean. */
const WRITTEN: Readonly<Record<string, string>> = {
  ε0: "vacuum-permittivity",
  "ϵ0": "vacuum-permittivity",
  μ0: "vacuum-permeability",
  µ0: "vacuum-permeability",
  ħ: "reduced-planck-constant",
  ℏ: "reduced-planck-constant",
  α: "fine-structure-constant",
  σ: "stefan-boltzmann-constant",
  "מהירות האור": "speed-of-light",
  "קבוע פלאנק": "planck-constant",
  "קבוע פלנק": "planck-constant",
  "קבוע פלאנק המצומצם": "reduced-planck-constant",
  "המטען היסודי": "elementary-charge",
  "מטען היסודי": "elementary-charge",
  "מטען האלקטרון": "elementary-charge",
  "קבוע בולצמן": "boltzmann-constant",
  "מספר אבוגדרו": "avogadro-constant",
  "קבוע אבוגדרו": "avogadro-constant",
  "קבוע הגזים": "molar-gas-constant",
  "קבוע הכבידה": "gravitational-constant",
  "קבוע הגרביטציה": "gravitational-constant",
  "תאוצת הכובד": "standard-gravity",
  "תאוצת הנפילה החופשית": "standard-gravity",
  "קבוע המבנה הדק": "fine-structure-constant",
  "מסת האלקטרון": "electron-mass",
  "מסת הפרוטון": "proton-mass",
  "מסת הנויטרון": "neutron-mass",
  "מסת הניוטרון": "neutron-mass",
  "קבוע רידברג": "rydberg-constant",
  "רדיוס בוהר": "bohr-radius",
  "קבוע סטפן־בולצמן": "stefan-boltzmann-constant",
  "קבוע סטפן-בולצמן": "stefan-boltzmann-constant",
  "קבוע פאראדיי": "faraday-constant",
  "לחץ אטמוספרי": "standard-atmosphere",
};

const norm = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\\{}$]/g, "")
    .replace(/[-_\s]+/g, " ")
    .trim();

/**
 * The constants a query names, best match first: an exact id, name or alias
 * wins; otherwise every constant whose name contains all the query's words.
 * A bare letter is ambiguous on purpose ("g" gives both G and gₙ).
 */
export function findConstants(query: string): PhysicalConstant[] {
  const raw = Object.entries(WRITTEN).reduce((text, [mark, name]) => (text === mark ? name : text), query.trim().replace(/₀/g, "0").replace(/[ ]+/g, " "));
  const q = norm(raw);
  if (!q) return [];
  // Case matters for a bare symbol: "G" is not "g".
  const bySymbol = CONSTANTS.filter((k) => k.symbol === raw);
  if (bySymbol.length > 0) return bySymbol;
  const exact = CONSTANTS.filter(
    (k) => norm(k.id) === q || norm(k.name) === q || k.aliases.some((a) => norm(a) === q),
  );
  if (exact.length > 0) return exact;
  const words = q.split(" ");
  return CONSTANTS.filter((k) => {
    const hay = norm(`${k.name} ${k.aliases.join(" ")}`);
    return words.every((w) => hay.includes(w));
  });
}

/** One constant as a line of text: value, uncertainty, unit and where it is from. */
export function constantLine(k: PhysicalConstant): string {
  const how = k.uncertainty === null ? "exact" : `standard uncertainty ${k.uncertainty}`;
  const unit = k.unit === "1" ? "" : ` ${k.unit}`;
  return `${k.name} ($${k.symbol}$) = ${k.printed}${unit} (${how}; ${CONSTANTS_SOURCE.label})`;
}
