import type { TermArticle } from "./types";

const BOHR = { branchSlug: "quantum", topicSlug: "the-bohr-atom" } as const;
const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;

export const groundState: TermArticle = {
  seo: {
    title: {
      en: "Ground State: Why Atoms Do Not Collapse",
      he: "מצב יסוד: מדוע אטומים אינם קורסים",
    },
    description: {
      en: "The ground state is a quantum system's lowest-energy state. Why atoms rest in it, why it cannot radiate, and why its energy is never zero.",
      he: "מצב היסוד הוא המצב בעל האנרגיה הנמוכה ביותר של מערכת קוונטית. מדוע אטומים נחים בו, מדוע הוא אינו יכול לקרון, ומדוע האנרגיה שלו לעולם אינה אפס.",
    },
  },
  definition: [
    {
      en: "The ground state of a quantum system is its [[term:stationary-state|stationary state]] of lowest energy. An atom in its ground state has no lower [[term:energy-level|level]] to fall to, so on its own it stays there for ever: it cannot lose energy by emitting light.",
      he: "מצב היסוד של מערכת קוונטית הוא [[term:stationary-state|המצב העומד]] שלה בעל האנרגיה הנמוכה ביותר. לאטום במצב היסוד שלו אין [[term:energy-level|רמה]] נמוכה יותר ליפול אליה, ולכן לבדו הוא נשאר שם לנצח: הוא אינו יכול לאבד אנרגיה בפליטת אור.",
    },
    {
      en: "Nearly every atom around you is in its ground state. For hydrogen it is the level $n = 1$, at −13.6 eV, and the electron is spread through a cloud about 0.1 nm across. All the states above it are [[term:excited-state|excited states]]: an atom reaches them by absorbing a photon or by being hit, and soon drops back, giving the energy away as light.",
      he: "כמעט כל אטום סביבכם נמצא במצב היסוד שלו. במימן זו הרמה $n = 1$, ב־⁦−13.6 eV⁩, והאלקטרון פרוש בענן ברוחב של כ־⁦0.1 nm⁩. כל המצבים שמעליו הם [[term:excited-state|מצבים מעוררים]]: אטום מגיע אליהם בבליעת פוטון או כשפוגעים בו, ובקרוב חוזר, ומוסר את האנרגיה כאור.",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "Hydrogen falls back to its lowest level, one photon per jump. Click an outer orbit to excite the electron and watch it return; set the lower level to 1 and every photon is ultraviolet. Nothing lies below n = 1, so from there no further jump is possible.",
        he: "מימן נופל חזרה לרמה הנמוכה ביותר שלו, פוטון אחד לכל קפיצה. לחצו על מסלול חיצוני כדי לעורר את האלקטרון וצפו בו חוזר; כוונו את הרמה התחתונה ל־1 וכל פוטון על־סגול. שום דבר אינו נמצא מתחת ל־⁦n = 1⁩, ולכן משם אין קפיצה נוספת אפשרית.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The problem the ground state solves", he: "הבעיה שמצב היסוד פותר" },
      blocks: [
        {
          en: "In 1911 [[person:ernest-rutherford|Ernest Rutherford]] showed that an atom has a tiny, heavy [[term:nuclear-atom|nucleus]] with electrons around it. Classical physics then makes a fatal prediction: an electron circling the nucleus is accelerating, so it must radiate, lose energy and spiral inwards. A hydrogen atom would collapse in about $1.6 \\times 10^{-11}$ s.",
          he: "ב־1911 הראה [[person:ernest-rutherford|ארנסט רתרפורד]] שלאטום יש [[term:nuclear-atom|גרעין]] זעיר וכבד ואלקטרונים סביבו. הפיזיקה הקלאסית נותנת אז תחזית קטלנית: אלקטרון שמקיף את הגרעין מאיץ, ולכן הוא חייב לקרון, לאבד אנרגיה ולהסתחרר פנימה. אטום מימן היה קורס בתוך כ־$1.6 \\times 10^{-11}$ s.",
        },
        {
          en: "[[person:niels-bohr|Niels Bohr]]'s answer in 1913 was not to explain the stability but to postulate it. His atom has a lowest stationary state, the orbit of radius $a_0 = 0.0529$ nm, which he called the *permanent state*, and in it the electron simply does not radiate. The postulate worked: it gave hydrogen's spectrum and its [[term:ionization-energy|ionisation energy]] of 13.6 eV, the energy needed to free the electron from that state.",
          he: "התשובה של [[person:niels-bohr|נילס בור]] ב־1913 לא הייתה להסביר את היציבות אלא להניח אותה. לאטום שלו יש מצב עומד נמוך ביותר, המסלול ברדיוס $a_0 = 0.0529$ nm, שהוא כינה *המצב הקבוע*, ובו האלקטרון פשוט אינו קורן. ההנחה עבדה: היא נתנה את הספקטרום של המימן ואת [[term:ionization-energy|אנרגיית היינון]] שלו, ⁦13.6 eV⁩, האנרגיה הדרושה לשחרור האלקטרון מהמצב הזה.",
        },
        {
          heading: { en: "The modern reason", he: "הסיבה המודרנית" },
        },
        {
          en: "Quantum mechanics gives a reason, and it comes from the uncertainty principle. To lower its potential energy, an electron must sit closer to the nucleus. But confining it to a smaller region forces a larger spread in its momentum, and so a larger kinetic energy, growing as $1/r^2$ while the potential energy falls only as $1/r$. Squeeze too far and the kinetic energy wins.",
          he: "מכניקת הקוונטים נותנת סיבה, והיא באה מעקרון אי־הוודאות. כדי להוריד את האנרגיה הפוטנציאלית שלו, אלקטרון צריך לשבת קרוב יותר לגרעין. אבל כליאתו באזור קטן יותר כופה פיזור גדול יותר בתנע שלו, ולכן אנרגיה קינטית גדולה יותר, שגדלה כמו $1/r^2$ בעוד האנרגיה הפוטנציאלית יורדת רק כמו $1/r$. דחסו יותר מדי והאנרגיה הקינטית מנצחת.",
        },
        {
          en: "The ground state is the best compromise between the two. Writing the total energy as a function of the size $r$ and finding its minimum gives $r = a_0$ and $E = -13.6$ eV, Bohr's numbers, with no orbit in sight. The electron cannot fall into the nucleus for the same reason a wave cannot be squeezed to a point without its wavelength becoming very short.",
          he: "מצב היסוד הוא הפשרה הטובה ביותר בין השתיים. כתיבת האנרגיה הכוללת כפונקציה של הגודל $r$ ומציאת המינימום שלה נותנות $r = a_0$ ו־$E = -13.6$ eV, המספרים של בור, בלי שום מסלול באופק. האלקטרון אינו יכול ליפול לתוך הגרעין מאותה סיבה שאי אפשר לדחוס גל לנקודה בלי שאורך הגל שלו ייעשה קצר מאוד.",
        },
      ],
    },
    {
      title: { en: "Why almost every atom is in it", he: "מדוע כמעט כל אטום נמצא בו" },
      blocks: [
        {
          en: "At a temperature $T$, a state of energy $E$ above the ground state is less likely than the ground state by the [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. At room temperature $k_BT$ is only 0.026 eV, while the first excited level of most atoms lies a few electronvolts up, a hundred times higher or more.",
          he: "בטמפרטורה $T$, מצב באנרגיה $E$ מעל מצב היסוד סביר פחות ממצב היסוד ב[[term:boltzmann-factor|גורם בולצמן]] $e^{-E/k_BT}$. בטמפרטורת החדר $k_BT$ הוא רק ⁦0.026 eV⁩, בעוד רמת העירור הראשונה של רוב האטומים נמצאת כמה אלקטרון־וולט למעלה, גבוה פי מאה ויותר.",
        },
        {
          scene: "BoltzmannFactorScene",
          caption: {
            en: "How fast the chance of a higher energy falls with temperature. On the logarithmic axis each line is a temperature. Move the energy to 1 eV: at 300 K the factor is about 10⁻¹⁷. Atomic levels lie several times higher still, so at room temperature practically no atom is excited.",
            he: "כמה מהר יורד הסיכוי לאנרגיה גבוהה יותר עם הטמפרטורה. בציר הלוגריתמי כל קו הוא טמפרטורה. הזיזו את האנרגיה ל־⁦1 eV⁩: ב־⁦300 K⁩ הגורם הוא כ־⁦10⁻¹⁷⁩. רמות אטומיות נמצאות גבוה פי כמה עוד, ולכן בטמפרטורת החדר כמעט אף אטום אינו מעורר.",
          },
        },
        {
          en: "The numbers are extreme. For sodium, whose first excited level is 2.10 eV up, the factor at 300 K is about $5 \\times 10^{-36}$; for mercury, at 4.67 eV, it is about $4 \\times 10^{-79}$. That is why gases are dark and transparent at room temperature and must be heated to thousands of degrees, or struck by electrons in a discharge, before they glow. It is also why the [[/quantum/the-franck-hertz-experiment|Franck–Hertz experiment]] can assume that every mercury atom in the tube starts in its ground state.",
          he: "המספרים קיצוניים. לנתרן, שרמת העירור הראשונה שלו ⁦2.10 eV⁩ למעלה, הגורם ב־⁦300 K⁩ הוא כ־$5 \\times 10^{-36}$; לכספית, ב־⁦4.67 eV⁩, הוא כ־$4 \\times 10^{-79}$. לכן גזים כהים ושקופים בטמפרטורת החדר וצריך לחמם אותם לאלפי מעלות, או להכות אותם באלקטרונים בפריקה, לפני שהם זוהרים. זו גם הסיבה ש[[/quantum/the-franck-hertz-experiment|ניסוי פרנק–הרץ]] יכול להניח שכל אטום כספית בשפופרת מתחיל במצב היסוד שלו.",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "Mercury's levels, measured up from its ground state. Every collision that excites the atom starts on the bottom line. Move the electron's energy and see that below 4.67 eV it can reach nothing: the atom stays in its ground state and the collision is elastic.",
            he: "רמות הכספית, נמדדות כלפי מעלה ממצב היסוד שלה. כל התנגשות שמעוררת את האטום מתחילה בקו התחתון. הזיזו את האנרגיה של האלקטרון וראו שמתחת ל־⁦4.67 eV⁩ הוא אינו יכול להגיע לשום דבר: האטום נשאר במצב היסוד שלו וההתנגשות אלסטית.",
          },
        },
      ],
    },
    {
      title: { en: "Not a state of rest", he: "לא מצב של מנוחה" },
      blocks: [
        {
          en: "A classical ball at the bottom of a bowl can lie perfectly still with zero kinetic energy. A quantum particle cannot: a particle at rest in a definite place would break the uncertainty principle. So the ground state keeps a *zero-point energy*. For a quantum [[term:simple-harmonic-oscillator|harmonic oscillator]] of frequency $\\nu$ the lowest energy is $\\tfrac{1}{2}h\\nu$, not zero.",
          he: "כדור קלאסי בתחתית קערה יכול לשכב דומם לחלוטין עם אנרגיה קינטית אפס. חלקיק קוונטי אינו יכול: חלקיק במנוחה במקום מוגדר היה שובר את עקרון אי־הוודאות. לכן מצב היסוד שומר *אנרגיית נקודת אפס*. ל[[term:simple-harmonic-oscillator|מתנד הרמוני]] קוונטי בתדירות $\\nu$ האנרגיה הנמוכה ביותר היא $\\tfrac{1}{2}h\\nu$, לא אפס.",
        },
        {
          en: "This motion has visible consequences. Helium atoms are so light and attract each other so weakly that their zero-point motion keeps them from locking into a crystal: helium stays liquid down to [[term:absolute-zero|absolute zero]] unless it is squeezed to about 25 atmospheres. And hydrogen's ground state is not a Bohr orbit with angular momentum $\\hbar$ but a round cloud with angular momentum zero, densest at the nucleus.",
          he: "לתנועה הזאת יש תוצאות נראות. אטומי הליום קלים כל כך ונמשכים זה לזה בחולשה כזו שתנועת נקודת האפס שלהם מונעת מהם להינעל בגביש: הליום נשאר נוזלי עד [[term:absolute-zero|האפס המוחלט]] אלא אם דוחסים אותו לכ־25 אטמוספרות. ומצב היסוד של המימן אינו מסלול בור עם תנע זוויתי $\\hbar$ אלא ענן עגול עם תנע זוויתי אפס, הצפוף ביותר בגרעין.",
        },
        {
          heading: { en: "Ground states of larger atoms", he: "מצבי יסוד של אטומים גדולים יותר" },
        },
        {
          en: "In an atom with many electrons, no two can occupy the same state, so the ground state is not every electron in the lowest orbital. The electrons fill the lowest states available one by one; chemists write the result as a ground-state configuration. Sodium's is 1s² 2s² 2p⁶ 3s¹, with one electron alone in the outer shell, and that lone electron is why sodium reacts so easily and emits its yellow light.",
          he: "באטום עם אלקטרונים רבים, שניים אינם יכולים לתפוס את אותו מצב, ולכן מצב היסוד אינו כל האלקטרונים באורביטל הנמוך ביותר. האלקטרונים ממלאים את המצבים הנמוכים הזמינים אחד אחד; כימאים כותבים את התוצאה כמערך האלקטרונים של מצב היסוד. של הנתרן הוא ⁦1s² 2s² 2p⁶ 3s¹⁩, עם אלקטרון אחד לבדו בקליפה החיצונית, והאלקטרון הבודד הזה הוא הסיבה שנתרן מגיב כל כך בקלות ופולט את האור הצהוב שלו.",
        },
        {
          en: "Even the ground state can have structure. Hydrogen's lowest level is split in two by the spin of the proton, a gap of only $5.9 \\times 10^{-6}$ eV. An atom in the upper half waits on average about ten million years before dropping, but space holds so much hydrogen that the resulting 21 cm radio line is one of the brightest maps of the Galaxy.",
          he: "אפילו למצב היסוד יכול להיות מבנה. הרמה הנמוכה ביותר של המימן מתפצלת לשתיים בגלל הספין של הפרוטון, פער של רק $5.9 \\times 10^{-6}$ eV. אטום בחצי העליון מחכה בממוצע כעשרה מיליון שנה לפני שהוא יורד, אבל בחלל יש כל כך הרבה מימן שקו הרדיו של ⁦21 cm⁩ שנוצר הוא אחת המפות הבהירות ביותר של הגלקסיה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_1 = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2} = -13.6\\ \\mathrm{eV}",
      text: {
        en: "Hydrogen's ground-state energy from Bohr's model, built from the electron's mass and charge and Planck's constant. Schrödinger's equation gives the same value.",
        he: "אנרגיית מצב היסוד של המימן ממודל בור, הבנויה ממסת האלקטרון וממטענו ומקבוע פלאנק. משוואת שרדינגר נותנת אותו ערך.",
      },
      topic: BOHR,
    },
    {
      tex: "a_0 = \\frac{\\varepsilon_0 h^2}{\\pi m_e e^2} = 0.0529\\ \\mathrm{nm}",
      text: {
        en: "The Bohr radius: the size of hydrogen in its ground state, and the distance from the nucleus at which the electron is most likely to be found.",
        he: "רדיוס בור: הגודל של המימן במצב היסוד שלו, והמרחק מהגרעין שבו הסיכוי הגדול ביותר למצוא את האלקטרון.",
      },
      topic: BOHR,
    },
    {
      tex: "E(r) \\approx \\frac{\\hbar^2}{2 m_e r^2} - \\frac{e^2}{4\\pi\\varepsilon_0 r}",
      text: {
        en: "The uncertainty-principle estimate: confining the electron to size r costs kinetic energy, the first term, and gains potential energy, the second. The minimum lies at r = a₀ and E = −13.6 eV.",
        he: "ההערכה מעקרון אי־הוודאות: כליאת האלקטרון לגודל ⁦r⁩ עולה אנרגיה קינטית, האיבר הראשון, ומרוויחה אנרגיה פוטנציאלית, השני. המינימום נמצא ב־⁦r = a₀⁩ וב־⁦E = −13.6 eV⁩.",
      },
    },
    {
      tex: "\\frac{N_{\\text{excited}}}{N_{\\text{ground}}} = \\frac{g_{\\text{e}}}{g_{\\text{g}}}\\,e^{-\\Delta E / k_B T}",
      text: {
        en: "The share of atoms in an excited level at temperature T, where ΔE is the gap and g counts the states in each level. With ΔE of a few eV and k_BT = 0.026 eV it is vanishingly small.",
        he: "חלק האטומים ברמה מעוררת בטמפרטורה ⁦T⁩, כאשר ⁦ΔE⁩ הוא הפער ו־⁦g⁩ סופר את המצבים בכל רמה. עם ⁦ΔE⁩ של כמה ⁦eV⁩ ו־⁦k_BT = 0.026 eV⁩ הוא קטן עד כדי היעלמות.",
      },
      topic: BOLTZMANN,
    },
    {
      tex: "E_0 = \\tfrac{1}{2}\\,h\\nu",
      text: {
        en: "The zero-point energy of a quantum harmonic oscillator of frequency ν: the energy its ground state keeps even at absolute zero.",
        he: "אנרגיית נקודת האפס של מתנד הרמוני קוונטי בתדירות ⁦ν⁩: האנרגיה שמצב היסוד שלו שומר אפילו באפס המוחלט.",
      },
    },
  ],
  table: {
    title: { en: "How far the first excited level sits above the ground state", he: "כמה רחוק רמת העירור הראשונה נמצאת מעל מצב היסוד" },
    intro: {
      en: "The gap from the ground state to the first excited level, from the NIST tables, compared with k_BT = 0.0259 eV at 300 K. The last column is the Boltzmann factor, leaving out the small difference in the number of states.",
      he: "הפער ממצב היסוד לרמת העירור הראשונה, מטבלאות NIST, בהשוואה ל־⁦k_BT = 0.0259 eV⁩ ב־⁦300 K⁩. העמודה האחרונה היא גורם בולצמן, בלי ההבדל הקטן במספר המצבים.",
    },
    header: [
      { en: "Atom", he: "אטום" },
      { en: "First excited level, eV", he: "רמת העירור הראשונה, ⁦eV⁩" },
      { en: "Gap ÷ k_BT at 300 K", he: "פער ÷ ⁦k_BT⁩ ב־⁦300 K⁩" },
      { en: "Boltzmann factor at 300 K", he: "גורם בולצמן ב־⁦300 K⁩" },
    ],
    rows: [
      [{ en: "Caesium", he: "צזיום" }, "1.386", "54", "5 × 10⁻²⁴"],
      [{ en: "Potassium", he: "אשלגן" }, "1.610", "62", "9 × 10⁻²⁸"],
      [{ en: "Lithium", he: "ליתיום" }, "1.848", "71", "9 × 10⁻³²"],
      [{ en: "Sodium", he: "נתרן" }, "2.102", "81", "5 × 10⁻³⁶"],
      [{ en: "Mercury", he: "כספית" }, "4.667", "181", "4 × 10⁻⁷⁹"],
      [{ en: "Hydrogen", he: "מימן" }, "10.199", "395", "5 × 10⁻¹⁷²"],
      [{ en: "Neon", he: "ניאון" }, "16.619", "643", "7 × 10⁻²⁸⁰"],
      [{ en: "Helium", he: "הליום" }, "19.820", "767", "10⁻³³³"],
    ],
  },
  timeline: [
    {
      year: "1911",
      title: { en: "An atom that should collapse", he: "אטום שאמור לקרוס" },
      text: {
        en: "[[person:ernest-rutherford|Rutherford]]'s nuclear atom explains alpha scattering, but by classical physics its electrons should spiral into the nucleus almost at once.",
        he: "האטום הגרעיני של [[person:ernest-rutherford|רתרפורד]] מסביר את פיזור חלקיקי האלפא, אבל לפי הפיזיקה הקלאסית האלקטרונים שלו אמורים להסתחרר לתוך הגרעין כמעט מיד.",
      },
    },
    {
      year: "1911–1912",
      title: { en: "Energy left at absolute zero", he: "אנרגיה שנשארת באפס המוחלט" },
      text: {
        en: "In a revised form of his radiation theory [[person:max-planck|Max Planck]] gives each oscillator an energy of hν/2 that remains at absolute zero, the first appearance of zero-point energy.",
        he: "בגרסה מתוקנת של תורת הקרינה שלו [[person:max-planck|מקס פלאנק]] נותן לכל מתנד אנרגיה של ⁦hν/2⁩ שנשארת באפס המוחלט, ההופעה הראשונה של אנרגיית נקודת האפס.",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr's permanent state", he: "המצב הקבוע של בור" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] postulates a lowest stationary state in which the electron does not radiate, and computes its size and its binding energy of 13.6 eV.",
        he: "[[person:niels-bohr|נילס בור]] מניח מצב עומד נמוך ביותר שבו האלקטרון אינו קורן, ומחשב את גודלו ואת אנרגיית הקשר שלו, ⁦13.6 eV⁩.",
      },
    },
    {
      year: "1926",
      title: { en: "The ground state as a wave", he: "מצב היסוד כגל" },
      text: {
        en: "Erwin Schrödinger's equation gives hydrogen's ground state as a round cloud with zero angular momentum and Bohr's energy.",
        he: "המשוואה של ארווין שרדינגר נותנת את מצב היסוד של המימן כענן עגול עם תנע זוויתי אפס והאנרגיה של בור.",
      },
    },
    {
      year: "1927",
      title: { en: "The uncertainty principle", he: "עקרון אי־הוודאות" },
      text: {
        en: "Werner Heisenberg publishes the uncertainty relations, which explain why an electron cannot settle on the nucleus.",
        he: "ורנר הייזנברג מפרסם את יחסי אי־הוודאות, שמסבירים מדוע אלקטרון אינו יכול להתיישב על הגרעין.",
      },
    },
    {
      year: "1951",
      title: { en: "A split in the ground state", he: "פיצול במצב היסוד" },
      text: {
        en: "Harold Ewen and [[person:edward-mills-purcell|Edward Purcell]] at Harvard detect the 21 cm line from the Milky Way, emitted between the two halves of hydrogen's ground level.",
        he: "הרולד יואן ו[[person:edward-mills-purcell|אדוארד פרסל]] בהרווארד מגלים את הקו של ⁦21 cm⁩ משביל החלב, הנפלט בין שני החצאים של רמת היסוד של המימן.",
      },
    },
    {
      year: "1995",
      title: { en: "Thousands of atoms in one ground state", he: "אלפי אטומים במצב יסוד אחד" },
      text: {
        en: "Eric Cornell and Carl Wieman in Boulder cool rubidium atoms to about 170 nK, and a large share of them fall into the lowest state of their trap together: a Bose–Einstein condensate.",
        he: "אריק קורנל וקרל וימן בבולדר מקררים אטומי רובידיום לכ־⁦170 nK⁩, וחלק גדול מהם נופל יחד למצב הנמוך ביותר של המלכודת שלהם: עיבוי בוז–איינשטיין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why don't electrons fall into the nucleus?", he: "מדוע אלקטרונים אינם נופלים לתוך הגרעין?" },
      answer: {
        en: "Because an electron is a wave as well as a particle. Squeezing it into a smaller space raises its kinetic energy faster than it lowers its potential energy, so there is a smallest size, the ground state, below which the total energy goes up, not down.",
        he: "כי אלקטרון הוא גל וגם חלקיק. דחיסתו למרחב קטן יותר מעלה את האנרגיה הקינטית שלו מהר יותר משהיא מורידה את האנרגיה הפוטנציאלית, ולכן יש גודל קטן ביותר, מצב היסוד, שמתחתיו האנרגיה הכוללת עולה, לא יורדת.",
      },
    },
    {
      question: { en: "What is the ground state of hydrogen?", he: "מהו מצב היסוד של המימן?" },
      answer: {
        en: "The level n = 1, with energy −13.6 eV. The electron forms a round cloud about 0.1 nm across, most likely found 0.0529 nm from the proton. It takes 10.2 eV to lift it to the next level and 13.6 eV to remove it.",
        he: "הרמה ⁦n = 1⁩, באנרגיה ⁦−13.6 eV⁩. האלקטרון יוצר ענן עגול ברוחב של כ־⁦0.1 nm⁩, והמרחק הסביר ביותר שלו מהפרוטון הוא ⁦0.0529 nm⁩. נדרשים ⁦10.2 eV⁩ כדי להרים אותו לרמה הבאה ו־⁦13.6 eV⁩ כדי להוציא אותו.",
      },
    },
    {
      question: { en: "Can an atom go below its ground state?", he: "האם אטום יכול לרדת מתחת למצב היסוד שלו?" },
      answer: {
        en: "No. The ground state is by definition the lowest energy the system can have. That is why it is stable: there is nowhere lower for it to go and nothing for it to emit.",
        he: "לא. מצב היסוד הוא בהגדרה האנרגיה הנמוכה ביותר שהמערכת יכולה להחזיק. לכן הוא יציב: אין לו לאן לרדת ואין לו מה לפלוט.",
      },
    },
    {
      question: { en: "Is the ground state the same as absolute zero?", he: "האם מצב היסוד זהה לאפס המוחלט?" },
      answer: {
        en: "Not quite. At absolute zero every particle would be in its ground state, but the ground state still has energy, the zero-point energy, and its particles are not at rest. At room temperature most atoms are already in their electronic ground state, though molecules still rotate and vibrate.",
        he: "לא בדיוק. באפס המוחלט כל חלקיק היה במצב היסוד שלו, אבל למצב היסוד עדיין יש אנרגיה, אנרגיית נקודת האפס, והחלקיקים שלו אינם במנוחה. בטמפרטורת החדר רוב האטומים כבר במצב היסוד האלקטרוני שלהם, אף שמולקולות עדיין מסתובבות ורוטטות.",
      },
    },
    {
      question: { en: "What is a ground-state electron configuration?", he: "מהו מערך האלקטרונים של מצב היסוד?" },
      answer: {
        en: "The arrangement of an atom's electrons in its lowest-energy state, written orbital by orbital. Sodium's is 1s² 2s² 2p⁶ 3s¹. Since no two electrons share a state, they fill the lowest available orbitals in turn.",
        he: "הסידור של האלקטרונים של אטום במצב האנרגיה הנמוך ביותר שלו, כתוב אורביטל אחר אורביטל. של הנתרן הוא ⁦1s² 2s² 2p⁶ 3s¹⁩. מכיוון ששני אלקטרונים אינם חולקים מצב, הם ממלאים את האורביטלים הנמוכים הזמינים בתורם.",
      },
    },
  ],
  related: [
    "excited-state",
    "energy-level",
    "stationary-state",
    "ionization-energy",
    "bohr-model",
    "boltzmann-factor",
    "absolute-zero",
    "quantum-number",
    "nuclear-atom",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, Part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1007/BF01397280",
      label: { en: "W. Heisenberg, on the content of quantum kinematics and mechanics (1927)", he: "ו׳ הייזנברג, על התוכן של הקינמטיקה והמכניקה הקוונטיות (1927)" },
      publisher: "Zeitschrift für Physik",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom",
      label: { en: "The hydrogen atom in quantum mechanics, ground state included", he: "אטום המימן במכניקת הקוונטים, כולל מצב היסוד" },
      publisher: "OpenStax",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/levels_form.html",
      label: { en: "NIST Atomic Spectra Database: first excited levels of the atoms in the table", he: "מאגר הספקטרום האטומי של NIST: רמות העירור הראשונות של האטומים בטבלה" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1038/168356a0",
      label: { en: "Ewen and Purcell, observation of the 21 cm line of galactic hydrogen (1951)", he: "יואן ופרסל, תצפית בקו של ⁦21 cm⁩ של מימן גלקטי (1951)" },
      publisher: "Nature",
    },
    {
      url: "https://doi.org/10.1126/science.269.5221.198",
      label: { en: "Anderson et al., Bose–Einstein condensation in a dilute atomic vapor (1995)", he: "אנדרסון ועמיתיו, עיבוי בוז–איינשטיין באדי אטומיים מדוללים (1995)" },
      publisher: "Science",
    },
  ],
};
