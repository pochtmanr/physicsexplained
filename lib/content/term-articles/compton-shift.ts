import type { TermArticle } from "./types";

export const comptonShift: TermArticle = {
  seo: {
    title: {
      en: "Compton Shift Formula Δλ = λ_C(1 − cos θ) Explained",
      he: "נוסחת הסטת קומפטון ⁦Δλ = λ_C(1 − cos θ)⁩ מוסברת",
    },
    description: {
      en: "The Compton shift is the longer wavelength of light scattered by an electron. The formula, a table by angle, the 1923 experiment and where it is used now.",
      he: "הסטת קומפטון היא אורך הגל הארוך יותר של אור שמפוזר מאלקטרון. הנוסחה, טבלה לפי זווית, הניסוי מ־1923 והיכן משתמשים בה היום.",
    },
  },
  definition: [
    {
      en: "The Compton shift is the increase in wavelength of light scattered by an electron. A [[term:photon|photon]] scattered by a free electron at rest through an angle $\\theta$ comes out longer by $\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$, where $h/(m_e c) = 2.426$ pm is the electron's [[term:compton-wavelength|Compton wavelength]].",
      he: "הסטת קומפטון היא הגידול באורך הגל של אור שמפוזר מאלקטרון. [[term:photon|פוטון]] שמפוזר מאלקטרון חופשי במנוחה בזווית $\\theta$ יוצא ארוך יותר ב־$\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$, כאשר $h/(m_e c) = 2.426$ pm הוא [[term:compton-wavelength|אורך גל קומפטון]] של האלקטרון.",
    },
    {
      en: "The shift depends only on the angle, not on the wavelength that comes in: zero for a photon that carries straight on, 2.426 pm at 90°, and its largest value, 4.853 pm, for a photon sent straight back. The photon loses energy because it hands part of its [[term:photon-momentum|momentum]] to the electron, which recoils.",
      he: "ההסטה תלויה רק בזווית, לא באורך הגל הנכנס: אפס לפוטון שממשיך ישר, ⁦2.426 pm⁩ ב־⁦90°⁩, והערך הגדול ביותר שלה, ⁦4.853 pm⁩, לפוטון שנשלח ישר לאחור. הפוטון מאבד אנרגיה כי הוא מוסר חלק מה[[term:photon-momentum|תנע]] שלו לאלקטרון, שנרתע.",
    },
    {
      en: "[[person:arthur-compton|Arthur Compton]] measured the shift with X-rays scattered by graphite and explained it in a paper published in May 1923. Classical wave theory predicted no shift at all. The result convinced most physicists that light is made of particles that carry both energy and momentum.",
      he: "[[person:arthur-compton|ארתור קומפטון]] מדד את ההסטה בקרני רנטגן שפוזרו מגרפיט והסביר אותה במאמר שפורסם במאי 1923. תורת הגלים הקלאסית חזתה שלא תהיה הסטה כלל. התוצאה שכנעה את רוב הפיזיקאים שהאור עשוי מחלקיקים הנושאים גם אנרגיה וגם תנע.",
    },
    {
      scene: "ComptonShiftGraphScene",
      caption: {
        en: "The shift grows from zero to 2λ_C as the angle opens out. The curve is the free-electron formula; the readout gives the far smaller shift for a whole carbon atom. Change the incident wavelength and the curve stays put. Computed values.",
        he: "ההסטה גדלה מאפס ל־⁦2λ_C⁩ ככל שהזווית נפתחת. העקומה היא הנוסחה לאלקטרון חופשי; הקריאה נותנת את ההסטה הקטנה בהרבה לאטום פחמן שלם. שנו את אורך הגל הנכנס והעקומה נשארת במקומה. ערכים מחושבים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the formula comes from", he: "מאין באה הנוסחה" },
      blocks: [
        {
          en: "Treat the scattering as a collision between two particles. The photon arrives with energy $E = hc/\\lambda$ and momentum $p = h/\\lambda$; the electron is at rest. Afterwards the photon leaves at angle $\\theta$ with wavelength $\\lambda'$ and the electron recoils at angle $\\varphi$ on the other side of the beam. Energy is conserved, and so is momentum, along the beam and across it, exactly as for an [[term:elastic-collision|elastic collision]] of billiard balls.",
          he: "מתייחסים לפיזור כהתנגשות בין שני חלקיקים. הפוטון מגיע עם אנרגיה $E = hc/\\lambda$ ותנע $p = h/\\lambda$; האלקטרון במנוחה. אחר כך הפוטון עוזב בזווית $\\theta$ עם אורך גל $\\lambda'$ והאלקטרון נרתע בזווית $\\varphi$ מהצד השני של האלומה. האנרגיה נשמרת, וכך גם התנע, לאורך האלומה ולרוחבה, בדיוק כמו ב[[term:elastic-collision|התנגשות אלסטית]] של כדורי ביליארד.",
        },
        {
          en: "The electron can recoil fast, so its energy and momentum must be the relativistic ones. The neatest route uses [[term:four-momentum|four-momentum]]: the electron's four-momentum after the collision equals the sum before minus the scattered photon's, and squaring both sides removes the electron's unknown direction. What is left is $\\frac{1}{E'} - \\frac{1}{E} = \\frac{1 - \\cos\\theta}{m_e c^2}$, which in wavelengths is the Compton formula. The [[/relativity/compton-scattering|relativity page on Compton scattering]] works through each step.",
          he: "האלקטרון יכול להירתע מהר, ולכן האנרגיה והתנע שלו חייבים להיות היחסותיים. הדרך המסודרת ביותר משתמשת ב[[term:four-momentum|ארבע־תנע]]: הארבע־תנע של האלקטרון אחרי ההתנגשות שווה לסכום שלפניה פחות זה של הפוטון המפוזר, והעלאה בריבוע של שני האגפים מסלקת את הכיוון הלא ידוע של האלקטרון. מה שנשאר הוא $\\frac{1}{E'} - \\frac{1}{E} = \\frac{1 - \\cos\\theta}{m_e c^2}$, שבאורכי גל היא נוסחת קומפטון. [[/relativity/compton-scattering|עמוד היחסות על פיזור קומפטון]] עובר על כל שלב.",
        },
        {
          scene: "ComptonCollisionScene",
          caption: {
            en: "Momentum is shared as vectors in one photon–electron collision. The scattered photon's momentum and the electron's add up to the incoming photon's. Swing θ: a glancing photon barely nudges the electron, a photon sent back gives it the most.",
            he: "התנע מתחלק כווקטורים בהתנגשות אחת של פוטון ואלקטרון. התנע של הפוטון המפוזר ושל האלקטרון מצטרפים לזה של הפוטון הנכנס. הזיזו את ⁦θ⁩: פוטון משיק בקושי מזיז את האלקטרון, פוטון שנשלח לאחור נותן לו הכי הרבה.",
          },
        },
        {
          en: "The formula holds for an electron that is free and at rest. Electrons in graphite are bound by a few to a few hundred electronvolts and move about, which broadens the shifted line, but against a 17 keV X-ray photon that is a small correction.",
          he: "הנוסחה תקפה לאלקטרון חופשי ובמנוחה. אלקטרונים בגרפיט קשורים בכמה עד כמה מאות אלקטרון־וולט ונעים, מה שמרחיב את הקו המוסט, אבל לעומת פוטון רנטגן של ⁦17 keV⁩ זה תיקון קטן.",
        },
      ],
    },
    {
      title: { en: "Two lines, not one", he: "שני קווים, לא אחד" },
      blocks: [
        {
          en: "Compton's scattered spectra, published later in 1923 for angles of 0°, 45°, 90° and 135°, showed two lines. One sat at the shifted wavelength. The other stayed at the original wavelength. The unshifted line comes from electrons held so tightly that the whole atom takes the recoil. Put the mass of a carbon atom in place of the electron's and the shift becomes about 22 000 times smaller, around $10^{-4}$ pm, far too small to see.",
          he: "הספקטרומים המפוזרים של קומפטון, שפורסמו מאוחר יותר ב־1923 לזוויות של ⁦0°⁩, ⁦45°⁩, ⁦90°⁩ ו־⁦135°⁩, הראו שני קווים. אחד ישב באורך הגל המוסט. האחר נשאר באורך הגל המקורי. הקו הבלתי מוסט בא מאלקטרונים שמוחזקים כל כך חזק שהאטום כולו לוקח את הרתיעה. שימו את מסת אטום הפחמן במקום מסת האלקטרון וההסטה קטנה פי 22 000 בערך, לסביבות $10^{-4}$ pm, קטנה מכדי לראות.",
        },
        {
          scene: "ComptonSpectrumScene",
          caption: {
            en: "The scattered spectrum holds an unshifted and a shifted line. Step through the angles and the shifted peak moves away from 71.1 pm, while the other stays. Peak positions are computed; widths and heights are schematic.",
            he: "בספקטרום המפוזר יש קו בלתי מוסט וקו מוסט. עברו בין הזוויות והשיא המוסט מתרחק מ־⁦71.1 pm⁩, בעוד השני נשאר. מיקומי השיאים מחושבים; הרוחבים והגבהים סכמטיים.",
          },
        },
        {
          en: "J. J. Thomson's classical theory of scattering says the electron is shaken at the wave's frequency and re-radiates at that same frequency, so there is no shift. It is right for low-energy light: the free electrons of the solar corona scatter sunlight without changing its colour. It fails when the photon's momentum is comparable to what the electron can carry, which for an electron means wavelengths of tens of picometres or less.",
          he: "התאוריה הקלאסית של ג׳ ג׳ תומסון לפיזור אומרת שהאלקטרון מטולטל בתדירות הגל וקורן מחדש באותה תדירות, ולכן אין הסטה. היא נכונה לאור באנרגיה נמוכה: האלקטרונים החופשיים של העטרה הסולרית מפזרים את אור השמש בלי לשנות את צבעו. היא נכשלת כשהתנע של הפוטון דומה למה שהאלקטרון יכול לשאת, מה שלאלקטרון פירושו אורכי גל של עשרות פיקומטרים או פחות.",
        },
      ],
    },
    {
      title: { en: "Why it settled the photon", he: "מדוע זה הכריע את שאלת הפוטון" },
      blocks: [
        {
          en: "Before 1923 the light quantum explained the [[term:photoelectric-effect|photoelectric effect]] but very few physicists believed in it. Compton's shift was different. It followed from treating light as particles with energy $h\\nu$ and momentum $h/\\lambda$, it came out at the right size at every angle, and no wave picture produced a sharp line at a place fixed by the angle alone. [[person:peter-debye|Peter Debye]] derived the same formula independently in 1923.",
          he: "לפני 1923 קוונט האור הסביר את [[term:photoelectric-effect|האפקט הפוטואלקטרי]] אבל מעט מאוד פיזיקאים האמינו בו. ההסטה של קומפטון הייתה שונה. היא נבעה מהתייחסות לאור כחלקיקים עם אנרגיה $h\\nu$ ותנע $h/\\lambda$, היא יצאה בגודל הנכון בכל זווית, ושום תמונת גלים לא יצרה קו חד במקום שנקבע על ידי הזווית בלבד. [[person:peter-debye|פטר דבאי]] גזר את אותה נוסחה באופן עצמאי ב־1923.",
        },
        {
          en: "[[person:niels-bohr|Niels Bohr]], Hendrik Kramers and John Slater replied in 1924 with a theory in which energy and momentum were conserved only on average. In 1925 Walther Bothe and Hans Geiger found that each scattered photon and its recoil electron arrive together in two counters, and Compton and Alfred Simon matched their directions in a cloud chamber. Conservation holds in every single event. The story is told on the [[/quantum/the-momentum-of-light|topic page on the momentum of light]].",
          he: "[[person:niels-bohr|נילס בור]], הנדריק קרמרס וג׳ון סלייטר השיבו ב־1924 בתאוריה שבה אנרגיה ותנע נשמרים רק בממוצע. ב־1925 מצאו ולטר בותה והנס גייגר שכל פוטון מפוזר ואלקטרון הרתיעה שלו מגיעים יחד לשני מונים, וקומפטון ואלפרד סיימון התאימו את הכיוונים שלהם בתא ערפל. השימור תקף בכל אירוע בודד. הסיפור מסופר ב[[/quantum/the-momentum-of-light|פרק על התנע של האור]].",
        },
      ],
    },
    {
      title: { en: "Compton scattering today", he: "פיזור קומפטון היום" },
      blocks: [
        {
          en: "**Gamma-ray detectors.** In a detector a gamma ray often scatters once and escapes, leaving only the electron's energy behind. That energy has a sharp upper limit, the *Compton edge*, reached when the photon is sent straight back. For the 662 keV gamma rays of caesium-137 the edge is at 477 keV, a feature every gamma spectroscopist knows.",
          he: "**גלאי קרינת גמא.** בגלאי קרן גמא מתפזרת לעתים קרובות פעם אחת ונמלטת, ומשאירה מאחור רק את האנרגיה של האלקטרון. לאנרגיה הזאת יש גבול עליון חד, *קצה קומפטון*, שמגיעים אליו כשהפוטון נשלח ישר לאחור. לקרני הגמא של ⁦662 keV⁩ של צזיום־137 הקצה ב־⁦477 keV⁩, תכונה שכל ספקטרוסקופאי גמא מכיר.",
        },
        {
          en: "**Medicine.** In soft tissue Compton scattering is the main way photons from about 30 keV to about 20 MeV lose energy, in diagnostic X-rays and in radiotherapy alike. Scattered photons blur X-ray images and are why radiographers stand behind shielding.",
          he: "**רפואה.** ברקמה רכה פיזור קומפטון הוא הדרך העיקרית שבה פוטונים מכ־⁦30 keV⁩ עד כ־⁦20 MeV⁩ מאבדים אנרגיה, בצילומי רנטגן אבחוניים ובהקרנות כאחד. פוטונים מפוזרים מטשטשים תמונות רנטגן, ובגללם הטכנאים עומדים מאחורי מיגון.",
        },
        {
          en: "**Inverse Compton scattering.** When a fast electron hits a low-energy photon, the photon gains energy instead. In space this turns radio and microwave photons into X-rays and gamma rays around quasars and in galaxy clusters, and laboratories use it to make tunable X-ray beams from laser light.",
          he: "**פיזור קומפטון הפוך.** כשאלקטרון מהיר פוגע בפוטון באנרגיה נמוכה, הפוטון דווקא צובר אנרגיה. בחלל זה הופך פוטוני רדיו ומיקרוגל לקרני רנטגן וגמא סביב קוואזרים ובצבירי גלקסיות, ומעבדות משתמשות בו כדי לייצר אלומות רנטגן מתכווננות מאור לייזר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)",
      text: {
        en: "The Compton shift for a photon scattered through angle θ by a free electron at rest. It does not depend on the incident wavelength.",
        he: "הסטת קומפטון לפוטון שמפוזר בזווית ⁦θ⁩ מאלקטרון חופשי במנוחה. היא אינה תלויה באורך הגל הנכנס.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "E' = \\frac{E}{1 + \\dfrac{E}{m_e c^2}\\,(1 - \\cos\\theta)}",
      text: {
        en: "The same law written for the scattered photon's energy. At low energies E′ ≈ E; for gamma rays the photon can lose most of its energy.",
        he: "אותו חוק כתוב עבור אנרגיית הפוטון המפוזר. באנרגיות נמוכות ⁦E′ ≈ E⁩; בקרני גמא הפוטון יכול לאבד את רוב האנרגיה שלו.",
      },
      topic: { branchSlug: "relativity", topicSlug: "compton-scattering" },
    },
    {
      tex: "K = E - E' ,\\qquad K_{\\max} = \\frac{2E^2}{m_e c^2 + 2E}",
      text: {
        en: "The recoil electron's kinetic energy, and its largest value, the Compton edge, reached at θ = 180°.",
        he: "האנרגיה הקינטית של אלקטרון הרתיעה, והערך הגדול ביותר שלה, קצה קומפטון, שמגיעים אליו ב־⁦θ = 180°⁩.",
      },
    },
    {
      tex: "\\cot\\varphi = \\Bigl(1 + \\frac{E}{m_e c^2}\\Bigr)\\tan\\frac{\\theta}{2}",
      text: {
        en: "The electron's recoil angle φ, measured from the beam on the opposite side to the photon. It goes from 90° for a glancing photon to 0° for a photon sent back.",
        he: "זווית הרתיעה ⁦φ⁩ של האלקטרון, נמדדת מהאלומה בצד הנגדי לפוטון. היא נעה מ־⁦90°⁩ לפוטון משיק עד ⁦0°⁩ לפוטון שנשלח לאחור.",
      },
      topic: { branchSlug: "relativity", topicSlug: "four-momentum" },
    },
  ],
  table: {
    title: { en: "The Compton shift by scattering angle", he: "הסטת קומפטון לפי זווית הפיזור" },
    intro: {
      en: "Computed for a free electron at rest from the CODATA 2018 Compton wavelength, 2.42631 pm. The middle columns use molybdenum K-alpha X-rays, 71.1 pm and 17.4 keV, as in Compton's experiment; the last uses the 662 keV gamma rays of caesium-137.",
      he: "מחושבת לאלקטרון חופשי במנוחה מאורך גל קומפטון של CODATA 2018, ⁦2.42631 pm⁩. העמודות האמצעיות משתמשות בקרני רנטגן ⁦K-alpha⁩ של מוליבדן, ⁦71.1 pm⁩ ו־⁦17.4 keV⁩, כמו בניסוי של קומפטון; האחרונה משתמשת בקרני הגמא של ⁦662 keV⁩ של צזיום־137.",
    },
    header: [
      { en: "Angle θ", he: "זווית ⁦θ⁩" },
      { en: "Shift Δλ", he: "הסטה ⁦Δλ⁩" },
      { en: "Mo K-alpha: λ′", he: "⁦Mo K-alpha⁩: ⁦λ′⁩" },
      { en: "Mo K-alpha: electron energy", he: "⁦Mo K-alpha⁩: אנרגיית האלקטרון" },
      { en: "662 keV gamma: E′", he: "גמא ⁦662 keV⁩: ⁦E′⁩" },
    ],
    rows: [
      ["0°", "0", "71.10 pm", "0", "662 keV"],
      ["45°", "0.711 pm", "71.81 pm", "173 eV", "480 keV"],
      ["60°", "1.213 pm", "72.31 pm", "293 eV", "402 keV"],
      ["90°", "2.426 pm", "73.53 pm", "575 eV", "288 keV"],
      ["120°", "3.639 pm", "74.74 pm", "849 eV", "225 keV"],
      ["135°", "4.142 pm", "75.24 pm", "960 eV", "206 keV"],
      ["180°", "4.853 pm", "75.95 pm", "1114 eV", "184 keV"],
    ],
  },
  timeline: [
    {
      year: "c. 1906",
      title: { en: "Thomson scattering", he: "פיזור תומסון" },
      text: {
        en: "J. J. Thomson's classical theory has electrons re-radiate light at the frequency that shakes them: scattered X-rays should keep their wavelength.",
        he: "התאוריה הקלאסית של ג׳ ג׳ תומסון גורסת שאלקטרונים קורנים מחדש אור בתדירות שמטלטלת אותם: קרני רנטגן מפוזרות אמורות לשמור על אורך הגל שלהן.",
      },
    },
    {
      year: "1922–1923",
      title: { en: "Compton measures and explains the shift", he: "קומפטון מודד ומסביר את ההסטה" },
      text: {
        en: "At Washington University in St. Louis [[person:arthur-compton|Compton]] scatters molybdenum X-rays off graphite and finds the longer wavelength predicted by a photon–electron collision (*Phys. Rev.* 21, 483, May 1923).",
        he: "באוניברסיטת וושינגטון בסנט לואיס [[person:arthur-compton|קומפטון]] מפזר קרני רנטגן של מוליבדן מגרפיט ומוצא את אורך הגל הארוך יותר שחוזה התנגשות פוטון–אלקטרון (*Phys. Rev.* 21, 483, מאי 1923).",
      },
    },
    {
      year: "1923",
      title: { en: "Debye's derivation", he: "הגזירה של דבאי" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] publishes the same formula, worked out independently, in *Physikalische Zeitschrift* 24, 161.",
        he: "[[person:peter-debye|פטר דבאי]] מפרסם את אותה נוסחה, שפיתח באופן עצמאי, ב־*Physikalische Zeitschrift* 24, 161.",
      },
    },
    {
      year: "1925",
      title: { en: "One event at a time", he: "אירוע אחד בכל פעם" },
      text: {
        en: "Bothe and Geiger's coincidence counters and Compton and Simon's cloud-chamber photographs show energy and momentum conserved in each scattering, ending the Bohr–Kramers–Slater proposal.",
        he: "מוני הצירוף של בותה וגייגר ותצלומי תא הערפל של קומפטון וסיימון מראים אנרגיה ותנע נשמרים בכל פיזור, ומסיימים את ההצעה של בור–קרמרס–סלייטר.",
      },
    },
    {
      year: "1927",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Compton shares the Nobel Prize in Physics with C. T. R. Wilson, inventor of the cloud chamber.",
        he: "קומפטון חולק את פרס נובל לפיזיקה עם צ׳ ת׳ ר׳ וילסון, ממציא תא הערפל.",
      },
    },
    {
      year: "1928–1929",
      title: { en: "The Klein–Nishina formula", he: "נוסחת קליין–נישינה" },
      text: {
        en: "Oskar Klein and Yoshio Nishina use [[person:paul-dirac|Dirac]]'s theory of the electron to predict how much scattering goes into each angle, a result still used for X-ray and gamma-ray shielding.",
        he: "אוסקר קליין ויושיו נישינה משתמשים בתורת האלקטרון של [[person:paul-dirac|דיראק]] כדי לחזות כמה פיזור הולך לכל זווית, תוצאה שעדיין משמשת למיגון מקרני רנטגן וגמא.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Compton shift formula?", he: "מהי נוסחת הסטת קומפטון?" },
      answer: {
        en: "Δλ = (h/m_e c)(1 − cos θ), where θ is the scattering angle and h/(m_e c) = 2.426 pm is the electron's Compton wavelength.",
        he: "⁦Δλ = (h/m_e c)(1 − cos θ)⁩, כאשר ⁦θ⁩ היא זווית הפיזור ו־⁦h/(m_e c) = 2.426 pm⁩ הוא אורך גל קומפטון של האלקטרון.",
      },
    },
    {
      question: { en: "Why does the Compton shift not depend on the wavelength?", he: "מדוע הסטת קומפטון אינה תלויה באורך הגל?" },
      answer: {
        en: "Working through the conservation laws gives a change in 1/E that depends only on the angle and the electron's mass. In wavelengths, λ ∝ 1/E, so the change of λ is the same for every incoming photon. Only the fractional change depends on λ.",
        he: "מעבר על חוקי השימור נותן שינוי ב־⁦1/E⁩ שתלוי רק בזווית ובמסת האלקטרון. באורכי גל, ⁦λ ∝ 1/E⁩, ולכן השינוי ב־⁦λ⁩ זהה לכל פוטון נכנס. רק השינוי היחסי תלוי ב־⁦λ⁩.",
      },
    },
    {
      question: { en: "What is the maximum Compton shift?", he: "מהי הסטת קומפטון המרבית?" },
      answer: {
        en: "Twice the Compton wavelength, 4.853 pm, for a photon scattered straight back (θ = 180°).",
        he: "פעמיים אורך גל קומפטון, ⁦4.853 pm⁩, לפוטון שמפוזר ישר לאחור ⁦(θ = 180°)⁩.",
      },
    },
    {
      question: { en: "Why is there an unshifted peak in Compton scattering?", he: "מדוע יש שיא בלתי מוסט בפיזור קומפטון?" },
      answer: {
        en: "Some X-rays scatter off tightly bound inner electrons. The whole atom recoils, and because it is thousands of times heavier than an electron the shift is too small to measure.",
        he: "חלק מקרני הרנטגן מתפזרות מאלקטרונים פנימיים קשורים היטב. האטום כולו נרתע, ומכיוון שהוא כבד פי אלפים מאלקטרון ההסטה קטנה מכדי למדוד.",
      },
    },
    {
      question: { en: "Is Compton scattering elastic or inelastic?", he: "האם פיזור קומפטון אלסטי או לא אלסטי?" },
      answer: {
        en: "Both words are used. Nothing is lost to the inside of the target, as in an elastic collision of balls, but the photon itself loses energy, so spectroscopists call it inelastic scattering, in contrast to unshifted Thomson and Rayleigh scattering.",
        he: "שתי המילים בשימוש. שום דבר אינו אובד לפנים המטרה, כמו בהתנגשות אלסטית של כדורים, אבל הפוטון עצמו מאבד אנרגיה, ולכן ספקטרוסקופאים קוראים לו פיזור לא אלסטי, בניגוד לפיזור תומסון ולפיזור ריילי הבלתי מוסטים.",
      },
    },
  ],
  related: [
    "compton-wavelength",
    "photon-momentum",
    "photon",
    "four-momentum",
    "elastic-collision",
    "photoelectric-effect",
    "rest-energy",
    "pair-production",
  ],
  links: [
    {
      url: "https://doi.org/10.1103/PhysRev.21.483",
      label: { en: "A. H. Compton, A Quantum Theory of the Scattering of X-rays by Light Elements (1923)", he: "א׳ ה׳ קומפטון, תאוריה קוונטית של פיזור קרני רנטגן על ידי יסודות קלים (1923)" },
      publisher: "Physical Review",
    },
    {
      url: "https://doi.org/10.1103/PhysRev.22.409",
      label: { en: "A. H. Compton, The Spectrum of Scattered X-Rays (1923)", he: "א׳ ה׳ קומפטון, הספקטרום של קרני רנטגן מפוזרות (1923)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1927/compton/lecture/",
      label: { en: "Compton's Nobel lecture, X-rays as a branch of optics", he: "הרצאת הנובל של קומפטון, קרני רנטגן כענף של האופטיקה" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl",
      label: { en: "CODATA value of the electron Compton wavelength", he: "ערך CODATA של אורך גל קומפטון של האלקטרון" },
      publisher: "NIST",
    },
    {
      url: "https://physicstoday.aip.org/features/arthur-compton-and-the-mysteries-of-light",
      label: { en: "Arthur Compton and the mysteries of light", he: "ארתור קומפטון ותעלומות האור" },
      publisher: "Physics Today",
    },
  ],
};
