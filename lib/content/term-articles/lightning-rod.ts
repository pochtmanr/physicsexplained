import type { TermArticle } from "./types";

export const lightningRod: TermArticle = {
  seo: {
    title: { en: "What Is a Lightning Rod? How It Works and Who Invented It", he: "מהו כליא ברק? איך הוא עובד ומי המציא אותו" },
    description: {
      en: "A lightning rod takes a strike and leads the current safely into the ground. What it protects, why it does not stop lightning, and Franklin's experiments.",
      he: "כליא ברק סופג את הפגיעה ומוביל את הזרם בבטחה לאדמה. על מה הוא מגן, למה הוא לא מונע ברקים, ומה היו הניסויים של פרנקלין.",
    },
  },
  definition: [
    {
      en: "A lightning rod is a metal rod or terminal on the highest part of a building, joined by a thick wire to metal buried in the ground. When lightning is about to strike the building, it meets the rod first, and the current runs through the wire into the earth and not through the walls.",
      he: "כליא ברק הוא מוט או קצה מתכת בחלק הגבוה ביותר של בניין, שתיל עבה מחבר אותו למתכת קבורה באדמה. כשברק עומד לפגוע בבניין, הוא פוגש קודם את המוט, והזרם עובר בתיל אל האדמה ולא דרך הקירות.",
    },
    {
      en: "It does *not* keep lightning away, and it does not empty the cloud. It gives the flash a good path to take. Without one, the current looks for its own way through brick, wood and wiring. Water in the walls boils in an instant and can blow them apart, and dry wood catches fire.",
      he: "הוא *לא* מרחיק ברקים, והוא לא מרוקן את הענן. הוא נותן לברק דרך טובה לעבור בה. בלעדיו הזרם מחפש לעצמו דרך בלבנים, בעץ ובחוטי החשמל. מים שבתוך הקירות רותחים בן רגע ועלולים לפוצץ אותם, ועץ יבש נדלק.",
    },
    {
      en: "A rod protects only the space close to it. Engineers find that space with an imaginary ball that is rolled over the ground and the building. Whatever the ball can touch, a flash can strike.",
      he: "כליא ברק מגן רק על המרחב הקרוב אליו. מהנדסים מוצאים את המרחב הזה בעזרת כדור דמיוני שמגלגלים על הקרקע ועל הבניין. בכל מה שהכדור יכול לגעת בו, ברק יכול לפגוע.",
    },
    {
      scene: "RollingSphereScene",
      caption: {
        en: "A rod protects what a large rolling ball cannot touch. Change the height of the tip and the radius of the ball. The shaded space shows what is protected, and the graph shows how slowly it grows as the rod gets taller.",
        he: "כליא ברק מגן על מה שכדור מתגלגל גדול לא יכול לגעת בו. שנו את גובה הקצה ואת רדיוס הכדור. המרחב המוצלל מראה מה מוגן, והגרף מראה כמה לאט הוא גדל כשהמוט נעשה גבוה יותר.",
      },
    },
    {
      en: "The whole system has three parts, all of them needed: the rods, the wires that lead down, and the buried metal that spreads the current in the ground. A rod with a broken wire is worse than none.",
      he: "במערכת השלמה יש שלושה חלקים, וכולם נחוצים: המוטות, התילים שיורדים מהם, והמתכת הקבורה שמפזרת את הזרם באדמה. עדיף בניין בלי כליא ברק בכלל מבניין עם כליא ברק שהתיל שלו קטוע.",
    },
  ],
  sections: [
    {
      title: { en: "How does it catch the flash?", he: "איך הוא תופס את הברק?" },
      blocks: [
        {
          en: "A flash to the ground begins with a thin, branching channel of conducting air that grows down from the cloud. As it comes near, the [[term:electric-field|field]] at the ground rises, most of all at tall and exposed things. From several of them channels start to grow upwards. The one that meets the downward channel first decides where the lightning strikes.",
          he: "ברק שיורד לקרקע מתחיל בערוץ דק ומסתעף של אוויר מוליך, שמתארך מהענן כלפי מטה. כשהוא מתקרב, [[term:electric-field|השדה]] ליד הקרקע גדל, ובעיקר על דברים גבוהים וחשופים. מכמה מהם מתחילים לצמוח ערוצים כלפי מעלה. הראשון שפוגש את הערוץ היורד קובע איפה הברק יפגע.",
        },
        {
          en: "A rod is there to win that race. It is a [[term:electrical-conductor|conductor]] joined to the ground, so opposite charge can run up into it, and it stands higher than its surroundings. Then a current of typically 30,000 amperes flows through the channel and the wire.",
          he: "כליא הברק נועד לנצח במרוץ הזה. הוא [[term:electrical-conductor|מוליך]] שמחובר לאדמה, ולכן מטען הפוך יכול לעלות אליו, והוא גבוה מסביבתו. אז זורם בערוץ ובתיל זרם של 30,000 אמפר בדרך כלל.",
        },
        {
          en: "The last jump is some tens of metres long. This distance is the radius of the rolling ball. A strong flash jumps from further away than a weak one, so the strictest rules use the smallest ball.",
          he: "הקפיצה האחרונה היא באורך של כמה עשרות מטרים. המרחק הזה הוא הרדיוס של הכדור המתגלגל. ברק חזק קופץ ממרחק גדול יותר מברק חלש, ולכן בכללים המחמירים ביותר משתמשים בכדור הקטן ביותר.",
        },
      ],
    },
    {
      title: { en: "Does a lightning rod discharge the cloud?", he: "האם כליא ברק פורק את הענן?" },
      blocks: [
        {
          en: "No. [[person:benjamin-franklin|Franklin]] first hoped so. He had seen that a grounded needle quietly takes the charge off a charged object on a table, and he thought that a row of sharp rods might draw “the electrical fire” out of a cloud before it could strike.",
          he: "לא. [[person:benjamin-franklin|פרנקלין]] קיווה בהתחלה שכן. הוא ראה שמחט מוארקת מסירה בשקט את המטען מגוף טעון על שולחן, וחשב ששורה של מוטות חדים תוכל לשאוב את ״האש החשמלית״ מתוך ענן לפני שהוא מכה.",
        },
        {
          en: "A sharp point does leak charge into the air in a storm. But the current is usually less than a few hundred microamperes, far too little to matter to a thundercloud. Rods are struck, and this is what they are built for. Franklin himself saw early on that a rod would work in this second way even if the first one failed.",
          he: "חוד אכן מדליף מטען לאוויר בזמן סערה. אבל הזרם הוא בדרך כלל פחות מכמה מאות מיקרואמפרים, מעט מכדי להשפיע על ענן סערה. כליאי ברק נפגעים, ולשם כך בונים אותם. פרנקלין עצמו הבין כבר בהתחלה שהמוט יועיל בדרך השנייה הזאת גם אם הראשונה תיכשל.",
        },
        {
          en: "Some firms sell rods that are said to reach further than ordinary ones by sending out a spark early. A survey by the US National Institute of Standards and Technology in 1995 found no sound evidence that they do.",
          he: "יש חברות שמוכרות מוטות שלטענתן מגיעים רחוק יותר ממוטות רגילים, כי הם שולחים ניצוץ מוקדם. סקירה של המכון הלאומי לתקנים ולטכנולוגיה של ארצות הברית מ־1995 לא מצאה לכך שום ראיה מבוססת.",
        },
      ],
    },
    {
      title: { en: "Should the tip be sharp or blunt?", he: "קצה חד או קהה?" },
      blocks: [
        {
          en: "At the tip itself the field of a sharp rod is far stronger. A few centimetres away it is the other way round, because the field of a sharp point falls off faster. What counts for catching a flash is the field further out.",
          he: "בקצה עצמו השדה של מוט חד חזק בהרבה. במרחק של כמה סנטימטרים המצב הפוך, כי השדה של חוד דועך מהר יותר. כדי לתפוס ברק חשוב השדה הרחוק יותר.",
        },
        {
          scene: "RodTipFieldScene",
          caption: {
            en: "The sharp rod wins at the tip, the blunt one further out. Both are 10 metres high and joined to the ground. Follow the two curves to the point where they cross, then change the radius of the blunt tip.",
            he: "המוט החד מנצח בקצה, והקהה מנצח רחוק יותר. גובה שניהם 10 מטרים, ושניהם מחוברים לאדמה. עקבו אחרי שתי העקומות עד לנקודה שבה הן נחתכות, ואז שנו את רדיוס הקצה הקהה.",
          },
        },
        {
          en: "There is a second reason. The strong field at a sharp tip makes the air glow and fills it with charge, and this charge weakens the field above the rod. Charles Moore and his colleagues in New Mexico set sharp and blunt rods up near each other in the open. In eight years 12 blunt rods were struck, and none of the sharp ones near them.",
          he: "יש גם סיבה שנייה. השדה החזק בקצה חד גורם לאוויר לזהור וממלא אותו במטען, והמטען הזה מחליש את השדה שמעל המוט. צ׳ארלס מור ועמיתיו בניו מקסיקו הציבו מוטות חדים וקהים זה ליד זה בשטח פתוח. בתוך שמונה שנים נפגעו 12 מוטות קהים, ואף לא אחד מהחדים שלידם.",
        },
        {
          en: "They found that a tip radius of about 1/680 of the height works best, some 15 mm for a rod 10 m high. Many new installations in the United States now have rounded tips. Sharp rods still protect a building, since their height and their good path to the ground matter more than the shape of the tip.",
          he: "הם מצאו שהקצה הטוב ביותר הוא בעל רדיוס של 1/680 מהגובה בערך, כ־⁦15 mm⁩ למוט בגובה ⁦10 m⁩. בהרבה התקנות חדשות בארצות הברית הקצוות כבר מעוגלים. גם מוטות חדים מגינים על בניין, כי הגובה שלהם והדרך הטובה לאדמה חשובים יותר מצורת הקצה.",
        },
      ],
    },
    {
      title: { en: "Who proved that lightning is electric?", he: "מי הוכיח שברק הוא חשמל?" },
      blocks: [
        {
          en: "In 1750 Franklin proposed an experiment. A man should stand in a sentry box on a high tower, with a long, pointed iron rod rising from an insulated stand. If storm clouds carry electricity, he should be able to draw sparks from the rod.",
          he: "ב־1750 הציע פרנקלין ניסוי. אדם יעמוד בביתן שמירה על מגדל גבוה, וממעמד מבודד יזדקר מוט ברזל ארוך ומחודד. אם ענני סערה נושאים חשמל, הוא יוכל להפיק ניצוצות מהמוט.",
        },
        {
          en: "Thomas-François Dalibard, who had translated Franklin's letters into French, set it up in a garden at Marly-la-Ville, north of Paris. The iron rod was 40 French feet high, about 13 metres. It was held by silk cords and stood on a stool with three wine bottles for legs, so that it was cut off from the ground.",
          he: "תומא־פרנסואה דליבאר, שתרגם את המכתבים של פרנקלין לצרפתית, הקים את הניסוי בגן במארלי־לה־ויל, מצפון לפריז. גובה מוט הברזל היה 40 רגל צרפתית, 13 מטרים בערך. חבלי משי החזיקו אותו, והוא עמד על שרפרף ששלושה בקבוקי יין שימשו לו רגליים, כך שהיה מנותק מהאדמה.",
        },
        {
          en: "On 10 May 1752, at about twenty past two in the afternoon, a thunderstorm came. Dalibard was away. An old soldier named Coiffier, whom he had put in charge, held out a brass wire with a glass handle and drew sparks from the rod. He sent for the village priest, who came running through the hail and drew more.",
          he: "ב־10 במאי 1752, בערך בשתיים ועשרים אחר הצהריים, הגיעה סופת רעמים. דליבאר לא היה שם. חייל ותיק בשם קואפייה, שדליבאר הפקיד על הניסוי, קירב למוט תיל פליז עם ידית זכוכית והפיק ממנו ניצוצות. הוא שלח לקרוא לכומר הכפר, שבא בריצה בתוך הברד והפיק עוד.",
        },
        {
          en: "This rod was a test, not a protection. A lightning rod must be joined to the ground. An insulated one is deadly, as Georg Richmann found in St Petersburg in August 1753, when lightning killed him beside his apparatus. Never repeat these experiments.",
          he: "המוט הזה נועד לבדיקה, לא להגנה. כליא ברק חייב להיות מחובר לאדמה. מוט מבודד הוא קטלני. גאורג ריכמן גילה זאת בסנקט פטרבורג באוגוסט 1753, כשברק הרג אותו ליד המכשיר שלו. לעולם אל תחזרו על הניסויים האלה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "x = \\sqrt{2Rh - h^2}",
      text: {
        en: "Protected distance on level ground around a rod with its tip at height h, for a ball of radius R. It holds for h up to R. A taller rod protects no more, and can be struck on its side.",
        he: "המרחק המוגן על קרקע ישרה סביב מוט שהקצה שלו בגובה h, לכדור ברדיוס R. הנוסחה נכונה עד h שווה ל־R. מוט גבוה יותר לא מגן על יותר, וברק יכול לפגוע בצד שלו.",
      },
    },
    {
      tex: "x(y) = \\sqrt{2Rh - h^2} - \\sqrt{2Ry - y^2}",
      text: {
        en: "Protected distance at height y, for example at the height of a roof.",
        he: "המרחק המוגן בגובה y, למשל בגובה של גג.",
      },
    },
    {
      tex: "\\frac{E_{\\text{tip}}}{E_0} \\approx \\frac{H/\\rho}{\\ln\\!\\left(2\\sqrt{H/\\rho}\\right) - 1}",
      text: {
        en: "How much stronger the field is at the tip of a slender grounded needle of height H and tip radius ρ than over open ground. It leaves out the charge that the tip sends into the air.",
        he: "פי כמה השדה בקצה של מחט דקה ומוארקת, בגובה H וברדיוס קצה ρ, חזק מהשדה מעל קרקע פתוחה. הנוסחה לא כוללת את המטען שהקצה שולח לאוויר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "V = I\\,R_{\\text{ground}}",
      text: {
        en: "Voltage between the rod and distant ground while the current flows, if only the resistance of the ground connection counts. A current of 30,000 A through 10 Ω gives 300,000 V. This is why the ground connection must be good and metal parts of the house are joined to the system.",
        he: "המתח בין המוט לאדמה רחוקה בזמן שהזרם זורם, אם מתחשבים רק בהתנגדות של החיבור לאדמה. זרם של ⁦30,000 A⁩ דרך ⁦10 Ω⁩ נותן ⁦300,000 V⁩. לכן החיבור לאדמה חייב להיות טוב, ולכן מחברים למערכת את חלקי המתכת של הבית.",
      },
    },
  ],
  table: {
    title: { en: "How large a ball do engineers use?", he: "באיזה כדור משתמשים מהנדסים?" },
    intro: {
      en: "Four levels of protection in the European standard. Weaker flashes than the current shown may get past the rods. The last column is for a tip 10 m above level ground.",
      he: "ארבע רמות הגנה בתקן האירופי. ברקים חלשים מהזרם שבטבלה עלולים לחמוק מהמוטות. העמודה האחרונה היא לקצה בגובה ⁦10 m⁩ מעל קרקע ישרה.",
    },
    header: [
      { en: "Level", he: "רמה" },
      { en: "Radius of the ball", he: "רדיוס הכדור" },
      { en: "Smallest current caught", he: "הזרם הקטן ביותר שנתפס" },
      { en: "Protected distance, tip at 10 m", he: "המרחק המוגן, לקצה בגובה ⁦10 m⁩" },
    ],
    rows: [
      [{ en: "I (strictest)", he: "⁦I⁩ (המחמירה ביותר)" }, "20 m", "3 kA", "17 m"],
      ["II", "30 m", "5 kA", "22 m"],
      ["III", "45 m", "10 kA", "28 m"],
      ["IV", "60 m", "16 kA", "33 m"],
    ],
  },
  timeline: [
    {
      year: "1750",
      title: { en: "Franklin's proposal", he: "ההצעה של פרנקלין" },
      text: {
        en: "Benjamin Franklin in Philadelphia writes of protecting houses, churches and ships with pointed iron rods, and proposes the sentry-box experiment to test whether clouds are electrified.",
        he: "בנג׳מין פרנקלין בפילדלפיה כותב על הגנה על בתים, כנסיות ואוניות בעזרת מוטות ברזל מחודדים, ומציע את ניסוי ביתן השמירה כדי לבדוק אם העננים טעונים.",
      },
    },
    {
      year: { en: "10 May 1752", he: "10 במאי 1752" },
      title: { en: "Sparks at Marly", he: "ניצוצות במארלי" },
      text: {
        en: "Dalibard's rod gives sparks under a thundercloud. Eight days later Delor repeats the experiment in Paris with a taller one.",
        he: "המוט של דליבאר נותן ניצוצות מתחת לענן סערה. כעבור שמונה ימים דלור חוזר על הניסוי בפריז עם מוט גבוה יותר.",
      },
    },
    {
      year: "1752",
      title: { en: "The kite", he: "העפיפון" },
      text: {
        en: "On 19 October the *Pennsylvania Gazette* prints Franklin's account of drawing electricity from a cloud with a kite. The date usually given, June, comes from [[person:joseph-priestley|Joseph Priestley]]'s history of 1767.",
        he: "ב־19 באוקטובר ה־*Pennsylvania Gazette* מדפיס את הדיווח של פרנקלין על הפקת חשמל מענן בעזרת עפיפון. התאריך המקובל, יוני, בא מספר ההיסטוריה של [[person:joseph-priestley|ג׳וזף פריסטלי]] מ־1767.",
      },
    },
    {
      year: "1762",
      title: { en: "A design that lasts", he: "תכנון שנשאר" },
      text: {
        en: "After examining real strikes Franklin asks for thick, continuous iron conductors and a bar deep in the ground. His plan is still the basis of modern systems.",
        he: "אחרי שבדק פגיעות ברק אמיתיות, פרנקלין דורש מוליכי ברזל עבים ורצופים ומוט עמוק באדמה. התוכנית שלו היא עדיין הבסיס למערכות של היום.",
      },
    },
    {
      year: "1777",
      title: { en: "Purfleet is struck", he: "ברק פוגע בפרפליט" },
      text: {
        en: "On 15 May lightning hits a corner of the Board House at the British powder store at Purfleet, 46 feet from its pointed rod, and does slight damage. A committee with Franklin and [[person:henry-cavendish|Henry Cavendish]] had advised points, against Benjamin Wilson, who wanted blunt ends. The quarrel flares up again.",
        he: "ב־15 במאי ברק פוגע בפינה של בניין ההנהלה במחסן אבק השרפה הבריטי בפרפליט, 46 רגל מהמוט המחודד שלו, וגורם נזק קל. ועדה עם פרנקלין ו[[person:henry-cavendish|הנרי קוונדיש]] המליצה על חודים, בניגוד לדעתו של בנג׳מין וילסון, שרצה קצוות קהים. הוויכוח מתלקח מחדש.",
      },
    },
    {
      year: "1842",
      title: { en: "Ships of the Royal Navy", he: "האוניות של הצי המלכותי" },
      text: {
        en: "The British navy adopts William Snow Harris's conductors, built into the masts and joined to the sea through the hull.",
        he: "הצי הבריטי מאמץ את המוליכים של ויליאם סנואו האריס, שמובנים בתוך התרנים ומחוברים לים דרך גוף האונייה.",
      },
    },
    {
      year: "2000",
      title: { en: "Blunt against sharp, tested", he: "קהה מול חד, במבחן" },
      text: {
        en: "Charles Moore and his colleagues publish calculations and a comparison in real storms. Moderately blunt rods are struck in preference to sharp ones.",
        he: "צ׳ארלס מור ועמיתיו מפרסמים חישובים והשוואה בסופות אמיתיות. ברקים מעדיפים לפגוע במוטות קהים במידה, ולא בחדים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does a lightning rod attract lightning?", he: "האם כליא ברק מושך ברקים?" },
      answer: {
        en: "Only from its near surroundings, over some tens of metres. It decides where a flash that comes down there will end. It does not draw storms or flashes from far away.",
        he: "רק מהסביבה הקרובה, במרחק של כמה עשרות מטרים. הוא קובע איפה ייגמר ברק שבכל מקרה יורד שם. הוא לא מושך סופות או ברקים מרחוק.",
      },
    },
    {
      question: { en: "Does every house need one?", he: "האם כל בית צריך כליא ברק?" },
      answer: {
        en: "It depends on the height and position of the house, on how often there are storms and on local rules. The system should be planned and installed by a specialist. A rod with a poor connection to the ground is dangerous.",
        he: "זה תלוי בגובה הבית ובמיקום שלו, בתדירות הסופות ובתקנות המקומיות. איש מקצוע צריך לתכנן ולהתקין את המערכת. כליא ברק עם חיבור גרוע לאדמה הוא מסוכן.",
      },
    },
    {
      question: { en: "Does a rod protect the electronics in the house?", he: "האם כליא ברק מגן על מכשירי החשמל בבית?" },
      answer: {
        en: "Not by itself. A strike nearby sends surges through power and data lines. Surge protectors are a separate part of the system.",
        he: "לא לבדו. פגיעה קרובה שולחת נחשולי מתח בקווי החשמל והתקשורת. מגיני נחשולי מתח הם חלק נפרד של המערכת.",
      },
    },
    {
      question: { en: "Am I safe standing next to a lightning rod?", he: "האם בטוח לעמוד ליד כליא ברק?" },
      answer: {
        en: "No. The current spreads through the ground at its foot, and a spark can jump sideways from the wire. During a thunderstorm go into a solid building, not a shed or a tent, or into a closed car with a hard metal roof. See the [[term:faraday-cage|Faraday cage]].",
        he: "לא. הזרם מתפזר באדמה למרגלותיו, וניצוץ יכול לקפוץ הצידה מהתיל. בסופת רעמים היכנסו לבניין יציב או למכונית סגורה עם גג מתכת קשיח. סככה או אוהל אינם מחסה. ראו [[term:faraday-cage|כלוב פאראדיי]].",
      },
    },
  ],
  related: ["dielectric-breakdown", "electrical-conductor", "induced-charge", "faraday-cage", "electric-field", "leyden-jar", "electric-potential-term"],
  links: [
    {
      url: "https://www.weather.gov/safety/lightning-rods",
      label: { en: "Lightning rods: what they do and do not do", he: "כליאי ברק: מה הם עושים ומה לא" },
      publisher: "US National Weather Service",
    },
    {
      url: "https://physicstoday.aip.org/features/benjamin-franklin-and-lightning-rods",
      label: { en: "E. P. Krider, Benjamin Franklin and lightning rods, 2006", he: "א׳ פ׳ קרידר, בנג׳מין פרנקלין וכליאי הברק, 2006" },
      publisher: "Physics Today",
    },
    {
      url: "https://www.gutenberg.org/ebooks/48136",
      label: { en: "Franklin's letters on electricity", he: "המכתבים של פרנקלין על חשמל" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://gutenberg.org/files/68994/old/68994-h/68994-h.htm",
      label: { en: "Gerald Molloy, Lightning, Thunder and Lightning Conductors, with the experiment at Marly", he: "ג׳רלד מולוי, ברקים, רעמים ומוליכי ברק, עם הניסוי במארלי" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5621.pdf",
      label: { en: "Early streamer emission systems: survey and evaluation, with a list of studies", he: "מוטות ששולחים ניצוץ מוקדם: סקירה והערכה, עם רשימת מחקרים" },
      publisher: "NIST, 1995",
    },
    {
      url: "https://saemobilus.sae.org/papers/responses-lightning-rods-nearby-lightning-2001-01-2907",
      label: { en: "Moore, Aulich and Rison, sharp and blunt rods in real storms", he: "מור, אאוליך וריסון, מוטות חדים וקהים בסופות אמיתיות" },
      publisher: "SAE International",
    },
    {
      url: "https://library.e.abb.com/public/ee4d371685e544e09e8d9712fbd716c9/IEC%20BS%20EN%2062305%201%20-%204.pdf",
      label: { en: "Guide to the European standard on lightning protection, with the rolling sphere", he: "מדריך לתקן האירופי להגנה מברקים, עם הכדור המתגלגל" },
      publisher: "ABB",
    },
    {
      url: "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-106325/",
      label: { en: "The strike at Purfleet, Philosophical Transactions, 1778", he: "הפגיעה בפרפליט, Philosophical Transactions, 1778" },
      publisher: "Transcription by Jim Clifford",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lightning_rod",
      label: { en: "Lightning rods, their history and the rolling sphere", he: "כליאי ברק, ההיסטוריה שלהם והכדור המתגלגל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lightning",
      label: { en: "Lightning: how a flash to the ground develops", he: "ברק: איך מתפתח ברק שיורד לקרקע" },
      publisher: "Wikipedia",
    },
  ],
};
