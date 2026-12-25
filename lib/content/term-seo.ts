import type { Locale } from "@/i18n/config";

/**
 * Search titles and descriptions, written by hand, for dictionary terms that
 * have no full article yet (a full article carries its own in `seo`).
 *
 * These are the terms Google shows most, by Search Console impressions
 * (export of 25 Dec 2026). Before this they went out as "Term —
 * Physics.explained" with the raw one-line definition, tensor indices and all,
 * and drew well under 1% of clicks from the first page.
 *
 * - `title`: at most 60 characters, the words people type first.
 * - `description`: 120 to 158 characters, plain words, the formula if short.
 *
 * A language left out falls back to the automatic pattern. Hebrew is written
 * only for terms that have a Hebrew row: the others are served in English
 * with noindex, so a Hebrew title would never be shown.
 */
export interface TermSeo {
  title: Partial<Record<Locale, string>>;
  description: Partial<Record<Locale, string>>;
}

export const TERM_SEO: Record<string, TermSeo> = {
  "renormalisation-group": {
    title: { en: "Renormalization Group: What It Is and Why Physics Needs It" },
    description: {
      en: "The renormalization group tracks how a theory changes as you zoom out. Kenneth Wilson's method: blur the fine detail step by step and watch the theory flow.",
    },
  },
  "electromagnetic-field-tensor": {
    title: { en: "Electromagnetic Field Tensor (Faraday Tensor) Explained" },
    description: {
      en: "The electromagnetic tensor F packs the electric and magnetic fields into one 4×4 object. Also called the Faraday tensor.",
    },
  },
  "larmor-formula": {
    title: { en: "Larmor Formula: Power Radiated by an Accelerating Charge" },
    description: {
      en: "The Larmor formula, P = q²a²/(6πε₀c³), gives the power an accelerating charge radiates. Derived by Joseph Larmor in 1897, for speeds well below that of light.",
    },
  },
  "moment-arm": {
    title: {
      en: "Moment Arm: Definition, Formula and Its Role in Torque",
      he: "זרוע מומנט: הגדרה, נוסחה ותפקידה במומנט הכוח",
    },
    description: {
      en: "The moment arm is the perpendicular distance from the axis to the line a force acts along. Torque = force × moment arm, so a longer spanner turns harder.",
      he: "זרוע המומנט היא המרחק הניצב מהציר אל הקו שלאורכו פועל הכוח. מומנט = כוח × זרוע המומנט, ולכן מפתח ברגים ארוך מסובב חזק יותר.",
    },
  },
  "flux-linkage": {
    title: { en: "Flux Linkage: Definition, Formula (λ = NΦ) and Units" },
    description: {
      en: "Flux linkage is the magnetic flux through a coil counted once per turn: λ = NΦ, in weber-turns. It is the quantity Faraday's law uses for a real coil.",
    },
  },
  streamline: {
    title: { en: "Streamlines in Fluid Flow: Definition and What They Show" },
    description: {
      en: "A streamline is a curve that follows the fluid's velocity at every point. In steady flow, streamlines are also the paths the fluid particles take.",
    },
  },
  "tesla-unit": {
    title: { en: "Tesla (T): The Unit of Magnetic Field Strength, Explained" },
    description: {
      en: "One tesla is one weber per square metre, or one newton per ampere-metre. It is the SI unit of magnetic flux density, with the symbol T.",
    },
  },
  "magnetic-energy-density": {
    title: { en: "Magnetic Energy Density: Formula u = B²/2μ₀ and Meaning" },
    description: {
      en: "Magnetic energy density is the energy a magnetic field stores per cubic metre: u = B²/(2μ₀). The magnetic twin of the electric energy density ε₀E²/2.",
    },
  },
  resistance: {
    title: { en: "Electrical Resistance: Definition, Formula R = V/I, Ohms" },
    description: {
      en: "Resistance is how strongly a conductor opposes current: R = V/I, in ohms. Length, thickness and material set it: R = ρL/A.",
    },
  },
  "weber-unit": {
    title: { en: "Weber (Wb): The Unit of Magnetic Flux, Explained" },
    description: {
      en: "One weber is the magnetic flux through one square metre of a one-tesla field. Its symbol is Wb, and one weber per square metre is one tesla.",
    },
  },
  "light-cone": {
    title: { en: "Light Cone: What It Is and How It Divides Spacetime" },
    description: {
      en: "A light cone marks every event a flash of light from one point can reach. Inside it lie your possible past and future; outside, events that cannot affect you.",
    },
  },
  "bound-charge": {
    title: { en: "Bound Charge: What It Is and How It Differs from Free" },
    description: {
      en: "Bound charge is charge held inside atoms and molecules that shifts slightly when a material is polarized. Unlike free charge, it cannot flow away.",
    },
  },
  "electric-susceptibility": {
    title: { en: "Electric Susceptibility (χₑ): Definition and Formula" },
    description: {
      en: "Electric susceptibility χₑ says how easily a material polarizes in an electric field: P = ε₀χₑE. How it relates to the dielectric constant, εᵣ = 1 + χₑ.",
    },
  },
  wavenumber: {
    title: { en: "Wavenumber: Definition, Formula k = 2π/λ and Units" },
    description: {
      en: "Wavenumber counts how many radians of a wave fit in one metre: k = 2π/λ. Spectroscopists use 1/λ in cm⁻¹ under the same name.",
    },
  },
  "rc-time-constant": {
    title: { en: "RC Time Constant: Formula τ = RC and What 63% Means" },
    description: {
      en: "The RC time constant τ = RC is the time a capacitor takes to charge to 63% or discharge to 37%. In seconds when R is in ohms and C in farads.",
    },
  },
  "rest-energy": {
    title: { en: "Rest Energy: What E = mc² Means, in Plain Words" },
    description: {
      en: "Rest energy is the energy a body has just from its mass: E₀ = mc². It is the least energy a particle can have, and the rate at which mass converts to energy.",
    },
  },
  "poiseuille-flow": {
    title: { en: "Poiseuille Flow: The Law for Flow in a Pipe, Q = πR⁴Δp/8ηL" },
    description: {
      en: "Poiseuille flow is smooth, steady flow of a viscous fluid through a pipe. The flow rate grows with the fourth power of the radius: Q = πR⁴Δp/(8ηL).",
    },
  },
  reactance: {
    title: { en: "Reactance: Inductive and Capacitive, Formulas and Units" },
    description: {
      en: "Reactance is the opposition a coil or capacitor gives to alternating current without wasting energy. X_L = ωL, X_C = 1/(ωC), both measured in ohms.",
    },
  },
  "magnetic-permeability": {
    title: { en: "Magnetic Permeability (μ): Definition, Formula, Values" },
    description: {
      en: "Magnetic permeability μ says how strongly a material responds to a magnetic field: B = μH. The vacuum value μ₀ and the relative permeability μᵣ = μ/μ₀.",
    },
  },
  invariance: {
    title: {
      en: "Invariance in Physics: Definition and Meaning",
      he: "אינווריאנטיות בפיזיקה: הגדרה ומשמעות",
    },
    description: {
      en: "Invariance means a quantity or a law stays the same when something else changes, such as position, time or speed. Why it leads to the conservation laws.",
      he: "אינווריאנטיות פירושה שגודל או חוק נשארים כפי שהם כשמשהו אחר משתנה, כמו מקום, זמן או מהירות. למה היא מובילה לחוקי השימור.",
    },
  },
  "world-line": {
    title: { en: "World Line: The Path of an Object Through Spacetime" },
    description: {
      en: "A world line is the track an object draws through space and time. Its length is the time shown by the object's own clock.",
    },
  },
  "coefficient-of-restitution": {
    title: {
      en: "Coefficient of Restitution: Formula, Meaning and Values",
      he: "מקדם השיבוב: נוסחה, משמעות וערכים אופייניים",
    },
    description: {
      en: "The coefficient of restitution e is the speed two bodies part at divided by the speed they met at. It runs from 0, when they stick, to 1, a perfect bounce.",
      he: "מקדם השיבוב e הוא המהירות שבה שני גופים מתרחקים אחרי התנגשות, חלקי המהירות שבה נפגשו. הוא נע בין 0, כשהם נדבקים, ל־1, בהחזרה מושלמת.",
    },
  },
  "euler-lagrange-equations": {
    title: { en: "Euler–Lagrange Equation: What It Says and How to Use It" },
    description: {
      en: "The Euler–Lagrange equation, d/dt(∂L/∂q̇) = ∂L/∂q, turns a Lagrangian into equations of motion. It is equivalent to Newton's second law.",
    },
  },
  "conjugate-momentum": {
    title: { en: "Conjugate Momentum: Definition and Formula p = ∂L/∂q̇" },
    description: {
      en: "Conjugate momentum is the momentum that belongs to a generalised coordinate: p = ∂L/∂q̇. It is not always mass times velocity.",
    },
  },
  work: {
    title: {
      en: "Work in Physics: Definition, Formula W = Fd cos θ, Units",
      he: "עבודה בפיזיקה: הגדרה, הנוסחה W = Fd cos θ ויחידות",
    },
    description: {
      en: "Work is the energy a force transfers when it moves something: W = Fd cos θ, in joules. It is zero when the force is at right angles to the motion.",
      he: "עבודה היא האנרגיה שכוח מעביר כשהוא מזיז משהו: W = Fd cos θ, בג׳אולים. היא שווה לאפס כשהכוח ניצב לכיוון התנועה.",
    },
  },
  lagrangian: {
    title: {
      en: "The Lagrangian: What L = T − V Means and Why It Works",
      he: "הלגרנז׳יאן: מה פירוש L = T − V ולמה זה עובד",
    },
    description: {
      en: "The Lagrangian is kinetic energy minus potential energy, L = T − V. Add it up along a path and nature picks the path where that total is stationary.",
      he: "הלגרנז׳יאן הוא אנרגיה קינטית פחות אנרגיה פוטנציאלית, L = T − V. מסכמים אותו לאורך מסלול, והטבע בוחר במסלול שבו הסכום הזה סטציונרי.",
    },
  },
  "principal-axes": {
    title: {
      en: "Principal Axes of Inertia: Definition and Meaning",
      he: "צירים ראשיים של אינרציה: הגדרה ומשמעות",
    },
    description: {
      en: "Principal axes are the three perpendicular axes a body can spin about without wobbling. About them the inertia tensor is diagonal, so the spin stays steady.",
      he: "הצירים הראשיים הם שלושה צירים ניצבים זה לזה שגוף יכול להסתובב סביבם בלי להתנדנד. סביבם טנזור האינרציה אלכסוני, ולכן הסיבוב יציב.",
    },
  },
  "harmonic-series": {
    title: { en: "Harmonic Series in Physics: Overtones of Strings and Pipes" },
    description: {
      en: "The harmonic series is the set of frequencies a string or pipe can sound: the fundamental and its whole-number multiples.",
    },
  },
  timelike: {
    title: { en: "Timelike Interval: Meaning in Special Relativity" },
    description: {
      en: "Two events are timelike separated when something slower than light can travel from one to the other. Every observer then agrees which happened first.",
    },
  },
  "chandler-wobble": {
    title: {
      en: "Chandler Wobble: Earth's 433-Day Wobble and Its Cause",
      he: "תנודת צ׳נדלר: התנודה של ציר כדור הארץ כל 433 ימים",
    },
    description: {
      en: "The Chandler wobble is a small circling of Earth's axis, a few metres at the poles, every 433 days. The free wobble of a body that is not quite round.",
      he: "תנודת צ׳נדלר היא סיבוב קטן של ציר כדור הארץ, כמה מטרים בקטבים, פעם ב־433 ימים. זו התנודה החופשית של גוף שאינו כדור מושלם.",
    },
  },
  "eddy-current": {
    title: { en: "Eddy Currents: What They Are and Why They Brake and Heat" },
    description: {
      en: "Eddy currents are loops of current induced in metal by a changing magnetic field. They heat the metal and, by Lenz's law, oppose the motion that causes them.",
    },
  },
  birefringence: {
    title: { en: "Birefringence: Double Refraction Explained" },
    description: {
      en: "Birefringence is when a crystal bends light by two different amounts depending on its polarization, so one beam going in comes out as two.",
    },
  },
  "back-emf": {
    title: { en: "Back EMF: What It Is in Motors and Inductors, with Formula" },
    description: {
      en: "Back EMF is the voltage a motor or coil generates that opposes the current driving it. At steady speed it nearly cancels the supply voltage.",
    },
  },
  "huygens-principle": {
    title: { en: "Huygens' Principle: How Every Wavefront Makes the Next" },
    description: {
      en: "Huygens' principle says each point on a wavefront sends out its own small wave, and together they form the next wavefront. It explains reflection and bending.",
    },
  },
  "p-polarization": {
    title: { en: "P-Polarization: Meaning, TM Waves and Brewster's Angle" },
    description: {
      en: "P-polarized light has its electric field in the plane of incidence. Also called TM. Its reflection drops to zero at Brewster's angle.",
    },
  },
  "proper-time": {
    title: { en: "Proper Time: Definition, Formula and Time Dilation" },
    description: {
      en: "Proper time is the time shown by a clock that travels with an object. It relates to another observer's time by dτ = dt/γ, and all observers agree on it.",
    },
  },
  "magnetic-moment": {
    title: { en: "Magnetic Moment: Definition, Formula m = IA and Units" },
    description: {
      en: "Magnetic moment measures how strong a magnet or current loop is and which way it points: m = IA. It sets the torque and the energy the loop has in a field.",
    },
  },
  "s-polarization": {
    title: { en: "S-Polarization: Meaning, TE Waves and How It Reflects" },
    description: {
      en: "S-polarized light has its electric field perpendicular to the plane of incidence (German senkrecht). Also called TE. It always reflects in part.",
    },
  },
  power: {
    title: {
      en: "Power in Physics: Definition, Formula P = W/t and Watts",
      he: "הספק בפיזיקה: הגדרה, הנוסחה P = W/t ויחידת הוואט",
    },
    description: {
      en: "Power is how fast work is done or energy is moved: P = W/t, in watts. One watt is one joule a second. It is measured in watts, named after James Watt.",
      he: "הספק הוא הקצב שבו נעשית עבודה או עוברת אנרגיה: P = W/t. הוא נמדד בוואטים, על שם ג׳יימס ואט, וואט אחד הוא ג׳אול אחד בשנייה.",
    },
  },
  "skin-depth": {
    title: { en: "Skin Depth: Formula δ = √(2/μσω) and the Skin Effect" },
    description: {
      en: "Skin depth is how far an alternating current reaches into a conductor before fading to 37%. The higher the frequency, the thinner the layer.",
    },
  },
  wavelength: {
    title: { en: "Wavelength: Definition, Symbol λ and Formula λ = v/f" },
    description: {
      en: "Wavelength is the distance from one crest of a wave to the next, written λ. It equals speed divided by frequency: λ = v/f. Longer waves have lower frequency.",
    },
  },
  gyroscope: {
    title: {
      en: "Gyroscope: How It Works and Why It Stays Upright",
      he: "ג׳ירוסקופ: איך הוא פועל ולמה הוא לא נופל",
    },
    description: {
      en: "A gyroscope is a fast-spinning wheel whose angular momentum resists being tilted. Push on it and it turns sideways instead of falling: it precesses.",
      he: "ג׳ירוסקופ הוא גלגל שמסתובב מהר, והתנע הזוויתי שלו מתנגד להטיה. כשדוחפים אותו הוא פונה הצידה במקום ליפול. התנועה הזאת נקראת נקיפה.",
    },
  },
  "heat-reservoir": {
    title: { en: "Heat Reservoir: Definition and Role in Thermodynamics" },
    description: {
      en: "A heat reservoir is a body so large that it can give or take heat without changing temperature, like the sea or the air. Heat engines run between two.",
    },
  },
  spacelike: {
    title: { en: "Spacelike Interval: Meaning in Special Relativity" },
    description: {
      en: "Two events are spacelike separated when not even light can get from one to the other. Observers can disagree on their order; neither can cause the other.",
    },
  },
  "bethe-heitler-formula": {
    title: { en: "Bethe–Heitler Formula: Bremsstrahlung Cross-Section" },
    description: {
      en: "The Bethe–Heitler formula (1934) gives the chance that a fast electron radiates a photon as it passes a nucleus. It extends Kramers' classical formula.",
    },
  },
  "four-vector": {
    title: { en: "Four-Vector: Definition and Meaning in Relativity" },
    description: {
      en: "A four-vector has one time part and three space parts that mix under a Lorentz transformation the way ct, x, y, z do. Energy and momentum form one.",
    },
  },
  "potential-well": {
    title: {
      en: "Potential Well: What It Is and Why Things Get Trapped",
      he: "בור פוטנציאל: מהו ולמה גופים נלכדים בו",
    },
    description: {
      en: "A potential well is a dip in potential energy that holds a body unless it has enough energy to climb out. The shape of the well sets how the body oscillates.",
      he: "בור פוטנציאל הוא שקע באנרגיה הפוטנציאלית שמחזיק גוף כל עוד אין לו די אנרגיה לטפס החוצה. צורת הבור קובעת איך הגוף מתנודד בתוכו.",
    },
  },
  "kam-theorem": {
    title: { en: "KAM Theorem: What It Says About Stability and Chaos" },
    description: {
      en: "The KAM theorem says most orderly orbits of a system survive a small disturbance; only some break into chaos. It is why the solar system is mostly stable.",
    },
  },
  "poynting-theorem": {
    title: { en: "Poynting's Theorem: Energy Conservation for EM Fields" },
    description: {
      en: "Poynting's theorem is energy bookkeeping for electromagnetic fields: energy lost by the field in a region equals the energy flowing out plus work on charges.",
    },
  },
  precession: {
    title: {
      en: "Precession: Definition and Cause in Physics",
      he: "נקיפה: הגדרה והסיבה לה בפיזיקה",
    },
    description: {
      en: "Precession is the slow circling of a spinning body's axis when a torque acts on it, as in a tilted top. The axis sweeps out a cone at a steady rate.",
      he: "נקיפה היא הסיבוב האיטי של ציר גוף מסתובב כשפועל עליו מומנט, כמו בסביבון נטוי. הציר משרטט חרוט בקצב קבוע, והסביבון לא נופל.",
    },
  },
  "perpendicular-axis-theorem": {
    title: { en: "Perpendicular Axis Theorem: Formula I_z = I_x + I_y" },
    description: {
      en: "For a flat body, the moment of inertia about the axis through its plane at right angles equals the sum about two axes in the plane: I_z = I_x + I_y.",
    },
  },
  "four-potential": {
    title: { en: "Electromagnetic Four-Potential: Definition and Meaning" },
    description: {
      en: "The four-potential joins the electric potential φ and the magnetic vector potential A into one four-vector, A = (φ/c, A). The field tensor is built from it.",
    },
  },
  "total-internal-reflection-term": {
    title: { en: "Total Internal Reflection: Critical Angle and Formula" },
    description: {
      en: "Total internal reflection happens when light in glass or water meets the surface beyond the critical angle, sin θ_c = n₂/n₁, and all of it reflects.",
    },
  },
  "clausius-statement": {
    title: { en: "Clausius Statement of the Second Law of Thermodynamics" },
    description: {
      en: "The Clausius statement: heat does not flow by itself from a colder body to a hotter one. A fridge can move heat that way only because work is put in.",
    },
  },
  "running-coupling": {
    title: { en: "Running Coupling: Why the Strength of a Force Changes" },
    description: {
      en: "A running coupling is a force strength that depends on the energy you probe with. In QED it rises from about 1/137 at low energy to 1/128 at the Z boson.",
    },
  },
  "lyapunov-exponent": {
    title: { en: "Lyapunov Exponent: Definition and the Test for Chaos" },
    description: {
      en: "The Lyapunov exponent is the rate at which two nearly identical starts drift apart. A positive value means chaos: small errors grow exponentially.",
    },
  },
  unitarity: {
    title: { en: "Unitarity in Quantum Mechanics: Definition and Meaning" },
    description: {
      en: "Unitarity means the probabilities of all outcomes always add up to 1 as a quantum system evolves, so information is never lost.",
    },
  },
  "rutherford-scattering": {
    title: { en: "Rutherford Scattering: Definition and Formula" },
    description: {
      en: "Rutherford scattering is the deflection of a charged particle by an atomic nucleus. The particle follows a hyperbola; scattering falls off as 1/sin⁴(θ/2).",
    },
  },
  "velocity-addition-relativistic": {
    title: { en: "Relativistic Velocity Addition: The Formula Explained" },
    description: {
      en: "In relativity speeds do not simply add: u′ = (u − v)/(1 − uv/c²). No combination of speeds below that of light can ever exceed it.",
    },
  },
  impulse: {
    title: {
      en: "Impulse in Physics: Definition, Formula J = FΔt, Units",
      he: "מתקף בפיזיקה: הגדרה, הנוסחה J = FΔt ויחידות",
    },
    description: {
      en: "Impulse is force multiplied by the time it acts, and it equals the change in momentum: J = FΔt = Δp. A long gentle push equals a short hard one.",
      he: "מתקף הוא כוח כפול הזמן שבו הוא פועל, והוא שווה לשינוי בתנע: J = FΔt = Δp. דחיפה ארוכה ועדינה שווה לדחיפה קצרה וחזקה.",
    },
  },
  "null-interval": {
    title: { en: "Null Interval (Lightlike): Meaning in Relativity" },
    description: {
      en: "Two events have a null interval when only light can travel from one to the other: s² = 0. Null paths are those of photons, and they form the light cone.",
    },
  },
  "moment-of-inertia": {
    title: {
      en: "Moment of Inertia: Definition, Formula I = Σmr² and Units",
      he: "מומנט אינרציה: הגדרה, הנוסחה I = Σmr² ויחידות",
    },
    description: {
      en: "Moment of inertia is how hard a body is to spin up, the rotational version of mass: I = Σmr². Mass far from the axis counts for much more than mass near it.",
      he: "מומנט אינרציה מודד כמה קשה לסובב גוף, והוא המקבילה הסיבובית של המסה: I = Σmr². מסה רחוקה מהציר תורמת הרבה יותר ממסה קרובה אליו.",
    },
  },
  vortex: {
    title: { en: "Vortex: What It Is and How One Forms in a Fluid" },
    description: {
      en: "A vortex is a region of fluid spinning about a line, as in a whirlpool, a smoke ring or a tornado. Vortices are the building blocks of turbulent flow.",
    },
  },
  "coherence-length": {
    title: { en: "Coherence Length: Definition and Formula L = λ²/Δλ" },
    description: {
      en: "Coherence length is how far apart two parts of a light beam can be and still interfere: L ≈ λ²/Δλ. It limits the path difference an interferometer can use.",
    },
  },
  "polarization-density": {
    title: { en: "Polarization Density (P): Definition, Formula and Units" },
    description: {
      en: "Polarization density P is the electric dipole moment per unit volume of a material, in C/m². It sums up how strongly the material is polarized at each point.",
    },
  },
  "dual-field-tensor": {
    title: { en: "Dual Electromagnetic Field Tensor: Definition and Use" },
    description: {
      en: "The dual field tensor is the electromagnetic tensor with E and B swapped. It is where magnetic monopoles would appear in Maxwell's equations, if any existed.",
    },
  },
  "characteristic-impedance": {
    title: { en: "Characteristic Impedance: Formula Z₀ = √(L/C), 50 Ω Cable" },
    description: {
      en: "Characteristic impedance is the ratio of voltage to current in a wave travelling along a cable: Z₀ = √(L/C). Common values: 50 Ω for radio, 75 Ω for video.",
    },
  },
  "non-abelian-gauge": {
    title: { en: "Non-Abelian Gauge Theory: What It Means, in Plain Words" },
    description: {
      en: "In a non-abelian gauge theory the force carriers themselves carry the charge, so they pull on each other. Gluons do this; photons do not.",
    },
  },
  "curie-temperature": {
    title: { en: "Curie Temperature: Definition and Values for Iron and Nickel" },
    description: {
      en: "The Curie temperature is the point above which a magnet loses its magnetism: 1043 K for iron, 627 K for nickel, 1388 K for cobalt.",
    },
  },
  "phase-space": {
    title: { en: "Phase Space: Definition and Meaning in Mechanics" },
    description: {
      en: "Phase space is a map where each point gives every position and momentum of a system at once. One point is one state; motion draws a curve through it.",
    },
  },
};

/** The hand-written search title and description of a dictionary term, if any. */
export function getTermSeo(
  slug: string,
  locale: string,
): { seoTitle?: string; seoDescription?: string } {
  const seo = TERM_SEO[slug];
  if (!seo) return {};
  return {
    seoTitle: seo.title[locale as Locale],
    seoDescription: seo.description[locale as Locale],
  };
}
