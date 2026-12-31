import type { EquationRelation } from "../equation-exprs";

/**
 * Solver expressions for the thermodynamics equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const THERMODYNAMICS_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // ── Boltzmann's entropy formula ─────────────────────────────────────────
  "boltzmann-entropy": { S: "k_B*log(Omega)", Omega: "exp(S/k_B)" },
  "sackur-tetrode-equation": {
    S: "N*k_B*(log(V/N*(4*pi*m*U/(3*N*h^2))^(3/2)) + 5/2)",
    V: "N*(3*N*h^2/(4*pi*m*U))^(3/2)*exp(S/(N*k_B) - 5/2)",
    U: "3*N*h^2/(4*pi*m)*(N/V)^(2/3)*exp(2*S/(3*N*k_B) - 5/3)",
  },

  // ── Brownian motion ─────────────────────────────────────────────────────
  "brownian-mean-square-displacement": { x2: "2*D*t", D: "x2/(2*t)", t: "x2/(2*D)" },
  "brownian-mean-square-displacement-plane": { r2: "4*D*t", D: "r2/(4*t)", t: "r2/(4*D)" },
  "random-walk-distance": { r_rms: "l*sqrt(N)", N: "(r_rms/l)^2", l: "r_rms/sqrt(N)" },
  "stokes-einstein-relation": {
    D: "k_B*T/(6*pi*eta*r)",
    k_B: "6*pi*eta*r*D/T",
    r: "k_B*T/(6*pi*eta*D)",
    T: "6*pi*eta*r*D/k_B",
    eta: "k_B*T/(6*pi*r*D)",
  },

  // ── Critical phenomena ──────────────────────────────────────────────────
  "reduced-temperature": { t: "(T - T_c)/T_c", T: "T_c*(1 + t)", T_c: "T/(1 + t)" },
  "rushbrooke-scaling-relation": {
    alpha: "2 - 2*beta - gamma",
    beta: "(2 - alpha - gamma)/2",
    gamma: "2 - alpha - 2*beta",
  },
  "widom-scaling-relation": { gamma: "beta*(delta - 1)", delta: "1 + gamma/beta", beta: "gamma/(delta - 1)" },
  "hyperscaling-relation": { alpha: "2 - d*nu", nu: "(2 - alpha)/d", d: "(2 - alpha)/nu" },

  // ── Entropy ─────────────────────────────────────────────────────────────
  "entropy-change-isothermal-ideal-gas": {
    DS: "n*R*log(V2/V1)",
    V2: "V1*exp(DS/(n*R))",
    V1: "V2*exp(-DS/(n*R))",
    n: "DS/(R*log(V2/V1))",
  },
  "entropy-change-constant-volume-heating": {
    DS: "n*C_v*log(T2/T1)",
    T2: "T1*exp(DS/(n*C_v))",
    T1: "T2*exp(-DS/(n*C_v))",
    C_v: "DS/(n*log(T2/T1))",
    n: "DS/(C_v*log(T2/T1))",
  },
  "entropy-of-mixing": { DS_mix: "-R*(n_A*log(x_A) + n_B*log(x_B))" },
  "entropy-of-heat-flow": {
    DS: "Q*(1/T_c - 1/T_h)",
    Q: "DS*T_c*T_h/(T_h - T_c)",
    T_c: "1/(DS/Q + 1/T_h)",
    T_h: "1/(1/T_c - DS/Q)",
  },

  // ── Equipartition ───────────────────────────────────────────────────────
  "equipartition-energy": {
    E: "f/2*N*k_B*T",
    T: "2*E/(f*N*k_B)",
    f: "2*E/(N*k_B*T)",
    N: "2*E/(f*k_B*T)",
  },
  "equipartition-molar-heat-capacity": { C_v: "f/2*R", f: "2*C_v/R" },
  "adiabatic-index-from-degrees-of-freedom": { gamma: "(f + 2)/f", f: "2/(gamma - 1)" },

  // ── Fluctuations and dissipation ────────────────────────────────────────
  "energy-fluctuation-heat-capacity": { varE: "k_B*T^2*C_v", C_v: "varE/(k_B*T^2)", T: "sqrt(varE/(k_B*C_v))" },
  "relative-energy-fluctuation": { ratio: "sqrt(2/(3*N))", N: "2/(3*ratio^2)" },
  "johnson-nyquist-noise": {
    V2: "4*k_B*T*R*Df",
    T: "V2/(4*k_B*R*Df)",
    R: "V2/(4*k_B*T*Df)",
    Df: "V2/(4*k_B*T*R)",
  },
  "einstein-mobility-relation": { D: "mu*k_B*T", mu: "D/(k_B*T)", T: "D/(mu*k_B)" },
  "available-noise-power": { P: "k_B*T*Df", T: "P/(k_B*Df)", Df: "P/(k_B*T)" },
  "thermal-force-noise": { S_F: "4*k_B*T/mu", mu: "4*k_B*T/S_F", T: "mu*S_F/(4*k_B)" },

  // ── Free energies and Maxwell's demon ───────────────────────────────────
  "enthalpy-definition": { H: "U + P*V", U: "H - P*V", P: "(H - U)/V", V: "(H - U)/P" },
  "helmholtz-free-energy": { F: "U - T*S", U: "F + T*S", S: "(U - F)/T", T: "(U - F)/S" },
  "gibbs-free-energy": {
    G: "U - T*S + P*V",
    U: "G + T*S - P*V",
    S: "(U + P*V - G)/T",
    T: "(U + P*V - G)/S",
    P: "(G - U + T*S)/V",
    V: "(G - U + T*S)/P",
  },
  "gibbs-free-energy-change": { DG: "DH - T*DS", T: "(DH - DG)/DS", DH: "DG + T*DS", DS: "(DH - DG)/T" },
  "szilard-engine-work": { W: "k_B*T*log(2)", T: "W/(k_B*log(2))" },
  "chemical-potential-ideal-gas": {
    mu: "k_B*T*log(n*lambda^3)",
    n: "exp(mu/(k_B*T))/lambda^3",
    lambda: "cbrt(exp(mu/(k_B*T))/n)",
  },
  "freezing-point-depression": {
    T_f: "T_m - R*T_m^2*x/L",
    x: "L*(T_m - T_f)/(R*T_m^2)",
    L: "R*T_m^2*x/(T_m - T_f)",
  },

  // ── Heat engines and Carnot ─────────────────────────────────────────────
  "heat-engine-work": { W: "Q_h - Q_c", Q_h: "Q_c + W", Q_c: "Q_h - W" },
  // thermal-efficiency (η = W/Q_h = 1 − Q_c/Q_h) is in THERMODYNAMICS_MORE_RELATIONS below.
  "carnot-heat-ratio": { Q_h: "Q_c*T_h/T_c", Q_c: "Q_h*T_c/T_h", T_h: "T_c*Q_h/Q_c", T_c: "T_h*Q_c/Q_h" },
  "carnot-efficiency": { eta: "1 - T_c/T_h", T_c: "T_h*(1 - eta)", T_h: "T_c/(1 - eta)" },

  // ── First law, work ─────────────────────────────────────────────────────
  "first-law-of-thermodynamics": { DU: "Q - W", Q: "DU + W", W: "Q - DU" },
  "isobaric-work": { W: "P*DV", P: "W/DV", DV: "W/P" },

  // ── Isothermal and adiabatic processes ──────────────────────────────────
  "isothermal-work-ideal-gas": {
    W: "n*R*T*log(V2/V1)",
    T: "W/(n*R*log(V2/V1))",
    n: "W/(R*T*log(V2/V1))",
    V2: "V1*exp(W/(n*R*T))",
    V1: "V2*exp(-W/(n*R*T))",
  },
  "heat-capacity-ratio": { gamma: "C_p/C_v", C_p: "gamma*C_v", C_v: "C_p/gamma" },
  "adiabatic-pressure-volume": {
    P2: "P1*(V1/V2)^gamma",
    P1: "P2*(V2/V1)^gamma",
    V2: "V1*(P1/P2)^(1/gamma)",
    V1: "V2*(P2/P1)^(1/gamma)",
    gamma: "log(P2/P1)/log(V1/V2)",
  },
  "adiabatic-temperature-volume": {
    T2: "T1*(V1/V2)^(gamma - 1)",
    T1: "T2*(V2/V1)^(gamma - 1)",
    V2: "V1*(T1/T2)^(1/(gamma - 1))",
    V1: "V2*(T2/T1)^(1/(gamma - 1))",
    gamma: "1 + log(T2/T1)/log(V1/V2)",
  },

  // ── Microstates and macrostates ─────────────────────────────────────────
  // Written with the gamma function so that it is defined between whole numbers too.
  "binomial-multiplicity": { Omega: "gamma(N + 1)/(gamma(k + 1)*gamma(N - k + 1))" },
  "two-state-macrostate-probability": { P: "gamma(N + 1)/(gamma(k + 1)*gamma(N - k + 1))/2^N" },
  "binomial-standard-deviation": { sigma: "sqrt(N)/2", N: "4*sigma^2" },
  "relative-fluctuation-of-a-count": { ratio: "1/sqrt(N)", N: "1/ratio^2" },

  // ── Kinetic theory ──────────────────────────────────────────────────────
  "wall-collision-momentum-transfer": { Dp: "2*m*v_x", v_x: "Dp/(2*m)", m: "Dp/(2*v_x)" },
  "kinetic-theory-pressure": {
    P: "N*m*v2/(3*V)",
    V: "N*m*v2/(3*P)",
    N: "3*P*V/(m*v2)",
    m: "3*P*V/(N*v2)",
    v2: "3*P*V/(N*m)",
  },
  "mean-kinetic-energy-temperature": { T: "m*v2/(3*k_B)", v2: "3*k_B*T/m", m: "3*k_B*T/v2" },
  "rms-speed": { v_rms: "sqrt(3*k_B*T/m)", T: "m*v_rms^2/(3*k_B)", m: "3*k_B*T/v_rms^2" },

  // ── Refrigerators and heat pumps ────────────────────────────────────────
  "cop-refrigerator": { COP: "Q_c/W", Q_c: "COP*W", W: "Q_c/COP" },
  "cop-heat-pump": { COP: "Q_h/W", Q_h: "COP*W", W: "Q_h/COP" },
  "carnot-cop-refrigerator": {
    COP_max: "T_c/(T_h - T_c)",
    T_c: "COP_max*T_h/(1 + COP_max)",
    T_h: "T_c*(1 + COP_max)/COP_max",
  },
  "carnot-cop-heat-pump": {
    COP_max: "T_h/(T_h - T_c)",
    T_c: "T_h*(1 - 1/COP_max)",
    T_h: "COP_max*T_c/(COP_max - 1)",
  },
  "cop-pump-fridge-relation": { COP_pump: "COP_fridge + 1", COP_fridge: "COP_pump - 1" },

  // ── The approach to absolute zero ───────────────────────────────────────
  "joule-thomson-coefficient": {
    mu_JT: "(2*a/(R*T) - b)/C_p",
    T: "2*a/(R*(mu_JT*C_p + b))",
    a: "R*T*(mu_JT*C_p + b)/2",
    b: "2*a/(R*T) - mu_JT*C_p",
    C_p: "(2*a/(R*T) - b)/mu_JT",
  },
  "joule-thomson-inversion-temperature": { T_inv: "2*a/(R*b)", a: "R*b*T_inv/2", b: "2*a/(R*T_inv)" },
  "adiabatic-demagnetisation-temperature": {
    T_f: "T_i*B_f/B_i",
    B_f: "B_i*T_f/T_i",
    T_i: "T_f*B_i/B_f",
    B_i: "B_f*T_i/T_f",
  },
  "demagnetisation-with-residual-field": {
    T_f: "T_i*sqrt(B_f^2 + b_res^2)/sqrt(B_i^2 + b_res^2)",
    T_i: "T_f*sqrt(B_i^2 + b_res^2)/sqrt(B_f^2 + b_res^2)",
  },

  // ── The Clausius–Clapeyron relation ─────────────────────────────────────
  "latent-heat-from-entropy-change": { L: "T*DS", DS: "L/T", T: "L/DS" },
  "boiling-point-at-pressure": {
    T_b: "1/(1/T0 - R/L*log(P/P0))",
    P: "P0*exp(L/R*(1/T0 - 1/T_b))",
    P0: "P/exp(L/R*(1/T0 - 1/T_b))",
    L: "R*log(P/P0)/(1/T0 - 1/T_b)",
    T0: "1/(1/T_b + R/L*log(P/P0))",
  },

  // ── The ideal gas law ───────────────────────────────────────────────────
  "boyles-law": { P2: "P1*V1/V2", P1: "P2*V2/V1", V2: "P1*V1/P2", V1: "P2*V2/P1" },
  "charles-law": { V2: "V1*T2/T1", V1: "V2*T1/T2", T2: "T1*V2/V1", T1: "T2*V1/V2" },
  "ideal-gas-law": { P: "n*R*T/V", V: "n*R*T/P", n: "P*V/(R*T)", T: "P*V/(n*R)" },
  "ideal-gas-law-molecular": { P: "N*k_B*T/V", V: "N*k_B*T/P", N: "P*V/(k_B*T)", T: "P*V/(N*k_B)" },
  "boltzmann-constant-from-gas-constant": { k_B: "R/N_A", R: "N_A*k_B", N_A: "R/k_B" },
  "avogadros-law": { V2: "V1*n2/n1", V1: "V2*n1/n2", n2: "n1*V2/V1", n1: "n2*V1/V2" },
  "combined-gas-law": {
    P2: "P1*V1*T2/(V2*T1)",
    V2: "P1*V1*T2/(P2*T1)",
    T2: "T1*P2*V2/(P1*V1)",
    P1: "P2*V2*T1/(V1*T2)",
    V1: "P2*V2*T1/(P1*T2)",
    T1: "T2*P1*V1/(P2*V2)",
  },
  "ideal-gas-number-density": { N: "P*V/(k_B*T)", V: "N*k_B*T/P", P: "N*k_B*T/V", T: "P*V/(N*k_B)" },
  "ideal-gas-density": { rho: "P*M/(R*T)", M: "rho*R*T/P", T: "P*M/(rho*R)", P: "rho*R*T/M" },
  "boyle-temperature": { T_B: "a/(R*b)", a: "R*b*T_B", b: "a/(R*T_B)" },
  "compressibility-factor": {
    Z: "P*V/(n*R*T)",
    P: "Z*n*R*T/V",
    V: "Z*n*R*T/P",
    n: "P*V/(Z*R*T)",
    T: "P*V/(Z*n*R)",
  },
  "van-der-waals-equation": {
    P: "n*R*T/(V - n*b) - a*n^2/V^2",
    T: "(P + a*n^2/V^2)*(V - n*b)/(n*R)",
    a: "(n*R*T/(V - n*b) - P)*V^2/n^2",
    b: "(V - n*R*T/(P + a*n^2/V^2))/n",
  },

  // ── The Ising model ─────────────────────────────────────────────────────
  "ising-chain-domain-wall-free-energy": {
    DF: "2*J - k_B*T*log(N)",
    T: "(2*J - DF)/(k_B*log(N))",
    N: "exp((2*J - DF)/(k_B*T))",
    J: "(DF + k_B*T*log(N))/2",
  },
  "ising-chain-correlation-length": {
    xi: "-1/log(tanh(J/(k_B*T)))",
    T: "J/(k_B*atanh(exp(-1/xi)))",
    J: "k_B*T*atanh(exp(-1/xi))",
  },
  "peierls-wall-free-energy": {
    DF: "ell*(2*J - k_B*T*log(mu))",
    ell: "DF/(2*J - k_B*T*log(mu))",
    T: "(2*J - DF/ell)/(k_B*log(mu))",
    J: "(DF/ell + k_B*T*log(mu))/2",
  },
  "onsager-critical-temperature": { T_c: "2*J/(k_B*log(1 + sqrt(2)))", J: "k_B*T_c*log(1 + sqrt(2))/2" },
  "onsager-spontaneous-magnetisation": {
    m: "(1 - sinh(2*J/(k_B*T))^(-4))^(1/8)",
    T: "2*J/(k_B*asinh((1 - m^8)^(-1/4)))",
    J: "k_B*T*asinh((1 - m^8)^(-1/4))/2",
  },
  "glauber-flip-probability": {
    P_flip: "1/(1 + exp(DE/(k_B*T)))",
    DE: "k_B*T*log(1/P_flip - 1)",
    T: "DE/(k_B*log(1/P_flip - 1))",
  },
  "metropolis-acceptance-probability": { P: "min(1, exp(-DE/(k_B*T)))" },

  // ── The Maxwell–Boltzmann distribution ──────────────────────────────────
  "maxwell-boltzmann-speed-distribution": {
    f: "4*pi*(m/(2*pi*k_B*T))^(3/2)*v^2*exp(-m*v^2/(2*k_B*T))",
  },
  "most-probable-speed": { v_mp: "sqrt(2*k_B*T/m)", T: "m*v_mp^2/(2*k_B)", m: "2*k_B*T/v_mp^2" },
  "mean-molecular-speed": {
    v_mean: "sqrt(8*k_B*T/(pi*m))",
    T: "pi*m*v_mean^2/(8*k_B)",
    m: "8*k_B*T/(pi*v_mean^2)",
  },
  "arrhenius-equation": {
    k_rate: "A*exp(-E_a/(k_B*T))",
    E_a: "k_B*T*log(A/k_rate)",
    T: "E_a/(k_B*log(A/k_rate))",
    A: "k_rate*exp(E_a/(k_B*T))",
  },

  // ── The partition function ──────────────────────────────────────────────
  "thermodynamic-beta": { beta: "1/(k_B*T)", T: "1/(k_B*beta)" },
  "boltzmann-distribution": {
    p_i: "exp(-beta*E_i)/Z",
    E_i: "-log(p_i*Z)/beta",
    Z: "exp(-beta*E_i)/p_i",
    beta: "-log(p_i*Z)/E_i",
  },
  "helmholtz-from-partition-function": { F: "-k_B*T*log(Z)", Z: "exp(-F/(k_B*T))", T: "-F/(k_B*log(Z))" },
  "two-level-partition-function": {
    Z: "1 + exp(-beta*eps)",
    eps: "-log(Z - 1)/beta",
    beta: "-log(Z - 1)/eps",
  },
  "harmonic-oscillator-partition-function": {
    Z: "1/(1 - exp(-beta*hbar*omega))",
    omega: "-log(1 - 1/Z)/(beta*hbar)",
    beta: "-log(1 - 1/Z)/(hbar*omega)",
  },
  "thermal-de-broglie-wavelength": {
    lambda: "h/sqrt(2*pi*m*k_B*T)",
    T: "h^2/(2*pi*m*k_B*lambda^2)",
    m: "h^2/(2*pi*k_B*T*lambda^2)",
  },
  "sackur-tetrode-thermal-wavelength": {
    S: "N*k_B*(log(V/(N*lambda^3)) + 5/2)",
    V: "N*lambda^3*exp(S/(N*k_B) - 5/2)",
    lambda: "cbrt(V/N)*exp(5/6 - S/(3*N*k_B))",
  },
  "entropy-from-partition-function": { S: "k_B*log(Z) + E/T", E: "T*(S - k_B*log(Z))", Z: "exp((S - E/T)/k_B)", T: "E/(S - k_B*log(Z))" },
  // Has a hump, so one value of C belongs to two temperatures: not inverted.
  "schottky-heat-capacity": { C: "k_B*(eps/(k_B*T))^2*exp(eps/(k_B*T))/(exp(eps/(k_B*T)) + 1)^2" },
  "ideal-gas-partition-function": { Z: "(V/lambda^3)^N/gamma(N + 1)", V: "lambda^3*(gamma(N + 1)*Z)^(1/N)", lambda: "cbrt(V/(gamma(N + 1)*Z)^(1/N))" },

  // ── Bose and Fermi statistics ───────────────────────────────────────────
  // identical-particle-counting and degeneracy-parameter are in THERMODYNAMICS_MORE_RELATIONS below.
  "fermi-dirac-distribution": {
    n: "1/(exp((eps - mu)/(k_B*T)) + 1)",
    eps: "mu + k_B*T*log(1/n - 1)",
    mu: "eps - k_B*T*log(1/n - 1)",
    T: "(eps - mu)/(k_B*log(1/n - 1))",
  },
  "bose-einstein-distribution": {
    n: "1/(exp((eps - mu)/(k_B*T)) - 1)",
    eps: "mu + k_B*T*log(1/n + 1)",
    mu: "eps - k_B*T*log(1/n + 1)",
    T: "(eps - mu)/(k_B*log(1/n + 1))",
  },
  "fermi-energy": {
    E_F: "hbar^2/(2*m)*(3*pi^2*n)^(2/3)",
    n: "(2*m*E_F/hbar^2)^(3/2)/(3*pi^2)",
    m: "hbar^2/(2*E_F)*(3*pi^2*n)^(2/3)",
  },
  "free-electron-heat-capacity": {
    C_el: "pi^2/2*N*k_B*T/T_F",
    T_F: "pi^2/2*N*k_B*T/C_el",
    T: "2/pi^2*C_el*T_F/(N*k_B)",
    N: "2/pi^2*C_el*T_F/(k_B*T)",
  },

  // ── The third law ───────────────────────────────────────────────────────
  "cooling-step-sequence": { T_n: "T0*r^n", n: "log(T_n/T0)/log(r)", r: "(T_n/T0)^(1/n)", T0: "T_n/r^n" },
  "residual-entropy-of-ice": { S0: "R*log(3/2)" },
  "debye-t3-law": {
    C_v: "12*pi^4/5*R*(T/theta_D)^3",
    T: "theta_D*cbrt(5*C_v/(12*pi^4*R))",
    theta_D: "T*cbrt(12*pi^4*R/(5*C_v))",
  },
  "electronic-heat-capacity": { C_v: "gamma*T", gamma: "C_v/T", T: "C_v/gamma" },
};

/**
 * Entries of this branch that state several relations at once. Same format and
 * rules as `EQUATION_RELATIONS` in ../equation-exprs.ts, which spreads this in.
 * A slug is here or in the table above, never both.
 */
export const THERMODYNAMICS_MORE_RELATIONS: Readonly<Record<string, readonly EquationRelation[]>> = {
  // ── Heat engines and Carnot ─────────────────────────────────────────────
  // η = W/Q_h = 1 − Q_c/Q_h; the two are equal because W = Q_h − Q_c.
  "thermal-efficiency": [
    { label: "from the work", exprs: { eta: "W/Q_h", W: "eta*Q_h", Q_h: "W/eta" } },
    {
      label: "from the heat rejected",
      exprs: { eta: "1 - Q_c/Q_h", Q_c: "(1 - eta)*Q_h", Q_h: "Q_c/(1 - eta)" },
    },
    { label: "work and heats", exprs: { W: "Q_h - Q_c", Q_h: "W + Q_c", Q_c: "Q_h - W" } },
  ],

  // ── Bose and Fermi statistics ───────────────────────────────────────────
  // Binomials written with the gamma function, as for binomial-multiplicity.
  "identical-particle-counting": [
    { label: "bosons", exprs: { Omega_B: "gamma(N + g)/(gamma(N + 1)*gamma(g))" } },
    { label: "fermions", exprs: { Omega_F: "gamma(g + 1)/(gamma(N + 1)*gamma(g - N + 1))" } },
  ],
  "degeneracy-parameter": [
    {
      label: "from the temperature",
      exprs: {
        D: "n*h^3/(2*pi*m*k_B*T)^(3/2)",
        n: "D*(2*pi*m*k_B*T)^(3/2)/h^3",
        T: "h^2/(2*pi*m*k_B)*(n/D)^(2/3)",
        m: "h^2/(2*pi*k_B*T)*(n/D)^(2/3)",
      },
    },
    { label: "from the wavelength", exprs: { D: "n*lambda^3", n: "D/lambda^3", lambda: "cbrt(D/n)" } },
  ],

  // ── The approach to absolute zero ───────────────────────────────────────
  // S/R = ln(2 cosh x) − x tanh x with x = μB/k_BT. Neither entropy relation
  // can be inverted for x, B or T in closed form. The third is the first with
  // the second put in, since the solver does not chain relations.
  "paramagnet-spin-entropy": [
    {
      label: "entropy from x",
      exprs: { S: "R*(log(2*cosh(x)) - x*tanh(x))", R: "S/(log(2*cosh(x)) - x*tanh(x))" },
    },
    {
      label: "the ratio x",
      exprs: {
        x: "mu*B/(k_B*T)",
        mu: "x*k_B*T/B",
        B: "x*k_B*T/mu",
        T: "mu*B/(k_B*x)",
        k_B: "mu*B/(x*T)",
      },
    },
    {
      label: "entropy from field and temperature",
      exprs: {
        S: "R*(log(2*cosh(mu*B/(k_B*T))) - mu*B/(k_B*T)*tanh(mu*B/(k_B*T)))",
        R: "S/(log(2*cosh(mu*B/(k_B*T))) - mu*B/(k_B*T)*tanh(mu*B/(k_B*T)))",
      },
    },
  ],

  // ── The arrow of time ───────────────────────────────────────────────────
  // t_rec ∼ τ₀ e^{S/k_B} = τ₀ Ω: an order-of-magnitude estimate, taken as an
  // equality. For a macroscopic entropy e^{S/k_B} is beyond a floating-point
  // number, so the first relation gives a result only for tiny systems.
  "poincare-recurrence-time": [
    {
      label: "from the entropy",
      exprs: {
        t_rec: "tau0*exp(S/k_B)",
        tau0: "t_rec*exp(-S/k_B)",
        S: "k_B*log(t_rec/tau0)",
        k_B: "S/log(t_rec/tau0)",
      },
    },
    {
      label: "from the number of microstates",
      exprs: { t_rec: "tau0*Omega", tau0: "t_rec/Omega", Omega: "t_rec/tau0" },
    },
    {
      label: "microstates and entropy",
      exprs: { Omega: "exp(S/k_B)", S: "k_B*log(Omega)", k_B: "S/log(Omega)" },
    },
  ],
};
