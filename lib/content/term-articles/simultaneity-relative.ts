import type { TermArticle } from "./types";

export const simultaneityRelative: TermArticle = {
  seo: {
    title: { en: "Relativity of Simultaneity: Meaning and Examples", he: "יחסיות הבו־זמניות: משמעות ודוגמאות" },
    description: {
      en: "Events simultaneous for one observer are not so for another who moves. What that means, the formula, how large it is, and why causes keep their order.",
      he: "אירועים בו־זמניים לצופה אחד אינם כאלה לצופה אחר שנע. מה זה אומר, מהי הנוסחה, כמה זה גדול, ולמה הסיבה תמיד קודמת לתוצאה.",
    },
  },
  definition: [
    {
      en: "The relativity of simultaneity means that two events in different places that happen at the same time in one [[term:inertial-frame|inertial frame]] happen at different times in another frame that moves along the line between them. There is no fact of the matter about which frame is right.",
      he: "יחסיות הבו־זמניות פירושה ששני אירועים במקומות שונים שקורים באותו זמן ב[[term:inertial-frame|מערכת ייחוס אינרציאלית]] אחת, קורים בזמנים שונים במערכת אחרת, שנעה לאורך הקו שביניהם. אין שום עובדה שקובעת איזו מערכת צודקת.",
    },
    {
      en: "It is not about when you *see* the events. Light from a distant star takes years to arrive, and everyone allows for that before saying when it was sent. Two observers in relative motion both make this correction, do it properly, and still disagree.",
      he: "העניין הוא לא מתי *רואים* את האירועים. אור מכוכב רחוק מגיע אחרי שנים, וכולם מביאים את זה בחשבון לפני שהם אומרים מתי הוא נשלח. שני צופים שנעים זה ביחס לזה עושים את התיקון הזה, עושים אותו נכון, ועדיין חלוקים.",
    },
    {
      en: "Einstein's own picture is a train. Lightning strikes both ends of it, and the strikes are simultaneous for people on the platform. The passenger in the middle of the train receives the light from the front first. In the passenger's frame both flashes came the same distance, half the train, and both at speed $c$. They took equal times. So, for the passenger, the front was struck first. A train 600 metres long at 0.6 of the speed of light is 480 metres long for the platform, and its passengers find 1.20 microseconds between the strikes.",
      he: "הדוגמה של איינשטיין עצמו היא רכבת. ברקים פוגעים בשני הקצוות שלה, והפגיעות בו־זמניות בשביל האנשים שעל הרציף. הנוסע שבאמצע הרכבת מקבל קודם את האור מהחזית. במערכת של הנוסע שני ההבזקים עברו אותו מרחק, חצי רכבת, ושניהם במהירות $c$. המסעות שלהם נמשכו זמן שווה. לכן, בשביל הנוסע, החזית נפגעה ראשונה. רכבת שאורכה 600 מטר, ב־0.6 ממהירות האור, היא באורך 480 מטר בשביל הרציף, והנוסעים שלה מוצאים 1.20 מיקרו־שניות בין הפגיעות.",
    },
    {
      scene: "TwoFrameLightningScene",
      caption: {
        en: "One pair of strikes, timed on the platform and on the train. In both pictures light moves at c. On the platform the strikes come together and the train moves on. In the train's frame the passenger is at rest midway, and the strike at the front comes first.",
        he: "זוג פגיעות אחד, והזמנים שלו לפי הרציף ולפי הרכבת. בשתי התמונות האור נע במהירות c. לפי הרציף הפגיעות קורות יחד, והרכבת ממשיכה לנוע. במערכת הרכבת הנוסע נח באמצע, והפגיעה בחזית קורית ראשונה.",
      },
    },
    {
      en: "The conclusion holds for clocks as well. If the crew of the train set their clocks together, the platform finds that the clock at the front lags behind the one at the rear. The [[/relativity/relative-simultaneity|topic on simultaneity]] follows the light step by step.",
      he: "המסקנה נכונה גם לשעונים. אם צוות הרכבת מסנכרן את השעונים שלו, הרציף מוצא שהשעון שבחזית מפגר אחרי השעון שמאחור. [[/relativity/relative-simultaneity|הנושא על הבו־זמניות]] עוקב אחרי האור צעד אחר צעד.",
    },
  ],
  sections: [
    {
      title: { en: "How we decide that two far events are simultaneous", he: "איך קובעים ששני אירועים רחוקים הם בו־זמניים" },
      blocks: [
        {
          en: "Two events in one place are easy: one clock is enough. For events far apart you need a clock at each, and the clocks must have been set together. [[person:albert-einstein|Einstein]] gave the rule in 1905. Send light from one clock to the other and back. The far clock is right if its reading at the turn is halfway between the start and the return.",
          he: "שני אירועים במקום אחד הם מקרה קל: מספיק שעון אחד. לאירועים רחוקים זה מזה צריך שעון ליד כל אחד, והשעונים צריכים להיות מסונכרנים. [[person:albert-einstein|איינשטיין]] נתן את הכלל ב־1905. שלחו אור משעון אחד לשני ובחזרה. השעון הרחוק מכוון נכון אם ברגע שהאור הסתובב הוא הראה זמן שבדיוק באמצע בין היציאה לחזרה.",
        },
        {
          en: "The rule treats the way out and the way back alike. Everybody may use it in their own frame, since light moves at $c$ in all of them. But someone who sees the two clocks move finds that the light had further to go one way than the other, and so finds the clocks out of step. The disagreement follows from the [[term:two-postulates|two postulates]], and nobody has made a mistake.",
          he: "הכלל מתייחס להלוך ולחזור באותה צורה. כל אחד רשאי להשתמש בו במערכת שלו, כי האור נע במהירות $c$ בכולן. אבל מי שרואה את שני השעונים נעים מוצא שהדרך של האור הייתה ארוכה יותר לכיוון אחד מאשר לשני, ולכן הוא מוצא שהשעונים לא מסונכרנים. המחלוקת נובעת מ[[term:two-postulates|שתי הנחות היסוד]], ואיש לא טעה.",
        },
      ],
    },
    {
      title: { en: "Can cause and effect change places?", he: "האם סיבה ותוצאה יכולות להתחלף?" },
      blocks: [
        {
          en: "No. How far the order of two events can shift depends on their distance. If they are close in time and far apart in space, so that not even light could get from one to the other, then some frames put one first and others the other. The two are called *spacelike* separated. Neither can have caused the other.",
          he: "לא. עד כמה אירוע אחד יכול לזוז בזמן ביחס לאחר תלוי במרחק שביניהם. אם הם קרובים בזמן ורחוקים במרחב, כך שגם אור לא היה מספיק להגיע מהאחד לאחר, אז יש מערכות שבהן האחד קודם ויש מערכות שבהן האחר קודם. זוג כזה נקרא *דמוי מרחב*. אף אחד מהשניים לא יכול להיות הסיבה של האחר.",
        },
        {
          en: "If a signal at the speed of light or below could connect them, the order is the same in all frames. A letter is always posted before it is delivered. The [[term:light-cone|light cone]] of an event is the border between the two cases.",
          he: "אם אות שנע במהירות האור או לאט ממנה היה יכול לקשר ביניהם, הסדר זהה בכל המערכות. מכתב תמיד נשלח לפני שהוא נמסר. [[term:light-cone|קונוס האור]] של אירוע הוא הגבול בין שני המקרים.",
        },
        {
          scene: "EventOrderScene",
          caption: {
            en: "Two events change their order only if light could not link them. Give the second event a place and a time, and tilt the line of equal time by changing the speed of the moving frame. In the shaded region the order depends on the frame. Outside it, never.",
            he: "שני אירועים מחליפים סדר רק אם אור לא יכול היה לקשר ביניהם. קבעו לאירוע השני מקום וזמן, והטו את קו הזמן השווה בעזרת המהירות של המערכת הנעה. באזור המוצלל הסדר תלוי במערכת. מחוץ לו, אף פעם לא.",
          },
        },
        {
          en: "On such a diagram all events of one moment lie on one line. For the frame of the page the line is level. For a moving frame it is tilted, with the slope $v/c$. Each frame has its own way of cutting [[term:spacetime|spacetime]] into moments.",
          he: "בדיאגרמה כזאת כל האירועים של רגע אחד נמצאים על קו אחד. למערכת של הדף הקו אופקי. למערכת נעה הוא נטוי, עם השיפוע $v/c$. לכל מערכת יש דרך משלה לחתוך את [[term:spacetime|המרחב־זמן]] לרגעים.",
        },
      ],
    },
    {
      title: { en: "How large is it?", he: "כמה זה גדול?" },
      blocks: [
        {
          en: "The difference is $v\\,\\Delta x/c^2$, apart from the factor $\\gamma$, which is close to 1 at ordinary speeds. It grows with the distance as well as with the speed. Along a fast train it is less than a trillionth of a second, and nobody on board will notice. Clocks set one after another by light signals all the way round the turning Earth, along the equator, end up 207 nanoseconds out of step with the first, and satellite navigation has to allow for that. Across the distance to another galaxy, a walk down the street is enough to shift it by days.",
          he: "ההפרש הוא $v\\,\\Delta x/c^2$, פרט לגורם $\\gamma$, שקרוב ל־1 במהירויות רגילות. הוא גדל עם המרחק וגם עם המהירות. לאורך רכבת מהירה הוא קטן מטריליונית השנייה, ואיש מהנוסעים לא יבחין בו. אם מכוונים שעונים זה אחר זה באותות אור, לאורך קו המשווה וסביב כל כדור הארץ המסתובב, השעון האחרון יוצא שונה מהראשון ב־207 ננו־שניות, וניווט לווייני חייב להביא את זה בחשבון. כשמדובר במרחק אל גלקסיה אחרת, מספיק טיול ברחוב כדי להזיז את ההפרש בימים.",
        },
        {
          en: "That last example is sometimes called the Andromeda paradox. Two people who pass each other in the street differ by days about what is happening there “now”. Nothing follows that either could observe. News from there takes 2.5 million years, and both will receive it at the same moment if they stand together.",
          he: "הדוגמה האחרונה נקראת לפעמים פרדוקס אנדרומדה. שני אנשים שחולפים זה על פני זה ברחוב חלוקים בכמה ימים על מה שקורה שם ״עכשיו״. לא נובע מזה שום דבר שמישהו מהם יכול לראות. חדשות משם מגיעות אחרי 2.5 מיליון שנה, ושניהם יקבלו אותן באותו רגע אם יעמדו זה ליד זה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^2}\\right)",
      text: {
        en: "Time between two events in a frame that moves at v along x, from their time and distance in the first frame.",
        he: "הזמן בין שני אירועים במערכת שנעה במהירות v לאורך x, לפי הזמן והמרחק ביניהם במערכת הראשונה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    },
    {
      tex: "\\Delta t' = -\\,\\frac{\\gamma\\,v\\,\\Delta x}{c^2} \\qquad (\\Delta t = 0)",
      text: {
        en: "Two events simultaneous in the first frame. The minus sign says that the one further ahead, in the direction in which the second frame moves, comes first there.",
        he: "שני אירועים בו־זמניים במערכת הראשונה. סימן המינוס אומר שבמערכת השנייה קורה ראשון האירוע שנמצא רחוק יותר קדימה, בכיוון שאליו היא נעה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
    },
    {
      tex: "\\delta t = \\frac{v\\,L_0}{c^2}",
      text: {
        en: "How far the front clock of a train lags behind the rear one, as judged from the platform, when the crew have set both together. L₀ is the length of the train at rest.",
        he: "בכמה מפגר השעון הקדמי של רכבת אחרי האחורי, לפי הרציף, כשהצוות סנכרן את שניהם. L₀ הוא אורך הרכבת במנוחה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
    },
    {
      tex: "|\\Delta x| > c\\,|\\Delta t|",
      text: {
        en: "The condition for the order to depend on the frame. Light could then not get from one event to the other.",
        he: "התנאי לכך שהסדר יהיה תלוי במערכת. במקרה כזה אור לא היה מספיק להגיע מאירוע אחד לאחר.",
      },
    },
  ],
  table: {
    title: { en: "How far two frames disagree about the same moment", he: "עד כמה שתי מערכות חלוקות על אותו רגע" },
    intro: {
      en: "Two events are simultaneous in the first frame and lie at the given distance along the motion. The last column is the time between them in the second frame, worked out from γvΔx/c².",
      he: "שני אירועים הם בו־זמניים במערכת הראשונה, ונמצאים במרחק הנתון זה מזה לאורך התנועה. הטור האחרון הוא הזמן ביניהם במערכת השנייה, מחושב לפי ⁦γvΔx/c²⁩.",
    },
    header: [
      { en: "Case", he: "מקרה" },
      { en: "Speed", he: "מהירות" },
      { en: "Distance", he: "מרחק" },
      { en: "Time between them", he: "הזמן ביניהם" },
    ],
    rows: [
      [
        { en: "Two ends of a TGV train", he: "שני הקצוות של רכבת ⁦TGV⁩" },
        "320 km/h",
        "200 m",
        "0.2 ps",
      ],
      [
        { en: "Two ends of the train in the figure, struck by lightning", he: "שני הקצוות של הרכבת שבאיור, כשברקים פוגעים בהם" },
        "0.6 c",
        "480 m",
        "1.20 µs",
      ],
      [
        { en: "Opposite sides of the Earth, for its motion round the Sun", he: "שני צדדים מנוגדים של כדור הארץ, לפי תנועתו סביב השמש" },
        "29.8 km/s",
        "12,742 km",
        "4.2 µs",
      ],
      [
        { en: "The Earth and the Moon, for the same motion", he: "כדור הארץ והירח, לפי אותה תנועה" },
        "29.8 km/s",
        "384,400 km",
        "0.13 ms",
      ],
      [
        { en: "Two marks one light-second apart, for a fast rocket", he: "שני סימנים במרחק שניית אור זה מזה, לרקטה מהירה" },
        "0.6 c",
        "299,792 km",
        "0.75 s",
      ],
      [
        { en: "A street and the Andromeda galaxy, for a person walking towards it", he: "רחוב וגלקסיית אנדרומדה, לאדם שהולך לעברה" },
        "1.4 m/s",
        { en: "2.5 million light-years", he: "2.5 מיליון שנות אור" },
        { en: "4.3 days", he: "4.3 ימים" },
      ],
    ],
  },
  timeline: [
    {
      year: "1895",
      title: { en: "A time for calculation", he: "זמן לצורכי חישוב" },
      text: {
        en: "[[person:hendrik-antoon-lorentz|Hendrik Antoon Lorentz]] uses a “local time” that depends on place, $t - vx/c^2$, to work out the optics of moving bodies. For him it is a tool and not the time of real clocks.",
        he: "[[person:hendrik-antoon-lorentz|הנדריק אנטון לורנץ]] משתמש ב״זמן מקומי״ שתלוי במקום, $t - vx/c^2$, כדי לחשב את האופטיקה של גופים נעים. בשבילו זה כלי, ולא הזמן של שעונים אמיתיים.",
      },
    },
    {
      year: "1898",
      title: { en: "Simultaneity needs a rule", he: "בו־זמניות זקוקה לכלל" },
      text: {
        en: "In *The Measure of Time* [[person:henri-poincare|Henri Poincaré]] writes that we have no direct intuition of the simultaneity of two far events, and that we use rules chosen for convenience. One of them is that light has a constant speed.",
        he: "ב*מדידת הזמן* כותב [[person:henri-poincare|אנרי פואנקרה]] שאין לנו אינטואיציה ישירה של בו־זמניות בין שני אירועים רחוקים, ושאנחנו משתמשים בכללים שנבחרו מטעמי נוחות. אחד מהם הוא שמהירות האור קבועה.",
      },
    },
    {
      year: "1900",
      title: { en: "Clocks set by light", he: "שעונים שמכוונים באור" },
      text: {
        en: "Poincaré shows that observers who move through the aether and set their clocks by light signals would arrive at Lorentz's local time.",
        he: "פואנקרה מראה שצופים שנעים דרך האתר ומכוונים את שעוניהם באותות אור היו מגיעים לזמן המקומי של לורנץ.",
      },
    },
    {
      year: "1905",
      title: { en: "No true time behind it", he: "אין מאחוריו זמן אמיתי" },
      text: {
        en: "[[person:albert-einstein|Einstein]] opens his paper with the setting of clocks and concludes that “we cannot attach any absolute signification to the concept of simultaneity”.",
        he: "[[person:albert-einstein|איינשטיין]] פותח את המאמר שלו בכיוון של שעונים, ומסיק ש״איננו יכולים לייחס משמעות מוחלטת כלשהי למושג הבו־זמניות״.",
      },
    },
    {
      year: "1908",
      title: { en: "Spacetime", he: "מרחב־זמן" },
      text: {
        en: "In Cologne [[person:hermann-minkowski|Hermann Minkowski]] presents the picture in which each frame has its own direction of time and its own space of simultaneous events.",
        he: "בקלן מציג [[person:hermann-minkowski|הרמן מינקובסקי]] את התמונה שבה לכל מערכת יש כיוון זמן משלה ומרחב משלה של אירועים בו־זמניים.",
      },
    },
    {
      year: "1910",
      title: { en: "Two platforms", he: "שני רציפים" },
      text: {
        en: "Daniel Comstock explains the effect with clocks on a moving platform, set by a flash from the middle.",
        he: "דניאל קומסטוק מסביר את האפקט בעזרת שעונים על רציף נע, שמכוונים בהבזק מהאמצע.",
      },
    },
    {
      year: "1917",
      title: { en: "The train and the lightning", he: "הרכבת והברק" },
      text: {
        en: "Einstein's popular book gives the example that is still used: two strokes of lightning, a railway embankment and a very long train.",
        he: "הספר הפופולרי של איינשטיין נותן את הדוגמה שמשתמשים בה עד היום: שתי פגיעות ברק, סוללת מסילה ורכבת ארוכה מאוד.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an example of the relativity of simultaneity?", he: "מהי דוגמה ליחסיות הבו־זמניות?" },
      answer: {
        en: "Lightning strikes both ends of a train at the same moment, as judged from the platform. For a passenger the front was struck first. For a TGV of 200 metres at 320 km/h the difference is 0.2 trillionths of a second.",
        he: "ברקים פוגעים בשני קצות רכבת באותו רגע, לפי הרציף. בשביל נוסע, החזית נפגעה ראשונה. ברכבת ⁦TGV⁩ באורך 200 מטר, במהירות ⁦320 km/h⁩, ההפרש הוא 0.2 טריליוניות השנייה.",
      },
    },
    {
      question: { en: "Is it caused by the time light takes to reach the eye?", he: "האם הסיבה היא הזמן שלוקח לאור להגיע לעין?" },
      answer: {
        en: "No. Every observer subtracts that time first. The disagreement is what is left afterwards.",
        he: "לא. כל צופה מחסר קודם את הזמן הזה. המחלוקת היא מה שנשאר אחר כך.",
      },
    },
    {
      question: { en: "Who is right, the platform or the train?", he: "מי צודק, הרציף או הרכבת?" },
      answer: {
        en: "Both. Each statement is correct in its own frame, and no experiment prefers one of them. They agree on everything that happens in one place, such as what a clock reads when lightning strikes beside it.",
        he: "שניהם. כל קביעה נכונה במערכת שלה, ושום ניסוי לא מעדיף אחת מהן. הם מסכימים על כל מה שקורה במקום אחד, למשל מה מראה שעון כשברק פוגע לידו.",
      },
    },
    {
      question: { en: "Does it mean that the future already exists?", he: "האם זה אומר שהעתיד כבר קיים?" },
      answer: {
        en: "Physics does not say. Philosophers have drawn this conclusion from the example of the Andromeda galaxy, and others reject it. What is certain is that events which are “now” for you out there can neither affect you now nor be affected by you.",
        he: "הפיזיקה לא אומרת. יש פילוסופים שהסיקו את זה מהדוגמה של גלקסיית אנדרומדה, ואחרים דוחים את המסקנה. מה שבטוח הוא שאירועים שהם ״עכשיו״ בשבילכם שם רחוק לא יכולים להשפיע עליכם עכשיו, וגם אתם לא יכולים להשפיע עליהם.",
      },
    },
  ],
  related: [
    "two-postulates",
    "lorentz-transformation",
    "light-cone",
    "spacetime",
    "time-dilation",
    "length-contraction",
    "inertial-frame",
    "invariant-interval",
  ],
  links: [
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905 in English, sections 1 and 2", he: "המאמר של איינשטיין מ־1905 באנגלית, סעיפים 1 ו־2" },
      publisher: "Fourmilab",
    },
    {
      url: "https://www.marxists.org/reference/archive/einstein/works/1910s/relative/ch09.htm",
      label: { en: "Einstein's train and lightning, from his popular book", he: "הרכבת והברק של איינשטיין, מהספר הפופולרי שלו" },
      publisher: "Marxists Internet Archive",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Measure_of_Time",
      label: { en: "Poincaré, The Measure of Time", he: "פואנקרה, מדידת הזמן" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Principle_of_Relativity_(Comstock)",
      label: { en: "Comstock, 1910: clocks on a moving platform", he: "קומסטוק, 1910: שעונים על רציף נע" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/Translation:Space_and_Time",
      label: { en: "Minkowski's lecture Space and Time", he: "ההרצאה של מינקובסקי ״מרחב וזמן״" },
      publisher: "Wikisource",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/Special_relativity_rel_sim/index.html",
      label: { en: "The relativity of simultaneity, and what it is not (John Norton)", he: "יחסיות הבו־זמניות, ומה היא לא (ג׳ון נורטון)" },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/",
      label: {
        en: "Relativity in the Global Positioning System (Neil Ashby), with clocks set round the Earth",
        he: "תורת היחסות במערכת ⁦GPS⁩ (ניל אשבי), עם שעונים שמכוונים סביב כדור הארץ",
      },
      publisher: "Living Reviews in Relativity",
    },
    {
      url: "https://en.wikipedia.org/wiki/Relativity_of_simultaneity",
      label: { en: "Relativity of simultaneity, with its history", he: "יחסיות הבו־זמניות, עם ההיסטוריה שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rietdijk%E2%80%93Putnam_argument",
      label: { en: "The Andromeda paradox and the argument about the future", he: "פרדוקס אנדרומדה והטיעון על העתיד" },
      publisher: "Wikipedia",
    },
  ],
};
