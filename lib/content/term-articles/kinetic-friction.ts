import type { TermArticle } from "./types";

export const kineticFriction: TermArticle = {
  seo: {
    title: { en: "Kinetic Friction: Formula, Heat and How It Varies With Speed", he: "חיכוך קינטי: נוסחה, חום, ואיך הוא משתנה עם המהירות" },
    description: {
      en: "Kinetic friction is the force on surfaces that slide. Its formula, stopping distance and heat, and measurements of how it falls with speed and on ice.",
      he: "חיכוך קינטי הוא הכוח בין משטחים שמחליקים. הנוסחה, מרחק העצירה והחום, ומדידות שמראות איך הוא יורד עם המהירות ועל קרח.",
    },
  },
  definition: [
    {
      en: "Kinetic friction, or sliding friction, is the force between two surfaces that are sliding over each other. On each body it points against that body's motion relative to the other, and it turns the energy of the motion into heat.",
      he: "חיכוך קינטי, או חיכוך החלקה, הוא הכוח בין שני משטחים שמחליקים זה על זה. על כל אחד מהגופים הוא פונה נגד התנועה שלו ביחס לגוף השני, והוא הופך את אנרגיית התנועה לחום.",
    },
    {
      en: "To a good first approximation its size is $f_k = \\mu_k N$: the [[term:normal-force|normal force]] times the coefficient of kinetic friction. Neither the speed nor the size of the surfaces appears. That sets it apart from [[term:static-friction|static friction]], which adjusts itself to the push, and from [[term:drag|drag]], which grows with speed.",
      he: "בקירוב ראשון טוב הגודל שלו הוא $f_k = \\mu_k N$: [[term:normal-force|הכוח הנורמלי]] כפול מקדם החיכוך הקינטי. לא המהירות ולא גודל המשטחים מופיעים כאן. בזה הוא שונה מ[[term:static-friction|חיכוך סטטי]], שמתאים את עצמו לדחיפה, ומ[[term:drag|גרר]], שגדל עם המהירות.",
    },
    {
      en: "Send a block sliding across a level floor and this one force slows it. Its deceleration is $\\mu_k g$, the same for every mass. With $\\mu_k = 0.3$, wood on wood, a block that starts at 4 m/s stops after 2.7 metres.",
      he: "שלחו גוף להחליק על רצפה אופקית, והכוח האחד הזה מאט אותו. התאוטה שלו היא $\\mu_k g$, זהה לכל מסה. עם $\\mu_k = 0.3$, עץ על עץ, גוף שמתחיל ב־⁦4 m/s⁩ נעצר אחרי 2.7 מטרים.",
    },
    {
      scene: "SlidingStopScene",
      caption: {
        en: "Every metre of sliding costs the same energy. The kinetic energy falls along a straight line and the heat rises along another; together they always make the energy at the start. Double the speed, and the block slides four times as far.",
        he: "כל מטר של החלקה עולה אותה כמות אנרגיה. האנרגיה הקינטית יורדת לאורך קו ישר והחום עולה לאורך קו ישר אחר; יחד הם תמיד שווים לאנרגיה שהייתה בהתחלה. הכפילו את המהירות, והגוף יחליק למרחק גדול פי ארבעה.",
      },
    },
    {
      en: "The factor of four comes from the [[term:kinetic-energy|kinetic energy]], which grows with the square of the speed while the force that uses it up stays the same.",
      he: "המרחק גדל פי ארבעה בגלל [[term:kinetic-energy|האנרגיה הקינטית]]: היא גדלה עם ריבוע המהירות, והכוח שמכלה אותה לא משתנה.",
    },
  ],
  sections: [
    {
      title: { en: "Does it depend on speed?", he: "האם הוא תלוי במהירות?" },
      blocks: [
        {
          en: "[[person:charles-augustin-de-coulomb|Coulomb]] put the question to his sledges in 1779 and found that, at the speeds he could reach, it made little difference. The rule carries his name. He also noted exceptions: small surfaces under heavy loads lost friction as they went faster.",
          he: "[[person:charles-augustin-de-coulomb|קולון]] הציג את השאלה למזחלות שלו ב־1779, ומצא שבמהירויות שהצליח להגיע אליהן ההבדל קטן. הכלל נקרא על שמו. הוא גם ציין יוצאים מן הכלל: במשטחים קטנים תחת עומס כבד החיכוך קטן ככל שהם נעו מהר יותר.",
        },
        {
          en: "Railways made the exception important. In 1878 Douglas Galton ran trials with a brake van that George Westinghouse had fitted with recording instruments, and measured cast-iron blocks against steel wheels. Just moving, the coefficient was 0.33. At 30 miles per hour it was 0.16, and at 55 it was 0.11.",
          he: "מסילות הברזל הפכו את היוצא מן הכלל לחשוב. ב־1878 ערך דגלס גלטון ניסויים בקרון בלמים שג׳ורג׳ וסטינגהאוס צייד במכשירי רישום, ומדד סוליות בלם מברזל יצוק על גלגלי פלדה. בתנועה שרק התחילה היה המקדם 0.33. ב־30 מייל לשעה הוא היה 0.16, וב־55 הוא היה 0.11.",
        },
        {
          scene: "BrakeFrictionScene",
          caption: {
            en: "The faster the wheel, the weaker the grip of the brake block. Open circles are the averages of 1878. Of the two trains, one keeps the friction it has at a crawl and the other follows the measurements. From 96 km/h it needs more than twice the distance.",
            he: "ככל שהגלגל מהיר יותר, האחיזה של סוליית הבלם חלשה יותר. העיגולים הריקים הם הממוצעים מ־1878. מבין שתי הרכבות, אחת שומרת על החיכוך שיש לה בזחילה והאחרת הולכת לפי המדידות. ממהירות של ⁦96 km/h⁩ היא צריכה יותר מפי שניים מרחק.",
          },
        },
        {
          en: "A driver felt this as a brake that bites hardest just before the stop. Press hard enough to slow a fast train and the wheels lock when it is slow. Galton's advice was to press hard at first and ease off as the train slows.",
          he: "נהג הקטר הרגיש זאת כבלם שנושך הכי חזק ממש לפני העצירה. אם לוחצים חזק מספיק כדי להאט רכבת מהירה, הגלגלים ננעלים כשהיא כבר איטית. העצה של גלטון הייתה ללחוץ חזק בהתחלה ולהרפות ככל שהרכבת מאטה.",
        },
      ],
    },
    {
      title: { en: "Heat changes the surfaces", he: "החום משנה את המשטחים" },
      blocks: [
        {
          en: "The energy lost to friction appears in a very thin layer. A block of 10 kg sliding at 2 m/s with $\\mu_k = 0.3$ makes 59 W of heat; the brakes of a car of 1,200 kg stopping from 100 km/h must take up 460,000 J. Hot metal softens and hot rubber melts, so the coefficient changes while you slide. Galton saw it too: at a steady speed the friction faded as the blocks went on rubbing.",
          he: "האנרגיה שאובדת בחיכוך מופיעה בשכבה דקה מאוד. גוף של ⁦10 kg⁩ שמחליק ב־⁦2 m/s⁩ עם $\\mu_k = 0.3$ יוצר ⁦59 W⁩ של חום; הבלמים של מכונית של ⁦1,200 kg⁩ שנעצרת ממהירות של ⁦100 km/h⁩ צריכים לספוג ⁦460,000 J⁩. מתכת חמה מתרככת וגומי חם נמס, ולכן המקדם משתנה תוך כדי החלקה. גם גלטון ראה זאת: במהירות קבועה החיכוך נחלש ככל שהסוליות המשיכו להשתפשף.",
        },
        {
          en: "Ice is the extreme case. Steel sliding slowly on ice at −100 °C has a coefficient near 0.5, no better than wood. It falls as the ice warms, to about 0.01 near −7 °C, and rises again close to the melting point, where the ice becomes soft and the steel ploughs into it. The old explanation, that the pressure of a skate melts the ice, does not account for this. In the study of 2018 that measured it, the slipperiness follows the mobility of the water molecules on the surface.",
          he: "קרח הוא המקרה הקיצוני. לפלדה שמחליקה לאט על קרח ב־⁦−100 °C⁩ יש מקדם של כמעט 0.5, לא טוב יותר מעץ. הוא יורד ככל שהקרח מתחמם, עד כ־0.01 בסביבות ⁦−7 °C⁩, ועולה שוב קרוב לנקודת ההיתוך, כשהקרח נעשה רך והפלדה חורשת בו. ההסבר הישן, שהלחץ של המחליק ממיס את הקרח, לא מתאים לזה. במחקר מ־2018 שמדד את הדברים, החלקלקות הולכת לפי הניידות של מולקולות המים על פני השטח.",
        },
      ],
    },
    {
      title: { en: "Stick and slip", he: "נתקע ומחליק" },
      blocks: [
        {
          en: "When $\\mu_k$ is smaller than $\\mu_s$, sliding can be jerky. Pull a block by a soft spring. It sticks until the spring reaches the static limit, breaks loose, shoots forward because kinetic friction is weaker, lets the spring go slack, and sticks again. A squealing door hinge does it, and so do chalk on a blackboard and a bow on a violin string.",
          he: "כש־$\\mu_k$ קטן מ־$\\mu_s$ ההחלקה יכולה להיות קופצנית. משכו גוף בעזרת קפיץ רך. הוא תקוע עד שהקפיץ מגיע לגבול הסטטי, משתחרר, נזרק קדימה כי החיכוך הקינטי חלש יותר, הקפיץ מתרפה, והגוף נתקע שוב. כך חורק ציר של דלת, כך חורק גיר על לוח, וכך קשת מנגנת על מיתר של כינור.",
        },
      ],
    },
    {
      title: { en: "When the simple law is good enough", he: "מתי החוק הפשוט מספיק טוב" },
      blocks: [
        {
          en: "For dry, hard surfaces at everyday speeds $f_k = \\mu_k N$ is right to within some tens of percent, and the tables are no better than that. Do not trust it for lubricated bearings, where the oil film makes friction depend on speed and [[term:viscosity|viscosity]], for rubber, for ice, or for anything that gets hot. The topic page on [[/classical-mechanics/friction-and-drag|friction and drag]] uses it on slopes and floors.",
          he: "במשטחים יבשים וקשים ובמהירויות של יום־יום, $f_k = \\mu_k N$ נכון עד כדי כמה עשרות אחוזים, וגם הטבלאות לא טובות מזה. אל תסמכו עליו במסבים משומנים, שבהם שכבת השמן הופכת את החיכוך לתלוי במהירות וב[[term:viscosity|צמיגות]], בגומי, בקרח, או בכל דבר שמתחמם. דף הנושא על [[/classical-mechanics/friction-and-drag|חיכוך וגרר]] משתמש בו בשיפועים וברצפות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f_k = \\mu_k N",
      text: { en: "Kinetic friction: one value for a given pair of surfaces and a given load.", he: "חיכוך קינטי: ערך אחד לזוג משטחים נתון ולעומס נתון." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "a = -\\mu_k g",
      text: { en: "The deceleration of a body sliding freely on a level floor.", he: "התאוטה של גוף שמחליק חופשי על רצפה אופקית." },
    },
    {
      tex: "d = \\dfrac{v_0^2}{2\\mu_k g}",
      text: { en: "The distance it slides from a starting speed $v_0$.", he: "המרחק שהגוף מחליק ממהירות התחלתית $v_0$." },
    },
    {
      tex: "P = \\mu_k N v",
      text: { en: "The heat made every second at the sliding surface.", he: "החום שנוצר בכל שנייה במשטח ההחלקה." },
    },
    {
      tex: "\\mu_k(V) = \\dfrac{0.326}{1 + 0.03532\\,V}",
      text: { en: "The fit to the brake trials of 1878, with the speed $V$ in miles per hour.", he: "העקומה שהותאמה לניסויי הבלמים של 1878, כשהמהירות $V$ במיילים לשעה." },
    },
  ],
  table: {
    title: { en: "Cast-iron brake blocks on steel wheels", he: "סוליות בלם מברזל יצוק על גלגלי פלדה" },
    intro: {
      en: "Mean coefficients from Galton's trials, at the start of braking. The stopping distance is worked out for constant friction at that value and blocks pressed with half the train's weight, to show what the change means.",
      he: "מקדמים ממוצעים מהניסויים של גלטון, בתחילת הבלימה. מרחק העצירה מחושב לחיכוך קבוע באותו ערך ולסוליות שנלחצות במחצית משקל הרכבת, כדי להראות מה משמעות השינוי.",
    },
    header: [
      { en: "Speed", he: "מהירות" },
      { en: "Kinetic coefficient", he: "מקדם קינטי" },
      { en: "Distance at that friction", he: "המרחק בחיכוך הזה" },
    ],
    rows: [
      [
        { en: "Just moving", he: "תנועה שרק התחילה" },
        "0.33",
        "—",
      ],
      [
        "16 km/h (10 mph)",
        "0.242",
        "8 m",
      ],
      [
        "32 km/h (20 mph)",
        "0.192",
        "42 m",
      ],
      [
        "48 km/h (30 mph)",
        "0.164",
        "112 m",
      ],
      [
        "64 km/h (40 mph)",
        "0.140",
        "233 m",
      ],
      [
        "80 km/h (50 mph)",
        "0.116",
        "439 m",
      ],
    ],
  },
  timeline: [
    {
      year: "1699",
      title: { en: "Friction and load", he: "חיכוך ועומס" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] tells the Paris Academy that friction goes with the load and not with the area.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] מספר לאקדמיה בפריז שהחיכוך תלוי בעומס ולא בשטח.",
      },
    },
    {
      year: "1785",
      title: { en: "At rest and in motion", he: "במנוחה ובתנועה" },
      text: {
        en: "Coulomb's memoir is printed. It gives separate values for starting and for keeping a sledge in motion, and finds the second nearly independent of speed.",
        he: "החיבור של קולון נדפס. הוא נותן ערכים נפרדים להזזת מזחלת ממקומה ולהמשך תנועתה, ומוצא שהשני כמעט לא תלוי במהירות.",
      },
    },
    {
      year: "1878",
      title: { en: "The brake trials", he: "ניסויי הבלמים" },
      text: {
        en: "Galton and Westinghouse measure brake blocks at up to 60 miles per hour and find that friction falls as speed rises.",
        he: "גלטון ווסטינגהאוס מודדים סוליות בלם במהירויות של עד 60 מייל לשעה, ומגלים שהחיכוך יורד כשהמהירות עולה.",
      },
    },
    {
      year: "1939",
      title: { en: "Real contact", he: "המגע האמיתי" },
      text: {
        en: "Philip Bowden and David Tabor measure the tiny area on which sliding metals touch.",
        he: "פיליפ באודן ודייוויד טייבור מודדים את השטח הזעיר שבו נוגעות מתכות שמחליקות זו על זו.",
      },
    },
    {
      year: "2018",
      title: { en: "Steel on ice, from cold to melting", he: "פלדה על קרח, מקור ועד היתוך" },
      text: {
        en: "A team in Amsterdam and Mainz measures friction on ice from −100 °C to the melting point and links it to the motion of molecules at the surface.",
        he: "צוות מאמסטרדם וממיינץ מודד חיכוך על קרח מ־⁦−100 °C⁩ ועד נקודת ההיתוך, וקושר אותו לתנועת המולקולות על פני השטח.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between static and kinetic friction?", he: "מה ההבדל בין חיכוך סטטי לחיכוך קינטי?" },
      answer: {
        en: "Static friction acts while the surfaces are at rest relative to each other and takes any value up to a limit. Kinetic friction acts while they slide and has one value, usually below that limit.",
        he: "חיכוך סטטי פועל כשהמשטחים במנוחה זה ביחס לזה, ומקבל כל ערך עד גבול מסוים. חיכוך קינטי פועל כשהם מחליקים, ויש לו ערך אחד, בדרך כלל מתחת לגבול הזה.",
      },
    },
    {
      question: { en: "Does kinetic friction depend on speed?", he: "האם החיכוך הקינטי תלוי במהירות?" },
      answer: {
        en: "Little, at walking and hand-pushing speeds. Over a wide range it does: the brake blocks of 1878 had a third of their starting friction left at 55 miles per hour.",
        he: "מעט, במהירויות של הליכה ושל דחיפה ביד. בתחום רחב הוא כן תלוי: לסוליות הבלם של 1878 נשאר ב־55 מייל לשעה שליש מהחיכוך שהיה להן בתחילת התנועה.",
      },
    },
    {
      question: { en: "Does a heavier car take longer to stop?", he: "האם מכונית כבדה יותר נעצרת במרחק גדול יותר?" },
      answer: {
        en: "Not if it slides with the same coefficient. Friction grows with the mass, and so does the energy to be used up, so the distance is the same. Real brakes can overheat under a heavy load, and then it is longer.",
        he: "לא, אם היא מחליקה עם אותו מקדם. החיכוך גדל עם המסה, וכך גם האנרגיה שצריך לכלות, ולכן המרחק זהה. בלמים אמיתיים יכולים להתחמם יותר מדי תחת עומס כבד, ואז הוא גדול יותר.",
      },
    },
    {
      question: { en: "Is kinetic friction always less than static friction?", he: "האם החיכוך הקינטי תמיד קטן מהסטטי?" },
      answer: {
        en: "Usually less, sometimes equal. Teflon on steel has 0.04 for both, and Coulomb found no difference for dry iron on iron.",
        he: "בדרך כלל קטן יותר, לפעמים שווה. לטפלון על פלדה יש 0.04 בשני המקרים, וקולון לא מצא הבדל בברזל יבש על ברזל.",
      },
    },
  ],
  related: ["friction", "static-friction", "kinetic-energy", "normal-force", "drag"],
  links: [
    {
      url: "https://archive.org/details/cu31924004136432",
      label: {
        en: "The Effect of Brakes upon Railway Trains, with Galton's papers of 1878 and 1879",
        he: "The Effect of Brakes upon Railway Trains, עם המאמרים של גלטון מ־1878 ומ־1879",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://dbc.wroc.pl//Content/1564/PDF/001333.pdf",
      label: { en: "Coulomb, Théorie des machines simples, 1821 edition, in French", he: "קולון, Théorie des machines simples, מהדורת 1821, בצרפתית" },
      publisher: "Dolnośląska Biblioteka Cyfrowa",
    },
    {
      url: "https://ir.amolf.nl/pub/10003/16396OA.pdf",
      label: { en: "Molecular insight into the slipperiness of ice (2018)", he: "מבט מולקולרי על החלקלקות של הקרח (2018)" },
      publisher: "AMOLF",
    },
    {
      url: "https://phys.org/news/2018-05-slipperiness-ice.html",
      label: { en: "The slipperiness of ice explained", he: "הסבר לחלקלקות של הקרח" },
      publisher: "Phys.org",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      label: { en: "Friction, with a table of typical coefficients", he: "חיכוך, עם טבלה של מקדמים אופייניים" },
      publisher: "OpenStax, University Physics",
    },
  ],
};
