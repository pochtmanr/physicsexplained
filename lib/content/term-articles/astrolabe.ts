import type { TermArticle } from "./types";

export const astrolabe: TermArticle = {
  seo: {
    title: {
      en: "Astrolabe: How It Works, Parts and History",
      he: "אצטרולב: איך הוא עובד, החלקים וההיסטוריה",
    },
    description: {
      en: "An astrolabe is a flat brass model of the turning sky. Turn a working one, read star altitudes and the time, and see the projection behind it.",
      he: "אצטרולב הוא מודל שטוח מפליז של השמיים המסתובבים. סובבו אצטרולב פעיל, קראו את גובה הכוכבים ואת השעה, וראו את ההיטל שמאחוריו.",
    },
  },
  definition: [
    {
      en: "An astrolabe is a flat model of the sky, usually in brass, with a star map that turns over a grid of altitudes. It can measure the height of a star or the Sun, and it can show what is above the horizon, and at what time, for any day of the year.",
      he: "אצטרולב הוא מודל שטוח של השמיים, בדרך כלל מפליז, ובו מפת כוכבים שמסתובבת מעל רשת של גבהים. הוא יכול למדוד את הגובה של כוכב או של השמש, ולהראות מה נמצא מעל האופק ובאיזו שעה, בכל יום בשנה.",
    },
    {
      en: "It works like an analogue computer. Measure one altitude, turn the star map until that star lies on the right line of the grid, and the rest of the sky falls into place. The time, the moments of sunrise and sunset and the direction of every marked star can then be read off with no calculation.",
      he: "הוא פועל כמו מחשב אנלוגי. מודדים גובה אחד, מסובבים את מפת הכוכבים עד שאותו כוכב נמצא על הקו הנכון ברשת, וכל שאר השמיים מסתדרים במקומם. אז אפשר לקרוא בלי שום חישוב את השעה, את רגעי הזריחה והשקיעה ואת הכיוון של כל כוכב מסומן.",
    },
    {
      en: "The figure below is a full *planispheric* astrolabe, the classic kind. The blue grid is engraved for one latitude. The golden openwork on top carries twelve real stars and the yearly path of the Sun.",
      he: "האיור שלמטה הוא אצטרולב *פלניספרי* שלם, הסוג הקלאסי. הרשת הכחולה חרוטה לקו רוחב אחד. התחרה המוזהבת שמעליה נושאת שנים־עשר כוכבים אמיתיים ואת המסלול השנתי של השמש.",
    },
    {
      scene: "AstrolabeScene",
      caption: {
        en: "Turn a working astrolabe and read the sky. Noon is at the top, east is on the left, and the star map turns clockwise once a day. A star is up when its pointer lies inside the bright horizon line.",
        he: "סובבו אצטרולב פעיל וקראו את השמיים. הצהריים נמצאים למעלה, המזרח משמאל, ומפת הכוכבים מסתובבת עם כיוון השעון פעם ביממה. כוכב נמצא מעל האופק כשהמחוג שלו בתוך קו האופק הבהיר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to tell the time with it", he: "איך קוראים בו את השעה" },
      blocks: [
        {
          en: "Hang the astrolabe from its ring so that it finds the vertical by itself. On the back, turn the *alidade*, a bar with two sights, until it points at a bright star, and read the star's altitude from the edge. For the Sun, let its light pass through both sights. Never look at the Sun through them.",
          he: "תולים את האצטרולב מהטבעת שלו כדי שיתייצב לבדו במאונך. בצד האחורי מסובבים את *האלידדה*, זרוע עם שתי כוונות, עד שהיא מצביעה על כוכב בהיר, וקוראים את גובה הכוכב בשוליים. כשמודדים את השמש, מניחים לאור שלה לעבור דרך שתי הכוונות. לעולם אל תסתכלו דרכן על השמש.",
        },
        {
          picture: 0,
          size: [959, 622],
          works: "AstrolabeScene",
          caption: {
            en: "The front of an astrolabe, hung from its ring. The grid on the plate stays still, and the pierced star map above it turns about the central pin.",
            he: "הצד הקדמי של אצטרולב, תלוי מהטבעת שלו. הרשת שעל הלוח נשארת במקומה, ומפת הכוכבים המחוררת שמעליה מסתובבת סביב הפין המרכזי.",
          },
        },
        {
          en: "Then turn to the front. Find today's date on the ring of the ecliptic: that is where the Sun is. Rotate the star map until the pointer of your star lies on the circle of the altitude you measured, on the correct side of the sky. Lay the rule across the Sun's place, and its end shows the hour on the rim.",
          he: "אחר כך עוברים לצד הקדמי. מוצאים את התאריך של היום על טבעת המלקה: שם נמצאת השמש. מסובבים את מפת הכוכבים עד שהמחוג של הכוכב שלכם נמצא על מעגל הגובה שמדדתם, בצד הנכון של השמיים. מניחים את הסרגל על מקום השמש, והקצה שלו מראה את השעה על השפה.",
        },
        {
          en: "The answer is *solar time*, the time of a sundial at your own spot. A modern clock can differ from it by an hour or more because of time zones, summer time and the uneven motion of the Sun.",
          he: "התשובה היא *זמן שמש*, הזמן של שעון שמש במקום שבו אתם עומדים. שעון מודרני יכול להיות שונה ממנו בשעה ואף יותר, בגלל אזורי הזמן, שעון הקיץ והתנועה הלא אחידה של השמש.",
        },
      ],
    },
    {
      title: { en: "How a sphere becomes a disc", he: "איך כדור הופך לדיסקה" },
      blocks: [
        {
          en: "The sky looks like the inside of a sphere, and no flat map can show a sphere without distortion. The astrolabe uses the *stereographic projection*. Imagine an eye at the south celestial pole. Draw a line from it to a star, and mark where the line crosses the plane of the equator. That mark is the star's place on the disc.",
          he: "השמיים נראים כמו פנים של כדור, ואף מפה שטוחה לא יכולה להציג כדור בלי עיוות. האצטרולב משתמש ב*היטל הסטריאוגרפי*. דמיינו עין בקוטב השמימי הדרומי. מתחו ממנה קו אל כוכב, וסמנו היכן הקו חוצה את מישור קו המשווה. הסימן הזה הוא מקומו של הכוכב על הדיסקה.",
        },
        {
          scene: "StereographicScene",
          caption: {
            en: "Each star lands where its line crosses the equator plane. Stars in the north land near the centre and stars in the south land far out. A tilted circle lands off centre, but it is still a circle.",
            he: "כל כוכב נוחת היכן שהקו שלו חוצה את מישור קו המשווה. כוכבים צפוניים נוחתים קרוב למרכז, וכוכבים דרומיים רחוק ממנו. מעגל נטוי נוחת מחוץ למרכז, אבל הוא עדיין מעגל.",
          },
        },
        {
          en: "This projection has a property that makes the instrument possible: every circle on the sphere becomes a circle on the plate, or a straight line if it passes through the south pole. The horizon, the circles of altitude and the yearly path of the Sun can all be drawn with a pair of compasses. Angles are kept as well, so small groups of stars keep their shape.",
          he: "להיטל הזה יש תכונה שמאפשרת את המכשיר: כל מעגל על הכדור הופך למעגל על הלוח, או לקו ישר אם הוא עובר דרך הקוטב הדרומי. את האופק, את מעגלי הגובה ואת המסלול השנתי של השמש אפשר לשרטט במחוגה. גם הזוויות נשמרות, ולכן קבוצות קטנות של כוכבים שומרות על צורתן.",
        },
        {
          en: "The price is size. The projection stretches the south, and the south pole itself would land infinitely far away. Makers therefore stopped the plate at the Tropic of Capricorn, the farthest south the Sun ever goes.",
          he: "המחיר הוא הגודל. ההיטל מותח את הדרום, והקוטב הדרומי עצמו היה נוחת במרחק אינסופי. לכן היצרנים עצרו את הלוח בחוג הגדי, הנקודה הדרומית ביותר שהשמש מגיעה אליה.",
        },
      ],
    },
    {
      title: { en: "Where it stops working", he: "איפה הוא מפסיק לעבוד" },
      blocks: [
        {
          en: "A plate is right for one latitude only, so a traveller's astrolabe held a stack of them. In the eleventh century al-Zarqali of Toledo designed a projection that serves every latitude with a single plate. The stars also drift slowly against the date ring because of the [[term:precession-of-equinoxes|precession of the equinoxes]], by about one degree in 72 years, and an old star map ends up out of date. The planets move on their own paths and have no place on the instrument at all.",
          he: "כל לוח מתאים לקו רוחב אחד בלבד, ולכן אצטרולב של נוסעים הכיל ערימה של לוחות. במאה ה־11 תכנן א־זרקאלי מטולדו היטל שמתאים לכל קווי הרוחב בלוח אחד. גם הכוכבים זזים לאט ביחס לטבעת התאריכים, בגלל [[term:precession-of-equinoxes|נקיפת נקודות השוויון]], בערך מעלה אחת ב־72 שנים, ומפת כוכבים ישנה מפסיקה להתאים. כוכבי הלכת נעים במסלולים משלהם, ואין להם בכלל מקום על המכשיר.",
        },
        {
          en: "The *mariner's astrolabe* is a different thing. It is a heavy ring with a scale and an alidade, cut open so that the wind passes through, and it has no plate, no star map and no way to tell the time. It did one job, which was to measure the altitude of the Sun or the Pole Star for latitude. Ships carried it from the fifteenth to the seventeenth century. The cross-staff and the backstaff took over from it, long before the sextant.",
          he: "*האצטרולב הימי* הוא דבר אחר. זו טבעת כבדה עם סקלה ואלידדה, פתוחה כדי שהרוח תעבור דרכה, ואין בה לוח, מפת כוכבים או דרך לקרוא את השעה. היה לה תפקיד אחד: למדוד את גובה השמש או כוכב הצפון כדי למצוא את קו הרוחב. ספינות נשאו אותה מהמאה ה־15 עד המאה ה־17. מטה יעקב ומטה הגב החליפו אותה, הרבה לפני הסקסטנט.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "r = R\\,\\tan\\!\\left(\\frac{90^\\circ - \\delta}{2}\\right)",
      text: {
        en: "The distance from the centre at which a star of declination δ lands. R is the radius of the projected equator. The two tropics land at 0.66 R and 1.52 R.",
        he: "המרחק מהמרכז שבו נוחת כוכב בנטייה δ. ‏R הוא הרדיוס של קו המשווה המוטל. שני החוגים נוחתים ב־⁦0.66 R⁩ וב־⁦1.52 R⁩.",
      },
    },
    {
      tex: "y_0 = \\frac{R\\cos\\varphi}{\\sin\\varphi + \\sin a},\\qquad \\rho = \\frac{R\\cos a}{\\sin\\varphi + \\sin a}",
      text: {
        en: "The centre y₀ and radius ρ of the circle of altitude a on a plate for latitude φ. With a = 0 it is the horizon.",
        he: "המרכז y₀ והרדיוס ρ של מעגל הגובה a על לוח לקו הרוחב φ. כש־a = 0 זהו האופק.",
      },
    },
    {
      tex: "\\sin a = \\sin\\varphi\\,\\sin\\delta + \\cos\\varphi\\,\\cos\\delta\\,\\cos H",
      text: {
        en: "What the disc works out for you: the altitude a of a star at hour angle H, the angle it has turned past the meridian.",
        he: "מה שהדיסקה מחשבת בשבילכם: הגובה a של כוכב בזווית השעה H, הזווית שהוא עבר מאז המרידיאן.",
      },
    },
  ],
  table: {
    title: { en: "The parts of an astrolabe", he: "החלקים של אצטרולב" },
    intro: {
      en: "Most of the names come from Latin and Arabic. The front computes and the back measures.",
      he: "רוב השמות באים מלטינית ומערבית. הצד הקדמי מחשב, והצד האחורי מודד.",
    },
    header: [
      { en: "Part", he: "חלק" },
      { en: "What it is", he: "מה זה" },
      { en: "What it does", he: "מה הוא עושה" },
    ],
    rows: [
      [
        { en: "Mater", he: "מאטר (האם)" },
        { en: "The hollow body with a raised rim", he: "הגוף החלול עם שפה מוגבהת" },
        { en: "Holds the plates; the rim carries the hours and degrees", he: "מחזיק את הלוחות; על השפה מסומנות השעות והמעלות" },
      ],
      [
        { en: "Plate (tympan)", he: "לוח (טימפן)" },
        { en: "A disc engraved for one latitude", he: "דיסקה חרוטה לקו רוחב אחד" },
        { en: "Shows the horizon and the sky's grid at that latitude", he: "מראה את האופק ואת רשת השמיים בקו הרוחב הזה" },
      ],
      [
        { en: "Almucantars", he: "אלמוקנטרים" },
        { en: "Nested circles on the plate", he: "מעגלים זה בתוך זה על הלוח" },
        {
          en: "Join points of equal altitude, from the horizon to the zenith",
          he: "מחברים נקודות בגובה שווה, מהאופק ועד הזנית",
        },
      ],
      [
        { en: "Rete", he: "רטה (רשת)" },
        { en: "The pierced star map", he: "מפת הכוכבים המחוררת" },
        {
          en: "Carries star pointers and the ecliptic; one turn is one day",
          he: "נושאת את מחוגי הכוכבים ואת המלקה; סיבוב אחד הוא יממה",
        },
      ],
      [
        { en: "Rule", he: "סרגל" },
        { en: "A bar that turns on the front", he: "זרוע שמסתובבת בצד הקדמי" },
        { en: "Joins the Sun's place to the hour on the rim", he: "מחברת בין מקום השמש לשעה שעל השפה" },
      ],
      [
        { en: "Alidade", he: "אלידדה" },
        { en: "A bar with two sights, on the back", he: "זרוע עם שתי כוונות, בצד האחורי" },
        { en: "Measures the altitude of a star or the Sun", he: "מודדת את הגובה של כוכב או של השמש" },
      ],
      [
        { en: "Throne and ring", he: "כס וטבעת" },
        { en: "The ornament and loop at the top", he: "העיטור והלולאה שלמעלה" },
        { en: "Let the instrument hang upright while you measure", he: "מאפשרים למכשיר להיות תלוי במאונך בזמן המדידה" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "2nd century BC", he: "המאה ה־2 לפנה״ס" },
      title: { en: "The projection", he: "ההיטל" },
      text: {
        en: "[[person:hipparchus|Hipparchus]] probably knew the stereographic projection. Whether he invented it, or the astrolabe itself, is uncertain, and no early text settles it.",
        he: "[[person:hipparchus|היפרכוס]] כנראה הכיר את ההיטל הסטריאוגרפי. לא ברור אם הוא המציא אותו או את האצטרולב עצמו, ואין טקסט קדום שמכריע בשאלה.",
      },
    },
    {
      year: { en: "About 150", he: "סביב 150" },
      title: { en: "Ptolemy's *Planisphaerium*", he: "*Planisphaerium* של תלמי" },
      text: {
        en: "[[person:claudius-ptolemy|Ptolemy]] explains how to draw the sky on a plane from the south pole. The Greek original is lost, and the book survives through an Arabic translation.",
        he: "[[person:claudius-ptolemy|תלמי]] מסביר איך לשרטט את השמיים על מישור מהקוטב הדרומי. המקור היווני אבד, והספר שרד בזכות תרגום לערבית.",
      },
    },
    {
      year: { en: "4th to 6th century", he: "המאות ה־4 עד ה־6" },
      title: { en: "The first manuals", he: "המדריכים הראשונים" },
      text: {
        en: "Theon of Alexandria writes a treatise on the astrolabe, now lost. John Philoponus draws on it in the sixth century for the oldest manual that still exists.",
        he: "תאון מאלכסנדריה כותב חיבור על האצטרולב, שאבד. יוחנן פילופונוס נעזר בו במאה ה־6 כשהוא כותב את המדריך העתיק ביותר שנשמר.",
      },
    },
    {
      year: { en: "8th century", he: "המאה ה־8" },
      title: { en: "Baghdad", he: "בגדאד" },
      text: {
        en: "Al-Fazari is traditionally named as the first maker in the Islamic world. The oldest astrolabe with a date on it was made by Nastulus in 927 or 928.",
        he: "לפי המסורת אל־פזארי היה היצרן הראשון בעולם האסלאמי. האצטרולב העתיק ביותר שרשום עליו תאריך נעשה בידי נסטולוס ב־927 או ב־928.",
      },
    },
    {
      year: { en: "11th century", he: "המאה ה־11" },
      title: { en: "One plate for every latitude", he: "לוח אחד לכל קו רוחב" },
      text: {
        en: "Al-Zarqali of Toledo, known in Latin as Arzachel, designs the *saphaea*. In the next two centuries Latin translations from Arabic spread the astrolabe through Europe.",
        he: "א־זרקאלי מטולדו, שנודע בלטינית כארזאכל, מתכנן את ה־*saphaea*. במאתיים השנים הבאות תרגומים מערבית ללטינית מפיצים את האצטרולב באירופה.",
      },
    },
    {
      year: "1391",
      title: { en: "Chaucer's manual", he: "המדריך של צ׳וסר" },
      text: {
        en: "Geoffrey Chaucer writes *A Treatise on the Astrolabe* for “little Lewis”, a boy of ten who was probably his son. It is one of the earliest technical manuals in English.",
        he: "ג׳פרי צ׳וסר כותב את *A Treatise on the Astrolabe* בשביל ״לואיס הקטן״, ילד בן עשר שהיה כנראה בנו. זה אחד המדריכים הטכניים הראשונים באנגלית.",
      },
    },
    {
      year: { en: "15th to 17th century", he: "המאות ה־15 עד ה־17" },
      title: { en: "The ring at sea", he: "הטבעת בים" },
      text: {
        en: "Portuguese and Spanish ships carry the mariner's astrolabe, which shares the name, the ring and the alidade, and little else.",
        he: "ספינות פורטוגליות וספרדיות נושאות את האצטרולב הימי, שמשותפים לו השם, הטבעת והאלידדה, וכמעט לא יותר מזה.",
      },
    },
    {
      year: { en: "17th century", he: "המאה ה־17" },
      title: { en: "Out of use", he: "יוצא משימוש" },
      text: {
        en: "Accurate [[term:pendulum-clock|clocks]] and new methods of calculation replace the astrolabe in Europe. In parts of the Islamic world it is made and used for longer.",
        he: "[[term:pendulum-clock|שעונים]] מדויקים ושיטות חישוב חדשות מחליפים את האצטרולב באירופה. בחלקים של העולם האסלאמי ממשיכים לייצר אותו ולהשתמש בו זמן רב יותר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What was an astrolabe used for?", he: "למה שימש האצטרולב?" },
      answer: {
        en: "For telling the time by day and by night, finding when the Sun and stars rise and set, surveying, teaching astronomy and casting horoscopes. In the Islamic world it also helped to find the hours of prayer and the direction of Mecca.",
        he: "לקריאת השעה ביום ובלילה, למציאת זמני הזריחה והשקיעה של השמש והכוכבים, למדידות קרקע, להוראת אסטרונומיה ולעריכת הורוסקופים. בעולם האסלאמי הוא גם עזר למצוא את שעות התפילה ואת הכיוון למכה.",
      },
    },
    {
      question: { en: "Who invented the astrolabe?", he: "מי המציא את האצטרולב?" },
      answer: {
        en: "Nobody knows for certain. It grew out of Greek astronomy between the second century BC and the fourth century AD. Hipparchus is often named, but the evidence is indirect. The tale that Ptolemy invented it when his donkey trod on a globe is a legend.",
        he: "אף אחד לא יודע בוודאות. הוא צמח מהאסטרונומיה היוונית בין המאה ה־2 לפנה״ס למאה ה־4 לספירה. לעיתים קרובות מזכירים את היפרכוס, אבל העדויות עקיפות. הסיפור שתלמי המציא אותו כשהחמור שלו דרך על גלובוס הוא אגדה.",
      },
    },
    {
      question: { en: "Did sailors use astrolabes to navigate?", he: "האם מלחים ניווטו בעזרת אצטרולב?" },
      answer: {
        en: "They used the mariner's astrolabe, a simpler and heavier instrument that only measures altitude. The planispheric astrolabe with its star map was made for use on land. A light disc would swing in the wind on a rolling deck.",
        he: "הם השתמשו באצטרולב הימי, מכשיר פשוט וכבד יותר שמודד רק גובה. האצטרולב הפלניספרי, עם מפת הכוכבים, נועד לשימוש ביבשה. דיסקה קלה הייתה מתנדנדת ברוח על סיפון שמיטלטל.",
      },
    },
    {
      question: {
        en: "What is the difference between an astrolabe and a sextant?",
        he: "מה ההבדל בין אצטרולב לסקסטנט?",
      },
      answer: {
        en: "A sextant measures the angle between two things, such as the Sun and the horizon, and does so far more precisely. An astrolabe measures only roughly, but it also computes: it turns an altitude into the time and a picture of the whole sky.",
        he: "סקסטנט מודד את הזווית בין שני דברים, למשל השמש והאופק, ועושה זאת בדיוק רב הרבה יותר. אצטרולב מודד רק בקירוב, אבל הוא גם מחשב: הוא הופך גובה לשעה ולתמונה של כל השמיים.",
      },
    },
  ],
  related: ["quadrant", "precession-of-equinoxes", "obliquity", "pendulum-clock", "epicycle", "telescope", "axial-precession"],
  links: [
    {
      url: "https://catalogue.museogalileo.it/indepth/Astrolabe.html",
      label: {
        en: "The planispheric, universal and nautical astrolabe",
        he: "האצטרולב הפלניספרי, האוניברסלי והימי",
      },
      publisher: "Museo Galileo",
    },
    {
      url: "https://www.mhs.ox.ac.uk/students/03to04/Astrolabes/Starholder_parts.html",
      label: { en: "The parts of the astrolabe", he: "החלקים של האצטרולב" },
      publisher: "History of Science Museum, Oxford",
    },
    {
      url: "https://webspace.science.uu.nl/~gent0113/astrolabe/astrolabe_antiquity.htm",
      label: { en: "The earliest treatises on the astrolabe", he: "החיבורים הקדומים ביותר על האצטרולב" },
      publisher: "Utrecht University",
    },
    {
      url: "https://sciamvs.org/files/SCIAMVS_08_037-139_Sidoli_Berggren.pdf",
      label: {
        en: "Ptolemy's Planisphere: Arabic text and translation (Sidoli and Berggren)",
        he: "הפלניספרה של תלמי: הטקסט הערבי ותרגומו (סידולי וברגרן)",
      },
      publisher: "SCIAMVS",
    },
    {
      url: "https://islamsci.mcgill.ca/RASI/BEA/Nastulus_BEA.pdf",
      label: { en: "Nastulus, maker of the oldest dated astrolabe", he: "נסטולוס, יוצר האצטרולב המתוארך העתיק ביותר" },
      publisher: "McGill University",
    },
  ],
};
