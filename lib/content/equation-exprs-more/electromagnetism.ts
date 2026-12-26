import type { EquationRelation } from "../equation-exprs";

/**
 * Solver expressions for the electromagnetism equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const ELECTROMAGNETISM_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // ── Fields in matter ──
  "bound-surface-charge": { sigma_b: "P*cos(theta)", P: "sigma_b/cos(theta)", theta: "acos(sigma_b/P)" },
  "linear-dielectric-polarization": { P: "epsilon_0*chi_e*E", chi_e: "P/(epsilon_0*E)", E: "P/(epsilon_0*chi_e)" },
  "displacement-field-definition": { D: "epsilon_0*E + P", E: "(D - P)/epsilon_0", P: "D - epsilon_0*E" },
  "dielectric-capacitance-gain": { C: "kappa*C_0", kappa: "C/C_0", C_0: "C/kappa" },
  "normal-d-boundary-condition": { sigma_free: "D_1n - D_2n", D_1n: "D_2n + sigma_free", D_2n: "D_1n - sigma_free" },
  "tangential-e-boundary-condition": { E_1t: "E_2t", E_2t: "E_1t" },
  "field-line-refraction": { theta_2: "atan(kappa_2/kappa_1*tan(theta_1))", theta_1: "atan(kappa_1/kappa_2*tan(theta_2))", kappa_2: "kappa_1*tan(theta_2)/tan(theta_1)", kappa_1: "kappa_2*tan(theta_1)/tan(theta_2)" },
  "piezoelectric-direct-effect": { D: "d_33*sigma + epsilon*E", d_33: "(D - epsilon*E)/sigma", sigma: "(D - epsilon*E)/d_33", epsilon: "(D - d_33*sigma)/E", E: "(D - d_33*sigma)/epsilon" },
  "piezoelectric-inverse-effect": { strain: "d_33*E", d_33: "strain/E", E: "strain/d_33" },

  // ── Magnetostatics ──
  "cyclotron-radius": { r: "m*v/(q*B)", m: "q*B*r/v", v: "q*B*r/m", q: "m*v/(B*r)", B: "m*v/(q*r)" },
  "cyclotron-period": { T: "2*pi*m/(q*B)", m: "q*B*T/(2*pi)", q: "2*pi*m/(B*T)", B: "2*pi*m/(q*T)" },
  "cyclotron-frequency": { omega: "q*B/m", q: "m*omega/B", B: "m*omega/q", m: "q*B/omega" },
  "velocity-selector-speed": { v: "E/B", E: "v*B", B: "E/v" },
  "magnetic-field-straight-wire": { B: "mu_0*I/(2*pi*r)", I: "2*pi*r*B/mu_0", r: "mu_0*I/(2*pi*B)" },
  "magnetic-field-loop-axis": { B: "mu_0*I*R^2/(2*(R^2 + z^2)^(3/2))", I: "2*B*(R^2 + z^2)^(3/2)/(mu_0*R^2)", z: "sqrt((mu_0*I*R^2/(2*B))^(2/3) - R^2)" },
  "solenoid-field": { B: "mu_0*n*I", n: "B/(mu_0*I)", I: "B/(mu_0*n)" },
  "toroid-field": { B: "mu_0*N*I/(2*pi*r)", N: "2*pi*r*B/(mu_0*I)", I: "2*pi*r*B/(mu_0*N)", r: "mu_0*N*I/(2*pi*B)" },
  "magnetic-moment-current-loop": { m: "I*A", I: "m/A", A: "m/I" },
  "magnetic-dipole-torque": { tau: "m*B*sin(theta)", m: "tau/(B*sin(theta))", B: "tau/(m*sin(theta))", theta: "asin(tau/(m*B))" },
  "magnetic-dipole-energy": { U: "-m*B*cos(theta)", m: "-U/(B*cos(theta))", B: "-U/(m*cos(theta))", theta: "acos(-U/(m*B))" },
  "magnetic-dipole-axis-field": { B: "mu_0*2*m/(4*pi*z^3)", m: "2*pi*z^3*B/mu_0", z: "cbrt(mu_0*m/(2*pi*B))" },
  "magnetic-dipole-equatorial-field": { B: "mu_0*m/(4*pi*r^3)", m: "4*pi*r^3*B/mu_0", r: "cbrt(mu_0*m/(4*pi*B))" },

  // ── Magnetism in matter ──
  "h-field-definition": { H: "B/mu_0 - M", B: "mu_0*(H + M)", M: "B/mu_0 - H" },
  "linear-magnetization": { M: "chi_m*H", chi_m: "M/H", H: "M/chi_m" },
  "magnetic-permeability-relation": { B: "mu_0*(1 + chi_m)*H", H: "B/(mu_0*(1 + chi_m))", chi_m: "B/(mu_0*H) - 1" },
  "diamagnetic-susceptibility": { chi_dia: "-mu_0*n*e^2*r2/(6*m_e)", n: "-6*m_e*chi_dia/(mu_0*e^2*r2)", r2: "-6*m_e*chi_dia/(mu_0*n*e^2)" },
  "langevin-paramagnetism": { M: "n*mu*(cosh(mu*B/(k_B*T))/sinh(mu*B/(k_B*T)) - k_B*T/(mu*B))", n: "M/(mu*(cosh(mu*B/(k_B*T))/sinh(mu*B/(k_B*T)) - k_B*T/(mu*B)))" },
  "curie-law": { chi: "C/T", C: "chi*T", T: "C/chi" },
  "curie-constant": { C: "n*mu_0*mu^2/(3*k_B)", n: "3*k_B*C/(mu_0*mu^2)", mu: "sqrt(3*k_B*C/(n*mu_0))" },
  "spontaneous-magnetization-mean-field": { M: "M_sat*sqrt(1 - T/T_c)", M_sat: "M/sqrt(1 - T/T_c)", T: "T_c*(1 - M^2/M_sat^2)", T_c: "T/(1 - M^2/M_sat^2)" },
  "curie-weiss-law": { chi: "C/(T - T_c)", C: "chi*(T - T_c)", T: "T_c + C/chi", T_c: "T - C/chi" },
  "london-penetration-depth": { B: "B_0*exp(-x/lambda_L)", B_0: "B*exp(x/lambda_L)", x: "lambda_L*log(B_0/B)", lambda_L: "x/log(B_0/B)" },

  // ── Induction ──
  "magnetic-flux-flat-loop": { Phi_B: "B*A*cos(theta)", B: "Phi_B/(A*cos(theta))", A: "Phi_B/(B*cos(theta))", theta: "acos(Phi_B/(B*A))" },
  "faraday-disk-emf": { emf: "B*omega*R^2/2", B: "2*emf/(omega*R^2)", omega: "2*emf/(B*R^2)", R: "sqrt(2*emf/(B*omega))" },
  "motional-emf-rod": { emf: "B*L*v", B: "emf/(L*v)", L: "emf/(B*v)", v: "emf/(B*L)" },
  "sliding-rod-terminal-speed": { v: "F*R/(B^2*L^2)", F: "B^2*L^2*v/R", R: "B^2*L^2*v/F", B: "sqrt(F*R/v)/L", L: "sqrt(F*R/v)/B" },
  "self-inductance-flux": { Phi: "L*I", L: "Phi/I", I: "Phi/L" },
  "solenoid-inductance": { L: "mu_0*N^2*A/ell", N: "sqrt(L*ell/(mu_0*A))", A: "L*ell/(mu_0*N^2)", ell: "mu_0*N^2*A/L" },
  "mutual-inductance-flux": { Phi_21: "M*I_1", M: "Phi_21/I_1", I_1: "Phi_21/M" },
  "inductor-energy": { U: "L*I^2/2", L: "2*U/I^2", I: "sqrt(2*U/L)" },
  "magnetic-energy-density": { u: "B^2/(2*mu_0)", B: "sqrt(2*mu_0*u)" },
  "magnetic-energy-density-in-matter": { u: "H*B/2", H: "2*u/B", B: "2*u/H" },
  "lamination-eddy-loss": { p: "pi^2*B_0^2*d^2*f^2/(6*rho)", B_0: "sqrt(6*rho*p)/(pi*d*f)", d: "sqrt(6*rho*p)/(pi*B_0*f)", f: "sqrt(6*rho*p)/(pi*B_0*d)", rho: "pi^2*B_0^2*d^2*f^2/(6*p)" },

  // ── Circuits ──
  "ohms-law": { V: "I*R", I: "V/R", R: "V/I" },
  "voltage-divider": { V_out: "V_in*R_2/(R_1 + R_2)", V_in: "V_out*(R_1 + R_2)/R_2", R_1: "R_2*(V_in/V_out - 1)", R_2: "R_1*V_out/(V_in - V_out)" },
  "rc-time-constant": { tau: "R*C", R: "tau/C", C: "tau/R" },
  "rc-charging-voltage": { V_c: "V_0*(1 - exp(-t/tau))", V_0: "V_c/(1 - exp(-t/tau))", t: "-tau*log(1 - V_c/V_0)", tau: "-t/log(1 - V_c/V_0)" },
  "rc-charging-current": { i: "V_0/R*exp(-t/tau)", V_0: "i*R*exp(t/tau)", R: "V_0/i*exp(-t/tau)", t: "tau*log(V_0/(i*R))", tau: "t/log(V_0/(i*R))" },
  "rc-discharge-voltage": { V_c: "V_0*exp(-t/tau)", V_0: "V_c*exp(t/tau)", t: "tau*log(V_0/V_c)", tau: "t/log(V_0/V_c)" },
  "rl-time-constant": { tau: "L/R", L: "tau*R", R: "L/tau" },
  "rl-current-growth": { I: "V_0/R*(1 - exp(-t/tau))", V_0: "I*R/(1 - exp(-t/tau))", R: "V_0/I*(1 - exp(-t/tau))", t: "-tau*log(1 - I*R/V_0)", tau: "-t/log(1 - I*R/V_0)" },
  "rl-current-decay": { I: "I_0*exp(-t/tau)", I_0: "I*exp(t/tau)", t: "tau*log(I_0/I)", tau: "t/log(I_0/I)" },
  "lc-resonant-frequency": { omega_0: "1/sqrt(L*C)", L: "1/(omega_0^2*C)", C: "1/(omega_0^2*L)" },
  "ac-voltage-waveform": { v: "V_0*cos(omega*t + phi)", V_0: "v/cos(omega*t + phi)" },
  "ac-average-power": { P_avg: "V_rms*I_rms*cos(phi)", V_rms: "P_avg/(I_rms*cos(phi))", I_rms: "P_avg/(V_rms*cos(phi))", phi: "acos(P_avg/(V_rms*I_rms))" },
  "coupling-coefficient": { k: "M/sqrt(L_p*L_s)", M: "k*sqrt(L_p*L_s)", L_p: "M^2/(k^2*L_s)", L_s: "M^2/(k^2*L_p)" },
  "transformer-voltage-ratio": { V_s: "V_p*N_s/N_p", V_p: "V_s*N_p/N_s", N_s: "N_p*V_s/V_p", N_p: "N_s*V_p/V_s" },
  "ideal-transformer-power": { V_p: "V_s*I_s/I_p", I_p: "V_s*I_s/V_p", V_s: "V_p*I_p/I_s", I_s: "V_p*I_p/V_s" },
  "transformer-current-ratio": { I_s: "I_p*N_p/N_s", I_p: "I_s*N_s/N_p", N_p: "N_s*I_s/I_p", N_s: "N_p*I_p/I_s" },
  "transmission-line-wave-speed": { v: "1/sqrt(L*C)", L: "1/(v^2*C)", C: "1/(v^2*L)" },
  "characteristic-impedance": { Z_0: "sqrt(L/C)", L: "Z_0^2*C", C: "L/Z_0^2" },
  "reflection-coefficient": { Gamma: "(Z_L - Z_0)/(Z_L + Z_0)", Z_L: "Z_0*(1 + Gamma)/(1 - Gamma)", Z_0: "Z_L*(1 - Gamma)/(1 + Gamma)" },
  "standing-wave-ratio": { SWR: "(1 + Gamma)/(1 - Gamma)", Gamma: "(SWR - 1)/(SWR + 1)" },

  // ── Maxwell's equations ──
  "field-momentum-density": { g: "S/c^2", S: "g*c^2" },
  "radiation-pressure": { P: "(1 + rho)*I/c", rho: "P*c/I - 1", I: "P*c/(1 + rho)" },
  "solar-sail-acceleration": { a: "(1 + rho)*I*A/(m*c)", rho: "a*m*c/(I*A) - 1", I: "a*m*c/((1 + rho)*A)", A: "a*m*c/((1 + rho)*I)", m: "(1 + rho)*I*A/(a*c)" },
  "sunlight-intensity": { I: "L/(4*pi*r^2)", L: "4*pi*r^2*I", r: "sqrt(L/(4*pi*I))" },

  // ── EM waves in vacuum ──
  "malus-law": { I: "I_0*cos(theta)^2", I_0: "I/cos(theta)^2", theta: "acos(sqrt(I/I_0))" },

  // ── Waves in matter and optics ──
  "slab-time-delay": { dt: "(n - 1)*L/c", n: "1 + c*dt/L", L: "c*dt/(n - 1)" },
  "refractive-index-from-permittivity": { n: "sqrt(epsilon_r*mu_r)", epsilon_r: "n^2/mu_r", mu_r: "n^2/epsilon_r" },
  "abbe-number": { V_d: "(n_d - 1)/(n_F - n_C)", n_d: "1 + V_d*(n_F - n_C)", n_F: "n_C + (n_d - 1)/V_d", n_C: "n_F - (n_d - 1)/V_d" },
  "skin-depth": { delta: "sqrt(2/(mu*sigma*omega))", mu: "2/(sigma*omega*delta^2)", sigma: "2/(mu*omega*delta^2)", omega: "2/(mu*sigma*delta^2)" },
  "fresnel-reflection-s": { r_s: "(n_1*cos(theta_i) - n_2*cos(theta_t))/(n_1*cos(theta_i) + n_2*cos(theta_t))" },
  "fresnel-transmission-s": { t_s: "2*n_1*cos(theta_i)/(n_1*cos(theta_i) + n_2*cos(theta_t))" },
  "fresnel-reflection-p": { r_p: "(n_1*cos(theta_t) - n_2*cos(theta_i))/(n_1*cos(theta_t) + n_2*cos(theta_i))" },
  "fresnel-transmission-p": { t_p: "2*n_1*cos(theta_i)/(n_2*cos(theta_i) + n_1*cos(theta_t))" },
  "reflectance": { R: "r^2", r: "sqrt(R)" },
  "transmittance": { T: "n_2*cos(theta_t)/(n_1*cos(theta_i))*t^2", t: "sqrt(T*n_1*cos(theta_i)/(n_2*cos(theta_t)))" },
  "brewster-angle": { theta_B: "atan(n_2/n_1)", n_2: "n_1*tan(theta_B)", n_1: "n_2/tan(theta_B)" },
  "critical-angle": { theta_c: "asin(n_2/n_1)", n_2: "n_1*sin(theta_c)", n_1: "n_2/sin(theta_c)" },
  "evanescent-decay-length": { d: "lambda_0/(2*pi*sqrt(n_1^2*sin(theta_i)^2 - n_2^2))", lambda_0: "2*pi*d*sqrt(n_1^2*sin(theta_i)^2 - n_2^2)" },
  "frustrated-tir-transmission": { T: "exp(-2*d_gap/d)", d_gap: "-d*log(T)/2", d: "-2*d_gap/log(T)" },
  "thin-lens-equation": { f: "1/(1/s_o + 1/s_i)", s_o: "f*s_i/(s_i - f)", s_i: "f*s_o/(s_o - f)" },
  "lens-magnification": { m: "-s_i/s_o", s_i: "-m*s_o", s_o: "-s_i/m" },
  "lensmakers-equation": { f: "1/((n - 1)*(1/R_1 - 1/R_2))", n: "1 + 1/(f*(1/R_1 - 1/R_2))", R_1: "1/(1/(f*(n - 1)) + 1/R_2)", R_2: "1/(1/R_1 - 1/(f*(n - 1)))" },
  "path-phase-difference": { dphi: "2*pi*dL/lambda", lambda: "2*pi*dL/dphi", dL: "lambda*dphi/(2*pi)" },
  "double-slit-fringe-position": { y_m: "m*lambda*L/d", m: "y_m*d/(lambda*L)", lambda: "y_m*d/(m*L)", L: "y_m*d/(m*lambda)", d: "m*lambda*L/y_m" },
  "thin-film-phase-difference": { dphi: "4*pi*n_f*d/lambda + pi", n_f: "(dphi - pi)*lambda/(4*pi*d)", d: "(dphi - pi)*lambda/(4*pi*n_f)", lambda: "4*pi*n_f*d/(dphi - pi)" },
  "newtons-rings-radius": { r_m: "sqrt(m*lambda*R)", m: "r_m^2/(lambda*R)", lambda: "r_m^2/(m*R)", R: "r_m^2/(m*lambda)" },
  "single-slit-first-minimum": { theta_min: "asin(lambda/a)", lambda: "a*sin(theta_min)", a: "lambda/sin(theta_min)" },
  "double-refraction-walkoff": { dx: "d*(tan(theta_o) - tan(theta_e))", d: "dx/(tan(theta_o) - tan(theta_e))", theta_o: "atan(dx/d + tan(theta_e))", theta_e: "atan(tan(theta_o) - dx/d)" },
  "wave-plate-retardation": { dphi: "2*pi*(n_e - n_o)*d/lambda", lambda: "2*pi*(n_e - n_o)*d/dphi", n_e: "n_o + lambda*dphi/(2*pi*d)", n_o: "n_e - lambda*dphi/(2*pi*d)", d: "lambda*dphi/(2*pi*(n_e - n_o))" },
  "fiber-numerical-aperture": { NA: "sqrt(n_1^2 - n_2^2)", n_1: "sqrt(NA^2 + n_2^2)", n_2: "sqrt(n_1^2 - NA^2)" },
  "fiber-acceptance-angle": { theta_a: "asin(NA)", NA: "sin(theta_a)" },
  "waveguide-cutoff-frequency": { f_c: "c/2*sqrt((m/a)^2 + (n/b)^2)", a: "m/sqrt((2*f_c/c)^2 - (n/b)^2)", b: "n/sqrt((2*f_c/c)^2 - (m/a)^2)" },

  // ── Radiation ──
  "lienard-power-perpendicular": { P: "gamma^4*q^2*a^2/(6*pi*epsilon_0*c^3)", gamma: "(6*pi*epsilon_0*c^3*P/(q^2*a^2))^(1/4)", a: "sqrt(6*pi*epsilon_0*c^3*P)/(q*gamma^2)", q: "sqrt(6*pi*epsilon_0*c^3*P)/(a*gamma^2)" },
  "lienard-power-parallel": { P: "gamma^6*q^2*a^2/(6*pi*epsilon_0*c^3)", gamma: "(6*pi*epsilon_0*c^3*P/(q^2*a^2))^(1/6)", a: "sqrt(6*pi*epsilon_0*c^3*P)/(q*gamma^3)", q: "sqrt(6*pi*epsilon_0*c^3*P)/(a*gamma^3)" },
  "thomson-cross-section": { sigma_T: "8*pi*r_e^2/3", r_e: "sqrt(3*sigma_T/(8*pi))" },
  "classical-electron-radius": { r_e: "q^2/(4*pi*epsilon_0*m_e*c^2)" },
  "dipole-far-field": { E: "-mu_0*p_0*omega^2*sin(theta)*cos(omega*(t - r/c))/(4*pi*r)", p_0: "-4*pi*r*E/(mu_0*omega^2*sin(theta)*cos(omega*(t - r/c)))" },
  "dipole-radiation-pattern": { dPdOmega: "mu_0*p_0^2*omega^4*sin(theta)^2/(32*pi^2*c)", p_0: "4*pi/(omega^2*sin(theta))*sqrt(2*c*dPdOmega/mu_0)", theta: "asin(sqrt(32*pi^2*c*dPdOmega/(mu_0*p_0^2*omega^4)))" },
  "dipole-radiated-power": { P: "mu_0*p_0^2*omega^4/(12*pi*c)", p_0: "sqrt(12*pi*c*P/mu_0)/omega^2", omega: "(12*pi*c*P/(mu_0*p_0^2))^(1/4)" },
  "short-dipole-radiation-resistance": { R_rad: "2*pi/3*mu_0*c*(L/lambda)^2", L: "lambda*sqrt(3*R_rad/(2*pi*mu_0*c))", lambda: "L*sqrt(2*pi*mu_0*c/(3*R_rad))" },
  "half-wave-dipole-pattern": { F: "(cos(pi/2*cos(theta))/sin(theta))^2" },
  "antenna-effective-aperture": { A_eff: "G*lambda^2/(4*pi)", G: "4*pi*A_eff/lambda^2", lambda: "sqrt(4*pi*A_eff/G)" },
  "friis-transmission-equation": { P_r: "P_t*G_t*G_r*(lambda/(4*pi*r))^2", P_t: "P_r/(G_t*G_r)*(4*pi*r/lambda)^2", G_t: "P_r/(P_t*G_r)*(4*pi*r/lambda)^2", G_r: "P_r/(P_t*G_t)*(4*pi*r/lambda)^2", lambda: "4*pi*r*sqrt(P_r/(P_t*G_t*G_r))", r: "lambda/(4*pi)*sqrt(P_t*G_t*G_r/P_r)" },
  "free-space-path-loss": { FSPL: "20*log10(4*pi*r/lambda)", r: "lambda/(4*pi)*10^(FSPL/20)", lambda: "4*pi*r*10^(-FSPL/20)" },
  "synchrotron-power": { P: "q^2*c*beta^4*gamma^4/(6*pi*epsilon_0*R^2)", R: "q*beta^2*gamma^2*sqrt(c/(6*pi*epsilon_0*P))", gamma: "(6*pi*epsilon_0*R^2*P/(q^2*c))^(1/4)/beta" },
  "synchrotron-critical-frequency": { omega_c: "3*gamma^3*c/(2*R)", gamma: "cbrt(2*omega_c*R/(3*c))", R: "3*gamma^3*c/(2*omega_c)" },
  "synchrotron-energy-loss-per-turn": { dE: "e^2*gamma^4/(3*epsilon_0*R)", gamma: "(3*epsilon_0*R*dE/e^2)^(1/4)", R: "e^2*gamma^4/(3*epsilon_0*dE)" },
  "bremsstrahlung-cutoff-energy": { E_max: "e*U", U: "E_max/e" },
  "duane-hunt-limit": { lambda_min: "h*c/(e*U)", U: "h*c/(e*lambda_min)" },
  "radiation-reaction-time": { tau_0: "q^2/(6*pi*epsilon_0*m*c^3)", q: "sqrt(6*pi*epsilon_0*m*c^3*tau_0)", m: "q^2/(6*pi*epsilon_0*c^3*tau_0)" },
  "runaway-acceleration": { a: "a_0*exp(t/tau_0)", a_0: "a*exp(-t/tau_0)", t: "tau_0*log(a/a_0)", tau_0: "t/log(a/a_0)" },

  // ── Electromagnetism and relativity ──
  "parallel-wires-force": { f: "mu_0*I^2/(2*pi*d)", I: "sqrt(2*pi*d*f/mu_0)", d: "mu_0*I^2/(2*pi*f)" },
  "moving-wire-net-charge": { rho_net: "e*n_0*(gamma - 1/gamma)", n_0: "rho_net/(e*(gamma - 1/gamma))" },

  // ── Foundations ──
  "flux-quantum-period": { Phi_0: "h/q", q: "h/Phi_0" },
  "dirac-quantization-condition": { q: "2*pi*n*hbar/g", g: "2*pi*n*hbar/q", n: "q*g/(2*pi*hbar)" },
  "schwinger-anomalous-moment": { a_e: "alpha/(2*pi)", alpha: "2*pi*a_e" },
};

/**
 * Entries of this branch that state several relations at once. Same format and
 * rules as `EQUATION_RELATIONS` in ../equation-exprs.ts, which spreads this in.
 * A slug is here or in the table above, never both.
 */
export const ELECTROMAGNETISM_MORE_RELATIONS: Readonly<Record<string, readonly EquationRelation[]>> = {
  // ── Circuits ──
  // Q = (1/R)√(L/C) = ω₀L/R; the two are equal because ω₀ = 1/√(LC), which
  // the page gives as the meaning of ω₀.
  "rlc-quality-factor": [
    { label: "from R, L and C", exprs: { Q: "sqrt(L/C)/R", R: "sqrt(L/C)/Q", L: "Q^2*R^2*C", C: "L/(Q^2*R^2)" } },
    { label: "from the resonant frequency", exprs: { Q: "omega_0*L/R", omega_0: "Q*R/L", L: "Q*R/omega_0", R: "omega_0*L/Q" } },
    { label: "resonant frequency", exprs: { omega_0: "1/sqrt(L*C)", L: "1/(omega_0^2*C)", C: "1/(omega_0^2*L)" } },
  ],
  // Δω ≈ R/L = ω₀/Q, with Q = ω₀L/R as the page defines it.
  "rlc-bandwidth": [
    { label: "from R and L", exprs: { dw: "R/L", R: "L*dw", L: "R/dw" } },
    { label: "from the quality factor", exprs: { dw: "omega_0/Q", omega_0: "Q*dw", Q: "omega_0/dw" } },
    { label: "quality factor", exprs: { Q: "omega_0*L/R", omega_0: "Q*R/L", L: "Q*R/omega_0", R: "omega_0*L/Q" } },
  ],
  // P_loss = I²R = (P_load/V)²R, with I = P_load/V.
  "transmission-line-loss": [
    {
      label: "from delivered power and voltage",
      exprs: { P_loss: "(P_load/V)^2*R", P_load: "V*sqrt(P_loss/R)", V: "P_load*sqrt(R/P_loss)", R: "P_loss*(V/P_load)^2" },
    },
    { label: "from the current", exprs: { P_loss: "I^2*R", I: "sqrt(P_loss/R)", R: "P_loss/I^2" } },
    { label: "line current", exprs: { I: "P_load/V", P_load: "I*V", V: "P_load/I" } },
  ],

  // ── Optics ──
  // L_c = cτ_c = λ²/Δλ. The spectral form was the solver's first; the last
  // relation is the two stated ones put together.
  "coherence-length": [
    { label: "from the spectral width", exprs: { L_c: "lambda^2/dlambda", lambda: "sqrt(L_c*dlambda)", dlambda: "lambda^2/L_c" } },
    { label: "from the coherence time", exprs: { L_c: "c*tau_c", tau_c: "L_c/c" } },
    {
      label: "coherence time from the spectral width",
      exprs: { tau_c: "lambda^2/(c*dlambda)", lambda: "sqrt(c*tau_c*dlambda)", dlambda: "lambda^2/(c*tau_c)" },
    },
  ],

  // ── Radiation ──
  // r_t = c/ω = λ/2π, equal because λ = 2πc/ω.
  "dipole-near-far-boundary": [
    { label: "from the angular frequency", exprs: { r_t: "c/omega", omega: "c/r_t" } },
    { label: "from the wavelength", exprs: { r_t: "lambda/(2*pi)", lambda: "2*pi*r_t" } },
    { label: "wavelength and angular frequency", exprs: { lambda: "2*pi*c/omega", omega: "2*pi*c/lambda" } },
  ],
  // The two components of the quasi-static field; p is the moment at the
  // retarded time, a number here.
  "dipole-near-field": [
    {
      label: "radial component",
      exprs: {
        E_r: "2*p*cos(theta)/(4*pi*epsilon_0*r^3)",
        p: "4*pi*epsilon_0*r^3*E_r/(2*cos(theta))",
        r: "cbrt(2*p*cos(theta)/(4*pi*epsilon_0*E_r))",
        theta: "acos(4*pi*epsilon_0*r^3*E_r/(2*p))",
      },
    },
    {
      label: "component along θ",
      exprs: {
        E_theta: "p*sin(theta)/(4*pi*epsilon_0*r^3)",
        p: "4*pi*epsilon_0*r^3*E_theta/sin(theta)",
        r: "cbrt(p*sin(theta)/(4*pi*epsilon_0*E_theta))",
        theta: "asin(4*pi*epsilon_0*r^3*E_theta/p)",
      },
    },
  ],

  // ── Electromagnetism and relativity ──
  // cρ' = γ(cρ − βJ_x) divided through by c, and J'_x = γ(J_x − βcρ). γ and β
  // are both symbols of the entry; the last relation is the one that ties them.
  "four-current-boost": [
    {
      label: "charge density",
      exprs: {
        rho_new: "gamma*(rho - beta*J_x/c)",
        rho: "rho_new/gamma + beta*J_x/c",
        J_x: "c*(rho - rho_new/gamma)/beta",
        beta: "c*(rho - rho_new/gamma)/J_x",
        gamma: "rho_new/(rho - beta*J_x/c)",
      },
    },
    {
      label: "current density",
      exprs: {
        J_x_new: "gamma*(J_x - beta*c*rho)",
        J_x: "J_x_new/gamma + beta*c*rho",
        rho: "(J_x - J_x_new/gamma)/(beta*c)",
        beta: "(J_x - J_x_new/gamma)/(c*rho)",
        gamma: "J_x_new/(J_x - beta*c*rho)",
      },
    },
    { label: "Lorentz factor", exprs: { gamma: "1/sqrt(1 - beta^2)", beta: "sqrt(1 - 1/gamma^2)" } },
  ],

  // ── Foundations ──
  // Δφ = qΦ_B/ħ = 2πΦ_B/Φ₀, with Φ₀ = h/|q| = 2πħ/|q|.
  "aharonov-bohm-phase": [
    { label: "from the charge", exprs: { dphi: "q*Phi_B/hbar", q: "hbar*dphi/Phi_B", Phi_B: "hbar*dphi/q" } },
    { label: "from the flux quantum", exprs: { dphi: "2*pi*Phi_B/Phi_0", Phi_B: "dphi*Phi_0/(2*pi)", Phi_0: "2*pi*Phi_B/dphi" } },
    { label: "flux quantum (q found as a magnitude)", exprs: { Phi_0: "2*pi*hbar/abs(q)", q: "2*pi*hbar/Phi_0" } },
  ],
};
