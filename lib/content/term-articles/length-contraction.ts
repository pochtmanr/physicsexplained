import type { TermArticle } from "./types";

export const lengthContraction: TermArticle = {
  seo: {
    title: { en: "What Is Length Contraction? Meaning, Formula, Examples", he: "מהי התכווצות האורך? משמעות, נוסחה ודוגמאות" },
    description: {
      en: "A moving body is shorter along its motion than the same body at rest. See by how much, why it works both ways, and what a photograph would really show.",
      he: "גוף נע קצר יותר לאורך תנועתו מאותו גוף במנוחה. ראו בכמה, למה זה נכון לשני הצדדים, ומה תצלום היה מראה באמת.",
    },
  },
  definition: [
    {
      en: "Length contraction means that a body in motion is shorter, along the direction of its motion, than the same body at rest. A train of 100 m that passes a platform at 60 % of the speed of light measures 80 m in the frame of the platform. Its height and width do not change.",
      he: "התכווצות האורך פירושה שגוף בתנועה קצר יותר, לאורך כיוון תנועתו, מאותו גוף במנוחה. רכבת של ⁦100 m⁩ שחולפת על פני רציף ב־60% ממהירות האור היא באורך ⁦80 m⁩ במערכת הרציף. הגובה והרוחב שלה לא משתנים.",
    },
    {
      en: "The length of a body measured where it stands still is its *proper length*, $L_0$, and it is the greatest length anyone will find. Everybody else divides it by the Lorentz factor $\\gamma$, which is 1 at rest and grows without limit towards the [[term:speed-of-light|speed of light]].",
      he: "האורך של גוף, כשמודדים אותו במקום שבו הוא נח, הוא *האורך העצמי* שלו, $L_0$, והוא האורך הגדול ביותר שמישהו ימדוד. כל האחרים מחלקים אותו בגורם לורנץ $\\gamma$, ששווה ל־1 במנוחה וגדל בלי גבול ככל שמתקרבים ל[[term:speed-of-light|מהירות האור]].",
    },
    {
      en: "The effect is mutual. For the passengers the train is at rest and has its full length, and the platform that rushes past is the short one.",
      he: "האפקט הדדי. מבחינת הנוסעים הרכבת נחה ואורכה מלא, והרציף שחולף על פניהם הוא הקצר.",
    },
    {
      scene: "TrainAndPlatformLengthScene",
      caption: {
        en: "Train and platform, each 100 m at rest, measured in either frame. Change the speed and switch the frame: the body that moves is always the short one. The graph shows how little happens at first, and how steeply the length falls near the speed of light.",
        he: "רכבת ורציף, כל אחד ⁦100 m⁩ במנוחה, במדידה משתי המערכות. שנו את המהירות והחליפו מערכת: הגוף הנע הוא תמיד הקצר. הגרף מראה כמה מעט קורה בהתחלה, ובאיזו תלילות יורד האורך ליד מהירות האור.",
      },
    },
    {
      en: "At the speed of an airliner the loss over the whole aircraft is a small part of the width of an atom. The Earth, at 30 km/s round the Sun, is 6 cm shorter along its path in the frame of the Sun than across it.",
      he: "במהירות של מטוס נוסעים, המטוס כולו מתקצר בחלק קטן מרוחבו של אטום. כדור הארץ מקיף את השמש ב־⁦30 km/s⁩, ובמערכת של השמש הקוטר שלו לאורך המסלול קצר ב־⁦6 cm⁩ מהקוטר שבניצב לו.",
    },
  ],
  sections: [
    {
      title: { en: "How both can be right", he: "איך שני הצדדים יכולים לצדוק" },
      blocks: [
        {
          en: "To measure something that moves, you must mark where its two ends are **at the same moment**. If you mark the front now and the rear a little later, the body has moved in between and the result is worthless. Everything rests on the words “at the same moment”, and observers in relative motion [[term:simultaneity-relative|do not agree on them]].",
          he: "כדי למדוד משהו שנע צריך לסמן היכן נמצאים שני הקצוות שלו **באותו רגע**. אם תסמנו את החזית עכשיו ואת הקצה האחורי מעט אחר כך, הגוף יספיק לזוז בינתיים והתוצאה לא תהיה שווה דבר. הכול נשען על המילים ״באותו רגע״, וצופים שנעים זה ביחס לזה [[term:simultaneity-relative|לא מסכימים עליהן]].",
        },
        {
          en: "The people on the platform mark both ends of the train at one moment of their time. For the passengers those two marks were not made together. The front was marked first, and the rear only later, after the platform had moved on, so to them it is no surprise that the marks are too close. The passengers' own measurement of the platform looks just as faulty from outside. Neither side has made a mistake. They have measured two different things and called both a length.",
          he: "האנשים על הרציף מסמנים את שני קצות הרכבת ברגע אחד של הזמן שלהם. מבחינת הנוסעים שני הסימנים האלה לא נעשו יחד. החזית סומנה קודם, והקצה האחורי רק מאוחר יותר, אחרי שהרציף זז, ולכן לא מפתיע אותם שהסימנים קרובים מדי. המדידה שהנוסעים עצמם עושים לרציף נראית מבחוץ פגומה באותה מידה. אף צד לא טעה. הם מדדו שני דברים שונים, ולשניהם קראו אורך.",
        },
      ],
    },
    {
      title: { en: "What a photograph would show", he: "מה היה מראה תצלום" },
      blocks: [
        {
          en: "Contraction is what a measurement gives, with marks made at one moment. An eye or a camera does something else. It collects light that arrives together, and light from the far parts of a body has to start earlier to arrive with the rest. By then the body was somewhere else.",
          he: "ההתכווצות היא מה שנותנת מדידה, עם סימנים שנעשו ברגע אחד. עין או מצלמה עושות משהו אחר. הן אוספות אור שמגיע יחד, והאור מהחלקים הרחוקים של הגוף חייב לצאת מוקדם יותר כדי להגיע עם השאר. ברגע ההוא היה הגוף במקום אחר.",
        },
        {
          en: "In 1959 James Terrell and [[person:roger-penrose|Roger Penrose]] showed, independently, what follows. A distant body caught as it passes does not look squashed. It looks turned.",
          he: "ב־1959 הראו ג׳יימס טרל ו[[person:roger-penrose|רוג׳ר פנרוז]], כל אחד בנפרד, מה נובע מזה. גוף רחוק שנתפס כשהוא חולף לא נראה מעוך. הוא נראה מסובב.",
        },
        {
          scene: "PassingCubePhotoScene",
          caption: {
            en: "A passing cube is contracted, but in a photograph it looks turned. One view gives its shape at one moment, the other what a distant camera records. The plan shows the light that left the far corner early. Choose the sphere: it keeps a round outline at any speed.",
            he: "קובייה חולפת מכווצת, אבל בתצלום היא נראית מסובבת. תצוגה אחת מראה את צורתה ברגע אחד, והאחרת את מה שמצלמה רחוקה קולטת. התרשים מלמעלה מראה את האור שיצא מוקדם מהפינה הרחוקה. בחרו בכדור: קו המתאר שלו נשאר עגול בכל מהירות.",
          },
        },
        {
          en: "The face turned to the camera is indeed narrower in the picture, by the factor $1/\\gamma$. But the trailing side has come into view beside it, because the cube moves out of the way of its light. Together they look exactly like a cube at rest, turned by an angle whose sine is $v/c$. For a sphere only the pattern on its surface gives the turn away.",
          he: "הפאה שפונה למצלמה אכן צרה יותר בתמונה, בגורם $1/\\gamma$. אבל לידה נחשפה הפאה האחורית, כי הקובייה מפנה את הדרך לאור שיוצא ממנה. ביחד הן נראות בדיוק כמו קובייה נחה שסובבו אותה בזווית שהסינוס שלה הוא $v/c$. אצל כדור רק הסימנים שעל פניו מסגירים את הסיבוב.",
        },
        {
          en: "The contraction is in the picture all the same: without it, the body would look stretched. The Austrian physicist Anton Lampa had worked out how a moving rod would look in 1924, but few noticed. In 2025 a group in Vienna made the effect visible in the laboratory with very short flashes of laser light and a cube and a sphere that had been built in contracted form.",
          he: "ההתכווצות נמצאת בתמונה בכל זאת: בלעדיה הגוף היה נראה מתוח. הפיזיקאי האוסטרי אנטון לאמפה חישב כבר ב־1924 איך ייראה מוט נע, אבל מעטים שמו לב. ב־2025 הראתה קבוצה בווינה את האפקט במעבדה, עם הבזקי לייזר קצרים מאוד ועם קובייה וכדור שנבנו מראש בצורה מכווצת.",
        },
      ],
    },
    {
      title: { en: "Is it real?", he: "האם זה אמיתי?" },
      blocks: [
        {
          en: "It is no illusion, and nothing squeezes the body either. No force acts, no stress appears, and in its own frame the body is as long as ever. A comparison helps. A plank held aslant takes up less of the width of a room than a plank held straight across. Its length has not changed; the direction in which we measure has. In relativity, motion turns the directions of space and time in a similar way.",
          he: "זו לא אשליה, וגם שום דבר לא מוחץ את הגוף. לא פועל כוח, לא נוצר מאמץ, ובמערכת שלו עצמו הגוף ארוך כמו תמיד. השוואה עוזרת כאן. קרש שמחזיקים באלכסון תופס פחות מרוחבו של חדר מקרש שמחזיקים ישר לרוחבו. האורך של הקרש לא השתנה; מה שהשתנה הוא הכיוון שבו מודדים. בתורת היחסות התנועה מסובבת בדרך דומה את הכיוונים של המרחב ושל הזמן.",
        },
        {
          en: "The results show in experiments. Gold nuclei that collide in the RHIC accelerator near New York move so fast that $\\gamma$ is about 100. A nucleus 14 millionths of a millionth of a millimetre across meets the other as a disc about a hundred times thinner, and calculations of the collision have to begin with two discs.",
          he: "התוצאות נראות בניסויים. גרעיני זהב שמתנגשים במאיץ RHIC שליד ניו יורק נעים כל כך מהר ש־$\\gamma$ הוא בערך 100. גרעין שקוטרו 14 מיליוניות של מיליונית המילימטר פוגש את האחר כדיסקה דקה פי מאה בערך, וחישובים של ההתנגשות חייבים להתחיל משתי דיסקות.",
        },
        {
          en: "Muons made by cosmic rays high in the air reach the ground although they live for only two millionths of a second. For us, their clocks run slow, which is [[term:time-dilation|time dilation]]. For the muon its own clock is right and the atmosphere is contracted. At $0.995\\,c$, 10 km of air is 1 km thick. Both accounts give the same number of muons at the ground.",
          he: "מואונים שנוצרים מקרניים קוסמיות גבוה באוויר מגיעים לקרקע, אף שהם חיים רק שתי מיליוניות השנייה. מבחינתנו השעונים שלהם הולכים לאט, וזו [[term:time-dilation|התארכות הזמן]]. מבחינת המואון השעון שלו עצמו תקין, והאטמוספרה היא המכווצת. במהירות $0.995\\,c$, שכבת אוויר של ⁦10 km⁩ היא בעובי ⁦1 km⁩. שני התיאורים נותנים אותו מספר של מואונים על הקרקע.",
        },
      ],
    },
    {
      title: { en: "Where the idea came from", he: "מאיפה בא הרעיון" },
      blocks: [
        {
          en: "The formula is older than relativity. The [[term:michelson-morley-experiment|Michelson–Morley experiment]] of 1887 had found no wind of the [[term:aether-luminiferous|aether]]. [[person:george-francis-fitzgerald|George Francis FitzGerald]] suggested in 1889 that the length of a body changes as it moves through the aether, and [[person:hendrik-antoon-lorentz|Hendrik Lorentz]] had the same thought in 1892. Both supposed that the forces between molecules change.",
          he: "הנוסחה ותיקה מתורת היחסות. [[term:michelson-morley-experiment|ניסוי מייקלסון–מורלי]] מ־1887 לא מצא רוח של [[term:aether-luminiferous|האתר]]. [[person:george-francis-fitzgerald|ג׳ורג׳ פרנסיס פיצג׳רלד]] הציע ב־1889 שאורכו של גוף משתנה כשהוא נע דרך האתר, ו[[person:hendrik-antoon-lorentz|הנדריק לורנץ]] הגיע לאותו רעיון ב־1892. שניהם שיערו שהכוחות בין המולקולות משתנים.",
        },
        {
          en: "In 1905 [[person:albert-einstein|Einstein]] got the same factor from the nature of measurement. In his account nothing happens to the molecules, and the effect belongs to every pair of frames alike. The [[/relativity/length-contraction|topic page]] derives it, and the [[/relativity/the-barn-pole-paradox|barn and pole]] puts it to the test: can a pole fit into a barn that is too short for it?",
          he: "ב־1905 הגיע [[person:albert-einstein|איינשטיין]] לאותו גורם מתוך עצם המהות של מדידה. אצלו לא קורה דבר למולקולות, והאפקט שייך במידה שווה לכל זוג מערכות. [[/relativity/length-contraction|דף הנושא]] מפתח אותו, ו[[/relativity/the-barn-pole-paradox|פרדוקס המוט והאסם]] מעמיד אותו במבחן: האם מוט יכול להיכנס לאסם שקצר מדי בשבילו?",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "L = \\frac{L_0}{\\gamma} = L_0\\,\\sqrt{1 - \\frac{v^2}{c^2}}",
      text: {
        en: "Length of a body that moves at v along that length. L₀ is its proper length, measured in the frame in which it is at rest.",
        he: "האורך של גוף שנע במהירות v בכיוון האורך הזה. L₀ הוא האורך העצמי שלו, שנמדד במערכת שבה הוא נח.",
      },
      topic: { branchSlug: "relativity", topicSlug: "length-contraction" },
    },
    {
      tex: "L_0 - L \\approx L_0\\,\\frac{v^2}{2c^2} \\qquad (v \\ll c)",
      text: {
        en: "The loss at ordinary speeds. For the Earth it is five parts in a thousand million.",
        he: "ההתקצרות במהירויות רגילות. אצל כדור הארץ היא חמישה חלקים במיליארד.",
      },
      topic: { branchSlug: "relativity", topicSlug: "length-contraction" },
    },
    {
      tex: "\\sin\\theta = \\frac{v}{c}",
      text: {
        en: "Angle by which a distant body seems turned in a photograph taken as it passes, square to the line of sight.",
        he: "הזווית שבה גוף רחוק נראה מסובב בתצלום שצולם כשחלף בניצב לקו הראייה.",
      },
    },
  ],
  table: {
    title: { en: "How much shorter?", he: "בכמה מתקצרים?" },
    intro: {
      en: "Worked out from the formula above. The length at rest is rounded.",
      he: "מחושב לפי הנוסחה שלמעלה. האורך במנוחה מעוגל.",
    },
    header: [
      { en: "What moves", he: "מה נע" },
      { en: "Speed", he: "מהירות" },
      { en: "Length at rest", he: "אורך במנוחה" },
      { en: "Length in motion", he: "אורך בתנועה" },
    ],
    rows: [
      [{ en: "Airliner", he: "מטוס נוסעים" }, "250 m/s", "70 m", { en: "shorter by 0.02 nm", he: "קצר ב־⁦0.02 nm⁩" }],
      [{ en: "Space station in orbit", he: "תחנת חלל במסלול" }, "7.7 km/s", "109 m", { en: "shorter by 36 nm", he: "קצרה ב־⁦36 nm⁩" }],
      [{ en: "The Earth on its orbit", he: "כדור הארץ במסלולו" }, "29.8 km/s", "12,742 km", { en: "shorter by 6 cm", he: "קצר ב־⁦6 cm⁩" }],
      [{ en: "Metre stick", he: "סרגל של מטר" }, "0.1 c", "1 m", "0.995 m"],
      [{ en: "Metre stick", he: "סרגל של מטר" }, "0.5 c", "1 m", "0.866 m"],
      [{ en: "Metre stick", he: "סרגל של מטר" }, "0.9 c", "1 m", "0.436 m"],
      [{ en: "Metre stick", he: "סרגל של מטר" }, "0.99 c", "1 m", "0.141 m"],
      [{ en: "Gold nucleus in RHIC", he: "גרעין זהב ב־RHIC" }, "0.99995 c", "14 fm", { en: "about 0.14 fm", he: "בערך ⁦0.14 fm⁩" }],
    ],
  },
  timeline: [
    {
      year: "1889",
      title: { en: "FitzGerald's letter", he: "המכתב של פיצג׳רלד" },
      text: {
        en: "In a short letter to *Science* [[person:george-francis-fitzgerald|FitzGerald]] suggests that bodies change their length as they move through the ether, by an amount that depends on the square of $v/c$.",
        he: "במכתב קצר ל־*Science* מציע [[person:george-francis-fitzgerald|פיצג׳רלד]] שגופים משנים את אורכם כשהם נעים דרך האתר, במידה שתלויה בריבוע של $v/c$.",
      },
    },
    {
      year: "1892",
      title: { en: "Lorentz", he: "לורנץ" },
      text: {
        en: "[[person:hendrik-antoon-lorentz|Lorentz]] proposes the same on his own, and works out that the diameter of the Earth would shrink by about 6 cm.",
        he: "[[person:hendrik-antoon-lorentz|לורנץ]] מציע אותו דבר באופן עצמאי, ומחשב שקוטרו של כדור הארץ יתקצר בכ־⁦6 cm⁩.",
      },
    },
    {
      year: "1905",
      title: { en: "Einstein", he: "איינשטיין" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives it from two postulates, without an aether. A rigid sphere in motion, he writes, has the form of an ellipsoid when viewed from the frame at rest.",
        he: "[[person:albert-einstein|איינשטיין]] מפתח אותה משתי הנחות יסוד, בלי אתר. לכדור קשיח בתנועה, הוא כותב, יש צורה של אליפסואיד כשמתבוננים בו מהמערכת הנחה.",
      },
    },
    {
      year: "1924",
      title: { en: "How a rod would look", he: "איך ייראה מוט" },
      text: {
        en: "Anton Lampa works out what the eye would see of a fast rod. The paper is hardly read.",
        he: "אנטון לאמפה מחשב מה תראה העין ממוט מהיר. כמעט איש לא קורא את המאמר.",
      },
    },
    {
      year: "1959",
      title: { en: "Turned, not squashed", he: "מסובב, לא מעוך" },
      text: {
        en: "[[person:roger-penrose|Penrose]] shows that a sphere keeps its round outline, and Terrell publishes “Invisibility of the Lorentz Contraction”.",
        he: "[[person:roger-penrose|פנרוז]] מראה שקו המתאר של כדור נשאר עגול, וטרל מפרסם את ״אי־הנראות של התכווצות לורנץ״.",
      },
    },
    {
      year: "2025",
      title: { en: "A picture in the laboratory", he: "תמונה במעבדה" },
      text: {
        en: "A group in Vienna photographs the effect with flashes of laser light and a camera that opens for 300 millionths of a millionth of a second, as if light moved at 2 m/s.",
        he: "קבוצה בווינה מצלמת את האפקט בהבזקי לייזר ובמצלמה שנפתחת ל־300 מיליוניות של מיליונית השנייה, כאילו האור נע ב־⁦2 m/s⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does a moving object really get shorter?", he: "האם גוף נע באמת מתקצר?" },
      answer: {
        en: "In every frame in which it moves, yes: measured with rulers and clocks at rest there, it is shorter. In its own frame nothing changes. Both statements are true, because length depends on the frame, as speed does.",
        he: "בכל מערכת שבה הוא נע, כן: כשמודדים אותו בסרגלים ובשעונים שנחים בה, הוא קצר יותר. במערכת שלו עצמו שום דבר לא משתנה. שתי הטענות נכונות, כי האורך תלוי במערכת, כמו המהירות.",
      },
    },
    {
      question: { en: "Can you see length contraction?", he: "אפשר לראות את התכווצות האורך?" },
      answer: {
        en: "Not directly. The travel time of light changes the picture, and a distant body that passes looks turned rather than shortened. To find the contraction you have to correct for that time, or mark both ends at one moment.",
        he: "לא ישירות. זמן המעבר של האור משנה את התמונה, וגוף רחוק שחולף נראה מסובב ולא מקוצר. כדי למצוא את ההתכווצות צריך לתקן את הזמן הזה, או לסמן את שני הקצוות ברגע אחד.",
      },
    },
    {
      question: { en: "Why is there no contraction across the motion?", he: "למה אין התכווצות בניצב לתנועה?" },
      answer: {
        en: "Because it would lead to a contradiction. Let two equal rings fly towards each other face on. If motion made rings narrower, each would have to pass through the inside of the other. They cannot both do so, and so the width stays the same.",
        he: "כי היא הייתה מובילה לסתירה. דמיינו שתי טבעות שוות שטסות זו אל זו, פנים אל פנים. אילו התנועה הייתה מצרה טבעות, כל אחת הייתה צריכה לעבור בתוך השנייה. שתיהן לא יכולות לעשות זאת, ולכן הרוחב נשאר כשהיה.",
      },
    },
    {
      question: { en: "What happens at the speed of light?", he: "מה קורה במהירות האור?" },
      answer: {
        en: "The formula gives zero, but no body with mass can reach that speed, and light has no frame in which it is at rest. So there is nothing whose length one could state.",
        he: "הנוסחה נותנת אפס, אבל שום גוף בעל מסה לא יכול להגיע למהירות הזאת, ולאור אין מערכת שבה הוא נח. לכן אין שום דבר שאפשר לומר מה אורכו.",
      },
    },
  ],
  related: [
    "time-dilation",
    "simultaneity-relative",
    "lorentz-transformation",
    "proper-time",
    "michelson-morley-experiment",
    "aether-luminiferous",
    "two-postulates",
    "speed-of-light",
  ],
  links: [
    { url: "https://en.wikipedia.org/wiki/Length_contraction", label: { en: "Length contraction, history and tests", he: "התכווצות האורך, היסטוריה ומבחנים" }, publisher: "Wikipedia" },
    { url: "https://en.wikisource.org/wiki/The_Ether_and_the_Earth%27s_Atmosphere", label: { en: "FitzGerald, The Ether and the Earth's Atmosphere (1889)", he: "פיצג׳רלד, האתר והאטמוספרה של כדור הארץ (1889)" }, publisher: "Wikisource" },
    { url: "https://en.wikisource.org/wiki/Translation:The_Relative_Motion_of_the_Earth_and_the_Aether", label: { en: "Lorentz, The Relative Motion of the Earth and the Aether (1892)", he: "לורנץ, התנועה היחסית של כדור הארץ והאתר (1892)" }, publisher: "Wikisource" },
    { url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/", label: { en: "Einstein's paper of 1905 in English, section 4", he: "המאמר של איינשטיין מ־1905 באנגלית, סעיף 4" }, publisher: "Fourmilab" },
    { url: "https://math.ucr.edu/home/baez/physics/Relativity/SR/penrose.html", label: { en: "Can you see the Lorentz–FitzGerald contraction?", he: "אפשר לראות את התכווצות לורנץ–פיצג׳רלד?" }, publisher: "Physics FAQ, John Baez" },
    { url: "https://en.wikipedia.org/wiki/Terrell_rotation", label: { en: "Terrell rotation", he: "סיבוב טרל" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/2409.04296", label: { en: "A snapshot of relativistic motion: the experiment in Vienna", he: "תמונת מצב של תנועה יחסותית: הניסוי בווינה" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1802.04801", label: { en: "Heavy ion collisions: nuclei as contracted discs", he: "התנגשויות של יונים כבדים: גרעינים כדיסקות מכווצות" }, publisher: "arXiv" },
  ],
};
