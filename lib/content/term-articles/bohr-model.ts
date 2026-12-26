import type { TermArticle } from "./types";

export const bohrModel: TermArticle = {
  seo: {
    title: {
      en: "Bohr Model of the Atom: Orbits, Levels, Limits",
      he: "מודל בור של האטום: מסלולים, רמות וגבולות",
    },
    description: {
      en: "What the Bohr model says, how it gives hydrogen's energy levels and spectrum from three rules, the numbers for each orbit, and where the model fails.",
      he: "מה מודל בור אומר, איך הוא נותן את רמות האנרגיה ואת הספקטרום של המימן משלושה כללים, המספרים לכל מסלול, והיכן המודל נכשל.",
    },
  },
  definition: [
    {
      en: "The Bohr model is Niels Bohr's 1913 description of the hydrogen atom: an electron on circular orbits around the nucleus, of which only a few are allowed. The electron does not radiate on an allowed orbit and gives out one photon when it jumps from one to another.",
      he: "מודל בור הוא התיאור של נילס בור מ־1913 לאטום המימן: אלקטרון במסלולים מעגליים סביב הגרעין, שרק מעטים מהם מותרים. האלקטרון אינו קורן במסלול מותר ופולט פוטון אחד כשהוא קופץ מאחד לאחר.",
    },
    {
      en: "Three rules make the model. Only orbits whose angular momentum is a whole multiple of $h/2\\pi$, written $\\hbar$, are allowed: $L = n\\hbar$ with $n = 1, 2, 3, \\dots$. On these orbits the electron does not radiate; they are [[term:stationary-state|stationary states]]. And a jump between two of them gives out or takes in light of frequency $\\nu = (E_{\\text{upper}} - E_{\\text{lower}})/h$. Everything else is Newton's mechanics and Coulomb's law.",
      he: "שלושה כללים בונים את המודל. רק מסלולים שהתנע הזוויתי שלהם הוא כפולה שלמה של $h/2\\pi$, הנכתב $\\hbar$, מותרים: $L = n\\hbar$ עם $n = 1, 2, 3, \\dots$. במסלולים האלה האלקטרון אינו קורן; הם [[term:stationary-state|מצבים עומדים]]. וקפיצה בין שניים מהם פולטת או בולעת אור בתדירות $\\nu = (E_{\\text{upper}} - E_{\\text{lower}})/h$. כל השאר הוא המכניקה של ניוטון וחוק קולון.",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "A Bohr jump: the electron falls between orbits and one photon leaves. The radii are in their true ratio, 1 : 4 : 9 : 16 : 25 : 36. Pick the levels or click an orbit, and read the photon's energy, wavelength and series.",
        he: "קפיצת בור: האלקטרון נופל בין מסלולים ופוטון אחד יוצא. הרדיוסים ביחס האמיתי שלהם, ⁦1 : 4 : 9 : 16 : 25 : 36⁩. בחרו את הרמות או לחצו על מסלול, וקראו את האנרגיה, אורך הגל והסדרה של הפוטון.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What the rules give", he: "מה הכללים נותנים" },
      blocks: [
        {
          en: "On a circular orbit the Coulomb pull of the nucleus supplies the centripetal force, $m_e v^2/r = e^2/(4\\pi\\varepsilon_0 r^2)$. Combined with $m_e v r = n\\hbar$ this fixes the radius, the speed and the energy of every orbit. The radii grow as $n^2$, from the Bohr radius $a_0 = 0.0529$ nm for $n = 1$. The speeds fall as $1/n$, from $\\alpha c$, about $c/137$ or 2190 km/s, on the innermost orbit.",
          he: "במסלול מעגלי משיכת קולון של הגרעין מספקת את הכוח הצנטריפטלי, $m_e v^2/r = e^2/(4\\pi\\varepsilon_0 r^2)$. יחד עם $m_e v r = n\\hbar$ זה קובע את הרדיוס, המהירות והאנרגיה של כל מסלול. הרדיוסים גדלים כמו $n^2$, מרדיוס בור $a_0 = 0.0529$ nm עבור $n = 1$. המהירויות יורדות כמו $1/n$, מ־$\\alpha c$, כ־⁦c/137⁩ או ⁦2190 km/s⁩, במסלול הפנימי ביותר.",
        },
        {
          en: "The energies, kinetic plus potential, are $E_n = -13.6\\ \\mathrm{eV}/n^2$. These are hydrogen's [[term:energy-level|energy levels]]. They are negative because the electron is bound, with zero for an electron at rest far away. The lowest, $n = 1$, is the [[term:ground-state|ground state]], and the 13.6 eV needed to free the electron from it is hydrogen's [[term:ionization-energy|ionisation energy]]. The levels above it, the [[term:excited-state|excited states]], crowd together towards zero.",
          he: "האנרגיות, קינטית ועוד פוטנציאלית, הן ⁦E_n = −13.6 eV/n²⁩. אלה [[term:energy-level|רמות האנרגיה]] של המימן. הן שליליות כי האלקטרון קשור, עם אפס לאלקטרון במנוחה הרחק משם. הנמוכה ביותר, $n = 1$, היא [[term:ground-state|מצב היסוד]], ו־⁦13.6 eV⁩ הדרושים לשחרור האלקטרון ממנו הם [[term:ionization-energy|אנרגיית היינון]] של המימן. הרמות שמעליה, [[term:excited-state|המצבים המעוררים]], מצטופפות לעבר האפס.",
        },
        {
          en: "Take the difference of two levels, divide by $hc$, and out comes the [[term:rydberg-formula|Rydberg formula]] that spectroscopists had found by trial in 1888, with its constant now built from the electron's charge and mass, Planck's constant and the speed of light. Bohr's value agreed with the measured one as well as those constants were then known. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] works through the derivation.",
          he: "קחו את ההפרש בין שתי רמות, חלקו ב־$hc$, ויוצאת [[term:rydberg-formula|נוסחת רידברג]] שספקטרוסקופאים מצאו בניסוי וטעייה ב־1888, כשהקבוע שלה בנוי עכשיו מהמטען ומהמסה של האלקטרון, מקבוע פלאנק וממהירות האור. הערך של בור הסכים עם הנמדד ככל שהקבועים האלה היו ידועים אז. [[/quantum/the-bohr-atom|הפרק על אטום בור]] עובר על הגזירה.",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "Hydrogen's levels and its Lyman, Balmer and Paschen lines. Each arrow is one jump; its length is the photon's energy, and the strip places the same line by wavelength. Point at an arrow or a line to pair them.",
            he: "רמות המימן וקווי ליימן, באלמר ופאשן שלו. כל חץ הוא קפיצה אחת; האורך שלו הוא אנרגיית הפוטון, והרצועה ממקמת את אותו קו לפי אורך גל. הצביעו על חץ או על קו כדי לזווג אותם.",
          },
        },
      ],
    },
    {
      title: { en: "Tested on helium and on the nucleus", he: "נבחן בהליום ובגרעין" },
      blocks: [
        {
          en: "The model made a test it could fail. A nucleus of charge $Ze$ multiplies every level by $Z^2$. In 1912 Alfred Fowler had produced, in a tube of hydrogen and helium, lines that astronomers had seen in the star ζ Puppis and everyone took for hydrogen. Bohr said they were ionised helium, He⁺, a single electron around a nucleus of charge 2, whose levels are four times deeper. Spectroscopists soon found the lines in tubes of pure helium.",
          he: "המודל נתן מבחן שבו יכול היה להיכשל. גרעין במטען $Ze$ מכפיל כל רמה ב־$Z^2$. ב־1912 יצר אלפרד פאולר, בשפופרת של מימן והליום, קווים שאסטרונומים ראו בכוכב ζ Puppis וכולם ייחסו למימן. בור אמר שהם הליום מיונן, ⁦He⁺⁩, אלקטרון יחיד סביב גרעין במטען 2, שהרמות שלו עמוקות פי ארבעה. ספקטרוסקופאים מצאו את הקווים בקרוב בשפופרות של הליום טהור.",
        },
        {
          en: "Fowler replied that the helium lines were not quite at four times hydrogen's frequencies: they were off by about 4 parts in 10 000. Bohr answered in *Nature* in October 1913 that the nucleus is not infinitely heavy. Electron and nucleus both circle their common centre of mass, which replaces the electron's mass by the reduced mass $m_e/(1 + m_e/M)$. That correction accounts for the difference exactly, and with it the ground state of hydrogen is −13.598 eV, not −13.606 eV. The same correction later revealed deuterium, discovered in 1931 from the slight shift of its Balmer lines.",
          he: "פאולר השיב שקווי ההליום אינם בדיוק בפי ארבעה מתדירויות המימן: הם סטו בכ־4 חלקים ל־10 000. בור ענה ב־*Nature* באוקטובר 1913 שהגרעין אינו כבד לאין סוף. האלקטרון והגרעין שניהם מקיפים את מרכז המסה המשותף שלהם, מה שמחליף את מסת האלקטרון במסה המצומצמת $m_e/(1 + m_e/M)$. התיקון הזה מסביר את ההבדל בדיוק, ואיתו מצב היסוד של המימן הוא ⁦−13.598 eV⁩, לא ⁦−13.606 eV⁩. אותו תיקון חשף מאוחר יותר את הדאוטריום, שהתגלה ב־1931 מההסטה הקלה של קווי באלמר שלו.",
        },
      ],
    },
    {
      title: { en: "Where it fails", he: "היכן הוא נכשל" },
      blocks: [
        {
          en: "The model did one atom extraordinarily well and little beyond it. It gives no correct spectrum or ionisation energy for helium or any atom with two or more electrons. It says nothing about how bright each line is, or why some jumps never seem to happen. It misses the fine structure of the lines, which Arnold Sommerfeld fitted in 1916 with elliptical, relativistic orbits, but whose deeper cause, electron spin, was found only in 1925. And it cannot explain how most lines split in a magnetic field.",
          he: "המודל טיפל באטום אחד טוב באופן יוצא דופן ובמעט מעבר לו. הוא אינו נותן ספקטרום או אנרגיית יינון נכונים להליום או לכל אטום עם שני אלקטרונים או יותר. הוא אינו אומר דבר על כמה בהיר כל קו, או מדוע נראה שקפיצות מסוימות לעולם אינן קורות. הוא מחמיץ את המבנה הדק של הקווים, שארנולד זומרפלד התאים ב־1916 עם מסלולים אליפטיים ויחסותיים, אבל שהסיבה העמוקה שלו, הספין של האלקטרון, נמצאה רק ב־1925. והוא אינו יכול להסביר איך רוב הקווים מתפצלים בשדה מגנטי.",
        },
        {
          en: "Its picture is wrong as well. In quantum mechanics the electron has no orbit. Hydrogen's ground state has zero orbital angular momentum, not $\\hbar$, and the electron is spread over a spherical cloud about $a_0$ in size, not circling at that radius. The Bohr radius survives as the most likely distance of the electron from the nucleus in the ground state.",
          he: "גם התמונה שלו שגויה. במכניקת הקוונטים לאלקטרון אין מסלול. למצב היסוד של המימן תנע זוויתי מסלולי אפס, לא $\\hbar$, והאלקטרון פרוש על ענן כדורי בגודל של כ־$a_0$, לא מקיף ברדיוס הזה. רדיוס בור שורד כמרחק הסביר ביותר של האלקטרון מהגרעין במצב היסוד.",
        },
        {
          en: "What lasted is the core: stationary states, discrete energy levels, one photon per jump with $h\\nu = \\Delta E$, and the energies $-13.6\\ \\mathrm{eV}/n^2$ themselves, which Schrödinger's equation reproduces exactly. So did Bohr's guide for finding quantum rules, the [[term:correspondence-principle|correspondence principle]]. Bohr received the 1922 Nobel Prize in Physics for his work on the structure of atoms and the radiation from them.",
          he: "מה שנשאר הוא הליבה: מצבים עומדים, רמות אנרגיה בדידות, פוטון אחד לכל קפיצה עם $h\\nu = \\Delta E$, והאנרגיות ⁦−13.6 eV/n²⁩ עצמן, שמשוואת שרדינגר משחזרת בדיוק. כך גם המצפן של בור למציאת כללים קוונטיים, [[term:correspondence-principle|עקרון ההתאמה]]. בור קיבל את פרס נובל לפיזיקה לשנת 1922 על עבודתו על המבנה של אטומים ועל הקרינה שלהם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "L = m_e v r = n\\hbar, \\qquad n = 1, 2, 3, \\dots",
      text: {
        en: "Bohr's quantum condition: the orbital angular momentum is a whole multiple of ℏ = h/2π. The whole number n is the principal quantum number.",
        he: "תנאי הקוונטיזציה של בור: התנע הזוויתי המסלולי הוא כפולה שלמה של ⁦ℏ = h/2π⁩. המספר השלם ⁦n⁩ הוא המספר הקוונטי הראשי.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "r_n = n^2 a_0, \\qquad a_0 = \\frac{\\varepsilon_0 h^2}{\\pi m_e e^2} = 0.0529\\ \\mathrm{nm}",
      text: {
        en: "Radius of orbit n. a₀ is the Bohr radius, the size of the hydrogen atom in its ground state.",
        he: "הרדיוס של מסלול ⁦n⁩. ⁦a₀⁩ הוא רדיוס בור, הגודל של אטום המימן במצב היסוד שלו.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "E_n = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2}\\,\\frac{Z^2}{n^2} = -13.6\\ \\mathrm{eV}\\,\\frac{Z^2}{n^2}",
      text: {
        en: "Energy of level n for a nucleus of charge Ze with one electron. Z = 1 for hydrogen, 2 for He⁺. With the nucleus's finite mass the constant for hydrogen is 13.598 eV.",
        he: "האנרגיה של רמה ⁦n⁩ לגרעין במטען ⁦Ze⁩ עם אלקטרון אחד. ⁦Z = 1⁩ למימן, 2 ל־⁦He⁺⁩. עם המסה הסופית של הגרעין הקבוע למימן הוא ⁦13.598 eV⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "v_n = \\frac{\\alpha c}{n}, \\qquad \\alpha = \\frac{e^2}{4\\pi\\varepsilon_0\\hbar c} \\approx \\frac{1}{137}",
      text: {
        en: "Orbital speed on orbit n. α is the fine-structure constant; on the innermost orbit the electron moves at about 1/137 of the speed of light.",
        he: "המהירות במסלול ⁦n⁩. ⁦α⁩ הוא קבוע המבנה הדק; במסלול הפנימי ביותר האלקטרון נע בכ־⁦1/137⁩ ממהירות האור.",
      },
    },
    {
      tex: "h\\nu = E_{n_2} - E_{n_1} \\;\\Rightarrow\\; \\frac{1}{\\lambda} = R_\\infty\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "Bohr's frequency condition turns the levels into the Rydberg formula, with R∞ = mₑe⁴/(8ε₀²h³c) = 10 973 731.568 m⁻¹.",
        he: "תנאי התדירות של בור הופך את הרמות לנוסחת רידברג, עם ⁦R∞ = mₑe⁴/(8ε₀²h³c) = 10 973 731.568 m⁻¹⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The first orbits of hydrogen in the Bohr model", he: "המסלולים הראשונים של המימן במודל בור" },
    intro: {
      en: "Computed from the model with CODATA 2022 constants and an infinitely heavy nucleus (the proton's real mass raises each energy by 0.05%). The period is the time for one turn, 2πr/v; it grows as n³.",
      he: "מחושבים מהמודל עם קבועי CODATA 2022 וגרעין כבד לאין סוף (המסה האמיתית של הפרוטון מעלה כל אנרגיה ב־0.05%). המחזור הוא הזמן לסיבוב אחד, ⁦2πr/v⁩; הוא גדל כמו ⁦n³⁩.",
    },
    header: [
      { en: "n", he: "⁦n⁩" },
      { en: "Radius (nm)", he: "רדיוס ⁦(nm)⁩" },
      { en: "Energy (eV)", he: "אנרגיה ⁦(eV)⁩" },
      { en: "Speed (km/s)", he: "מהירות ⁦(km/s)⁩" },
      { en: "Period (s)", he: "מחזור ⁦(s)⁩" },
    ],
    rows: [
      ["1", "0.0529", "−13.606", "2188", "1.52 × 10⁻¹⁶"],
      ["2", "0.212", "−3.401", "1094", "1.22 × 10⁻¹⁵"],
      ["3", "0.476", "−1.512", "729", "4.10 × 10⁻¹⁵"],
      ["4", "0.847", "−0.850", "547", "9.73 × 10⁻¹⁵"],
      ["5", "1.32", "−0.544", "438", "1.90 × 10⁻¹⁴"],
      ["10", "5.29", "−0.136", "219", "1.52 × 10⁻¹³"],
      ["100", "529", "−0.00136", "21.9", "1.52 × 10⁻¹⁰"],
    ],
  },
  timeline: [
    {
      year: "1885",
      title: { en: "Balmer's formula", he: "הנוסחה של באלמר" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] fits the four visible hydrogen lines with one simple rule.",
        he: "[[person:johann-balmer|יוהאן באלמר]] מתאים את ארבעת קווי המימן הנראים בכלל פשוט אחד.",
      },
    },
    {
      year: "1911",
      title: { en: "The nucleus", he: "הגרעין" },
      text: {
        en: "[[person:ernest-rutherford|Rutherford]] shows that the atom's positive charge sits in a tiny nucleus. Classical physics then predicts that the atom collapses.",
        he: "[[person:ernest-rutherford|רתרפורד]] מראה שהמטען החיובי של האטום יושב בגרעין זעיר. הפיזיקה הקלאסית חוזה אז שהאטום קורס.",
      },
    },
    {
      year: "1912",
      title: { en: "Bohr in Manchester", he: "בור במנצ׳סטר" },
      text: {
        en: "[[person:niels-bohr|Bohr]] spends four months in Rutherford's laboratory, thinking about how electrons can be stable around the nucleus.",
        he: "[[person:niels-bohr|בור]] מבלה ארבעה חודשים במעבדה של רתרפורד, וחושב איך אלקטרונים יכולים להיות יציבים סביב הגרעין.",
      },
    },
    {
      year: "1913",
      title: { en: "The trilogy", he: "הטרילוגיה" },
      text: {
        en: "Bohr publishes *On the Constitution of Atoms and Molecules* in three parts, in July, September and November, in the *Philosophical Magazine*. The first part derives hydrogen's spectrum.",
        he: "בור מפרסם את *On the Constitution of Atoms and Molecules* בשלושה חלקים, ביולי, בספטמבר ובנובמבר, ב־*Philosophical Magazine*. החלק הראשון גוזר את הספקטרום של המימן.",
      },
    },
    {
      year: "1916",
      title: { en: "Ellipses and relativity", he: "אליפסות ויחסות" },
      text: {
        en: "Arnold Sommerfeld extends the model to elliptical orbits with relativistic corrections and fits part of the fine structure.",
        he: "ארנולד זומרפלד מרחיב את המודל למסלולים אליפטיים עם תיקונים יחסותיים ומתאים חלק מהמבנה הדק.",
      },
    },
    {
      year: "1922",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Bohr receives the physics prize for his services in the investigation of the structure of atoms and of the radiation emanating from them.",
        he: "בור מקבל את פרס הפיזיקה על שירותיו בחקר המבנה של אטומים ושל הקרינה הנובעת מהם.",
      },
    },
    {
      year: "1925–1926",
      title: { en: "Orbits replaced", he: "המסלולים מוחלפים" },
      text: {
        en: "Matrix mechanics and wave mechanics replace the orbits. Schrödinger's equation gives hydrogen Bohr's energy levels exactly.",
        he: "מכניקת המטריצות ומכניקת הגלים מחליפות את המסלולים. משוואת שרדינגר נותנת למימן את רמות האנרגיה של בור בדיוק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Bohr model in simple terms?", he: "מהו מודל בור במילים פשוטות?" },
      answer: {
        en: "A picture of the hydrogen atom in which the electron can circle the nucleus only on certain orbits, each with a fixed energy. It gives out light only when it jumps from a higher orbit to a lower one, as one photon carrying the energy difference.",
        he: "תמונה של אטום המימן שבה האלקטרון יכול להקיף את הגרעין רק במסלולים מסוימים, לכל אחד אנרגיה קבועה. הוא פולט אור רק כשהוא קופץ ממסלול גבוה לנמוך, כפוטון אחד הנושא את הפרש האנרגיה.",
      },
    },
    {
      question: { en: "Why is the Bohr model wrong?", he: "מדוע מודל בור שגוי?" },
      answer: {
        en: "Electrons do not move on orbits; they are described by waves spread around the nucleus. The model also fails for every atom with more than one electron and misses fine structure. Its energy levels for hydrogen are nevertheless right, which is why it is still taught.",
        he: "אלקטרונים אינם נעים במסלולים; הם מתוארים על ידי גלים הפרושים סביב הגרעין. המודל גם נכשל לכל אטום עם יותר מאלקטרון אחד ומחמיץ את המבנה הדק. רמות האנרגיה שלו למימן בכל זאת נכונות, ולכן הוא עדיין נלמד.",
      },
    },
    {
      question: { en: "What is the difference between the Bohr and Rutherford models?", he: "מה ההבדל בין מודל בור למודל רתרפורד?" },
      answer: {
        en: "Rutherford's model has a nucleus with electrons around it but no rule for how they move, and by classical physics it collapses. Bohr kept the nucleus and added quantum rules: only certain orbits allowed, no radiation on them, and light only in jumps.",
        he: "במודל של רתרפורד יש גרעין עם אלקטרונים סביבו אבל אין כלל לאופן שבו הם נעים, ולפי הפיזיקה הקלאסית הוא קורס. בור שמר על הגרעין והוסיף כללים קוונטיים: רק מסלולים מסוימים מותרים, אין קרינה בהם, ואור רק בקפיצות.",
      },
    },
    {
      question: { en: "Does the Bohr model work for other atoms?", he: "האם מודל בור עובד לאטומים אחרים?" },
      answer: {
        en: "Only for ions with a single electron, such as He⁺ or Li²⁺, where every energy is multiplied by Z². For neutral helium and heavier atoms the repulsion between electrons spoils it, and only quantum mechanics gives the right answers.",
        he: "רק ליונים עם אלקטרון יחיד, כמו ⁦He⁺⁩ או ⁦Li²⁺⁩, שבהם כל אנרגיה מוכפלת ב־⁦Z²⁩. בהליום נייטרלי ובאטומים כבדים יותר הדחייה בין האלקטרונים מקלקלת אותו, ורק מכניקת הקוונטים נותנת את התשובות הנכונות.",
      },
    },
  ],
  related: [
    "stationary-state",
    "energy-level",
    "quantum-number",
    "rydberg-formula",
    "nuclear-atom",
    "correspondence-principle",
    "ground-state",
    "ionization-energy",
    "angular-momentum",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1038/092231d0",
      label: { en: "N. Bohr, The spectra of helium and hydrogen (1913)", he: "נ׳ בור, הספקטרומים של הליום ומימן (1913)" },
      publisher: "Nature",
    },
    {
      url: "https://doi.org/10.1002/andp.19163561702",
      label: { en: "A. Sommerfeld, Zur Quantentheorie der Spektrallinien (1916)", he: "א׳ זומרפלד, על תורת הקוונטים של הקווים הספקטרליים (1916)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1922/bohr/facts/",
      label: { en: "Niels Bohr, Nobel Prize in Physics 1922", he: "נילס בור, פרס נובל לפיזיקה 1922" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ryd",
      label: { en: "Rydberg constant, CODATA 2022", he: "קבוע רידברג, CODATA 2022" },
      publisher: "NIST",
    },
  ],
};
