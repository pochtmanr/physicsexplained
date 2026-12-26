import type { EquationRelation } from "../equation-exprs";

/**
 * Solver expressions for the classical-mechanics equations added after the first pass.
 * Same format and rules as `EQUATION_EXPRS` in ../equation-exprs.ts, which
 * spreads this in; the round-trip test covers these too.
 */
export const MECHANICS_MORE_EXPRS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // ── Energy and work ─────────────────────────────────────────────────────
  // ½mv² + mgy = mgh: the mass cancels, so it is not needed.
  "mechanical-energy-conservation": {
    v: "sqrt(2*g*(h - y))",
    y: "h - v^2/(2*g)",
    h: "y + v^2/(2*g)",
    g: "v^2/(2*(h - y))",
  },
  "speed-from-fall-height": { v: "sqrt(2*g*h)", h: "v^2/(2*g)", g: "v^2/(2*h)" },

  // ── Momentum ────────────────────────────────────────────────────────────
  "inelastic-collision-energy-loss": { f: "m_B/(m_A + m_B)", m_A: "m_B*(1 - f)/f", m_B: "m_A*f/(1 - f)" },
  "tsiolkovsky-rocket-equation": {
    dv: "u*log(M0/M)",
    u: "dv/log(M0/M)",
    M0: "M*exp(dv/u)",
    M: "M0*exp(-dv/u)",
  },

  // ── Torque and rotation ─────────────────────────────────────────────────
  "torque-magnitude": {
    tau: "r*F*sin(theta)",
    F: "tau/(r*sin(theta))",
    r: "tau/(F*sin(theta))",
    theta: "asin(tau/(r*F))",
  },
  "rotational-second-law": { tau: "I*alpha", alpha: "tau/I", I: "tau/alpha" },
  "rolling-without-slipping": { v_cm: "omega*R", omega: "v_cm/R", R: "v_cm/omega" },
  "rolling-wheel-acceleration": {
    a_cm: "F/(m + I/R^2)",
    F: "a_cm*(m + I/R^2)",
    m: "F/a_cm - I/R^2",
    I: "R^2*(F/a_cm - m)",
    R: "sqrt(I/(F/a_cm - m))",
  },
  "rotational-work": { W: "tau*theta", tau: "W/theta", theta: "W/tau" },
  "rotational-power": { P: "tau*omega", tau: "P/omega", omega: "P/tau" },

  // ── Moment of inertia ───────────────────────────────────────────────────
  "moment-of-inertia-thin-rod-centre": { I: "m*L^2/12", m: "12*I/L^2", L: "sqrt(12*I/m)" },
  "moment-of-inertia-thin-rod-end": { I: "m*L^2/3", m: "3*I/L^2", L: "sqrt(3*I/m)" },
  "moment-of-inertia-ring": { I: "m*R^2", m: "I/R^2", R: "sqrt(I/m)" },
  "moment-of-inertia-solid-disk": { I: "m*R^2/2", m: "2*I/R^2", R: "sqrt(2*I/m)" },
  "moment-of-inertia-solid-sphere": { I: "2*m*R^2/5", m: "5*I/(2*R^2)", R: "sqrt(5*I/(2*m))" },
  "moment-of-inertia-spherical-shell": { I: "2*m*R^2/3", m: "3*I/(2*R^2)", R: "sqrt(3*I/(2*m))" },
  "moment-of-inertia-rectangular-plate": {
    I: "m*(a^2 + b^2)/12",
    m: "12*I/(a^2 + b^2)",
    a: "sqrt(12*I/m - b^2)",
    b: "sqrt(12*I/m - a^2)",
  },
  "parallel-axis-theorem": {
    I: "I_cm + M*d^2",
    I_cm: "I - M*d^2",
    d: "sqrt((I - I_cm)/M)",
    M: "(I - I_cm)/d^2",
  },
  "perpendicular-axis-theorem": { I_z: "I_x + I_y", I_x: "I_z - I_y", I_y: "I_z - I_x" },
  "radius-of-gyration": { I: "m*k^2", k: "sqrt(I/m)", m: "I/k^2" },
  "rolling-kinetic-energy": {
    KE: "m*v^2*(1 + I/(m*R^2))/2",
    v: "sqrt(2*KE/(m + I/R^2))",
    I: "R^2*(2*KE/v^2 - m)",
    m: "2*KE/v^2 - I/R^2",
    R: "sqrt(I/(2*KE/v^2 - m))",
  },
  "rolling-kinetic-energy-sum": {
    KE: "m*v^2/2 + I*omega^2/2",
    v: "sqrt((2*KE - I*omega^2)/m)",
    omega: "sqrt((2*KE - m*v^2)/I)",
    m: "(2*KE - I*omega^2)/v^2",
    I: "(2*KE - m*v^2)/omega^2",
  },

  // ── Gyroscopes, the wobbling Earth ──────────────────────────────────────
  "gyroscope-precession-rate": {
    Omega_p: "m*g*r/(I*omega_spin)",
    omega_spin: "m*g*r/(I*Omega_p)",
    r: "I*omega_spin*Omega_p/(m*g)",
    I: "m*g*r/(omega_spin*Omega_p)",
    m: "I*omega_spin*Omega_p/(g*r)",
  },
  "nutation-frequency": {
    omega_nut: "omega_spin*I_axial/I_transverse",
    omega_spin: "omega_nut*I_transverse/I_axial",
    I_axial: "omega_nut*I_transverse/omega_spin",
    I_transverse: "omega_spin*I_axial/omega_nut",
  },
  "euler-free-wobble-period": {
    T_Euler: "2*pi*A/(omega*(C - A))",
    omega: "2*pi*A/(T_Euler*(C - A))",
    C: "A*(1 + 2*pi/(omega*T_Euler))",
    A: "C/(1 + 2*pi/(omega*T_Euler))",
  },

  // ── Gravitation and orbits ──────────────────────────────────────────────
  "newtons-law-of-gravitation": {
    F: "G*M*m/r^2",
    r: "sqrt(G*M*m/F)",
    M: "F*r^2/(G*m)",
    m: "F*r^2/(G*M)",
    G: "F*r^2/(M*m)",
  },
  "centripetal-acceleration-from-period": { a: "4*pi^2*r/T^2", T: "2*pi*sqrt(r/a)", r: "a*T^2/(4*pi^2)" },
  "surface-gravity": { g: "G*M/R^2", M: "g*R^2/G", R: "sqrt(G*M/g)", G: "g*R^2/M" },
  "gravitational-potential": { Phi: "-G*M/r", r: "-G*M/Phi", M: "-Phi*r/G" },
  "gravitational-potential-energy-two-masses": {
    U: "-G*M*m/r",
    r: "-G*M*m/U",
    m: "-U*r/(G*M)",
    M: "-U*r/(G*m)",
  },
  "escape-velocity": { v_esc: "sqrt(2*G*M/r)", r: "2*G*M/v_esc^2", M: "v_esc^2*r/(2*G)" },
  "kepler-orbit-equation": {
    r: "a*(1 - e^2)/(1 + e*cos(theta))",
    a: "r*(1 + e*cos(theta))/(1 - e^2)",
    theta: "acos((a*(1 - e^2)/r - 1)/e)",
  },
  "keplers-third-law": {
    T: "2*pi*sqrt(a^3/(G*M))",
    a: "(G*M*T^2/(4*pi^2))^(1/3)",
    M: "4*pi^2*a^3/(G*T^2)",
  },
  "vis-viva-equation": {
    v: "sqrt(G*M*(2/r - 1/a))",
    a: "1/(2/r - v^2/(G*M))",
    r: "2/(v^2/(G*M) + 1/a)",
    M: "v^2/(G*(2/r - 1/a))",
  },
  "orbital-energy": { E: "-G*M*m/(2*a)", a: "-G*M*m/(2*E)", m: "-2*a*E/(G*M)", M: "-2*a*E/(G*m)" },
  "tidal-acceleration": {
    a_tidal: "2*G*M*d/r^3",
    r: "(2*G*M*d/a_tidal)^(1/3)",
    M: "a_tidal*r^3/(2*G*d)",
    d: "a_tidal*r^3/(2*G*M)",
  },
  "roche-limit": {
    d_Roche: "2.44*R_planet*(rho_planet/rho_moon)^(1/3)",
    R_planet: "d_Roche/2.44*(rho_moon/rho_planet)^(1/3)",
    rho_moon: "rho_planet*(2.44*R_planet/d_Roche)^3",
    rho_planet: "rho_moon*(d_Roche/(2.44*R_planet))^3",
  },

  // ── Pendulum and oscillations ───────────────────────────────────────────
  "pendulum-restoring-force": { F: "-m*g*sin(theta)", m: "-F/(g*sin(theta))", theta: "asin(-F/(m*g))" },
  "frequency-from-period": { f: "1/T", T: "1/f" },
  "pendulum-maximum-speed": {
    v_max: "sqrt(2*g*L*(1 - cos(theta0)))",
    theta0: "acos(1 - v_max^2/(2*g*L))",
    L: "v_max^2/(2*g*(1 - cos(theta0)))",
    g: "v_max^2/(2*L*(1 - cos(theta0)))",
  },
  "pendulum-kinetic-energy": {
    T: "m*L^2*theta_dot^2/2",
    theta_dot: "sqrt(2*T/(m*L^2))",
    m: "2*T/(L^2*theta_dot^2)",
    L: "sqrt(2*T/(m*theta_dot^2))",
  },
  "pendulum-potential-energy": {
    U: "m*g*L*(1 - cos(theta))",
    theta: "acos(1 - U/(m*g*L))",
    L: "U/(m*g*(1 - cos(theta)))",
    m: "U/(g*L*(1 - cos(theta)))",
  },
  "critical-damping": { gamma: "2*omega0", omega0: "gamma/2" },

  // ── Waves ───────────────────────────────────────────────────────────────
  "string-wave-speed": { v: "sqrt(T/mu)", T: "mu*v^2", mu: "T/v^2" },
  "travelling-sine-wave": { y: "A*sin(k*x - omega*t)", A: "y/sin(k*x - omega*t)" },
  "wavelength-from-wavenumber": { lambda: "2*pi/k", k: "2*pi/lambda" },
  "wave-phase-velocity": { v_p: "omega/k", omega: "v_p*k", k: "omega/v_p" },
  "wave-speed-frequency-wavelength": { v: "f*lambda", f: "v/lambda", lambda: "v/f" },
  "string-wave-energy-density": {
    u: "mu*A^2*omega^2/2",
    A: "sqrt(2*u/mu)/omega",
    omega: "sqrt(2*u/mu)/A",
    mu: "2*u/(A^2*omega^2)",
  },
  "standing-wave-condition": { k: "n*pi/L", L: "n*pi/k", n: "k*L/pi" },
  "string-standing-mode": {
    y_n: "A*sin(n*pi*x/L)*cos(omega_n*t)",
    A: "y_n/(sin(n*pi*x/L)*cos(omega_n*t))",
  },
  "plucked-string-coefficients": { b_n: "2*sin(n*pi*p)/(n^2*pi^2*p*(1 - p))" },
  "open-pipe-harmonics": { f_n: "n*c/(2*L)", L: "n*c/(2*f_n)", c: "2*L*f_n/n", n: "2*L*f_n/c" },
  "closed-pipe-harmonics": {
    f_n: "(2*n - 1)*c/(4*L)",
    L: "(2*n - 1)*c/(4*f_n)",
    c: "4*L*f_n/(2*n - 1)",
    n: "(4*L*f_n/c + 1)/2",
  },
  "group-phase-velocity-relation": {
    v_g: "v_p + k*dvp_dk",
    v_p: "v_g - k*dvp_dk",
    dvp_dk: "(v_g - v_p)/k",
    k: "(v_g - v_p)/dvp_dk",
  },
  "wave-packet-width-growth": {
    sigma: "sigma0*sqrt(1 + (beta*t/sigma0^2)^2)",
    t: "sigma0^2/beta*sqrt((sigma/sigma0)^2 - 1)",
    beta: "sigma0^2/t*sqrt((sigma/sigma0)^2 - 1)",
  },
  "refractive-index-from-phase-velocity": { n: "c/v_p", v_p: "c/n", c: "n*v_p" },
  "cauchy-dispersion-formula": {
    n: "A + B/lambda^2",
    lambda: "sqrt(B/(n - A))",
    B: "(n - A)*lambda^2",
    A: "n - B/lambda^2",
  },
  "raindrop-deviation-angle": {
    D: "2*theta_i - 4*theta_r + pi",
    theta_i: "(D + 4*theta_r - pi)/2",
    theta_r: "(2*theta_i + pi - D)/4",
  },
  "rainbow-minimum-deviation": { theta_i: "acos(sqrt((n^2 - 1)/3))", n: "sqrt(1 + 3*cos(theta_i)^2)" },

  // ── Doppler effect and shock waves ──────────────────────────────────────
  "doppler-moving-source": {
    f_obs: "f_src*c/(c - v_s)",
    f_src: "f_obs*(c - v_s)/c",
    v_s: "c*(1 - f_src/f_obs)",
    c: "f_obs*v_s/(f_obs - f_src)",
  },
  "doppler-moving-observer": {
    f_obs: "f_src*(c + v_o)/c",
    f_src: "f_obs*c/(c + v_o)",
    v_o: "c*(f_obs/f_src - 1)",
    c: "f_src*v_o/(f_obs - f_src)",
  },
  "doppler-source-and-observer": {
    f_obs: "f_src*(c + v_o)/(c - v_s)",
    f_src: "f_obs*(c - v_s)/(c + v_o)",
    v_s: "c - f_src*(c + v_o)/f_obs",
    v_o: "f_obs*(c - v_s)/f_src - c",
    c: "(f_obs*v_s + f_src*v_o)/(f_obs - f_src)",
  },
  "redshift-from-recession-speed": {
    z: "sqrt((1 + beta)/(1 - beta)) - 1",
    beta: "((1 + z)^2 - 1)/((1 + z)^2 + 1)",
  },
  "mach-number-definition": { M: "v/c", v: "M*c", c: "v/M" },
  "mach-cone-angle": { theta: "asin(1/M)", M: "1/sin(theta)" },

  // ── Fluids ──────────────────────────────────────────────────────────────
  "pressure-definition": { p: "F/A", F: "p*A", A: "F/p" },
  "hydrostatic-pressure": {
    p: "p0 + rho*g*h",
    h: "(p - p0)/(rho*g)",
    rho: "(p - p0)/(g*h)",
    p0: "p - rho*g*h",
    g: "(p - p0)/(rho*h)",
  },
  "hydraulic-press-force": { F2: "F1*A2/A1", F1: "F2*A1/A2", A2: "A1*F2/F1", A1: "A2*F1/F2" },
  "archimedes-buoyant-force": { F_b: "rho*g*V", V: "F_b/(rho*g)", rho: "F_b/(g*V)", g: "F_b/(rho*V)" },
  "bernoulli-equation": {
    p2: "p1 + rho*(v1^2 - v2^2)/2 + rho*g*(h1 - h2)",
    p1: "p2 + rho*(v2^2 - v1^2)/2 + rho*g*(h2 - h1)",
    v2: "sqrt(v1^2 + 2*(p1 - p2)/rho + 2*g*(h1 - h2))",
    v1: "sqrt(v2^2 + 2*(p2 - p1)/rho + 2*g*(h2 - h1))",
    h2: "h1 + (p1 - p2)/(rho*g) + (v1^2 - v2^2)/(2*g)",
    h1: "h2 + (p2 - p1)/(rho*g) + (v2^2 - v1^2)/(2*g)",
    rho: "(p2 - p1)/((v1^2 - v2^2)/2 + g*(h1 - h2))",
  },
  "dynamic-pressure": { dp: "rho*v^2/2", v: "sqrt(2*dp/rho)", rho: "2*dp/v^2" },
  "continuity-equation": { v2: "A1*v1/A2", v1: "A2*v2/A1", A2: "A1*v1/v2", A1: "A2*v2/v1" },
  "venturi-pressure-drop": {
    p1: "p2 + rho*v1^2*((A1/A2)^2 - 1)/2",
    p2: "p1 - rho*v1^2*((A1/A2)^2 - 1)/2",
    v1: "sqrt(2*(p1 - p2)/(rho*((A1/A2)^2 - 1)))",
    rho: "2*(p1 - p2)/(v1^2*((A1/A2)^2 - 1))",
    A1: "A2*sqrt(1 + 2*(p1 - p2)/(rho*v1^2))",
    A2: "A1/sqrt(1 + 2*(p1 - p2)/(rho*v1^2))",
  },
  "newtons-law-of-viscosity": { tau: "eta*du_dy", eta: "tau/du_dy", du_dy: "tau/eta" },
  "poiseuille-velocity-profile": {
    u: "dp*(R^2 - r^2)/(4*eta*L)",
    dp: "4*eta*L*u/(R^2 - r^2)",
    eta: "dp*(R^2 - r^2)/(4*L*u)",
    L: "dp*(R^2 - r^2)/(4*eta*u)",
    r: "sqrt(R^2 - 4*eta*L*u/dp)",
    R: "sqrt(r^2 + 4*eta*L*u/dp)",
  },
  "poiseuille-flow-rate": {
    Q: "pi*R^4*dp/(8*eta*L)",
    dp: "8*eta*L*Q/(pi*R^4)",
    R: "(8*eta*L*Q/(pi*dp))^(1/4)",
    eta: "pi*R^4*dp/(8*L*Q)",
    L: "pi*R^4*dp/(8*eta*Q)",
  },
  "kolmogorov-energy-spectrum": {
    E: "C*epsilon^(2/3)*k^(-5/3)",
    epsilon: "(E*k^(5/3)/C)^(3/2)",
    k: "(C*epsilon^(2/3)/E)^(3/5)",
    C: "E*k^(5/3)/epsilon^(2/3)",
  },

  // ── Least action, Lagrangian, Hamiltonian, phase space ──────────────────
  "snells-law-of-refraction": {
    theta2: "asin(n1*sin(theta1)/n2)",
    theta1: "asin(n2*sin(theta2)/n1)",
    n2: "n1*sin(theta1)/sin(theta2)",
    n1: "n2*sin(theta2)/sin(theta1)",
  },
  "lagrangian-definition": { L: "T - V", T: "L + V", V: "T - L" },
  "hamiltonian-definition": { H: "p*q_dot - L", L: "p*q_dot - H", p: "(H + L)/q_dot", q_dot: "(H + L)/p" },
  "particle-hamiltonian": {
    H: "p^2/(2*m) + V",
    p: "sqrt(2*m*(H - V))",
    V: "H - p^2/(2*m)",
    m: "p^2/(2*(H - V))",
  },
  "hamiltonian-total-energy": { H: "T + V", T: "H - V", V: "H - T" },
  "lyapunov-divergence": {
    dz: "dz0*exp(lambda*t)",
    dz0: "dz*exp(-lambda*t)",
    lambda: "log(dz/dz0)/t",
    t: "log(dz/dz0)/lambda",
  },
};

/**
 * Entries of this branch that state several relations at once. Same format and
 * rules as `EQUATION_RELATIONS` in ../equation-exprs.ts, which spreads this in.
 * A slug is here or in the table above, never both.
 */
export const MECHANICS_MORE_RELATIONS: Readonly<Record<string, readonly EquationRelation[]>> = {
  // θ(t) = θ₀ cos(ωt), ω = √(g/L). The inverse cosine gives the first time (or
  // the lowest ω) at which the bob is at θ; the swing passes there again later.
  "small-angle-pendulum-motion": [
    {
      label: "angle at time t",
      exprs: {
        theta: "theta0*cos(omega*t)",
        theta0: "theta/cos(omega*t)",
        t: "acos(theta/theta0)/omega",
        omega: "acos(theta/theta0)/t",
      },
    },
    { label: "angular frequency", exprs: { omega: "sqrt(g/L)", L: "g/omega^2", g: "omega^2*L" } },
  ],
  // μ_req = k tanθ/(1 + k), k = I/(mR²).
  "rolling-required-friction": [
    {
      label: "required friction",
      exprs: {
        mu_req: "k*tan(theta)/(1 + k)",
        theta: "atan(mu_req*(1 + k)/k)",
        k: "mu_req/(tan(theta) - mu_req)",
      },
    },
    {
      label: "shape number",
      exprs: { k: "I/(m*R^2)", I: "k*m*R^2", m: "I/(k*R^2)", R: "sqrt(I/(k*m))" },
    },
  ],
};
