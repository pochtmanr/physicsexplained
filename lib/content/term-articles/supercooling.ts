import type { TermArticle } from "./types";

export const supercooling: TermArticle = {
  seo: {
    title: {
      en: "Supercooling: Liquid Water Below 0 °C, and How Far",
      he: "קירור יתר: מים נוזליים מתחת ל־⁦0 °C⁩, ועד כמה",
    },
    description: {
      en: "Supercooling is cooling a liquid below its freezing point without it freezing. Why clean water stays liquid to −48 °C, and what happens when ice starts.",
      he: "קירור יתר הוא קירור של נוזל אל מתחת לנקודת הקיפאון בלי שיקפא. למה מים נקיים נשארים נוזל עד ⁦−48 °C⁩, ומה קורה כשהקרח מתחיל.",
    },
  },
  definition: [
    {
      en: "Supercooling is the cooling of a liquid below its freezing point without it becoming solid. Water is the familiar case: clean water, cooled gently in a smooth container, can pass 0 °C and stay liquid many degrees below it.",
      he: "קירור יתר הוא קירור של נוזל אל מתחת לנקודת הקיפאון שלו בלי שייעשה מוצק. המקרה המוכר הוא מים: מים נקיים, שמקררים בעדינות בכלי חלק, יכולים לעבור את ⁦0 °C⁩ ולהישאר נוזליים מעלות רבות מתחתיו.",
    },
    {
      en: "The freezing point is the temperature at which ice and water can exist side by side. Below it ice is the stable form, but that does not make ice appear. A crystal has to start somewhere, usually on a speck of dust or a scratch in the wall, and where nothing offers a start the liquid goes on being a liquid. Such a state is called *metastable*: it lasts until something disturbs it. A tap on the glass, or a single crystal of ice dropped in, is enough.",
      he: "נקודת הקיפאון היא הטמפרטורה שבה קרח ומים יכולים להתקיים זה לצד זה. מתחתיה הקרח הוא הצורה היציבה, אבל זה לא גורם לקרח להופיע. גביש צריך להתחיל במקום כלשהו, בדרך כלל על גרגר אבק או על שריטה בדופן, והיכן ששום דבר אינו מציע התחלה הנוזל ממשיך להיות נוזל. מצב כזה נקרא *מטא־יציב*: הוא נמשך עד שמשהו מפריע לו. נקישה על הכוס, או גביש קרח אחד שמפילים פנימה, מספיקים.",
    },
    {
      en: "What follows is fast. Needles of ice shoot through the water in a second or two, and the temperature jumps up to 0 °C. There the freezing stops, and most of the water is still liquid.",
      he: "מה שבא אחר כך מהיר. מחטי קרח פורצות דרך המים בשנייה או שתיים, והטמפרטורה קופצת ל־⁦0 °C⁩. שם הקיפאון נעצר, ורוב המים עדיין נוזליים.",
    },
    {
      scene: "SupercoolingScene",
      caption: {
        en: "Supercooled water, seeded with a crystal of ice. Play the run. Needles of ice spread through the beaker, the temperature climbs to 0 °C and stops there, and the bar shows how much of the water has frozen. Set how far below zero the water starts. The share that freezes is computed; the timing and the needles are schematic.",
        he: "מים בקירור יתר, שזורעים בהם גביש קרח. הפעילו את הריצה. מחטי קרח מתפשטות בכוס, הטמפרטורה עולה ל־⁦0 °C⁩ ונעצרת שם, והעמודה מראה כמה מהמים קפאו. קבעו כמה מתחת לאפס המים מתחילים. החלק שקופא מחושב; התזמון והמחטים סכמטיים.",
      },
    },
    {
      en: "From −8 °C exactly one tenth of the water freezes. The reason is the heat that freezing releases. Each gram of ice that forms gives out its [[term:latent-heat-of-fusion|latent heat of fusion]], and in so short a time that heat can only go into the water around it. The mixture warms until it reaches 0 °C, where ice and water are in balance, and then no more ice can form until heat leaves through the walls.",
      he: "מ־⁦−8 °C⁩ קופאת בדיוק עשירית מהמים. הסיבה היא החום שהקיפאון משחרר. כל גרם של קרח שנוצר מוסר את [[term:latent-heat-of-fusion|החום הכמוס של ההתכה]] שלו, ובזמן קצר כל כך החום הזה יכול לעבור רק אל המים שמסביב. התערובת מתחממת עד ⁦0 °C⁩, שם הקרח והמים מאוזנים, ומכאן לא יכול להיווצר עוד קרח עד שחום ייצא דרך הדפנות.",
    },
  ],
  sections: [
    {
      title: { en: "Why the ice does not start", he: "למה הקרח אינו מתחיל" },
      blocks: [
        {
          en: "A crystal begins as a tiny cluster of molecules that happen to line up. Such a cluster has a surface, and a surface between ice and water costs energy. For a very small cluster the cost of the surface is larger than the gain from being ice inside, so the cluster falls apart again. Only above a certain size does growing pay, and reaching that size by chance is unlikely.",
          he: "גביש מתחיל כצביר זעיר של מולקולות שהסתדרו במקרה. לצביר כזה יש פני שטח, ומשטח בין קרח למים עולה באנרגיה. בצביר קטן מאוד המחיר של פני השטח גדול מהרווח מכך שבפנים יש קרח, ולכן הצביר מתפרק. רק מעל גודל מסוים כדאי לו לגדול, והסיכוי להגיע לגודל הזה במקרה קטן.",
        },
        {
          en: "The colder the liquid, the larger the gain inside and the smaller this critical size, so sooner or later a cluster makes it. The birth of the first lasting crystal is called *nucleation*. A solid surface already in the water, such as a dust grain or the wall of the vessel, lets a cluster form against it with less new surface, which lowers the barrier. This is why ordinary tap water in an ordinary ice tray freezes close to 0 °C, and why supercooling needs clean water and smooth walls.",
          he: "ככל שהנוזל קר יותר, הרווח בפנים גדול יותר והגודל הקריטי הזה קטן יותר, ולכן במוקדם או במאוחר צביר אחד מצליח. הלידה של הגביש הראשון שמחזיק מעמד נקראת *נוקלאציה*. משטח מוצק שכבר נמצא במים, כמו גרגר אבק או דופן הכלי, מאפשר לצביר להיווצר צמוד אליו עם פחות משטח חדש, וכך מנמיך את המחסום. לכן מי ברז רגילים בתבנית קרח רגילה קופאים קרוב ל־⁦0 °C⁩, ולכן קירור יתר צריך מים נקיים ודפנות חלקות.",
        },
        {
          en: "It also explains the trigger. A crystal of ice dropped into the water is a cluster that is already far above the critical size. A knock makes pressure waves and tiny bubbles that can start one.",
          he: "זה מסביר גם את ההדק. גביש קרח שמפילים למים הוא צביר שכבר גדול בהרבה מהגודל הקריטי. נקישה יוצרת גלי לחץ ובועות זעירות, שיכולים להתחיל גביש.",
        },
      ],
    },
    {
      title: { en: "How much freezes, and how long the rest takes", he: "כמה קופא, וכמה זמן לוקח השאר" },
      blocks: [
        {
          en: "Take a kilogram of water at −8 °C. To warm it to 0 °C takes $4186 \\times 8 = 33\\,500$ joules, since the [[term:specific-heat-capacity|specific heat capacity]] of water is 4186 J/(kg·K). Freezing a kilogram releases 334,000 joules. So the heat from freezing one tenth of the water is enough to bring all of it to 0 °C: $33\\,500 / 334\\,000 = 0.10$.",
          he: "קחו קילוגרם מים ב־⁦−8 °C⁩. כדי לחמם אותם ל־⁦0 °C⁩ דרושים $4186 \\times 8 = 33\\,500$ ג׳אול, כי [[term:specific-heat-capacity|החום הסגולי]] של מים הוא ⁦4186 J/(kg·K)⁩. קיפאון של קילוגרם משחרר 334,000 ג׳אול. לכן החום מקיפאון של עשירית מהמים מספיק כדי להביא את כולם ל־⁦0 °C⁩: $33\\,500 / 334\\,000 = 0.10$.",
        },
        {
          en: "In general, if the water is $\\Delta T$ below zero, the fraction that freezes at once is $f = c\\,\\Delta T / L_f$, about 1.25% for each degree. From −20 °C it is a quarter. What comes out is a slush of fine needles all through the liquid, at 0 °C. To freeze the rest, the remaining 300 kJ or so per kilogram must still leave through the walls, and that takes as long as freezing ever does.",
          he: "באופן כללי, אם המים נמצאים $\\Delta T$ מתחת לאפס, החלק שקופא מיד הוא $f = c\\,\\Delta T / L_f$, בערך 1.25% לכל מעלה. מ־⁦−20 °C⁩ זה רבע. מה שמתקבל הוא דייסת קרח של מחטים דקות בכל הנוזל, ב־⁦0 °C⁩. כדי להקפיא את השאר, ⁦300 kJ⁩ בערך לכל קילוגרם עדיין צריכים לצאת דרך הדפנות, וזה לוקח זמן כמו כל קיפאון.",
        },
        {
          en: "A thermometer in a glass of water in a freezer shows the whole story as a curve. The temperature falls past zero, dips, and then jumps back up to 0 °C in an instant when the ice starts. It stays at 0 °C for hours while the rest freezes, and only then falls again as the ice cools.",
          he: "מד־חום בכוס מים במקפיא מראה את כל הסיפור כעקומה. הטמפרטורה יורדת אל מתחת לאפס, שוקעת, ואז קופצת בבת אחת בחזרה ל־⁦0 °C⁩ כשהקרח מתחיל. היא נשארת ב־⁦0 °C⁩ שעות בזמן שהשאר קופא, ורק אז יורדת שוב כשהקרח מתקרר.",
        },
        {
          scene: "SupercoolingCurveScene",
          caption: {
            en: "A glass of water in a freezer: the dip, the jump and the long wait. Temperature against time for water whose first ice forms at the temperature you choose. The dashed curve is the same water freezing on time, and the strip below shows how much is ice. A model with one assumed cooling time, not a measurement.",
            he: "כוס מים במקפיא: השקע, הקפיצה וההמתנה הארוכה. טמפרטורה כנגד זמן, במים שהקרח הראשון שלהם נוצר בטמפרטורה שתבחרו. העקומה המקווקוות היא אותם מים שקופאים בזמן, והרצועה שמתחת מראה כמה מהם קרח. מודל עם זמן קירור אחד שהונח מראש, לא מדידה.",
          },
        },
        {
          en: "In the figure, water that starts to freeze at −8 °C in a freezer at −18 °C is all ice after 213 minutes. Water that freezes on time needs 207. Supercooling does not speed freezing up, and it slows it slightly: while the water was below zero it was closer to the freezer's temperature and lost heat more slowly. Set the start of the ice below the temperature of the freezer and the water never freezes at all. It sits there, liquid, until something disturbs it.",
          he: "באיור, מים שמתחילים לקפוא ב־⁦−8 °C⁩ במקפיא של ⁦−18 °C⁩ נעשים כולם קרח אחרי 213 דקות. מים שקופאים בזמן צריכים 207. קירור יתר אינו מזרז את הקיפאון, ואפילו מאט אותו מעט: כשהמים היו מתחת לאפס הם היו קרובים יותר לטמפרטורה של המקפיא ואיבדו חום לאט יותר. קבעו את התחלת הקרח מתחת לטמפרטורה של המקפיא, והמים לא יקפאו לעולם. הם יעמדו שם, נוזליים, עד שמשהו יפריע להם.",
        },
      ],
    },
    {
      title: { en: "How cold can liquid water get?", he: "כמה קרים יכולים להיות מים נוזליים?" },
      blocks: [
        {
          en: "Small, clean samples go furthest, because a small volume is less likely to hold a grain that starts the ice. The droplets of clouds are the natural example: they are often liquid far below zero, and pure droplets can last down to about −37 °C before they freeze by themselves. Ice forms earlier only on particles that offer it a start, such as mineral dust, soot, pollen and certain bacteria.",
          he: "דגימות קטנות ונקיות מגיעות הכי רחוק, כי בנפח קטן יש פחות סיכוי לגרגר שיתחיל את הקרח. טיפות של עננים הן הדוגמה הטבעית: הן נוזליות לעתים קרובות הרבה מתחת לאפס, וטיפות טהורות יכולות להחזיק מעמד עד ⁦−37 °C⁩ בערך לפני שהן קופאות מעצמן. קרח נוצר מוקדם יותר רק על חלקיקים שמציעים לו התחלה, כמו אבק של מינרלים, פיח, אבקת פרחים וחיידקים מסוימים.",
        },
        {
          en: "For pure water at ordinary pressure the limit is taken to be about −48 °C. Below it crystals form so readily that liquid water cannot be kept at all. In 2011 Emily Moore and Valeria Molinero traced this limit, in computer simulations, to a change in the structure of the liquid itself: near 225 K a sharply growing share of its molecules is already bonded to four neighbours, as in ice.",
          he: "במים טהורים בלחץ רגיל מקובל שהגבול הוא ⁦−48 °C⁩ בערך. מתחתיו גבישים נוצרים בקלות כזאת, שאי אפשר לשמור מים נוזליים כלל. ב־2011 ייחסו אמילי מור ולריה מולינרו את הגבול הזה, בהדמיות מחשב, לשינוי במבנה של הנוזל עצמו: ליד ⁦225 K⁩ חלק מהמולקולות, שגדל במהירות, כבר קשור לארבע שכנות, כמו בקרח.",
        },
        {
          en: "There is one way round. Water cooled at about a million degrees per second has no time to form crystals and becomes a glass, a solid with the disordered structure of a liquid. Its glass transition lies near 136 K, or −137 °C.",
          he: "יש דרך אחת לעקוף זאת. מים שמקררים בקצב של כמיליון מעלות בשנייה אינם מספיקים ליצור גבישים ונעשים זכוכית, מוצק שיש לו המבנה הלא מסודר של נוזל. מעבר הזכוכית שלהם נמצא ליד ⁦136 K⁩, שהם ⁦−137 °C⁩.",
        },
      ],
    },
    {
      title: { en: "Where supercooling is met", he: "היכן פוגשים קירור יתר" },
      blocks: [
        {
          en: "**Freezing rain.** Rain that falls through a shallow layer of air below 0 °C can reach the ground still liquid and supercooled. Part of each drop freezes the moment it strikes a road, a branch or a power line, and the rest follows, building a clear glaze that can grow centimetres thick. Aircraft meet the same thing in clouds of supercooled droplets, where ice builds up on the wings.",
          he: "**גשם קופא.** גשם שיורד דרך שכבה רדודה של אוויר מתחת ל־⁦0 °C⁩ יכול להגיע לקרקע כשהוא עדיין נוזלי, בקירור יתר. חלק מכל טיפה קופא ברגע שהיא פוגעת בכביש, בענף או בקו חשמל, והשאר בעקבותיו, וכך נבנה ציפוי שקוף שיכול להגיע לעובי של סנטימטרים. מטוסים פוגשים אותו דבר בעננים של טיפות בקירור יתר, ושם נערם קרח על הכנפיים.",
        },
        {
          en: "**A bottle from the freezer.** A sealed bottle of water or a soft drink sometimes comes out of the freezer still liquid and turns to slush when it is opened or knocked. Only part of it freezes, for the reason given above.",
          he: "**בקבוק מהמקפיא.** בקבוק סגור של מים או של משקה קל יוצא לפעמים מהמקפיא כשהוא עדיין נוזלי, ונעשה דייסת קרח כשפותחים אותו או נוקשים עליו. רק חלק ממנו קופא, מהסיבה שהוסברה למעלה.",
        },
        {
          en: "**Hand warmers.** Reusable heat pads hold sodium acetate with water. The crystals melt at 58 °C, but once melted the liquid cools to room temperature without becoming solid. Pressing a small metal disc inside starts the crystals, and the pad gives out its latent heat, 264 to 289 kJ per kilogram, and warms up. Boiling the pad melts the crystals and resets it.",
          he: "**מחממי ידיים.** בכריות חימום רב־פעמיות יש נתרן אצטט עם מים. הגבישים ניתכים ב־⁦58 °C⁩, אבל אחרי שניתכו, הנוזל מתקרר עד טמפרטורת החדר בלי להיעשות מוצק. לחיצה על דסקית מתכת קטנה שבפנים מתחילה את הגבישים, והכרית מוסרת את החום הכמוס שלה, 264 עד ⁦289 kJ⁩ לקילוגרם, ומתחממת. הרתחה של הכרית מתיכה את הגבישים ומכינה אותה לשימוש נוסף.",
        },
        {
          en: "**Living things.** Many plants of cold climates survive winter by supercooling the water in their tissues, some down to −40 °C. Some fish, the winter flounder among them, carry proteins that bind to small ice crystals and stop them from growing.",
          he: "**יצורים חיים.** צמחים רבים באזורים קרים שורדים את החורף בקירור יתר של המים שברקמות שלהם, חלקם עד ⁦−40 °C⁩. לכמה דגים, ובהם הדג השטוח winter flounder, יש חלבונים שנקשרים לגבישי קרח קטנים ומונעים מהם לגדול.",
        },
        {
          en: "**Storing organs.** Because nothing freezes, a supercooled organ is not damaged by ice. In laboratory work, livers have been kept at −6 °C for up to four days, several times longer than on ordinary ice.",
          he: "**שמירת איברים.** שום דבר אינו קופא, ולכן קרח אינו פוגע באיבר בקירור יתר. בעבודות מעבדה נשמרו כבדים ב־⁦−6 °C⁩ עד ארבעה ימים, פי כמה יותר מאשר על קרח רגיל.",
        },
      ],
    },
    {
      title: { en: "What supercooling is not", he: "מה קירור יתר איננו" },
      blocks: [
        {
          en: "It is not the lowering of the freezing point by something dissolved. Sea water freezes near −2 °C and salted roads stay wet below zero because salt moves the freezing point itself. Such water is stable. Supercooled water is not: it is below its own freezing point and is only waiting for a start.",
          he: "הוא אינו הורדה של נקודת הקיפאון בגלל חומר מומס. מי ים קופאים ליד ⁦−2 °C⁩, וכבישים שפיזרו עליהם מלח נשארים רטובים מתחת לאפס, מפני שהמלח מזיז את נקודת הקיפאון עצמה. מים כאלה יציבים. מים בקירור יתר אינם יציבים: הם מתחת לנקודת הקיפאון של עצמם, ורק מחכים להתחלה.",
        },
        {
          en: "Nor does the freezing point depend on the delay. The [[term:phase-diagram|phase diagram]] says which [[term:phase|phase]] is stable at each temperature and pressure. It does not say that a [[term:phase-transition|phase transition]] will happen on time. Melting, by contrast, is almost never late: ice warmed past 0 °C starts to melt at its surface at once.",
          he: "גם נקודת הקיפאון אינה תלויה בעיכוב. [[term:phase-diagram|דיאגרמת הפאזות]] אומרת איזו [[term:phase|פאזה]] יציבה בכל טמפרטורה ובכל לחץ. היא אינה אומרת ש[[term:phase-transition|מעבר פאזה]] יקרה בזמן. ההתכה, לעומת זאת, כמעט אף פעם אינה מאחרת: קרח שמתחמם מעבר ל־⁦0 °C⁩ מתחיל מיד להימס על פני השטח שלו.",
        },
        {
          en: "The same delay exists at the boiling point, where it is called superheating. Clean water heated in a smooth cup in a microwave oven can pass 100 °C without a bubble and then boil over violently when it is moved or when a spoon goes in.",
          he: "אותו עיכוב קיים גם בנקודת הרתיחה, ושם הוא נקרא חימום יתר. מים נקיים שמחממים בכוס חלקה בתנור מיקרוגל יכולים לעבור את ⁦100 °C⁩ בלי אף בועה, ואז לגלוש ברתיחה אלימה כשמזיזים אותם או מכניסים כפית.",
        },
      ],
    },
    {
      title: { en: "First descriptions", he: "התיאורים הראשונים" },
      blocks: [
        {
          en: "[[person:daniel-fahrenheit|Daniel Fahrenheit]] described supercooled water in 1724. On 2 March 1721 he had put a small sealed glass ball, half full of rain water and emptied of air, out into a hard frost. His thermometer in the air stood at 15 degrees on his scale, about −9 °C, and the water was still liquid the next morning. When he broke the tip of the ball, thin plates of ice shot through the water at once.",
          he: "[[person:daniel-fahrenheit|דניאל פרנהייט]] תיאר מים בקירור יתר ב־1724. ב־2 במארס 1721 הוא הוציא אל כפור עז כדור זכוכית קטן ואטום, חציו מלא מי גשם, שהאוויר נשאב ממנו. מד־החום שלו באוויר הראה 15 מעלות בסולם שלו, בערך ⁦−9 °C⁩, ולמחרת בבוקר המים עדיין היו נוזליים. כששבר את קצה הכדור, פרצו מיד לוחות דקים של קרח דרך המים.",
        },
        {
          en: "[[person:joseph-black|Joseph Black]], who discovered [[term:latent-heat|latent heat]] around 1761, described water cooled several degrees below freezing in his lectures. His latent heat is what explains the sudden warming: the ice that forms gives it out. The page on [[/thermodynamics/phase-changes-and-latent-heat|phase changes and latent heat]] tells how he measured it.",
          he: "[[person:joseph-black|ג׳וזף בלק]], שגילה את [[term:latent-heat|החום הכמוס]] בסביבות 1761, תיאר בהרצאותיו מים שקוררו כמה מעלות מתחת לנקודת הקיפאון. החום הכמוס שלו הוא שמסביר את ההתחממות הפתאומית: הקרח שנוצר מוסר אותו. העמוד על [[/thermodynamics/phase-changes-and-latent-heat|מעברי פאזה וחום כמוס]] מספר איך הוא מדד אותו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f = \\frac{c\\,\\Delta T}{L_f}",
      text: {
        en: "Fraction of supercooled water that freezes when the ice starts and no heat escapes. c is the specific heat capacity of water, ΔT the number of degrees below the freezing point and L_f the latent heat of fusion. For water it is 1.25% per degree.",
        he: "החלק מהמים שבקירור יתר שקופא כשהקרח מתחיל ושום חום אינו בורח. c הוא החום הסגולי של מים, ΔT מספר המעלות מתחת לנקודת הקיפאון ו־L_f החום הכמוס של ההתכה. במים זה 1.25% לכל מעלה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "f\\,m\\,L_f = m\\,c\\,\\Delta T",
      text: {
        en: "Where that fraction comes from: the latent heat released by the part that freezes equals the heat needed to warm the whole mass m up to the freezing point.",
        he: "מאין בא החלק הזה: החום הכמוס שמשחרר החלק שקופא שווה לחום שדרוש כדי לחמם את כל המסה m עד נקודת הקיפאון.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "Q = (1 - f)\\,m\\,L_f",
      text: {
        en: "Heat that must still leave before all of the water is ice. After supercooling by 8 K it is 301 kJ for each kilogram, nine tenths of the full 334 kJ.",
        he: "החום שעדיין צריך לצאת עד שכל המים קרח. אחרי קירור יתר של ⁦8 K⁩ אלה ⁦301 kJ⁩ לכל קילוגרם, תשע עשיריות מ־⁦334 kJ⁩ המלאים.",
      },
    },
    {
      tex: "\\Delta G(r) = 4\\pi r^2\\,\\sigma - \\tfrac{4}{3}\\pi r^3\\,\\lvert\\Delta g_v\\rvert",
      text: {
        en: "Energy needed to form a round cluster of ice of radius r. The first term is the cost of its surface, with surface energy σ. The second is the gain from its volume, which grows as the liquid gets colder.",
        he: "האנרגיה שדרושה כדי ליצור צביר קרח עגול ברדיוס r. האיבר הראשון הוא המחיר של פני השטח, עם אנרגיית פני שטח σ. השני הוא הרווח מהנפח, שגדל ככל שהנוזל קר יותר.",
      },
    },
    {
      tex: "r_c = \\frac{2\\sigma}{\\lvert\\Delta g_v\\rvert}",
      text: {
        en: "The critical radius. Smaller clusters tend to dissolve, larger ones to grow. The colder the liquid, the smaller it is.",
        he: "הרדיוס הקריטי. צבירים קטנים ממנו נוטים להתמוסס, וגדולים ממנו נוטים לגדול. ככל שהנוזל קר יותר, הוא קטן יותר.",
      },
    },
  ],
  table: {
    title: { en: "Supercooled water: how much freezes at once", he: "מים בקירור יתר: כמה קופא מיד" },
    intro: {
      en: "The fraction that turns to ice when supercooled water at the given temperature is seeded, and the heat that must still be removed to freeze the rest, for one kilogram. Computed with c = 4186 J/(kg·K) and L_f = 334 kJ/kg; below about −20 °C the true specific heat of water is higher, so those rows are rough.",
      he: "החלק שנעשה קרח כשזורעים גביש במים בקירור יתר בטמפרטורה הנתונה, והחום שעדיין צריך לסלק כדי להקפיא את השאר, לקילוגרם אחד. חושב עם ⁦c = 4186 J/(kg·K)⁩ ו־⁦L_f = 334 kJ/kg⁩; מתחת ל־⁦−20 °C⁩ בערך החום הסגולי האמיתי של מים גבוה יותר, ולכן השורות האלה גסות.",
    },
    header: [
      { en: "Starting temperature", he: "טמפרטורת ההתחלה" },
      { en: "Freezes at once", he: "קופא מיד" },
      { en: "Still to remove", he: "נשאר לסלק" },
      { en: "Where it is met", he: "היכן פוגשים זאת" },
    ],
    rows: [
      ["−1 °C", "1.3%", "330 kJ", { en: "the least the first figure shows", he: "הערך הקטן ביותר באיור הראשון" }],
      ["−5 °C", "6.3%", "313 kJ", { en: "a bottle from the freezer", he: "בקבוק מהמקפיא" }],
      ["−8 °C", "10.0%", "301 kJ", { en: "the first figure", he: "האיור הראשון" }],
      ["−9.4 °C", "11.8%", "295 kJ", { en: "Fahrenheit's glass ball, 1721", he: "כדור הזכוכית של פרנהייט, 1721" }],
      ["−20 °C", "25.1%", "250 kJ", { en: "cloud droplets", he: "טיפות של עננים" }],
      ["−37 °C", "46%", "179 kJ", { en: "limit for pure cloud droplets", he: "הגבול לטיפות ענן טהורות" }],
      ["−48 °C", "60%", "133 kJ", { en: "limit for pure water", he: "הגבול למים טהורים" }],
    ],
  },
  timeline: [
    {
      year: "1721",
      title: { en: "Water that would not freeze", he: "מים שלא רצו לקפוא" },
      text: {
        en: "On 2 March [[person:daniel-fahrenheit|Daniel Fahrenheit]] leaves a sealed glass ball of rain water out in the frost. It stays liquid overnight at about −9 °C.",
        he: "ב־2 במארס משאיר [[person:daniel-fahrenheit|דניאל פרנהייט]] כדור זכוכית אטום עם מי גשם בחוץ, בכפור. המים נשארים נוזליים כל הלילה ב־⁦−9 °C⁩ בערך.",
      },
    },
    {
      year: "1724",
      title: { en: "Fahrenheit publishes", he: "פרנהייט מפרסם" },
      text: {
        en: "His paper on freezing describes the experiment, and the plates of ice that filled the water when he broke the seal.",
        he: "המאמר שלו על קיפאון מתאר את הניסוי, ואת לוחות הקרח שמילאו את המים כששבר את האטימה.",
      },
    },
    {
      year: "1803",
      title: { en: "Black's explanation in print", he: "ההסבר של בלק בדפוס" },
      text: {
        en: "The lectures of [[person:joseph-black|Joseph Black]] are published, four years after his death. They describe water cooled below its freezing point, and the latent heat that accounts for its sudden warming when ice forms.",
        he: "ההרצאות של [[person:joseph-black|ג׳וזף בלק]] מתפרסמות, ארבע שנים אחרי מותו. הן מתארות מים שקוררו מתחת לנקודת הקיפאון שלהם, ואת החום הכמוס שמסביר את ההתחממות הפתאומית כשנוצר קרח.",
      },
    },
    {
      year: "2011",
      title: { en: "The limit near −48 °C", he: "הגבול ליד ⁦−48 °C⁩" },
      text: {
        en: "Emily Moore and Valeria Molinero show by simulation that a change in the structure of cold water sets how fast ice forms, and place the limit of supercooling at about −48 °C.",
        he: "אמילי מור ולריה מולינרו מראות בהדמיה ששינוי במבנה של מים קרים קובע באיזו מהירות נוצר קרח, ומציבות את הגבול של קירור היתר ב־⁦−48 °C⁩ בערך.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is supercooling in simple terms?", he: "מהו קירור יתר במילים פשוטות?" },
      answer: {
        en: "A liquid that is colder than its freezing point and has not frozen yet. Clean, still water in a smooth bottle can do it in a household freezer. It freezes suddenly when it is shaken or touched by ice.",
        he: "נוזל שקר יותר מנקודת הקיפאון שלו ועוד לא קפא. מים נקיים ושקטים בבקבוק חלק יכולים להגיע לכך במקפיא ביתי. הם קופאים פתאום כשמנערים אותם או כשנוגע בהם קרח.",
      },
    },
    {
      question: { en: "Why does supercooled water freeze instantly when you tap it?", he: "מדוע מים בקירור יתר קופאים מיד כשנוקשים עליהם?" },
      answer: {
        en: "The water was only missing a first crystal. The knock creates one, and ice then spreads from it through the whole bottle in a second or two. Not all of the water freezes: from −8 °C only one tenth does, as a slush at 0 °C.",
        he: "למים היה חסר רק הגביש הראשון. הנקישה יוצרת אותו, והקרח מתפשט ממנו בכל הבקבוק בשנייה או שתיים. לא כל המים קופאים: מ־⁦−8 °C⁩ רק עשירית קופאת, כדייסת קרח ב־⁦0 °C⁩.",
      },
    },
    {
      question: { en: "How cold can water get without freezing?", he: "כמה קרים יכולים מים להיות בלי לקפוא?" },
      answer: {
        en: "About −48 °C for pure water at ordinary pressure. Pure droplets in clouds stay liquid to about −37 °C. Water in everyday containers rarely gets more than a few degrees below zero, because dust and rough walls start the ice.",
        he: "בערך ⁦−48 °C⁩ במים טהורים בלחץ רגיל. טיפות טהורות בעננים נשארות נוזליות עד ⁦−37 °C⁩ בערך. מים בכלים של יום־יום מגיעים רק לעתים רחוקות ליותר מכמה מעלות מתחת לאפס, מפני שאבק ודפנות מחוספסות מתחילים את הקרח.",
      },
    },
    {
      question: { en: "Is supercooled water the same as salt water that does not freeze?", he: "האם מים בקירור יתר הם אותו דבר כמו מי מלח שאינם קופאים?" },
      answer: {
        en: "No. Salt lowers the freezing point itself, so salt water at −1 °C is simply above its freezing point and is stable. Supercooled water is below its freezing point and will freeze as soon as a crystal starts.",
        he: "לא. מלח מוריד את נקודת הקיפאון עצמה, ולכן מי מלח ב־⁦−1 °C⁩ פשוט נמצאים מעל נקודת הקיפאון שלהם, והם יציבים. מים בקירור יתר נמצאים מתחת לנקודת הקיפאון שלהם, ויקפאו ברגע שיתחיל גביש.",
      },
    },
    {
      question: { en: "Does supercooled water freeze faster?", he: "האם מים בקירור יתר קופאים מהר יותר?" },
      answer: {
        en: "The first ice appears faster, in seconds. Freezing all of it takes no less time, and in the model of the second figure slightly more, because the same heat must leave and it left more slowly while the water was below zero.",
        he: "הקרח הראשון מופיע מהר יותר, בתוך שניות. הקיפאון של כולם אינו קצר יותר, ובמודל של האיור השני הוא אפילו ארוך מעט יותר, מפני שאותו חום צריך לצאת, והוא יצא לאט יותר כשהמים היו מתחת לאפס.",
      },
    },
  ],
  related: [
    "phase-transition",
    "latent-heat-of-fusion",
    "latent-heat",
    "phase",
    "phase-diagram",
    "specific-heat-capacity",
    "triple-point",
    "temperature",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Supercooling",
      label: {
        en: "Supercooling: Fahrenheit 1724, the limit of −48.3 °C, glassy water, clouds, plants, fish and stored livers",
        he: "קירור יתר: פרנהייט 1724, הגבול של ⁦−48.3 °C⁩, מים זכוכיתיים, עננים, צמחים, דגים וכבדים שנשמרו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Classical_nucleation_theory",
      label: {
        en: "Classical nucleation theory: surface against volume, the critical radius, and why surfaces help",
        he: "התאוריה הקלאסית של הנוקלאציה: פני שטח מול נפח, הרדיוס הקריטי, ולמה משטחים עוזרים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ice_nucleus",
      label: {
        en: "Ice nuclei in clouds, and pure droplets that stay liquid to about −37 °C",
        he: "גרעיני קרח בעננים, וטיפות טהורות שנשארות נוזליות עד ⁦−37 °C⁩ בערך",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Freezing_rain",
      label: { en: "Freezing rain and glaze ice", he: "גשם קופא וציפוי קרח שקוף" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sodium_acetate",
      label: { en: "Sodium acetate heating pads: melting point, trigger disc and latent heat", he: "כריות חימום של נתרן אצטט: נקודת ההתכה, דסקית ההפעלה והחום הכמוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Superheating",
      label: { en: "Superheating: the same delay at the boiling point", he: "חימום יתר: אותו עיכוב בנקודת הרתיחה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ui.adsabs.harvard.edu/abs/2011Natur.479..506M",
      label: {
        en: "Moore and Molinero, Structural transformation in supercooled water controls the crystallization rate of ice (2011)",
        he: "מור ומולינרו, המאמר על השינוי במבנה של מים בקירור יתר שקובע את קצב ההתגבשות של קרח (2011)",
      },
      publisher: "Nature, via NASA ADS",
    },
  ],
};
