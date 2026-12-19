import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;
const PE = { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" } as const;

export const planckConstant: TermArticle = {
  seo: {
    title: {
      en: "Planck Constant h: Value, Meaning and How It Was Fixed",
      he: "קבוע פלאנק ⁦h⁩: ערך, משמעות ואיך נקבע",
    },
    description: {
      en: "h = 6.62607015 × 10⁻³⁴ J·s exactly. What the Planck constant measures, why it is so small, how Millikan measured it and how it came to define the kilogram.",
      he: "⁦h = 6.62607015 × 10⁻³⁴ J·s⁩ בדיוק. מה קבוע פלאנק מודד, מדוע הוא קטן כל כך, איך מיליקן מדד אותו ואיך הוא בא להגדיר את הקילוגרם.",
    },
  },
  definition: [
    {
      en: "The Planck constant, written $h$, is the constant of nature that links the energy of a quantum of light to its [[term:frequency|frequency]]: $E = h\\nu$. Its value is exactly $6.62607015 \\times 10^{-34}$ J·s, fixed by definition since the revision of the SI on 20 May 2019. It sets the scale at which the world stops looking continuous and starts to come in steps.",
      he: "קבוע פלאנק, המסומן $h$, הוא קבוע הטבע שמקשר את האנרגיה של קוונט אור ל[[term:frequency|תדירות]] שלו: $E = h\\nu$. הערך שלו הוא בדיוק $6.62607015 \\times 10^{-34}$ J·s, קבוע בהגדרה מאז התיקון של ה־SI ב־20 במאי 2019. הוא קובע את קנה המידה שבו העולם מפסיק להיראות רציף ומתחיל לבוא בצעדים.",
    },
    {
      en: "Its unit, the joule-second, is energy multiplied by time, which physicists call *action*. It is also the unit of [[term:angular-momentum|angular momentum]], and $h$ turns up wherever either is counted: in the energy of a [[term:photon|photon]], in the momentum of a photon, $p = h/\\lambda$, and in the sizes of atoms. The reduced Planck constant $\\hbar = h/2\\pi = 1.054571817\\ldots \\times 10^{-34}$ J·s is the same constant written for angular frequencies.",
      he: "היחידה שלו, ג׳אול־שנייה, היא אנרגיה כפול זמן, שפיזיקאים קוראים לה *פעולה*. זו גם היחידה של [[term:angular-momentum|תנע זוויתי]], ו־$h$ מופיע בכל מקום שבו סופרים אחד מהם: באנרגיה של [[term:photon|פוטון]], בתנע של פוטון, $p = h/\\lambda$, ובגדלים של אטומים. קבוע פלאנק המצומצם $\\hbar = h/2\\pi = 1.054571817\\ldots \\times 10^{-34}$ J·s הוא אותו קבוע הכתוב לתדירויות זוויתיות.",
    },
    {
      en: "[[person:max-planck|Max Planck]] introduced it on 14 December 1900 as the size of the *energy elements* $h\\nu$ that made his formula for the light of a hot body come out right. He imagined the energy of material oscillators in the walls of a cavity coming in such steps, not light itself. The figure below shows his assumption: a mode of frequency $\\nu$ may hold only $0, h\\nu, 2h\\nu, \\ldots$",
      he: "[[person:max-planck|מקס פלאנק]] הציג אותו ב־14 בדצמבר 1900 כגודל של *יסודות האנרגיה* $h\\nu$ שגרמו לנוסחה שלו לאור של גוף חם לצאת נכונה. הוא דמיין את האנרגיה של מתנדים חומריים בדפנות של חלל מגיעה בצעדים כאלה, לא את האור עצמו. האיור למטה מראה את ההנחה שלו: אופן בתדירות $\\nu$ יכול להחזיק רק $0, h\\nu, 2h\\nu, \\ldots$",
    },
    {
      scene: "ModeEnergyScene",
      caption: {
        en: "Energy steps of size hν, and what they do to the radiation of a cavity. Where hν is small compared with the thermal energy kT, the steps hardly matter. Where hν is large, a mode almost never gets enough energy for the first step, and the total stays finite. The rungs show the steps at the cutoff.",
        he: "צעדי אנרגיה בגודל ⁦hν⁩, ומה הם עושים לקרינה של חלל. היכן ש־⁦hν⁩ קטן לעומת האנרגיה התרמית ⁦kT⁩, הצעדים כמעט אינם משנים. היכן ש־⁦hν⁩ גדול, אופן כמעט אף פעם אינו מקבל מספיק אנרגיה לצעד הראשון, והסך הכולל נשאר סופי. השלבים מראים את הצעדים בקטעון.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why h is so small", he: "מדוע ⁦h⁩ קטן כל כך" },
      blocks: [
        {
          en: "In everyday units, $h$ is tiny, and that is why everyday life looks continuous. A photon of green light at 500 nm carries $4.0 \\times 10^{-19}$ J, about 2.5 [[term:electron-volt|electronvolts]]. A light source sending out one watt at that wavelength emits $2.5 \\times 10^{18}$ photons every second, far too many for the eye to notice the graininess. A pendulum swinging once a second has energy steps of $6.6 \\times 10^{-34}$ J, unimaginably smaller than any energy it could ever be measured to have.",
          he: "ביחידות יומיומיות, $h$ זעיר, ולכן החיים היומיומיים נראים רציפים. פוטון של אור ירוק ב־⁦500 nm⁩ נושא $4.0 \\times 10^{-19}$ J, כ־2.5 [[term:electron-volt|אלקטרון־וולט]]. מקור אור ששולח ואט אחד באורך הגל הזה פולט $2.5 \\times 10^{18}$ פוטונים בכל שנייה, יותר מדי מכדי שהעין תבחין בגרעיניות. למטוטלת שמתנודדת פעם בשנייה יש צעדי אנרגיה של $6.6 \\times 10^{-34}$ J, קטנים באופן בלתי נתפס מכל אנרגיה שאפשר יהיה למדוד שיש לה.",
        },
        {
          en: "Quantum effects take over where the actions involved are comparable with $h$: electrons in atoms, vibrations of molecules, light counted one photon at a time, matter near [[term:absolute-zero|absolute zero]]. In the hydrogen atom of the [[term:bohr-model|Bohr model]], the angular momentum of the electron is a whole multiple of $\\hbar$, and that alone fixes the size of the atom and the colours of its spectral lines.",
          he: "אפקטים קוונטיים משתלטים היכן שהפעולות המעורבות דומות ל־$h$: אלקטרונים באטומים, תנודות של מולקולות, אור שנספר פוטון אחד בכל פעם, חומר ליד [[term:absolute-zero|האפס המוחלט]]. באטום המימן של [[term:bohr-model|מודל בור]], התנע הזוויתי של האלקטרון הוא כפולה שלמה של $\\hbar$, וזה לבדו קובע את גודל האטום ואת צבעי הקווים הספקטרליים שלו.",
        },
        {
          heading: { en: "Handy combinations", he: "צירופים שימושיים" },
        },
        {
          en: "Two combinations do most of the everyday work. $hc = 1239.84$ eV·nm turns a wavelength in nanometres into a photon energy in electronvolts: divide 1239.84 by the wavelength. And $h/e = 4.135667696 \\times 10^{-15}$ V·s, the Planck constant divided by the charge of the electron, is the slope of the stopping voltage against frequency in the [[term:photoelectric-effect|photoelectric effect]].",
          he: "שני צירופים עושים את רוב העבודה היומיומית. $hc = 1239.84$ eV·nm הופך אורך גל בננומטרים לאנרגיית פוטון באלקטרון־וולט: מחלקים 1239.84 באורך הגל. ו־$h/e = 4.135667696 \\times 10^{-15}$ V·s, קבוע פלאנק חלקי מטען האלקטרון, הוא השיפוע של מתח העצירה כפונקציה של התדירות ב[[term:photoelectric-effect|אפקט הפוטואלקטרי]].",
        },
      ],
    },
    {
      title: { en: "How h was measured", he: "איך ⁦h⁩ נמדד" },
      blocks: [
        {
          en: "Planck got the first value from the spectrum of a hot body. Two measured numbers, the constant of Wien's displacement law and the Stefan–Boltzmann constant, gave him both $h$ and Boltzmann's $k$. He found $h = 6.55 \\times 10^{-34}$ J·s, about 1% below the modern value. The story is on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "פלאנק קיבל את הערך הראשון מהספקטרום של גוף חם. שני מספרים מדודים, הקבוע של חוק ההעתקה של וין וקבוע סטפן–בולצמן, נתנו לו גם את $h$ וגם את $k$ של בולצמן. הוא מצא $h = 6.55 \\times 10^{-34}$ J·s, כ־1% מתחת לערך המודרני. הסיפור נמצא בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
        {
          en: "The first direct measurement came from light knocking electrons out of metal. Einstein predicted in 1905 that the energy needed to stop the fastest electrons rises in a straight line with the frequency of the light, with slope $h/e$ for every metal. [[person:robert-millikan|Robert Millikan]], who doubted Einstein's light quanta, worked on the experiment for years and in 1916 confirmed the straight line, finding $h = 6.57 \\times 10^{-34}$ J·s. The topic page [[/quantum/the-photoelectric-effect|the photoelectric effect]] goes through it.",
          he: "המדידה הישירה הראשונה באה מאור שמעיף אלקטרונים ממתכת. איינשטיין חזה ב־1905 שהאנרגיה הדרושה לעצור את האלקטרונים המהירים ביותר עולה בקו ישר עם תדירות האור, בשיפוע $h/e$ לכל מתכת. [[person:robert-millikan|רוברט מיליקן]], שפקפק בקוונטי האור של איינשטיין, עבד על הניסוי שנים וב־1916 אישר את הקו הישר, ומצא $h = 6.57 \\times 10^{-34}$ J·s. הפרק [[/quantum/the-photoelectric-effect|האפקט הפוטואלקטרי]] עובר עליו.",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Stopping voltage against frequency: the slope of every line is h/e. Each metal starts at its own threshold frequency, but all four lines are parallel, rising by 4.136 × 10⁻¹⁵ V for every hertz. Measuring that slope measures the Planck constant.",
            he: "מתח העצירה כפונקציה של התדירות: השיפוע של כל קו הוא ⁦h/e⁩. כל מתכת מתחילה בתדירות הסף שלה, אבל כל ארבעת הקווים מקבילים, ועולים ב־⁦4.136 × 10⁻¹⁵ V⁩ לכל הרץ. מדידת השיפוע הזה מודדת את קבוע פלאנק.",
          },
        },
        {
          en: "Late twentieth-century measurements used electrical effects that depend on $h$ exactly: the Josephson effect in superconductors and the quantum Hall effect. The most precise came from the watt balance, invented by Bryan Kibble at the National Physical Laboratory in Britain in 1975 and renamed the Kibble balance after his death. It weighs a mass against the force on a current-carrying coil in a magnetic field and expresses the result through $h$. Together with counting the atoms in nearly perfect spheres of silicon-28, Kibble balances pinned $h$ to about 1 part in 100 million by 2017.",
          he: "מדידות מסוף המאה העשרים השתמשו באפקטים חשמליים שתלויים ב־$h$ בדיוק: אפקט ג׳וזפסון במוליכי־על ואפקט הול הקוונטי. המדויקות ביותר באו ממאזן הוואט, שהמציא בריאן קיבל במעבדה הפיזיקלית הלאומית בבריטניה ב־1975 ושנקרא מאזן קיבל אחרי מותו. הוא שוקל מסה מול הכוח על סליל נושא זרם בשדה מגנטי ומבטא את התוצאה דרך $h$. יחד עם ספירת האטומים בכדורים כמעט מושלמים של סיליקון־28, מאזני קיבל קבעו את $h$ בדיוק של כחלק אחד ל־100 מיליון עד 2017.",
        },
      ],
    },
    {
      title: { en: "The constant that defines the kilogram", he: "הקבוע שמגדיר את הקילוגרם" },
      blocks: [
        {
          en: "Until 2019 the kilogram was a cylinder of platinum and iridium kept in a vault near Paris, and $h$ was a measured quantity with an uncertainty. On 16 November 2018 the General Conference on Weights and Measures voted to turn this around. From 20 May 2019, $h$ has the exact value $6.62607015 \\times 10^{-34}$ J·s, and since a joule-second is a kilogram times metres squared per second, the kilogram follows from $h$, the metre and the second. A Kibble balance is now a way of making a kilogram, not of measuring $h$.",
          he: "עד 2019 הקילוגרם היה גליל של פלטינה ואירידיום ששמור בכספת ליד פריז, ו־$h$ היה גודל מדוד עם אי־ודאות. ב־16 בנובמבר 2018 הצביעה הוועידה הכללית למידות ומשקלות להפוך זאת. מ־20 במאי 2019, ל־$h$ יש הערך המדויק $6.62607015 \\times 10^{-34}$ J·s, ומכיוון שג׳אול־שנייה הוא קילוגרם כפול מטר בריבוע לשנייה, הקילוגרם נובע מ־$h$, מהמטר ומהשנייה. מאזן קיבל הוא היום דרך לייצר קילוגרם, לא למדוד את $h$.",
        },
        {
          en: "The same revision fixed the [[term:boltzmann-constant|Boltzmann constant]], the electron charge and the Avogadro constant. The digits of $h$ were chosen from the 2017 special CODATA adjustment, $6.626070150(69) \\times 10^{-34}$ J·s, so that a kilogram stayed the same mass across the change. Planck himself had proposed in 1899 a system of natural units built from $h$, the speed of light and the constant of gravitation, the [[term:planck-scale|Planck scale]].",
          he: "אותו תיקון קבע את [[term:boltzmann-constant|קבוע בולצמן]], את מטען האלקטרון ואת קבוע אבוגדרו. הספרות של $h$ נבחרו מהתאמת CODATA המיוחדת של 2017, $6.626070150(69) \\times 10^{-34}$ J·s, כדי שקילוגרם יישאר באותה מסה לאורך השינוי. פלאנק עצמו הציע ב־1899 מערכת של יחידות טבעיות הבנויה מ־$h$, ממהירות האור ומקבוע הכבידה, [[term:planck-scale|סקלת פלאנק]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E = h\\nu = \\frac{hc}{\\lambda}",
      text: {
        en: "The energy of one quantum of light of frequency ν or wavelength λ. With hc = 1239.84 eV·nm, light at 620 nm carries 2.00 eV per photon.",
        he: "האנרגיה של קוונט אור אחד בתדירות ⁦ν⁩ או באורך גל ⁦λ⁩. עם ⁦hc = 1239.84 eV·nm⁩, אור ב־⁦620 nm⁩ נושא ⁦2.00 eV⁩ לפוטון.",
      },
      topic: BBR,
    },
    {
      tex: "h = 6.62607015\\times10^{-34}\\ \\mathrm{J\\,s},\\qquad \\hbar = \\frac{h}{2\\pi} = 1.054571817\\ldots\\times10^{-34}\\ \\mathrm{J\\,s}",
      text: {
        en: "The exact SI value since 20 May 2019, and the reduced Planck constant ħ used with angular frequencies. In electronvolts, h = 4.135667696 × 10⁻¹⁵ eV·s.",
        he: "הערך המדויק ב־SI מאז 20 במאי 2019, וקבוע פלאנק המצומצם ⁦ħ⁩ המשמש עם תדירויות זוויתיות. באלקטרון־וולט, ⁦h = 4.135667696 × 10⁻¹⁵ eV·s⁩.",
      },
      topic: BBR,
    },
    {
      tex: "eV_s = h\\nu - \\varphi",
      text: {
        en: "Einstein's photoelectric equation: the stopping voltage V_s rises with frequency with slope h/e, whatever the work function φ of the metal. Millikan measured h this way in 1916.",
        he: "המשוואה הפוטואלקטרית של איינשטיין: מתח העצירה ⁦V_s⁩ עולה עם התדירות בשיפוע ⁦h/e⁩, מה שלא תהיה פונקציית העבודה ⁦φ⁩ של המתכת. מיליקן מדד את ⁦h⁩ כך ב־1916.",
      },
      topic: PE,
    },
    {
      tex: "p = \\frac{h}{\\lambda}",
      text: {
        en: "The momentum of a photon of wavelength λ. The same h sets the momentum kick that light gives to an electron in Compton scattering.",
        he: "התנע של פוטון באורך גל ⁦λ⁩. אותו ⁦h⁩ קובע את בעיטת התנע שאור נותן לאלקטרון בפיזור קומפטון.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "L = n\\,\\frac{h}{2\\pi} = n\\hbar,\\qquad n = 1, 2, 3, \\ldots",
      text: {
        en: "Bohr's rule of 1913 for the angular momentum of the electron in hydrogen. It fixes the radius of the atom and its energy levels.",
        he: "הכלל של בור מ־1913 לתנע הזוויתי של האלקטרון במימן. הוא קובע את רדיוס האטום ואת רמות האנרגיה שלו.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The energy of one photon across the spectrum", he: "האנרגיה של פוטון אחד לאורך הספקטרום" },
    intro: {
      en: "E = hc/λ for typical wavelengths, with the exact SI values of h and c. One electronvolt is 1.602176634 × 10⁻¹⁹ J.",
      he: "⁦E = hc/λ⁩ לאורכי גל אופייניים, עם הערכים המדויקים ב־SI של ⁦h⁩ ו־⁦c⁩. אלקטרון־וולט אחד הוא ⁦1.602176634 × 10⁻¹⁹ J⁩.",
    },
    header: [
      { en: "Light", he: "אור" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Frequency", he: "תדירות" },
      { en: "Photon energy", he: "אנרגיית פוטון" },
    ],
    rows: [
      [{ en: "FM radio", he: "רדיו FM" }, "3.0 m", "100 MHz", "4.1 × 10⁻⁷ eV"],
      [{ en: "Microwave oven, Wi-Fi", he: "תנור מיקרוגל, Wi-Fi" }, "12 cm", "2.45 GHz", "1.0 × 10⁻⁵ eV"],
      [{ en: "Peak of the microwave background", he: "השיא של קרינת הרקע" }, "1.06 mm", "282 GHz", "1.2 meV"],
      [{ en: "Thermal infrared, warm body", he: "תת־אדום תרמי, גוף חמים" }, "10 µm", "30 THz", "0.124 eV"],
      [{ en: "Red light", he: "אור אדום" }, "700 nm", "428 THz", "1.77 eV"],
      [{ en: "Green laser pointer", he: "מצביע לייזר ירוק" }, "532 nm", "564 THz", "2.33 eV"],
      [{ en: "Violet light", he: "אור סגול" }, "400 nm", "749 THz", "3.10 eV"],
      [{ en: "Germicidal ultraviolet lamp", he: "מנורת על־סגול קוטלת חיידקים" }, "254 nm", "1.18 PHz", "4.89 eV"],
      [{ en: "Medical X-rays", he: "קרני רנטגן רפואיות" }, "0.1 nm", "3.0 × 10¹⁸ Hz", "12.4 keV"],
    ],
  },
  timeline: [
    {
      year: "1900",
      title: { en: "Energy elements hν", he: "יסודות אנרגיה ⁦hν⁩" },
      text: {
        en: "On 14 December [[person:max-planck|Max Planck]] presents his derivation of the black-body spectrum to the German Physical Society, with a new constant h. From the data he gets 6.55 × 10⁻³⁴ J·s.",
        he: "ב־14 בדצמבר [[person:max-planck|מקס פלאנק]] מציג את הגזירה שלו לספקטרום הגוף השחור לחברה הגרמנית לפיזיקה, עם קבוע חדש ⁦h⁩. מהנתונים הוא מקבל ⁦6.55 × 10⁻³⁴ J·s⁩.",
      },
    },
    {
      year: "1905",
      title: { en: "Light quanta", he: "קוונטי אור" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] proposes that light itself comes in quanta of energy hν, and predicts the straight-line law of the photoelectric effect.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מציע שהאור עצמו מגיע בקוונטים של אנרגיה ⁦hν⁩, וחוזה את חוק הקו הישר של האפקט הפוטואלקטרי.",
      },
    },
    {
      year: "1913",
      title: { en: "h in the atom", he: "⁦h⁩ באטום" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] makes h/2π the unit of the electron's angular momentum in hydrogen, and with it explains the hydrogen spectrum.",
        he: "[[person:niels-bohr|נילס בור]] הופך את ⁦h/2π⁩ ליחידה של התנע הזוויתי של האלקטרון במימן, ואיתו מסביר את ספקטרום המימן.",
      },
    },
    {
      year: "1916",
      title: { en: "Millikan measures h directly", he: "מיליקן מודד את ⁦h⁩ ישירות" },
      text: {
        en: "[[person:robert-millikan|Robert Millikan]] publishes the photoelectric slope h/e for sodium and lithium and finds h = 6.57 × 10⁻³⁴ J·s.",
        he: "[[person:robert-millikan|רוברט מיליקן]] מפרסם את השיפוע הפוטואלקטרי ⁦h/e⁩ לנתרן ולליתיום ומוצא ⁦h = 6.57 × 10⁻³⁴ J·s⁩.",
      },
    },
    {
      year: "1919",
      title: { en: "Nobel Prize for the quantum", he: "פרס נובל על הקוונט" },
      text: {
        en: "Planck receives the Nobel Prize in Physics for 1918, for his discovery of energy quanta.",
        he: "פלאנק מקבל את פרס נובל לפיזיקה לשנת 1918, על גילוי קוונטי האנרגיה.",
      },
    },
    {
      year: "1975",
      title: { en: "The watt balance", he: "מאזן הוואט" },
      text: {
        en: "Bryan Kibble at the National Physical Laboratory invents the moving-coil balance that will measure h to parts in a hundred million.",
        he: "בריאן קיבל במעבדה הפיזיקלית הלאומית ממציא את המאזן עם הסליל הנע שימדוד את ⁦h⁩ בחלקים למאה מיליון.",
      },
    },
    {
      year: "2018–2019",
      title: { en: "h becomes exact", he: "⁦h⁩ נעשה מדויק" },
      text: {
        en: "On 16 November 2018 the General Conference on Weights and Measures fixes h at 6.62607015 × 10⁻³⁴ J·s. The new SI, with the kilogram defined through h, takes effect on 20 May 2019.",
        he: "ב־16 בנובמבר 2018 הוועידה הכללית למידות ומשקלות קובעת את ⁦h⁩ על ⁦6.62607015 × 10⁻³⁴ J·s⁩. ה־SI החדש, עם הקילוגרם המוגדר דרך ⁦h⁩, נכנס לתוקף ב־20 במאי 2019.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the value of the Planck constant?", he: "מהו הערך של קבוע פלאנק?" },
      answer: {
        en: "Exactly 6.62607015 × 10⁻³⁴ joule-seconds, by definition of the SI since 2019. In electronvolts it is 4.135667696 × 10⁻¹⁵ eV·s, and the reduced constant ħ = h/2π is 1.054571817 × 10⁻³⁴ J·s.",
        he: "בדיוק ⁦6.62607015 × 10⁻³⁴⁩ ג׳אול־שנייה, בהגדרת ה־SI מאז 2019. באלקטרון־וולט הוא ⁦4.135667696 × 10⁻¹⁵ eV·s⁩, והקבוע המצומצם ⁦ħ = h/2π⁩ הוא ⁦1.054571817 × 10⁻³⁴ J·s⁩.",
      },
    },
    {
      question: { en: "What does the Planck constant mean in simple terms?", he: "מה משמעות קבוע פלאנק במילים פשוטות?" },
      answer: {
        en: "It is the exchange rate between frequency and energy for light and matter. Multiply a frequency by h and you get the smallest amount of energy that light of that frequency can carry.",
        he: "הוא שער החליפין בין תדירות לאנרגיה לאור ולחומר. הכפילו תדירות ב־⁦h⁩ ותקבלו את הכמות הקטנה ביותר של אנרגיה שאור בתדירות הזאת יכול לשאת.",
      },
    },
    {
      question: { en: "Why is the Planck constant exact now?", he: "מדוע קבוע פלאנק מדויק היום?" },
      answer: {
        en: "Because in 2019 the SI was redefined so that h has a fixed value and the kilogram is derived from it. What used to be a measurement of h is now a way of realising the kilogram.",
        he: "כי ב־2019 ה־SI הוגדר מחדש כך של־⁦h⁩ יש ערך קבוע והקילוגרם נגזר ממנו. מה שהיה פעם מדידה של ⁦h⁩ הוא היום דרך לממש את הקילוגרם.",
      },
    },
    {
      question: { en: "What is the difference between h and ħ?", he: "מה ההבדל בין ⁦h⁩ ל־⁦ħ⁩?" },
      answer: {
        en: "ħ (h-bar) is h divided by 2π. It is used when frequencies are written as angular frequencies, E = ħω, and as the unit of angular momentum. The physics is the same; only the bookkeeping of 2π differs.",
        he: "⁦ħ⁩ ‏(h-bar) הוא ⁦h⁩ חלקי ⁦2π⁩. משתמשים בו כשתדירויות נכתבות כתדירויות זוויתיות, ⁦E = ħω⁩, וכיחידת התנע הזוויתי. הפיזיקה זהה; רק הניהול של ⁦2π⁩ שונה.",
      },
    },
    {
      question: { en: "How can the Planck constant be measured in a school lab?", he: "איך אפשר למדוד את קבוע פלאנק במעבדה בבית ספר?" },
      answer: {
        en: "With the photoelectric effect, or more simply with LEDs of several colours: the voltage at which each one starts to glow is roughly hc/(eλ). Plotting it against 1/λ gives a slope near hc/e.",
        he: "עם האפקט הפוטואלקטרי, או בפשטות רבה יותר עם נורות LED בכמה צבעים: המתח שבו כל אחת מתחילה לזהור הוא בערך ⁦hc/(eλ)⁩. שרטוט שלו כפונקציה של ⁦1/λ⁩ נותן שיפוע קרוב ל־⁦hc/e⁩.",
      },
    },
  ],
  related: [
    "photon",
    "planck-radiation-law",
    "photoelectric-effect",
    "stopping-voltage",
    "electron-volt",
    "boltzmann-constant",
    "planck-scale",
    "bohr-model",
    "black-body",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?h",
      label: { en: "Planck constant, exact SI value", he: "קבוע פלאנק, ערך SI מדויק" },
      publisher: "NIST",
    },
    {
      url: "https://www.nist.gov/si-redefinition/kilogram-kibble-balance",
      label: { en: "The Kibble balance and the kilogram", he: "מאזן קיבל והקילוגרם" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/publications/si-brochure",
      label: { en: "The SI Brochure, with the defining constants of 2019", he: "חוברת ה־SI, עם הקבועים המגדירים של 2019" },
      publisher: "BIPM",
    },
    {
      url: "https://doi.org/10.1103/PhysRev.7.355",
      label: { en: "Millikan (1916), A direct photoelectric determination of Planck's h", he: "מיליקן (1916), קביעה פוטואלקטרית ישירה של ה־h של פלאנק" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
      label: { en: "Max Planck, Nobel Prize in Physics 1918", he: "מקס פלאנק, פרס נובל לפיזיקה 1918" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bryan_Kibble",
      label: { en: "Bryan Kibble and the invention of the watt balance in 1975", he: "בריאן קיבל והמצאת מאזן הוואט ב־1975" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      label: { en: "The photoelectric effect and the slope h/e", he: "האפקט הפוטואלקטרי והשיפוע ⁦h/e⁩" },
      publisher: "OpenStax",
    },
  ],
};
