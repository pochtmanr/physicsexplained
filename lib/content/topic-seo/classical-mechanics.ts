import type { BranchTopicSeo } from "./types";

export const classicalMechanicsSeo: BranchTopicSeo = {
  "the-simple-pendulum": {
    title: { en: "Simple Pendulum: Period Formula T = 2π√(L/g) Explained" },
    description: {
      en: "Why a pendulum's period depends only on its length and gravity, not on its mass or swing. The formula T = 2π√(L/g) derived, with a live simulation.",
    },
  },
  "beyond-small-angles": {
    title: {
      en: "Large-Angle Pendulum: When the Small-Angle Rule Fails",
      he: "מטוטלת בזוויות גדולות: מתי קירוב הזוויות הקטנות נכשל",
    },
    description: {
      en: "For wide swings a pendulum's period grows with amplitude and sin θ ≈ θ breaks down. The exact period, the phase portrait and the separatrix, simulated.",
      he: "בתנודות רחבות זמן המחזור של מטוטלת גדל עם המשרעת, והקירוב sin θ ≈ θ נשבר. זמן המחזור המדויק, דיוקן הפאזה והספרטריקס, עם סימולציה.",
    },
  },
  "oscillators-everywhere": {
    title: {
      en: "Simple Harmonic Motion: The Equation Behind Every Oscillator",
      he: "תנועה הרמונית פשוטה: המשוואה שמאחורי כל מתנד",
    },
    description: {
      en: "Simple harmonic motion is what you get whenever a restoring force grows with displacement: springs, pendulums, circuits, molecules. x″ = −ω²x explained.",
      he: "תנועה הרמונית פשוטה מתקבלת בכל פעם שכוח מחזיר גדל עם ההעתק: קפיצים, מטוטלות, מעגלים חשמליים ומולקולות. המשוואה x″ = −ω²x בהסבר פשוט.",
    },
  },
  kepler: {
    title: {
      en: "Kepler's Three Laws of Planetary Motion, Explained",
      he: "שלושת חוקי קפלר לתנועת כוכבי הלכת, בהסבר פשוט",
    },
    description: {
      en: "Kepler's laws: planets move on ellipses, sweep equal areas in equal times, and obey T² ∝ a³. What each law says and how Kepler found them, with simulations.",
      he: "חוקי קפלר: כוכבי הלכת נעים באליפסות, מכסים שטחים שווים בזמנים שווים ומקיימים T² ∝ a³. מה אומר כל חוק ואיך קפלר גילה אותם, עם סימולציות.",
    },
  },
  "universal-gravitation": {
    title: {
      en: "Newton's Law of Universal Gravitation: F = GMm/r² Explained",
      he: "חוק הכבידה העולמי של ניוטון: F = GMm/r² בהסבר פשוט",
    },
    description: {
      en: "Newton's law of gravitation says every two masses attract with F = GMm/r². How the falling apple and the orbiting Moon obey one law, and how G was measured.",
      he: "חוק הכבידה של ניוטון קובע שכל שתי מסות נמשכות בכוח F = GMm/r². איך התפוח הנופל והירח הסובב מצייתים לאותו חוק, ואיך נמדד הקבוע G.",
    },
  },
  "energy-in-orbit": {
    title: {
      en: "Orbital Energy and the Vis-Viva Equation: Speed in Orbit",
      he: "אנרגיה במסלול ומשוואת ויס־ויוה: המהירות בכל נקודה",
    },
    description: {
      en: "The vis-viva equation, v² = GM(2/r − 1/a), gives a body's speed anywhere on its orbit. Orbital energy, escape velocity and bound versus open orbits.",
      he: "משוואת ויס־ויוה, v² = GM(2/r − 1/a), נותנת את מהירות הגוף בכל נקודה במסלול. אנרגיה מסלולית, מהירות מילוט ומסלולים קשורים מול פתוחים.",
    },
  },
  "tides-and-three-body": {
    title: {
      en: "Tides, Lagrange Points and the Three-Body Problem",
      he: "גאות ושפל, נקודות לגראנז' ובעיית שלושת הגופים",
    },
    description: {
      en: "Why the sea rises twice a day, where the five Lagrange points sit, and why three bodies under gravity have no general solution. With live simulations.",
      he: "למה הים עולה פעמיים ביום, היכן נמצאות חמש נקודות לגראנז', ולמה לשלושה גופים תחת כבידה אין פתרון כללי. עם סימולציות חיות.",
    },
  },
  "motion-in-a-straight-line": {
    title: {
      en: "Motion in a Straight Line: Position, Velocity, Acceleration",
      he: "תנועה בקו ישר: מקום, מהירות ותאוצה",
    },
    description: {
      en: "One-dimensional kinematics from the start: position, velocity and acceleration, the equations of constant acceleration, and free fall, with live graphs.",
      he: "קינמטיקה בממד אחד מההתחלה: מקום, מהירות ותאוצה, משוואות התנועה בתאוצה קבועה ונפילה חופשית, עם גרפים חיים.",
    },
  },
  "vectors-and-projectile-motion": {
    title: {
      en: "Projectile Motion: Equations, Range and the Parabola",
      he: "תנועה בליסטית: משוואות, טווח והפרבולה",
    },
    description: {
      en: "Projectile motion splits into steady horizontal motion and vertical free fall. The trajectory, range and maximum-height formulas, and why 45° goes furthest.",
      he: "תנועה בליסטית מתפרקת לתנועה אופקית קבועה ולנפילה חופשית אנכית. נוסחאות המסלול, הטווח והגובה המרבי, ולמה זווית של 45° מגיעה הכי רחוק.",
    },
  },
  "newtons-three-laws": {
    title: {
      en: "Newton's Three Laws of Motion, Explained with Examples",
      he: "שלושת חוקי התנועה של ניוטון, בהסבר ובדוגמאות",
    },
    description: {
      en: "Newton's laws of motion: inertia, F = ma, and action and reaction. What each law means, how to draw a free-body diagram, and where the laws stop working.",
      he: "חוקי התנועה של ניוטון: התמדה, F = ma, ופעולה ותגובה. מה המשמעות של כל חוק, איך משרטטים תרשים כוחות, והיכן החוקים מפסיקים לפעול.",
    },
  },
  "friction-and-drag": {
    title: {
      en: "Friction and Drag: Static, Kinetic and Air Resistance",
      he: "חיכוך וגרר: חיכוך סטטי, קינטי והתנגדות האוויר",
    },
    description: {
      en: "Static and kinetic friction (f = μN), air drag and terminal velocity. Why friction ignores contact area, and why drag grows with speed squared.",
      he: "חיכוך סטטי וקינטי (f = μN), גרר אווירי ומהירות סופית. למה מקדם החיכוך אינו תלוי בשטח המגע, ולמה הגרר גדל עם ריבוע המהירות.",
    },
  },
  "energy-and-work": {
    title: { en: "Work and Energy: Kinetic, Potential and Conservation" },
    description: {
      en: "Work is force times distance, and it changes kinetic energy: W = ΔKE. Potential energy, conservative forces and conservation of energy, with simulations.",
    },
  },
  "momentum-and-collisions": {
    title: { en: "Momentum and Collisions: Elastic, Inelastic and Impulse" },
    description: {
      en: "Momentum p = mv is conserved in every collision. Elastic and inelastic collisions, impulse, and the centre of mass, with formulas and a live collision lab.",
    },
  },
  "angular-momentum": {
    title: {
      en: "Angular Momentum: Definition, L = Iω and Conservation",
      he: "תנע זוויתי: הגדרה, L = Iω וחוק השימור",
    },
    description: {
      en: "Angular momentum L = r × p = Iω is conserved when no torque acts. Why a skater spins faster with arms in, and why planets sweep equal areas.",
      he: "התנע הזוויתי L = r × p = Iω נשמר כשלא פועל מומנט כוח. למה מחליקה מסתחררת מהר יותר כשהיא מקרבת את הידיים, ולמה כוכבי לכת מכסים שטחים שווים.",
    },
  },
  "noethers-theorem": {
    title: {
      en: "Noether's Theorem: Symmetry and Conservation Laws Explained",
      he: "משפט נתר: סימטריה וחוקי שימור בהסבר פשוט",
    },
    description: {
      en: "Noether's theorem: every continuous symmetry gives a conservation law. Time symmetry gives energy, space gives momentum, rotation gives angular momentum.",
      he: "משפט נתר: כל סימטריה רציפה נותנת חוק שימור. סימטריה בזמן נותנת אנרגיה, סימטריה במרחב נותנת תנע, וסימטריה לסיבוב נותנת תנע זוויתי.",
    },
  },
  "torque-and-rotational-dynamics": {
    title: {
      en: "Torque: Definition, Formula τ = rF sin θ and Rotation",
      he: "מומנט כוח: הגדרה, הנוסחה τ = rF sin θ ותנועה סיבובית",
    },
    description: {
      en: "Torque is the turning effect of a force: τ = rF sin θ. The moment arm, Newton's second law for rotation (τ = Iα), and why door handles sit far from the hinge.",
      he: "מומנט כוח הוא אפקט הסיבוב של כוח: τ = rF sin θ. זרוע המומנט, החוק השני של ניוטון לסיבוב (τ = Iα), ולמה ידית הדלת רחוקה מהציר.",
    },
  },
  "moment-of-inertia": {
    title: {
      en: "Moment of Inertia: Formula, Meaning and Common Shapes",
      he: "מומנט התמד: נוסחה, משמעות וצורות נפוצות",
    },
    description: {
      en: "Moment of inertia I = Σmr² is the rotational version of mass. Values for rods, discs and spheres, the parallel-axis theorem, and why mass far out counts most.",
      he: "מומנט ההתמד I = Σmr² הוא הגרסה הסיבובית של מסה. ערכים למוטות, דיסקות וכדורים, משפט שטיינר, ולמה מסה רחוקה מהציר משפיעה הכי הרבה.",
    },
  },
  "gyroscopes-and-precession": {
    title: {
      en: "Gyroscopes and Precession: Why a Spinning Top Doesn't Fall",
      he: "ג'ירוסקופים ונקיפה: למה סביבון מסתובב לא נופל",
    },
    description: {
      en: "A spinning top precesses instead of falling because gravity's torque turns its angular momentum sideways. The precession rate formula, with a live gyroscope.",
      he: "סביבון מסתובב נוקף במקום ליפול, כי מומנט הכבידה מסובב את התנע הזוויתי שלו הצידה. נוסחת קצב הנקיפה, עם ג'ירוסקופ חי.",
    },
  },
  "the-wobbling-earth": {
    title: {
      en: "Earth's Precession, Nutation and the Chandler Wobble",
      he: "נקיפת כדור הארץ, נוטציה ונדנוד צ'נדלר",
    },
    description: {
      en: "Earth's axis circles once every 26,000 years, nods every 18.6 years and wobbles every 433 days. The physics of precession, nutation and the Chandler wobble.",
      he: "ציר כדור הארץ משלים הקפה אחת ב־26,000 שנה, מהנהן כל 18.6 שנים ומתנדנד כל 433 ימים. הפיזיקה של הנקיפה, הנוטציה ונדנוד צ'נדלר.",
    },
  },
  "the-wave-equation": {
    title: { en: "The Wave Equation: Derivation, Solution and Wave Speed" },
    description: {
      en: "The wave equation ∂²y/∂t² = v² ∂²y/∂x² describes waves on strings, in air and in light. Its derivation, travelling-wave solutions and what sets the speed.",
    },
  },
  "standing-waves-and-modes": {
    title: { en: "Standing Waves: Nodes, Harmonics and Normal Modes" },
    description: {
      en: "A standing wave forms when two waves moving opposite ways overlap. Nodes and antinodes, the harmonics of a string, fₙ = nv/2L, and why instruments have pitch.",
    },
  },
  "doppler-and-shock-waves": {
    title: { en: "Doppler Effect and Shock Waves: Formula and Sonic Boom" },
    description: {
      en: "The Doppler effect shifts a wave's pitch when the source or the listener moves. The formula, the Mach cone and why a supersonic jet makes a sonic boom.",
    },
  },
  "dispersion-and-group-velocity": {
    title: { en: "Dispersion, Phase Velocity and Group Velocity Explained" },
    description: {
      en: "In a dispersive medium waves of different frequency travel at different speeds, so a pulse spreads. Phase velocity ω/k versus group velocity dω/dk.",
    },
  },
  "pressure-and-buoyancy": {
    title: { en: "Pressure and Buoyancy: Archimedes' Principle Explained" },
    description: {
      en: "Pressure in a fluid grows with depth, p = ρgh, and that difference pushes bodies up. Archimedes' principle, Pascal's law, and why steel ships float.",
    },
  },
  "bernoullis-principle": {
    title: { en: "Bernoulli's Principle: Equation, Meaning and Examples" },
    description: {
      en: "Bernoulli's equation, p + ½ρv² + ρgh = constant: where a fluid speeds up, its pressure drops. The derivation, the Venturi effect and what it says about lift.",
    },
  },
  "viscosity-and-reynolds-number": {
    title: { en: "Viscosity and the Reynolds Number: Laminar vs Turbulent" },
    description: {
      en: "Viscosity is a fluid's internal friction. The Reynolds number Re = ρvL/η compares inertia with viscosity and tells you if a flow will be smooth or turbulent.",
    },
  },
  turbulence: {
    title: { en: "Turbulence: What It Is and Why It Is Still Unsolved" },
    description: {
      en: "Turbulence is the chaotic, swirling state of a fast flow. The energy cascade from large eddies to small, Kolmogorov's scaling law, and what remains unsolved.",
    },
  },
  "the-principle-of-least-action": {
    title: { en: "Principle of Least Action: What It Says and Why It Works" },
    description: {
      en: "The principle of least action: of all the paths a system could take, it follows the one where the action is stationary. From Fermat to Euler–Lagrange.",
    },
  },
  "the-lagrangian": {
    title: { en: "Lagrangian Mechanics: L = T − V and Euler–Lagrange" },
    description: {
      en: "Lagrangian mechanics rewrites Newton's laws with one function, L = T − V. Generalised coordinates, the Euler–Lagrange equation and worked examples.",
    },
  },
  "the-hamiltonian": {
    title: { en: "Hamiltonian Mechanics: The Hamiltonian and Its Equations" },
    description: {
      en: "The Hamiltonian H(q, p) is a system's total energy written with positions and momenta. Hamilton's equations, phase space and the link to the Lagrangian.",
    },
  },
  "phase-space": {
    title: { en: "Phase Space: Phase Portraits, Liouville's Theorem, Chaos" },
    description: {
      en: "Phase space plots every position and momentum of a system as one point. How to read a phase portrait, Liouville's theorem, and where chaos comes from.",
    },
  },
  "circular-motion": {
    title: { en: "Circular Motion: Centripetal Force and Acceleration" },
    description: {
      en: "Anything moving in a circle accelerates towards the centre: a = v²/r. Centripetal force, angular velocity, banked curves and why the Moon keeps falling.",
    },
  },
  "non-inertial-frames": {
    title: { en: "Non-Inertial Frames: Centrifugal and Coriolis Forces" },
    description: {
      en: "In an accelerating or rotating frame, fictitious forces appear. The centrifugal and Coriolis forces, why storms spin, and how Foucault's pendulum shows it.",
    },
  },
  "rolling-motion": {
    title: { en: "Rolling Motion: Rolling Without Slipping and Energy" },
    description: {
      en: "A rolling body both spins and moves forward, with v = ωr when it does not slip. Rolling kinetic energy, and why a solid cylinder beats a hollow one downhill.",
    },
  },
  "damped-and-driven-oscillations": {
    title: { en: "Damped and Driven Oscillations: Resonance and Q Factor" },
    description: {
      en: "Friction makes an oscillation die away; a periodic push can build it up. Under-, over- and critical damping, the resonance curve and the quality factor Q.",
    },
  },
};
