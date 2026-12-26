import type { TermArticle } from "./types";

export const nuclearAtom: TermArticle = {
  seo: {
    title: {
      en: "Nuclear Atom: Rutherford's Tiny, Heavy Nucleus",
      he: "האטום הגרעיני: הגרעין הזעיר והכבד של רתרפורד",
    },
    description: {
      en: "What the nuclear atom is, how alpha particles bouncing off gold foil revealed the nucleus, how small it is, and why it made the atom a puzzle.",
      he: "מהו האטום הגרעיני, איך חלקיקי אלפא שניתזו מרדיד זהב חשפו את הגרעין, כמה הוא קטן, ומדוע הוא הפך את האטום לחידה.",
    },
  },
  definition: [
    {
      en: "The nuclear atom is the picture of the atom as a tiny, dense, positively charged nucleus with light electrons around it. The nucleus holds all the positive charge and more than 99.9% of the mass, yet it is some ten thousand to a hundred thousand times smaller than the atom.",
      he: "האטום הגרעיני הוא התמונה של האטום כגרעין זעיר, צפוף וטעון חיובית עם אלקטרונים קלים סביבו. הגרעין מחזיק את כל המטען החיובי ויותר מ־99.9% מהמסה, ובכל זאת הוא קטן מהאטום פי עשרת אלפים עד מאה אלף.",
    },
    {
      en: "The nucleus of hydrogen, a single proton, is about 1.7 fm across, or 1.7 × 10⁻¹⁵ m. The hydrogen atom is about 0.1 nm across, sixty thousand times larger. Blow the atom up to the size of a football stadium and the nucleus is a peppercorn on the centre spot. The size of an atom, how it bonds and nearly all of its chemistry are set by the electrons; its mass and its identity as an element are set by the nucleus, through its charge $+Ze$.",
      he: "הגרעין של המימן, פרוטון יחיד, הוא ברוחב של כ־⁦1.7 fm⁩, או ⁦1.7 × 10⁻¹⁵ m⁩. אטום המימן הוא ברוחב של כ־⁦0.1 nm⁩, גדול פי שישים אלף. נפחו את האטום לגודל של אצטדיון כדורגל והגרעין הוא גרגר פלפל בנקודת האמצע. הגודל של אטום, איך הוא נקשר וכמעט כל הכימיה שלו נקבעים על ידי האלקטרונים; המסה שלו והזהות שלו כיסוד נקבעות על ידי הגרעין, דרך המטען שלו $+Ze$.",
    },
    {
      scene: "RutherfordScatteringScene",
      caption: {
        en: "Alpha particles on Coulomb hyperbolas around a gold nucleus. The closer the aim, the sharper the turn; only alphas aimed within d/2 of the centre come back. Switch to the beam to see how few that is, even in this narrow window.",
        he: "חלקיקי אלפא על היפרבולות קולון סביב גרעין זהב. ככל שהכיוון קרוב יותר, הפנייה חדה יותר; רק חלקיקי אלפא שמכוונים בטווח ⁦d/2⁩ מהמרכז חוזרים. עברו לאלומה כדי לראות כמה מעטים הם, אפילו בחלון הצר הזה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How alpha particles found it", he: "איך חלקיקי אלפא מצאו אותו" },
      blocks: [
        {
          en: "In 1904 J. J. Thomson pictured the atom as a ball of evenly spread positive charge with electrons sitting in it. In such an atom no strong electric field exists anywhere, so a fast, heavy, doubly charged alpha particle should pass through a thin metal foil turned by a degree or so.",
          he: "ב־1904 תיאר ג׳ ג׳ תומסון את האטום ככדור של מטען חיובי פרוש באופן שווה עם אלקטרונים שיושבים בו. באטום כזה אין שום שדה חשמלי חזק בשום מקום, ולכן חלקיק אלפא מהיר, כבד ובעל מטען כפול אמור לעבור דרך רדיד מתכת דק ולהסתובב במעלה בערך.",
        },
        {
          en: "At Manchester, [[person:ernest-rutherford|Ernest Rutherford]]'s assistant Hans Geiger and the student Ernest Marsden counted the flashes alpha particles made on a zinc sulphide screen. In 1909 they reported that about one alpha in 8000 bounced back from a platinum foil, turned through more than 90°. Spread-out charge cannot do that, even with many small kicks added up.",
          he: "במנצ׳סטר, העוזר של [[person:ernest-rutherford|ארנסט רתרפורד]] הנס גייגר והסטודנט ארנסט מרסדן ספרו את ההבזקים שחלקיקי אלפא יצרו על מסך אבץ גופרי. ב־1909 דיווחו שבערך חלקיק אלפא אחד מתוך 8000 ניתז חזרה מרדיד פלטינה, מסובב ביותר מ־⁦90°⁩. מטען פרוש אינו יכול לעשות זאת, אפילו עם הרבה בעיטות קטנות שמצטברות.",
        },
        {
          en: "Rutherford's answer, published in May 1911, put the positive charge and nearly all the mass in one small centre. An alpha passing close to it feels the full Coulomb repulsion of the nucleus and swings round on a hyperbola. The angle it is turned through depends on how far its line of flight misses the centre, the [[term:impact-parameter|impact parameter]]. Only alphas aimed almost straight at a nucleus are turned back, and the rarity of those bounces measures how small the target is.",
          he: "התשובה של רתרפורד, שפורסמה במאי 1911, שמה את המטען החיובי וכמעט את כל המסה במרכז קטן אחד. חלקיק אלפא שעובר קרוב אליו מרגיש את הדחייה המלאה של קולון מהגרעין ומסתובב על היפרבולה. הזווית שבה הוא מסובב תלויה במרחק שבו קו המעוף שלו מחטיא את המרכז, [[term:impact-parameter|פרמטר הפגיעה]]. רק חלקיקי אלפא שמכוונים כמעט ישר לגרעין מוחזרים, והנדירות של ההחזרות האלה מודדת כמה קטנה המטרה.",
        },
        {
          en: "The theory made firm predictions: the number of alphas scattered through an angle θ should fall as $1/\\sin^4(\\theta/2)$, grow with the square of the nuclear charge and with the foil thickness, and fall with the square of the alpha's energy. Geiger and Marsden spent two years testing each of these and confirmed them in 1913. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] follows the experiment in detail.",
          he: "התאוריה נתנה תחזיות מוצקות: מספר חלקיקי האלפא שמתפזרים בזווית θ אמור לרדת כמו $1/\\sin^4(\\theta/2)$, לגדול עם ריבוע המטען הגרעיני ועם עובי הרדיד, ולרדת עם ריבוע האנרגיה של חלקיק האלפא. גייגר ומרסדן בילו שנתיים בבדיקת כל אחת מאלה ואישרו אותן ב־1913. [[/quantum/the-bohr-atom|הפרק על אטום בור]] עוקב אחרי הניסוי בפירוט.",
        },
        {
          en: "Rutherford later called the first bounces “almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you”. He said it in a lecture of 1936, a quarter of a century on: it is a memory of the surprise, not a note made at the time.",
          he: "מאוחר יותר אמר רתרפורד על ההחזרות הראשונות שהן היו ״כמעט בלתי ייאמנות כאילו ירית פגז של 15 אינץ׳ על פיסת נייר טישו והוא חזר ופגע בך״. הוא אמר זאת בהרצאה ב־1936, רבע מאה אחר כך: זה זיכרון של ההפתעה, לא רשימה שנכתבה באותו זמן.",
        },
      ],
    },
    {
      title: { en: "How small, and how heavy", he: "כמה קטן, וכמה כבד" },
      blocks: [
        {
          en: "Alpha scattering gives an upper limit on the size of the nucleus: as long as the scattering follows Rutherford's law, the alpha never touches it. A 7.7 MeV alpha aimed head-on at gold stops about 30 fm from the centre, so the gold nucleus must be smaller than that. Today's electron-scattering measurements give it a charge radius of 5.4 fm. For light nuclei the alpha does reach the nucleus, and the law breaks down; that is how nuclear forces were first noticed, around 1919.",
          he: "פיזור אלפא נותן גבול עליון לגודל הגרעין: כל עוד הפיזור עוקב אחרי החוק של רתרפורד, חלקיק האלפא לעולם אינו נוגע בו. חלקיק אלפא של ⁦7.7 MeV⁩ שמכוון חזיתית לזהב נעצר כ־⁦30 fm⁩ מהמרכז, ולכן גרעין הזהב חייב להיות קטן מזה. מדידות פיזור אלקטרונים של היום נותנות לו רדיוס מטען של ⁦5.4 fm⁩. בגרעינים קלים חלקיק האלפא כן מגיע לגרעין, והחוק מתפרק; כך הבחינו לראשונה בכוחות גרעיניים, בסביבות 1919.",
        },
        {
          en: "The electrons carry almost none of the mass. An electron is 1836 times lighter than a proton, so even in hydrogen the electron is only 0.054% of the atom's mass, and in heavy atoms about 0.02%. Matter is mostly empty of mass, though not empty of anything: the electrons' wave fills the atom, and it is their repulsion and the exclusion principle that keep a hand from passing through a table.",
          he: "האלקטרונים נושאים כמעט אפס מהמסה. אלקטרון קל פי 1836 מפרוטון, ולכן אפילו במימן האלקטרון הוא רק 0.054% ממסת האטום, ובאטומים כבדים כ־0.02%. החומר ריק ברובו ממסה, אבל לא ריק מכל דבר: הגל של האלקטרונים ממלא את האטום, והדחייה שלהם ועקרון האיסור הם שמונעים מיד לעבור דרך שולחן.",
        },
        {
          en: "The charge of the nucleus turned out to be the key to the periodic table. Antonius van den Broek suggested in 1913 that it equals an element's place in the table, and Henry Moseley's X-ray spectra proved it in 1913 and 1914: the number $Z$, the atomic number, counts the protons. The nucleus itself was later found to be made of protons and neutrons, the neutron discovered by James Chadwick in 1932.",
          he: "המטען של הגרעין התברר כמפתח לטבלה המחזורית. אנטוניוס ואן דן ברוק הציע ב־1913 שהוא שווה למקום של היסוד בטבלה, והספקטרומים של קרני הרנטגן של הנרי מוזלי הוכיחו זאת ב־1913 וב־1914: המספר $Z$, המספר האטומי, סופר את הפרוטונים. מאוחר יותר נמצא שהגרעין עצמו עשוי מפרוטונים ונייטרונים, והנייטרון התגלה על ידי ג׳יימס צ׳דוויק ב־1932.",
        },
      ],
    },
    {
      title: { en: "An atom that should not last", he: "אטום שאינו אמור להחזיק מעמד" },
      blocks: [
        {
          en: "Rutherford's atom solved the scattering and created a worse problem. The electrons cannot sit still around a nucleus, or they would fall in. If they orbit, they accelerate, and an accelerating charge radiates, at the rate given by the [[term:larmor-formula|Larmor formula]]. A classical electron in hydrogen would spiral into the nucleus in about $1.6 \\times 10^{-11}$ s, giving out a smear of every frequency on the way.",
          he: "האטום של רתרפורד פתר את הפיזור ויצר בעיה גרועה יותר. האלקטרונים אינם יכולים לשבת דוממים סביב גרעין, אחרת היו נופלים פנימה. אם הם מקיפים, הם מאיצים, ומטען מאיץ קורן, בקצב שנותנת [[term:larmor-formula|נוסחת לרמור]]. אלקטרון קלאסי במימן היה מסתחרר לתוך הגרעין בתוך כ־$1.6 \\times 10^{-11}$ s, ופולט בדרך מריחה של כל התדירויות.",
        },
        {
          en: "Real atoms last for ever and give out sharp [[term:spectral-line|spectral lines]]. In 1913 [[person:niels-bohr|Niels Bohr]] kept the nucleus and changed the rules for the electrons: in certain [[term:stationary-state|stationary states]] they do not radiate, and light comes out only when they jump between two of them. His [[term:bohr-model|model]] reproduced hydrogen's spectrum from the electron's charge and mass and Planck's constant.",
          he: "אטומים אמיתיים מחזיקים לנצח ופולטים [[term:spectral-line|קווים ספקטרליים]] חדים. ב־1913 [[person:niels-bohr|נילס בור]] שמר על הגרעין ושינה את הכללים לאלקטרונים: ב[[term:stationary-state|מצבים עומדים]] מסוימים הם אינם קורנים, ואור יוצא רק כשהם קופצים בין שניים מהם. ה[[term:bohr-model|מודל]] שלו שחזר את הספקטרום של המימן מהמטען ומהמסה של האלקטרון ומקבוע פלאנק.",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "Bohr's answer: the electron sits on fixed levels and jumps between them. Each jump sends out one photon carrying the energy difference. Pick the levels and read the photon's energy, wavelength and series.",
            he: "התשובה של בור: האלקטרון יושב על רמות קבועות וקופץ ביניהן. כל קפיצה שולחת פוטון אחד הנושא את הפרש האנרגיה. בחרו את הרמות וקראו את האנרגיה, אורך הגל והסדרה של הפוטון.",
          },
        },
        {
          en: "Bohr's orbits were later dropped, but the nuclear atom was not. In quantum mechanics the electron of hydrogen is a standing wave around the nucleus, about $a_0 = 0.0529$ nm in size, and the lowest of its [[term:energy-level|energy levels]] cannot radiate because there is nothing lower to fall to.",
          he: "המסלולים של בור נזנחו מאוחר יותר, אבל האטום הגרעיני לא. במכניקת הקוונטים האלקטרון של המימן הוא גל עומד סביב הגרעין, בגודל של כ־⁦a₀ = 0.0529 nm⁩, והנמוכה מבין [[term:energy-level|רמות האנרגיה]] שלו אינה יכולה לקרון כי אין שום דבר נמוך יותר ליפול אליו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "b = \\frac{d}{2}\\cot\\frac{\\theta}{2}, \\qquad d = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{(2e)(Ze)}{K}",
      text: {
        en: "Deflection θ of an alpha particle with impact parameter b. d is the head-on distance of closest approach, where all of the alpha's kinetic energy K has become Coulomb potential energy.",
        he: "הסטייה ⁦θ⁩ של חלקיק אלפא עם פרמטר פגיעה ⁦b⁩. ⁦d⁩ הוא מרחק הגישה הקרוב ביותר בפגיעה חזיתית, שבו כל האנרגיה הקינטית ⁦K⁩ של חלקיק האלפא הפכה לאנרגיה פוטנציאלית של קולון.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{dN}{d\\Omega} \\propto \\frac{Z^2}{K^2}\\,\\frac{1}{\\sin^4(\\theta/2)}",
      text: {
        en: "Rutherford's scattering law: how the number of alphas per unit solid angle depends on the angle, the nuclear charge and the alpha's energy. Geiger and Marsden confirmed each factor in 1913.",
        he: "חוק הפיזור של רתרפורד: איך מספר חלקיקי האלפא ליחידת זווית מרחבית תלוי בזווית, במטען הגרעיני ובאנרגיה של חלקיק האלפא. גייגר ומרסדן אישרו כל גורם ב־1913.",
      },
    },
    {
      tex: "t = \\frac{a_0^3}{4\\,r_e^2\\,c} \\approx 1.6\\times10^{-11}\\ \\mathrm{s}",
      text: {
        en: "How long a classical electron would take to spiral from the size of a hydrogen atom into the nucleus, radiating by the Larmor formula. r_e = 2.82 fm is the classical electron radius.",
        he: "כמה זמן היה לוקח לאלקטרון קלאסי להסתחרר מגודל של אטום מימן לתוך הגרעין, כשהוא קורן לפי נוסחת לרמור. ⁦r_e = 2.82 fm⁩ הוא רדיוס האלקטרון הקלאסי.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "Four nuclei and an alpha particle", he: "ארבעה גרעינים וחלקיק אלפא" },
    intro: {
      en: "Charge radii are root-mean-square values from electron scattering and atomic spectroscopy (CODATA 2022 for the proton, Angeli and Marinova 2013 for the rest). The head-on distance is for a 7.7 MeV alpha, the fastest of Geiger and Marsden's sources. Where it is close to the nuclear radius, the alpha feels nuclear forces and Rutherford's law fails. The last column is the electrons' share of the atom's mass.",
      he: "רדיוסי המטען הם ערכי שורש ממוצע הריבועים מפיזור אלקטרונים ומספקטרוסקופיה אטומית (CODATA 2022 לפרוטון, אנג׳לי ומרינובה 2013 לשאר). המרחק החזיתי הוא לחלקיק אלפא של ⁦7.7 MeV⁩, המהיר ביותר במקורות של גייגר ומרסדן. היכן שהוא קרוב לרדיוס הגרעין, חלקיק האלפא מרגיש כוחות גרעיניים והחוק של רתרפורד נכשל. העמודה האחרונה היא החלק של האלקטרונים במסת האטום.",
    },
    header: [
      { en: "Nucleus", he: "גרעין" },
      { en: "Charge Z", he: "מטען ⁦Z⁩" },
      { en: "Charge radius (fm)", he: "רדיוס מטען ⁦(fm)⁩" },
      { en: "Head-on distance d (fm)", he: "מרחק חזיתי ⁦d (fm)⁩" },
      { en: "Electrons' share of the mass", he: "חלק האלקטרונים במסה" },
    ],
    rows: [
      [{ en: "Hydrogen-1 (proton)", he: "מימן־1 (פרוטון)" }, "1", "0.841", "0.37", "0.054%"],
      [{ en: "Carbon-12", he: "פחמן־12" }, "6", "2.47", "2.2", "0.027%"],
      [{ en: "Aluminium-27", he: "אלומיניום־27" }, "13", "3.06", "4.9", "0.026%"],
      [{ en: "Gold-197", he: "זהב־197" }, "79", "5.44", "29.5", "0.022%"],
      [{ en: "Uranium-238", he: "אורניום־238" }, "92", "5.86", "34.4", "0.021%"],
    ],
  },
  timeline: [
    {
      year: "1897",
      title: { en: "The electron", he: "האלקטרון" },
      text: {
        en: "J. J. Thomson shows that cathode rays are particles far lighter than any atom. Atoms have parts.",
        he: "ג׳ ג׳ תומסון מראה שקרני קתודה הן חלקיקים קלים בהרבה מכל אטום. לאטומים יש חלקים.",
      },
    },
    {
      year: "1904",
      title: { en: "Charge spread through the atom", he: "מטען פרוש בכל האטום" },
      text: {
        en: "Thomson's model puts the electrons in rings inside a uniform ball of positive charge. The name *plum pudding* came later and was not his.",
        he: "המודל של תומסון שם את האלקטרונים בטבעות בתוך כדור אחיד של מטען חיובי. השם *עוגת צימוקים* בא מאוחר יותר ואינו שלו.",
      },
    },
    {
      year: "1909",
      title: { en: "Alphas bounce back", he: "חלקיקי אלפא ניתזים חזרה" },
      text: {
        en: "Geiger and Marsden report that about one alpha particle in 8000 is turned back by more than 90° from a platinum foil.",
        he: "גייגר ומרסדן מדווחים שבערך חלקיק אלפא אחד מתוך 8000 מוחזר ביותר מ־⁦90°⁩ מרדיד פלטינה.",
      },
    },
    {
      year: "1911",
      title: { en: "Rutherford's nucleus", he: "הגרעין של רתרפורד" },
      text: {
        en: "[[person:ernest-rutherford|Rutherford]] explains the bounces with a tiny, massive, charged centre and derives the angular law of scattering.",
        he: "[[person:ernest-rutherford|רתרפורד]] מסביר את ההחזרות במרכז זעיר, כבד וטעון וגוזר את החוק הזוויתי של הפיזור.",
      },
    },
    {
      year: "1913",
      title: { en: "Confirmed, and given a charge", he: "מאושר, ומקבל מטען" },
      text: {
        en: "Geiger and Marsden confirm every prediction of the scattering law. Van den Broek proposes that the nuclear charge is the element's place in the periodic table, and [[person:niels-bohr|Bohr]] builds his model of hydrogen on the nucleus.",
        he: "גייגר ומרסדן מאשרים כל תחזית של חוק הפיזור. ואן דן ברוק מציע שהמטען הגרעיני הוא מקום היסוד בטבלה המחזורית, ו[[person:niels-bohr|בור]] בונה את מודל המימן שלו על הגרעין.",
      },
    },
    {
      year: "1913–1914",
      title: { en: "Moseley counts the charge", he: "מוזלי סופר את המטען" },
      text: {
        en: "Henry Moseley's X-ray spectra show that the charge number Z rises by one from each element to the next.",
        he: "הספקטרומים של קרני הרנטגן של הנרי מוזלי מראים שמספר המטען ⁦Z⁩ עולה באחד מכל יסוד לבא אחריו.",
      },
    },
    {
      year: "1932",
      title: { en: "The neutron", he: "הנייטרון" },
      text: {
        en: "James Chadwick discovers the neutron, the uncharged partner of the proton inside the nucleus.",
        he: "ג׳יימס צ׳דוויק מגלה את הנייטרון, השותף חסר המטען של הפרוטון בתוך הגרעין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Who discovered the atomic nucleus?", he: "מי גילה את גרעין האטום?" },
      answer: {
        en: "Ernest Rutherford, in 1911, from experiments done in his Manchester laboratory by Hans Geiger and Ernest Marsden. They fired alpha particles at thin metal foils and found that a few bounced back, which only a small, concentrated charge could do.",
        he: "ארנסט רתרפורד, ב־1911, מניסויים שנעשו במעבדה שלו במנצ׳סטר על ידי הנס גייגר וארנסט מרסדן. הם ירו חלקיקי אלפא על רדידי מתכת דקים ומצאו שמעטים ניתזו חזרה, מה שרק מטען קטן ומרוכז יכול לעשות.",
      },
    },
    {
      question: { en: "Is an atom really mostly empty space?", he: "האם אטום באמת ריק ברובו?" },
      answer: {
        en: "Its mass is almost all in the nucleus, which takes up between a trillionth and a million-billionth of the atom's volume. But the space is not empty: the electrons' wave fills it, and their charge and the exclusion principle make atoms hard to push into one another.",
        he: "המסה שלו כמעט כולה בגרעין, שתופס בין טריליונית לאלפית טריליונית מנפח האטום. אבל המרחב אינו ריק: הגל של האלקטרונים ממלא אותו, והמטען שלהם ועקרון האיסור מקשים לדחוף אטומים זה לתוך זה.",
      },
    },
    {
      question: { en: "Why don't electrons fall into the nucleus?", he: "מדוע אלקטרונים אינם נופלים לתוך הגרעין?" },
      answer: {
        en: "Classical physics says they should, in about a hundred-billionth of a second. Quantum mechanics gives the electron a lowest energy level, the [[term:ground-state|ground state]], with nothing below it to fall to; squeezing the electron closer would raise its energy, because a smaller wave has more momentum.",
        he: "הפיזיקה הקלאסית אומרת שהם אמורים, בתוך כמאה־מיליארדית שנייה. מכניקת הקוונטים נותנת לאלקטרון רמת אנרגיה נמוכה ביותר, [[term:ground-state|מצב היסוד]], בלי שום דבר מתחתיה ליפול אליו; דחיסת האלקטרון קרוב יותר הייתה מעלה את האנרגיה שלו, כי לגל קטן יותר יש יותר תנע.",
      },
    },
    {
      question: { en: "What is the difference between the plum pudding and the nuclear model?", he: "מה ההבדל בין מודל עוגת הצימוקים למודל הגרעיני?" },
      answer: {
        en: "In Thomson's model the positive charge fills the whole atom, so nothing inside it can deflect an alpha strongly. In Rutherford's model the positive charge sits in a nucleus about 10⁻¹⁴ m across or smaller, and alphas that come close are turned through large angles.",
        he: "במודל של תומסון המטען החיובי ממלא את האטום כולו, ולכן שום דבר בתוכו אינו יכול להסיט חלקיק אלפא בחוזקה. במודל של רתרפורד המטען החיובי יושב בגרעין ברוחב של כ־⁦10⁻¹⁴ m⁩ או פחות, וחלקיקי אלפא שמתקרבים אליו מסובבים בזוויות גדולות.",
      },
    },
  ],
  related: [
    "bohr-model",
    "impact-parameter",
    "stationary-state",
    "larmor-formula",
    "energy-level",
    "ground-state",
    "spectral-line",
  ],
  links: [
    {
      url: "https://doi.org/10.1098/rspa.1909.0054",
      label: { en: "H. Geiger and E. Marsden, On a diffuse reflection of the α-particles (1909)", he: "ה׳ גייגר וא׳ מרסדן, על החזרה מפוזרת של חלקיקי α (1909)" },
      publisher: "Proceedings of the Royal Society A",
    },
    {
      url: "https://doi.org/10.1080/14786440508637080",
      label: { en: "E. Rutherford, The scattering of α and β particles by matter and the structure of the atom (1911)", he: "א׳ רתרפורד, פיזור חלקיקי α ו־β בחומר ומבנה האטום (1911)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786440408634197",
      label: { en: "H. Geiger and E. Marsden, The laws of deflexion of α particles through large angles (1913)", he: "ה׳ גייגר וא׳ מרסדן, חוקי ההסטה של חלקיקי α בזוויות גדולות (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786441308635052",
      label: { en: "H. G. J. Moseley, The high-frequency spectra of the elements (1913)", he: "ה׳ ג׳ ג׳ מוזלי, הספקטרומים בתדירות גבוהה של היסודות (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1016/j.adt.2011.12.006",
      label: { en: "I. Angeli and K. P. Marinova, Table of experimental nuclear ground state charge radii (2013)", he: "א׳ אנג׳לי וק׳ פ׳ מרינובה, טבלה של רדיוסי מטען ניסיוניים של מצבי יסוד גרעיניים (2013)" },
      publisher: "Atomic Data and Nuclear Data Tables",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?rp",
      label: { en: "Proton rms charge radius, CODATA 2022", he: "רדיוס המטען של הפרוטון, CODATA 2022" },
      publisher: "NIST",
    },
  ],
};
