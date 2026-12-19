import type { TermArticle } from "./types";

export const photoelectricEffect: TermArticle = {
  seo: {
    title: {
      en: "Photoelectric Effect: Definition, Equation and Threshold",
      he: "האפקט הפוטואלקטרי: הגדרה, משוואה וסף",
    },
    description: {
      en: "What the photoelectric effect is, why brighter light frees more electrons but not faster ones, Einstein's equation K = hν − φ, and where it is used.",
      he: "מהו האפקט הפוטואלקטרי, מדוע אור בהיר יותר משחרר יותר אלקטרונים אבל לא מהירים יותר, המשוואה של איינשטיין ⁦K = hν − φ⁩, והיכן משתמשים בו.",
    },
  },
  definition: [
    {
      en: "The photoelectric effect is the release of electrons from a material, usually a metal, when light falls on it. The energy of the fastest electrons depends on the frequency of the light and not on its brightness, and below a certain frequency no electrons come out at all.",
      he: "האפקט הפוטואלקטרי הוא שחרור אלקטרונים מחומר, בדרך כלל מתכת, כשאור נופל עליו. האנרגיה של האלקטרונים המהירים ביותר תלויה בתדירות האור ולא בבהירות שלו, ומתחת לתדירות מסוימת לא יוצאים אלקטרונים כלל.",
    },
    {
      en: "[[person:albert-einstein|Albert Einstein]] explained it in 1905. Light gives up its energy in portions $h\\nu$, each taken whole by one electron. To escape, the electron must spend at least the [[term:work-function|work function]] $\\varphi$ of the surface, so the fastest leave with $K_{\\max} = h\\nu - \\varphi$. Brighter light means more portions and more electrons, never bigger portions.",
      he: "[[person:albert-einstein|אלברט איינשטיין]] הסביר אותו ב־1905. האור מוסר את האנרגיה שלו במנות $h\\nu$, שכל אחת מהן נלקחת בשלמותה על ידי אלקטרון אחד. כדי להימלט, האלקטרון צריך להוציא לפחות את [[term:work-function|פונקציית העבודה]] $\\varphi$ של המשטח, ולכן המהירים ביותר עוזבים עם $K_{\\max} = h\\nu - \\varphi$. אור בהיר יותר פירושו יותר מנות ויותר אלקטרונים, אף פעם לא מנות גדולות יותר.",
    },
    {
      scene: "PhotoelectricBenchScene",
      caption: {
        en: "A phototube: light on a metal cathode, electrons to a collector. Raise the intensity and the current grows while the largest kinetic energy stays the same. Raise the frequency and the electrons get faster. Choose sodium and a frequency below 6.65 × 10¹⁴ Hz and nothing comes out at any intensity.",
        he: "שפופרת פוטואלקטרית: אור על קתודת מתכת, אלקטרונים אל אספן. העלו את העוצמה והזרם גדל בעוד האנרגיה הקינטית הגדולה ביותר נשארת זהה. העלו את התדירות והאלקטרונים נעשים מהירים יותר. בחרו בנתרן ובתדירות מתחת ל־⁦6.65 × 10¹⁴ Hz⁩ ושום דבר אינו יוצא בשום עוצמה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Four laws from the laboratory", he: "ארבעה חוקים מהמעבדה" },
      blocks: [
        {
          en: "By about 1902, mostly through the measurements of [[person:philipp-lenard|Philipp Lenard]], the effect had a clear pattern. Each of its four rules can be checked with a phototube and a lamp.",
          he: "עד 1902 בערך, בעיקר בזכות המדידות של [[person:philipp-lenard|פיליפ לנארד]], לאפקט היה דפוס ברור. אפשר לבדוק כל אחד מארבעת הכללים שלו עם שפופרת פוטואלקטרית ומנורה.",
        },
        {
          en: "**A threshold.** Every surface has a lowest frequency, the [[term:threshold-frequency|threshold frequency]] $\\nu_0$, below which no electrons leave, however bright the light. **Energy set by frequency.** The largest kinetic energy of the electrons rises in a straight line with $\\nu$ and does not change with intensity. **Number set by intensity.** The current is proportional to the brightness. **No delay.** Emission starts the moment the light arrives, even in very dim light.",
          he: "**סף.** לכל משטח יש תדירות נמוכה ביותר, [[term:threshold-frequency|תדירות הסף]] $\\nu_0$, שמתחתיה אלקטרונים אינם יוצאים, בהיר ככל שיהיה האור. **אנרגיה שנקבעת לפי התדירות.** האנרגיה הקינטית הגדולה ביותר של האלקטרונים עולה בקו ישר עם $\\nu$ ואינה משתנה עם העוצמה. **מספר שנקבע לפי העוצמה.** הזרם יחסי לבהירות. **בלי השהיה.** הפליטה מתחילה ברגע שהאור מגיע, אפילו באור עמום מאוד.",
        },
        {
          en: "The energy of the fastest electrons is measured with a voltage. Make the collector negative and the electrons have to climb a hill of potential energy; at the [[term:stopping-voltage|stopping voltage]] $V_s$ even the fastest are turned back, and $eV_s = K_{\\max}$.",
          he: "האנרגיה של האלקטרונים המהירים ביותר נמדדת במתח. הפכו את האספן לשלילי והאלקטרונים צריכים לטפס על גבעה של אנרגיה פוטנציאלית; ב[[term:stopping-voltage|מתח העצירה]] $V_s$ אפילו המהירים ביותר מוחזרים, ו־$eV_s = K_{\\max}$.",
        },
      ],
    },
    {
      title: { en: "Why a wave could not explain it", he: "מדוע גל לא יכול היה להסביר אותו" },
      blocks: [
        {
          en: "In classical theory light is a wave whose energy is spread evenly over its front and grows with its intensity. A brighter wave should shake electrons harder and throw them out faster. A wave of any frequency, made bright enough or left on long enough, should free electrons. Neither happens.",
          he: "בתאוריה הקלאסית האור הוא גל שהאנרגיה שלו פרושה באופן שווה על החזית שלו וגדלה עם העוצמה. גל בהיר יותר אמור לטלטל אלקטרונים חזק יותר ולזרוק אותם מהר יותר. גל בכל תדירות, שהפכו אותו לבהיר מספיק או השאירו אותו דלוק מספיק זמן, אמור לשחרר אלקטרונים. אף אחד מאלה אינו קורה.",
        },
        {
          en: "The timing was just as awkward. Spread 0.01 W/m² of light evenly over a surface, and a patch the size of an atom, 0.1 nm across, collects $10^{-22}$ W. Gathering the 2.75 eV needed to free an electron from sodium would take more than an hour. In 1928 Ernest Lawrence and Jesse Beams found that emission begins within a few billionths of a second.",
          he: "גם התזמון היה בעייתי באותה מידה. פרשו ⁦0.01 W/m²⁩ של אור באופן שווה על משטח, וחלקה בגודל של אטום, ⁦0.1 nm⁩ רוחב, אוספת $10^{-22}$ W. איסוף ⁦2.75 eV⁩ הדרושים לשחרור אלקטרון מנתרן היה לוקח יותר משעה. ב־1928 מצאו ארנסט לורנס וג׳סי בימס שהפליטה מתחילה בתוך כמה מיליארדיות שנייה.",
        },
        {
          en: "Einstein's portions remove all three problems at once. One portion goes to one electron and portions do not add up, so a threshold appears at $h\\nu_0 = \\varphi$. The fastest electron gets $h\\nu - \\varphi$, a number that knows nothing about intensity. And an electron that absorbs a portion leaves at once.",
          he: "המנות של איינשטיין מסלקות את שלוש הבעיות בבת אחת. מנה אחת הולכת לאלקטרון אחד ומנות אינן מצטברות, ולכן מופיע סף ב־$h\\nu_0 = \\varphi$. האלקטרון המהיר ביותר מקבל $h\\nu - \\varphi$, מספר שאינו יודע דבר על העוצמה. ואלקטרון שבולע מנה עוזב מיד.",
        },
      ],
    },
    {
      title: { en: "Current against voltage", he: "זרם כפונקציה של מתח" },
      blocks: [
        {
          en: "The full curve of a phototube shows both kinds of \"more\". At large positive collector voltage every freed electron is collected and the current levels off at the saturation current, set by the number of photons per second. At negative voltage the slow electrons are turned back first, and the current falls to zero at $-V_s$.",
          he: "העקומה המלאה של שפופרת פוטואלקטרית מראה את שני סוגי ה״יותר״. במתח אספן חיובי גדול כל אלקטרון משוחרר נאסף והזרם מתייצב על זרם הרוויה, שנקבע לפי מספר הפוטונים בשנייה. במתח שלילי האלקטרונים האיטיים מוחזרים ראשונים, והזרם יורד לאפס ב־$-V_s$.",
        },
        {
          scene: "PhotocurrentCurvesScene",
          caption: {
            en: "Photocurrent against collector voltage for two beams on sodium. With the same frequency and different powers, the plateaus differ and the cutoff is shared. With the same power and different frequencies, the higher frequency cuts off at a more negative voltage and has the lower plateau, since fewer, larger quanta arrive each second. The cutoffs are exact; the rise between is schematic.",
            he: "הזרם הפוטואלקטרי כפונקציה של מתח האספן לשתי אלומות על נתרן. באותה תדירות ובהספקים שונים, הרמות שונות והקטעון משותף. באותו הספק ובתדירויות שונות, התדירות הגבוהה נקטעת במתח שלילי יותר ויש לה הרמה הנמוכה יותר, כי מגיעים בכל שנייה פחות קוונטים וגדולים יותר. הקטעונים מדויקים; העלייה ביניהם סכמטית.",
          },
        },
        {
          en: "If the beam has power $P$, it delivers $P/h\\nu$ photons a second. If a fraction $\\eta$ of them, the *quantum efficiency*, each yield one collected electron, the saturation current is $\\eta e P/h\\nu$. For 1 mW of light at 400 nm and $\\eta = 10\\%$ that is about 32 µA.",
          he: "אם לאלומה הספק $P$, היא מוסרת $P/h\\nu$ פוטונים בשנייה. אם חלק $\\eta$ מהם, *היעילות הקוונטית*, נותנים כל אחד אלקטרון נאסף אחד, זרם הרוויה הוא $\\eta e P/h\\nu$. ל־⁦1 mW⁩ של אור ב־⁦400 nm⁩ ו־$\\eta = 10\\%$ זה כ־⁦32 µA⁩.",
        },
      ],
    },
    {
      title: { en: "Millikan's straight lines", he: "הקווים הישרים של מיליקן" },
      blocks: [
        {
          en: "Einstein's equation makes a prediction that can be tested without any theory of light: the stopping voltage plotted against frequency is a straight line of slope $h/e$, the same for every metal. [[person:robert-millikan|Robert Millikan]] spent about ten years on it, expecting it to fail. He shaved fresh surfaces of sodium, potassium and lithium with a knife inside a vacuum, because a trace of oxide changes the result.",
          he: "המשוואה של איינשטיין נותנת תחזית שאפשר לבדוק בלי שום תאוריה של האור: מתח העצירה כפונקציה של התדירות הוא קו ישר בשיפוע $h/e$, זהה לכל מתכת. [[person:robert-millikan|רוברט מיליקן]] הקדיש לכך כעשר שנים, בציפייה שהיא תיכשל. הוא גילח משטחים טריים של נתרן, אשלגן וליתיום בסכין בתוך ריק, כי עקבה של תחמוצת משנה את התוצאה.",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Stopping voltage against frequency: one straight line per metal. All the lines are parallel, with slope h/e. Each crosses the frequency axis at its own threshold and, extended back, meets the voltage axis at −φ/e. The lines are computed from Einstein's equation with CRC work functions.",
            he: "מתח העצירה כפונקציה של התדירות: קו ישר אחד לכל מתכת. כל הקווים מקבילים, בשיפוע ⁦h/e⁩. כל אחד חוצה את ציר התדירות בסף שלו ובהמשכה לאחור פוגש את ציר המתח ב־⁦−φ/e⁩. הקווים מחושבים מהמשוואה של איינשטיין עם פונקציות העבודה של CRC.",
          },
        },
        {
          en: "In 1916 he reported the lines straight and the slope giving $h = 6.57 \\times 10^{-34}$ J·s, within one percent of the value from [[term:black-body|black-body radiation]]. In the same paper he called Einstein's light quanta untenable. The full story is on the [[/quantum/the-photoelectric-effect|photoelectric effect topic]].",
          he: "ב־1916 דיווח שהקווים ישרים ושהשיפוע נותן $h = 6.57 \\times 10^{-34}$ J·s, בטווח של אחוז אחד מהערך של [[term:black-body|קרינת גוף שחור]]. באותו מאמר כינה את קוונטי האור של איינשטיין בלתי ניתנים להחזקה. הסיפור המלא נמצא ב[[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]].",
        },
      ],
    },
    {
      title: { en: "What it proves, and what it does not", he: "מה הוא מוכיח, ומה לא" },
      blocks: [
        {
          en: "For a century the effect has been taught as the proof that light is made of [[term:photon|photons]]. It is not quite that. In 1969 Willis Lamb and Marlan Scully showed that classical light acting on electrons described by quantum mechanics gives the threshold, the equation $K_{\\max} = h\\nu - \\varphi$, a current proportional to intensity and emission without delay. What the effect does prove is that light and matter trade energy in amounts $h\\nu$, with the same $h$ that [[person:max-planck|Planck]] found in black-body radiation.",
          he: "במשך מאה שנה לימדו את האפקט כהוכחה שהאור עשוי מ[[term:photon|פוטונים]]. זה לא בדיוק כך. ב־1969 הראו ויליס לאמב ומרלן סקאלי שאור קלאסי הפועל על אלקטרונים המתוארים במכניקת הקוונטים נותן את הסף, את המשוואה $K_{\\max} = h\\nu - \\varphi$, זרם יחסי לעוצמה ופליטה בלי השהיה. מה שהאפקט כן מוכיח הוא שאור וחומר מחליפים אנרגיה בכמויות $h\\nu$, עם אותו $h$ ש[[person:max-planck|פלאנק]] מצא בקרינת גוף שחור.",
        },
        {
          en: "The light quantum itself was settled by other experiments: Compton's collisions of X-rays with electrons in 1923 and the antibunching of photons from single atoms in 1977.",
          he: "קוונט האור עצמו הוכרע בניסויים אחרים: ההתנגשויות של קומפטון בין קרני רנטגן לאלקטרונים ב־1923 ואנטי־ההתקבצות של פוטונים מאטומים בודדים ב־1977.",
        },
      ],
    },
    {
      title: { en: "Where it is used", he: "היכן משתמשים בו" },
      blocks: [
        {
          en: "**Photomultiplier tubes** turn single photons into measurable pulses. A photocathode of alkali compounds, with a low work function, frees one electron, and a chain of electrodes multiplies it into millions. Super-Kamiokande, the neutrino detector in Japan, is lined with about eleven thousand of them.",
          he: "**שפופרות מכפילות־אור** הופכות פוטונים בודדים לפולסים מדידים. פוטוקתודה של תרכובות אלקליות, עם פונקציית עבודה נמוכה, משחררת אלקטרון אחד, ושרשרת של אלקטרודות מכפילה אותו למיליונים. סופר־קמיוקנדה, גלאי הנייטרינו ביפן, מרופד בכאחד־עשר אלף מהן.",
        },
        {
          en: "**Photoelectron spectroscopy** runs Einstein's equation backwards. Shine light of known $h\\nu$, measure the kinetic energy of the electrons, and the difference tells how tightly each was bound. Kai Siegbahn shared the 1981 Nobel Prize for making it precise enough to identify elements and their chemical state.",
          he: "**ספקטרוסקופיה פוטואלקטרונית** מריצה את המשוואה של איינשטיין לאחור. מאירים באור עם $h\\nu$ ידוע, מודדים את האנרגיה הקינטית של האלקטרונים, וההפרש אומר כמה חזק כל אחד היה קשור. קאי סיגבאן חלק את פרס נובל לשנת 1981 על כך שהפך אותה למדויקת מספיק לזיהוי יסודות ומצבם הכימי.",
        },
        {
          en: "**Camera sensors and solar cells** use the *internal* photoelectric effect. A photon lifts an electron across the band gap of a semiconductor without taking it out of the material. That is why silicon sensors stop responding beyond about 1100 nm, where one photon no longer has enough energy.",
          he: "**חיישני מצלמה ותאים סולריים** משתמשים באפקט הפוטואלקטרי *הפנימי*. פוטון מרים אלקטרון מעל פער האנרגיה של מוליך למחצה בלי להוציא אותו מהחומר. לכן חיישני סיליקון מפסיקים להגיב מעבר לכ־⁦1100 nm⁩, שם לפוטון אחד כבר אין מספיק אנרגיה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "K_{\\max} = h\\nu - \\varphi",
      text: {
        en: "Einstein's photoelectric equation. hν is the photon energy, φ the work function of the surface, K_max the kinetic energy of the fastest electrons.",
        he: "המשוואה הפוטואלקטרית של איינשטיין. ⁦hν⁩ היא אנרגיית הפוטון, ⁦φ⁩ פונקציית העבודה של המשטח, ⁦K_max⁩ האנרגיה הקינטית של האלקטרונים המהירים ביותר.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "e\\,V_s = K_{\\max}",
      text: {
        en: "How K_max is measured: V_s is the retarding voltage that just stops the fastest electrons, e the elementary charge.",
        he: "איך מודדים את ⁦K_max⁩: ⁦V_s⁩ הוא המתח המעכב שבדיוק עוצר את האלקטרונים המהירים ביותר, ⁦e⁩ המטען היסודי.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "\\nu_0 = \\frac{\\varphi}{h}, \\qquad \\lambda_0 = \\frac{hc}{\\varphi}",
      text: {
        en: "Threshold frequency and threshold wavelength. Light below ν₀, or above λ₀ in wavelength, frees no electrons.",
        he: "תדירות הסף ואורך גל הסף. אור מתחת ל־⁦ν₀⁩, או מעל ⁦λ₀⁩ באורך הגל, אינו משחרר אלקטרונים.",
      },
    },
    {
      tex: "V_s = \\frac{h}{e}\\,\\nu - \\frac{\\varphi}{e}",
      text: {
        en: "Stopping voltage as a straight line in frequency. The slope h/e ≈ 4.14 × 10⁻¹⁵ V·s is the same for every metal.",
        he: "מתח העצירה כקו ישר בתדירות. השיפוע ⁦h/e ≈ 4.14 × 10⁻¹⁵ V·s⁩ זהה לכל מתכת.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "I_{\\text{sat}} = \\eta\\,e\\,\\frac{P}{h\\nu}",
      text: {
        en: "Saturation current from a beam of power P. η is the quantum efficiency, the fraction of photons that yield a collected electron.",
        he: "זרם הרוויה מאלומה בהספק ⁦P⁩. ⁦η⁩ היא היעילות הקוונטית, החלק מהפוטונים שנותן אלקטרון נאסף.",
      },
    },
  ],
  table: {
    title: { en: "Which light frees electrons from which metal", he: "איזה אור משחרר אלקטרונים מאיזו מתכת" },
    intro: {
      en: "Largest kinetic energy hν − φ in eV, with hc = 1239.84 eV·nm and CRC work functions for clean polycrystalline surfaces. A dash means the photon is below threshold and no electrons leave.",
      he: "האנרגיה הקינטית הגדולה ביותר ⁦hν − φ⁩ ב־⁦eV⁩, עם ⁦hc = 1239.84 eV·nm⁩ ופונקציות העבודה של CRC למשטחים רב־גבישיים נקיים. קו מפריד פירושו שהפוטון מתחת לסף ואלקטרונים אינם יוצאים.",
    },
    header: [
      { en: "Light", he: "אור" },
      { en: "Photon energy", he: "אנרגיית פוטון" },
      { en: "Caesium, φ = 2.14 eV", he: "צזיום, ⁦φ = 2.14 eV⁩" },
      { en: "Sodium, φ = 2.75 eV", he: "נתרן, ⁦φ = 2.75 eV⁩" },
      { en: "Zinc, φ = 3.63 eV", he: "אבץ, ⁦φ = 3.63 eV⁩" },
      { en: "Copper, φ = 4.65 eV", he: "נחושת, ⁦φ = 4.65 eV⁩" },
    ],
    rows: [
      [{ en: "Red laser, 650 nm", he: "לייזר אדום, ⁦650 nm⁩" }, "1.91 eV", "—", "—", "—", "—"],
      [{ en: "Green laser, 532 nm", he: "לייזר ירוק, ⁦532 nm⁩" }, "2.33 eV", "0.19", "—", "—", "—"],
      [{ en: "Violet laser, 405 nm", he: "לייזר סגול, ⁦405 nm⁩" }, "3.06 eV", "0.92", "0.31", "—", "—"],
      [{ en: "Mercury line, 365.0 nm", he: "קו כספית, ⁦365.0 nm⁩" }, "3.40 eV", "1.26", "0.65", "—", "—"],
      [{ en: "Mercury line, 253.7 nm", he: "קו כספית, ⁦253.7 nm⁩" }, "4.89 eV", "2.75", "2.14", "1.26", "0.24"],
    ],
  },
  timeline: [
    {
      year: "1887",
      title: { en: "Hertz's sparks", he: "הניצוצות של הרץ" },
      text: {
        en: "[[person:heinrich-hertz|Heinrich Hertz]] notices that ultraviolet light makes a spark jump more easily across a gap. Glass in the way stops the effect; quartz does not.",
        he: "[[person:heinrich-hertz|היינריך הרץ]] מבחין שאור על־סגול גורם לניצוץ לקפוץ ביתר קלות על פני מרווח. זכוכית בדרך עוצרת את האפקט; קוורץ לא.",
      },
    },
    {
      year: "1888",
      title: { en: "Light carries charge away", he: "האור נושא מטען החוצה" },
      text: {
        en: "Wilhelm Hallwachs shows that a negatively charged zinc plate lit with ultraviolet loses its charge, and a positively charged one keeps it.",
        he: "וילהלם הלוואקס מראה שלוח אבץ טעון שלילית המואר באור על־סגול מאבד את המטען שלו, ולוח טעון חיובית שומר עליו.",
      },
    },
    {
      year: "1899",
      title: { en: "The particles are electrons", he: "החלקיקים הם אלקטרונים" },
      text: {
        en: "J. J. Thomson measures the charge-to-mass ratio of what the light releases and finds the same particles as in cathode rays.",
        he: "ג׳ ג׳ תומסון מודד את יחס המטען למסה של מה שהאור משחרר ומוצא את אותם חלקיקים כמו בקרני הקתודה.",
      },
    },
    {
      year: "1902",
      title: { en: "Lenard's puzzle", he: "החידה של לנארד" },
      text: {
        en: "[[person:philipp-lenard|Philipp Lenard]] finds that the energy of the fastest electrons does not depend on the intensity of the light, only on its kind.",
        he: "[[person:philipp-lenard|פיליפ לנארד]] מוצא שהאנרגיה של האלקטרונים המהירים ביותר אינה תלויה בעוצמת האור, רק בסוג שלו.",
      },
    },
    {
      year: "1905",
      title: { en: "Einstein's equation", he: "המשוואה של איינשטיין" },
      text: {
        en: "[[person:albert-einstein|Einstein]] proposes that light gives up energy in quanta hν and predicts the straight-line law for the electrons' energy.",
        he: "[[person:albert-einstein|איינשטיין]] מציע שהאור מוסר אנרגיה בקוונטים ⁦hν⁩ וחוזה את חוק הקו הישר לאנרגיה של האלקטרונים.",
      },
    },
    {
      year: "1916",
      title: { en: "Millikan confirms it", he: "מיליקן מאשר" },
      text: {
        en: "[[person:robert-millikan|Millikan]] publishes straight lines of slope h/e for sodium and lithium and a value of h within one percent of Planck's.",
        he: "[[person:robert-millikan|מיליקן]] מפרסם קווים ישרים בשיפוע ⁦h/e⁩ לנתרן ולליתיום וערך של ⁦h⁩ בטווח של אחוז אחד מזה של פלאנק.",
      },
    },
    {
      year: "1922",
      title: { en: "The Nobel Prize", he: "פרס הנובל" },
      text: {
        en: "Einstein receives the 1921 prize, awarded a year late, \"especially for his discovery of the law of the photoelectric effect\". Millikan's prize follows in 1923.",
        he: "איינשטיין מקבל את הפרס לשנת 1921, שהוענק באיחור של שנה, ״במיוחד על גילוי חוק האפקט הפוטואלקטרי״. הפרס של מיליקן בא ב־1923.",
      },
    },
    {
      year: "1964",
      title: { en: "Two photons at once", he: "שני פוטונים בבת אחת" },
      text: {
        en: "Malvin Teich, J. M. Schroeer and George Wolga free electrons from sodium with laser light below the threshold, each electron taking two photons together.",
        he: "מלווין טייך, ג׳ מ׳ שרואר וג׳ורג׳ וולגה משחררים אלקטרונים מנתרן באור לייזר מתחת לסף, כשכל אלקטרון לוקח שני פוטונים יחד.",
      },
    },
    {
      year: "2010",
      title: { en: "The delay measured", he: "ההשהיה נמדדת" },
      text: {
        en: "Using attosecond pulses, a team led by Ferenc Krausz finds that electrons from two different shells of neon leave about 20 attoseconds apart. The effect is fast, but not instantaneous.",
        he: "בעזרת פולסים של אטו־שניות, צוות בהובלת פרנץ קראוס מוצא שאלקטרונים משתי קליפות שונות של ניאון יוצאים בהפרש של כ־20 אטו־שניות. האפקט מהיר, אבל לא מיידי.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the photoelectric effect in simple terms?", he: "מהו האפקט הפוטואלקטרי במילים פשוטות?" },
      answer: {
        en: "Light knocks electrons out of a metal. Each electron is freed by one photon, so the electrons' energy depends on the colour of the light, not on how bright it is. Brighter light only frees more of them.",
        he: "אור מעיף אלקטרונים ממתכת. כל אלקטרון משוחרר על ידי פוטון אחד, ולכן האנרגיה של האלקטרונים תלויה בצבע האור, לא במידת הבהירות שלו. אור בהיר יותר רק משחרר יותר מהם.",
      },
    },
    {
      question: { en: "Why does brighter light not give faster electrons?", he: "מדוע אור בהיר יותר אינו נותן אלקטרונים מהירים יותר?" },
      answer: {
        en: "Brightness is the number of photons per second, not the energy of each. One electron absorbs one photon, so its energy is set by hν. More photons free more electrons, each with the same largest energy hν − φ.",
        he: "בהירות היא מספר הפוטונים בשנייה, לא האנרגיה של כל אחד. אלקטרון אחד בולע פוטון אחד, ולכן האנרגיה שלו נקבעת לפי ⁦hν⁩. יותר פוטונים משחררים יותר אלקטרונים, כל אחד עם אותה אנרגיה מרבית ⁦hν − φ⁩.",
      },
    },
    {
      question: { en: "Why does red light not work on most metals?", he: "מדוע אור אדום אינו עובד על רוב המתכות?" },
      answer: {
        en: "A red photon at 650 nm carries 1.91 eV, less than the work function of every common metal. Even caesium needs 2.14 eV. Photons do not pool their energy, so no amount of red light frees an electron (except in the intense pulses of lasers, where two photons can be absorbed together).",
        he: "פוטון אדום ב־⁦650 nm⁩ נושא ⁦1.91 eV⁩, פחות מפונקציית העבודה של כל מתכת נפוצה. אפילו צזיום צריך ⁦2.14 eV⁩. פוטונים אינם מאחדים את האנרגיה שלהם, ולכן שום כמות של אור אדום אינה משחררת אלקטרון (חוץ מאשר בפולסים העזים של לייזרים, שבהם אפשר לבלוע שני פוטונים יחד).",
      },
    },
    {
      question: { en: "Did Einstein get the Nobel Prize for relativity?", he: "האם איינשטיין קיבל את פרס נובל על היחסות?" },
      answer: {
        en: "No. The 1921 prize was given \"for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect\". The citation names the equation, not relativity and not the light quantum.",
        he: "לא. הפרס לשנת 1921 ניתן ״על שירותיו לפיזיקה התאורטית, ובמיוחד על גילוי חוק האפקט הפוטואלקטרי״. הנימוק מזכיר את המשוואה, לא את היחסות ולא את קוונט האור.",
      },
    },
    {
      question: { en: "What is the difference between the photoelectric effect and a solar cell?", he: "מה ההבדל בין האפקט הפוטואלקטרי לתא סולרי?" },
      answer: {
        en: "In the photoelectric effect the electron leaves the material. In a solar cell it stays inside: the photon lifts it across the band gap of a semiconductor, and the built-in field of the cell drives it round a circuit. This is called the internal photoelectric effect.",
        he: "באפקט הפוטואלקטרי האלקטרון עוזב את החומר. בתא סולרי הוא נשאר בפנים: הפוטון מרים אותו מעל פער האנרגיה של מוליך למחצה, והשדה המובנה של התא מניע אותו במעגל. זה נקרא האפקט הפוטואלקטרי הפנימי.",
      },
    },
  ],
  related: [
    "photon",
    "work-function",
    "threshold-frequency",
    "stopping-voltage",
    "planck-constant",
    "electron-volt",
    "compton-shift",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
      label: { en: "Albert Einstein, Nobel Prize in Physics 1921, with its citation", he: "אלברט איינשטיין, פרס נובל לפיזיקה 1921, עם הנימוק" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.7.355",
      label: { en: "Millikan: a direct photoelectric determination of Planck's h (1916)", he: "מיליקן: קביעה פוטואלקטרית ישירה של ה־h של פלאנק (1916)" },
      publisher: "Physical Review",
    },
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.32.478",
      label: { en: "Lawrence and Beams: the element of time in the photoelectric effect (1928)", he: "לורנס ובימס: מרכיב הזמן באפקט הפוטואלקטרי (1928)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.science.org/doi/10.1126/science.1189401",
      label: { en: "Schultze et al.: delay in photoemission (2010)", he: "שולצה ועמיתיו: השהיה בפליטה פוטואלקטרית (2010)" },
      publisher: "Science",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1981/siegbahn/facts/",
      label: { en: "Kai Siegbahn, Nobel Prize in Physics 1981: electron spectroscopy", he: "קאי סיגבאן, פרס נובל לפיזיקה 1981: ספקטרוסקופיה אלקטרונית" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      label: { en: "The photoelectric effect, a university textbook chapter", he: "האפקט הפוטואלקטרי, פרק מספר לימוד אוניברסיטאי" },
      publisher: "OpenStax",
    },
  ],
};
