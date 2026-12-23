import type { TermArticle } from "./types";

export const electronDiffraction: TermArticle = {
  seo: {
    title: { en: "What Is Electron Diffraction? Rings, Spots and Uses", he: "מהי עקיפת אלקטרונים? טבעות, כתמים ושימושים" },
    description: {
      en: "Electron diffraction is the bending and interference of an electron beam in a crystal. How rings and spots arise, how to read them, and what for.",
      he: "עקיפת אלקטרונים היא התעקמות והתאבכות של אלומת אלקטרונים בגביש. איך נוצרים הטבעות והכתמים, איך קוראים אותם ולמה זה משמש.",
    },
  },
  definition: [
    {
      en: "Electron diffraction is the scattering of an electron beam into certain directions only, because electrons travel as waves. When the beam meets a [[term:crystal-lattice|crystal]], the waves scattered by its atoms add up in some directions and cancel in all others. On a screen this makes a pattern of spots or rings.",
      he: "עקיפת אלקטרונים היא פיזור של אלומת אלקטרונים לכיוונים מסוימים בלבד, משום שאלקטרונים נעים כגלים. כשהאלומה פוגשת [[term:crystal-lattice|גביש]], הגלים המפוזרים מהאטומים שלו מחזקים זה את זה בכמה כיוונים ומבטלים זה את זה בכל השאר. על מסך נוצרת תבנית של כתמים או של טבעות.",
    },
    {
      en: "The pattern depends on two lengths: the [[term:de-broglie-wavelength|de Broglie wavelength]] of the electrons and the distances between the atoms. If you know the atoms, the pattern measures the wavelength. That is how the waves were proved in 1927. If you know the wavelength, the pattern tells how the atoms are arranged, and that is what it is used for today.",
      he: "התבנית תלויה בשני אורכים: [[term:de-broglie-wavelength|אורך גל דה ברויי]] של האלקטרונים והמרחקים בין האטומים. אם מכירים את האטומים, התבנית מודדת את אורך הגל. כך הוכחו הגלים ב־1927. אם מכירים את אורך הגל, התבנית מגלה איך האטומים מסודרים, ולזה היא משמשת היום.",
    },
    {
      scene: "ThomsonRingsScene",
      caption: {
        en: "Electrons sent through a gold foil draw rings on a plate. Each small crystal that happens to lie at the right angle adds one spot, and many crystals make rings. Raise the voltage: the wavelength falls and the rings shrink. A magnet moves the whole pattern, so electrons draw it, not X-rays.",
        he: "אלקטרונים שנשלחים דרך רדיד זהב מציירים טבעות על לוח. כל גביש קטן שנמצא במקרה בזווית הנכונה מוסיף כתם אחד, וגבישים רבים יוצרים טבעות. העלו את המתח: אורך הגל קטן והטבעות מתכווצות. מגנט מזיז את התבנית כולה, ולכן אלקטרונים מציירים אותה ולא קרני רנטגן.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why it takes a crystal", he: "מדוע צריך גביש" },
      blocks: [
        {
          en: "A wave shows diffraction clearly when it meets a regular structure not much coarser than its wavelength. Electrons accelerated through 10 to 100 000 volts have wavelengths from 0.4 nm down to 0.004 nm. No ruled grating is that fine. Crystals are: their atoms sit a few tenths of a nanometre apart, in order, over thousands of rows.",
          he: "גל מראה עקיפה ברורה כשהוא פוגש מבנה סדיר שאינו גס בהרבה מאורך הגל שלו. לאלקטרונים שהואצו במתח של 10 עד 100,000 וולט יש אורכי גל מ־⁦0.4 nm⁩ ועד ⁦0.004 nm⁩. שום סריג חרוט אינו עדין כל כך. גבישים כן: האטומים שלהם יושבים במרחק של כמה עשיריות הננומטר זה מזה, בסדר מופתי, לאורך אלפי שורות.",
        },
        {
          en: "Think of the crystal as a stack of planes of atoms, each reflecting a little of the wave. A ray that is reflected one plane deeper travels farther by $2d\\sin\\theta$, where $d$ is the distance between the planes and $\\theta$ the angle between the ray and the planes. If that extra path is a whole number of wavelengths, all the planes reinforce one another. This is [[term:braggs-law|Bragg's law]], found for X-rays in 1912 and equally true for electrons.",
          he: "חשבו על הגביש כערימה של מישורי אטומים, שכל אחד מהם מחזיר מעט מהגל. קרן שמוחזרת ממישור עמוק יותר באחד עוברת דרך ארוכה יותר ב־$2d\\sin\\theta$, כאשר $d$ הוא המרחק בין המישורים ו־$\\theta$ הזווית בין הקרן למישורים. אם הדרך הנוספת היא מספר שלם של אורכי גל, כל המישורים מחזקים זה את זה. זהו [[term:braggs-law|חוק בראג]], שנמצא לקרני רנטגן ב־1912 ונכון באותה מידה לאלקטרונים.",
        },
        {
          scene: "BraggPlanesScene",
          caption: {
            en: "Planes of atoms reflect a wave strongly at a few sharp angles only. The highlighted piece is the extra path of the deeper ray. Turn the angle until it is a whole number of wavelengths and the reflections add up. The graph shows the intensity from N planes: more planes, sharper peaks.",
            he: "מישורי אטומים מחזירים גל בחוזקה רק בכמה זוויות חדות. הקטע המודגש הוא הדרך הנוספת של הקרן העמוקה יותר. סובבו את הזווית עד שהיא מספר שלם של אורכי גל, וההחזרות מחזקות זו את זו. הגרף מראה את העוצמה מ־⁦N⁩ מישורים: יותר מישורים, שיאים חדים יותר.",
          },
        },
      ],
    },
    {
      title: { en: "Spots, rings and haloes", he: "כתמים, טבעות והילות" },
      blocks: [
        {
          en: "**One crystal gives spots.** Each set of planes that lies at the right angle sends one narrow beam. The arrangement of the spots shows the symmetry of the crystal.",
          he: "**גביש יחיד נותן כתמים.** כל קבוצת מישורים שנמצאת בזווית הנכונה שולחת אלומה צרה אחת. סידור הכתמים מראה את הסימטרייה של הגביש.",
        },
        {
          en: "**Many small crystals give rings.** In a metal foil the grains point in all directions. For a given set of planes the beam is always turned by the same angle $2\\theta$, but to every side, so the spots merge into a circle.",
          he: "**גבישים קטנים רבים נותנים טבעות.** ברדיד מתכת הגרגירים פונים לכל הכיוונים. עבור קבוצת מישורים נתונה האלומה מוסטת תמיד באותה זווית $2\\theta$, אבל לכל צד, ולכן הכתמים מתמזגים למעגל.",
        },
        {
          en: "**No crystal gives haloes.** In glass or a plastic film the distances between neighbouring atoms are similar but not repeated in order. The pattern is a few broad, soft rings. The first pattern that [[person:george-paget-thomson|G. P. Thomson]] and Alexander Reid published in 1927, from a film of celluloid, was of this kind. They compared it to the haloes that mist makes round the sun.",
          he: "**בלי גביש מקבלים הילות.** בזכוכית או בשכבת פלסטיק המרחקים בין אטומים שכנים דומים, אבל אינם חוזרים בסדר קבוע. התבנית היא כמה טבעות רחבות ורכות. כזו הייתה התבנית הראשונה שפרסמו [[person:george-paget-thomson|ג׳ פ׳ תומסון]] ואלכסנדר ריד ב־1927, משכבה דקה של צלולואיד. הם השוו אותה להילות שערפל יוצר סביב השמש.",
        },
        {
          en: "In 1982 Dan Shechtman saw a fourth kind in his electron microscope: sharp spots with a ten-fold symmetry that no repeating crystal can have. It took years for others to accept it. The materials are now called quasicrystals, and he received the Nobel Prize in Chemistry in 2011.",
          he: "ב־1982 ראה דן שכטמן במיקרוסקופ האלקטרונים שלו סוג רביעי: כתמים חדים עם סימטרייה מסדר עשר, שאינה אפשרית בשום גביש מחזורי. עברו שנים עד שאחרים קיבלו זאת. החומרים האלה נקראים היום קוואזי־גבישים, והוא קיבל את פרס נובל לכימיה ב־2011.",
        },
      ],
    },
    {
      title: { en: "How to read a ring pattern", he: "איך קוראים תבנית של טבעות" },
      blocks: [
        {
          en: "Fast electrons are turned by very small angles, so $\\sin\\theta$ and $\\tan 2\\theta$ can be replaced by the angles themselves. A ring of radius $r$ on a screen at distance $L$ then gives the spacing directly: $d = \\lambda L/r$.",
          he: "אלקטרונים מהירים מוסטים בזוויות קטנות מאוד, ולכן אפשר להחליף את $\\sin\\theta$ ואת $\\tan 2\\theta$ בזוויות עצמן. טבעת ברדיוס $r$ על מסך במרחק $L$ נותנת אז ישירות את המרחק בין המישורים: $d = \\lambda L/r$.",
        },
        {
          en: "Suppose electrons of 100 kV ($\\lambda = 3.70$ pm) pass a gold foil and the innermost ring on a screen 1 m away has a radius of 15.7 mm. Then $d = 3.70\\ \\text{pm} \\times 1000/15.7 = 0.236$ nm, which is the largest distance between planes in gold, known from X-rays to be 0.235 nm.",
          he: "נניח שאלקטרונים של ⁦100 kV⁩ ($\\lambda = 3.70$ pm) עוברים ברדיד זהב, ולטבעת הפנימית ביותר על מסך במרחק ⁦1 m⁩ יש רדיוס של ⁦15.7 mm⁩. אז $d = 3.70\\ \\text{pm} \\times 1000/15.7 = 0.236$ nm. זהו המרחק הגדול ביותר בין מישורים בזהב, שידוע מקרני רנטגן כ־⁦0.235 nm⁩.",
        },
        {
          en: "The small angles also explain why the electron patterns are easy to take in at one look. Hundreds of planes satisfy the condition almost at once, and one exposure shows a whole layer of the crystal's plan.",
          he: "הזוויות הקטנות מסבירות גם מדוע קל לקלוט את תבניות האלקטרונים במבט אחד. מאות מישורים מקיימים את התנאי כמעט בבת אחת, וחשיפה אחת מראה שכבה שלמה מהתוכנית של הגביש.",
        },
      ],
    },
    {
      title: { en: "Slow electrons and fast electrons", he: "אלקטרונים איטיים ואלקטרונים מהירים" },
      blocks: [
        {
          en: "**Slow, 20 to 200 eV.** These electrons hardly get below the surface. [[person:clinton-davisson|Davisson]] and [[person:lester-germer|Germer]] worked out that one layer of nickel atoms takes 40 percent of the strength out of a 54-volt beam. The pattern therefore describes the top few layers, and low-energy electron diffraction (LEED) is a standard way to study surfaces.",
          he: "**איטיים, ⁦20⁩ עד ⁦200 eV⁩.** האלקטרונים האלה כמעט אינם חודרים מתחת לפני השטח. [[person:clinton-davisson|דייוויסון]] ו[[person:lester-germer|גרמר]] חישבו ששכבה אחת של אטומי ניקל גורעת 40 אחוז מהעוצמה של אלומה של 54 וולט. לכן התבנית מתארת את השכבות העליונות המעטות, ועקיפת אלקטרונים באנרגיה נמוכה (LEED) היא דרך מקובלת לחקור משטחים.",
        },
        {
          en: "**Fast, 100 keV and more.** These pass through a sample if it is thin enough. In an [[term:electron-microscope|electron microscope]] the same beam can give a picture of a grain and, with the lenses set differently, its diffraction pattern.",
          he: "**מהירים, ⁦100 keV⁩ ומעלה.** אלה עוברים דרך הדגימה אם היא דקה מספיק. ב[[term:electron-microscope|מיקרוסקופ אלקטרונים]] אותה אלומה יכולה לתת תמונה של גרגיר, ובכוונון אחר של העדשות גם את תבנית העקיפה שלו.",
        },
        {
          en: "Electrons feel the electric charge inside atoms, so matter scatters them far more strongly than it scatters X-rays. That allows tiny crystals and single layers to be studied. The price is that an electron is often scattered more than once on its way, which changes how strong the spots are and makes the exact calculation harder. In 1928 Hans Bethe gave the first theory that takes this into account.",
          he: "אלקטרונים מרגישים את המטען החשמלי שבתוך האטומים, ולכן החומר מפזר אותם הרבה יותר חזק מאשר קרני רנטגן. כך אפשר לחקור גבישים זעירים ושכבות יחידות. המחיר הוא שאלקטרון מתפזר לעיתים קרובות יותר מפעם אחת בדרכו, וזה משנה את עוצמת הכתמים ומקשה על החישוב המדויק. ב־1928 נתן הנס בתה את התאוריה הראשונה שמביאה זאת בחשבון.",
        },
        {
          en: "The [[/quantum/electron-diffraction|topic page on electron diffraction]] follows the two experiments of 1927 step by step. In the [[/play/matter-wave-lab|Matter Wave Lab]] you can send electrons at a foil and see the rings grow from single hits.",
          he: "[[/quantum/electron-diffraction|הפרק על עקיפת אלקטרונים]] עוקב צעד אחר צעד אחרי שני הניסויים של 1927. ב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לשלוח אלקטרונים אל רדיד ולראות את הטבעות נבנות מפגיעות בודדות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "2d\\sin\\theta = n\\lambda",
      text: {
        en: "Bragg's law. d is the distance between planes of atoms, θ the angle between the beam and the planes, n = 1, 2, 3 and so on.",
        he: "חוק בראג. ⁦d⁩ הוא המרחק בין מישורי האטומים, ⁦θ⁩ הזווית בין האלומה למישורים, ו־⁦n = 1, 2, 3⁩ וכן הלאה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "\\lambda = \\frac{h}{\\sqrt{2 m_e e V\\left(1 + \\dfrac{eV}{2 m_e c^2}\\right)}}",
      text: {
        en: "Wavelength of an electron accelerated through a voltage V. The bracket is the relativistic correction: 1.001 at 1 kV, 1.10 at 100 kV.",
        he: "אורך הגל של אלקטרון שהואץ במתח ⁦V⁩. הסוגריים הם התיקון היחסותי: ⁦1.001⁩ ב־⁦1 kV⁩, ⁦1.10⁩ ב־⁦100 kV⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "r = L\\tan 2\\theta \\approx \\frac{\\lambda L}{d}",
      text: {
        en: "Radius of a ring on a screen at distance L behind the sample. The short form is good for fast electrons, whose angles are around a degree.",
        he: "הרדיוס של טבעת על מסך במרחק ⁦L⁩ מאחורי הדגימה. הצורה המקוצרת טובה לאלקטרונים מהירים, שהזוויות שלהם הן סביב מעלה אחת.",
      },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}}",
      text: {
        en: "Distance between the planes (hkl) of a cubic crystal whose cell has the edge a. For gold a = 0.408 nm, so the (111) planes are 0.235 nm apart.",
        he: "המרחק בין המישורים ⁦(hkl)⁩ של גביש קובי שאורך הצלע של התא שלו הוא ⁦a⁩. לזהב ⁦a = 0.408 nm⁩, ולכן המרחק בין מישורי ⁦(111)⁩ הוא ⁦0.235 nm⁩.",
      },
    },
  ],
  table: {
    title: { en: "Gold's first ring at different voltages", he: "הטבעת הראשונה של זהב במתחים שונים" },
    intro: {
      en: "Computed for the (111) planes of gold, 0.2354 nm apart, and a screen 1 m behind the foil. The beam is turned by 2θ.",
      he: "חושב למישורי ⁦(111)⁩ של זהב, שהמרחק ביניהם ⁦0.2354 nm⁩, ולמסך במרחק ⁦1 m⁩ מאחורי הרדיד. האלומה מוסטת ב־⁦2θ⁩.",
    },
    header: [
      { en: "Voltage", he: "מתח" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Bragg angle θ", he: "זווית בראג ⁦θ⁩" },
      { en: "Turned by 2θ", he: "הסטה ב־⁦2θ⁩" },
      { en: "Ring radius", he: "רדיוס הטבעת" },
    ],
    rows: [
      ["10 kV", "12.20 pm", "1.49°", "2.97°", "51.9 mm"],
      ["30 kV", "6.98 pm", "0.85°", "1.70°", "29.7 mm"],
      ["60 kV", "4.87 pm", "0.59°", "1.18°", "20.7 mm"],
      ["100 kV", "3.70 pm", "0.45°", "0.90°", "15.7 mm"],
      ["200 kV", "2.51 pm", "0.31°", "0.61°", "10.7 mm"],
      ["300 kV", "1.97 pm", "0.24°", "0.48°", "8.4 mm"],
    ],
  },
  timeline: [
    {
      year: "1912",
      title: { en: "X-rays and crystals", he: "קרני רנטגן וגבישים" },
      text: {
        en: "Max von Laue's idea of using a crystal as a grating succeeds with X-rays. [[person:william-lawrence-bragg|Lawrence Bragg]] explains the spots as reflections from planes of atoms.",
        he: "הרעיון של מקס פון לאואה, להשתמש בגביש כסריג, מצליח עם קרני רנטגן. [[person:william-lawrence-bragg|לורנס בראג]] מסביר את הכתמים כהחזרות ממישורי אטומים.",
      },
    },
    {
      year: "1923",
      title: { en: "The prediction", he: "התחזית" },
      text: {
        en: "[[person:louis-de-broglie|De Broglie]] writes that a stream of electrons passing through a small enough opening should show diffraction.",
        he: "[[person:louis-de-broglie|דה ברויי]] כותב שזרם של אלקטרונים שעובר בפתח קטן מספיק אמור להראות עקיפה.",
      },
    },
    {
      year: "1927",
      title: { en: "Two proofs", he: "שתי הוכחות" },
      text: {
        en: "Davisson and Germer report beams from a nickel crystal in April, Thomson and Reid rings from a thin film in June, both in *Nature*.",
        he: "דייוויסון וגרמר מדווחים באפריל על אלומות מגביש ניקל, תומסון וריד ביוני על טבעות משכבה דקה, אלה ואלה ב־*Nature*.",
      },
    },
    {
      year: "1928",
      title: { en: "Bethe's theory", he: "התאוריה של בתה" },
      text: {
        en: "Hans Bethe solves Schrödinger's equation for an electron wave inside a crystal, including repeated scattering.",
        he: "הנס בתה פותר את משוואת שרדינגר לגל אלקטרון בתוך גביש, כולל פיזור חוזר.",
      },
    },
    {
      year: "1937",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Davisson and Thomson share the physics prize \"for their experimental discovery of the diffraction of electrons by crystals\".",
        he: "דייוויסון ותומסון חולקים את הפרס לפיזיקה ״על גילוים הניסיוני של עקיפת אלקטרונים בגבישים״.",
      },
    },
    {
      year: "1960s",
      title: { en: "A tool for surfaces", he: "כלי לחקר משטחים" },
      text: {
        en: "Better vacuum turns slow-electron diffraction into a common method. Germer himself takes part and describes it in *Physics Today* in 1964.",
        he: "ריק טוב יותר הופך את העקיפה של אלקטרונים איטיים לשיטה נפוצה. גרמר עצמו משתתף בכך ומתאר אותה ב־*Physics Today* ב־1964.",
      },
    },
    {
      year: "1982",
      title: { en: "A forbidden pattern", he: "תבנית אסורה" },
      text: {
        en: "On 8 April Dan Shechtman records a diffraction pattern that no repeating crystal could give. It leads to the discovery of quasicrystals.",
        he: "ב־8 באפריל רושם דן שכטמן תבנית עקיפה ששום גביש מחזורי אינו יכול לתת. היא מובילה לגילוי הקוואזי־גבישים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does electron diffraction prove?", he: "מה מוכיחה עקיפת אלקטרונים?" },
      answer: {
        en: "That electrons travel as waves. The directions of the beams fit the wavelength h/p at every voltage, and particles that simply bounced off atoms would give no such pattern.",
        he: "שאלקטרונים נעים כגלים. כיווני האלומות מתאימים לאורך הגל ⁦h/p⁩ בכל מתח, וחלקיקים שסתם ניתזים מאטומים לא היו יוצרים תבנית כזאת.",
      },
    },
    {
      question: { en: "Why do the rings get smaller at higher voltage?", he: "מדוע הטבעות קטנות יותר במתח גבוה יותר?" },
      answer: {
        en: "Faster electrons have more momentum and so a shorter wavelength. By Bragg's law a shorter wave is turned by a smaller angle, and the ring shrinks in proportion.",
        he: "לאלקטרונים מהירים יותר יש יותר תנע, ולכן אורך גל קצר יותר. לפי חוק בראג גל קצר יותר מוסט בזווית קטנה יותר, והטבעת מתכווצת באותו יחס.",
      },
    },
    {
      question: { en: "Why are there rings and not spots?", he: "מדוע יש טבעות ולא כתמים?" },
      answer: {
        en: "Because the sample is made of many small crystals pointing in all directions. Each would give spots of its own. Together the spots fill circles. A single crystal gives separate spots.",
        he: "כי הדגימה עשויה מגבישים קטנים רבים שפונים לכל הכיוונים. כל אחד לבדו היה נותן כתמים משלו. יחד הכתמים ממלאים מעגלים. גביש יחיד נותן כתמים נפרדים.",
      },
    },
    {
      question: { en: "What is the difference between electron and X-ray diffraction?", he: "מה ההבדל בין עקיפת אלקטרונים לעקיפת קרני רנטגן?" },
      answer: {
        en: "The geometry is the same. X-rays are scattered weakly, by the electrons in atoms, and pass through crystals that can be seen by eye. Electrons are scattered strongly, by the electric field inside atoms, so they suit thin films, surfaces and very small crystals, and they need a vacuum.",
        he: "הגאומטריה זהה. קרני רנטגן מתפזרות חלש, מהאלקטרונים שבאטומים, ועוברות דרך גבישים שאפשר לראות בעין. אלקטרונים מתפזרים חזק, מהשדה החשמלי שבתוך האטומים, ולכן הם מתאימים לשכבות דקות, למשטחים ולגבישים קטנים מאוד, והם זקוקים לריק.",
      },
    },
    {
      question: { en: "Who discovered electron diffraction?", he: "מי גילה את עקיפת האלקטרונים?" },
      answer: {
        en: "Clinton Davisson and Lester Germer in New York and, independently, George Paget Thomson with Alexander Reid in Aberdeen, all in 1927. The Nobel Prize of 1937 went to Davisson and Thomson.",
        he: "קלינטון דייוויסון ולסטר גרמר בניו יורק, ובאופן בלתי תלוי ג׳ורג׳ פאג׳ט תומסון עם אלכסנדר ריד באברדין, כולם ב־1927. פרס נובל של 1937 ניתן לדייוויסון ולתומסון.",
      },
    },
  ],
  related: [
    "davisson-germer-experiment",
    "braggs-law",
    "crystal-lattice",
    "de-broglie-wavelength",
    "electron-microscope",
    "matter-wave",
    "wave-particle-duality",
    "double-slit-diffraction",
  ],
  links: [
    {
      url: "https://doi.org/10.1103/PhysRev.30.705",
      label: { en: "C. Davisson and L. H. Germer, Diffraction of Electrons by a Crystal of Nickel (1927)", he: "ק׳ דייוויסון ול׳ ה׳ גרמר, עקיפת אלקטרונים בגביש של ניקל (1927)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nature.com/articles/119890a0",
      label: { en: "G. P. Thomson and A. Reid, Diffraction of Cathode Rays by a Thin Film (1927)", he: "ג׳ פ׳ תומסון וא׳ ריד, עקיפת קרניים קתודיות בשכבה דקה (1927)" },
      publisher: "Nature",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1937/ceremony-speech/",
      label: { en: "Presentation speech for the Nobel Prize in Physics 1937", he: "נאום ההצגה של פרס נובל לפיזיקה 1937" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v31.i1.34_1.online.pdf",
      label: { en: "R. K. Gehrenbeck, Electron diffraction: fifty years ago (1978)", he: "ר׳ ק׳ גרנבק, עקיפת אלקטרונים: לפני חמישים שנה (1978)" },
      publisher: "Physics Today",
    },
    {
      url: "https://physicstoday.aip.org/features/low-energy-electron-diffraction",
      label: { en: "L. H. Germer, Low-energy electron diffraction (1964)", he: "ל׳ ה׳ גרמר, עקיפת אלקטרונים באנרגיה נמוכה (1964)" },
      publisher: "Physics Today",
    },
    {
      url: "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Physical_Methods_in_Chemistry_and_Nano_Science_(Barron)/07%3A_Molecular_and_Solid_State_Structure/7.04%3A_Low_Energy_Electron_Diffraction",
      label: { en: "Low Energy Electron Diffraction", he: "עקיפת אלקטרונים באנרגיה נמוכה" },
      publisher: "LibreTexts",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/2011/press-release/",
      label: { en: "The Nobel Prize in Chemistry 2011: quasicrystals", he: "פרס נובל לכימיה 2011: קוואזי־גבישים" },
      publisher: "Nobel Prize Outreach",
    },
  ],
};
