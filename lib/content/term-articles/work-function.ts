import type { TermArticle } from "./types";

export const workFunction: TermArticle = {
  seo: {
    title: {
      en: "Work Function: Definition, Values for Metals, Formula",
      he: "פונקציית עבודה: הגדרה, ערכים למתכות ונוסחה",
    },
    description: {
      en: "What the work function is, the least energy that frees an electron from a surface, values for common metals, and why one metal can give several values.",
      he: "מהי פונקציית העבודה, האנרגיה המזערית שמשחררת אלקטרון ממשטח, ערכים למתכות נפוצות, ומדוע מתכת אחת יכולה לתת כמה ערכים.",
    },
  },
  definition: [
    {
      en: "The work function $\\varphi$ is the least energy needed to take an electron out of a solid and leave it at rest just outside the surface. For metals it lies between about 2 and 6 [[term:electron-volt|electron volts]]: 2.14 eV for caesium, 2.75 eV for sodium, 4.65 eV for copper.",
      he: "פונקציית העבודה $\\varphi$ היא האנרגיה המזערית הדרושה כדי להוציא אלקטרון ממוצק ולהשאיר אותו במנוחה ממש מחוץ למשטח. במתכות היא נעה בין כ־2 ל־6 [[term:electron-volt|אלקטרון־וולט]]: ⁦2.14 eV⁩ לצזיום, ⁦2.75 eV⁩ לנתרן, ⁦4.65 eV⁩ לנחושת.",
    },
    {
      en: "It is the exit fee in the [[term:photoelectric-effect|photoelectric effect]]. An electron that absorbs a [[term:photon|photon]] of energy $h\\nu$ escapes with at most $h\\nu - \\varphi$ of kinetic energy, and if $h\\nu$ is smaller than $\\varphi$ it does not escape at all.",
      he: "היא דמי היציאה ב[[term:photoelectric-effect|אפקט הפוטואלקטרי]]. אלקטרון שבולע [[term:photon|פוטון]] בעל אנרגיה $h\\nu$ נמלט עם אנרגיה קינטית של $h\\nu - \\varphi$ לכל היותר, ואם $h\\nu$ קטן מ־$\\varphi$ הוא אינו נמלט כלל.",
    },
    {
      scene: "PhotoelectricBenchScene",
      caption: {
        en: "A phototube with four cathode metals, each with its own work function. The dashed mark on the frequency strip is the threshold φ/h of the chosen metal. Switch from caesium to copper at the same frequency: the electrons slow down by the difference in work function, or stop coming out at all.",
        he: "שפופרת פוטואלקטרית עם ארבע מתכות קתודה, לכל אחת פונקציית עבודה משלה. הסימן המקווקו ברצועת התדירות הוא הסף ⁦φ/h⁩ של המתכת שנבחרה. עברו מצזיום לנחושת באותה תדירות: האלקטרונים מאטים בהפרש שבין פונקציות העבודה, או מפסיקים לצאת לגמרי.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the energy goes", he: "לאן הולכת האנרגיה" },
      blocks: [
        {
          en: "Inside a metal the conduction electrons fill a band of energies from the bottom up, like water in a tank. The top of the filled part is the *Fermi level*. Outside the metal, an electron at rest just beyond the surface has the *vacuum level*. The work function is the gap between the two.",
          he: "בתוך מתכת אלקטרוני ההולכה ממלאים פס של אנרגיות מלמטה למעלה, כמו מים במכל. ראש החלק המלא הוא *רמת פרמי*. מחוץ למתכת, לאלקטרון במנוחה ממש מעבר למשטח יש את *רמת הריק*. פונקציית העבודה היא הפער בין השתיים.",
        },
        {
          en: "Two things make up the gap. The electron is attracted by the positive ions of the metal as a whole. And as it leaves, it pulls the metal's electrons into a thin layer of charge at the surface, a *double layer*, that it must cross. The second part depends on the arrangement of atoms at the very surface, which is why the work function belongs to a surface and not just to an element.",
          he: "שני דברים בונים את הפער. האלקטרון נמשך ליונים החיוביים של המתכת כולה. וכשהוא עוזב, הוא מושך את האלקטרונים של המתכת לשכבת מטען דקה על פני השטח, *שכבה כפולה*, שעליו לחצות. החלק השני תלוי בסידור האטומים על פני השטח עצמם, ולכן פונקציית העבודה שייכת למשטח ולא רק ליסוד.",
        },
        {
          en: "Electrons deeper in the band need more than $\\varphi$ to leave. Only those at the Fermi level escape with the full $h\\nu - \\varphi$; the rest come out slower. That is why $K_{\\max}$ is a maximum.",
          he: "אלקטרונים עמוקים יותר בפס צריכים יותר מ־$\\varphi$ כדי לצאת. רק אלה שברמת פרמי נמלטים עם $h\\nu - \\varphi$ המלא; השאר יוצאים לאט יותר. לכן $K_{\\max}$ הוא מקסימום.",
        },
      ],
    },
    {
      title: { en: "Reading the work function from a graph", he: "לקרוא את פונקציית העבודה מגרף" },
      blocks: [
        {
          en: "[[person:robert-millikan|Millikan]]'s method still gives the cleanest picture. Measure the [[term:stopping-voltage|stopping voltage]] $V_s$ at several frequencies and plot it. The points fall on a straight line, $V_s = (h/e)\\nu - \\varphi/e$. Its slope is the same for every metal; its position tells you the work function.",
          he: "השיטה של [[person:robert-millikan|מיליקן]] עדיין נותנת את התמונה הנקייה ביותר. מודדים את [[term:stopping-voltage|מתח העצירה]] $V_s$ בכמה תדירויות ומשרטטים. הנקודות נופלות על קו ישר, $V_s = (h/e)\\nu - \\varphi/e$. השיפוע שלו זהה לכל מתכת; המיקום שלו אומר את פונקציית העבודה.",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Stopping voltage against frequency for four metals: parallel lines. Each line crosses the frequency axis at the threshold φ/h, and its dashed extension meets the voltage axis at −φ/e. Select zinc and read −3.63 V there: that is its work function in electron volts.",
            he: "מתח העצירה כפונקציה של התדירות לארבע מתכות: קווים מקבילים. כל קו חוצה את ציר התדירות בסף ⁦φ/h⁩, וההמשך המקווקו שלו פוגש את ציר המתח ב־⁦−φ/e⁩. בחרו באבץ וקראו שם ⁦−3.63 V⁩: זו פונקציית העבודה שלו באלקטרון־וולט.",
          },
        },
        {
          en: "Two readings give the same number. The [[term:threshold-frequency|threshold frequency]] $\\nu_0$ gives $\\varphi = h\\nu_0$; the intercept on the voltage axis gives $\\varphi/e$ directly. For sodium, $\\varphi = 2.75$ eV means $\\nu_0 = 6.65 \\times 10^{14}$ Hz and a threshold wavelength of 451 nm. The [[/quantum/the-photoelectric-effect|photoelectric effect topic]] goes through the experiment.",
          he: "שתי קריאות נותנות אותו מספר. [[term:threshold-frequency|תדירות הסף]] $\\nu_0$ נותנת $\\varphi = h\\nu_0$; החיתוך עם ציר המתח נותן את $\\varphi/e$ ישירות. לנתרן, $\\varphi = 2.75$ eV פירושו $\\nu_0 = 6.65 \\times 10^{14}$ Hz ואורך גל סף של ⁦451 nm⁩. [[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]] עובר על הניסוי.",
        },
      ],
    },
    {
      title: { en: "One metal, several values", he: "מתכת אחת, כמה ערכים" },
      blocks: [
        {
          en: "Tables give ranges because a measured work function depends on the surface. Different crystal faces of the same metal differ by tenths of an electron volt. A layer of oxide, or a few adsorbed atoms, changes it more. The values used on this site are the CRC Handbook's for clean polycrystalline surfaces; for sodium many textbooks quote about 2.3 eV instead of 2.75 eV, from older measurements.",
          he: "טבלאות נותנות תחומים כי פונקציית עבודה נמדדת תלויה במשטח. פאות גביש שונות של אותה מתכת נבדלות בעשיריות של אלקטרון־וולט. שכבת תחמוצת, או כמה אטומים נספחים, משנים אותה יותר. הערכים בשימוש באתר הזה הם של ספר הנתונים CRC למשטחים רב־גבישיים נקיים; לנתרן ספרי לימוד רבים מצטטים כ־⁦2.3 eV⁩ במקום ⁦2.75 eV⁩, ממדידות ישנות יותר.",
        },
        {
          en: "Adsorbed atoms can change it a great deal. Caesium atoms on tungsten give up part of their outer electron to the metal, building a layer of charge that helps electrons out. In 1933 John Taylor and Irving Langmuir measured a fall from 4.62 eV for clean tungsten to about 1.7 eV with caesium on it. Photocathodes are made the same way, from alkali metals and their compounds.",
          he: "אטומים נספחים יכולים לשנות אותה מאוד. אטומי צזיום על טונגסטן מוסרים חלק מהאלקטרון החיצוני שלהם למתכת, ובונים שכבת מטען שעוזרת לאלקטרונים לצאת. ב־1933 מדדו ג׳ון טיילור ואירווינג לנגמיור ירידה מ־⁦4.62 eV⁩ לטונגסטן נקי לכ־⁦1.7 eV⁩ עם צזיום עליו. פוטוקתודות מיוצרות באותה דרך, ממתכות אלקליות ומתרכובות שלהן.",
        },
        {
          en: "This is why Millikan cut fresh surfaces inside his vacuum before every run, and why reliable values had to wait for ultra-high vacuum in the second half of the twentieth century.",
          he: "לכן מיליקן חתך משטחים טריים בתוך הריק שלו לפני כל מדידה, ולכן ערכים אמינים נאלצו לחכות לריק על־גבוה במחצית השנייה של המאה העשרים.",
        },
      ],
    },
    {
      title: { en: "Heat, contact and the same number", he: "חום, מגע ואותו מספר" },
      blocks: [
        {
          en: "Light is not the only way to pay the fee. In a hot metal a few electrons have enough thermal energy to leave: *thermionic emission*, used in old vacuum tubes and in the cathodes of X-ray tubes. Owen Richardson found that the current grows extremely fast with temperature, and its modern form $J = A T^2 e^{-\\varphi/k_B T}$ contains the same $\\varphi$. A tungsten filament has to glow at around 2500 K to give a useful current.",
          he: "אור אינו הדרך היחידה לשלם את דמי היציאה. במתכת חמה לכמה אלקטרונים יש מספיק אנרגיה תרמית כדי לצאת: *פליטה תרמיונית*, ששימשה בשפופרות ריק ישנות ובקתודות של שפופרות רנטגן. אוון ריצ׳רדסון מצא שהזרם גדל מהר מאוד עם הטמפרטורה, והצורה המודרנית שלו $J = A T^2 e^{-\\varphi/k_B T}$ מכילה את אותו $\\varphi$. חוט טונגסטן צריך לזהור בסביבות ⁦2500 K⁩ כדי לתת זרם שימושי.",
        },
        {
          en: "Touch two different metals together and electrons flow from the one with the smaller work function to the other until their Fermi levels line up. The metals end up at slightly different potentials, the *contact potential*, equal to the difference in work functions divided by $e$. In a phototube whose cathode and collector are different metals, it shifts every stopping voltage by the same amount. Instruments called Kelvin probes measure work functions this way.",
          he: "הצמידו שתי מתכות שונות, ואלקטרונים זורמים מזו שפונקציית העבודה שלה קטנה יותר אל האחרת עד שרמות פרמי שלהן מתיישרות. המתכות נשארות בפוטנציאלים שונים במעט, *פוטנציאל המגע*, השווה להפרש בין פונקציות העבודה חלקי $e$. בשפופרת פוטואלקטרית שהקתודה והאספן שלה ממתכות שונות, הוא מזיז כל מתח עצירה באותה כמות. מכשירים הנקראים בדיקות קלווין מודדים פונקציות עבודה בדרך הזאת.",
        },
        {
          scene: "PhotocurrentCurvesScene",
          caption: {
            en: "Photocurrent against collector voltage, with a sodium cathode. The cutoff on the voltage axis is where the retarding voltage equals (hν − φ)/e. Set the frequency below the sodium threshold and both curves lie flat: no photon pays the work function. A contact potential would slide both cutoffs by the same voltage.",
            he: "הזרם הפוטואלקטרי כפונקציה של מתח האספן, עם קתודת נתרן. הקטעון בציר המתח נמצא במקום שבו המתח המעכב שווה ל־⁦(hν − φ)/e⁩. כוונו את התדירות מתחת לסף של הנתרן ושתי העקומות שוכבות שטוחות: שום פוטון אינו משלם את פונקציית העבודה. פוטנציאל מגע היה מזיז את שני הקטעונים באותו מתח.",
          },
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "K_{\\max} = h\\nu - \\varphi",
      text: {
        en: "Einstein's photoelectric equation: the fastest electrons keep what is left of the photon energy after paying the work function.",
        he: "המשוואה הפוטואלקטרית של איינשטיין: האלקטרונים המהירים ביותר שומרים את מה שנשאר מאנרגיית הפוטון אחרי תשלום פונקציית העבודה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "\\varphi = E_{\\text{vacuum}} - E_F",
      text: {
        en: "The work function as a gap in energy: from the Fermi level E_F, the top of the filled electron states, to an electron at rest just outside the surface.",
        he: "פונקציית העבודה כפער אנרגיה: מרמת פרמי ⁦E_F⁩, ראש מצבי האלקטרונים המלאים, עד אלקטרון במנוחה ממש מחוץ למשטח.",
      },
    },
    {
      tex: "\\varphi = h\\nu_0 = \\frac{hc}{\\lambda_0}",
      text: {
        en: "The work function from the threshold frequency ν₀ or threshold wavelength λ₀. With hc = 1239.84 eV·nm, φ in eV is 1239.84 divided by λ₀ in nm.",
        he: "פונקציית העבודה מתוך תדירות הסף ⁦ν₀⁩ או אורך גל הסף ⁦λ₀⁩. עם ⁦hc = 1239.84 eV·nm⁩, ‏⁦φ⁩ ב־⁦eV⁩ הוא 1239.84 חלקי ⁦λ₀⁩ ב־⁦nm⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "J = A\\,T^2\\,e^{-\\varphi / k_B T}",
      text: {
        en: "Richardson's law of thermionic emission, in its modern form: current density from a hot surface at temperature T. A is a constant of the material, k_B the Boltzmann constant.",
        he: "חוק ריצ׳רדסון לפליטה תרמיונית, בצורתו המודרנית: צפיפות הזרם ממשטח חם בטמפרטורה ⁦T⁩. ⁦A⁩ קבוע של החומר, ⁦k_B⁩ קבוע בולצמן.",
      },
    },
    {
      tex: "e\\,\\Delta V_{\\text{contact}} = \\varphi_2 - \\varphi_1",
      text: {
        en: "Contact potential between two metals in touch: their work functions differ by e times the voltage between them.",
        he: "פוטנציאל המגע בין שתי מתכות במגע: פונקציות העבודה שלהן נבדלות ב־⁦e⁩ כפול המתח ביניהן.",
      },
    },
  ],
  table: {
    title: { en: "Work functions of five metals", he: "פונקציות העבודה של חמש מתכות" },
    intro: {
      en: "CRC Handbook values for clean polycrystalline surfaces (from H. B. Michaelson, 1977). A real surface can differ by tenths of an eV. The threshold wavelength is hc/φ; the last column is the contact potential against a copper electrode, (φ_Cu − φ)/e.",
      he: "ערכי ספר הנתונים CRC למשטחים רב־גבישיים נקיים (מאת ה׳ ב׳ מייקלסון, 1977). משטח אמיתי יכול לסטות בעשיריות של ⁦eV⁩. אורך גל הסף הוא ⁦hc/φ⁩; העמודה האחרונה היא פוטנציאל המגע מול אלקטרודת נחושת, ⁦(φ_Cu − φ)/e⁩.",
    },
    header: [
      { en: "Metal", he: "מתכת" },
      { en: "φ (eV)", he: "⁦φ (eV)⁩" },
      { en: "φ (10⁻¹⁹ J)", he: "⁦φ (10⁻¹⁹ J)⁩" },
      { en: "Threshold wavelength", he: "אורך גל הסף" },
      { en: "Contact potential against copper", he: "פוטנציאל מגע מול נחושת" },
    ],
    rows: [
      [{ en: "Caesium", he: "צזיום" }, "2.14", "3.43", "579 nm", "2.51 V"],
      [{ en: "Potassium", he: "אשלגן" }, "2.30", "3.69", "539 nm", "2.35 V"],
      [{ en: "Sodium", he: "נתרן" }, "2.75", "4.41", "451 nm", "1.90 V"],
      [{ en: "Zinc", he: "אבץ" }, "3.63", "5.82", "342 nm", "1.02 V"],
      [{ en: "Copper", he: "נחושת" }, "4.65", "7.45", "267 nm", "0"],
    ],
  },
  timeline: [
    {
      year: "1901",
      title: { en: "Electrons from hot metals", he: "אלקטרונים ממתכות חמות" },
      text: {
        en: "Owen Richardson begins his theory of thermionic emission: electrons escape a hot metal only if their thermal energy exceeds a fixed amount, the quantity later called the work function.",
        he: "אוון ריצ׳רדסון מתחיל את התאוריה שלו לפליטה תרמיונית: אלקטרונים נמלטים ממתכת חמה רק אם האנרגיה התרמית שלהם עולה על כמות קבועה, הגודל שנקרא אחר כך פונקציית העבודה.",
      },
    },
    {
      year: "1905",
      title: { en: "The exit fee in Einstein's equation", he: "דמי היציאה במשוואה של איינשטיין" },
      text: {
        en: "[[person:albert-einstein|Einstein]] writes the energy of photoelectrons as the energy of a light quantum minus the work an electron must do to leave the metal.",
        he: "[[person:albert-einstein|איינשטיין]] כותב את האנרגיה של פוטואלקטרונים כאנרגיה של קוונט אור פחות העבודה שאלקטרון צריך לעשות כדי לעזוב את המתכת.",
      },
    },
    {
      year: "1916",
      title: { en: "Fresh surfaces in vacuum", he: "משטחים טריים בריק" },
      text: {
        en: "[[person:robert-millikan|Millikan]] shaves alkali metals inside an evacuated vessel to keep oxide off, and reads their work functions from straight-line plots.",
        he: "[[person:robert-millikan|מיליקן]] מגלח מתכות אלקליות בתוך כלי מרוקן כדי למנוע תחמוצת, וקורא את פונקציות העבודה שלהן מגרפים של קווים ישרים.",
      },
    },
    {
      year: "1929",
      title: { en: "Richardson's Nobel Prize", he: "פרס הנובל של ריצ׳רדסון" },
      text: {
        en: "Richardson receives the 1928 Nobel Prize in Physics, awarded a year late, for his work on the thermionic phenomenon and the law named after him.",
        he: "ריצ׳רדסון מקבל את פרס נובל לפיזיקה לשנת 1928, שהוענק באיחור של שנה, על עבודתו בתופעה התרמיונית ועל החוק הקרוי על שמו.",
      },
    },
    {
      year: "1933",
      title: { en: "Caesium on tungsten", he: "צזיום על טונגסטן" },
      text: {
        en: "John Taylor and Irving Langmuir show that caesium adsorbed on tungsten lowers its work function from 4.62 eV to about 1.7 eV.",
        he: "ג׳ון טיילור ואירווינג לנגמיור מראים שצזיום הנספח על טונגסטן מוריד את פונקציית העבודה שלו מ־⁦4.62 eV⁩ לכ־⁦1.7 eV⁩.",
      },
    },
    {
      year: "1977",
      title: { en: "The standard table", he: "הטבלה התקנית" },
      text: {
        en: "H. B. Michaelson publishes a critical compilation of work functions of the elements. It is the source of the values the CRC Handbook prints for polycrystalline metals.",
        he: "ה׳ ב׳ מייקלסון מפרסם ריכוז ביקורתי של פונקציות העבודה של היסודות. זהו המקור לערכים שספר הנתונים CRC מדפיס למתכות רב־גבישיות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the work function in simple terms?", he: "מהי פונקציית העבודה במילים פשוטות?" },
      answer: {
        en: "It is the smallest amount of energy that pulls one electron out of a material into the space just outside it. For common metals it is a few electron volts.",
        he: "זו כמות האנרגיה הקטנה ביותר שמושכת אלקטרון אחד מחומר אל המרחב שממש מחוצה לו. במתכות נפוצות היא כמה אלקטרון־וולט.",
      },
    },
    {
      question: { en: "Which metal has the lowest work function?", he: "לאיזו מתכת יש את פונקציית העבודה הנמוכה ביותר?" },
      answer: {
        en: "Among the elements, caesium, at about 2.1 eV. That is why caesium and its compounds coat the photocathodes of light detectors: visible light is enough to free electrons from them.",
        he: "מבין היסודות, לצזיום, בכ־⁦2.1 eV⁩. לכן צזיום ותרכובותיו מצפים את הפוטוקתודות של גלאי אור: אור נראה מספיק כדי לשחרר מהם אלקטרונים.",
      },
    },
    {
      question: { en: "How do you calculate the work function from a wavelength?", he: "איך מחשבים את פונקציית העבודה מאורך גל?" },
      answer: {
        en: "If λ₀ is the longest wavelength that still frees electrons, φ = hc/λ₀. In practical units φ (eV) = 1239.84 / λ₀ (nm). A threshold of 451 nm gives 2.75 eV, the value for sodium.",
        he: "אם ⁦λ₀⁩ הוא אורך הגל הארוך ביותר שעדיין משחרר אלקטרונים, ⁦φ = hc/λ₀⁩. ביחידות מעשיות ⁦φ (eV) = 1239.84 / λ₀ (nm)⁩. סף של ⁦451 nm⁩ נותן ⁦2.75 eV⁩, הערך של הנתרן.",
      },
    },
    {
      question: { en: "Is the work function the same as the ionisation energy?", he: "האם פונקציית העבודה זהה לאנרגיית היינון?" },
      answer: {
        en: "No. The [[term:ionization-energy|ionisation energy]] frees an electron from a single atom; the work function frees one from a solid. The solid's value is lower: sodium atoms need 5.14 eV, sodium metal about 2.75 eV, because in the metal the outer electrons are already shared among all the atoms.",
        he: "לא. [[term:ionization-energy|אנרגיית היינון]] משחררת אלקטרון מאטום בודד; פונקציית העבודה משחררת אלקטרון ממוצק. הערך של המוצק נמוך יותר: אטומי נתרן צריכים ⁦5.14 eV⁩, מתכת נתרן כ־⁦2.75 eV⁩, כי במתכת האלקטרונים החיצוניים כבר משותפים לכל האטומים.",
      },
    },
  ],
  related: [
    "photoelectric-effect",
    "threshold-frequency",
    "stopping-voltage",
    "photon",
    "electron-volt",
    "ionization-energy",
  ],
  links: [
    {
      url: "https://doi.org/10.1063/1.323539",
      label: { en: "Michaelson: the work function of the elements and its periodicity (1977)", he: "מייקלסון: פונקציית העבודה של היסודות והמחזוריות שלה (1977)" },
      publisher: "Journal of Applied Physics",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.44.423",
      label: { en: "Taylor and Langmuir: caesium films on tungsten (1933)", he: "טיילור ולנגמיור: שכבות צזיום על טונגסטן (1933)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1928/richardson/facts/",
      label: { en: "Owen Richardson, Nobel Prize in Physics 1928", he: "אוון ריצ׳רדסון, פרס נובל לפיזיקה 1928" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.7.355",
      label: { en: "Millikan: a direct photoelectric determination of Planck's h (1916)", he: "מיליקן: קביעה פוטואלקטרית ישירה של ה־h של פלאנק (1916)" },
      publisher: "Physical Review",
    },
    {
      url: "https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Bulk_Properties/B1:_Workfunction_Values_(Reference_Table)",
      label: { en: "Work function values of the elements, reference table", he: "ערכי פונקציית העבודה של היסודות, טבלת עיון" },
      publisher: "LibreTexts",
    },
  ],
};
