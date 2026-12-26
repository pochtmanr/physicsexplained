import { MECHANICS_MORE_EXPRS, MECHANICS_MORE_RELATIONS } from "./equation-exprs-more/classical-mechanics";
import { ELECTROMAGNETISM_MORE_EXPRS, ELECTROMAGNETISM_MORE_RELATIONS } from "./equation-exprs-more/electromagnetism";
import { QUANTUM_MORE_EXPRS, QUANTUM_MORE_RELATIONS } from "./equation-exprs-more/quantum";
import { RELATIVITY_MORE_EXPRS, RELATIVITY_MORE_RELATIONS } from "./equation-exprs-more/relativity";
import { THERMODYNAMICS_MORE_EXPRS, THERMODYNAMICS_MORE_RELATIONS } from "./equation-exprs-more/thermodynamics";

/**
 * Equations in a form a program can evaluate, for the MCP server's
 * `solve_equation`. By equation slug, then by the key of the symbol the
 * expression gives (the keys of `Equation.symbols`). The first entry of each
 * equation is the formula as the page states it; the rest are its
 * rearrangements, matching `Equation.forms`.
 *
 * Expressions are mathjs syntax over the symbol keys, in the units the
 * symbols declare: SI, with angles in radians. Where a symbol declares another
 * unit (°, °C, °F, h) the expression takes and gives that unit, converting
 * inside. Only scalar arithmetic passes
 * `checkSafeExpr`, plus the solver's own functions (`SOLVER_FUNCTIONS` in
 * lib/mcp/solve.ts: `ellipk`), which plot expressions cannot use. Each equation here is ONE relation between its symbols:
 * `tests/mcp/equation-exprs.test.ts` draws random values, evaluates the first
 * entry and checks that every other entry is consistent with it, so a wrong
 * rearrangement fails the tests.
 *
 * Equations that are integrals, inequalities or cross products are left out
 * on purpose. One that states several relations at once (a chain, or a set
 * such as the kinematic equations) goes in `EQUATION_RELATIONS` below, never
 * here. A vector equation along one line
 * (F = qE, p = mv) is given for one component. A formula followed by the
 * definition or value of a constant (M = σT⁴, σ = …) is given as the formula,
 * with the constant as a symbol that has a value.
 */
export const EQUATION_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // Per-branch additions, one file each (lib/content/equation-exprs-more/).
  ...MECHANICS_MORE_EXPRS,
  ...ELECTROMAGNETISM_MORE_EXPRS,
  ...RELATIVITY_MORE_EXPRS,
  ...THERMODYNAMICS_MORE_EXPRS,
  ...QUANTUM_MORE_EXPRS,
  // ── Relativity ──────────────────────────────────────────────────────────
  // The emission-theory test c' = c + kv. The page's "k = 0" is the measured
  // result, not a second relation, so k stays a symbol to give or to find.
  "light-speed-moving-source": {
    c_prime: "c + k*v",
    k: "(c_prime - c)/v",
    v: "(c_prime - c)/k",
    c: "c_prime - k*v",
  },

  // ── Kinematics ──────────────────────────────────────────────────────────
  "velocity-time-relation": { v: "v0 + a*t", v0: "v - a*t", a: "(v - v0)/t", t: "(v - v0)/a" },
  "position-time-relation": {
    d: "v0*t + a*t^2/2",
    a: "2*(d - v0*t)/t^2",
    v0: "d/t - a*t/2",
    t: "(-v0 + sqrt(v0^2 + 2*a*d))/a",
  },
  "kinematic-v-squared": {
    v: "sqrt(v0^2 + 2*a*d)",
    d: "(v^2 - v0^2)/(2*a)",
    a: "(v^2 - v0^2)/(2*d)",
    v0: "sqrt(v^2 - 2*a*d)",
  },
  "mean-speed-theorem": { d: "(v0 + v)*t/2", t: "2*d/(v0 + v)", v: "2*d/t - v0", v0: "2*d/t - v" },
  "free-fall-time": { t: "sqrt(2*h/g)", h: "g*t^2/2", g: "2*h/t^2" },
  "incline-acceleration": {
    a: "g*sin(theta)/(1 + k)",
    g: "(1 + k)*a/sin(theta)",
    theta: "asin((1 + k)*a/g)",
    k: "g*sin(theta)/a - 1",
  },
  "relative-velocity-1d": { vClose: "vA + vB", vA: "vClose - vB", vB: "vClose - vA" },

  // ── Projectiles ─────────────────────────────────────────────────────────
  "projectile-trajectory": {
    y: "x*tan(theta) - g*x^2/(2*v0^2*cos(theta)^2)",
    v0: "x/cos(theta)*sqrt(g/(2*(x*tan(theta) - y)))",
  },
  "projectile-time-of-flight": {
    T: "2*v0*sin(theta)/g",
    v0: "g*T/(2*sin(theta))",
    theta: "asin(g*T/(2*v0))",
  },
  "projectile-peak-height": {
    H: "v0^2*sin(theta)^2/(2*g)",
    v0: "sqrt(2*g*H)/sin(theta)",
    theta: "asin(sqrt(2*g*H)/v0)",
  },
  "projectile-range": {
    R: "v0^2*sin(2*theta)/g",
    v0: "sqrt(g*R/sin(2*theta))",
    theta: "asin(g*R/v0^2)/2",
  },
  "safety-parabola": { y: "v0^2/(2*g) - g*x^2/(2*v0^2)", v0: "sqrt(g*(y + sqrt(x^2 + y^2)))" },
  "projectile-best-angle-from-height": {
    thetaBest: "atan(v0/sqrt(v0^2 + 2*g*h))",
    h: "v0^2/(2*g)*(1/tan(thetaBest)^2 - 1)",
  },

  // ── Forces ──────────────────────────────────────────────────────────────
  "newtons-second-law": { F: "m*a", a: "F/m", m: "F/a" },
  "weight-equation": { W: "m*g", m: "W/g", g: "W/m" },
  "apparent-weight": { N: "m*(g + a)", a: "N/m - g", m: "N/(g + a)" },
  "kinetic-friction": { f_k: "mu_k*N", mu_k: "f_k/N", N: "f_k/mu_k" },
  "angle-of-repose": { theta_c: "atan(mu_s)", mu_s: "tan(theta_c)" },
  "sliding-acceleration-on-slope": {
    a: "g*(sin(theta) - mu_k*cos(theta))",
    mu_k: "tan(theta) - a/(g*cos(theta))",
  },
  "drag-force-quadratic": {
    F_d: "rho*C_d*A*v^2/2",
    v: "sqrt(2*F_d/(rho*C_d*A))",
    C_d: "2*F_d/(rho*A*v^2)",
  },
  "reynolds-number": { Re: "rho*v*L/eta", v: "Re*eta/(rho*L)" },
  "fall-with-quadratic-drag": { v: "v_t*tanh(g*t/v_t)", t: "v_t/g*atanh(v/v_t)" },

  // ── Circular motion and rotating frames ─────────────────────────────────
  "centripetal-acceleration": { ac: "v^2/r", v: "sqrt(ac*r)", r: "v^2/ac" },
  "centripetal-force": { Fc: "m*v^2/r", v: "sqrt(Fc*r/m)", r: "m*v^2/Fc", m: "Fc*r/v^2" },
  "angular-speed-from-period": { omega: "2*pi/T", T: "2*pi/omega" },
  "tangential-speed": { v: "omega*r", omega: "v/r", r: "v/omega" },
  "flat-bend-top-speed": { vmax: "sqrt(mus*g*r)", r: "vmax^2/(mus*g)", mus: "vmax^2/(g*r)" },
  "banked-curve-angle": {
    theta: "atan(v^2/(g*r))",
    v: "sqrt(g*r*tan(theta))",
    r: "v^2/(g*tan(theta))",
  },
  "loop-minimum-speed": { vmin: "sqrt(g*r)", r: "vmin^2/g" },
  "circular-orbit-speed": { v: "sqrt(G*M/r)", r: "G*M/v^2", M: "v^2*r/G" },
  "centrifugal-force": {
    F_cf: "m*Omega^2*r",
    Omega: "sqrt(F_cf/(m*r))",
    r: "F_cf/(m*Omega^2)",
    m: "F_cf/(Omega^2*r)",
  },
  "galilean-velocity-addition": { u: "up + v", up: "u - v", v: "u - up" },
  "accelerating-cabin-miss": { d: "a/g*h", a: "d/h*g", h: "g/a*d" },

  // ── Electrostatics ──────────────────────────────────────────────────────
  "coulombs-law": {
    F: "k*abs(q_1*q_2)/r^2",
    r: "sqrt(k*abs(q_1*q_2)/F)",
    q_1: "F*r^2/(k*abs(q_2))",
  },
  "coulomb-constant": { k: "1/(4*pi*epsilon_0)", epsilon_0: "1/(4*pi*k)" },
  "charge-quantization": { Q: "N*e", N: "Q/e" },
  "dipole-force-on-axis": { F: "2*k*Q*q*d/r^3", r: "cbrt(2*k*Q*q*d/F)" },
  "electric-field-point-charge": { E: "k*abs(q)/r^2", q: "E*r^2/k", r: "sqrt(k*abs(q)/E)" },
  "electric-force-from-field": { F: "q*E", E: "F/q", q: "F/E" },
  "electric-dipole-torque": {
    tau: "p*E*sin(theta)",
    p: "tau/(E*sin(theta))",
    E: "tau/(p*sin(theta))",
  },
  "electron-beam-deflection": {
    Y: "V_d*L/(2*d*V_a)*(L/2 + D)",
    V_d: "2*d*V_a*Y/(L*(L/2 + D))",
    V_a: "V_d*L/(2*d*Y)*(L/2 + D)",
  },
  "gauss-spherical-field": {
    E: "Q_enc/(4*pi*epsilon_0*r^2)",
    Q_enc: "4*pi*epsilon_0*r^2*E",
    r: "sqrt(Q_enc/(4*pi*epsilon_0*E))",
  },
  "gauss-line-charge-field": {
    E: "lambda/(2*pi*epsilon_0*r)",
    lambda: "2*pi*epsilon_0*r*E",
    r: "lambda/(2*pi*epsilon_0*E)",
  },
  "gauss-plane-field": { E: "sigma/(2*epsilon_0)", sigma: "2*epsilon_0*E" },
  "field-jump-at-charged-surface": {
    sigma: "epsilon_0*(E_out - E_in)",
    E_out: "E_in + sigma/epsilon_0",
  },
  "electric-potential-point-charge": { V: "k*q/r", q: "V*r/k", r: "k*q/V" },
  "potential-difference-uniform-field": { DV: "E*d", E: "DV/d", d: "DV/E" },
  "capacitance-definition": { C: "Q/V", Q: "C*V", V: "Q/C" },
  "sphere-capacitance": { C: "4*pi*eps_0*R", R: "C/(4*pi*eps_0)" },
  "capacitance-parallel-plate": {
    C: "kappa*eps_0*A/d",
    A: "C*d/(kappa*eps_0)",
    d: "kappa*eps_0*A/C",
    kappa: "C*d/(eps_0*A)",
  },
  "capacitor-energy": { U: "C*V^2/2", V: "sqrt(2*U/C)", C: "2*U/V^2" },
  "capacitor-charging-loss": { W_heat: "C*V^2/(2*N)", N: "C*V^2/(2*W_heat)" },
  "field-energy-density": { u: "eps_0*E^2/2", E: "sqrt(2*u/eps_0)" },
  "maximum-field-energy-density": {
    u_max: "kappa*eps_0*E_max^2/2",
    E_max: "sqrt(2*u_max/(kappa*eps_0))",
  },
  "conductor-surface-field": { E: "sigma/epsilon0", sigma: "epsilon0*E" },
  "joined-spheres-field": { E1: "E2*R2/R1" },
  "sphere-breakdown-potential": { Vmax: "Emax*R", R: "Vmax/Emax", Emax: "Vmax/R" },
  "spheroid-tip-field": { Etip: "Ewaist*a/b" },
  "image-charge-plane-force": {
    F: "q^2/(4*pi*epsilon_0*(2*d)^2)",
    d: "abs(q)/(4*sqrt(pi*epsilon_0*F))",
    q: "4*d*sqrt(pi*epsilon_0*F)",
  },
  "induced-charge-plane": {
    sigma: "-q*d/(2*pi*(x^2 + d^2)^(3/2))",
    q: "-2*pi*(x^2 + d^2)^(3/2)*sigma/d",
  },
  "induced-charge-in-disc": { Q: "-q*(1 - d/sqrt(w^2 + d^2))" },
  "image-charge-energy": { W: "q^2/(16*pi*epsilon_0*d)", d: "q^2/(16*pi*epsilon_0*W)" },
  "image-force-grounded-sphere": {
    F: "q^2*R*a/(4*pi*epsilon_0*(a^2 - R^2)^2)",
    q: "abs(a^2 - R^2)*sqrt(4*pi*epsilon_0*F/(R*a))",
  },
  "image-charge-insulated-sphere": { q_second: "Q + q*R/a", Q: "q_second - q*R/a" },

  // ── Light and relativity ────────────────────────────────────────────────
  "fizeau-toothed-wheel": {
    c: "4*N*L*n/(2*k - 1)",
    n: "(2*k - 1)*c/(4*N*L)",
    L: "(2*k - 1)*c/(4*N*n)",
  },
  "foucault-rotating-mirror": { c: "8*pi*n*L*r/d", d: "8*pi*n*L*r/c", n: "c*d/(8*pi*L*r)" },
  "speed-of-light-from-constants": {
    c: "1/sqrt(mu0*eps0)",
    eps0: "1/(mu0*c^2)",
    mu0: "1/(eps0*c^2)",
  },
  "plane-wave-field-ratio": { E: "c*B", B: "E/c" },
  "speed-from-standing-wave": { v: "2*a*f", a: "v/(2*f)", f: "v/(2*a)" },
  "round-trip-along-motion": {
    t: "2*L/c/(1 - v^2/c^2)",
    L: "c*t/2*(1 - v^2/c^2)",
    v: "c*sqrt(1 - 2*L/(c*t))",
  },
  "round-trip-across-motion": {
    t: "2*L/c/sqrt(1 - v^2/c^2)",
    L: "c*t/2*sqrt(1 - v^2/c^2)",
    v: "c*sqrt(1 - (2*L/(c*t))^2)",
  },
  "fringe-shift-on-turning": {
    N: "2*L/lambda*v^2/c^2",
    v: "c*sqrt(lambda*N/(2*L))",
    L: "lambda*N/2*c^2/v^2",
  },
  "fitzgerald-lorentz-contraction": {
    L_par: "L*sqrt(1 - v^2/c^2)",
    L: "L_par/sqrt(1 - v^2/c^2)",
    v: "c*sqrt(1 - (L_par/L)^2)",
  },
  "fresnel-drag": { u: "c/n + v*(1 - 1/n^2)", v: "(u - c/n)/(1 - 1/n^2)" },
  "time-dilation": { dt: "gamma*dtau", dtau: "dt/gamma", gamma: "dt/dtau" },
  "lorentz-factor": { gamma: "1/sqrt(1 - v^2/c^2)", v: "c*sqrt(1 - 1/gamma^2)" },
  "relativity-of-simultaneity": {
    dt_prime: "-gamma*v*dx/c^2",
    dx: "-c^2*dt_prime/(gamma*v)",
  },
  "time-interval-between-frames": {
    dt_prime: "gamma*(dt - v*dx/c^2)",
    dt: "dt_prime/gamma + v*dx/c^2",
  },
  "frame-of-simultaneity": { v: "c^2*dt/dx", dt: "v*dx/c^2" },

  // ── More of the first modules ───────────────────────────────────────────
  "free-fall-acceleration": { a: "g", g: "a" },
  "flux-through-solid-angle": {
    dPhi_E: "q*dOmega/(4*pi*epsilon_0)",
    q: "4*pi*epsilon_0*dPhi_E/dOmega",
    dOmega: "4*pi*epsilon_0*dPhi_E/q",
  },
  // Vectors along one line: the expressions hold for each component.
  "electric-dipole-moment": { p: "q*d", q: "p/d", d: "p/q" },
  "fictitious-force-linear": { F_fict: "-m*a_frame", a_frame: "-F_fict/m", m: "-F_fict/a_frame" },
  "momentum-in-moving-frame": { Pp: "P - M*v", P: "Pp + M*v", v: "(P - Pp)/M", M: "(P - Pp)/v" },
  // These three declare their angle in degrees, and the Foucault period in hours.
  "accelerating-frame-tilt": {
    theta: "atan(a/g)*180/pi",
    a: "g*tan(theta*pi/180)",
    g: "a/tan(theta*pi/180)",
  },
  "coriolis-horizontal-acceleration": {
    a: "2*Omega*v*sin(phi*pi/180)",
    v: "a/(2*Omega*sin(phi*pi/180))",
    phi: "asin(a/(2*Omega*v))*180/pi",
  },
  "foucault-period": {
    T_F: "T_sid/sin(phi*pi/180)",
    phi: "asin(T_sid/T_F)*180/pi",
    T_sid: "T_F*sin(phi*pi/180)",
  },
  "fringe-shift-with-angle": {
    N: "L/lambda*v^2/c^2*cos(2*theta)",
    v: "c*sqrt(lambda*N/(L*cos(2*theta)))",
    L: "lambda*N*c^2/(v^2*cos(2*theta))",
    lambda: "L*v^2*cos(2*theta)/(N*c^2)",
    theta: "acos(lambda*N*c^2/(L*v^2))/2",
  },
  "light-clock-triangle": {
    dt: "2*L/sqrt(c^2 - v^2)",
    L: "dt/2*sqrt(c^2 - v^2)",
    v: "sqrt(c^2 - (2*L/dt)^2)",
  },
  "lorentz-factor-low-speed": { gamma: "1 + v^2/(2*c^2)", v: "c*sqrt(2*(gamma - 1))" },
  "light-signal-synchronisation": {
    t_B: "(t_A + t_A_prime)/2",
    t_A_prime: "2*t_B - t_A",
    t_A: "2*t_B - t_A_prime",
  },
  "leading-clocks-lag": {
    t_rear: "t_front + v*L_0/c^2",
    t_front: "t_rear - v*L_0/c^2",
    v: "c^2*(t_rear - t_front)/L_0",
    L_0: "c^2*(t_rear - t_front)/v",
  },
  "interval-between-events": {
    s2: "(c*dt)^2 - dx^2",
    dt: "sqrt(s2 + dx^2)/c",
    dx: "sqrt((c*dt)^2 - s2)",
  },

  // ── Oscillations ────────────────────────────────────────────────────────
  "small-angle-pendulum-period": { T: "2*pi*sqrt(L/g)", L: "g*(T/(2*pi))^2", g: "L*(2*pi/T)^2" },
  "pendulum-frequency": { omega: "sqrt(g/L)", L: "g/omega^2", g: "omega^2*L" },
  "pendulum-energy-conservation": { v: "sqrt(2*g*h)", h: "v^2/(2*g)", g: "v^2/(2*h)" },
  "small-angle-period-correction": {
    T: "T0*(1 + theta0^2/16 + 11*theta0^4/3072)",
    T0: "T/(1 + theta0^2/16 + 11*theta0^4/3072)",
  },
  "spring-frequency": { omega: "sqrt(k/m)", k: "m*omega^2", m: "k/omega^2" },
  "shm-energy": { E: "k*A^2/2", A: "sqrt(2*E/k)", k: "2*E/A^2" },
  "shm-position": { x: "A*cos(omega*t + phi)", A: "x/cos(omega*t + phi)" },
  "shm-velocity": { v: "-A*omega*sin(omega*t + phi)", A: "-v/(omega*sin(omega*t + phi))" },
  "shm-acceleration": { a: "-A*omega^2*cos(omega*t + phi)", A: "-a/(omega^2*cos(omega*t + phi))" },
  "damped-oscillator-position": {
    x: "A0*exp(-gamma*t/2)*cos(omega_1*t + phi)",
    A0: "x*exp(gamma*t/2)/cos(omega_1*t + phi)",
  },
  "damped-amplitude-decay": {
    A: "A0*exp(-gamma*t/2)",
    A0: "A*exp(gamma*t/2)",
    gamma: "2*log(A0/A)/t",
    t: "2*log(A0/A)/gamma",
  },
  "q-factor": { Q: "omega0/gamma", omega0: "Q*gamma", gamma: "omega0/Q" },
  "driven-oscillator-amplitude": {
    A: "(F0/m)/sqrt((omega0^2 - omega_d^2)^2 + (gamma*omega_d)^2)",
    F0: "A*m*sqrt((omega0^2 - omega_d^2)^2 + (gamma*omega_d)^2)",
    m: "F0/(A*sqrt((omega0^2 - omega_d^2)^2 + (gamma*omega_d)^2))",
  },
  "damped-natural-frequency": {
    omega_1: "sqrt(omega0^2 - gamma^2/4)",
    omega0: "sqrt(omega_1^2 + gamma^2/4)",
    gamma: "2*sqrt(omega0^2 - omega_1^2)",
  },

  // ── Energy, momentum, angular momentum ──────────────────────────────────
  "work-constant-force": {
    W: "F*d*cos(theta)",
    F: "W/(d*cos(theta))",
    d: "W/(F*cos(theta))",
    theta: "acos(W/(F*d))",
  },
  "kinetic-energy": { KE: "m*v^2/2", v: "sqrt(2*KE/m)", m: "2*KE/v^2" },
  "work-energy-theorem": {
    W_net: "m*v^2/2 - m*v0^2/2",
    v: "sqrt(v0^2 + 2*W_net/m)",
    v0: "sqrt(v^2 - 2*W_net/m)",
    m: "2*W_net/(v^2 - v0^2)",
  },
  "gravitational-potential-energy": { PE: "m*g*h", h: "PE/(m*g)", m: "PE/(g*h)" },
  "spring-potential-energy": { PE: "k*x^2/2", x: "sqrt(2*PE/k)", k: "2*PE/x^2" },
  "linear-momentum": { p: "m*v", v: "p/m", m: "p/v" },
  "perfectly-inelastic-collision": {
    v_prime: "(m1*v1 + m2*v2)/(m1 + m2)",
    v1: "((m1 + m2)*v_prime - m2*v2)/m1",
    v2: "((m1 + m2)*v_prime - m1*v1)/m2",
  },
  "center-of-mass": {
    x_cm: "(m1*x1 + m2*x2)/(m1 + m2)",
    x1: "((m1 + m2)*x_cm - m2*x2)/m1",
    x2: "((m1 + m2)*x_cm - m1*x1)/m2",
  },
  "angular-momentum-point": {
    L: "m*v*r*sin(theta)",
    v: "L/(m*r*sin(theta))",
    r: "L/(m*v*sin(theta))",
    m: "L/(v*r*sin(theta))",
  },
  "angular-momentum-rigid": { L: "I*omega", omega: "L/I", I: "L/omega" },
  "angular-momentum-conservation": {
    omega2: "I1*omega1/I2",
    omega1: "I2*omega2/I1",
    I2: "I1*omega1/omega2",
    I1: "I2*omega2/omega1",
  },
  "areal-velocity": { dAdt: "L/(2*m)", L: "2*m*dAdt", m: "L/(2*dAdt)" },

  // ── Quanta and matter waves ─────────────────────────────────────────────
  "planck-law": {
    B: "2*h*c^2/lambda^5/(exp(h*c/(lambda*k_B*T)) - 1)",
    T: "h*c/(lambda*k_B*log(1 + 2*h*c^2/(lambda^5*B)))",
  },
  "wien-displacement": { lambda_max: "b/T", T: "b/lambda_max" },
  "stefan-boltzmann-law": { M: "sigma*T^4", T: "(M/sigma)^(1/4)" },
  "rayleigh-jeans-law": {
    B: "2*c*k_B*T/lambda^4",
    T: "B*lambda^4/(2*c*k_B)",
    lambda: "(2*c*k_B*T/B)^(1/4)",
  },
  "einstein-photoelectric-equation": { K_max: "h*nu - phi", nu: "(K_max + phi)/h", phi: "h*nu - K_max" },
  "compton-shift-formula": {
    dlambda: "h/(m_e*c)*(1 - cos(theta))",
    theta: "acos(1 - dlambda*m_e*c/h)",
  },
  "compton-wavelength": { lambda_C: "h/(m_e*c)" },
  "bohr-energy-levels": {
    E_n: "-m_e*e^4/(8*eps0^2*h^2)*Z^2/n^2",
    n: "Z*sqrt(-m_e*e^4/(8*eps0^2*h^2*E_n))",
    Z: "n*sqrt(-8*eps0^2*h^2*E_n/(m_e*e^4))",
  },
  "rydberg-formula-hydrogen": {
    lambda: "1/(R*Z^2*(1/n1^2 - 1/n2^2))",
    n2: "1/sqrt(1/n1^2 - 1/(lambda*R*Z^2))",
    n1: "1/sqrt(1/n2^2 + 1/(lambda*R*Z^2))",
  },
  "bohr-orbit-radius": { r_n: "n^2*a0/Z", n: "sqrt(r_n*Z/a0)", Z: "n^2*a0/r_n" },
  "franck-hertz-dip-spacing": {
    DU: "(1 + lambda/L*(2*n - 1))*E_a/e",
    E_a: "e*DU/(1 + lambda/L*(2*n - 1))",
    lambda: "L*(e*DU/E_a - 1)/(2*n - 1)",
  },
  "de-broglie-relation": { lambda: "h/p", p: "h/lambda" },
  "matter-wavelength-from-kinetic-energy": {
    lambda: "h*c/sqrt(K^2 + 2*K*m*c^2)",
    K: "sqrt((h*c/lambda)^2 + (m*c^2)^2) - m*c^2",
  },
  "electron-wavelength-from-voltage": {
    lambda: "h/sqrt(2*m_e*e*V)",
    V: "h^2/(2*m_e*e*lambda^2)",
  },
  "surface-row-diffraction": {
    lambda: "D*sin(phi)/n",
    phi: "asin(n*lambda/D)",
    D: "n*lambda/sin(phi)",
    n: "D*sin(phi)/lambda",
  },
  "bragg-law": {
    lambda: "2*d*sin(theta)/n",
    theta: "asin(n*lambda/(2*d))",
    d: "n*lambda/(2*sin(theta))",
    n: "2*d*sin(theta)/lambda",
  },
  "two-path-probability": {
    P: "P1 + P2 + 2*sqrt(P1*P2)*cos(phi)",
    phi: "acos((P - P1 - P2)/(2*sqrt(P1*P2)))",
  },
  "fringe-visibility-contrast": {
    V: "(P_max - P_min)/(P_max + P_min)",
    P_min: "P_max*(1 - V)/(1 + V)",
    P_max: "P_min*(1 + V)/(1 - V)",
  },
  "matter-dispersion-relation": {
    omega: "hbar*k^2/(2*m)",
    k: "sqrt(2*m*omega/hbar)",
    m: "hbar*k^2/(2*omega)",
  },
  "packet-spreading": {
    sigma: "sigma0*sqrt(1 + (hbar*t/(2*m*sigma0^2))^2)",
    t: "2*m*sigma0^2/hbar*sqrt((sigma/sigma0)^2 - 1)",
    m: "hbar*t/(2*sigma0^2*sqrt((sigma/sigma0)^2 - 1))",
  },
  "two-slit-phase-difference": {
    phi: "2*pi*d*sin(theta)/lambda",
    lambda: "2*pi*d*sin(theta)/phi",
    d: "phi*lambda/(2*pi*sin(theta))",
    theta: "asin(phi*lambda/(2*pi*d))",
  },
  "bohr-frequency-condition": {
    nu: "(E_upper - E_lower)/h",
    E_upper: "E_lower + h*nu",
    E_lower: "E_upper - h*nu",
  },
  "rydberg-constant": { R_inf: "m_e*e^4/(8*eps0^2*h^3*c)" },
  "larmor-radiated-power": {
    P: "e^2*a^2/(6*pi*eps0*c^3)",
    a: "sqrt(6*pi*eps0*c^3*P)/abs(e)",
  },
  "classical-atom-lifetime": { t: "a0^3/(4*r_e^2*c)", a0: "cbrt(4*r_e^2*c*t)" },
  "wavelength-inside-crystal": {
    lambda_inside: "h/sqrt(2*m_e*e*(V + V0))",
    V0: "h^2/(2*m_e*e*lambda_inside^2) - V",
    V: "h^2/(2*m_e*e*lambda_inside^2) - V0",
  },
  "matter-wave-phase-velocity": { v_p: "c^2/v", v: "c^2/v_p" },

  // ── Electric flux ───────────────────────────────────────────────────────
  "electric-flux-flat-surface": {
    Phi_E: "E*A*cos(theta)",
    E: "Phi_E/(A*cos(theta))",
    A: "Phi_E/(E*cos(theta))",
    theta: "acos(Phi_E/(E*A))",
  },

  // ── Temperature and heat ────────────────────────────────────────────────
  // Temperatures here are in the units the symbols declare (°C, °F or K).
  "celsius-to-fahrenheit": { T_F: "9/5*T_C + 32", T_C: "5/9*(T_F - 32)" },
  "celsius-to-kelvin": { T_K: "T_C + 273.15", T_C: "T_K - 273.15" },
  "newtons-law-of-cooling": {
    T: "T_eq + (T0 - T_eq)*exp(-k*t)",
    T0: "T_eq + (T - T_eq)*exp(k*t)",
    t: "log((T0 - T_eq)/(T - T_eq))/k",
    k: "log((T0 - T_eq)/(T - T_eq))/t",
    T_eq: "(T - T0*exp(-k*t))/(1 - exp(-k*t))",
  },
  "temperature-rise-from-work": { DT: "W/(m*c)", W: "m*c*DT", m: "W/(c*DT)", c: "W/(m*DT)" },
  "joule-paddle-wheel": {
    DT: "m*g*h/(m_w*c)",
    h: "m_w*c*DT/(m*g)",
    c: "m*g*h/(m_w*DT)",
    m: "m_w*c*DT/(g*h)",
    m_w: "m*g*h/(c*DT)",
  },
  "specific-heat-equation": { Q: "m*c*DT", DT: "Q/(m*c)", c: "Q/(m*DT)", m: "Q/(c*DT)" },
  "dulong-petit-law": { C_molar: "3*R" },
  "mayers-relation": { C_p: "C_v + R", C_v: "C_p - R" },
  "calorimetry-heat-balance": {
    c_s: "m_w*c_w*(T_eq - T_w)/(m_s*(T_s - T_eq))",
    T_eq: "(m_s*c_s*T_s + m_w*c_w*T_w)/(m_s*c_s + m_w*c_w)",
    T_s: "T_eq + m_w*c_w*(T_eq - T_w)/(m_s*c_s)",
    T_w: "T_eq - m_s*c_s*(T_s - T_eq)/(m_w*c_w)",
    m_s: "m_w*c_w*(T_eq - T_w)/(c_s*(T_s - T_eq))",
    m_w: "m_s*c_s*(T_s - T_eq)/(c_w*(T_eq - T_w))",
    c_w: "m_s*c_s*(T_s - T_eq)/(m_w*(T_eq - T_w))",
  },
  "latent-heat-fusion": { Q: "m*L_f", m: "Q/L_f", L_f: "Q/m" },
  "latent-heat-vaporisation": { Q: "m*L_v", m: "Q/L_v", L_v: "Q/m" },
  "clausius-clapeyron-relation": {
    dPdT: "L/(T*DV)",
    L: "T*DV*dPdT",
    T: "L/(DV*dPdT)",
    DV: "L/(T*dPdT)",
  },
};

/** One relation of an equation that states several: its rearrangements, formula first. */
export interface EquationRelation {
  /** A short name, where the relations need telling apart ("linear drag"). */
  label?: string;
  /** By the key of the symbol each expression gives, as in `EQUATION_EXPRS`. */
  exprs: Readonly<Record<string, string>>;
}

/**
 * Equations whose entry states several relations at once: a chain
 * (V = Q/4πε₀R = ER), a pair (x = …, y = …) or a set (the kinematic
 * equations). By slug, a list of relations; each is what an `EQUATION_EXPRS`
 * entry is, a formula followed by its rearrangements, over some of the
 * equation's symbols, and is round-tripped by the same test. A slug is in one
 * table or the other, never both.
 *
 * `solveEquation` uses the first relation, in the order written here, that
 * contains the symbol asked for, has every other symbol known and gives a
 * real number; it never chains two relations. So put the relation the page
 * states first, first. A relation the page only implies (a form it lists
 * under `forms`, the product of two stated ones) may follow the stated ones.
 * Two branches of one relation (± roots, the earlier and the later time) are
 * two relations with labels.
 */
export const EQUATION_RELATIONS: Readonly<Record<string, readonly EquationRelation[]>> = {
  // Per-branch additions, one file each (lib/content/equation-exprs-more/).
  ...MECHANICS_MORE_RELATIONS,
  ...ELECTROMAGNETISM_MORE_RELATIONS,
  ...RELATIVITY_MORE_RELATIONS,
  ...THERMODYNAMICS_MORE_RELATIONS,
  ...QUANTUM_MORE_RELATIONS,
  // ── Kinematics and vectors ──────────────────────────────────────────────
  "kinematic-equations": [
    { label: "velocity and time", exprs: { v: "v0 + a*t", v0: "v - a*t", a: "(v - v0)/t", t: "(v - v0)/a" } },
    {
      label: "position and time",
      exprs: {
        x: "x0 + v0*t + a*t^2/2",
        x0: "x - v0*t - a*t^2/2",
        v0: "(x - x0)/t - a*t/2",
        a: "2*(x - x0 - v0*t)/t^2",
        t: "(-v0 + sqrt(v0^2 + 2*a*(x - x0)))/a",
      },
    },
    {
      label: "velocity and position",
      exprs: {
        v: "sqrt(v0^2 + 2*a*(x - x0))",
        v0: "sqrt(v^2 - 2*a*(x - x0))",
        a: "(v^2 - v0^2)/(2*(x - x0))",
        x: "x0 + (v^2 - v0^2)/(2*a)",
        x0: "x - (v^2 - v0^2)/(2*a)",
      },
    },
  ],
  "vector-magnitude": [
    { label: "magnitude", exprs: { v: "sqrt(vx^2 + vy^2)", vx: "sqrt(v^2 - vy^2)", vy: "sqrt(v^2 - vx^2)" } },
    { label: "direction", exprs: { theta: "atan2(vy, vx)", vy: "vx*tan(theta)", vx: "vy/tan(theta)" } },
  ],
  "velocity-decomposition": [
    { label: "horizontal component", exprs: { vx: "v0*cos(theta)", v0: "vx/cos(theta)", theta: "acos(vx/v0)" } },
    { label: "vertical component", exprs: { vy: "v0*sin(theta)", v0: "vy/sin(theta)", theta: "asin(vy/v0)" } },
    { label: "magnitude", exprs: { v0: "sqrt(vx^2 + vy^2)", vx: "sqrt(v0^2 - vy^2)", vy: "sqrt(v0^2 - vx^2)" } },
    { label: "direction", exprs: { theta: "atan2(vy, vx)", vy: "vx*tan(theta)", vx: "vy/tan(theta)" } },
  ],
  "projectile-position": [
    {
      label: "horizontal position",
      exprs: { x: "v0*cos(theta)*t", v0: "x/(cos(theta)*t)", t: "x/(v0*cos(theta))", theta: "acos(x/(v0*t))" },
    },
    {
      label: "height (for t, the later time at that height)",
      exprs: {
        y: "v0*sin(theta)*t - g*t^2/2",
        v0: "(y + g*t^2/2)/(sin(theta)*t)",
        theta: "asin((y + g*t^2/2)/(v0*t))",
        g: "2*(v0*sin(theta)*t - y)/t^2",
        t: "(v0*sin(theta) + sqrt(v0^2*sin(theta)^2 - 2*g*y))/g",
      },
    },
    {
      label: "height, the earlier time at that height",
      exprs: { t: "(v0*sin(theta) - sqrt(v0^2*sin(theta)^2 - 2*g*y))/g", y: "v0*sin(theta)*t - g*t^2/2" },
    },
  ],
  "quadratic-formula": [
    {
      label: "root with +",
      exprs: {
        x: "(-b + sqrt(b^2 - 4*a*c))/(2*a)",
        a: "-(b*x + c)/x^2",
        b: "-(a*x^2 + c)/x",
        c: "-(a*x^2 + b*x)",
      },
    },
    {
      label: "root with −",
      exprs: {
        x: "(-b - sqrt(b^2 - 4*a*c))/(2*a)",
        a: "-(b*x + c)/x^2",
        b: "-(a*x^2 + c)/x",
        c: "-(a*x^2 + b*x)",
      },
    },
  ],

  // ── Drag ────────────────────────────────────────────────────────────────
  "drag-force-linear": [
    { label: "drag force", exprs: { F_d: "b*v", b: "F_d/v", v: "F_d/b" } },
    { label: "Stokes coefficient of a sphere", exprs: { b: "6*pi*eta*r", eta: "b/(6*pi*r)", r: "b/(6*pi*eta)" } },
    {
      label: "Stokes drag on a sphere",
      exprs: { F_d: "6*pi*eta*r*v", eta: "F_d/(6*pi*r*v)", r: "F_d/(6*pi*eta*v)", v: "F_d/(6*pi*eta*r)" },
    },
  ],
  "terminal-velocity": [
    { label: "linear drag", exprs: { v_t: "m*g/b", m: "b*v_t/g", b: "m*g/v_t", g: "b*v_t/m" } },
    {
      label: "quadratic drag",
      exprs: {
        v_t: "sqrt(2*m*g/(rho*C_d*A))",
        m: "rho*C_d*A*v_t^2/(2*g)",
        C_d: "2*m*g/(rho*A*v_t^2)",
        rho: "2*m*g/(C_d*A*v_t^2)",
        A: "2*m*g/(rho*C_d*v_t^2)",
        g: "rho*C_d*A*v_t^2/(2*m)",
      },
    },
  ],
  "fall-with-linear-drag": [
    {
      label: "speed at time t",
      exprs: {
        v: "v_t*(1 - exp(-t/tau))",
        v_t: "v/(1 - exp(-t/tau))",
        t: "-tau*log(1 - v/v_t)",
        tau: "-t/log(1 - v/v_t)",
      },
    },
    { label: "time constant from mass and drag", exprs: { tau: "m/b", m: "tau*b", b: "m/tau" } },
    { label: "time constant from terminal speed", exprs: { tau: "v_t/g", v_t: "g*tau", g: "v_t/tau" } },
  ],

  // ── Relativity (Galilean limit) ─────────────────────────────────────────
  "galilean-transformation": [
    { label: "position", exprs: { xp: "x - v*t", x: "xp + v*t", v: "(x - xp)/t", t: "(x - xp)/v" } },
    { label: "transverse position", exprs: { yp: "y", y: "yp" } },
    { label: "time", exprs: { tp: "t", t: "tp" } },
  ],
  "wave-speed-in-moving-frame": [
    { label: "along the motion", exprs: { c_along: "c - v", c: "c_along + v", v: "c - c_along" } },
    { label: "against the motion", exprs: { c_against: "c + v", c: "c_against - v", v: "c_against - c" } },
    {
      label: "frame speed from the two measurements",
      exprs: { v: "(c_against - c_along)/2", c_against: "c_along + 2*v", c_along: "c_against - 2*v" },
    },
    {
      label: "wave speed from the two measurements",
      exprs: { c: "(c_against + c_along)/2", c_against: "2*c - c_along", c_along: "2*c - c_against" },
    },
  ],

  // ── Electrostatics ──────────────────────────────────────────────────────
  "charged-sphere-potential": [
    { label: "from the charge", exprs: { V: "Q/(4*pi*epsilon0*R)", Q: "4*pi*epsilon0*R*V", R: "Q/(4*pi*epsilon0*V)" } },
    { label: "from the surface field", exprs: { V: "E*R", E: "V/R", R: "V/E" } },
  ],
  "capacitor-plate-force": [
    { label: "from charge and field", exprs: { F: "Q*E/2", Q: "2*F/E", E: "2*F/Q" } },
    { label: "from field and area", exprs: { F: "eps_0*E^2*A/2", E: "sqrt(2*F/(eps_0*A))", A: "2*F/(eps_0*E^2)" } },
    { label: "from charge and area", exprs: { F: "Q^2/(2*eps_0*A)", Q: "sqrt(2*eps_0*A*F)", A: "Q^2/(2*eps_0*F)" } },
  ],
  "uniform-ball-interior-field": [
    {
      label: "from the total charge",
      exprs: {
        E: "Q*r/(4*pi*epsilon_0*R^3)",
        Q: "4*pi*epsilon_0*R^3*E/r",
        r: "4*pi*epsilon_0*R^3*E/Q",
        R: "cbrt(Q*r/(4*pi*epsilon_0*E))",
      },
    },
    { label: "from the charge density", exprs: { E: "rho*r/(3*epsilon_0)", rho: "3*epsilon_0*E/r", r: "3*epsilon_0*E/rho" } },
    { label: "density of the ball", exprs: { rho: "3*Q/(4*pi*R^3)", Q: "4*pi*R^3*rho/3", R: "cbrt(3*Q/(4*pi*rho))" } },
  ],
  "electric-potential-energy": [
    { label: "charge at a potential", exprs: { U: "q*V", q: "U/V", V: "U/q" } },
    {
      label: "two point charges",
      exprs: {
        U: "q1*q2/(4*pi*eps0*r)",
        r: "q1*q2/(4*pi*eps0*U)",
        q1: "4*pi*eps0*r*U/q2",
        q2: "4*pi*eps0*r*U/q1",
      },
    },
  ],
  "electric-dipole-far-field": [
    { label: "on the axis", exprs: { E_axis: "2*k*p/r^3", p: "E_axis*r^3/(2*k)", r: "cbrt(2*k*p/E_axis)" } },
    { label: "on the perpendicular bisector", exprs: { E_perp: "k*p/r^3", p: "E_perp*r^3/k", r: "cbrt(k*p/E_perp)" } },
  ],
  "image-charge-sphere": [
    { label: "image charge", exprs: { q_prime: "-q*R/a", q: "-q_prime*a/R", R: "-q_prime*a/q", a: "-q*R/q_prime" } },
    { label: "image position", exprs: { b: "R^2/a", a: "R^2/b", R: "sqrt(a*b)" } },
  ],
  "torsion-balance-force": [
    {
      label: "torque balance",
      exprs: {
        F: "D*alpha/(L*cos(theta/2))",
        D: "F*L*cos(theta/2)/alpha",
        alpha: "F*L*cos(theta/2)/D",
        L: "D*alpha/(F*cos(theta/2))",
        theta: "2*acos(D*alpha/(F*L))",
      },
    },
    { label: "separation of the balls", exprs: { d: "2*L*sin(theta/2)", theta: "2*asin(d/(2*L))", L: "d/(2*sin(theta/2))" } },
  ],

  // ── Quantum ─────────────────────────────────────────────────────────────
  "photon-energy": [
    { label: "from frequency", exprs: { E: "h*nu", nu: "E/h" } },
    { label: "from wavelength", exprs: { E: "h*c/lambda", lambda: "h*c/E" } },
  ],
  "photon-momentum": [
    { label: "from wavelength", exprs: { p: "h/lambda", lambda: "h/p" } },
    { label: "from energy", exprs: { p: "E/c", E: "p*c" } },
  ],
  "stopping-voltage-relation": [
    { label: "stopping voltage and kinetic energy", exprs: { V_s: "K_max/e", K_max: "e*V_s" } },
    { label: "Einstein's relation", exprs: { K_max: "h*nu - phi", nu: "(K_max + phi)/h", phi: "h*nu - K_max" } },
    { label: "stopping voltage from frequency", exprs: { V_s: "(h*nu - phi)/e", nu: "(e*V_s + phi)/h", phi: "h*nu - e*V_s" } },
  ],
  // The first link, v_g = dω/dk, is a derivative and is left out.
  "matter-group-velocity": [
    { label: "from wavenumber", exprs: { v_g: "hbar*k/m", k: "m*v_g/hbar", m: "hbar*k/v_g" } },
    { label: "from momentum", exprs: { v_g: "p/m", p: "m*v_g", m: "p/v_g" } },
  ],
  "powder-ring-radius": [
    { label: "exact", exprs: { r: "L*tan(2*theta)", L: "r/tan(2*theta)" } },
    { label: "small angles", exprs: { r: "lambda*L/d", lambda: "r*d/L", d: "lambda*L/r", L: "r*d/lambda" } },
  ],
  "matter-fringe-spacing": [
    { label: "fringe spacing", exprs: { Dy: "lambda*L/d", lambda: "Dy*d/L", L: "Dy*d/lambda", d: "lambda*L/Dy" } },
    { label: "de Broglie wavelength", exprs: { lambda: "h/p", p: "h/lambda" } },
  ],
  "whole-waves-around-an-orbit": [
    { label: "whole waves on the orbit", exprs: { lambda: "2*pi*r/n", r: "n*lambda/(2*pi)", n: "2*pi*r/lambda" } },
    { label: "angular momentum", exprs: { L: "n*h/(2*pi)", n: "2*pi*L/h" } },
  ],
  "rutherford-impact-parameter": [
    { label: "impact parameter", exprs: { b: "d/(2*tan(theta/2))", d: "2*b*tan(theta/2)" } },
    {
      label: "distance of closest approach",
      exprs: { d: "z*Z*e^2/(4*pi*eps0*K)", K: "z*Z*e^2/(4*pi*eps0*d)", Z: "4*pi*eps0*K*d/(z*e^2)" },
    },
  ],
  "franck-hertz-dip-voltage": [
    { label: "voltage of the n-th dip", exprs: { U_n: "U_c + n*E_a/e", U_c: "U_n - n*E_a/e", E_a: "(U_n - U_c)*e/n", n: "(U_n - U_c)*e/E_a" } },
    { label: "spacing of the dips", exprs: { DU: "E_a/e", E_a: "e*DU" } },
  ],

  // ── Mechanics ───────────────────────────────────────────────────────────
  "mechanical-power": [
    { label: "work over time", exprs: { P: "W/t", W: "P*t", t: "W/P" } },
    { label: "force times speed", exprs: { P: "F*v", F: "P/v", v: "P/F" } },
  ],
  "impulse-momentum": [
    { label: "force over a time", exprs: { J: "F*dt", F: "J/dt", dt: "J/F" } },
    { label: "change of momentum", exprs: { J: "dp", dp: "J" } },
  ],
  "rotational-kinetic-energy": [
    { label: "from angular speed", exprs: { KE: "I*omega^2/2", I: "2*KE/omega^2", omega: "sqrt(2*KE/I)" } },
    { label: "from angular momentum", exprs: { KE: "L^2/(2*I)", L: "sqrt(2*I*KE)", I: "L^2/(2*KE)" } },
  ],
  "coupled-normal-modes": [
    { label: "in-phase mode", exprs: { omega1: "omega0", omega0: "omega1" } },
    {
      label: "out-of-phase mode",
      exprs: { omega2: "sqrt(omega0^2 + omega_C^2)", omega_C: "sqrt(omega2^2 - omega0^2)", omega0: "sqrt(omega2^2 - omega_C^2)" },
    },
  ],
  "elastic-collision-1d": [
    { label: "the moving body afterwards", exprs: { v1_prime: "(m1 - m2)/(m1 + m2)*v1", v1: "v1_prime*(m1 + m2)/(m1 - m2)" } },
    { label: "the struck body afterwards", exprs: { v2_prime: "2*m1/(m1 + m2)*v1", v1: "v2_prime*(m1 + m2)/(2*m1)" } },
  ],

  // ── Relativity ──────────────────────────────────────────────────────────
  "lorentz-transformation": [
    { label: "time", exprs: { t_prime: "gamma*(t - v*x/c^2)", t: "t_prime/gamma + v*x/c^2" } },
    { label: "position", exprs: { x_prime: "gamma*(x - v*t)", x: "x_prime/gamma + v*t" } },
  ],
  "inverse-lorentz-transformation": [
    { label: "time", exprs: { t: "gamma*(t_prime + v*x_prime/c^2)", t_prime: "t/gamma - v*x_prime/c^2" } },
    { label: "position", exprs: { x: "gamma*(x_prime + v*t_prime)", x_prime: "x/gamma - v*t_prime" } },
  ],
  "four-momentum-boost": [
    { label: "energy", exprs: { E_prime: "gamma*(E - beta*c*p_x)", E: "E_prime/gamma + beta*c*p_x" } },
    { label: "momentum", exprs: { p_x_prime: "gamma*(p_x - beta*E/c)", p_x: "p_x_prime/gamma + beta*E/c" } },
  ],
  "lens-image-positions": [
    { label: "image outside the Einstein ring", exprs: { theta_plus: "(u + sqrt(u^2 + 4))/2", u: "theta_plus - 1/theta_plus" } },
    { label: "image inside the Einstein ring", exprs: { theta_minus: "(u - sqrt(u^2 + 4))/2", u: "theta_minus - 1/theta_minus" } },
  ],
  "kerr-horizons": [
    { label: "outer horizon", exprs: { r_plus: "M + sqrt(M^2 - a^2)" } },
    { label: "inner horizon", exprs: { r_minus: "M - sqrt(M^2 - a^2)" } },
  ],
  "null-coordinates": [
    { label: "retarded time", exprs: { u: "t - r", t: "u + r", r: "t - u" } },
    { label: "advanced time", exprs: { v: "t + r", t: "v - r", r: "v - t" } },
  ],
  "planck-length-and-energy": [
    { label: "Planck length", exprs: { l_P: "sqrt(hbar*G/c^3)" } },
    { label: "Planck energy", exprs: { E_P: "sqrt(hbar*c^5/G)" } },
  ],
  // T = 4√(L/g)·K(sin(θ₀/2)). `ellipk` is the solver's own function
  // (SOLVER_FUNCTIONS in lib/mcp/solve.ts), the complete elliptic integral by
  // the arithmetic-geometric mean. θ₀ has no closed form and is left out.
  "large-angle-pendulum-period": [
    {
      label: "period",
      exprs: {
        T: "4*sqrt(L/g)*ellipk(sin(theta0/2))",
        L: "g*(T/(4*ellipk(sin(theta0/2))))^2",
        g: "L*(4*ellipk(sin(theta0/2))/T)^2",
      },
    },
    { label: "elliptic integral", exprs: { K: "ellipk(sin(theta0/2))" } },
  ],
};
