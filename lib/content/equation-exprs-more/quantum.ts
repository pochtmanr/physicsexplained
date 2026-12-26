/**
 * Solver expressions for the quantum equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const QUANTUM_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "threshold-frequency": {
    nu0: "phi/h",
    phi: "nu0*h",
    h: "phi/nu0",
  },
  "momentum-wavenumber-relation": {
    p: "hbar*k",
    k: "p/hbar",
    hbar: "p/k",
  },
  "energy-angular-frequency-relation": {
    E: "hbar*omega",
    omega: "E/hbar",
    hbar: "E/omega",
  },
  "packet-velocity-spread": {
    Dv: "hbar/(2*m*sigma0)",
    sigma0: "hbar/(2*m*Dv)",
    m: "hbar/(2*sigma0*Dv)",
    hbar: "2*m*sigma0*Dv",
  },
  "packet-doubling-time": {
    t2: "2*sqrt(3)*m*sigma0^2/hbar",
    m: "t2*hbar/(2*sqrt(3)*sigma0^2)",
    sigma0: "sqrt(t2*hbar/(2*sqrt(3)*m))",
    hbar: "2*sqrt(3)*m*sigma0^2/t2",
  },
};
