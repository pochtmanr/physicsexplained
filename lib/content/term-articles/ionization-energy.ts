import type { TermArticle } from "./types";

const BOHR = { branchSlug: "quantum", topicSlug: "the-bohr-atom" } as const;
const PHOTOELECTRIC = { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" } as const;

export const ionizationEnergy: TermArticle = {
  seo: {
    title: {
      en: "Ionization Energy: Definition, Values and Trends",
      he: "אנרגיית יינון: הגדרה, ערכים ומגמות",
    },
    description: {
      en: "Ionization energy is the least energy that frees an electron from an atom. Values for common elements, why they vary, and how they are measured.",
      he: "אנרגיית יינון היא האנרגיה המזערית שמשחררת אלקטרון מאטום. ערכים ליסודות נפוצים, מדוע הם משתנים, ואיך מודדים אותם.",
    },
  },
  definition: [
    {
      en: "The ionization energy of an atom is the least energy needed to remove its most loosely bound electron, starting from the [[term:ground-state|ground state]], and leave the electron and the ion at rest far apart. For hydrogen it is 13.598 eV; for mercury, 10.44 eV.",
      he: "אנרגיית היינון של אטום היא האנרגיה המזערית הדרושה כדי להוציא את האלקטרון הקשור ברפיון הרב ביותר, החל מ[[term:ground-state|מצב היסוד]], ולהשאיר את האלקטרון ואת היון במנוחה הרחק זה מזה. במימן היא ⁦13.598 eV⁩; בכספית, ⁦10.44 eV⁩.",
    },
    {
      en: "On an [[term:energy-level|energy-level]] diagram it is the distance from the ground state up to the *ionisation limit*, the line where the bound levels crowd together and end. Above that line the electron is free and its energy is no longer quantised: any amount of extra energy simply becomes its [[term:kinetic-energy|kinetic energy]]. The values for different elements run from 3.89 eV for caesium to 24.59 eV for helium.",
      he: "בדיאגרמת [[term:energy-level|רמות אנרגיה]] היא המרחק ממצב היסוד עד *גבול היינון*, הקו שבו הרמות הקשורות מצטופפות ומסתיימות. מעל הקו הזה האלקטרון חופשי והאנרגיה שלו כבר אינה מקוונטטת: כל כמות של אנרגיה עודפת פשוט הופכת ל[[term:kinetic-energy|אנרגיה הקינטית]] שלו. הערכים ליסודות שונים נעים מ־⁦3.89 eV⁩ לצזיום עד ⁦24.59 eV⁩ להליום.",
    },
    {
      scene: "MercuryLevelsScene",
      caption: {
        en: "Mercury's levels up to its ionisation limit, with hydrogen's beside them. The shaded region at the top is the continuum of free electrons. Move the electron's energy past 10.44 eV and it can knock mercury's outer electron out altogether; switch on hydrogen and its limit stands higher, at 13.60 eV.",
        he: "רמות הכספית עד גבול היינון שלה, ורמות המימן לצידן. האזור המוצלל למעלה הוא הרצף של אלקטרונים חופשיים. העבירו את אנרגיית האלקטרון מעבר ל־⁦10.44 eV⁩ והוא יכול להעיף את האלקטרון החיצוני של הכספית לגמרי; הפעילו את המימן והגבול שלו גבוה יותר, ב־⁦13.60 eV⁩.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Measuring it", he: "מדידתה" },
      blocks: [
        {
          en: "There are two main routes. The first is spectroscopy. The lines of a series get closer together as their upper level rises, and they converge on a *series limit*. A jump from the limit to the ground state is the reverse of ionisation, so the photon energy at the limit of the series that ends on the ground state is the ionisation energy. For hydrogen this is the Lyman limit at 91.2 nm, $hc/\\lambda = 13.6$ eV.",
          he: "יש שתי דרכים עיקריות. הראשונה היא ספקטרוסקופיה. הקווים של סדרה מתקרבים זה לזה ככל שהרמה העליונה שלהם עולה, והם מתכנסים ל*גבול הסדרה*. קפיצה מהגבול למצב היסוד היא ההפך של יינון, ולכן אנרגיית הפוטון בגבול של הסדרה שמסתיימת במצב היסוד היא אנרגיית היינון. במימן זה גבול ליימן ב־⁦91.2 nm⁩, ⁦hc/λ = 13.6 eV⁩.",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "Hydrogen's series of lines and the limits they converge on. Choose a series and step up through its upper levels: the arrows lengthen ever more slowly and the lines bunch together. The Lyman series closes on 91.2 nm, the photon that just frees the electron from the ground state.",
            he: "סדרות הקווים של המימן והגבולות שהן מתכנסות אליהם. בחרו סדרה ועלו דרך הרמות העליונות שלה: החצים מתארכים לאט יותר ויותר והקווים מתקבצים. סדרת ליימן נסגרת על ⁦91.2 nm⁩, הפוטון שבדיוק משחרר את האלקטרון ממצב היסוד.",
          },
        },
        {
          en: "The second route is to hit atoms with electrons or photons of steadily rising energy until ions appear. This is how the ionisation energy of mercury was first sought, and first misread. In 1914 [[person:james-franck|James Franck]] and [[person:gustav-hertz|Gustav Hertz]] found that electrons lose 4.9 eV to mercury atoms, and took that for its ionisation energy. In 1915 [[person:niels-bohr|Niels Bohr]] argued that it was the energy of the first [[term:excited-state|excited state]] instead. In 1917 Bergen Davis and Frederick Goucher at Columbia separated the ions from the light and showed he was right: at 4.9 V the vapour gave out ultraviolet light, which freed electrons from the metal electrodes and mimicked ionisation, while true ionisation began only at about twice that voltage. The modern value, from the NIST tables, is 10.4375 eV.",
          he: "הדרך השנייה היא להכות באטומים באלקטרונים או בפוטונים באנרגיה עולה בהתמדה עד שמופיעים יונים. כך חיפשו לראשונה את אנרגיית היינון של הכספית, וכך גם פירשו אותה לראשונה לא נכון. ב־1914 מצאו [[person:james-franck|ג׳יימס פרנק]] ו[[person:gustav-hertz|גוסטב הרץ]] שאלקטרונים מאבדים ⁦4.9 eV⁩ לאטומי כספית, וחשבו שזו אנרגיית היינון שלה. ב־1915 טען [[person:niels-bohr|נילס בור]] שזו דווקא האנרגיה של [[term:excited-state|המצב המעורר]] הראשון. ב־1917 הפרידו ברגן דייוויס ופרדריק גוצ׳ר בקולומביה בין היונים לאור והראו שהוא צדק: ב־⁦4.9 V⁩ האדים פלטו אור על־סגול, ששחרר אלקטרונים מאלקטרודות המתכת וחיקה יינון, בעוד יינון אמיתי התחיל רק בערך בכפל המתח הזה. הערך המודרני, מטבלאות NIST, הוא ⁦10.4375 eV⁩.",
        },
        {
          en: "Bohr's model had also predicted the value for hydrogen outright: $hcR$, built from the electron's charge and mass, Planck's constant and the speed of light. With the proton's motion taken into account it comes to 13.598 eV, the measured number.",
          he: "מודל בור חזה גם את הערך למימן במפורש: $hcR$, הבנוי מהמטען ומהמסה של האלקטרון, מקבוע פלאנק וממהירות האור. כשמביאים בחשבון את תנועת הפרוטון הוא יוצא ⁦13.598 eV⁩, המספר הנמדד.",
        },
      ],
    },
    {
      title: { en: "Ionising with light", he: "יינון באור" },
      blocks: [
        {
          en: "A [[term:photon|photon]] with less than the ionisation energy cannot free the electron, however intense the light: it can at most lift the atom to an excited state, and only if its energy matches a level exactly. A photon with more than the ionisation energy always can, and the surplus becomes the freed electron's kinetic energy, $K = h\\nu - E_{\\text{ion}}$.",
          he: "[[term:photon|פוטון]] עם פחות מאנרגיית היינון אינו יכול לשחרר את האלקטרון, עז ככל שיהיה האור: הוא יכול לכל היותר להרים את האטום למצב מעורר, ורק אם האנרגיה שלו מתאימה בדיוק לרמה. פוטון עם יותר מאנרגיית היינון תמיד יכול, והעודף הופך לאנרגיה הקינטית של האלקטרון המשוחרר, $K = h\\nu - E_{\\text{ion}}$.",
        },
        {
          en: "This is the atomic version of the [[term:photoelectric-effect|photoelectric effect]], with the ionisation energy in the role of the [[term:work-function|work function]]. The two are closely related but not equal. In a metal the outer electrons are shared by the whole crystal and are less tightly held, so the work function is always lower than the free atom's ionisation energy: 2.14 eV against 3.89 eV for caesium, 4.65 eV against 7.73 eV for copper.",
          he: "זו הגרסה האטומית של [[term:photoelectric-effect|האפקט הפוטואלקטרי]], עם אנרגיית היינון בתפקיד [[term:work-function|פונקציית העבודה]]. השתיים קשורות זו לזו אבל אינן שוות. במתכת האלקטרונים החיצוניים משותפים לכל הגביש ומוחזקים פחות חזק, ולכן פונקציית העבודה תמיד נמוכה מאנרגיית היינון של האטום החופשי: ⁦2.14 eV⁩ מול ⁦3.89 eV⁩ לצזיום, ⁦4.65 eV⁩ מול ⁦7.73 eV⁩ לנחושת.",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Freeing electrons from metals, the solid-state cousin of ionisation. Each line starts at a threshold frequency set by its metal's work function, just as photoionisation of an atom starts at its ionisation energy. Select caesium and copper and read their thresholds; both lie well below what the free atoms need.",
            he: "שחרור אלקטרונים ממתכות, בן הדוד של היינון במצב המוצק. כל קו מתחיל בתדירות סף שנקבעת לפי פונקציית העבודה של המתכת שלו, בדיוק כמו שפוטו־יינון של אטום מתחיל באנרגיית היינון שלו. בחרו בצזיום ובנחושת וקראו את הספים שלהם; שניהם נמוכים בהרבה ממה שהאטומים החופשיים צריכים.",
          },
        },
        {
          en: "*Ionising radiation* is radiation whose quanta carry enough energy to ionise the atoms and molecules of ordinary matter, roughly 10 eV and up. Visible light, at 1.6 to 3.3 eV, cannot ionise anything common. Far ultraviolet can, and X-rays and gamma rays, at thousands to millions of electronvolts, ionise thousands of atoms along their path. That is the dividing line between radiation that warms tissue and radiation that breaks its molecules.",
          he: "*קרינה מייננת* היא קרינה שהקוונטים שלה נושאים מספיק אנרגיה כדי ליינן את האטומים והמולקולות של חומר רגיל, בערך ⁦10 eV⁩ ומעלה. אור נראה, ב־⁦1.6⁩ עד ⁦3.3 eV⁩, אינו יכול ליינן שום דבר נפוץ. על־סגול רחוק יכול, וקרני רנטגן וגמא, באלפים עד מיליונים של אלקטרון־וולט, מייננות אלפי אטומים לאורך המסלול שלהן. זה קו ההפרדה בין קרינה שמחממת רקמה לקרינה ששוברת את המולקולות שלה.",
        },
      ],
    },
    {
      title: { en: "Why the values differ", he: "מדוע הערכים שונים" },
      blocks: [
        {
          en: "Ionisation energies rise and fall in step with the periodic table. Across each row they mostly climb: the nuclear charge grows while the outer electrons stay at about the same distance, so each is held more tightly. They peak at the noble gases, whose outer shell is full, and drop sharply at the next element, an alkali metal, which starts a new shell with one electron far out and screened from the nucleus by all the others. Down a column they mostly fall, as the outer electron sits further away.",
          he: "אנרגיות היינון עולות ויורדות בהתאם לטבלה המחזורית. לאורך כל שורה הן בדרך כלל מטפסות: המטען הגרעיני גדל בעוד האלקטרונים החיצוניים נשארים בערך באותו מרחק, ולכן כל אחד מוחזק חזק יותר. הן מגיעות לשיא בגזים האצילים, שהקליפה החיצונית שלהם מלאה, וצונחות בחדות ביסוד הבא, מתכת אלקלית, שמתחילה קליפה חדשה עם אלקטרון אחד רחוק ומסוכך מהגרעין על ידי כל האחרים. לאורך עמודה הן בדרך כלל יורדות, כי האלקטרון החיצוני יושב רחוק יותר.",
        },
        {
          en: "Removing a second or third electron costs more each time, because the remaining electrons are held by an ion that is ever more positive. The jumps are largest when a closed shell is broken into. Sodium gives up its first electron for 5.14 eV, but the second costs 47.3 eV. Magnesium's first two cost 7.65 and 15.04 eV, and its third 80.1 eV. These jumps were one of the clues by which Bohr and others worked out the shell structure of atoms in the early 1920s.",
          he: "הוצאת אלקטרון שני או שלישי עולה יותר בכל פעם, כי האלקטרונים הנותרים מוחזקים על ידי יון שחיובי יותר ויותר. הקפיצות הגדולות ביותר כשפורצים לקליפה סגורה. נתרן מוותר על האלקטרון הראשון שלו תמורת ⁦5.14 eV⁩, אבל השני עולה ⁦47.3 eV⁩. שני הראשונים של מגנזיום עולים ⁦7.65⁩ ו־⁦15.04 eV⁩, והשלישי ⁦80.1 eV⁩. הקפיצות האלה היו אחד הרמזים שבעזרתם בור ואחרים פענחו את מבנה הקליפות של אטומים בתחילת שנות העשרים.",
        },
        {
          en: "For an ion with a single electron, the [[term:bohr-model|Bohr model]] is exact apart from small corrections, and the ionisation energy grows as the square of the nuclear charge $Z$: 13.6 eV for hydrogen, 54.4 eV for the helium ion He⁺. A curiosity at the heavy end: francium, below caesium in the table, needs 4.07 eV, a little more than caesium, because in so heavy an atom relativity draws the outer electron's orbital in towards the nucleus and binds it more tightly.",
          he: "ליון עם אלקטרון יחיד, [[term:bohr-model|מודל בור]] מדויק פרט לתיקונים קטנים, ואנרגיית היינון גדלה כריבוע המטען הגרעיני $Z$: ⁦13.6 eV⁩ למימן, ⁦54.4 eV⁩ ליון ההליום ⁦He⁺⁩. קוריוז בקצה הכבד: פרנציום, מתחת לצזיום בטבלה, צריך ⁦4.07 eV⁩, מעט יותר מצזיום, כי באטום כבד כל כך היחסות מושכת את האורביטל של האלקטרון החיצוני פנימה לעבר הגרעין וקושרת אותו חזק יותר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_{\\text{ion}} = h c R_{\\mathrm H} = 13.598\\ \\mathrm{eV}",
      text: {
        en: "Hydrogen's ionisation energy from Bohr's model: Planck's constant times the speed of light times hydrogen's Rydberg constant, which includes the proton's finite mass.",
        he: "אנרגיית היינון של המימן ממודל בור: קבוע פלאנק כפול מהירות האור כפול קבוע רידברג של המימן, הכולל את המסה הסופית של הפרוטון.",
      },
      topic: BOHR,
    },
    {
      tex: "E_{\\text{ion}}(n) = \\frac{Z^2}{n^2}\\times 13.6\\ \\mathrm{eV}",
      text: {
        en: "The energy to free the electron of a one-electron atom or ion of nuclear charge Z from level n. From an excited level less is needed.",
        he: "האנרגיה לשחרור האלקטרון של אטום או יון בעל אלקטרון אחד ומטען גרעיני ⁦Z⁩ מרמה ⁦n⁩. מרמה מעוררת נדרש פחות.",
      },
      topic: BOHR,
    },
    {
      tex: "K = h\\nu - E_{\\text{ion}}",
      text: {
        en: "Photoionisation: a photon of frequency ν above the threshold frees the electron, which leaves with the remainder as kinetic energy K. Below the threshold nothing is freed.",
        he: "פוטו־יינון: פוטון בתדירות ⁦ν⁩ מעל הסף משחרר את האלקטרון, שעוזב עם השארית כאנרגיה קינטית ⁦K⁩. מתחת לסף שום דבר אינו משתחרר.",
      },
      topic: PHOTOELECTRIC,
    },
    {
      tex: "\\lambda_{\\max} = \\frac{hc}{E_{\\text{ion}}} = \\frac{1239.84\\ \\mathrm{eV\\,nm}}{E_{\\text{ion}}}",
      text: {
        en: "The longest vacuum wavelength that can still ionise the atom. It is also the series limit of the spectral lines that end on the ground state.",
        he: "אורך הגל הארוך ביותר בריק שעדיין יכול ליינן את האטום. זהו גם גבול הסדרה של הקווים הספקטרליים שמסתיימים במצב היסוד.",
      },
      topic: BOHR,
    },
    {
      tex: "1\\ \\mathrm{eV\\ per\\ atom} = 96.485\\ \\mathrm{kJ/mol}",
      text: {
        en: "Physicists quote ionisation energies in electronvolts per atom, chemists in kilojoules per mole. Hydrogen's 13.598 eV is 1312 kJ/mol.",
        he: "פיזיקאים מצטטים אנרגיות יינון באלקטרון־וולט לאטום, כימאים בקילו־ג׳אול למול. ⁦13.598 eV⁩ של המימן הם ⁦1312 kJ/mol⁩.",
      },
    },
  ],
  table: {
    title: { en: "First ionization energies of some elements", he: "אנרגיות יינון ראשונות של כמה יסודות" },
    intro: {
      en: "The energy to remove one electron from the neutral atom in its ground state, from the NIST Atomic Spectra Database, with the same value per mole and the longest wavelength of light that can do it.",
      he: "האנרגיה להוצאת אלקטרון אחד מהאטום הנייטרלי במצב היסוד שלו, ממאגר הספקטרום האטומי של NIST, עם אותו ערך למול ואורך הגל הארוך ביותר של אור שיכול לעשות זאת.",
    },
    header: [
      { en: "Element", he: "יסוד" },
      { en: "Energy, eV", he: "אנרגיה, ⁦eV⁩" },
      { en: "kJ/mol", he: "⁦kJ/mol⁩" },
      { en: "Longest ionising wavelength, nm", he: "אורך הגל המייננ הארוך ביותר, ⁦nm⁩" },
    ],
    rows: [
      [{ en: "Caesium", he: "צזיום" }, "3.894", "376", "318.4"],
      [{ en: "Francium", he: "פרנציום" }, "4.073", "393", "304.4"],
      [{ en: "Potassium", he: "אשלגן" }, "4.341", "419", "285.6"],
      [{ en: "Sodium", he: "נתרן" }, "5.139", "496", "241.3"],
      [{ en: "Lithium", he: "ליתיום" }, "5.392", "520", "230.0"],
      [{ en: "Silver", he: "כסף" }, "7.576", "731", "163.6"],
      [{ en: "Copper", he: "נחושת" }, "7.726", "745", "160.5"],
      [{ en: "Iron", he: "ברזל" }, "7.902", "762", "156.9"],
      [{ en: "Gold", he: "זהב" }, "9.226", "890", "134.4"],
      [{ en: "Mercury", he: "כספית" }, "10.438", "1007", "118.8"],
      [{ en: "Carbon", he: "פחמן" }, "11.260", "1086", "110.1"],
      [{ en: "Xenon", he: "קסנון" }, "12.130", "1170", "102.2"],
      [{ en: "Hydrogen", he: "מימן" }, "13.598", "1312", "91.2"],
      [{ en: "Oxygen", he: "חמצן" }, "13.618", "1314", "91.0"],
      [{ en: "Nitrogen", he: "חנקן" }, "14.534", "1402", "85.3"],
      [{ en: "Argon", he: "ארגון" }, "15.760", "1521", "78.7"],
      [{ en: "Neon", he: "ניאון" }, "21.565", "2081", "57.5"],
      [{ en: "Helium", he: "הליום" }, "24.587", "2372", "50.4"],
    ],
  },
  timeline: [
    {
      year: "1905",
      title: { en: "Light quanta that ionise", he: "קוונטי אור שמייננים" },
      text: {
        en: "In the last section of his light-quantum paper [[person:albert-einstein|Albert Einstein]] argues that light can ionise a gas only if each quantum carries at least the energy needed to free one electron.",
        he: "בסעיף האחרון של המאמר שלו על קוונטי האור [[person:albert-einstein|אלברט איינשטיין]] טוען שאור יכול ליינן גז רק אם כל קוונט נושא לפחות את האנרגיה הדרושה לשחרור אלקטרון אחד.",
      },
    },
    {
      year: "1913",
      title: { en: "Hydrogen's value derived", he: "הערך של המימן נגזר" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] derives the energy that frees hydrogen's electron from its permanent state, 13.6 eV, from the electron's charge and mass and Planck's constant.",
        he: "[[person:niels-bohr|נילס בור]] גוזר את האנרגיה שמשחררת את האלקטרון של המימן מהמצב הקבוע שלו, ⁦13.6 eV⁩, מהמטען ומהמסה של האלקטרון ומקבוע פלאנק.",
      },
    },
    {
      year: "1914",
      title: { en: "A misreading in Berlin", he: "פרשנות שגויה בברלין" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] measure a 4.9 eV energy loss in mercury vapour and title their paper after the ionisation voltage of mercury.",
        he: "[[person:james-franck|פרנק]] ו[[person:gustav-hertz|הרץ]] מודדים איבוד אנרגיה של ⁦4.9 eV⁩ באדי כספית ונותנים למאמר שלהם את השם מתח היינון של הכספית.",
      },
    },
    {
      year: "1915",
      title: { en: "Bohr's correction", he: "התיקון של בור" },
      text: {
        en: "Bohr argues that 4.9 eV lifts mercury to its first excited state and that the true ionisation energy must be higher.",
        he: "בור טוען ש־⁦4.9 eV⁩ מרימים את הכספית למצב המעורר הראשון שלה ושאנרגיית היינון האמיתית חייבת להיות גבוהה יותר.",
      },
    },
    {
      year: "1917",
      title: { en: "Light and ions told apart", he: "אור ויונים מופרדים" },
      text: {
        en: "Bergen Davis and Frederick Goucher at Columbia separate light from ions and show that 4.9 V electrons make mercury radiate, while true ionisation begins only at about twice that voltage.",
        he: "ברגן דייוויס ופרדריק גוצ׳ר בקולומביה מפרידים בין אור ליונים ומראים שאלקטרונים של ⁦4.9 V⁩ גורמים לכספית לקרון, בעוד יינון אמיתי מתחיל רק בערך בכפל המתח הזה.",
      },
    },
    {
      year: "1921–1922",
      title: { en: "Shells explain the pattern", he: "קליפות מסבירות את הדפוס" },
      text: {
        en: "Bohr builds up the periodic table shell by shell, explaining why noble gases hold their electrons tightly and alkali metals lose one easily.",
        he: "בור בונה את הטבלה המחזורית קליפה אחר קליפה, ומסביר מדוע גזים אצילים מחזיקים חזק באלקטרונים שלהם ומתכות אלקליות מאבדות אחד בקלות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is ionization energy in simple terms?", he: "מהי אנרגיית יינון במילים פשוטות?" },
      answer: {
        en: "The price of pulling one electron out of an atom. For hydrogen it is 13.6 electronvolts; give the electron any less and it stays bound, give it more and it escapes with the change as kinetic energy.",
        he: "המחיר של שליפת אלקטרון אחד מאטום. במימן הוא ⁦13.6⁩ אלקטרון־וולט; תנו לאלקטרון פחות מזה והוא נשאר קשור, תנו לו יותר והוא נמלט עם העודף כאנרגיה קינטית.",
      },
    },
    {
      question: { en: "Why does ionization energy increase across a period?", he: "מדוע אנרגיית היינון עולה לאורך מחזור?" },
      answer: {
        en: "Moving along a row, each element has one more proton pulling on its electrons, while the new electrons go into the same shell and screen each other only partly. The outer electrons are held more tightly, so it takes more energy to remove one.",
        he: "בהתקדמות לאורך שורה, לכל יסוד יש עוד פרוטון אחד שמושך את האלקטרונים שלו, בעוד האלקטרונים החדשים נכנסים לאותה קליפה ומסככים זה על זה רק בחלקם. האלקטרונים החיצוניים מוחזקים חזק יותר, ולכן נדרשת יותר אנרגיה כדי להוציא אחד.",
      },
    },
    {
      question: { en: "Which element has the highest ionization energy?", he: "לאיזה יסוד יש את אנרגיית היינון הגבוהה ביותר?" },
      answer: {
        en: "Helium, at 24.59 eV. Its two electrons sit in a full shell very close to the nucleus. The lowest is caesium, at 3.89 eV, whose single outer electron is far out and well screened.",
        he: "להליום, ב־⁦24.59 eV⁩. שני האלקטרונים שלו יושבים בקליפה מלאה קרוב מאוד לגרעין. הנמוכה ביותר היא של צזיום, ב־⁦3.89 eV⁩, שהאלקטרון החיצוני היחיד שלו רחוק ומסוכך היטב.",
      },
    },
    {
      question: { en: "What is the difference between ionization energy and work function?", he: "מה ההבדל בין אנרגיית יינון לפונקציית עבודה?" },
      answer: {
        en: "Ionization energy is for a single free atom; the work function is for the surface of a solid, usually a metal. In a metal the outer electrons are shared and held less tightly, so the work function is lower: 2.14 eV for caesium metal against 3.89 eV for a caesium atom.",
        he: "אנרגיית יינון היא לאטום חופשי בודד; פונקציית עבודה היא לפני השטח של מוצק, בדרך כלל מתכת. במתכת האלקטרונים החיצוניים משותפים ומוחזקים פחות חזק, ולכן פונקציית העבודה נמוכה יותר: ⁦2.14 eV⁩ למתכת צזיום מול ⁦3.89 eV⁩ לאטום צזיום.",
      },
    },
    {
      question: { en: "How do you convert ionization energy from eV to kJ/mol?", he: "איך ממירים אנרגיית יינון מ־⁦eV⁩ ל־⁦kJ/mol⁩?" },
      answer: {
        en: "Multiply by 96.485. One electronvolt per atom is 96.485 kilojoules per mole, so hydrogen's 13.598 eV is 1312 kJ/mol and sodium's 5.139 eV is 496 kJ/mol.",
        he: "מכפילים ב־96.485. אלקטרון־וולט אחד לאטום הוא ⁦96.485⁩ קילו־ג׳אול למול, ולכן ⁦13.598 eV⁩ של המימן הם ⁦1312 kJ/mol⁩ ו־⁦5.139 eV⁩ של הנתרן הם ⁦496 kJ/mol⁩.",
      },
    },
  ],
  related: [
    "energy-level",
    "ground-state",
    "excited-state",
    "work-function",
    "photoelectric-effect",
    "rydberg-formula",
    "bohr-model",
    "electron-volt",
    "spectral-line",
  ],
  links: [
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html",
      label: { en: "NIST Atomic Spectra Database: ionization energies of the elements", he: "מאגר הספקטרום האטומי של NIST: אנרגיות היינון של היסודות" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1103/PhysRev.10.101",
      label: { en: "Davis and Goucher, ionization and excitation of radiation by electron impact in mercury vapor (1917)", he: "דייוויס וגוצ׳ר, יינון ועירור קרינה בפגיעת אלקטרונים באדי כספית (1917)" },
      publisher: "Physical Review",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, Part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1002/andp.19053220607",
      label: { en: "A. Einstein, on a heuristic point of view about light (1905)", he: "א׳ איינשטיין, על נקודת מבט היוריסטית בעניין האור (1905)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
      label: { en: "Periodic variations in ionization energy", he: "שינויים מחזוריים באנרגיית היינון" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
      label: { en: "The Nobel Prize in Physics 1925: James Franck and Gustav Hertz", he: "פרס נובל לפיזיקה 1925: ג׳יימס פרנק וגוסטב הרץ" },
      publisher: "Nobel Prize Outreach",
    },
  ],
};
