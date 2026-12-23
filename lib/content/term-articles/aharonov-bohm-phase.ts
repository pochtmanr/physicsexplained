import type { TermArticle } from "./types";

export const aharonovBohmPhase: TermArticle = {
  seo: {
    title: {
      en: "Aharonov-Bohm Phase: Formula and Flux Quantum h/e",
      he: "מופע אהרונוב–בוהם: הנוסחה וקוונט השטף h/e",
    },
    description: {
      en: "The Aharonov-Bohm phase is charge times enclosed flux over ħ. Where the formula comes from, why it repeats every h/e or h/2e, and real numbers.",
      he: "מופע אהרונוב–בוהם הוא המטען כפול השטף המוקף חלקי ħ. מאיפה הנוסחה באה, למה היא חוזרת בכל h/e או h/2e, ומספרים אמיתיים.",
    },
  },
  definition: [
    {
      en: "The Aharonov–Bohm phase is the difference in phase between two parts of a charged particle's wave that pass on opposite sides of a magnetic flux. It equals the charge times the flux between the two routes, divided by the reduced Planck constant: $\\Delta\\varphi = q\\Phi/\\hbar$.",
      he: "מופע אהרונוב–בוהם הוא הפרש המופע בין שני חלקים של הגל של חלקיק טעון, שעוברים משני צדיו של שטף מגנטי. הוא שווה למטען כפול השטף שבין שתי הדרכים, חלקי קבוע פלאנק המצומצם: $\\Delta\\varphi = q\\Phi/\\hbar$.",
    },
    {
      en: "Only two quantities enter: the charge and the enclosed [[term:flux|flux]]. The speed of the particle, its mass, the shape of the routes and their distance from the flux all drop out. The phase is what the [[term:aharonov-bohm-effect|Aharonov–Bohm effect]] makes visible as a shift of interference fringes.",
      he: "רק שני גדלים נכנסים: המטען וה[[term:flux|שטף]] המוקף. מהירות החלקיק, המסה שלו, צורת הדרכים והמרחק שלהן מהשטף, כולם נעלמים מהתוצאה. [[term:aharonov-bohm-effect|אפקט אהרונוב–בוהם]] הוא מה שהופך את המופע הזה לגלוי, בתור תזוזה של פסי התאבכות.",
    },
    {
      en: "A phase is an angle, and a full turn changes nothing. So the result repeats each time the flux grows by $h/q$. For one electron that step is $h/e = 4.14\\times10^{-15}$ Wb.",
      he: "מופע הוא זווית, וסיבוב שלם לא משנה דבר. לכן התוצאה חוזרת על עצמה בכל פעם שהשטף גדל ב־$h/q$. לאלקטרון אחד הצעד הזה הוא $h/e = 4.14\\times10^{-15}$ ובר.",
    },
    {
      scene: "FluxPhaseShiftFringesScene",
      caption: {
        en: "The phase against the flux, for one electron and for a pair. The lower graph shows how bright the middle of the screen is. It repeats every h/e for a single charge and every h/2e for a double one.",
        he: "המופע מול השטף, לאלקטרון אחד ולזוג. הגרף התחתון מראה כמה בהיר אמצע המסך. הוא חוזר על עצמו בכל ⁦h/e⁩ למטען יחיד ובכל ⁦h/2e⁩ למטען כפול.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the formula comes from", he: "מאיפה הנוסחה באה" },
      blocks: [
        {
          en: "In quantum mechanics a magnetic field enters through the [[term:vector-potential|vector potential]] $\\mathbf{A}$. Each short step $d\\boldsymbol{\\ell}$ of a charge $q$ adds the small phase $q\\,\\mathbf{A}\\cdot d\\boldsymbol{\\ell}/\\hbar$ to its wave. A step along $\\mathbf{A}$ adds to the phase, a step against it takes away, and a step across it does nothing.",
          he: "במכניקת הקוונטים השדה המגנטי נכנס דרך [[term:vector-potential|הפוטנציאל הווקטורי]] $\\mathbf{A}$. כל צעד קצר $d\\boldsymbol{\\ell}$ של מטען $q$ מוסיף לגל שלו מופע קטן, $q\\,\\mathbf{A}\\cdot d\\boldsymbol{\\ell}/\\hbar$. צעד עם הכיוון של $\\mathbf{A}$ מוסיף למופע, צעד נגדו מחסיר, וצעד בניצב לו לא עושה דבר.",
        },
        {
          en: "Around a long coil $\\mathbf{A}$ runs in circles. One route goes with it and the other against it, so the two sums have opposite signs. Subtracting them is the same as going out along one route and back along the other: one closed loop. The sum of $\\mathbf{A}$ round a closed loop is the flux through it, because the field is the [[term:curl|curl]] of $\\mathbf{A}$.",
          he: "סביב סליל ארוך $\\mathbf{A}$ סובב במעגלים. דרך אחת הולכת איתו והשנייה נגדו, ולכן לשני הסכומים סימנים הפוכים. לחסר ביניהם זה כמו לצאת בדרך אחת ולחזור בשנייה: לולאה סגורה אחת. הסכום של $\\mathbf{A}$ לאורך לולאה סגורה הוא השטף שעובר דרכה, כי השדה הוא [[term:curl|הרוטור]] של $\\mathbf{A}$.",
        },
        {
          scene: "FieldFreeElectronPathsScene",
          caption: {
            en: "The sum of the potential along two routes round a coil. Move the slider to another potential with the same magnetic field. Both sums change, but their difference at the end is always the whole flux.",
            he: "הסכום של הפוטנציאל לאורך שתי דרכים סביב סליל. הזיזו את המחוון לפוטנציאל אחר עם אותו שדה מגנטי. שני הסכומים משתנים, אבל ההפרש ביניהם בסוף הוא תמיד השטף כולו.",
          },
        },
        {
          en: "The figure also shows why the phase of a single route has no meaning. The potential can be changed by a [[term:gauge-transformation|gauge transformation]] that leaves every field as it was. That moves phase from one route to the other as you please. The loop is immune, because whatever is added on the way out is taken off on the way back.",
          he: "האיור מראה גם למה למופע של דרך אחת אין משמעות. אפשר לשנות את הפוטנציאל ב[[term:gauge-transformation|טרנספורמציית כיול]] שמשאירה כל שדה כפי שהיה. כך אפשר להעביר מופע מדרך אחת לשנייה כרצוננו. הלולאה חסינה, כי מה שנוסף בדרך הלוך יורד בדרך חזור.",
        },
        {
          en: "The full derivation from the Schrödinger equation is on the [[/electromagnetism/aharonov-bohm-effect|topic page]].",
          he: "הפיתוח המלא ממשוואת שרדינגר נמצא ב[[/electromagnetism/aharonov-bohm-effect|עמוד הנושא]].",
        },
      ],
    },
    {
      title: { en: "h/e or h/2e?", he: "‏h/e או h/2e?" },
      blocks: [
        {
          en: "Both are called the flux quantum, and mixing them up gives answers wrong by a factor of two. The rule is to ask what carries the wave. A single electron has charge $e$ and repeats every $h/e$. In a superconductor the electrons move in pairs of charge $2e$, so everything repeats every $h/2e = 2.07\\times10^{-15}$ Wb. This is the value that tables of constants list as the magnetic flux quantum $\\Phi_0$.",
          he: "לשניהם קוראים קוונט השטף, ובלבול ביניהם נותן תשובה שגויה פי שניים. הכלל הוא לשאול מה נושא את הגל. לאלקטרון יחיד יש מטען $e$, והוא חוזר על עצמו בכל $h/e$. במוליך־על האלקטרונים נעים בזוגות שמטענם $2e$, ולכן הכול חוזר בכל $h/2e = 2.07\\times10^{-15}$ ובר. זה הערך שמופיע בטבלאות הקבועים בתור קוונט השטף המגנטי $\\Phi_0$.",
        },
        {
          en: "There is a second difference. An electron beam in empty space may pass any flux at all, and $h/e$ is only the period of the result. A closed superconducting ring is stricter. The wave of the pairs runs right round it and must join up with itself, so the phase round the ring has to be a whole number of turns. The flux in the ring is then really limited to multiples of $h/2e$.",
          he: "יש גם הבדל שני. אלומת אלקטרונים בריק יכולה לעבור ליד כל שטף שהוא, ו־$h/e$ הוא רק המחזור של התוצאה. טבעת סגורה של מוליך־על קפדנית יותר. הגל של הזוגות מקיף אותה עד הסוף וחייב להתחבר לעצמו, ולכן המופע סביב הטבעת חייב להיות מספר שלם של סיבובים. אז השטף בטבעת באמת מוגבל לכפולות של $h/2e$.",
        },
        {
          en: "Ordinary metal shows the first kind. In 1985 Richard Webb and colleagues at IBM measured gold rings less than a micrometre across. As the magnetic field grew, the resistance of the rings rose and fell with a period of $h/e$. A weaker $h/2e$ ripple came with it, although gold has no pairs: it belongs to waves that go all the way round in opposite directions, and so enclose the flux twice.",
          he: "מתכת רגילה מראה את הסוג הראשון. ב־1985 מדדו ריצ׳רד ווב ועמיתיו ב־IBM טבעות זהב שקוטרן קטן ממיקרומטר. כשהשדה המגנטי גדל, ההתנגדות של הטבעות עלתה וירדה במחזור של $h/e$. לצידה הופיעה אדווה חלשה יותר של $h/2e$, אף שבזהב אין זוגות: היא שייכת לגלים שמקיפים את כל הטבעת בכיוונים מנוגדים, וכך מקיפים את השטף פעמיים.",
        },
      ],
    },
    {
      title: { en: "How big is it?", he: "כמה הוא גדול?" },
      blocks: [
        {
          en: "One flux quantum is tiny, so the phase is easily huge. The magnetic field of the Earth, about 50 µT, sends one $h/e$ through a circle only 10 µm across. An iron needle 1 µm thick, magnetised to 2 T, holds about 380 of them, which is 380 full turns of phase.",
          he: "קוונט שטף אחד הוא זעיר, ולכן המופע נעשה עצום בקלות. השדה המגנטי של כדור הארץ, בערך ⁦50 µT⁩, מעביר ⁦h/e⁩ אחד דרך מעגל שקוטרו רק ⁦10 µm⁩. מחט ברזל בעובי ⁦1 µm⁩, ממוגנטת ל־⁦2 T⁩, מכילה בערך 380 כאלה, כלומר 380 סיבובי מופע שלמים.",
        },
        {
          en: "This is why the effect needs thin magnets, good shielding and small instruments. It is also why it is useful. A device that can follow a small part of one turn can measure extremely weak magnetic fields, which is what superconducting interference devices (SQUIDs) do with their $h/2e$ period.",
          he: "לכן האפקט דורש מגנטים דקים, מיגון טוב ומכשירים קטנים. מאותה סיבה הוא גם שימושי. מכשיר שמסוגל לעקוב אחרי חלק קטן מסיבוב אחד יכול למדוד שדות מגנטיים חלשים מאוד, וזה מה שעושים התקני התאבכות מוליכי־על (SQUID) עם המחזור $h/2e$ שלהם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta\\varphi = \\frac{q}{\\hbar}\\oint \\mathbf{A}\\cdot d\\boldsymbol{\\ell} = \\frac{q\\,\\Phi}{\\hbar}",
      text: {
        en: "The phase in radians. The integral runs once round the loop made by the two routes, and Φ is the flux through it. For an electron, 1 fWb (10⁻¹⁵ Wb) gives 1.52 rad, or 87°.",
        he: "המופע ברדיאנים. האינטגרל עובר פעם אחת סביב הלולאה ששתי הדרכים יוצרות, ו־Φ הוא השטף דרכה. לאלקטרון, ⁦1 fWb⁩ (⁦10⁻¹⁵ Wb⁩) נותן ⁦1.52 rad⁩, כלומר ⁦87°⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    },
    {
      tex: "\\Delta\\varphi = 2\\pi\\,\\frac{\\Phi}{\\Phi_q},\\qquad \\Phi_q = \\frac{h}{|q|}",
      text: {
        en: "The same formula in whole turns. Φ_q is 4.136 × 10⁻¹⁵ Wb for one electron and 2.068 × 10⁻¹⁵ Wb for a pair. For negative charge the phase has the opposite sign, and the fringes shift the other way.",
        he: "אותה נוסחה בסיבובים שלמים. ‏Φ_q הוא ⁦4.136 × 10⁻¹⁵ Wb⁩ לאלקטרון אחד ו־⁦2.068 × 10⁻¹⁵ Wb⁩ לזוג. למטען שלילי סימן המופע הפוך, והפסים זזים לכיוון ההפוך.",
      },
    },
    {
      tex: "\\frac{I}{I_{\\max}} = \\cos^2\\!\\left(\\frac{\\Delta\\varphi}{2}\\right)",
      text: {
        en: "The brightness in the middle of the screen when the two waves are equally strong. It is full at a phase of 0 and zero at π.",
        he: "הבהירות באמצע המסך כששני הגלים חזקים באותה מידה. היא מלאה במופע 0 ואפס במופע π.",
      },
    },
    {
      tex: "\\Delta B = \\frac{h}{e}\\,\\frac{1}{\\pi r^2}",
      text: {
        en: "The change of field that takes a ring of radius r through one full period, for single electrons. A ring 1 µm across needs 5.3 mT.",
        he: "השינוי בשדה שמעביר טבעת ברדיוס r מחזור שלם אחד, לאלקטרונים יחידים. טבעת שקוטרה ⁦1 µm⁩ צריכה ⁦5.3 mT⁩.",
      },
    },
  ],
  table: {
    title: { en: "The circle that holds one flux quantum", he: "המעגל שמכיל קוונט שטף אחד" },
    intro: {
      en: "The diameter of a circle, facing the field, through which exactly one quantum passes. A route round a larger circle collects more than one full turn of phase.",
      he: "הקוטר של מעגל, בניצב לשדה, שעובר דרכו בדיוק קוונט אחד. דרך סביב מעגל גדול יותר צוברת יותר מסיבוב מופע שלם.",
    },
    header: [
      { en: "Field", he: "שדה" },
      { en: "For h/e (one electron)", he: "ל־h/e (אלקטרון אחד)" },
      { en: "For h/2e (a pair)", he: "ל־h/2e (זוג)" },
    ],
    rows: [
      [{ en: "50 µT, roughly the Earth's field", he: "⁦50 µT⁩, בערך השדה של כדור הארץ" }, "10.3 µm", "7.3 µm"],
      ["1 mT", "2.3 µm", "1.6 µm"],
      ["10 mT", "726 nm", "513 nm"],
      ["100 mT", "229 nm", "162 nm"],
      ["1 T", "73 nm", "51 nm"],
      ["10 T", "23 nm", "16 nm"],
    ],
  },
  timeline: [
    {
      year: "1950",
      title: { en: "London's unit of flux", he: "יחידת השטף של לונדון" },
      text: {
        en: "Fritz London argues that the flux through a superconducting ring must come in steps, because the wave has to join up with itself. He uses the charge of one electron and gets h/e.",
        he: "פריץ לונדון טוען שהשטף דרך טבעת מוליכת־על חייב לבוא במדרגות, כי הגל צריך להתחבר לעצמו. הוא משתמש במטען של אלקטרון אחד ומקבל ⁦h/e⁩.",
      },
    },
    {
      year: "1959",
      title: { en: "The phase", he: "המופע" },
      text: {
        en: "[[person:yakir-aharonov|Aharonov]] and [[person:david-bohm|Bohm]] show that the enclosed flux sets the phase of an electron even when its routes are free of any field.",
        he: "[[person:yakir-aharonov|אהרונוב]] ו[[person:david-bohm|בוהם]] מראים שהשטף המוקף קובע את המופע של אלקטרון גם כשהדרכים שלו נקיות מכל שדה.",
      },
    },
    {
      year: "1961",
      title: { en: "Half of what London expected", he: "חצי ממה שלונדון ציפה" },
      text: {
        en: "Deaver and Fairbank at Stanford, and Doll and Näbauer in Germany, measure the steps in tiny superconducting cylinders. The step is h/2e. Byers and [[person:chen-ning-yang|Yang]], and Onsager, explain it: the current is carried by pairs.",
        he: "דיבר ופיירבנק בסטנפורד, ודול ונבאואר בגרמניה, מודדים את המדרגות בגלילים מוליכי־על זעירים. המדרגה היא ⁦h/2e⁩. ביירס ו[[person:chen-ning-yang|יאנג]], וגם אונסאגר, מסבירים: את הזרם נושאים זוגות.",
      },
    },
    {
      year: "1975",
      title: { en: "The phase takes centre stage", he: "המופע עובר למרכז הבמה" },
      text: {
        en: "Tai Tsun Wu and Yang take the Aharonov–Bohm experiment as their starting point and describe all of electromagnetism by such loop phases. They carry the idea over to other gauge theories.",
        he: "טאי טסון וו ויאנג יוצאים מניסוי אהרונוב–בוהם ומתארים את כל האלקטרומגנטיות בעזרת מופעים כאלה של לולאות. הם מרחיבים את הרעיון לתורות כיול אחרות.",
      },
    },
    {
      year: "1985",
      title: { en: "h/e in a piece of gold", he: "‏h/e בפיסת זהב" },
      text: {
        en: "Webb and colleagues at IBM see the resistance of gold rings oscillate with period h/e.",
        he: "ווב ועמיתיו ב־IBM רואים את ההתנגדות של טבעות זהב מתנודדת במחזור ⁦h/e⁩.",
      },
    },
    {
      year: "2019",
      title: { en: "Exact by definition", he: "מדויק לפי הגדרה" },
      text: {
        en: "From 20 May the units of measurement rest on fixed values of h and e. The flux quantum becomes an exact number too, with no uncertainty.",
        he: "החל מ־20 במאי יחידות המידה נשענות על ערכים קבועים של h ושל e. גם קוונט השטף נעשה מספר מדויק, בלי אי־ודאות.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the formula for the Aharonov-Bohm phase?",
        he: "מהי הנוסחה של מופע אהרונוב–בוהם?",
      },
      answer: {
        en: "$\\Delta\\varphi = q\\Phi/\\hbar$, where $q$ is the charge, $\\Phi$ the magnetic flux enclosed by the two routes and $\\hbar$ the reduced Planck constant. In terms of the flux quantum it is $2\\pi$ times the number of quanta $h/q$ enclosed. In older books with Gaussian units there is an extra $c$ below the line.",
        he: "$\\Delta\\varphi = q\\Phi/\\hbar$, כאשר $q$ הוא המטען, $\\Phi$ השטף המגנטי ששתי הדרכים מקיפות ו־$\\hbar$ קבוע פלאנק המצומצם. במונחי קוונט השטף זה $2\\pi$ כפול מספר הקוונטים $h/q$ המוקפים. בספרים ישנים שכתובים ביחידות גאוס יש גם $c$ במכנה.",
      },
    },
    {
      question: { en: "What is the magnetic flux quantum?", he: "מהו קוונט השטף המגנטי?" },
      answer: {
        en: "Usually $h/2e = 2.067833848\\times10^{-15}$ Wb, the smallest step of flux in a superconducting ring. For single electrons the step that brings interference back to the start is twice as large, $h/e$. Check which one a text means before using its numbers.",
        he: "בדרך כלל $h/2e = 2.067833848\\times10^{-15}$ ובר, המדרגה הקטנה ביותר של שטף בטבעת מוליכת־על. לאלקטרונים יחידים הצעד שמחזיר את ההתאבכות להתחלה גדול פי שניים, $h/e$. בדקו לאיזה מהם הטקסט מתכוון לפני שאתם משתמשים במספרים שלו.",
      },
    },
    {
      question: {
        en: "Does the phase depend on the speed of the electron?",
        he: "האם המופע תלוי במהירות האלקטרון?",
      },
      answer: {
        en: "No. A fast and a slow electron get the same phase, and so does any other particle with the same charge. Phases caused by forces usually do change with speed. The spacing of the fringes does depend on speed, through the wavelength, but the shift counted in fringes does not.",
        he: "לא. אלקטרון מהיר ואלקטרון איטי מקבלים אותו מופע, וכך גם כל חלקיק אחר עם אותו מטען. מופעים שנגרמים מכוחות בדרך כלל כן משתנים עם המהירות. המרווח בין הפסים תלוי במהירות, דרך אורך הגל, אבל התזוזה שנמדדת במספר פסים לא תלויה בה.",
      },
    },
    {
      question: {
        en: "Is the Aharonov-Bohm phase gauge invariant?",
        he: "האם מופע אהרונוב–בוהם אינווריאנטי לכיול?",
      },
      answer: {
        en: "Yes, for the closed loop. The phase along one open route changes with the choice of potential and cannot be measured. The difference between two routes with the same ends equals the enclosed flux in every choice. Mathematicians call such a loop quantity a [[term:holonomy|holonomy]].",
        he: "כן, עבור הלולאה הסגורה. המופע לאורך דרך פתוחה אחת משתנה עם בחירת הפוטנציאל, ואי אפשר למדוד אותו. ההפרש בין שתי דרכים עם אותן נקודות קצה שווה לשטף המוקף בכל בחירה. מתמטיקאים קוראים לגודל כזה של לולאה [[term:holonomy|הולונומיה]].",
      },
    },
  ],
  related: [
    "aharonov-bohm-effect",
    "flux",
    "vector-potential",
    "gauge-transformation",
    "holonomy",
    "curl",
    "planck-constant",
  ],
  links: [
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.115.485",
      label: {
        en: "Aharonov and Bohm, Significance of Electromagnetic Potentials in the Quantum Theory (1959)",
        he: "אהרונוב ובוהם, משמעות הפוטנציאלים האלקטרומגנטיים בתורת הקוונטים (1959)",
      },
      publisher: "Physical Review",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?flxquhs2e",
      label: { en: "Magnetic flux quantum, CODATA value", he: "קוונט השטף המגנטי, ערך CODATA" },
      publisher: "NIST",
    },
    {
      url: "https://physics.aps.org/articles/v8/102",
      label: {
        en: "Landmarks: Superconductor Quantizes Magnetic Field",
        he: "ציוני דרך: מוליך־על מקוונט שדה מגנטי",
      },
      publisher: "Physics Magazine, APS",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRevLett.54.2696",
      label: {
        en: "Webb and others, h/e oscillations in normal-metal rings (1985)",
        he: "ווב ואחרים, תנודות h/e בטבעות של מתכת רגילה (1985)",
      },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRevD.12.3845",
      label: {
        en: "Wu and Yang, Concept of nonintegrable phase factors (1975)",
        he: "וו ויאנג, המושג של גורמי מופע לא אינטגרביליים (1975)",
      },
      publisher: "Physical Review D",
    },
    {
      url: "https://www.nist.gov/si-redefinition",
      label: { en: "The redefinition of the SI in 2019", he: "ההגדרה מחדש של ה־SI ב־2019" },
      publisher: "NIST",
    },
  ],
};
