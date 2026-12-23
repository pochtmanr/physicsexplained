import type { TermArticle } from "./types";

export const electronBiprism: TermArticle = {
  seo: {
    title: { en: "Electron Biprism: How a Charged Wire Makes Fringes", he: "דו־מנסרה לאלקטרונים: איך חוט טעון יוצר פסים" },
    description: { en: "An electron biprism is a thin charged filament that bends two halves of an electron beam together. How it works, its formula, real numbers and uses.", he: "דו־מנסרה לאלקטרונים היא חוט דק וטעון שמכופף שני חצאים של אלומת אלקטרונים זה אל זה. איך היא פועלת, הנוסחה, מספרים אמיתיים ושימושים." },
  },
  definition: [
    {
      en: "An electron biprism is a very thin, electrically charged filament stretched across a beam of electrons. Electrons that pass on one side are bent one way, and those on the other side the other way, so that the two halves of the beam overlap behind the filament. In the overlap they interfere, and evenly spaced fringes appear.",
      he: "דו־מנסרה לאלקטרונים היא חוט דק מאוד, טעון חשמלית, המתוח לרוחב אלומה של אלקטרונים. אלקטרונים שעוברים מצד אחד שלו מוסטים לכיוון אחד, ואלה שעוברים מהצד האחר מוסטים לכיוון ההפוך, ולכן שני חצאי האלומה חופפים מאחורי החוט. במקום החפיפה הם מתאבכים, ומופיעים פסים במרווחים שווים.",
    },
    {
      en: "It does for electrons what two slits or a glass double prism do for light. The filament is under a thousandth of a millimetre thick and sits midway between two earthed metal plates. A few volts are enough. Gottfried Möllenstedt and his student Heinrich Düker built it in Tübingen in the 1950s.",
      he: "היא עושה לאלקטרונים מה ששני סדקים, או דו־מנסרה מזכוכית, עושים לאור. עובי החוט קטן מאלפית המילימטר, והוא עומד בדיוק באמצע בין שני לוחות מתכת מוארקים. די בוולטים אחדים. גוטפריד מלנשטט והסטודנט שלו היינריך דיקר בנו אותה בטיבינגן בשנות ה־50 של המאה ה־20.",
    },
    {
      en: "Most of the famous pictures of single electrons building up fringes were made with a biprism and not with slits. It is also the heart of electron holography.",
      he: "רוב התמונות המפורסמות של אלקטרונים בודדים שבונים פסים נעשו בדו־מנסרה ולא בסדקים. היא גם הלב של הולוגרפיית אלקטרונים.",
    },
    {
      scene: "ElectronBiprismScene",
      caption: {
        en: "A charged filament folds the two halves of a beam together. Raise the filament voltage from zero: the halves meet, the overlap grows and the fringes in the graph get finer. A negative voltage pushes the halves apart.",
        he: "חוט טעון מקפל שני חצאים של אלומה זה אל זה. העלו את מתח החוט מאפס: החצאים נפגשים, החפיפה גדלה והפסים בגרף נעשים צפופים יותר. מתח שלילי מרחיק את החצאים זה מזה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why every electron is bent by the same angle", he: "מדוע כל אלקטרון מוסט באותה זווית" },
      blocks: [
        {
          en: "The field of a charged wire is strong close to it and weak far away. So one would expect electrons that pass close by to be bent more, and the beam to be smeared out. It is not. An electron farther out feels a weaker force but feels it over a longer stretch, and the two effects cancel exactly in the field of a long wire.",
          he: "השדה של חוט טעון חזק קרוב אליו וחלש רחוק ממנו. לכן היה אפשר לצפות שאלקטרונים שעוברים קרוב יוסטו יותר, ושהאלומה תימרח. זה לא קורה. אלקטרון רחוק יותר מרגיש כוח חלש יותר, אבל לאורך קטע ארוך יותר, ובשדה של חוט ארוך שתי ההשפעות מקזזות זו את זו בדיוק.",
        },
        {
          en: "Each half of the beam is therefore turned as a whole, by one small angle $\\alpha$, as if by a prism. That is where the name comes from: two prisms base to base, a *biprism*. For a filament at 10 volts and electrons of 50 kilovolts the angle is about 36 millionths of a radian. Over 32 centimetres that shifts each half by a hundredth of a millimetre.",
          he: "לכן כל חצי של האלומה פונה כגוש אחד, בזווית קטנה אחת $\\alpha$, כמו במנסרה. מכאן השם: שתי מנסרות, בסיס אל בסיס, הן *דו־מנסרה*. בחוט של 10 וולט ובאלקטרונים של 50 קילו־וולט הזווית היא כ־36 מיליוניות הרדיאן. לאורך 32 סנטימטרים היא מזיזה כל חצי במאית המילימטר.",
        },
        { heading: { en: "Two sources that are not there", he: "שני מקורות שאינם קיימים" } },
        {
          en: "Trace the bent rays straight back, and each half seems to come from its own point beside the real source. These two *virtual sources* are perfectly in step, because both are images of one source. In the figure they are 2.9 micrometres apart at 10 volts. The fringes behind are the same as those from two such points, and the formula for the double slit applies: spacing equals wavelength times distance, divided by the separation.",
          he: "המשיכו את הקרניים המוסטות לאחור בקו ישר, וכל חצי ייראה כאילו הוא יוצא מנקודה משלו, לצד המקור האמיתי. שני *המקורות המדומים* האלה נמצאים בדיוק באותו מופע, כי שניהם דמויות של מקור אחד. באיור המרחק ביניהם הוא ⁦2.9⁩ מיקרומטרים ב־10 וולט. הפסים שמאחור זהים לפסים משתי נקודות כאלה, ולכן תקפה הנוסחה של שני סדקים: המרווח הוא אורך הגל כפול המרחק, חלקי המרחק בין המקורות.",
        },
        {
          en: "The numbers are extreme. The wave of a 50 kV electron is 5.4 picometres long, dozens of times less than the width of an atom. The fringes are about 0.7 micrometres apart, still too fine to see. Magnetic lenses enlarge them: in the experiment at Hitachi 2000 times, to 1.4 millimetres.",
          he: "המספרים קיצוניים. אורך הגל של אלקטרון של ⁦50 kV⁩ הוא ⁦5.4⁩ פיקומטרים, קטן פי עשרות מרוחב של אטום. המרחק בין הפסים הוא כ־⁦0.7⁩ מיקרומטר, ועדיין אי אפשר לראות אותם. עדשות מגנטיות מגדילות אותם: בניסוי בהיטאצ׳י פי 2000, ל־⁦1.4⁩ מילימטרים.",
        },
      ],
    },
    {
      title: { en: "Why not simply use two slits?", he: "מדוע לא פשוט להשתמש בשני סדקים?" },
      blocks: [
        {
          en: "Slits for electrons must be real openings in a thin metal foil, less than a micrometre wide, and the foil stops most of the beam. [[person:claus-jonsson|Claus Jönsson]], also in Tübingen, managed it around 1960 with slits half a micrometre wide in copper. It was a feat of craftsmanship. A biprism blocks only the shadow of a thin wire and lets nearly all electrons take part. Its fringe spacing can be changed by turning a knob.",
          he: "סדקים לאלקטרונים חייבים להיות פתחים אמיתיים ברדיד מתכת דק, צרים ממיקרומטר, והרדיד עוצר את רוב האלומה. [[person:claus-jonsson|קלאוס ינסון]], גם הוא בטיבינגן, הצליח בכך סביב 1960 עם סדקים ברוחב חצי מיקרומטר בנחושת. זה היה הישג של אומנות מלאכה. דו־מנסרה חוסמת רק את הצל של חוט דק, וכמעט כל האלקטרונים משתתפים. את המרחק בין הפסים אפשר לשנות בסיבוב של כפתור.",
        },
        {
          en: "Is it still the [[term:double-slit-diffraction|double-slit experiment]]? In what matters, yes. An electron has two ways to the screen, past one side of the filament or past the other, and the [[term:probability-amplitude|amplitudes]] of the two ways are added. But there are no slits, and an honest account says so. The [[/quantum/the-double-slit-one-at-a-time|topic on the double slit]] keeps the two kinds of experiment apart.",
          he: "האם זה עדיין [[term:double-slit-diffraction|ניסוי שני הסדקים]]? במה שחשוב, כן. לאלקטרון יש שתי דרכים אל המסך, מצד אחד של החוט או מהצד האחר, ו[[term:probability-amplitude|המשרעות]] של שתי הדרכים מתחברות. אבל סדקים אין כאן, ותיאור ישר אומר זאת. [[/quantum/the-double-slit-one-at-a-time|הפרק על שני הסדקים]] מבדיל בין שני סוגי הניסויים.",
        },
        {
          en: "In 1989 [[person:akira-tonomura|Akira Tonomura]] and his colleagues sent about 1000 electrons a second past a biprism. On average they were more than a hundred kilometres apart, in an instrument 1.5 metres long, so there was hardly ever more than one inside. The pictures they published show 10, 100, 3000, 20,000 and 70,000 electrons. The first look random, and the last show clear fringes. A group in Bologna had filmed single electrons with a biprism in the 1970s, and the two groups later disagreed over how much that film had shown.",
          he: "ב־1989 שלחו [[person:akira-tonomura|אקירה טונומורה]] ועמיתיו כ־1000 אלקטרונים בשנייה דרך דו־מנסרה. המרחק הממוצע ביניהם היה יותר ממאה קילומטרים, במכשיר שאורכו ⁦1.5⁩ מטרים, ולכן כמעט אף פעם לא היה בו יותר מאלקטרון אחד. התמונות שפרסמו מראות 10, 100, 3000, 20,000 ו־70,000 אלקטרונים. הראשונות נראות אקראיות, ובאחרונות יש פסים ברורים. קבוצה בבולוניה הסריטה אלקטרונים בודדים בדו־מנסרה כבר בשנות ה־70, ומאוחר יותר נחלקו שתי הקבוצות בשאלה כמה הראה הסרט ההוא.",
        },
      ],
    },
    {
      title: { en: "What it is used for", he: "למה היא משמשת" },
      blocks: [
        {
          en: "**Electron holography.** Let one half of the beam pass through a thin sample and the other half through empty space, and fold them together. The fringes are shifted wherever the sample has delayed the wave. From the shift one can map electric and magnetic fields inside materials, which an ordinary [[term:electron-microscope|electron microscope]] does not show.",
          he: "**הולוגרפיית אלקטרונים.** תנו לחצי אחד של האלומה לעבור בדגימה דקה ולחצי האחר לעבור במרחב ריק, וקפלו אותם יחד. הפסים מוסטים בכל מקום שבו הדגימה עיכבה את הגל. מההסטה אפשר למפות שדות חשמליים ומגנטיים בתוך חומרים, ואותם [[term:electron-microscope|מיקרוסקופ אלקטרונים]] רגיל אינו מראה.",
        },
        {
          en: "**The [[term:aharonov-bohm-effect|Aharonov–Bohm effect]].** Theory says that a magnetic field can shift the fringes even if no electron touches it, as long as it lies between the two paths. A biprism is the natural tool to test this. The figure shows the version that Tonomura's group published in 1986, with a tiny ring magnet wrapped in a superconductor.",
          he: "**[[term:aharonov-bohm-effect|אפקט אהרונוב–בוהם]].** לפי התאוריה, שדה מגנטי יכול להזיז את הפסים גם אם אף אלקטרון אינו נוגע בו, ובלבד שהוא נמצא בין שני המסלולים. דו־מנסרה היא הכלי הטבעי לבדוק זאת. האיור מראה את הגרסה שפרסמה הקבוצה של טונומורה ב־1986, עם מגנט זעיר בצורת טבעת עטוף במוליך־על.",
        },
        {
          scene: "TonomuraRingScene",
          caption: {
            en: "Fringes are shifted by a magnetic field that no electron touches. A ring magnet is sealed in a superconductor. One part of the electron wave goes through its hole, the other passes outside. A biprism brings the two together so that the shift can be read.",
            he: "פסים מוסטים בגלל שדה מגנטי שאף אלקטרון אינו נוגע בו. מגנט בצורת טבעת אטום בתוך מוליך־על. חלק אחד של גל האלקטרון עובר דרך החור שלו, החלק האחר עובר בחוץ. דו־מנסרה מפגישה את שניהם, וכך אפשר לקרוא את ההסטה.",
          },
        },
        {
          en: "**Testing a beam.** Fringes appear only as far as the two halves of the beam are still in step. How many are seen, and how clear they are, measures the [[term:coherence-length|coherence]] of an electron source.",
          he: "**בדיקה של אלומה.** פסים מופיעים רק כל עוד שני חצאי האלומה עדיין מתואמים. מספר הפסים שרואים, והבהירות שלהם, מודדים את ה[[term:coherence-length|קוהרנטיות]] של מקור אלקטרונים.",
        },
        {
          en: "To compare electrons with neutrons, helium and C₆₀ behind real slits, use the [[/play/matter-wave-lab|Matter Wave Lab]].",
          he: "כדי להשוות אלקטרונים לנייטרונים, להליום ול־⁦C₆₀⁩ מאחורי סדקים אמיתיים, היכנסו ל[[/play/matter-wave-lab|מעבדת גלי החומר]].",
        },
      ],
    },
    {
      title: { en: "An accident with a tungsten wire", he: "תאונה עם חוט טונגסטן" },
      blocks: [
        {
          en: "Hannes Lichte, who later worked in the same laboratory, has told how it began. In 1953 a tungsten wire was put into an electron microscope to block the direct beam. The wire became charged, and the picture showed everything twice: two images of each needle of zinc oxide. The charged wire had split the beam.",
          he: "הנס ליכטה, שעבד מאוחר יותר באותה מעבדה, סיפר איך זה התחיל. ב־1953 הוכנס חוט טונגסטן למיקרוסקופ אלקטרונים כדי לחסום את האלומה הישירה. החוט נטען, והתמונה הראתה הכול כפול: שתי דמויות של כל מחט של תחמוצת אבץ. החוט הטעון פיצל את האלומה.",
        },
        {
          en: "Möllenstedt saw what could be made of it. If a charged wire can part a beam, one with the opposite charge can bring two halves together, and if electrons are waves there must be fringes. The wire had to be about a thousandth of a millimetre thick, or its shadow would be wider than the overlap. The story goes that spiders were kept to supply threads, which were then coated with gold. The first fringes were published in 1955, and a full paper followed in 1956.",
          he: "מלנשטט הבין מה אפשר לעשות מזה. אם חוט טעון יכול להפריד אלומה, חוט במטען הפוך יכול להפגיש שני חצאים, ואם אלקטרונים הם גלים חייבים להופיע פסים. החוט היה צריך להיות בעובי של כאלפית המילימטר, אחרת הצל שלו היה רחב מהחפיפה. מספרים שגידלו עכבישים כדי לקבל מהם קורים, ואת הקורים ציפו בזהב. הפסים הראשונים פורסמו ב־1955, ומאמר מלא בא ב־1956.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\alpha = \\frac{\\pi e V_f}{p\\,v\\,\\ln(b/a)}",
      text: { en: "Angle by which each half of the beam is bent. V_f is the filament voltage, a its radius, b the distance to the earthed plates; p and v are the electron's momentum and speed. The distance at which the electron passes does not appear.", he: "הזווית שבה מוסט כל חצי של האלומה. ⁦V_f⁩ הוא מתח החוט, ⁦a⁩ הרדיוס שלו ו־⁦b⁩ המרחק ללוחות המוארקים; ⁦p⁩ ו־⁦v⁩ הם התנע והמהירות של האלקטרון. המרחק שבו עובר האלקטרון אינו מופיע בנוסחה." },
    },
    {
      tex: "s = \\frac{\\lambda\\,(l + l')}{2\\alpha\\,l}",
      text: { en: "Fringe spacing for a source at distance l before the filament and a plane at distance l′ behind it. The bottom line is the distance between the two virtual sources.", he: "המרחק בין הפסים עבור מקור במרחק ⁦l⁩ לפני החוט ומישור במרחק ⁦l′⁩ מאחוריו. המכנה הוא המרחק בין שני המקורות המדומים." },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "w = 2\\alpha\\,l' - 2a\\,\\frac{l + l'}{l}",
      text: { en: "Width of the overlap. The second term is the shadow of the filament, which must be covered before any fringe can form.", he: "רוחב החפיפה. האיבר השני הוא הצל של החוט, שחייבים לכסות לפני שיכול להיווצר פס כלשהו." },
    },
    {
      tex: "\\lambda = \\frac{h}{p}",
      text: { en: "The electron's de Broglie wavelength, set by the voltage that accelerated it.", he: "אורך גל דה ברויי של האלקטרון, שנקבע לפי המתח שהאיץ אותו." },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
  ],
  table: {
    title: { en: "What the filament voltage does", he: "מה עושה מתח החוט" },
    intro: { en: "Computed for electrons of 50 kV (wavelength 5.36 pm) with a filament of radius 0.5 µm, plates 5 mm away, with the source 4 cm before the filament and the fringes 32 cm behind it. Voltages, filament and plates follow Tonomura's paper of 1989. The two distances are chosen so that at 10 V the halves cross at the paper's angle, 8 millionths of a radian.", he: "חושב לאלקטרונים של ⁦50 kV⁩ (אורך גל ⁦5.36 pm⁩), עם חוט ברדיוס ⁦0.5 µm⁩, לוחות במרחק ⁦5 mm⁩, מקור ⁦4 cm⁩ לפני החוט ופסים ⁦32 cm⁩ מאחוריו. המתחים, החוט והלוחות הם לפי המאמר של טונומורה מ־1989. שני המרחקים נבחרו כך שב־⁦10 V⁩ החצאים יצטלבו בזווית שבמאמר, 8 מיליוניות הרדיאן." },
    header: [
      { en: "Filament", he: "מתח החוט" },
      { en: "Bend α", he: "הסטה ⁦α⁩" },
      { en: "Virtual sources apart", he: "המרחק בין המקורות המדומים" },
      { en: "Overlap", he: "חפיפה" },
      { en: "Fringe spacing", he: "המרחק בין הפסים" },
      { en: "Fringes in the overlap", he: "מספר הפסים בחפיפה" },
    ],
    rows: [
      ["5 V", "17.9 µrad", "1.4 µm", "2.4 µm", "1.35 µm", "2"],
      ["10 V", "35.7 µrad", "2.9 µm", "13.8 µm", "0.67 µm", "21"],
      ["15 V", "53.6 µrad", "4.3 µm", "25.3 µm", "0.45 µm", "56"],
      ["20 V", "71.4 µrad", "5.7 µm", "36.7 µm", "0.34 µm", "109"],
    ],
  },
  timeline: [
    {
      year: "1953",
      title: { en: "A wire that splits the beam", he: "חוט שמפצל את האלומה" },
      text: { en: "In Tübingen a wire meant to block the beam of an electron microscope gets charged and gives a double image.", he: "בטיבינגן נטען חוט שנועד לחסום את האלומה של מיקרוסקופ אלקטרונים, ונוצרת תמונה כפולה." },
    },
    {
      year: "1955–1956",
      title: { en: "Fringes from a biprism", he: "פסים מדו־מנסרה" },
      text: { en: "Möllenstedt and Düker publish the first fringes, and then a full account in *Zeitschrift für Physik*.", he: "מלנשטט ודיקר מפרסמים את הפסים הראשונים, ואחר כך תיאור מלא ב־*Zeitschrift für Physik*." },
    },
    {
      year: "1960",
      title: { en: "A magnetic shift", he: "הסטה מגנטית" },
      text: { en: "Robert Chambers in Bristol looks for the shift that Aharonov and Bohm had predicted the year before, and finds it.", he: "רוברט צ׳יימברס בבריסטול מחפש את ההסטה שחזו אהרונוב ובוהם שנה קודם לכן, ומוצא אותה." },
    },
    {
      year: "1974–1976",
      title: { en: "Single electrons in Bologna", he: "אלקטרונים בודדים בבולוניה" },
      text: { en: "Pier Giorgio Merli, Gian Franco Missiroli and Giulio Pozzi watch fringes grow on a television screen at very low current. Their paper of 1976 appears with a film.", he: "פייר ג׳ורג׳ו מרלי, ג׳אנפרנקו מיסירולי וג׳וליו פוצי רואים פסים נבנים על מסך טלוויזיה בזרם נמוך מאוד. המאמר שלהם מ־1976 יוצא יחד עם סרט." },
    },
    {
      year: "1986",
      title: { en: "The field that nothing touches", he: "השדה ששום דבר אינו נוגע בו" },
      text: { en: "[[person:akira-tonomura|Tonomura]]'s group reports the Aharonov–Bohm shift with a ring magnet shielded completely from the electron wave.", he: "הקבוצה של [[person:akira-tonomura|טונומורה]] מדווחת על הסטת אהרונוב–בוהם עם מגנט בצורת טבעת, המבודד לגמרי מגל האלקטרון." },
    },
    {
      year: "1989",
      title: { en: "From 10 to 70,000 electrons", he: "מ־10 עד 70,000 אלקטרונים" },
      text: { en: "The group at Hitachi publishes its series of pictures of a pattern built up by single electrons.", he: "הקבוצה בהיטאצ׳י מפרסמת את סדרת התמונות שלה, שבה תבנית נבנית מאלקטרונים בודדים." },
    },
  ],
  questions: [
    {
      question: { en: "What is an electron biprism?", he: "מהי דו־מנסרה לאלקטרונים?" },
      answer: { en: "A thin charged filament between two earthed plates. It bends the two halves of an electron beam towards each other so that they overlap and interfere.", he: "חוט דק וטעון בין שני לוחות מוארקים. הוא מכופף את שני החצאים של אלומת אלקטרונים זה אל זה, כך שהם חופפים ומתאבכים." },
    },
    {
      question: { en: "Why is it called a biprism?", he: "מדוע היא נקראת דו־מנסרה?" },
      answer: { en: "It is named after an optical part, a very flat double prism of glass that Augustin Fresnel used to fold two halves of a light beam together. The charged filament has no glass and no faces, but it bends each half by one fixed angle in the same way.", he: "היא קרויה על שם רכיב אופטי, מנסרת זכוכית כפולה ושטוחה מאוד, שבה השתמש אוגוסטן פרנל כדי לקפל שני חצאים של אלומת אור זה אל זה. בחוט הטעון אין זכוכית ואין פאות, אבל הוא מסיט כל חצי בזווית קבועה אחת באותו אופן." },
    },
    {
      question: { en: "Was the double-slit experiment with electrons done with a biprism?", he: "האם ניסוי שני הסדקים באלקטרונים נעשה בדו־מנסרה?" },
      answer: { en: "Some versions were, including Tonomura's of 1989. Claus Jönsson used real slits around 1960, and so did a group in Nebraska in 2013.", he: "כמה מהגרסאות כן, ובהן זו של טונומורה מ־1989. קלאוס ינסון השתמש בסדקים אמיתיים סביב 1960, וכך עשתה גם קבוצה בנברסקה ב־2013." },
    },
    {
      question: { en: "What happens if the filament is negative?", he: "מה קורה אם החוט טעון במתח שלילי?" },
      answer: { en: "It repels the electrons and the halves part. There is a gap behind the filament, and the two halves never meet, so there are no two-beam fringes.", he: "הוא דוחה את האלקטרונים והחצאים מתרחקים זה מזה. מאחורי החוט נוצר רווח, שני החצאים לעולם אינם נפגשים, ולכן אין פסים של שתי אלומות." },
    },
    {
      question: { en: "Do the electrons hit the filament?", he: "האם האלקטרונים פוגעים בחוט?" },
      answer: { en: "Those aimed straight at it do, and they are lost. This makes a narrow shadow, which the bent beams must bridge before they can overlap.", he: "אלה שמכוונים ישר אליו פוגעים בו ואובדים. כך נוצר צל צר, שהאלומות המוסטות חייבות לגשר עליו לפני שיוכלו לחפוף." },
    },
  ],
  related: [
    "matter-wave-interferometry",
    "aharonov-bohm-effect",
    "electron-microscope",
    "double-slit-diffraction",
    "de-broglie-wavelength",
    "coherence-length",
    "constructive-interference",
  ],
  links: [
    {
      url: "https://doi.org/10.1380/ejssnt.2004.52",
      label: { en: "H. Lichte, 50 years of electron biprism (2004)", he: "ה׳ ליכטה, 50 שנה לדו־מנסרה לאלקטרונים (2004)" },
      publisher: "e-Journal of Surface Science and Nanotechnology",
    },
    {
      url: "https://doi.org/10.1119/1.16104",
      label: { en: "A. Tonomura et al., Demonstration of single-electron buildup of an interference pattern (1989)", he: "א׳ טונומורה ועמיתיו, הדגמה של תבנית התאבכות שנבנית מאלקטרונים בודדים (1989)" },
      publisher: "American Journal of Physics",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4617474/",
      label: { en: "R. Rosa, The Merli–Missiroli–Pozzi two-slit electron-interference experiment", he: "ר׳ רוזה, ניסוי התאבכות האלקטרונים של מרלי, מיסירולי ופוצי בשני סדקים" },
      publisher: "Physics in Perspective",
    },
    {
      url: "https://physicsworld.com/a/the-double-slit-experiment/",
      label: { en: "The double-slit experiment: a history, with the spiders", he: "ניסוי שני הסדקים: היסטוריה, עם העכבישים" },
      publisher: "Physics World",
    },
    {
      url: "https://doi.org/10.1103/PhysRevLett.56.792",
      label: { en: "A. Tonomura et al., Aharonov–Bohm effect with a completely shielded field (1986)", he: "א׳ טונומורה ועמיתיו, אפקט אהרונוב–בוהם עם שדה ממוסך לחלוטין (1986)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electron_holography",
      label: { en: "Electron holography", he: "הולוגרפיית אלקטרונים" },
      publisher: "Wikipedia",
    },
  ],
};
