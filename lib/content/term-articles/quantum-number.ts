import type { TermArticle } from "./types";

export const quantumNumber: TermArticle = {
  seo: {
    title: {
      en: "Quantum Numbers: n, ℓ, mℓ and ms Explained",
      he: "מספרים קוונטיים: ⁦n⁩, ⁦ℓ⁩, ⁦mℓ⁩ ו־⁦ms⁩ בהסבר",
    },
    description: {
      en: "What a quantum number is, the four numbers that label an electron in an atom, the values each can take, and how they build the periodic table.",
      he: "מהו מספר קוונטי, ארבעת המספרים שמתייגים אלקטרון באטום, הערכים שכל אחד יכול לקבל, ואיך הם בונים את הטבלה המחזורית.",
    },
  },
  definition: [
    {
      en: "A quantum number is a whole or half-whole number that labels one of the separate values a quantised quantity can take. In hydrogen the principal quantum number $n = 1, 2, 3, \\dots$ picks out one of the atom's energy levels, $E_n = -13.6\\ \\mathrm{eV}/n^2$.",
      he: "מספר קוונטי הוא מספר שלם או חצי־שלם שמתייג אחד מהערכים הנפרדים שגודל מקוונטט יכול לקבל. במימן המספר הקוונטי הראשי $n = 1, 2, 3, \\dots$ בוחר אחת מרמות האנרגיה של האטום, ⁦E_n = −13.6 eV/n²⁩.",
    },
    {
      en: "Quantities such as the energy of a bound electron or its angular momentum cannot take any value, only certain ones, and the quantum numbers count them off. An electron in an atom needs four: $n$, $\\ell$, $m_\\ell$ and $m_s$. Together they say which [[term:stationary-state|stationary state]] it is in, and the [[term:spectral-line|lines]] of a spectrum can be read as pairs of them, the state the electron left and the one it reached.",
      he: "גדלים כמו האנרגיה של אלקטרון קשור או התנע הזוויתי שלו אינם יכולים לקבל כל ערך, רק ערכים מסוימים, והמספרים הקוונטיים סופרים אותם. אלקטרון באטום צריך ארבעה: $n$, $\\ell$, $m_\\ell$ ו־$m_s$. יחד הם אומרים באיזה [[term:stationary-state|מצב עומד]] הוא נמצא, ואת ה[[term:spectral-line|קווים]] של ספקטרום אפשר לקרוא כזוגות שלהם, המצב שהאלקטרון עזב וזה שאליו הגיע.",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "The principal quantum number n in Bohr's model of hydrogen. Each orbit is one value of n, with energy −13.6 eV/n² and radius n²a₀. A jump from one n to another gives one photon; pick the two values.",
        he: "המספר הקוונטי הראשי ⁦n⁩ במודל בור של המימן. כל מסלול הוא ערך אחד של ⁦n⁩, עם אנרגיה ⁦−13.6 eV/n²⁩ ורדיוס ⁦n²a₀⁩. קפיצה מ־⁦n⁩ אחד לאחר נותנת פוטון אחד; בחרו את שני הערכים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Bohr's n", he: "ה־⁦n⁩ של בור" },
      blocks: [
        {
          en: "The first quantum number was [[person:niels-bohr|Niels Bohr]]'s, in 1913. In his [[term:bohr-model|model]] of hydrogen the electron's angular momentum is a whole multiple of $h/2\\pi$, $L = n\\hbar$, and that whole number fixes everything else: the radius $n^2 a_0$, the speed $\\alpha c/n$ and the energy $-13.6\\ \\mathrm{eV}/n^2$. It is the oldest quantum number and the only one that hydrogen's energy depends on, in Bohr's model and in Schrödinger's.",
          he: "המספר הקוונטי הראשון היה של [[person:niels-bohr|נילס בור]], ב־1913. ב[[term:bohr-model|מודל]] שלו של המימן התנע הזוויתי של האלקטרון הוא כפולה שלמה של $h/2\\pi$, $L = n\\hbar$, והמספר השלם הזה קובע את כל השאר: את הרדיוס $n^2 a_0$, את המהירות $\\alpha c/n$ ואת האנרגיה ⁦−13.6 eV/n²⁩. זה המספר הקוונטי הוותיק ביותר והיחיד שהאנרגיה של המימן תלויה בו, במודל של בור ובזה של שרדינגר.",
        },
        {
          en: "In the spectrum $n$ is visible directly. Every hydrogen line comes from a jump between two values, and the [[term:rydberg-formula|Rydberg formula]] has exactly two whole numbers in it. Lines that end on the same lower value form a series: $n = 1$ the Lyman series in the ultraviolet, $n = 2$ the [[term:balmer-series|Balmer series]] in the visible, $n = 3$ the Paschen series in the infrared.",
          he: "בספקטרום $n$ נראה ישירות. כל קו מימן בא מקפיצה בין שני ערכים, ו[[term:rydberg-formula|נוסחת רידברג]] מכילה בדיוק שני מספרים שלמים. קווים שמסתיימים באותו ערך תחתון יוצרים סדרה: $n = 1$ סדרת ליימן בעל־סגול, $n = 2$ [[term:balmer-series|סדרת באלמר]] בנראה, $n = 3$ סדרת פאשן בתת־אדום.",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "Hydrogen's levels labelled by n, with the lines that end on n = 1, 2 and 3. Each arrow joins two values of n. Choose a series and step the upper level to see the lines crowd towards the limit.",
            he: "רמות המימן מתויגות לפי ⁦n⁩, עם הקווים שמסתיימים ב־⁦n = 1, 2⁩ ו־3. כל חץ מחבר שני ערכים של ⁦n⁩. בחרו סדרה והזיזו את הרמה העליונה כדי לראות את הקווים מצטופפים לעבר הגבול.",
          },
        },
      ],
    },
    {
      title: { en: "The four numbers of an electron", he: "ארבעת המספרים של אלקטרון" },
      blocks: [
        {
          en: "Bohr's circles needed one number. Arnold Sommerfeld's ellipses of 1916 needed more: one for the shape of the orbit and one for its tilt in space. Quantum mechanics, from 1926, kept the idea and changed the meaning. Each number now belongs to a quantity that has a definite value in the state: the energy, the size of the orbital angular momentum, its component along one chosen axis, and the electron's spin along that axis.",
          he: "המעגלים של בור נזקקו למספר אחד. האליפסות של ארנולד זומרפלד מ־1916 נזקקו ליותר: אחד לצורת המסלול ואחד לנטייה שלו במרחב. מכניקת הקוונטים, מ־1926, שמרה על הרעיון ושינתה את המשמעות. כל מספר שייך עכשיו לגודל שיש לו ערך מוגדר במצב: האנרגיה, גודל התנע הזוויתי המסלולי, הרכיב שלו לאורך ציר אחד שנבחר, והספין של האלקטרון לאורך אותו ציר.",
        },
        {
          en: "The principal quantum number $n$ sets the energy and, roughly, the size of the state. The orbital quantum number $\\ell$ runs from 0 to $n - 1$ and sets the orbital angular momentum, $\\sqrt{\\ell(\\ell+1)}\\,\\hbar$; chemists' letters s, p, d, f stand for $\\ell = 0, 1, 2, 3$. The magnetic quantum number $m_\\ell$ runs from $-\\ell$ to $+\\ell$ and gives the component of that angular momentum along an axis, $m_\\ell\\hbar$. The spin quantum number $m_s$ is $+\\tfrac12$ or $-\\tfrac12$.",
          he: "המספר הקוונטי הראשי $n$ קובע את האנרגיה ובקירוב את גודל המצב. המספר הקוונטי המסלולי $\\ell$ נע מ־0 עד $n - 1$ וקובע את התנע הזוויתי המסלולי, $\\sqrt{\\ell(\\ell+1)}\\,\\hbar$; האותיות של הכימאים s, p, d, f מייצגות $\\ell = 0, 1, 2, 3$. המספר הקוונטי המגנטי $m_\\ell$ נע מ־$-\\ell$ עד $+\\ell$ ונותן את רכיב התנע הזוויתי הזה לאורך ציר, $m_\\ell\\hbar$. מספר הספין $m_s$ הוא $+\\tfrac12$ או $-\\tfrac12$.",
        },
        {
          en: "Counting the combinations gives $2n^2$ states for each $n$: 2, 8, 18, 32. In 1925 Wolfgang Pauli proposed that no two electrons in an atom can share all four numbers, the exclusion principle. Filled in order of energy, the states give the lengths of the rows of the periodic table. The fourth, two-valued number was interpreted the same year by George Uhlenbeck and Samuel Goudsmit as the electron's spin.",
          he: "ספירת הצירופים נותנת $2n^2$ מצבים לכל $n$: 2, 8, 18, 32. ב־1925 הציע וולפגנג פאולי ששני אלקטרונים באטום אינם יכולים לחלוק את כל ארבעת המספרים, עקרון האיסור. כשממלאים אותם לפי סדר האנרגיה, המצבים נותנים את אורכי השורות של הטבלה המחזורית. את המספר הרביעי, דו־הערכי, פירשו באותה שנה ג׳ורג׳ אוהלנבק וסמואל גאודסמיט כספין של האלקטרון.",
        },
      ],
    },
    {
      title: { en: "Labels, not places", he: "תוויות, לא מקומות" },
      blocks: [
        {
          en: "A quantum number names a state; it is not a position or a path. $n = 2$ in hydrogen means an energy of −3.4 eV, not a circle 0.21 nm across. The 2s state with $\\ell = 0$ has no orbital angular momentum at all, although Bohr's $n = 2$ orbit had $2\\hbar$.",
          he: "מספר קוונטי נותן שם למצב; הוא אינו מיקום ואינו מסלול. $n = 2$ במימן פירושו אנרגיה של ⁦−3.4 eV⁩, לא מעגל ברוחב ⁦0.21 nm⁩. למצב ⁦2s⁩ עם $\\ell = 0$ אין תנע זוויתי מסלולי כלל, אף שלמסלול $n = 2$ של בור היה $2\\hbar$.",
        },
        {
          en: "Quantum numbers exist because of symmetry. A quantity is conserved and quantised when the system does not change under some operation: turning about any axis for $\\ell$, turning about one axis for $m_\\ell$. When the symmetry is broken, the number can stop being *good*. In a magnetic field space has a preferred direction, states with different $m_\\ell$ get different energies, and lines split, the Zeeman effect.",
          he: "מספרים קוונטיים קיימים בגלל סימטריה. גודל נשמר ומקוונטט כשהמערכת אינה משתנה תחת פעולה כלשהי: סיבוב סביב כל ציר עבור $\\ell$, סיבוב סביב ציר אחד עבור $m_\\ell$. כשהסימטריה נשברת, המספר יכול להפסיק להיות *טוב*. בשדה מגנטי יש למרחב כיוון מועדף, מצבים עם $m_\\ell$ שונה מקבלים אנרגיות שונות, וקווים מתפצלים, אפקט זימן.",
        },
        {
          en: "At very large values quantum numbers change so little from one state to the next that the steps blur and classical physics returns: this is the [[term:correspondence-principle|correspondence principle]]. Hydrogen atoms with $n$ above 100 are seen by radio telescopes in the gas between the stars, each one about a micrometre across.",
          he: "בערכים גדלים מאוד מספרים קוונטיים משתנים כה מעט ממצב למצב שהצעדים מיטשטשים והפיזיקה הקלאסית חוזרת: זהו [[term:correspondence-principle|עקרון ההתאמה]]. אטומי מימן עם $n$ מעל 100 נראים בטלסקופי רדיו בגז שבין הכוכבים, כל אחד ברוחב של כמיקרומטר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^2}, \\qquad n = 1, 2, 3, \\dots",
      text: {
        en: "Hydrogen's energy depends only on the principal quantum number, in Bohr's model and in quantum mechanics without fine structure.",
        he: "האנרגיה של המימן תלויה רק במספר הקוונטי הראשי, במודל של בור ובמכניקת הקוונטים בלי מבנה דק.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "|\\mathbf L| = \\sqrt{\\ell(\\ell+1)}\\,\\hbar, \\qquad \\ell = 0, 1, \\dots, n-1",
      text: {
        en: "Size of the orbital angular momentum for orbital quantum number ℓ. The ground state has ℓ = 0 and no orbital angular momentum.",
        he: "גודל התנע הזוויתי המסלולי למספר קוונטי מסלולי ⁦ℓ⁩. למצב היסוד ⁦ℓ = 0⁩ ואין לו תנע זוויתי מסלולי.",
      },
    },
    {
      tex: "L_z = m_\\ell\\,\\hbar, \\qquad m_\\ell = -\\ell, \\dots, +\\ell",
      text: {
        en: "Component of the orbital angular momentum along one chosen axis: 2ℓ + 1 possible values.",
        he: "רכיב התנע הזוויתי המסלולי לאורך ציר אחד שנבחר: ⁦2ℓ + 1⁩ ערכים אפשריים.",
      },
    },
    {
      tex: "\\sum_{\\ell=0}^{n-1} 2\\,(2\\ell+1) = 2n^2",
      text: {
        en: "Number of electron states for each n, counting both values of mₛ: 2, 8, 18, 32.",
        he: "מספר מצבי האלקטרון לכל ⁦n⁩, כשסופרים את שני הערכים של ⁦mₛ⁩: 2, 8, 18, 32.",
      },
    },
  ],
  table: {
    title: { en: "The four quantum numbers of an electron in an atom", he: "ארבעת המספרים הקוונטיים של אלקטרון באטום" },
    intro: {
      en: "Allowed values, what each number fixes, and who introduced it. The old quantum theory had versions of the first three; quantum mechanics gave them their present meaning in 1926.",
      he: "ערכים מותרים, מה כל מספר קובע, ומי הציג אותו. לתורת הקוונטים הישנה היו גרסאות של שלושת הראשונים; מכניקת הקוונטים נתנה להם את המשמעות הנוכחית ב־1926.",
    },
    header: [
      { en: "Number", he: "מספר" },
      { en: "Allowed values", he: "ערכים מותרים" },
      { en: "What it fixes", he: "מה הוא קובע" },
      { en: "Introduced", he: "הוצג" },
    ],
    rows: [
      [
        { en: "Principal, n", he: "ראשי, ⁦n⁩" },
        "1, 2, 3, …",
        { en: "energy and size", he: "אנרגיה וגודל" },
        { en: "Bohr, 1913", he: "בור, 1913" },
      ],
      [
        { en: "Orbital, ℓ", he: "מסלולי, ⁦ℓ⁩" },
        "0 … n − 1",
        { en: "size of orbital angular momentum, shape (s, p, d, f)", he: "גודל התנע הזוויתי המסלולי, צורה ⁦(s, p, d, f)⁩" },
        { en: "Sommerfeld, 1916", he: "זומרפלד, 1916" },
      ],
      [
        { en: "Magnetic, mℓ", he: "מגנטי, ⁦mℓ⁩" },
        "−ℓ … +ℓ",
        { en: "orbital angular momentum along an axis", he: "תנע זוויתי מסלולי לאורך ציר" },
        { en: "Sommerfeld, 1916", he: "זומרפלד, 1916" },
      ],
      [
        { en: "Spin, mₛ", he: "ספין, ⁦mₛ⁩" },
        "−½, +½",
        { en: "spin along an axis", he: "ספין לאורך ציר" },
        { en: "Pauli; Uhlenbeck and Goudsmit, 1925", he: "פאולי; אוהלנבק וגאודסמיט, 1925" },
      ],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "The first quantum number", he: "המספר הקוונטי הראשון" },
      text: {
        en: "[[person:niels-bohr|Bohr]] labels hydrogen's allowed orbits with the whole number n.",
        he: "[[person:niels-bohr|בור]] מתייג את המסלולים המותרים של המימן במספר השלם ⁦n⁩.",
      },
    },
    {
      year: "1916",
      title: { en: "Shape and tilt", he: "צורה ונטייה" },
      text: {
        en: "Arnold Sommerfeld adds numbers for the shape and the orientation of elliptical orbits.",
        he: "ארנולד זומרפלד מוסיף מספרים לצורה ולכיוון של מסלולים אליפטיים.",
      },
    },
    {
      year: "1922",
      title: { en: "Space quantisation seen", he: "קוונטיזציה מרחבית נראית" },
      text: {
        en: "[[person:otto-stern|Otto Stern]] and Walther Gerlach send silver atoms through an uneven magnetic field and see the beam split in two: angular momentum along an axis takes only separate values.",
        he: "[[person:otto-stern|אוטו שטרן]] ווולטר גרלך שולחים אטומי כסף דרך שדה מגנטי לא אחיד ורואים את האלומה מתפצלת לשתיים: תנע זוויתי לאורך ציר מקבל רק ערכים נפרדים.",
      },
    },
    {
      year: "1925",
      title: { en: "A fourth number and the exclusion principle", he: "מספר רביעי ועקרון האיסור" },
      text: {
        en: "Wolfgang Pauli adds a two-valued number and states that no two electrons share all four. Uhlenbeck and Goudsmit read it as spin.",
        he: "וולפגנג פאולי מוסיף מספר דו־ערכי וקובע ששני אלקטרונים אינם חולקים את כל הארבעה. אוהלנבק וגאודסמיט מפרשים אותו כספין.",
      },
    },
    {
      year: "1926",
      title: { en: "Numbers from a wave equation", he: "מספרים ממשוואת גלים" },
      text: {
        en: "In Schrödinger's wave mechanics n, ℓ and mℓ come out of the equation for hydrogen, with no extra rules.",
        he: "במכניקת הגלים של שרדינגר ⁦n⁩, ⁦ℓ⁩ ו־⁦mℓ⁩ יוצאים מהמשוואה למימן, בלי כללים נוספים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the four quantum numbers?", he: "מהם ארבעת המספרים הקוונטיים?" },
      answer: {
        en: "The principal quantum number n (energy and size), the orbital quantum number ℓ (orbital angular momentum and shape), the magnetic quantum number mℓ (its direction along an axis) and the spin quantum number mₛ (spin up or down).",
        he: "המספר הקוונטי הראשי ⁦n⁩ (אנרגיה וגודל), המספר הקוונטי המסלולי ⁦ℓ⁩ (תנע זוויתי מסלולי וצורה), המספר הקוונטי המגנטי ⁦mℓ⁩ (הכיוון שלו לאורך ציר) ומספר הספין ⁦mₛ⁩ (ספין למעלה או למטה).",
      },
    },
    {
      question: { en: "Why can't two electrons have the same quantum numbers?", he: "מדוע לשני אלקטרונים אין אותם מספרים קוונטיים?" },
      answer: {
        en: "That is the Pauli exclusion principle. It follows from the fact that electrons are identical particles of half-whole spin: the wavefunction of two electrons must change sign when they are swapped, and it vanishes if they are in the same state.",
        he: "זה עקרון האיסור של פאולי. הוא נובע מכך שאלקטרונים הם חלקיקים זהים עם ספין חצי־שלם: פונקציית הגל של שני אלקטרונים חייבת להחליף סימן כשמחליפים ביניהם, והיא מתאפסת אם הם באותו מצב.",
      },
    },
    {
      question: { en: "What does the principal quantum number tell you?", he: "מה המספר הקוונטי הראשי אומר?" },
      answer: {
        en: "Mainly the energy: in hydrogen E = −13.6 eV/n², and in larger atoms which shell the electron belongs to. It also sets the size of the state, which grows roughly as n².",
        he: "בעיקר את האנרגיה: במימן ⁦E = −13.6 eV/n²⁩, ובאטומים גדולים יותר לאיזו קליפה שייך האלקטרון. הוא גם קובע את גודל המצב, שגדל בערך כמו ⁦n²⁩.",
      },
    },
    {
      question: { en: "Is n the same as the orbit number in the Bohr model?", he: "האם ⁦n⁩ זהה למספר המסלול במודל בור?" },
      answer: {
        en: "It is the same number with the same energies, but it no longer means an orbit. In quantum mechanics n labels a stationary state, and several states with different ℓ and mℓ share each value of n.",
        he: "זה אותו מספר עם אותן אנרגיות, אבל הוא כבר אינו מציין מסלול. במכניקת הקוונטים ⁦n⁩ מתייג מצב עומד, וכמה מצבים עם ⁦ℓ⁩ ו־⁦mℓ⁩ שונים חולקים כל ערך של ⁦n⁩.",
      },
    },
  ],
  related: [
    "energy-level",
    "bohr-model",
    "stationary-state",
    "angular-momentum",
    "ground-state",
    "excited-state",
    "rydberg-formula",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1002/andp.19163561702",
      label: { en: "A. Sommerfeld, Zur Quantentheorie der Spektrallinien (1916)", he: "א׳ זומרפלד, על תורת הקוונטים של הקווים הספקטרליים (1916)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/",
      label: { en: "Wolfgang Pauli, Nobel Prize in Physics 1945, for the exclusion principle", he: "וולפגנג פאולי, פרס נובל לפיזיקה 1945, על עקרון האיסור" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://doi.org/10.1002/andp.19263840404",
      label: { en: "E. Schrödinger, Quantisierung als Eigenwertproblem, part I (1926)", he: "א׳ שרדינגר, קוונטיזציה כבעיית ערכים עצמיים, חלק א׳ (1926)" },
      publisher: "Annalen der Physik",
    },
  ],
};
