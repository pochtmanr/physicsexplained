/**
 * Solver expressions for the relativity equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const RELATIVITY_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // ── Special Relativity: Time and Length ──
  "light-clock-period": { T_0: "2*h/c", h: "c*T_0/2" },
  "length-contraction": { L: "L_0/gamma", L_0: "gamma*L", gamma: "L_0/L" },
  "relativistic-velocity-addition": { u: "(u_prime + v)/(1 + u_prime*v/c^2)", u_prime: "(u - v)/(1 - u*v/c^2)", v: "(u - u_prime)/(1 - u*u_prime/c^2)" },
  "longitudinal-doppler-shift": { f_obs: "f_emit*sqrt((1 - beta)/(1 + beta))", f_emit: "f_obs*sqrt((1 + beta)/(1 - beta))", beta: "(f_emit^2 - f_obs^2)/(f_emit^2 + f_obs^2)" },
  "transverse-doppler-shift": { f_obs: "f_emit/gamma", f_emit: "gamma*f_obs", gamma: "f_emit/f_obs" },
  // ── Spacetime Geometry ──
  "world-line-slope": { beta: "v/c", v: "beta*c" },
  "invariant-interval": { s2: "c^2*dt^2 - dx^2 - dy^2 - dz^2", dt: "sqrt(s2 + dx^2 + dy^2 + dz^2)/c" },
  "proper-time-from-interval": { dtau: "sqrt(s2)/c", s2: "(c*dtau)^2" },
  // ── Relativistic Dynamics ──
  "relativistic-energy": { E: "gamma*m*c^2", gamma: "E/(m*c^2)", m: "E/(gamma*c^2)" },
  "relativistic-momentum": { p: "gamma*m*v", m: "p/(gamma*v)", v: "p/(gamma*m)", gamma: "p/(m*v)" },
  "energy-momentum-relation": { E: "sqrt((p*c)^2 + (m*c^2)^2)", p: "sqrt(E^2 - (m*c^2)^2)/c", m: "sqrt(E^2 - (p*c)^2)/c^2" },
  "rest-energy": { E_0: "m*c^2", m: "E_0/c^2" },
  "inelastic-merger-mass": { M_final: "2*gamma*m", m: "M_final/(2*gamma)", gamma: "M_final/(2*m)" },
  "pair-production-threshold": { E_th: "2*m_e*c^2*(1 + m_e/M_N)", M_N: "m_e/(E_th/(2*m_e*c^2) - 1)" },
  // ── Special Relativity: Applications and Paradoxes ──
  "bell-string-proper-separation": { D_proper: "gamma*D_0", D_0: "D_proper/gamma", gamma: "D_proper/D_0" },
  "rindler-acceleration-ratio": { a_rear: "a_front*(x_rear + D_0)/x_rear", a_front: "a_rear*x_rear/(x_rear + D_0)", D_0: "x_rear*(a_rear/a_front - 1)", x_rear: "D_0/(a_rear/a_front - 1)" },
  "orbiting-clock-velocity-shift": { rate: "sqrt(1 - beta^2) - 1", beta: "sqrt(1 - (1 + rate)^2)" },
  "orbiting-clock-gravitational-shift": { rate: "G*M/c^2*(1/R - 1/r)", r: "1/(1/R - rate*c^2/(G*M))", M: "rate*c^2/(G*(1/R - 1/r))" },
  // ── The Equivalence Principle ──
  "eotvos-parameter": { eta: "(m_g - m_i)/m_i", m_g: "m_i*(1 + eta)", m_i: "m_g/(1 + eta)" },
  "apparent-gravity-in-accelerating-lab": { g_apparent: "g_field - a_lab", g_field: "g_apparent + a_lab", a_lab: "g_field - g_apparent" },
  "tidal-acceleration-gradient": { da: "-2*G*M*dr/r^3", M: "-da*r^3/(2*G*dr)", dr: "-da*r^3/(2*G*M)", r: "(-2*G*M*dr/da)^(1/3)" },
  "gravitational-redshift-uniform-field": { dnu: "nu*g*h/c^2", h: "c^2*dnu/(g*nu)", g: "c^2*dnu/(h*nu)", nu: "c^2*dnu/(g*h)" },
  // ── Curved Spacetime and Tensor Calculus ──
  "sphere-holonomy": { dtheta: "A/R^2", A: "R^2*dtheta", R: "sqrt(A/dtheta)" },
  // ── Riemann Curvature and Einstein's Equations ──
  "newtonian-limit-metric-perturbation": { h_00: "-2*Phi/c^2", Phi: "-c^2*h_00/2" },
  // ── The Schwarzschild Solution and Tests of General Relativity ──
  "schwarzschild-radius": { r_s: "2*G*M/c^2", M: "r_s*c^2/(2*G)" },
  "schwarzschild-effective-potential": { V_eff: "(1 - r_s/r)*(1 + L^2/(m^2*c^2*r^2))", L: "m*c*r*sqrt(V_eff/(1 - r_s/r) - 1)" },
  "perihelion-advance-per-orbit": { dvarpi: "6*pi*G*M/(c^2*a*(1 - ecc^2))", a: "6*pi*G*M/(c^2*(1 - ecc^2)*dvarpi)", M: "c^2*a*(1 - ecc^2)*dvarpi/(6*pi*G)", ecc: "sqrt(1 - 6*pi*G*M/(c^2*a*dvarpi))" },
  "perihelion-advance-per-century": { dvarpi_cy: "dvarpi*(100/T)*(180*3600/pi)", dvarpi: "dvarpi_cy*(T/100)*pi/(180*3600)", T: "100*dvarpi/dvarpi_cy*(180*3600/pi)" },
  "light-deflection-angle": { alpha: "4*G*M/(c^2*b)", M: "alpha*c^2*b/(4*G)", b: "4*G*M/(c^2*alpha)" },
  "newtonian-light-deflection": { alpha_N: "2*G*M/(c^2*b)", M: "alpha_N*c^2*b/(2*G)", b: "2*G*M/(c^2*alpha_N)" },
  "einstein-radius": { theta_E: "sqrt(4*G*M/c^2*D_LS/(D_L*D_S))", M: "theta_E^2*c^2*D_L*D_S/(4*G*D_LS)", D_LS: "theta_E^2*c^2*D_L*D_S/(4*G*M)" },
  "radial-coordinate-speed-of-light": { v_r: "c*(1 - r_s/r)", r: "r_s/(1 - v_r/c)", r_s: "r*(1 - v_r/c)" },
  "shapiro-delay-one-way": { dt: "2*G*M/c^3*log((r_1 + sqrt(r_1^2 - b^2))*(r_2 + sqrt(r_2^2 - b^2))/b^2)", M: "dt*c^3/(2*G*log((r_1 + sqrt(r_1^2 - b^2))*(r_2 + sqrt(r_2^2 - b^2))/b^2))" },
  "ppn-light-deflection": { dtheta: "(1 + gamma)/2*4*G*M/(c^2*R)", gamma: "c^2*R*dtheta/(2*G*M) - 1" },
  // ── Black Holes ──
  "schwarzschild-time-dilation": { rate: "sqrt(1 - r_s/r)", r: "r_s/(1 - rate^2)", r_s: "r*(1 - rate^2)" },
  "eddington-finkelstein-outgoing-light": { slope: "(r - r_s)/(r + r_s)", r: "r_s*(1 + slope)/(1 - slope)", r_s: "r*(1 - slope)/(1 + slope)" },
  "river-model-inflow-speed": { v_river: "c*sqrt(r_s/r)", r: "r_s*c^2/v_river^2", r_s: "r*v_river^2/c^2" },
  "kerr-spin-parameter": { a: "J/(M*c)", J: "a*M*c", M: "J/(a*c)" },
  "ergosurface-radius": { r_E: "M + sqrt(M^2 - a^2*cos(theta)^2)", a: "sqrt(M^2 - (r_E - M)^2)/cos(theta)", theta: "acos(sqrt(M^2 - (r_E - M)^2)/a)" },
  "penrose-process-energy": { E_out: "E_in - E_captured", E_in: "E_out + E_captured", E_captured: "E_in - E_out" },
  "kerr-quadrupole-moment": { M_2: "-M*a^2", a: "sqrt(-M_2/M)", M: "-M_2/a^2" },
  "ringdown-waveform": { h: "A_0*exp(-t/tau)*cos(omega_R*t + phi)", A_0: "h/(exp(-t/tau)*cos(omega_R*t + phi))" },
  "horizon-area": { A: "16*pi*G^2*M^2/c^4", M: "c^2/(4*G)*sqrt(A/pi)" },
  "bekenstein-hawking-entropy": { S_BH: "k_B*c^3*A/(4*G*hbar)", A: "4*G*hbar*S_BH/(k_B*c^3)" },
  "hawking-temperature-from-surface-gravity": { T: "hbar*kappa/(2*pi*k_B*c)", kappa: "2*pi*k_B*c*T/hbar" },
  "hawking-temperature": { T_H: "hbar*c^3/(8*pi*G*M*k_B)", M: "hbar*c^3/(8*pi*G*k_B*T_H)" },
  "black-hole-evaporation-time": { tau: "5120*pi*G^2*M^3/(hbar*c^4)", M: "(hbar*c^4*tau/(5120*pi*G^2))^(1/3)" },
  // ── Gravitational Waves ──
  "gravitational-wave-dispersion": { omega: "c*k", k: "omega/c" },
  "polarization-recurrence-angle": { psi: "360/s", s: "360/psi" },
  "binary-gw-power": { P: "32/5*G^4/c^5*(m_1*m_2)^2*(m_1 + m_2)/a^5", a: "(32/5*G^4/c^5*(m_1*m_2)^2*(m_1 + m_2)/P)^(1/5)" },
  "chirp-mass": { Mc: "(m_1*m_2)^(3/5)/(m_1 + m_2)^(1/5)" },
  "chirp-frequency-evolution": { f_dot: "96/5*pi^(8/3)*(G*Mc/c^3)^(5/3)*f^(11/3)", Mc: "c^3/G*(5/96*pi^(-8/3)*f^(-11/3)*f_dot)^(3/5)", f: "(5/96*pi^(-8/3)*(G*Mc/c^3)^(-5/3)*f_dot)^(3/11)" },
  "inspiral-strain-amplitude": { h: "4/D*(G*Mc/c^2)^(5/3)*(pi*f/c)^(2/3)", D: "4/h*(G*Mc/c^2)^(5/3)*(pi*f/c)^(2/3)" },
  "interferometer-phase-shift": { dphi: "2*pi/lambda*2*B*h*L", h: "lambda*dphi/(4*pi*B*L)", L: "lambda*dphi/(4*pi*B*h)", B: "lambda*dphi/(4*pi*h*L)" },
  "gw-frequency-before-merger": { f_gw: "1/pi*(5/(256*tau))^(3/8)*(G*Mc/c^3)^(-5/8)", tau: "5/256*(G*Mc/c^3)^(-5/3)*(pi*f_gw)^(-8/3)", Mc: "c^3/G*((5/(256*tau))^(3/8)/(pi*f_gw))^(8/5)" },
  "detector-arrival-delay": { dt: "D/c*cos(theta)", theta: "acos(c*dt/D)", D: "c*dt/cos(theta)" },
  // ── Cosmology ──
  "proper-distance-scale-factor": { d_proper: "a*chi", chi: "d_proper/a", a: "d_proper/chi" },
  "cosmological-redshift": { z: "a_now/a_emit - 1", a_emit: "a_now/(1 + z)", a_now: "(1 + z)*a_emit" },
  "friedmann-equation": { H: "sqrt(8*pi*G*rho/3 - k*c^2/a^2 + Lambda*c^2/3)", rho: "3/(8*pi*G)*(H^2 + k*c^2/a^2 - Lambda*c^2/3)", Lambda: "3/c^2*(H^2 - 8*pi*G*rho/3 + k*c^2/a^2)", k: "a^2/c^2*(8*pi*G*rho/3 + Lambda*c^2/3 - H^2)" },
  "friedmann-acceleration-equation": { acc: "-4*pi*G/3*(rho + 3*p/c^2) + Lambda*c^2/3", rho: "-3/(4*pi*G)*(acc - Lambda*c^2/3) - 3*p/c^2", p: "-c^2/3*(3/(4*pi*G)*(acc - Lambda*c^2/3) + rho)", Lambda: "3/c^2*(acc + 4*pi*G/3*(rho + 3*p/c^2))" },
  "friedmann-density-parameters": { H: "H_0*sqrt(Omega_r/a^4 + Omega_m/a^3 + Omega_k/a^2 + Omega_L)", H_0: "H/sqrt(Omega_r/a^4 + Omega_m/a^3 + Omega_k/a^2 + Omega_L)", Omega_L: "(H/H_0)^2 - Omega_r/a^4 - Omega_m/a^3 - Omega_k/a^2" },
  "critical-density": { rho_crit: "3*H_0^2/(8*pi*G)", H_0: "sqrt(8*pi*G*rho_crit/3)" },
  "hubble-law": { v: "H_0*d", d: "v/H_0", H_0: "v/d" },
  "cmb-planck-spectrum": { B_nu: "2*h*nu^3/c^2/(exp(h*nu/(k_B*T)) - 1)", T: "h*nu/(k_B*log(1 + 2*h*nu^3/(c^2*B_nu)))" },
  "cmb-temperature-redshift": { T: "T_0*(1 + z)", z: "T/T_0 - 1", T_0: "T/(1 + z)" },
  "neutron-proton-freeze-out-ratio": { ratio: "exp(-Q/(k_B*T_f))", T_f: "-Q/(k_B*log(ratio))", Q: "-k_B*T_f*log(ratio)" },
  "primordial-helium-fraction": { Y_p: "2*ratio/(1 + ratio)", ratio: "Y_p/(2 - Y_p)" },
  "distance-modulus": { mu: "5*log10(d_L/10)", d_L: "10*10^(mu/5)" },
  "cosmological-constant-value": { Lambda: "3*Omega_L*H_0^2/c^2", Omega_L: "Lambda*c^2/(3*H_0^2)", H_0: "c*sqrt(Lambda/(3*Omega_L))" },
  // ── Frontiers ──
  "page-curve-entropy": { S_rad: "min(f, 1 - f)" },
  "information-in-hawking-radiation": { I_rad: "max(0, 2*f - 1)" },
  "kretschmann-scalar-schwarzschild": { K: "48*G^2*M^2/(c^4*r^6)", r: "(48*G^2*M^2/(c^4*K))^(1/6)", M: "c^2*r^3/G*sqrt(K/48)" },
};
