import type { TermArticle } from "./types";

export const electricalConductor: TermArticle = {
  seo: {
    title: { en: "What Is an Electrical Conductor? Examples, Resistivity", he: "מהו מוליך חשמלי? הסבר, דוגמאות והתנגדות סגולית" },
    description: {
      en: "An electrical conductor is a material in which charge moves freely. Conductors, semiconductors and insulators compared, with a table of resistivities.",
      he: "מוליך חשמלי הוא חומר שמטען נע בו בחופשיות. מה ההבדל בין מוליכים, מוליכים למחצה ומבודדים, וטבלה של התנגדויות סגוליות.",
    },
  },
  definition: [
    {
      en: "An electrical conductor is a material through which [[term:electric-charge|electric charge]] can move freely. Metals are the best known: some of their electrons belong to no single atom and wander through the whole piece. Copper, aluminium, silver and iron are conductors, and so is salt water, in which charged atoms called ions do the moving.",
      he: "מוליך חשמלי הוא חומר ש[[term:electric-charge|מטען חשמלי]] יכול לנוע בו בחופשיות. המוליכים המוכרים ביותר הם המתכות: חלק מהאלקטרונים שלהן לא שייכים לאטום מסוים ונודדים בכל הגוש. נחושת, אלומיניום, כסף וברזל הם מוליכים, וגם מי מלח. במי מלח נעים יונים, כלומר אטומים טעונים.",
    },
    {
      en: "An *insulator*, such as glass, rubber or dry wood, has almost no charge that is free to move. A *semiconductor*, such as silicon, has a little, and how much depends strongly on heat and on tiny amounts of other elements.",
      he: "ב*מבודד*, כמו זכוכית, גומי או עץ יבש, אין כמעט מטען שחופשי לנוע. ב*מוליך למחצה*, כמו צורן, יש מעט, והכמות תלויה מאוד בחום ובכמויות זעירות של יסודות אחרים.",
    },
    {
      en: "The quantity that tells them apart is the *resistivity* $\\rho$, in ohm metres. It is the resistance of a block one metre long and one square metre across. The figure puts thirteen materials on one scale, where each step on the axis is a factor of ten thousand.",
      he: "הגודל שמבדיל ביניהם הוא *ההתנגדות הסגולית* $\\rho$, שנמדדת באוהם־מטר. זו ההתנגדות של גוש שאורכו מטר ושטח החתך שלו מטר רבוע. האיור מציב שלושה־עשר חומרים על סולם אחד, וכל צעד על הציר הוא פי עשרת אלפים.",
    },
    {
      scene: "ResistivityLadderScene",
      caption: {
        en: "From silver to quartz, resistivity grows by 25 powers of ten. Pick a material. The numbers show what a 1.5 V cell would drive through a rod of it, one metre long and one square millimetre across. A thick bar marks a material whose value differs a lot from sample to sample.",
        he: "מכסף ועד קוורץ ההתנגדות הסגולית גדלה ב־25 סדרי גודל. בחרו חומר. המספרים מראים איזה זרם הייתה מניעה סוללה של ⁦1.5 V⁩ במוט ממנו, שאורכו מטר ושטח החתך שלו מילימטר רבוע. פס עבה מסמן חומר שהערך שלו משתנה מאוד מדגימה לדגימה.",
      },
    },
    {
      en: "Few other properties of matter vary so much. The rod of copper would carry about 89 amperes, if the cell could supply them. In the rod of fused quartz one electron would pass in about 22 hours.",
      he: "מעט מאוד תכונות אחרות של חומר משתנות כל כך. במוט הנחושת היו זורמים בערך 89 אמפר, אילו הסוללה יכלה לספק אותם. במוט הקוורץ המותך היה עובר אלקטרון אחד ב־22 שעות בערך.",
    },
  ],
  sections: [
    {
      title: { en: "Why do metals conduct?", he: "למה מתכות מוליכות?" },
      blocks: [
        {
          en: "In a copper atom one electron is held only loosely. When the atoms pack together into a solid, that electron comes free of its atom, and the metal is filled with a crowd of them: about $8.5\\times10^{22}$ in every cubic centimetre. The atoms left behind are positive and stay in place, so the metal as a whole is neutral.",
          he: "באטום נחושת אלקטרון אחד קשור בקשר רופף בלבד. כשהאטומים נדחסים למוצק, האלקטרון הזה משתחרר מהאטום שלו, והמתכת מתמלאת בהמון אלקטרונים כאלה: בערך $8.5\\times10^{22}$ בכל סנטימטר מעוקב. האטומים שנשארו מאחור הם חיוביים ועומדים במקומם, ולכן המתכת כולה ניטרלית.",
        },
        {
          en: "With no [[term:electric-field|field]] in the metal the electrons dart about in all directions and no charge is carried anywhere. A battery sets up a field along the wire, and the crowd drifts slowly against it. That drift is the current. The electrons keep losing the extra motion in collisions, which is why even a good conductor has [[term:resistance|resistance]].",
          he: "כשאין במתכת [[term:electric-field|שדה]], האלקטרונים מתרוצצים לכל הכיוונים ושום מטען לא מועבר לשום מקום. סוללה יוצרת שדה לאורך התיל, והאלקטרונים נסחפים לאט נגד כיוון השדה. הסחיפה הזאת היא הזרם. את התנועה הנוספת הם מאבדים שוב ושוב בהתנגשויות, ולכן גם למוליך טוב יש [[term:resistance|התנגדות]].",
        },
        {
          en: "In an insulator every electron is bound. The modern account is in terms of energy. The electrons of a solid can only have energies in certain bands. In a metal the highest occupied band is partly empty, so the slightest push can move an electron to a new state. In an insulator the band is full, and a wide gap lies between it and the next empty one. In a semiconductor the gap is narrow enough for heat to lift a few electrons across.",
          he: "במבודד כל האלקטרונים קשורים. ההסבר המודרני מדבר על אנרגיה. לאלקטרונים במוצק מותרות רק אנרגיות שנמצאות בתחומים מסוימים, שנקראים פסים. במתכת הפס המאוכלס הגבוה ביותר ריק בחלקו, ולכן גם דחיפה קלה מעבירה אלקטרון למצב חדש. במבודד הפס הזה מלא, ופער רחב מפריד בינו לבין הפס הריק הבא. במוליך למחצה הפער צר מספיק כדי שהחום יעביר מעליו מעט אלקטרונים.",
        },
      ],
    },
    {
      title: { en: "What heat does to copper and to silicon", he: "מה החום עושה לנחושת ולצורן" },
      blocks: [
        {
          en: "Heat makes a metal conduct worse. The number of free electrons stays the same, but the atoms shake harder and the electrons are scattered more often. Copper gains about 0.39% of its resistivity for each degree.",
          he: "חום גורם למתכת להוליך פחות טוב. מספר האלקטרונים החופשיים לא משתנה, אבל האטומים רועדים חזק יותר והאלקטרונים מתפזרים לעיתים קרובות יותר. ההתנגדות הסגולית של נחושת גדלה ב־0.39% בערך בכל מעלה.",
        },
        {
          scene: "HeatAndConductionScene",
          caption: {
            en: "Warming makes copper worse and pure silicon far better. The scale for copper is an ordinary one, and the scale for silicon goes in powers of ten. Between −30 °C and 65 °C copper rises by about half, while silicon falls about 2,500-fold.",
            he: "חימום מזיק להולכה בנחושת ומשפר אותה מאוד בצורן טהור. הסולם של הנחושת רגיל, והסולם של הצורן עולה בחזקות של עשר. בין ⁦−30 °C⁩ ל־⁦65 °C⁩ ההתנגדות הסגולית של נחושת עולה בחצי בערך, ואילו זו של צורן יורדת בערך פי 2,500.",
          },
        },
        {
          en: "In pure silicon the few carriers there are have been set free by heat. At 20 °C there are about five billion free electrons in a cubic centimetre, one for every ten trillion atoms. At 40 °C there are five times as many. The electrons are scattered more as well, but that hardly counts beside the growth of their number.",
          he: "בצורן טהור יש רק מעט אלקטרונים חופשיים, והחום הוא ששחרר אותם. ב־⁦20 °C⁩ יש בסנטימטר מעוקב בערך חמישה מיליארד אלקטרונים חופשיים, אחד לכל עשרה טריליון אטומים. ב־⁦40 °C⁩ יש פי חמישה. גם כאן האלקטרונים מתפזרים יותר, אבל זה כמעט לא משנה לעומת הגידול במספרם.",
        },
        {
          en: "A trace of another element works even better than heat. Put one atom of arsenic among 100,000 atoms of germanium and it conducts about 10,000 times better, because each arsenic atom brings one electron more than the crystal needs for its bonds. This is called *doping*. Transistors, diodes and solar cells depend on it.",
          he: "קורט של יסוד אחר עוזר אפילו יותר מחום. הוסיפו אטום ארסן אחד לכל 100,000 אטומי גרמניום, והגרמניום יוליך טוב יותר בערך פי 10,000, כי כל אטום ארסן מביא אלקטרון אחד יותר ממה שהגביש צריך לקשרים שלו. לזה קוראים *אילוח*. טרנזיסטורים, דיודות ותאים סולאריים מבוססים עליו.",
        },
      ],
    },
    {
      title: { en: "What happens to charge placed on a conductor?", he: "מה קורה למטען ששמים על מוליך?" },
      blocks: [
        {
          en: "It spreads out at once. The extra charges repel each other and move until no force pushes them along any more. When they have settled, the field inside the metal is zero, all the extra charge sits on the surface, and the whole piece is at one [[term:equipotential|potential]]. The [[/electromagnetism/conductors-and-shielding|topic on conductors and shielding]] derives all three facts.",
          he: "הוא מתפזר מיד. המטענים העודפים דוחים זה את זה ונעים עד ששום כוח כבר לא דוחף אותם לאורך המתכת. כשהם נרגעים, השדה בתוך המתכת הוא אפס, כל המטען העודף יושב על פני השטח, ולכל הגוש יש [[term:equipotential|פוטנציאל]] אחד. [[/electromagnetism/conductors-and-shielding|הנושא על מוליכים וסיכוך]] מוכיח את שלוש העובדות.",
        },
        {
          en: "On an insulator charge stays where it was put. That is why you can rub one end of a plastic comb and pick up paper with that end only. A metal spoon can be charged by rubbing too, but held in the hand it loses the charge through your body to the ground. It needs an insulating handle.",
          he: "על מבודד המטען נשאר היכן ששמו אותו. לכן אפשר לשפשף קצה אחד של מסרק פלסטיק ולהרים פיסות נייר רק בקצה הזה. גם כפית מתכת אפשר לטעון בשפשוף, אבל כשמחזיקים אותה ביד המטען בורח דרך הגוף לאדמה. היא צריכה ידית מבודדת.",
        },
        {
          en: "Charge placed near a conductor, without touching it, moves the charge in it as well. This is [[term:induced-charge|induced charge]], and a closed shell of conductor uses it to keep fields out: the [[term:faraday-cage|Faraday cage]].",
          he: "גם מטען שנמצא ליד מוליך, בלי לגעת בו, מזיז את המטען שבתוכו. זהו [[term:induced-charge|מטען מושרה]], ובזכותו קליפה מוליכה סגורה לא נותנת לשדות להיכנס. קליפה כזאת היא [[term:faraday-cage|כלוב פאראדיי]].",
        },
      ],
    },
    {
      title: { en: "Is the line between conductor and insulator sharp?", he: "האם הגבול בין מוליך למבודד חד?" },
      blocks: [
        {
          en: "No. It depends on the job and on the conditions. Water shows this well. Very pure water is a poor conductor, with about 180,000 Ω·m. Tap water, with its dissolved salts, conducts a hundred to several thousand times better, and sea water about a million times better. Wet skin and wet wood are dangerous for the same reason.",
          he: "לא. הוא תלוי במשימה ובתנאים. מים מדגימים זאת היטב. מים טהורים מאוד הם מוליך גרוע, עם ⁦180,000 Ω·m⁩ בערך. מי ברז, שיש בהם מלחים מומסים, מוליכים טוב יותר פי מאה עד פי כמה אלפים, ומי ים בערך פי מיליון. מאותה סיבה עור רטוב ועץ רטוב הם מסוכנים.",
        },
        {
          en: "A strong enough field turns an insulator into a conductor. Dry air holds back about 3 million volts per metre. Beyond that, electrons are torn from its molecules and a spark jumps: this is [[term:dielectric-breakdown|dielectric breakdown]].",
          he: "שדה חזק מספיק הופך מבודד למוליך. אוויר יבש עומד בכ־3 מיליון וולט למטר. מעבר לזה נתלשים אלקטרונים מהמולקולות שלו וקופץ ניצוץ: זוהי [[term:dielectric-breakdown|פריצה חשמלית]].",
        },
        {
          en: "At the other end of the scale are *superconductors*. Many metals and compounds lose all resistance when they are cooled below a certain temperature. In mercury this happens at about 4.2 K, close to [[term:absolute-zero|absolute zero]]. They do not fit on the scale above, because their resistivity to a steady current is zero.",
          he: "בקצה השני של הסולם נמצאים *מוליכי־על*. מתכות ותרכובות רבות מאבדות כל התנגדות כשמקררים אותן מתחת לטמפרטורה מסוימת. בכספית זה קורה ב־⁦4.2 K⁩ בערך, קרוב ל[[term:absolute-zero|אפס המוחלט]]. אין להם מקום על הסולם שלמעלה, כי ההתנגדות הסגולית שלהם לזרם קבוע היא אפס.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "R = \\frac{\\rho\\,L}{A}",
      text: {
        en: "Resistance of a uniform rod of length L and cross-section A. A metre of copper with a cross-section of 1 mm² has 0.017 Ω.",
        he: "ההתנגדות של מוט אחיד באורך L ובשטח חתך A. למטר של נחושת בשטח חתך של ⁦1 mm²⁩ יש ⁦0.017 Ω⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    },
    {
      tex: "\\sigma_{\\text{c}} = \\frac{1}{\\rho} = n\\,e\\,\\mu",
      text: {
        en: "Conductivity, the inverse of the resistivity, in siemens per metre. It is large if there are many free charges per cubic metre (n), and if each moves fast in a given field (the mobility μ). In a semiconductor heat and doping change n. The letter σ also stands for surface charge, which is something else.",
        he: "המוליכות, ההופכי של ההתנגדות הסגולית, בסימנס למטר. היא גדולה כשיש הרבה מטענים חופשיים במטר מעוקב (n), וכשכל אחד מהם נע מהר בשדה נתון (הניידות μ). במוליך למחצה חום ואילוח משנים את n. האות σ מסמנת גם צפיפות מטען משטחית, וזה גודל אחר.",
      },
    },
    {
      tex: "\\rho(T) = \\rho_{20}\\,\\bigl[1 + \\alpha\\,(T - 20\\,^\\circ\\text{C})\\bigr]",
      text: {
        en: "Resistivity of a metal near room temperature. For copper α is 0.0039 per degree. The rule is a straight line fitted to measurements and fails far from room temperature.",
        he: "ההתנגדות הסגולית של מתכת ליד טמפרטורת החדר. לנחושת α הוא 0.0039 למעלה. הכלל הוא קו ישר שהותאם למדידות, והוא לא נכון הרחק מטמפרטורת החדר.",
      },
    },
    {
      tex: "\\mathbf E_{\\text{inside}} = 0",
      text: {
        en: "The field inside a conductor whose charges have come to rest. It does not hold in a wire that carries a current, where the battery keeps up a field.",
        he: "השדה בתוך מוליך שהמטענים שלו כבר במנוחה. זה לא נכון בתיל שזורם בו זרם, כי שם הסוללה מקיימת שדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
  ],
  table: {
    title: { en: "Resistivity of common materials at 20 °C", he: "ההתנגדות הסגולית של חומרים נפוצים ב־⁦20 °C⁩" },
    intro: {
      en: "The last column is the resistance of a rod 1 m long with a cross-section of 1 mm². Values for insulators are rough, since they depend on moisture and purity. For silicon the usual table value is given. Newer counts of its free electrons lead to about 6 × 10³ Ω·m, the value behind the graph above.",
      he: "העמודה האחרונה היא ההתנגדות של מוט באורך ⁦1 m⁩ ובשטח חתך ⁦1 mm²⁩. הערכים למבודדים גסים, כי הם תלויים בלחות ובטוהר. לצורן מופיע הערך המקובל בטבלאות. מספירות חדשות יותר של האלקטרונים החופשיים שלו יוצא בערך ⁦6 × 10³ Ω·m⁩, וזה הערך שמאחורי הגרף שלמעלה.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Kind", he: "סוג" },
      { en: "Resistivity (Ω·m)", he: "התנגדות סגולית (⁦Ω·m⁩)" },
      { en: "Rod of 1 m × 1 mm²", he: "מוט של ⁦1 m × 1 mm²⁩" },
    ],
    rows: [
      [{ en: "Silver", he: "כסף" }, { en: "conductor", he: "מוליך" }, "1.59 × 10⁻⁸", "0.016 Ω"],
      [{ en: "Copper", he: "נחושת" }, { en: "conductor", he: "מוליך" }, "1.68 × 10⁻⁸", "0.017 Ω"],
      [{ en: "Gold", he: "זהב" }, { en: "conductor", he: "מוליך" }, "2.44 × 10⁻⁸", "0.024 Ω"],
      [{ en: "Aluminium", he: "אלומיניום" }, { en: "conductor", he: "מוליך" }, "2.82 × 10⁻⁸", "0.028 Ω"],
      [{ en: "Iron", he: "ברזל" }, { en: "conductor", he: "מוליך" }, "9.7 × 10⁻⁸", "0.097 Ω"],
      [{ en: "Nichrome (heating wire)", he: "ניכרום (תיל חימום)" }, { en: "conductor", he: "מוליך" }, "1.1 × 10⁻⁶", "1.1 Ω"],
      [{ en: "Sea water", he: "מי ים" }, { en: "conductor (ions)", he: "מוליך (יונים)" }, "0.21", "210 kΩ"],
      [{ en: "Germanium, pure", he: "גרמניום טהור" }, { en: "semiconductor", he: "מוליך למחצה" }, "0.46", "460 kΩ"],
      [{ en: "Silicon, pure", he: "צורן טהור" }, { en: "semiconductor", he: "מוליך למחצה" }, "2.3 × 10³", "2.3 GΩ"],
      [{ en: "Deionised water", he: "מים ללא יונים" }, { en: "poor conductor", he: "מוליך גרוע" }, "1.8 × 10⁵", "180 GΩ"],
      [{ en: "Glass", he: "זכוכית" }, { en: "insulator", he: "מבודד" }, "10¹¹ – 10¹⁵", "10¹⁷ – 10²¹ Ω"],
      [{ en: "Hard rubber", he: "גומי קשה" }, { en: "insulator", he: "מבודד" }, "10¹³", "10¹⁹ Ω"],
      [{ en: "Wood, oven-dry", he: "עץ שיובש בתנור" }, { en: "insulator", he: "מבודד" }, "10¹⁴ – 10¹⁶", "10²⁰ – 10²² Ω"],
      [{ en: "Fused quartz", he: "קוורץ מותך" }, { en: "insulator", he: "מבודד" }, "7.5 × 10¹⁷", "7.5 × 10²³ Ω"],
    ],
  },
  timeline: [
    {
      year: "1729",
      title: { en: "Electricity travels along a thread", he: "החשמל עובר לאורך חוט" },
      text: {
        en: "Stephen Gray in England finds that the attraction of a rubbed glass tube passes along damp hemp thread. With Granville Wheler he sends it some 800 feet across a field. Threads of silk hold the line up without letting the electricity escape. Metal wire in their place lets it all leak away. The names *conductor* and *insulator* come from his colleague John Theophilus Desaguliers.",
        he: "סטיבן גריי באנגליה מגלה שהמשיכה של צינור זכוכית משופשף עוברת לאורך חוט קנבוס לח. עם גרנוויל ווילר הוא מעביר אותה למרחק של 800 רגל בערך, לרוחב שדה. חוטי משי מחזיקים את החוט באוויר ולא נותנים לחשמל לברוח. כשמחליפים אותם בתיל מתכת, הכול דולף. את השמות *מוליך* ו*מבודד* נתן עמיתו ג׳ון תאופילוס דזגולייה.",
      },
    },
    {
      year: "1821",
      title: { en: "Hot metals conduct worse", he: "מתכות חמות מוליכות פחות טוב" },
      text: {
        en: "[[person:humphry-davy|Humphry Davy]] reports to the Royal Society how heat lowers the conducting power of metals.",
        he: "[[person:humphry-davy|האמפרי דייווי]] מדווח לחברה המלכותית איך חום מחליש את כושר ההולכה של מתכות.",
      },
    },
    {
      year: "1833",
      title: { en: "A substance that does the opposite", he: "חומר שעושה את ההפך" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] warms silver sulphide over a lamp and sees it conduct better and better, until it is almost like a metal. He knows of no other body that does this. It is now counted as an early observation of a semiconductor.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] מחמם כסף גופרי מעל מנורה ורואה שהוא מוליך טוב יותר ויותר, עד שהוא כמעט כמו מתכת. הוא לא מכיר שום חומר אחר שמתנהג כך. היום זה נחשב לאחת התצפיות המוקדמות במוליך למחצה.",
      },
    },
    {
      year: "1911",
      title: { en: "Resistance disappears", he: "ההתנגדות נעלמת" },
      text: {
        en: "[[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] in Leiden cools mercury with liquid helium. At 4.2 K its resistance suddenly vanishes.",
        he: "[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] בליידן מקרר כספית בעזרת הליום נוזלי. ב־⁦4.2 K⁩ ההתנגדות שלה נעלמת בבת אחת.",
      },
    },
    {
      year: "1931",
      title: { en: "Bands and gaps", he: "פסים ופערים" },
      text: {
        en: "Building on Felix Bloch's quantum theory of electrons in a crystal, Alan Wilson explains metals, semiconductors and insulators by filled and empty bands of energy.",
        he: "אלן וילסון מסתמך על התאוריה הקוונטית של פליקס בלוך לאלקטרונים בגביש, ומסביר מתכות, מוליכים למחצה ומבודדים בעזרת פסי אנרגיה מלאים וריקים.",
      },
    },
    {
      year: "1947",
      title: { en: "The transistor", he: "הטרנזיסטור" },
      text: {
        en: "John Bardeen, Walter Brattain and William Shockley at Bell Labs develop the first working transistor, made of germanium.",
        he: "ג׳ון ברדין, וולטר בראטיין וויליאם שוקלי ממעבדות בל מפתחים את הטרנזיסטור הפועל הראשון, מגרמניום.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the best electrical conductor?", he: "מהו המוליך החשמלי הטוב ביותר?" },
      answer: {
        en: "Silver, among the pure metals at room temperature. It conducts about 6% better than copper, but copper is far cheaper. Superconductors have no resistance to a steady current at all, but they must be kept cold.",
        he: "כסף, מבין המתכות הטהורות בטמפרטורת החדר. הוא מוליך טוב מנחושת ב־6% בערך, אבל נחושת זולה ממנו בהרבה. למוליכי־על אין בכלל התנגדות לזרם קבוע, אבל חייבים לשמור אותם קרים.",
      },
    },
    {
      question: { en: "Is gold a better conductor than copper?", he: "האם זהב מוליך טוב יותר מנחושת?" },
      answer: {
        en: "No. Copper's resistivity is about a third lower. Gold is used on contacts because it does not tarnish, so its surface keeps conducting.",
        he: "לא. ההתנגדות הסגולית של נחושת נמוכה יותר בשליש בערך. בזהב מצפים מגעים חשמליים כי הוא לא מכהה באוויר, ולכן פני השטח שלו ממשיכים להוליך.",
      },
    },
    {
      question: { en: "Is water a conductor or an insulator?", he: "האם מים הם מוליך או מבודד?" },
      answer: {
        en: "Very pure water conducts poorly. The water around you contains dissolved salts and conducts well enough to be dangerous near mains electricity.",
        he: "מים טהורים מאוד מוליכים גרוע. במים שסביבכם יש מלחים מומסים, והם מוליכים מספיק טוב כדי להיות מסוכנים ליד חשמל ביתי.",
      },
    },
    {
      question: { en: "Why are power lines made of aluminium?", he: "למה קווי מתח עשויים מאלומיניום?" },
      answer: {
        en: "For its weight, aluminium conducts about twice as well as copper. An aluminium line has to be thicker, but it is lighter, and the metal costs less.",
        he: "ביחס למשקל שלו, אלומיניום מוליך טוב בערך פי שניים מנחושת. קו מאלומיניום צריך להיות עבה יותר, אבל הוא קל יותר, והמתכת זולה יותר.",
      },
    },
    {
      question: { en: "What is the difference between a conductor and a semiconductor?", he: "מה ההבדל בין מוליך למוליך למחצה?" },
      answer: {
        en: "A metal has a fixed, huge number of free electrons and conducts worse when it is heated. A pure semiconductor has few, and heat, light or a trace of another element can multiply them.",
        he: "במתכת יש מספר קבוע ועצום של אלקטרונים חופשיים, והיא מוליכה פחות טוב כשמחממים אותה. במוליך למחצה טהור יש מעט, וחום, אור או קורט של יסוד אחר יכולים להגדיל את מספרם פי כמה וכמה.",
      },
    },
  ],
  related: ["resistance", "ohms-law-term", "electric-charge", "induced-charge", "faraday-cage", "dielectric-breakdown", "dielectric-term", "equipotential", "skin-depth"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity",
      label: { en: "Electrical resistivity and conductivity, with the table of materials", he: "התנגדות סגולית ומוליכות, עם טבלת החומרים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction",
      label: { en: "Conductors, insulators and charging by induction", he: "מוליכים, מבודדים וטעינה בהשראה" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.pveducation.org/pvcdrom/pn-junctions/intrinsic-carrier-concentration",
      label: { en: "The number of free electrons in pure silicon, with the measured formula", he: "מספר האלקטרונים החופשיים בצורן טהור, עם הנוסחה שהותאמה למדידות" },
      publisher: "PVEducation",
    },
    {
      url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/electric.html",
      label: { en: "Electrical properties of silicon", he: "התכונות החשמליות של צורן" },
      publisher: "Ioffe Institute",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electron_mobility",
      label: { en: "How easily electrons and holes move in silicon at different temperatures", he: "באיזו קלות נעים אלקטרונים וחורים בצורן בטמפרטורות שונות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Semiconductor",
      label: { en: "Semiconductors, doping and their early history", he: "מוליכים למחצה, אילוח וההיסטוריה המוקדמת שלהם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: { en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 432 to 441)", he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (פסקאות 432 עד 441)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stephen_Gray_(scientist)",
      label: { en: "Stephen Gray and the discovery of conduction", he: "סטיבן גריי וגילוי ההולכה החשמלית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_conductor",
      label: { en: "Electrical conductors, copper, silver and aluminium wire", he: "מוליכים חשמליים, תילי נחושת, כסף ואלומיניום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Superconductivity",
      label: { en: "Superconductivity and its discovery", he: "מוליכות־על וגילויה" },
      publisher: "Wikipedia",
    },
  ],
};
