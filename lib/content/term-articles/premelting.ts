import type { TermArticle } from "./types";

export const premelting: TermArticle = {
  seo: {
    title: { en: "Premelting: The Thin Liquid Film on Ice Below 0 °C", he: "קדם־התכה: שכבת הנוזל הדקה על קרח מתחת ל־⁦0 °C⁩" },
    description: { en: "Premelting is the loss of order at the surface of a solid below its melting point. Why ice carries a thin film, how thick it is and what it does.", he: "קדם־התכה היא אובדן הסדר בפני השטח של מוצק מתחת לנקודת ההתכה שלו. למה קרח נושא שכבה דקה דמוית נוזל, מה העובי שלה ומה היא עושה." },
  },
  definition: [
    {
      en: "Premelting is the melting of the surface of a solid below its melting point. The outermost layers of molecules lose the order of the crystal and move about, while everything beneath them stays solid. On ice the result is a film of water-like material a few molecules to some tens of molecules thick, at temperatures many degrees below 0 °C.",
      he: "קדם־התכה היא התכה של פני השטח של מוצק מתחת לנקודת ההתכה שלו. השכבות החיצוניות ביותר של המולקולות מאבדות את הסדר של הגביש ונעות ממקומן, וכל מה שמתחתיהן נשאר מוצק. על קרח נוצרת כך שכבה של חומר דמוי מים, שעובייה בין מולקולות אחדות לכמה עשרות מולקולות, בטמפרטורות של מעלות רבות מתחת ל־⁦0 °C⁩.",
    },
    {
      en: "The cause is that a surface has only one side. Inside ice every molecule is bonded to four neighbours. A molecule at the surface has fewer, so it takes less energy to shake it loose.",
      he: "הסיבה היא שלפני שטח יש רק צד אחד. בתוך הקרח כל מולקולה קשורה לארבע שכנות. למולקולה בפני השטח יש פחות, ולכן דרושה פחות אנרגיה כדי לנער אותה ממקומה.",
    },
    {
      scene: "MoltenLayersScene",
      caption: { en: "The outermost layers of ice lose their order first. The drawing shows ice from the side, with vapour above it. Below −16 °C one double layer of molecules is loose; above it, two. Every temperature on the slider is below the melting point.", he: "השכבות החיצוניות של הקרח מאבדות ראשונות את הסדר. האיור מראה קרח מהצד, ומעליו אדים. מתחת ל־⁦−16 °C⁩ משוחררת שכבה כפולה אחת של מולקולות, ומעל לזה שתיים. כל הטמפרטורות במחוון נמוכות מנקודת ההתכה." },
    },
    {
      en: "The film is not quite ordinary water. The crystal below keeps it partly in order, and for that reason many scientists call it a quasi-liquid layer. It is also stable: it does not freeze if you wait.",
      he: "השכבה אינה בדיוק מים רגילים. הגביש שמתחתיה שומר בה סדר חלקי, ולכן מדענים רבים קוראים לה שכבה קוואזי־נוזלית, כלומר כמעט נוזלית. היא גם יציבה: היא לא קופאת אם מחכים.",
    },
  ],
  sections: [
    {
      title: { en: "Why a film can be stable", he: "למה שכבה כזאת יכולה להיות יציבה" },
      blocks: [
        {
          en: "Any surface costs energy. The bare surface of a crystal can cost more than two surfaces together, one between solid and liquid and one between liquid and vapour. Then the solid lowers its energy by covering itself with its own liquid.",
          he: "כל פני שטח עולים אנרגיה. פני שטח חשופים של גביש יכולים לעלות יותר משני גבולות יחד, אחד בין מוצק לנוזל ואחד בין נוזל לאדים. אז המוצק מוריד את האנרגיה שלו כשהוא מתכסה בנוזל של עצמו.",
        },
        {
          en: "There is a price, since the film is a liquid at a temperature where the solid is the stable [[term:phase|phase]]. The price grows with the thickness and with the distance to the melting point. The film settles where the gain and the price balance. As the melting point comes nearer, the price falls and the film thickens.",
          he: "יש לזה מחיר, כי השכבה היא נוזל בטמפרטורה שבה המוצק הוא ה[[term:phase|פאזה]] היציבה. המחיר גדל עם העובי ועם המרחק מנקודת ההתכה. השכבה מתייצבת במקום שבו הרווח והמחיר מתאזנים. ככל שנקודת ההתכה מתקרבת, המחיר יורד והשכבה מתעבה.",
        },
        {
          en: "Premelting explains why crystals are so hard to overheat. Water can be cooled below 0 °C and stay liquid, which is called [[term:supercooling|supercooling]]. Ice with a free surface cannot be warmed above 0 °C and stay solid, because its melting has already begun.",
          he: "קדם־התכה מסבירה למה כל כך קשה לחמם גבישים מעל נקודת ההתכה. מים אפשר לקרר מתחת ל־⁦0 °C⁩ והם יישארו נוזליים, מה שנקרא [[term:supercooling|קירור יתר]]. קרח שפני השטח שלו חופשיים אי אפשר לחמם מעל ⁦0 °C⁩ ולהשאיר מוצק, כי ההתכה שלו כבר התחילה.",
        },
      ],
    },
    {
      title: { en: "How thick is the film?", he: "מה העובי של השכבה?" },
      blocks: [
        {
          en: "That the film exists is agreed. Its thickness is not. Estimates for ice about two degrees below the melting point run from 2 nm to 80 nm, depending on the method.",
          he: "על קיומה של השכבה יש הסכמה. על העובי שלה אין. ההערכות לקרח בערך שתי מעלות מתחת לנקודת ההתכה נעות בין ⁦2 nm⁩ ל־⁦80 nm⁩, לפי השיטה.",
        },
        {
          scene: "FilmThicknessScene",
          caption: { en: "Measured thicknesses of the film on ice do not agree. Each ring is a published estimate; choose a method to see its own. The dashed curve is the law for a film held by the forces between molecules. No single height of the curve suits them all.", he: "המדידות של עובי השכבה על קרח לא מסכימות זו עם זו. כל טבעת היא הערכה שפורסמה; בחרו שיטה כדי לראות את ההערכות שלה. העקומה המקווקוות היא החוק לשכבה שהכוחות בין המולקולות מחזיקים. אין גובה אחד של העקומה שמתאים לכולן." },
        },
        {
          en: "Part of the reason is that each method sees something else. One reacts to the lost order, another to the density, a third to how softly the surface gives way. Dirt matters too: a trace of salt thickens the film. A recent review keeps only measurements that do not touch the ice. It finds less than 10 nm at temperatures up to −1 °C.",
          he: "חלק מהסיבה הוא שכל שיטה רואה משהו אחר. אחת מגיבה לסדר שאבד, אחרת לצפיפות, ושלישית לרכות שבה פני השטח נכנעים. גם לכלוך משפיע: שריד של מלח מעבה את השכבה. סקירה מהזמן האחרון משאירה רק מדידות שלא נוגעות בקרח. היא מוצאת פחות מ־⁦10 nm⁩ בטמפרטורות של עד ⁦−1 °C⁩.",
        },
        {
          en: "It is also open whether the film grows without limit at 0 °C. Drops of water have been seen sitting on ice at the melting point and not spreading. This suggests that on clean ice the film stays thin.",
          he: "גם השאלה אם השכבה גדלה בלי גבול ב־⁦0 °C⁩ עוד פתוחה. נצפו טיפות מים שיושבות על קרח בנקודת ההתכה ולא מתפשטות עליו. זה רומז שעל קרח נקי השכבה נשארת דקה.",
        },
      ],
    },
    {
      title: { en: "What it does in the world", he: "מה היא עושה בעולם" },
      blocks: [
        {
          en: "Snowballs hold together and separate ice cubes freeze into a lump, because the films on two pieces meet and freeze where they touch. This is what drew [[person:michael-faraday|Michael Faraday]] to the subject in 1842.",
          he: "כדורי שלג לא מתפוררים, וקוביות קרח נפרדות קופאות לגוש אחד, כי השכבות של שתי חתיכות נפגשות וקופאות במקום המגע. זה מה שמשך את [[person:michael-faraday|מייקל פאראדיי]] לנושא ב־1842.",
        },
        {
          en: "In frozen ground, water creeps through the films around grains of soil towards colder places and freezes there into lenses of pure ice. The ground is lifted. The pressure can reach about 1.1 MPa for each degree below freezing, enough to break roads. The swelling of water on freezing is not the main cause: soil soaked with benzene heaves as well, although benzene shrinks when it freezes.",
          he: "בקרקע קפואה מים זוחלים דרך השכבות שסביב גרגירי האדמה אל מקומות קרים יותר, וקופאים שם לעדשות של קרח טהור. הקרקע מתרוממת. הלחץ יכול להגיע בערך ל־⁦1.1 MPa⁩ לכל מעלה מתחת לנקודת הקיפאון, וזה מספיק כדי לשבור כבישים. ההתפשטות של מים כשהם קופאים אינה הסיבה העיקרית: גם אדמה ספוגה בבנזן מתרוממת, אף שבנזן מתכווץ כשהוא קופא.",
        },
        {
          en: "The films are thought to carry charge between ice particles that collide in a thundercloud, and to help the grains of a glacier slide over one another.",
          he: "משערים שהשכבות מעבירות מטען בין חלקיקי קרח שמתנגשים בענן רעמים, ושהן עוזרות לגרגירים של קרחון להחליק זה על פני זה.",
        },
      ],
    },
    {
      title: { en: "Premelting and slippery ice", he: "קדם־התכה וקרח חלקלק" },
      blocks: [
        {
          en: "A common explanation of skating says that the pressure of the blade melts the ice. The numbers do not support it. The blade of a standing skater presses with about 34 atmospheres, and by the [[term:clausius-clapeyron-relation|Clausius–Clapeyron relation]] this lowers the melting point by 0.25 K. People skate on ice far colder than that.",
          he: "הסבר נפוץ להחלקה על קרח אומר שהלחץ של הלהב ממיס את הקרח. המספרים לא תומכים בו. הלהב של מחליק שעומד במקום לוחץ בערך ב־34 אטמוספרות, ולפי [[term:clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]] זה מוריד את נקודת ההתכה ב־⁦0.25 K⁩. אנשים מחליקים על קרח קר מזה בהרבה.",
        },
        {
          en: "Premelting gives a loose layer with no pressure at all, and friction adds heat once the blade moves. How much each contributes, above all in very cold ice, is still studied. The numbers are worked out on the page about [[/thermodynamics/the-clausius-clapeyron-relation|the Clausius–Clapeyron relation]].",
          he: "קדם־התכה נותנת שכבה משוחררת בלי שום לחץ, והחיכוך מוסיף חום מרגע שהלהב נע. כמה תורם כל אחד מהם, בעיקר בקרח קר מאוד, עדיין נחקר. החישוב מופיע בעמוד על [[/thermodynamics/the-clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]].",
        },
        {
          en: "Pressure melting and premelting are different things. Pressure melting happens throughout the ice, because the melting point itself has moved. Premelting happens at a surface, at ordinary pressure, with the melting point unchanged.",
          he: "התכה בלחץ וקדם־התכה הן שני דברים שונים. התכה בלחץ מתרחשת בכל נפח הקרח, כי נקודת ההתכה עצמה זזה. קדם־התכה מתרחשת בפני השטח, בלחץ רגיל, ונקודת ההתכה לא משתנה.",
        },
      ],
    },
    {
      title: { en: "Not only ice", he: "לא רק קרח" },
      blocks: [
        {
          en: "Premelting has been found in metals, in frozen gases and in many other solids. On one face of a lead crystal the first signs appear about 100 K below the melting point, and the film grows without limit as that point is approached. Solid argon and neon begin to melt at the surface at about eight tenths of their melting temperature in kelvin.",
          he: "קדם־התכה נמצאה במתכות, בגזים קפואים ובמוצקים רבים אחרים. על פאה אחת של גביש עופרת מופיעים הסימנים הראשונים בערך ⁦100 K⁩ מתחת לנקודת ההתכה, והשכבה גדלה בלי גבול ככל שמתקרבים לנקודה הזאת. ארגון מוצק וניאון מוצק מתחילים להינמס בפני השטח בערך בשמונה עשיריות מטמפרטורת ההתכה שלהם בקלווין.",
        },
        {
          en: "Not every surface does it. How closely the atoms are packed matters, and one face of a crystal may premelt while another stays dry.",
          he: "לא כל פני שטח עושים זאת. חשוב כמה צפופים בהם האטומים, וייתכן שבפאה אחת של גביש תהיה קדם־התכה ופאה אחרת תישאר יבשה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\gamma_{sv} > \\gamma_{sl} + \\gamma_{lv}",
      text: { en: "The condition for a film. γ is the energy per area of a surface: solid to vapour (sv), solid to liquid (sl) and liquid to vapour (lv).", he: "התנאי להיווצרות שכבה. γ היא האנרגיה ליחידת שטח של גבול: בין מוצק לאדים (⁦sv⁩), בין מוצק לנוזל (⁦sl⁩) ובין נוזל לאדים (⁦lv⁩)." },
    },
    {
      tex: "d \\propto (T_m - T)^{-1/3}",
      text: { en: "Thickness d of a film held by van der Waals forces, near the melting point T_m. Eight times closer to it, the film is twice as thick.", he: "העובי d של שכבה שכוחות ואן דר ואלס מחזיקים, קרוב לנקודת ההתכה ⁦T_m⁩. במרחק קטן פי שמונה ממנה השכבה עבה פי שניים." },
    },
    {
      tex: "P_{\\text{max}} = \\rho\\,L\\,\\frac{T_m - T}{T_m}",
      text: { en: "Largest pressure that ice fed through a premelted film can exert. ρ is the density of ice and L its latent heat per kilogram. It gives 1.1 MPa for each kelvin.", he: "הלחץ הגדול ביותר שיכול להפעיל קרח שמקבל מים דרך שכבה של קדם־התכה. ρ היא צפיפות הקרח ו־L החום הכמוס שלו לקילוגרם. התוצאה היא ⁦1.1 MPa⁩ לכל קלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
  ],
  table: {
    title: { en: "Estimates of the film on ice", he: "הערכות לעובי השכבה על קרח" },
    intro: { en: "Collected in a review by Slater and Michaelides (2019). Temperatures are rounded. The simulation used a cubic form of ice.", he: "מתוך סקירה של סלייטר ומיכאלידס (2019). הטמפרטורות מעוגלות. בהדמיה השתמשו בצורה קובית של קרח." },
    header: [{ en: "Method", he: "שיטה" }, { en: "Year", he: "שנה" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Thickness", he: "עובי" }],
    rows: [
      [{ en: "Proton scattering", he: "פיזור פרוטונים" }, "1978", "−2 °C", "80 nm"],
      [{ en: "Reflected light", he: "אור מוחזר" }, "1987", "−1 °C", "20–30 nm"],
      [{ en: "Reflected light", he: "אור מוחזר" }, "1993", "−0.1 °C", "18 nm"],
      [{ en: "X-ray scattering", he: "פיזור קרני רנטגן" }, "1995", "−0.3 °C", "50 nm"],
      [{ en: "Atomic force microscope", he: "מיקרוסקופ כוח אטומי" }, "2000", "−1 °C", "32 nm"],
      [{ en: "Atomic force microscope", he: "מיקרוסקופ כוח אטומי" }, "2000", "−10 °C", "11 nm"],
      [{ en: "Electrons set free by X-rays", he: "אלקטרונים שקרני רנטגן שחררו" }, "2002", "−2 °C", "2 nm"],
      [{ en: "Computer simulation", he: "הדמיית מחשב" }, "—", "−0.25 °C", "1.8 nm"],
    ],
  },
  timeline: [
    {
      year: "1842",
      title: { en: "Faraday's notebook", he: "המחברת של פאראדיי" },
      text: { en: "On 8 September [[person:michael-faraday|Michael Faraday]] writes about wet snow that freezes into a lump when it is squeezed, and about pieces of ice that freeze together.", he: "ב־8 בספטמבר [[person:michael-faraday|מייקל פאראדיי]] כותב על שלג רטוב שקופא לגוש כשלוחצים אותו, ועל חתיכות קרח שקופאות יחד." },
    },
    {
      year: "1850",
      title: { en: "The idea in public", he: "הרעיון יוצא לציבור" },
      text: { en: "Faraday explains the freezing together of ice by a film of water on its surface. James Thomson, and others with him, prefer an explanation by pressure.", he: "פאראדיי מסביר את הקפיאה של חתיכות קרח זו לזו בשכבת מים על פני השטח. ג׳יימס תומסון, ואחרים איתו, מעדיפים הסבר שמבוסס על לחץ." },
    },
    {
      year: "1910",
      title: { en: "Crystals melt from outside", he: "גבישים נמסים מבחוץ" },
      text: { en: "Gustav Tammann suggests that crystals in general begin to melt at the surface.", he: "גוסטב טמאן מציע שגבישים באופן כללי מתחילים להינמס בפני השטח." },
    },
    {
      year: "1985",
      title: { en: "Seen on lead", he: "רואים זאת בעופרת" },
      text: { en: "Joost Frenken and Friso van der Veen scatter protons from a lead crystal and watch its surface lose its order below the melting point.", he: "יוסט פרנקן ופריסו ואן דר וין מפזרים פרוטונים מגביש עופרת, ורואים איך פני השטח שלו מאבדים את הסדר מתחת לנקודת ההתכה." },
    },
    {
      year: "2006",
      title: { en: "A review of premelted ice", he: "סקירה על קדם־התכה בקרח" },
      text: { en: "Greg Dash, Alan Rempel and John Wettlaufer gather what is known, from frost heave to lightning.", he: "גרג דאש, אלן רמפל וג׳ון וטלאופר אוספים את הידוע, מהתרוממות קרקע בקיפאון ועד ברקים." },
    },
    {
      year: "2017",
      title: { en: "Layer by layer", he: "שכבה אחר שכבה" },
      text: { en: "A team using laser light on single crystals finds that the second double layer of ice melts in a step at −16 °C.", he: "צוות שמשתמש באור לייזר על גבישים יחידים מוצא שהשכבה הכפולה השנייה של הקרח נמסה במדרגה, ב־⁦−16 °C⁩." },
    },
  ],
  questions: [
    {
      question: { en: "What is premelting?", he: "מהי קדם־התכה?" },
      answer: { en: "The loss of crystal order at the surface of a solid below its melting point. On ice it gives a thin film that behaves much like water.", he: "אובדן הסדר הגבישי בפני השטח של מוצק מתחת לנקודת ההתכה שלו. על קרח היא יוצרת שכבה דקה שמתנהגת במידה רבה כמו מים." },
    },
    {
      question: { en: "Is there liquid water on ice below 0 °C?", he: "האם יש מים נוזליים על קרח מתחת ל־⁦0 °C⁩?" },
      answer: { en: "There is a thin, loose layer, partly ordered by the ice below it. Its outermost part is already mobile tens of degrees below zero. Whether to call it liquid is partly a matter of words.", he: "יש שכבה דקה ומשוחררת, שהקרח שמתחתיה שומר בה סדר חלקי. החלק החיצוני ביותר שלה נע כבר בעשרות מעלות מתחת לאפס. השאלה אם לקרוא לה נוזל היא בחלקה עניין של מילים." },
    },
    {
      question: { en: "Is ice slippery because of premelting?", he: "האם קרח חלקלק בגלל קדם־התכה?" },
      answer: { en: "Partly. The loose layer and the heat of friction are the usual explanation, and the share of each is still studied. The pressure of a skate is far too small to melt cold ice.", he: "בחלקו. השכבה המשוחררת וחום החיכוך הם ההסבר המקובל, וחלקו של כל אחד מהם עדיין נחקר. הלחץ של מחליקיים קטן בהרבה ממה שדרוש כדי להמיס קרח קר." },
    },
    {
      question: { en: "How thick is the quasi-liquid layer on ice?", he: "מה העובי של השכבה הקוואזי־נוזלית על קרח?" },
      answer: { en: "Estimates range from about 1 nm to 100 nm just below 0 °C. Methods that do not touch the ice tend to give less than 10 nm.", he: "ההערכות נעות בין ⁦1 nm⁩ ל־⁦100 nm⁩ בערך, מעט מתחת ל־⁦0 °C⁩. שיטות שלא נוגעות בקרח נוטות לתת פחות מ־⁦10 nm⁩." },
    },
    {
      question: { en: "What is the difference between premelting and pressure melting?", he: "מה ההבדל בין קדם־התכה להתכה בלחץ?" },
      answer: { en: "Pressure melting lowers the melting point of the whole piece of ice. Premelting happens only at the surface and needs no extra pressure.", he: "התכה בלחץ מורידה את נקודת ההתכה של כל גוש הקרח. קדם־התכה מתרחשת רק בפני השטח ואינה זקוקה ללחץ נוסף." },
    },
  ],
  related: ["clausius-clapeyron-relation", "phase", "phase-transition", "latent-heat-of-fusion", "supercooling", "phase-diagram", "coexistence-curve"],
  links: [
    {
      url: "https://darkwing.uoregon.edu/~rempel/12_RMP06re.pdf",
      label: { en: "The physics of premelted ice and its geophysical consequences (Dash, Rempel and Wettlaufer, 2006)", he: "הפיזיקה של קדם־התכה בקרח והשפעותיה הגאופיזיות (דאש, רמפל ווטלאופר, 2006)" },
      publisher: "Reviews of Modern Physics",
    },
    {
      url: "https://discovery.ucl.ac.uk/10074321/1/Slater_NATREVCHEM-18-079-Clean_1542893503_15_clean.pdf",
      label: { en: "Surface premelting of water ice, a review (Slater and Michaelides, 2019)", he: "קדם־התכה בפני השטח של קרח מים, סקירה (סלייטר ומיכאלידס, 2019)" },
      publisher: "UCL Discovery",
    },
    {
      url: "https://ir.amolf.nl/pub/6801/16270OA.pdf",
      label: { en: "Bilayer-by-bilayer surface melting of ice (Sánchez and others, 2017)", he: "התכה של פני השטח של קרח, שכבה כפולה אחר שכבה כפולה (סנצ׳ז ואחרים, 2017)" },
      publisher: "AMOLF",
    },
    {
      url: "https://arxiv.org/pdf/2509.13221",
      label: { en: "The key physics of ice premelting, a recent review", he: "הפיזיקה העיקרית של קדם־התכה בקרח, סקירה מהזמן האחרון" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/pdf/0808.2488",
      label: { en: "The largest pressure in frost heave (Libbrecht, 2008)", he: "הלחץ הגדול ביותר בהתרוממות קרקע בקיפאון (ליברכט, 2008)" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Frost_heaving",
      label: { en: "Frost heave and Stephen Taber's experiments", he: "התרוממות קרקע בקיפאון והניסויים של סטיבן טייבר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.quantamagazine.org/why-is-ice-slippery-a-new-hypothesis-slides-into-the-chat-20251208/",
      label: { en: "Why ice is slippery: pressure, premelting, friction and what is still open", he: "למה קרח חלקלק: לחץ, קדם־התכה, חיכוך ומה שעוד פתוח" },
      publisher: "Quanta Magazine",
    },
  ],
};
