import type { TermArticle } from "./types";

export const stoppingVoltage: TermArticle = {
  seo: {
    title: {
      en: "Stopping Voltage (Stopping Potential): Meaning, Formula",
      he: "מתח עצירה (פוטנציאל עצירה): משמעות ונוסחה",
    },
    description: {
      en: "What the stopping voltage is, how it measures the energy of the fastest photoelectrons, why it ignores brightness, and how it gives Planck's constant.",
      he: "מהו מתח העצירה, איך הוא מודד את האנרגיה של הפוטואלקטרונים המהירים ביותר, מדוע הוא מתעלם מהבהירות, ואיך הוא נותן את קבוע פלאנק.",
    },
  },
  definition: [
    {
      en: "The stopping voltage $V_s$, also called the stopping potential, is the smallest retarding voltage that brings the current in a phototube to zero. It turns back even the fastest electrons freed by the light, so it measures their kinetic energy directly: $eV_s = K_{\\max}$.",
      he: "מתח העצירה $V_s$, הנקרא גם פוטנציאל העצירה, הוא המתח המעכב הקטן ביותר שמביא את הזרם בשפופרת פוטואלקטרית לאפס. הוא מחזיר לאחור אפילו את האלקטרונים המהירים ביותר שהאור שחרר, ולכן הוא מודד את האנרגיה הקינטית שלהם ישירות: $eV_s = K_{\\max}$.",
    },
    {
      en: "An electron climbing against a voltage $V$ loses kinetic energy $eV$, where $e$ is the elementary charge. If the fastest electron has 1.5 eV of kinetic energy, a retarding voltage of 1.5 V stops it. This is why energies in the [[term:photoelectric-effect|photoelectric effect]] are naturally given in [[term:electron-volt|electron volts]].",
      he: "אלקטרון שמטפס נגד מתח $V$ מאבד אנרגיה קינטית $eV$, כאשר $e$ הוא המטען היסודי. אם לאלקטרון המהיר ביותר יש ⁦1.5 eV⁩ של אנרגיה קינטית, מתח מעכב של ⁦1.5 V⁩ עוצר אותו. לכן אנרגיות ב[[term:photoelectric-effect|אפקט הפוטואלקטרי]] ניתנות באופן טבעי ב[[term:electron-volt|אלקטרון־וולט]].",
    },
    {
      scene: "StoppingVoltageScene",
      caption: {
        en: "Stopping voltage against frequency: one straight line per metal. Every line has the slope h/e, about 4.14 × 10⁻¹⁵ volts per hertz. Each meets the frequency axis at its metal's threshold. Set ν = 13 × 10¹⁴ Hz and compare caesium with copper: they differ by 2.51 V, the difference in their work functions.",
        he: "מתח העצירה כפונקציה של התדירות: קו ישר אחד לכל מתכת. לכל קו השיפוע ⁦h/e⁩, כ־⁦4.14 × 10⁻¹⁵⁩ וולט להרץ. כל אחד פוגש את ציר התדירות בסף של המתכת שלו. כוונו ⁦ν = 13 × 10¹⁴ Hz⁩ והשוו צזיום לנחושת: הם נבדלים ב־⁦2.51 V⁩, ההפרש בין פונקציות העבודה שלהם.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How it is measured", he: "איך מודדים אותו" },
      blocks: [
        {
          en: "Light falls on a metal cathode in a vacuum tube, and electrons fly to a second electrode, the collector. Make the collector negative with respect to the cathode and the electrons have to climb. Slow ones turn back first; as the voltage grows, fewer and fewer reach the collector, until at $V_s$ none do.",
          he: "אור נופל על קתודת מתכת בשפופרת ריק, ואלקטרונים עפים לאלקטרודה שנייה, האספן. הפכו את האספן לשלילי ביחס לקתודה, והאלקטרונים צריכים לטפס. האיטיים חוזרים ראשונים; ככל שהמתח גדל, פחות ופחות מגיעים לאספן, עד שב־$V_s$ אף אחד אינו מגיע.",
        },
        {
          scene: "PhotoelectricBenchScene",
          caption: {
            en: "A phototube with an adjustable collector voltage. Set a negative voltage and watch the fastest electrons turn back short of the collector. Choose sodium at 7.5 × 10¹⁴ Hz and set V to −0.35 V: the current falls to zero. Now change the intensity: the stopping voltage does not move.",
            he: "שפופרת פוטואלקטרית עם מתח אספן מתכוונן. כוונו מתח שלילי וצפו באלקטרונים המהירים ביותר חוזרים לפני האספן. בחרו בנתרן ב־⁦7.5 × 10¹⁴ Hz⁩ וכוונו את ⁦V⁩ ל־⁦−0.35 V⁩: הזרם יורד לאפס. עכשיו שנו את העוצמה: מתח העצירה אינו זז.",
          },
        },
        {
          en: "Strictly the sign convention is a choice. The collector sits at $-V_s$ relative to the cathode, and $V_s$ itself is quoted as a positive number. [[person:philipp-lenard|Philipp Lenard]] introduced this retarding-field method in 1902.",
          he: "למען הדיוק, מוסכמת הסימן היא בחירה. האספן נמצא ב־$-V_s$ ביחס לקתודה, ואת $V_s$ עצמו מצטטים כמספר חיובי. [[person:philipp-lenard|פיליפ לנארד]] הציג את שיטת השדה המעכב הזאת ב־1902.",
        },
      ],
    },
    {
      title: { en: "Frequency moves it, brightness does not", he: "התדירות מזיזה אותו, הבהירות לא" },
      blocks: [
        {
          en: "Lenard found that the stopping voltage changes with the kind of light and not with its intensity. On [[person:albert-einstein|Einstein]]'s picture this is immediate. One [[term:photon|photon]] frees one electron and gives it $h\\nu$; the electron spends at least the [[term:work-function|work function]] $\\varphi$ leaving the surface. So $eV_s = h\\nu - \\varphi$, and brightness, the number of photons, does not appear.",
          he: "לנארד מצא שמתח העצירה משתנה עם סוג האור ולא עם העוצמה שלו. בתמונה של [[person:albert-einstein|איינשטיין]] זה מיידי. [[term:photon|פוטון]] אחד משחרר אלקטרון אחד ונותן לו $h\\nu$; האלקטרון מוציא לפחות את [[term:work-function|פונקציית העבודה]] $\\varphi$ ביציאה מהמשטח. לכן $eV_s = h\\nu - \\varphi$, והבהירות, מספר הפוטונים, אינה מופיעה.",
        },
        {
          scene: "PhotocurrentCurvesScene",
          caption: {
            en: "Current against collector voltage: the cutoff is −V_s. Two beams of one frequency and different power share the cutoff and differ only in their plateau. Two beams of one power and different frequency cut off at different voltages. The cutoff is exact; the rise towards the plateau is drawn schematically.",
            he: "הזרם כפונקציה של מתח האספן: הקטעון הוא ⁦−V_s⁩. שתי אלומות באותה תדירות ובהספק שונה חולקות את הקטעון ונבדלות רק ברמה. שתי אלומות באותו הספק ובתדירות שונה נקטעות במתחים שונים. הקטעון מדויק; העלייה לעבר הרמה מצוירת באופן סכמטי.",
          },
        },
        {
          en: "The relation is a straight line in frequency, $V_s = (h/e)\\nu - \\varphi/e$. It starts at the [[term:threshold-frequency|threshold frequency]] $\\nu_0 = \\varphi/h$, where $V_s = 0$, and below that there is no current to stop.",
          he: "הקשר הוא קו ישר בתדירות, $V_s = (h/e)\\nu - \\varphi/e$. הוא מתחיל ב[[term:threshold-frequency|תדירות הסף]] $\\nu_0 = \\varphi/h$, שבה $V_s = 0$, ומתחתיה אין זרם לעצור.",
        },
      ],
    },
    {
      title: { en: "A measurement of Planck's constant", he: "מדידה של קבוע פלאנק" },
      blocks: [
        {
          en: "The slope of the line is $h/e$, the same for every metal. Measure $V_s$ at two frequencies, divide the difference in voltage by the difference in frequency, and you have $h/e$. Knowing $e$, you have the [[term:planck-constant|Planck constant]].",
          he: "השיפוע של הקו הוא $h/e$, זהה לכל מתכת. מדדו את $V_s$ בשתי תדירויות, חלקו את הפרש המתחים בהפרש התדירויות, וקיבלתם את $h/e$. בידיעת $e$, יש לכם את [[term:planck-constant|קבוע פלאנק]].",
        },
        {
          en: "[[person:robert-millikan|Robert Millikan]] did this with the lines of a mercury lamp on sodium and lithium, surfaces he cut fresh inside a vacuum. His 1916 paper was titled \"A direct photoelectric determination of Planck's h\". He found $h = 6.57 \\times 10^{-34}$ J·s, within one percent of the black-body value, and still called Einstein's light quanta untenable. The experiment is told in full on the [[/quantum/the-photoelectric-effect|photoelectric effect topic]].",
          he: "[[person:robert-millikan|רוברט מיליקן]] עשה זאת עם הקווים של מנורת כספית על נתרן וליתיום, משטחים שחתך טריים בתוך ריק. המאמר שלו מ־1916 נקרא ״קביעה פוטואלקטרית ישירה של ה־h של פלאנק״. הוא מצא $h = 6.57 \\times 10^{-34}$ J·s, בטווח של אחוז אחד מהערך של הגוף השחור, ועדיין כינה את קוונטי האור של איינשטיין בלתי ניתנים להחזקה. הניסוי מסופר במלואו ב[[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]].",
        },
      ],
    },
    {
      title: { en: "The corrections in a real tube", he: "התיקונים בשפופרת אמיתית" },
      blocks: [
        {
          en: "**Contact potential.** The cathode and collector are usually different metals. Where they are joined through the circuit their Fermi levels line up, and a voltage equal to the difference of their work functions divided by $e$ appears between their surfaces, up to a volt or so. It shifts every reading by the same amount. The slope survives; the intercept does not give $\\varphi$ of the cathode until it is corrected.",
          he: "**פוטנציאל מגע.** הקתודה והאספן הם בדרך כלל ממתכות שונות. כשהם מחוברים דרך המעגל רמות פרמי שלהם מתיישרות, ומתח השווה להפרש בין פונקציות העבודה שלהם חלקי $e$ מופיע בין המשטחים, עד כוולט בערך. הוא מזיז כל קריאה באותה כמות. השיפוע שורד; החיתוך אינו נותן את $\\varphi$ של הקתודה עד שמתקנים אותו.",
        },
        {
          en: "**A soft foot.** Electrons leave from a range of depths and starting energies, and at room temperature a few sit slightly above the Fermi level. The current therefore fades into zero gradually instead of dropping sharply. In practice $V_s$ is found by extrapolating the curve, and Millikan spent much of his paper on how to do that consistently.",
          he: "**כף רגל רכה.** אלקטרונים יוצאים מטווח של עומקים ואנרגיות התחלה, ובטמפרטורת החדר כמה נמצאים מעט מעל רמת פרמי. לכן הזרם דועך לאפס בהדרגה במקום לצנוח בחדות. בפועל מוצאים את $V_s$ בהחצנה של העקומה, ומיליקן הקדיש חלק גדול מהמאמר שלו לדרך לעשות זאת בעקביות.",
        },
        {
          en: "**Stray light.** Light scattered onto the collector can free electrons from it too, and they flow the other way, so the current can dip below zero before the true cutoff. Careful experiments keep light off the collector.",
          he: "**אור תועה.** אור שמתפזר אל האספן יכול לשחרר גם ממנו אלקטרונים, והם זורמים בכיוון ההפוך, כך שהזרם יכול לרדת מתחת לאפס לפני הקטעון האמיתי. ניסויים זהירים מרחיקים את האור מהאספן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "e\\,V_s = K_{\\max}",
      text: {
        en: "The stopping voltage measures the kinetic energy of the fastest electrons. With K_max in eV, V_s in volts is the same number.",
        he: "מתח העצירה מודד את האנרגיה הקינטית של האלקטרונים המהירים ביותר. עם ⁦K_max⁩ ב־⁦eV⁩, ‏⁦V_s⁩ בוולט הוא אותו מספר.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "e\\,V_s = h\\nu - \\varphi",
      text: {
        en: "Einstein's equation written for the stopping voltage. ν is the frequency of the light, φ the work function of the cathode.",
        he: "המשוואה של איינשטיין כתובה עבור מתח העצירה. ⁦ν⁩ היא תדירות האור, ⁦φ⁩ פונקציית העבודה של הקתודה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "V_s = \\frac{h}{e}\\,\\nu - \\frac{\\varphi}{e}",
      text: {
        en: "The same as a straight line in ν: slope h/e ≈ 4.136 × 10⁻¹⁵ V·s, intercept −φ/e on the voltage axis.",
        he: "אותו דבר כקו ישר ב־⁦ν⁩: שיפוע ⁦h/e ≈ 4.136 × 10⁻¹⁵ V·s⁩, חיתוך ⁦−φ/e⁩ בציר המתח.",
      },
    },
    {
      tex: "\\frac{h}{e} = \\frac{V_{s,2} - V_{s,1}}{\\nu_2 - \\nu_1}",
      text: {
        en: "Planck's constant from two measurements. The work function and any contact potential cancel in the difference.",
        he: "קבוע פלאנק משתי מדידות. פונקציית העבודה וכל פוטנציאל מגע מתבטלים בהפרש.",
      },
    },
    {
      tex: "v_{\\max} = \\sqrt{\\frac{2\\,e\\,V_s}{m_e}}",
      text: {
        en: "Speed of the fastest electrons as they leave the cathode, valid while it is much smaller than c. A stopping voltage of 1 V means about 593 km/s.",
        he: "מהירות האלקטרונים המהירים ביותר כשהם עוזבים את הקתודה, תקפה כל עוד היא קטנה בהרבה מ־⁦c⁩. מתח עצירה של ⁦1 V⁩ פירושו כ־⁦593 km/s⁩.",
      },
    },
  ],
  table: {
    title: { en: "Stopping voltages for the lines of a mercury lamp", he: "מתחי עצירה לקווים של מנורת כספית" },
    intro: {
      en: "V_s = (hc/λ − φ)/e in volts, with hc = 1239.84 eV·nm and CRC work functions for clean polycrystalline surfaces. A dash means the line is below threshold. Mercury lines are air wavelengths; the difference from vacuum changes no figure shown.",
      he: "⁦V_s = (hc/λ − φ)/e⁩ בוולט, עם ⁦hc = 1239.84 eV·nm⁩ ופונקציות העבודה של CRC למשטחים רב־גבישיים נקיים. קו מפריד פירושו שהקו מתחת לסף. קווי הכספית הם אורכי גל באוויר; ההבדל מהריק אינו משנה אף מספר המוצג.",
    },
    header: [
      { en: "Mercury line", he: "קו כספית" },
      { en: "Frequency (10¹⁴ Hz)", he: "תדירות ⁦(10¹⁴ Hz)⁩" },
      { en: "Caesium, φ = 2.14 eV", he: "צזיום, ⁦φ = 2.14 eV⁩" },
      { en: "Potassium, φ = 2.30 eV", he: "אשלגן, ⁦φ = 2.30 eV⁩" },
      { en: "Sodium, φ = 2.75 eV", he: "נתרן, ⁦φ = 2.75 eV⁩" },
      { en: "Zinc, φ = 3.63 eV", he: "אבץ, ⁦φ = 3.63 eV⁩" },
    ],
    rows: [
      ["546.1 nm", "5.49", "0.13 V", "—", "—", "—"],
      ["435.8 nm", "6.88", "0.70 V", "0.54 V", "0.09 V", "—"],
      ["404.7 nm", "7.41", "0.92 V", "0.76 V", "0.31 V", "—"],
      ["365.0 nm", "8.21", "1.26 V", "1.10 V", "0.65 V", "—"],
      ["253.7 nm", "11.82", "2.75 V", "2.59 V", "2.14 V", "1.26 V"],
    ],
  },
  timeline: [
    {
      year: "1902",
      title: { en: "Lenard's retarding field", he: "השדה המעכב של לנארד" },
      text: {
        en: "[[person:philipp-lenard|Lenard]] measures photoelectron energies by the voltage needed to stop them and finds that it does not depend on the intensity of the light.",
        he: "[[person:philipp-lenard|לנארד]] מודד את האנרגיות של פוטואלקטרונים לפי המתח הדרוש לעצור אותם ומוצא שהוא אינו תלוי בעוצמת האור.",
      },
    },
    {
      year: "1905",
      title: { en: "A prediction", he: "תחזית" },
      text: {
        en: "[[person:albert-einstein|Einstein]]'s light-quantum paper implies that the stopping voltage rises in a straight line with frequency, with a slope fixed by Planck's constant.",
        he: "מהמאמר של [[person:albert-einstein|איינשטיין]] על קוונטי האור נובע שמתח העצירה עולה בקו ישר עם התדירות, בשיפוע שנקבע על ידי קבוע פלאנק.",
      },
    },
    {
      year: "1912",
      title: { en: "First tests of the line", he: "בדיקות ראשונות של הקו" },
      text: {
        en: "Owen Richardson and Karl Compton, and separately Arthur Hughes, find stopping energies rising roughly in a straight line with frequency, but with too much scatter to pin down the slope.",
        he: "אוון ריצ׳רדסון וקרל קומפטון, ובנפרד ארתור יוז, מוצאים אנרגיות עצירה שעולות בערך בקו ישר עם התדירות, אבל עם פיזור גדול מכדי לקבוע את השיפוע.",
      },
    },
    {
      year: "1916",
      title: { en: "Millikan's measurement", he: "המדידה של מיליקן" },
      text: {
        en: "[[person:robert-millikan|Millikan]] publishes straight lines for sodium and lithium and a value of h within one percent of Planck's.",
        he: "[[person:robert-millikan|מיליקן]] מפרסם קווים ישרים לנתרן ולליתיום וערך של ⁦h⁩ בטווח של אחוז אחד מזה של פלאנק.",
      },
    },
    {
      year: "1923",
      title: { en: "Millikan's Nobel Prize", he: "פרס הנובל של מיליקן" },
      text: {
        en: "Millikan receives the Nobel Prize in Physics for his work on the elementary charge and on the photoelectric effect.",
        he: "מיליקן מקבל את פרס נובל לפיזיקה על עבודתו על המטען היסודי ועל האפקט הפוטואלקטרי.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does the stopping voltage tell you?", he: "מה מתח העצירה אומר לך?" },
      answer: {
        en: "The kinetic energy of the fastest electrons freed by the light. A stopping voltage of 0.8 V means the fastest electrons left with 0.8 eV.",
        he: "את האנרגיה הקינטית של האלקטרונים המהירים ביותר שהאור שחרר. מתח עצירה של ⁦0.8 V⁩ פירושו שהאלקטרונים המהירים ביותר יצאו עם ⁦0.8 eV⁩.",
      },
    },
    {
      question: { en: "Why does the stopping voltage not depend on intensity?", he: "מדוע מתח העצירה אינו תלוי בעוצמה?" },
      answer: {
        en: "Each electron is freed by one photon, and every photon in the beam has the same energy hν. More intense light means more photons and more electrons, but the fastest electron still has hν − φ, so the voltage needed to stop it is unchanged.",
        he: "כל אלקטרון משוחרר על ידי פוטון אחד, ולכל פוטון באלומה אותה אנרגיה ⁦hν⁩. אור עז יותר פירושו יותר פוטונים ויותר אלקטרונים, אבל לאלקטרון המהיר ביותר עדיין יש ⁦hν − φ⁩, ולכן המתח הדרוש לעצור אותו אינו משתנה.",
      },
    },
    {
      question: { en: "Is stopping potential the same as stopping voltage?", he: "האם פוטנציאל עצירה זהה למתח עצירה?" },
      answer: {
        en: "Yes. Both names mean the potential difference between collector and cathode at which the photocurrent just reaches zero.",
        he: "כן. שני השמות מציינים את הפרש הפוטנציאלים בין האספן לקתודה שבו הזרם הפוטואלקטרי בדיוק מגיע לאפס.",
      },
    },
    {
      question: { en: "How do you find Planck's constant from stopping voltage?", he: "איך מוצאים את קבוע פלאנק ממתח העצירה?" },
      answer: {
        en: "Measure the stopping voltage at several frequencies and plot it against frequency. The slope of the straight line is h/e. Multiply by the elementary charge, 1.602 × 10⁻¹⁹ C, to get h.",
        he: "מודדים את מתח העצירה בכמה תדירויות ומשרטטים אותו כפונקציה של התדירות. השיפוע של הקו הישר הוא ⁦h/e⁩. מכפילים במטען היסודי, ⁦1.602 × 10⁻¹⁹ C⁩, כדי לקבל את ⁦h⁩.",
      },
    },
  ],
  related: [
    "photoelectric-effect",
    "work-function",
    "threshold-frequency",
    "planck-constant",
    "electron-volt",
    "photon",
  ],
  links: [
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.7.355",
      label: { en: "Millikan: a direct photoelectric determination of Planck's h (1916)", he: "מיליקן: קביעה פוטואלקטרית ישירה של ה־h של פלאנק (1916)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1923/millikan/facts/",
      label: { en: "Robert Millikan, Nobel Prize in Physics 1923", he: "רוברט מיליקן, פרס נובל לפיזיקה 1923" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1905/lenard/facts/",
      label: { en: "Philipp Lenard, Nobel Prize in Physics 1905", he: "פיליפ לנארד, פרס נובל לפיזיקה 1905" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      label: { en: "The photoelectric effect, with the stopping potential", he: "האפקט הפוטואלקטרי, עם פוטנציאל העצירה" },
      publisher: "OpenStax",
    },
    {
      url: "https://physics.nist.gov/cuu/Constants/",
      label: { en: "CODATA values of h and e", he: "ערכי CODATA של ⁦h⁩ ושל ⁦e⁩" },
      publisher: "NIST",
    },
  ],
};
