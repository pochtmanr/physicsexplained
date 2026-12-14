import type { TermArticle } from "./types";

export const quadrant: TermArticle = {
  seo: {
    title: {
      en: "Quadrant: Tycho's Instrument for Measuring Star Altitude",
      he: "קוודרנט: המכשיר של טיכו למדידת גובה כוכבים",
    },
    description: {
      en: "What a quadrant is, how a plumb line reads a star's altitude and your latitude, and why Tycho Brahe built his two metres tall. With interactive figures.",
      he: "מהו קוודרנט, איך חוט אנך מראה את גובה הכוכב ואת קו הרוחב שלכם, ולמה טיכו ברהה בנה אחד ברדיוס שני מטרים. עם איורים אינטראקטיביים.",
    },
  },
  definition: [
    {
      en: "A quadrant is an instrument that measures angles with a quarter of a circle, marked from 0 to 90 degrees. Its main use in astronomy was to find the altitude of a star or the Sun: how many degrees it stands above the horizon.",
      he: "קוודרנט הוא מכשיר שמודד זוויות בעזרת רבע מעגל, המסומן מ־0 עד 90 מעלות. באסטרונומיה השתמשו בו בעיקר כדי למצוא את הגובה של כוכב או של השמש: כמה מעלות הם נמצאים מעל האופק.",
    },
    {
      en: "The hand quadrant needs no moving parts except a weighted thread. You look along two sights on one straight edge until the star sits between them. The thread hangs straight down from the corner and crosses the scale at the altitude. Nothing has to be levelled, because gravity does that.",
      he: "לקוודרנט היד אין חלקים נעים, מלבד חוט עם משקולת. מסתכלים דרך שתי כוונות שעל שפה ישרה אחת, עד שהכוכב נמצא ביניהן. החוט תלוי ישר למטה מהפינה וחוצה את הסקלה בדיוק בגובה הכוכב. אין צורך לפלס דבר, כי הכבידה עושה את זה.",
    },
    {
      en: "In the northern hemisphere the altitude of Polaris is close to your latitude, so this one reading also tells you how far north you are. Portuguese navigators were using quadrants for that by about 1460.",
      he: "בחצי הכדור הצפוני הגובה של כוכב הצפון קרוב לקו הרוחב שלכם, ולכן המדידה האחת הזאת גם אומרת כמה צפונה אתם נמצאים. נווטים פורטוגלים השתמשו לשם כך בקוודרנטים כבר סביב 1460.",
    },
    {
      scene: "QuadrantScene",
      caption: {
        en: "Point a quadrant at a star and read its altitude. Tilt the instrument until the sights line up. The plumb line always hangs straight down, so the mark it crosses is the angle of the sights above the horizon.",
        he: "כוונו קוודרנט אל כוכב וקראו את גובהו. הטו את המכשיר עד שהכוונות מסתדרות מול הכוכב. חוט האנך תלוי תמיד ישר למטה, ולכן הסימן שהוא חוצה הוא הזווית של הכוונות מעל האופק.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How it works", he: "איך זה עובד" },
      blocks: [
        {
          en: "The sighting edge and the zero line of the scale meet at a right angle. Hold the edge level and the thread lies on 0. Raise it by 30 degrees and the whole scale turns by 30 degrees under a thread that has not moved. The thread now lies on 30.",
          he: "שפת הכוונות וקו האפס של הסקלה נפגשים בזווית ישרה. החזיקו את השפה אופקית, והחוט מונח על 0. הרימו אותה ב־30 מעלות, וכל הסקלה מסתובבת ב־30 מעלות מתחת לחוט שלא זז. עכשיו החוט מונח על 30.",
        },
        {
          picture: 0,
          size: [857, 651],
          works: "QuadrantScene",
          caption: {
            en: "The parts of a hand quadrant. The dashed line runs from the eye through both sights to the star. The thread and its weight hang from the corner and cross the scale.",
            he: "החלקים של קוודרנט יד. הקו המקווקו עובר מהעין דרך שתי הכוונות אל הכוכב. החוט והמשקולת תלויים מהפינה וחוצים את הסקלה.",
          },
        },
        {
          en: "To turn an altitude into a latitude, wait until the body crosses the meridian, the line from north to south overhead. At that moment its distance from the zenith, the point straight above you, depends only on your latitude and on the body's *declination*, its distance north or south of the celestial equator. Navigators carried tables of the Sun's declination for every day of the year.",
          he: "כדי להפוך גובה לקו רוחב, מחכים עד שהגוף חוצה את המרידיאן, הקו שעובר מעלינו מצפון לדרום. באותו רגע המרחק שלו מהזנית, הנקודה שבדיוק מעליכם, תלוי רק בקו הרוחב שלכם וב*נטייה* של הגוף, כלומר במרחק שלו צפונה או דרומה מקו המשווה השמימי. הנווטים נשאו איתם טבלאות של נטיית השמש לכל יום בשנה.",
        },
        {
          en: "**Never look at the Sun through the sights.** Observers let sunlight pass through the hole in the front sight and turned the quadrant until the bright spot fell on the hole in the rear one. They read the thread without facing the Sun at all.",
          he: "**לעולם אל תסתכלו על השמש דרך הכוונות.** הצופים הניחו לאור השמש לעבור דרך החור בכוונת הקדמית, וסובבו את הקוודרנט עד שכתם האור נפל על החור בכוונת האחורית. את החוט הם קראו בלי להביט לעבר השמש כלל.",
        },
      ],
    },
    {
      title: { en: "Why the big ones were so big", he: "למה הגדולים היו כל כך גדולים" },
      blocks: [
        {
          en: "On any scale, the length of one degree grows in step with the radius. The Canterbury quadrant, made around 1388, has a radius of 6.7 cm, and a degree on it is little more than a millimetre. On a radius of 2 metres a degree is 35 mm long and one arcminute, a sixtieth of a degree, is 0.58 mm.",
          he: "בכל סקלה, האורך של מעלה אחת גדל ביחס ישר לרדיוס. לקוודרנט קנטרברי, שנעשה סביב 1388, יש רדיוס של 6.7 ס״מ, ומעלה אחת עליו היא מעט יותר ממילימטר. ברדיוס של 2 מטרים אורכה של מעלה הוא 35 מ״מ, ודקת קשת אחת, שהיא החלק ה־60 של מעלה, היא 0.58 מ״מ.",
        },
        {
          scene: "QuadrantPrecisionScene",
          caption: {
            en: "How much scale does one arcminute get? A larger radius spreads the same angle over more metal. The strip below is a piece of the scale 12 mm wide, magnified, with Tycho's dotted transversals.",
            he: "כמה מקום מקבלת דקת קשת אחת? רדיוס גדול יותר פורש אותה זווית על פני יותר מתכת. הרצועה למטה היא קטע של הסקלה ברוחב 12 מ״מ, בהגדלה, עם הטרנסוורסלים המנוקדים של טיכו.",
          },
        },
        {
          en: "[[person:tycho-brahe|Tycho Brahe]] had his *mural quadrant* fixed to a wall of his observatory, Uraniborg, in 1582. It was brass, with a radius of about 2 metres, and stood exactly in the meridian. He divided it with *transversals*, slanting rows of dots between one main line and the next. Each dot lies a tenth of the way further along and a tenth of the way further down, so the dot under the pointer gives the tenths. The engraver does not have to cut lines half a millimetre apart. The idea is older than Tycho, but he made it famous.",
          he: "[[person:tycho-brahe|טיכו ברהה]] קבע את *קוודרנט הקיר* שלו על קיר במצפה שלו, אורניבורג, ב־1582. הוא היה עשוי פליז, ברדיוס של כ־2 מטרים, ועמד בדיוק במישור המרידיאן. טיכו חילק אותו ב*טרנסוורסלים*, שורות אלכסוניות של נקודות בין קו ראשי אחד לבא אחריו. כל נקודה נמצאת עשירית מהדרך הלאה ועשירית מהדרך למטה, ולכן הנקודה שמתחת למחוג נותנת את העשיריות. החרט לא צריך לחרוט קווים במרחק חצי מילימטר זה מזה. הרעיון קדם לטיכו, אבל הוא פרסם אותו.",
        },
        {
          en: "His best measurements were good to about one arcminute. One study of his logbooks puts the average error of the mural quadrant at about 35 arcseconds. That is why [[person:johannes-kepler|Kepler]] could trust the data from Tycho's instruments when a circular orbit for Mars missed it by 8 arcminutes. He threw out the circle and arrived at the [[term:ellipse|ellipse]].",
          he: "המדידות הטובות ביותר שלו דייקו עד כדי דקת קשת אחת בערך. לפי מחקר אחד של יומני התצפית שלו, השגיאה הממוצעת של קוודרנט הקיר הייתה כ־35 שניות קשת. לכן [[person:johannes-kepler|קפלר]] יכול היה לסמוך על הנתונים מהמכשירים של טיכו כשמסלול מעגלי של מאדים סטה מהם ב־8 דקות קשת. הוא השליך את המעגל והגיע אל [[term:ellipse|האליפסה]].",
        },
      ],
    },
    {
      title: { en: "Four instruments, one name", he: "ארבעה מכשירים, שם אחד" },
      blocks: [
        {
          en: "The *hand quadrant* is the one described above. The *mural quadrant* is fixed to a north–south wall and catches each star as it crosses the meridian. The *horary quadrant* adds curves that turn the Sun's altitude into the time of day. The *gunner's quadrant* has one long arm that goes into the mouth of a cannon, so that the thread shows the elevation of the barrel. Niccolò Tartaglia described it in print in 1537.",
          he: "*קוודרנט היד* הוא זה שתואר למעלה. *קוודרנט הקיר* מחובר לקיר שפונה מצפון לדרום, ותופס כל כוכב כשהוא חוצה את המרידיאן. ב*קוודרנט השעות* יש גם עקומות שהופכות את גובה השמש לשעה ביום. ל*קוודרנט התותחנים* יש זרוע ארוכה אחת שנכנסת ללוע התותח, כך שהחוט מראה את זווית ההגבהה של הקנה. ניקולו טרטליה תיאר אותו בדפוס ב־1537.",
        },
      ],
    },
    {
      title: { en: "Where it runs out", he: "איפה זה נגמר" },
      blocks: [
        {
          en: "A normal eye separates two points about one arcminute apart. Beyond a certain size a larger radius makes the scale easier to read, but the star is still sighted by eye. Ulugh Beg's meridian arc at Samarkand had a radius of about 40 metres, and one arcminute on it was over a centimetre long. The star catalogue from his observatory is still off by about 20 arcminutes in a typical position.",
          he: "עין רגילה מפרידה בין שתי נקודות במרחק של כדקת קשת אחת. מעבר לגודל מסוים רדיוס גדול יותר מקל על קריאת הסקלה, אבל על הכוכב עדיין מכוונים בעין. לקשת המרידיאן של אולוג בג בסמרקנד היה רדיוס של כ־40 מטרים, ודקת קשת אחת עליה הייתה ארוכה מסנטימטר. ובכל זאת, בקטלוג הכוכבים מהמצפה שלו מיקום טיפוסי סוטה בכ־20 דקות קשת.",
        },
        {
          en: "The way past the eye's limit was a [[term:telescope|telescope]] in place of the open sights. Jean Picard fitted one to a quadrant in 1667. Great wall quadrants with telescopes stayed in use through the eighteenth century. At sea a hanging thread swings with the ship, and there the quadrant gave way to instruments that measure down to the horizon, and at last to Hadley's mirrors.",
          he: "הדרך לעבור את גבול העין הייתה [[term:telescope|טלסקופ]] במקום הכוונות הפתוחות. ז׳אן פיקאר הרכיב טלסקופ על קוודרנט ב־1667. קוודרנטי קיר גדולים עם טלסקופים נשארו בשימוש לאורך המאה ה־18. בים החוט התלוי מתנדנד עם הספינה, ושם הקוודרנט פינה את מקומו למכשירים שמודדים ביחס לאופק, ולבסוף למראות של הדלי.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\varphi \\approx h_{\\text{Polaris}}",
      text: {
        en: "Your latitude φ is close to the altitude h of Polaris. The star circles the true pole at a distance of about 0.6°, so a single reading can be wrong by that much.",
        he: "קו הרוחב שלכם φ קרוב לגובה h של כוכב הצפון. הכוכב מקיף את הקוטב האמיתי במרחק של כ־0.6°, ולכן מדידה בודדת יכולה לטעות בשיעור הזה.",
      },
    },
    {
      tex: "\\varphi = 90^\\circ - h + \\delta",
      text: {
        en: "Latitude from a body that crosses the meridian south of the zenith, at altitude h. δ is its declination: 0° for the Sun at an equinox, 23.4° at the June solstice.",
        he: "קו הרוחב לפי גוף שחוצה את המרידיאן מדרום לזנית, בגובה h. ‏δ היא הנטייה שלו: 0° לשמש ביום השוויון, ו־23.4° ביום הארוך ביוני.",
      },
    },
    {
      tex: "s = R\\,\\theta = \\frac{\\pi R}{10\\,800}\\ \\text{per arcminute}",
      text: {
        en: "The length s that an angle takes up on a scale of radius R. For R = 2 m, one arcminute is 0.58 mm.",
        he: "האורך s שזווית תופסת על סקלה ברדיוס R, והאורך של דקת קשת אחת. ברדיוס של 2 מטרים דקת קשת היא 0.58 מ״מ.",
      },
    },
  ],
  table: {
    title: { en: "Six centuries of finer scales", he: "סקלות שהולכות ומשתפרות" },
    intro: {
      en: "The length of one arcminute follows from the radius. The last column is what the sources report, and they do not all measure the same thing: some give the error of a reading, others that of a finished star catalogue.",
      he: "האורך של דקת קשת אחת נובע מהרדיוס. העמודה האחרונה היא מה שהמקורות מדווחים, ולא כולם מודדים אותו דבר: חלקם נותנים את השגיאה של מדידה אחת, ואחרים את השגיאה של קטלוג כוכבים גמור.",
    },
    header: [
      { en: "Instrument", he: "מכשיר" },
      { en: "Place and date", he: "מקום ותאריך" },
      { en: "Radius", he: "רדיוס" },
      { en: "One arcminute", he: "דקת קשת אחת" },
      { en: "Accuracy", he: "דיוק" },
    ],
    rows: [
      [
        { en: "Canterbury quadrant (hand)", he: "קוודרנט קנטרברי (יד)" },
        { en: "England, about 1388", he: "אנגליה, סביב 1388" },
        { en: "6.7 cm", he: "6.7 ס״מ" },
        { en: "0.02 mm", he: "0.02 מ״מ" },
        { en: "Not recorded; one degree is 1.2 mm", he: "לא תועד; מעלה אחת היא 1.2 מ״מ" },
      ],
      [
        { en: "Ulugh Beg's meridian arc", he: "קשת המרידיאן של אולוג בג" },
        { en: "Samarkand, 1420s", he: "סמרקנד, שנות ה־20 של המאה ה־15" },
        { en: "About 40 m", he: "כ־40 מ׳" },
        { en: "12 mm", he: "12 מ״מ" },
        { en: "About 20′ in the star catalogue", he: "כ־20′ בקטלוג הכוכבים" },
      ],
      [
        { en: "Tycho's mural quadrant", he: "קוודרנט הקיר של טיכו" },
        { en: "Uraniborg, 1582", he: "אורניבורג, 1582" },
        { en: "About 2 m", he: "כ־2 מ׳" },
        { en: "0.58 mm", he: "0.58 מ״מ" },
        { en: "About 35″ on average (Wesley, 1978)", he: "כ־35″ בממוצע (וסלי, 1978)" },
      ],
      [
        { en: "Picard's quadrant, telescopic sights", he: "הקוודרנט של פיקאר, כוונות טלסקופיות" },
        { en: "France, 1669–1670", he: "צרפת, 1669–1670" },
        { en: "About 1 m (38 inches)", he: "כ־1 מ׳ (38 אינץ׳)" },
        { en: "0.30 mm", he: "0.30 מ״מ" },
        { en: "About 10″", he: "כ־10″" },
      ],
      [
        { en: "Flamsteed's mural arc, telescopic sights", he: "קשת הקיר של פלמסטיד, כוונות טלסקופיות" },
        { en: "Greenwich, 1689", he: "גריניץ׳, 1689" },
        { en: "About 2.1 m (7 feet)", he: "כ־2.1 מ׳ (7 רגל)" },
        { en: "0.62 mm", he: "0.62 מ״מ" },
        { en: "10″ to 20″ in the star catalogue", he: "10″ עד 20″ בקטלוג הכוכבים" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "About 150", he: "סביב 150" },
      title: { en: "Ptolemy's block", he: "הלוח של תלמי" },
      text: {
        en: "In the *Almagest* [[person:claudius-ptolemy|Ptolemy]] describes a block with a quarter circle drawn on its face. The shadow of a peg marks the Sun's height at noon.",
        he: "ב*אלמגסט* [[person:claudius-ptolemy|תלמי]] מתאר גוש שעל פניו משורטט רבע מעגל. הצל של יתד מסמן את גובה השמש בצהריים.",
      },
    },
    {
      year: "994",
      title: { en: "A giant arc at Rayy", he: "קשת ענקית בריי" },
      text: {
        en: "Al-Khujandi builds a meridian arc of about 20 metres radius near modern Tehran and uses it to measure the [[term:obliquity|tilt of the Earth's axis]].",
        he: "אל־ח׳וג׳נדי בונה ליד טהרן של ימינו קשת מרידיאן ברדיוס של כ־20 מטרים, ומודד בה את [[term:obliquity|נטיית ציר כדור הארץ]].",
      },
    },
    {
      year: { en: "1420s", he: "שנות ה־20 של המאה ה־15" },
      title: { en: "Ulugh Beg at Samarkand", he: "אולוג בג בסמרקנד" },
      text: {
        en: "The ruler and astronomer builds a meridian arc of about 40 metres radius, partly below ground. His catalogue of about a thousand stars is dated 1437.",
        he: "השליט והאסטרונום בונה קשת מרידיאן ברדיוס של כ־40 מטרים, שחלקה מתחת לאדמה. הקטלוג שלו, של כאלף כוכבים, מתוארך ל־1437.",
      },
    },
    {
      year: "1582",
      title: { en: "Tycho's mural quadrant", he: "קוודרנט הקיר של טיכו" },
      text: {
        en: "A brass arc of about 2 metres is fixed to a wall of Uraniborg, on the island of Hven. It stays in use until 1595.",
        he: "קשת פליז ברדיוס של כ־2 מטרים נקבעת על קיר באורניבורג, באי ון. היא נשארת בשימוש עד 1595.",
      },
    },
    {
      year: "1667",
      title: { en: "Telescopic sights", he: "כוונות טלסקופיות" },
      text: {
        en: "Jean Picard puts a telescope with crosshairs on a quadrant in Paris. The idea came from several people before him, among them William Gascoigne and Adrien Auzout.",
        he: "ז׳אן פיקאר מרכיב בפריז טלסקופ עם צלב כוונת על קוודרנט. את הרעיון העלו כמה אנשים לפניו, בהם ויליאם גסקוין ואדריאן אוזו.",
      },
    },
    {
      year: "1679",
      title: { en: "The last great naked-eye observer", he: "הצופה הגדול האחרון בעין בלתי מזוינת" },
      text: {
        en: "Johannes Hevelius of Danzig still works with open sights. Edmond Halley visits with a telescopic instrument, and the two get results of about equal accuracy.",
        he: "יוהנס הווליוס מדנציג עדיין עובד עם כוונות פתוחות. אדמונד היילי מבקר אצלו עם מכשיר טלסקופי, והשניים מגיעים לדיוק דומה.",
      },
    },
    {
      year: "1731",
      title: { en: "Hadley's octant", he: "האוקטנט של הדלי" },
      text: {
        en: "John Hadley shows the Royal Society an instrument whose two mirrors bring star and horizon together in one view. An eighth of a circle measures up to 90°. In 1757 John Campbell widens the arc to a sixth of a circle: the sextant.",
        he: "ג׳ון הדלי מציג לחברה המלכותית מכשיר ששתי מראות בו מביאות את הכוכב ואת האופק לתמונה אחת. שמינית מעגל מודדת עד 90°. ב־1757 ג׳ון קמפבל מרחיב את הקשת לשישית מעגל: הסקסטנט.",
      },
    },
    {
      year: "1750",
      title: { en: "Bird's quadrant at Greenwich", he: "הקוודרנט של בירד בגריניץ׳" },
      text: {
        en: "John Bird divides by hand an 8-foot brass mural quadrant for James Bradley. Brass is chosen because the iron frame of the older one had sagged under its own weight.",
        he: "ג׳ון בירד מסמן ביד את הסקלה של קוודרנט קיר מפליז, ברדיוס של 8 רגל, עבור ג׳יימס ברדלי. הפליז נבחר כי מסגרת הברזל של הקודם שקעה תחת משקלה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a quadrant used for?", he: "למה משמש קוודרנט?" },
      answer: {
        en: "It measures angles of up to 90 degrees, most often the altitude of the Sun or a star. From that altitude people found their latitude, the time of day and the positions of stars. Gunners used a version of it to set the elevation of a cannon.",
        he: "הוא מודד זוויות של עד 90 מעלות, ובעיקר את הגובה של השמש או של כוכב. לפי הגובה הזה מצאו את קו הרוחב, את השעה ואת מיקומי הכוכבים. תותחנים השתמשו בגרסה שלו כדי לקבוע את זווית ההגבהה של התותח.",
      },
    },
    {
      question: { en: "How do you find latitude with a quadrant?", he: "איך מוצאים קו רוחב עם קוודרנט?" },
      answer: {
        en: "In the northern hemisphere, sight Polaris and read the plumb line: the altitude is your latitude, to within about 0.6°. By day, measure the Sun's altitude at noon by its shadow, subtract it from 90° and add the Sun's declination for that date.",
        he: "בחצי הכדור הצפוני מכוונים אל כוכב הצפון וקוראים את חוט האנך: הגובה הוא קו הרוחב שלכם, עד כדי 0.6° בערך. ביום מודדים לפי הצל את גובה השמש בצהריים, מחסירים אותו מ־90° ומוסיפים את נטיית השמש לאותו תאריך.",
      },
    },
    {
      question: {
        en: "What is the difference between a quadrant, an octant and a sextant?",
        he: "מה ההבדל בין קוודרנט, אוקטנט וסקסטנט?",
      },
      answer: {
        en: "The names give the size of the arc: a quarter, an eighth and a sixth of a circle. The octant and the sextant use two mirrors, which double the angle, so their short arcs measure up to 90° and 120°. They also work on a moving ship, because they measure from the horizon and not from a hanging thread.",
        he: "השמות מציינים את גודל הקשת: רבע, שמינית ושישית מעגל. באוקטנט ובסקסטנט יש שתי מראות שמכפילות את הזווית, ולכן הקשתות הקצרות שלהם מודדות עד 90° ועד 120°. הם עובדים גם על ספינה בתנועה, כי הם מודדים מהאופק ולא מחוט תלוי.",
      },
    },
    {
      question: { en: "How accurate was Tycho Brahe's quadrant?", he: "כמה מדויק היה הקוודרנט של טיכו ברהה?" },
      answer: {
        en: "About one arcminute, a thirtieth of the width of the full Moon. Wesley's 1978 study of the logbooks gives an average error of about 35 arcseconds for the mural quadrant. Positions in the printed star catalogue are worse, by about 2 arcminutes, partly because of copying and calculation errors.",
        he: "כדקת קשת אחת, החלק ה־30 של רוחב הירח המלא. המחקר של וסלי מ־1978 על יומני התצפית נותן לקוודרנט הקיר שגיאה ממוצעת של כ־35 שניות קשת. המיקומים בקטלוג הכוכבים המודפס מדויקים פחות, עם שגיאה של כ־2 דקות קשת, בין השאר בגלל טעויות העתקה וחישוב.",
      },
    },
  ],
  related: ["astrolabe", "telescope", "obliquity", "ellipse", "precession-of-equinoxes", "inertial-navigation", "epicycle"],
  links: [
    {
      url: "https://arxiv.org/abs/1003.3836",
      label: {
        en: "Three editions of the star catalogue of Tycho Brahe (Verbunt and van Gent)",
        he: "שלוש מהדורות של קטלוג הכוכבים של טיכו ברהה (ורבונט וואן גנט)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1209.3563",
      label: { en: "The history of astrometry (Perryman)", he: "תולדות האסטרומטריה (פרימן)" },
      publisher: "arXiv",
    },
    {
      url: "https://islamsci.mcgill.ca/RASI/BEA/Ulugh_Beg_BEA.htm",
      label: { en: "Ulugh Beg and the Samarkand observatory", he: "אולוג בג והמצפה בסמרקנד" },
      publisher: "McGill University",
    },
    {
      url: "https://arxiv.org/abs/1206.0628",
      label: {
        en: "The star catalogues of Ptolemaios and Ulugh Beg (Verbunt and van Gent)",
        he: "קטלוגי הכוכבים של תלמי ושל אולוג בג (ורבונט וואן גנט)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://hsm.ox.ac.uk/octant",
      label: { en: "The octant", he: "האוקטנט" },
      publisher: "History of Science Museum, Oxford",
    },
    {
      url: "https://catalogue.museogalileo.it/indepth/GunnersQuadrant.html",
      label: { en: "The gunner's quadrant", he: "קוודרנט התותחנים" },
      publisher: "Museo Galileo",
    },
  ],
};
