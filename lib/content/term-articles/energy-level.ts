import type { TermArticle } from "./types";

const BOHR = { branchSlug: "quantum", topicSlug: "the-bohr-atom" } as const;
const FRANCK_HERTZ = { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" } as const;

export const energyLevel: TermArticle = {
  seo: {
    title: {
      en: "Energy Level: The Allowed Energies of an Atom",
      he: "רמת אנרגיה: האנרגיות המותרות של אטום",
    },
    description: {
      en: "An energy level is one of the discrete energies a bound quantum system can have. Why atoms have them, how they are measured, and hydrogen's values.",
      he: "רמת אנרגיה היא אחת האנרגיות הבדידות שמערכת קוונטית קשורה יכולה להחזיק. מדוע יש לאטומים רמות, איך מודדים אותן, והערכים של המימן.",
    },
  },
  definition: [
    {
      en: "An energy level is one of the definite energies that a bound quantum system, such as an atom, a molecule or a nucleus, is allowed to have. A planet can circle the Sun with any energy at all; an electron held in an atom can only have certain values, with gaps between them where no state exists.",
      he: "רמת אנרגיה היא אחת האנרגיות המוגדרות שמערכת קוונטית קשורה, כמו אטום, מולקולה או גרעין, רשאית להחזיק. כוכב לכת יכול להקיף את השמש בכל אנרגיה שהיא; אלקטרון הכלוא באטום יכול להחזיק רק ערכים מסוימים, עם פערים ביניהם שבהם אין שום מצב.",
    },
    {
      en: "Each level belongs to one or more [[term:stationary-state|stationary states]], states in which the atom stays without radiating. For an atom the zero of energy is usually set at an electron at rest far from the ion, so bound levels are negative. Hydrogen's lie at −13.6 eV, −3.40 eV, −1.51 eV and so on, crowding towards zero. They are drawn as horizontal lines on an energy-level diagram, and the vertical distance between two lines is what a jump between them costs or releases.",
      he: "כל רמה שייכת ל[[term:stationary-state|מצב עומד]] אחד או יותר, מצבים שבהם האטום נשאר בלי לקרון. באטום מקובל לקבוע את אפס האנרגיה באלקטרון במנוחה הרחק מהיון, ולכן רמות קשורות הן שליליות. של המימן נמצאות ב־⁦−13.6 eV⁩, ⁦−3.40 eV⁩, ⁦−1.51 eV⁩ וכן הלאה, ומצטופפות לעבר האפס. מציירים אותן כקווים אופקיים בדיאגרמת רמות אנרגיה, והמרחק האנכי בין שני קווים הוא מה שקפיצה ביניהם עולה או משחררת.",
    },
    {
      scene: "MercuryLevelsScene",
      caption: {
        en: "The lowest energy levels of mercury, drawn to scale. Raise the energy of an incoming electron and watch which levels come within its reach: none below 4.67 eV, then three close together between 4.67 and 5.46 eV, then 6.70 eV, and the ionisation limit at 10.44 eV. Switch on hydrogen to compare an atom whose first level above the ground lies more than twice as high.",
        he: "רמות האנרגיה הנמוכות ביותר של כספית, מצוירות בקנה מידה. העלו את האנרגיה של אלקטרון נכנס וצפו אילו רמות נכנסות לטווח שלו: אף אחת מתחת ל־⁦4.67 eV⁩, אחר כך שלוש קרובות זו לזו בין ⁦4.67⁩ ל־⁦5.46 eV⁩, אחר כך ⁦6.70 eV⁩, וגבול היינון ב־⁦10.44 eV⁩. הפעילו את המימן כדי להשוות לאטום שהרמה הראשונה שלו מעל היסוד גבוהה פי יותר משניים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Levels and light", he: "רמות ואור" },
      blocks: [
        {
          en: "An atom changes level by taking in or giving out exactly the energy difference. If it does so with light, the energy goes into a single [[term:photon|photon]], and [[person:niels-bohr|Bohr]]'s frequency condition of 1913 fixes its frequency: $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$. Every [[term:spectral-line|spectral line]] is one such pair of levels, which is why the lines of an element are a fingerprint of its level structure.",
          he: "אטום מחליף רמה כשהוא קולט או מוסר בדיוק את הפרש האנרגיה. אם הוא עושה זאת באור, האנרגיה הולכת ל[[term:photon|פוטון]] יחיד, ותנאי התדירות של [[person:niels-bohr|בור]] מ־1913 קובע את התדירות שלו: $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$. כל [[term:spectral-line|קו ספקטרלי]] הוא זוג אחד כזה של רמות, ולכן הקווים של יסוד הם טביעת אצבע של מבנה הרמות שלו.",
        },
        {
          en: "This explains a rule spectroscopists had found without understanding it. In 1908 Walther Ritz noticed that the wavenumbers of an element's lines are differences of a smaller set of *terms*, and that new lines appear at sums and differences of old ones. Read each term as a level energy divided by $hc$ and the rule is obvious: a jump from level 3 to level 1 releases the same energy as a jump from 3 to 2 followed by one from 2 to 1. For hydrogen the terms are $R/n^2$, and the [[term:rydberg-formula|Rydberg formula]] is the difference of two of them.",
          he: "זה מסביר כלל שספקטרוסקופאים מצאו בלי להבין אותו. ב־1908 הבחין ולטר ריץ שמספרי הגל של הקווים של יסוד הם הפרשים של קבוצה קטנה יותר של *איברים*, ושקווים חדשים מופיעים בסכומים ובהפרשים של ישנים. קראו כל איבר כאנרגיית רמה חלקי $hc$ והכלל מובן מאליו: קפיצה מרמה 3 לרמה 1 משחררת אותה אנרגיה כמו קפיצה מ־3 ל־2 ואחריה אחת מ־2 ל־1. במימן האיברים הם $R/n^2$, ו[[term:rydberg-formula|נוסחת רידברג]] היא ההפרש בין שניים מהם.",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "Hydrogen's levels and the lines its electron emits between them. Each arrow joins two levels; its length on the energy axis is the photon's energy, and the strip below places the same line by wavelength. Lines ending on the same lower level form one series: Lyman in the ultraviolet, Balmer in the visible, Paschen in the infrared.",
            he: "רמות המימן והקווים שהאלקטרון שלו פולט ביניהן. כל חץ מחבר שתי רמות; האורך שלו בציר האנרגיה הוא אנרגיית הפוטון, והרצועה מתחת ממקמת את אותו קו לפי אורך גל. קווים שמסתיימים באותה רמה תחתונה יוצרים סדרה אחת: ליימן בעל־סגול, באלמר בנראה, פאשן בתת־אדום.",
          },
        },
        {
          en: "A level diagram is more economical than a list of lines. Hydrogen's six lowest levels give fifteen downward jumps, and the visible [[term:balmer-series|Balmer series]] is only the four of them that end on $n = 2$ and start from $n = 3$ to 6. Absorption uses the same ladder in the other direction: cool hydrogen in front of a hot star takes out exactly the wavelengths it would emit if heated, the dark lines [[person:joseph-fraunhofer|Fraunhofer]] mapped in the Sun's spectrum.",
          he: "דיאגרמת רמות חסכונית יותר מרשימת קווים. שש הרמות הנמוכות של המימן נותנות חמש־עשרה קפיצות כלפי מטה, ו[[term:balmer-series|סדרת באלמר]] הנראית היא רק הארבע מהן שמסתיימות ב־$n = 2$ ומתחילות מ־$n = 3$ עד 6. בליעה משתמשת באותו סולם בכיוון ההפוך: מימן קר מול כוכב חם מוציא בדיוק את אורכי הגל שהיה פולט אילו חומם, הקווים הכהים ש[[person:joseph-fraunhofer|פראונהופר]] מיפה בספקטרום של השמש.",
        },
      ],
    },
    {
      title: { en: "Levels measured with electrons", he: "רמות שנמדדות באלקטרונים" },
      blocks: [
        {
          en: "Light is not the only way in. In 1914 [[person:james-franck|James Franck]] and [[person:gustav-hertz|Gustav Hertz]] fired electrons through mercury vapour and found that the electrons bounced off the atoms without losing energy until they had about 4.9 eV, and then lost almost exactly that amount in one collision. A mercury atom can take energy from a passing electron only in amounts that lift it to one of its levels; any other amount it cannot accept, and the collision stays elastic.",
          he: "אור אינו הדרך היחידה פנימה. ב־1914 ירו [[person:james-franck|ג׳יימס פרנק]] ו[[person:gustav-hertz|גוסטב הרץ]] אלקטרונים דרך אדי כספית ומצאו שהאלקטרונים ניתזו מהאטומים בלי לאבד אנרגיה עד שהיו להם כ־⁦4.9 eV⁩, ואז איבדו כמעט בדיוק את הכמות הזאת בהתנגשות אחת. אטום כספית יכול לקחת אנרגיה מאלקטרון חולף רק בכמויות שמרימות אותו לאחת מהרמות שלו; כל כמות אחרת אינו יכול לקבל, וההתנגשות נשארת אלסטית.",
        },
        {
          scene: "FranckHertzCurveScene",
          caption: {
            en: "Current through a mercury tube against the accelerating voltage. Every time the voltage grows by one level's worth, about 4.9 V, the electrons can pay for one more collision and the current drops. Switch between the 6³P₁ and 6³P₀ levels and change the mean free path to see how the spacing of the dips follows the level energy.",
            he: "הזרם דרך שפופרת כספית כפונקציה של מתח ההאצה. בכל פעם שהמתח גדל בשווי של רמה אחת, כ־⁦4.9 V⁩, האלקטרונים יכולים לשלם על התנגשות נוספת והזרם צונח. עברו בין הרמות ⁦6³P₁⁩ ו־⁦6³P₀⁩ ושנו את הדרך החופשית הממוצעת כדי לראות איך המרווח בין הצניחות עוקב אחרי אנרגיית הרמה.",
          },
        },
        {
          en: "That gave a second, independent measurement of the same level. The tube read 4.9 eV off a voltmeter; the ultraviolet line it emitted, at 253.73 nm in vacuum (253.65 nm in air), gives $hc/\\lambda = 4.887$ eV. The agreement showed that levels belong to the atom itself, whatever is used to probe them. The full story, including which of mercury's three nearby levels sets the spacing, is on the [[/quantum/the-franck-hertz-experiment|Franck–Hertz experiment]] page.",
          he: "זה נתן מדידה שנייה ובלתי תלויה של אותה רמה. השפופרת קראה ⁦4.9 eV⁩ ממד מתח; הקו העל־סגול שהיא פלטה, ב־⁦253.73 nm⁩ בריק (⁦253.65 nm⁩ באוויר), נותן ⁦hc/λ = 4.887 eV⁩. ההתאמה הראתה שהרמות שייכות לאטום עצמו, במה שלא ישתמשו כדי לבדוק אותן. הסיפור המלא, כולל איזו משלוש הרמות הסמוכות של הכספית קובעת את המרווח, נמצא בעמוד [[/quantum/the-franck-hertz-experiment|ניסוי פרנק–הרץ]].",
        },
      ],
    },
    {
      title: { en: "Why bound systems have levels", he: "מדוע למערכות קשורות יש רמות" },
      blocks: [
        {
          en: "A free electron can have any energy. Discreteness appears when a particle is confined. In quantum mechanics a confined particle behaves like a wave that must fit its container, much as a guitar string can only sound the notes whose waves fit between its two ends. Only certain wave patterns fit, and each has its own energy.",
          he: "לאלקטרון חופשי יכולה להיות כל אנרגיה. הבדידות מופיעה כשחלקיק כלוא. במכניקת הקוונטים חלקיק כלוא מתנהג כמו גל שחייב להתאים למכל שלו, בדומה למיתר גיטרה שיכול להשמיע רק את הצלילים שהגלים שלהם נכנסים בין שני קצותיו. רק תבניות גל מסוימות מתאימות, ולכל אחת האנרגיה שלה.",
        },
        {
          en: "The size of the container sets the spacing. For a particle of mass $m$ in a box of width $L$ the levels are $n^2h^2/(8mL^2)$, so a smaller box or a lighter particle means wider gaps. An electron confined to an atom, about 0.1 nm across, has levels a few electronvolts apart. Protons and neutrons in a nucleus, tens of thousands of times smaller and much heavier, have levels millions of electronvolts apart. A small molecule turning as a whole has rotational levels about a thousandth of an electronvolt apart or less, which is why molecules glow in microwaves and the far infrared.",
          he: "גודל המכל קובע את המרווח. לחלקיק בעל מסה $m$ בקופסה ברוחב $L$ הרמות הן $n^2h^2/(8mL^2)$, ולכן קופסה קטנה יותר או חלקיק קל יותר פירושם פערים רחבים יותר. לאלקטרון הכלוא באטום, ברוחב כ־⁦0.1 nm⁩, יש רמות במרחק של כמה אלקטרון־וולט. לפרוטונים ולנייטרונים בגרעין, קטן פי עשרות אלפים וכבדים בהרבה, יש רמות במרחק של מיליוני אלקטרון־וולט. למולקולה קטנה שמסתובבת כשלם יש רמות סיבוב במרחק של כאלפית אלקטרון־וולט או פחות, ולכן מולקולות זוהרות במיקרוגל ובתת־אדום הרחוק.",
        },
        {
          en: "Above the highest bound level the particle is no longer confined, and its energy can take any value: this is the *continuum*. For an atom it starts at the ionisation limit, the zero of the diagram, and the distance from the lowest level up to it is the [[term:ionization-energy|ionisation energy]].",
          he: "מעל הרמה הקשורה הגבוהה ביותר החלקיק כבר אינו כלוא, והאנרגיה שלו יכולה לקבל כל ערך: זה *הרצף*. באטום הוא מתחיל בגבול היינון, האפס של הדיאגרמה, והמרחק מהרמה הנמוכה ביותר עד אליו הוא [[term:ionization-energy|אנרגיית היינון]].",
        },
      ],
    },
    {
      title: { en: "One level, several states", he: "רמה אחת, כמה מצבים" },
      blocks: [
        {
          en: "A level and a state are not the same thing. Several stationary states can share one energy, and the level is then called *degenerate*. In the simplest quantum model of hydrogen, level $n$ holds $2n^2$ states: two for $n = 1$ once the electron's two spin directions are counted, eight for $n = 2$, eighteen for $n = 3$. The states differ in their angular momentum and its direction, labelled by further [[term:quantum-number|quantum numbers]].",
          he: "רמה ומצב אינם אותו דבר. כמה מצבים עומדים יכולים לחלוק אנרגיה אחת, והרמה נקראת אז *מנוונת*. במודל הקוונטי הפשוט ביותר של המימן, רמה $n$ מכילה $2n^2$ מצבים: שניים ל־$n = 1$ כשסופרים את שני כיווני הספין של האלקטרון, שמונה ל־$n = 2$, שמונה־עשר ל־$n = 3$. המצבים נבדלים בתנע הזוויתי ובכיוונו, המסומנים ב[[term:quantum-number|מספרים קוונטיים]] נוספים.",
        },
        {
          en: "Any effect that tells those states apart splits the level. Relativity and the electron's spin split hydrogen's level 2 by about $5 \\times 10^{-5}$ eV, the fine structure that makes the red line Hα a close pair. The spin of the nucleus splits even the lowest level, by $5.9 \\times 10^{-6}$ eV; the jump between the two halves is the 21 cm radio line by which astronomers map the hydrogen of the Galaxy. Magnetic and electric fields split levels further: the Zeeman and Stark effects.",
          he: "כל אפקט שמבדיל בין המצבים האלה מפצל את הרמה. היחסות והספין של האלקטרון מפצלים את רמה 2 של המימן בכ־$5 \\times 10^{-5}$ eV, המבנה הדק שהופך את הקו האדום ⁦Hα⁩ לזוג צמוד. הספין של הגרעין מפצל אפילו את הרמה הנמוכה ביותר, ב־$5.9 \\times 10^{-6}$ eV; הקפיצה בין שני החצאים היא קו הרדיו של ⁦21 cm⁩ שבעזרתו אסטרונומים ממפים את המימן של הגלקסיה. שדות מגנטיים וחשמליים מפצלים רמות עוד יותר: אפקט זימן ואפקט שטרק.",
        },
        {
          heading: { en: "Bohr's orbits are gone, the levels remain", he: "המסלולים של בור נעלמו, הרמות נשארו" },
        },
        {
          en: "The [[term:bohr-model|Bohr model]] pictured each level as a circular orbit. That picture did not survive: in the quantum mechanics of 1925–26 the electron has no orbit, only a cloud of probability. But Erwin Schrödinger's equation for hydrogen, solved in 1926, gave exactly Bohr's energies, $-13.6\\ \\text{eV}/n^2$. What was wrong in 1913 was the mechanism. The levels themselves were right, and they are how chemists, astronomers and laser engineers still describe atoms.",
          he: "[[term:bohr-model|מודל בור]] תיאר כל רמה כמסלול מעגלי. התמונה הזאת לא שרדה: במכניקת הקוונטים של 1925–26 לאלקטרון אין מסלול, רק ענן של הסתברות. אבל המשוואה של ארווין שרדינגר למימן, שנפתרה ב־1926, נתנה בדיוק את האנרגיות של בור, ⁦−13.6 eV/n²⁩. מה שהיה שגוי ב־1913 היה המנגנון. הרמות עצמן היו נכונות, וכך כימאים, אסטרונומים ומהנדסי לייזר עדיין מתארים אטומים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^2}, \\qquad n = 1, 2, 3, \\dots",
      text: {
        en: "The energy levels of hydrogen, measured from a free electron at rest. With the proton's finite mass included the constant is 13.598 eV.",
        he: "רמות האנרגיה של המימן, נמדדות מאלקטרון חופשי במנוחה. כשכוללים את המסה הסופית של הפרוטון הקבוע הוא ⁦13.598 eV⁩.",
      },
      topic: BOHR,
    },
    {
      tex: "h\\nu = E_{\\text{upper}} - E_{\\text{lower}}",
      text: {
        en: "Bohr's frequency condition. A jump between two levels emits or absorbs one photon carrying exactly the difference; h is Planck's constant and ν the light's frequency.",
        he: "תנאי התדירות של בור. קפיצה בין שתי רמות פולטת או בולעת פוטון אחד הנושא בדיוק את ההפרש; ⁦h⁩ הוא קבוע פלאנק ו־⁦ν⁩ תדירות האור.",
      },
      topic: BOHR,
    },
    {
      tex: "\\lambda = \\frac{hc}{\\Delta E} = \\frac{1239.84\\ \\mathrm{eV\\,nm}}{\\Delta E}",
      text: {
        en: "The vacuum wavelength of the photon from a jump of ΔE electronvolts. A 4.887 eV jump in mercury gives 253.7 nm, in the ultraviolet.",
        he: "אורך הגל בריק של הפוטון מקפיצה של ⁦ΔE⁩ אלקטרון־וולט. קפיצה של ⁦4.887 eV⁩ בכספית נותנת ⁦253.7 nm⁩, בעל־סגול.",
      },
      topic: FRANCK_HERTZ,
    },
    {
      tex: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "The Rydberg formula: every hydrogen line as the difference of two terms, one for each level. R is about 1.097 × 10⁷ m⁻¹.",
        he: "נוסחת רידברג: כל קו של מימן כהפרש בין שני איברים, אחד לכל רמה. ⁦R⁩ הוא כ־⁦1.097 × 10⁷ m⁻¹⁩.",
      },
      topic: BOHR,
    },
    {
      tex: "g_n = 2n^2",
      text: {
        en: "How many states share hydrogen's level n in the simplest model, counting the electron's two spin directions. Fine structure splits them slightly.",
        he: "כמה מצבים חולקים את רמה ⁦n⁩ של המימן במודל הפשוט ביותר, כשסופרים את שני כיווני הספין של האלקטרון. המבנה הדק מפצל אותם במעט.",
      },
    },
    {
      tex: "E_n = \\frac{n^2 h^2}{8 m L^2}",
      text: {
        en: "Levels of a particle of mass m trapped in a box of width L, the simplest case of confinement. Halving the box makes every gap four times wider.",
        he: "רמות של חלקיק בעל מסה ⁦m⁩ הלכוד בקופסה ברוחב ⁦L⁩, המקרה הפשוט ביותר של כליאה. חציית הקופסה הופכת כל פער לרחב פי ארבעה.",
      },
    },
  ],
  table: {
    title: { en: "The energy levels of hydrogen", he: "רמות האנרגיה של המימן" },
    intro: {
      en: "Bohr energies with the reduced-mass correction, which agree with experiment to about one part in 10⁵. Radii are those of the Bohr orbits, n² times 0.0529 nm, a measure of the atom's size at each level.",
      he: "אנרגיות בור עם תיקון המסה המצומצמת, שמסכימות עם הניסוי בדיוק של כחלק אחד ל־⁦10⁵⁩. הרדיוסים הם של מסלולי בור, ⁦n²⁩ כפול ⁦0.0529 nm⁩, מדד לגודל האטום בכל רמה.",
    },
    header: [
      { en: "Level n", he: "רמה ⁦n⁩" },
      { en: "Energy, eV", he: "אנרגיה, ⁦eV⁩" },
      { en: "Above the ground state, eV", he: "מעל מצב היסוד, ⁦eV⁩" },
      { en: "Bohr radius, nm", he: "רדיוס בור, ⁦nm⁩" },
      { en: "States 2n²", he: "מצבים ⁦2n²⁩" },
    ],
    rows: [
      ["1", "−13.598", "0", "0.0529", "2"],
      ["2", "−3.400", "10.199", "0.212", "8"],
      ["3", "−1.511", "12.087", "0.476", "18"],
      ["4", "−0.850", "12.748", "0.847", "32"],
      ["5", "−0.544", "13.054", "1.32", "50"],
      ["6", "−0.378", "13.221", "1.90", "72"],
      [{ en: "∞ (free)", he: "⁦∞⁩ (חופשי)" }, "0", "13.598", "—", "—"],
    ],
  },
  timeline: [
    {
      year: "1814",
      title: { en: "Dark lines in sunlight", he: "קווים כהים באור השמש" },
      text: {
        en: "[[person:joseph-fraunhofer|Joseph Fraunhofer]] maps hundreds of dark lines in the solar spectrum. Each will turn out to be atoms absorbing between two of their levels.",
        he: "[[person:joseph-fraunhofer|יוזף פראונהופר]] ממפה מאות קווים כהים בספקטרום השמש. כל אחד יתברר כאטומים שבולעים בין שתיים מהרמות שלהם.",
      },
    },
    {
      year: "1859",
      title: { en: "Every element its own lines", he: "לכל יסוד הקווים שלו" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] and Robert Bunsen show that each element emits and absorbs light at its own set of sharp wavelengths.",
        he: "[[person:gustav-kirchhoff|גוסטב קירכהוף]] ורוברט בונזן מראים שכל יסוד פולט ובולע אור בקבוצה משלו של אורכי גל חדים.",
      },
    },
    {
      year: "1885",
      title: { en: "Balmer's formula", he: "הנוסחה של באלמר" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] fits the four visible hydrogen lines with one rule built on whole numbers, with no theory behind it.",
        he: "[[person:johann-balmer|יוהאן באלמר]] מתאים את ארבעת קווי המימן הנראים בכלל אחד הבנוי על מספרים שלמים, בלי שום תאוריה מאחוריו.",
      },
    },
    {
      year: "1908",
      title: { en: "The combination principle", he: "עקרון הצירוף" },
      text: {
        en: "Walther Ritz finds that an element's lines are differences of a smaller set of terms. The terms are energy levels, though nobody yet knows it.",
        he: "ולטר ריץ מוצא שהקווים של יסוד הם הפרשים של קבוצה קטנה יותר של איברים. האיברים הם רמות אנרגיה, אף שאיש עוד אינו יודע זאת.",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr's stationary states", he: "המצבים העומדים של בור" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] gives the atom discrete states of definite energy and derives hydrogen's levels, and the Rydberg constant, from the electron's charge and mass and Planck's constant.",
        he: "[[person:niels-bohr|נילס בור]] נותן לאטום מצבים בדידים של אנרגיה מוגדרת וגוזר את רמות המימן, ואת קבוע רידברג, מהמטען ומהמסה של האלקטרון ומקבוע פלאנק.",
      },
    },
    {
      year: "1914",
      title: { en: "Levels without light", he: "רמות בלי אור" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] find that electrons lose energy to mercury atoms only in lumps of 4.9 eV. Bohr reads it in 1915 as the first excited level.",
        he: "[[person:james-franck|פרנק]] ו[[person:gustav-hertz|הרץ]] מוצאים שאלקטרונים מאבדים אנרגיה לאטומי כספית רק במנות של ⁦4.9 eV⁩. בור מפרש זאת ב־1915 כרמת העירור הראשונה.",
      },
    },
    {
      year: "1926",
      title: { en: "Schrödinger recovers the levels", he: "שרדינגר משחזר את הרמות" },
      text: {
        en: "Erwin Schrödinger's wave equation gives hydrogen's levels as the energies at which a confined electron wave fits, with no orbits at all.",
        he: "משוואת הגלים של ארווין שרדינגר נותנת את רמות המימן כאנרגיות שבהן גל של אלקטרון כלוא מתאים, בלי שום מסלולים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an energy level in simple terms?", he: "מהי רמת אנרגיה במילים פשוטות?" },
      answer: {
        en: "One of the few energies an electron bound in an atom is allowed to have. It can sit on one level or jump to another, but it cannot have an energy in between, like a person on a ladder who can stand on the rungs but not between them.",
        he: "אחת מהאנרגיות המעטות שאלקטרון הקשור באטום רשאי להחזיק. הוא יכול לשבת על רמה אחת או לקפוץ לאחרת, אבל לא להחזיק אנרגיה שביניהן, כמו אדם על סולם שיכול לעמוד על השלבים אבל לא ביניהם.",
      },
    },
    {
      question: { en: "Why are energy levels negative?", he: "מדוע רמות האנרגיה שליליות?" },
      answer: {
        en: "Because the zero is chosen at a free electron at rest far from the atom. A bound electron has less energy than that, so its energy is below zero. The choice is a convention; only differences between levels can be measured.",
        he: "כי האפס נבחר באלקטרון חופשי במנוחה הרחק מהאטום. לאלקטרון קשור יש פחות אנרגיה מזה, ולכן האנרגיה שלו מתחת לאפס. הבחירה היא מוסכמה; רק הפרשים בין רמות ניתנים למדידה.",
      },
    },
    {
      question: { en: "What is the difference between an energy level and an orbital?", he: "מה ההבדל בין רמת אנרגיה לאורביטל?" },
      answer: {
        en: "A level is an energy; an orbital is a state, a particular shape of the electron's wave. Several orbitals can have the same energy, as the 2s and three 2p orbitals do in the simplest model of hydrogen, and then they share one level.",
        he: "רמה היא אנרגיה; אורביטל הוא מצב, צורה מסוימת של הגל של האלקטרון. לכמה אורביטלים יכולה להיות אותה אנרגיה, כמו לאורביטל ⁦2s⁩ ולשלושת אורביטלי ⁦2p⁩ במודל הפשוט ביותר של המימן, ואז הם חולקים רמה אחת.",
      },
    },
    {
      question: { en: "How do energy levels produce colours?", he: "איך רמות אנרגיה יוצרות צבעים?" },
      answer: {
        en: "When an electron drops from one level to a lower one, the atom emits a photon whose energy, and so whose wavelength, is the gap between them. Gaps of about 1.6 to 3.3 eV give visible light. Sodium's yellow streetlights and neon's red signs are each one element's gaps.",
        he: "כשאלקטרון יורד מרמה אחת לנמוכה ממנה, האטום פולט פוטון שהאנרגיה שלו, ולכן אורך הגל שלו, היא הפער ביניהן. פערים של כ־⁦1.6⁩ עד ⁦3.3 eV⁩ נותנים אור נראה. פנסי הרחוב הצהובים של הנתרן והשלטים האדומים של הניאון הם כל אחד הפערים של יסוד אחד.",
      },
    },
    {
      question: { en: "Why do the energy levels get closer together?", he: "מדוע רמות האנרגיה מתקרבות זו לזו?" },
      answer: {
        en: "In hydrogen the levels go as −1/n², so each step up changes the energy by less than the one before, and they pile up just below zero. Far from the nucleus the electron feels a weak pull, and small changes of energy make large changes of size.",
        he: "במימן הרמות הולכות כמו ⁦−1/n²⁩, ולכן כל צעד למעלה משנה את האנרגיה בפחות מהקודם, והן נערמות ממש מתחת לאפס. רחוק מהגרעין האלקטרון מרגיש משיכה חלשה, ושינויים קטנים באנרגיה יוצרים שינויים גדולים בגודל.",
      },
    },
  ],
  related: [
    "stationary-state",
    "ground-state",
    "excited-state",
    "ionization-energy",
    "quantum-number",
    "spectral-line",
    "bohr-model",
    "rydberg-formula",
    "photon",
    "electron-volt",
  ],
  links: [
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/levels_form.html",
      label: { en: "NIST Atomic Spectra Database: energy levels of hydrogen and mercury", he: "מאגר הספקטרום האטומי של NIST: רמות האנרגיה של מימן וכספית" },
      publisher: "NIST",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-4-bohrs-model-of-the-hydrogen-atom",
      label: { en: "Bohr's model of the hydrogen atom and its energy levels", he: "מודל בור של אטום המימן ורמות האנרגיה שלו" },
      publisher: "OpenStax",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, Part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1119/1.2174033",
      label: { en: "Rapior, Sengstock and Baev, New features of the Franck–Hertz experiment (2006)", he: "ראפיור, זנגשטוק ובאייב, תכונות חדשות של ניסוי פרנק–הרץ (2006)" },
      publisher: "American Journal of Physics",
    },
    {
      url: "https://doi.org/10.1002/andp.19263840404",
      label: { en: "E. Schrödinger, Quantisierung als Eigenwertproblem (1926)", he: "א׳ שרדינגר, קוונטיזציה כבעיית ערכים עצמיים (1926)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
      label: { en: "The Nobel Prize in Physics 1925: James Franck and Gustav Hertz", he: "פרס נובל לפיזיקה 1925: ג׳יימס פרנק וגוסטב הרץ" },
      publisher: "Nobel Prize Outreach",
    },
  ],
};
