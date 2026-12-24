import type { TermArticle } from "./types";

export const speedOfLight: TermArticle = {
  seo: {
    title: { en: "Speed of Light: Exact Value and How It Was Measured", he: "מהירות האור: הערך המדויק ואיך מדדו אותו" },
    description: {
      en: "The speed of light in a vacuum is exactly 299,792,458 m/s. How long light takes to the Moon and the Sun, and 300 years of measurements with their errors.",
      he: "מהירות האור בריק היא בדיוק ⁦299,792,458 m/s⁩. כמה זמן לוקח לו להגיע לירח ולשמש, ו־300 שנה של מדידות עם השגיאות שלהן.",
    },
  },
  definition: [
    {
      en: "The speed of light in a vacuum, written c, is exactly 299,792,458 metres per second, or about 300,000 kilometres per second. All other electromagnetic waves, from radio to X-rays, travel at the same speed in empty space, and so do gravitational waves as far as anyone can measure.",
      he: "מהירות האור בריק, שמסומנת c, היא בדיוק 299,792,458 מטרים בשנייה, או בערך 300,000 קילומטרים בשנייה. כל שאר הגלים האלקטרומגנטיים, מגלי רדיו ועד קרני רנטגן, נעים בחלל ריק באותה מהירות, וכך גם גלי כבידה, עד כמה שאפשר למדוד.",
    },
    {
      en: "In a lamp-lit room this looks instant. Light crosses 5 metres in 17 billionths of a second. Over larger distances the delay shows: a call by way of a high satellite has a pause in it, and astronauts on the Moon answered Houston late by more than two seconds.",
      he: "בחדר שמנורה מאירה אותו זה נראה מיידי. האור חוצה 5 מטרים ב־17 מיליארדיות השנייה. במרחקים גדולים יותר העיכוב ניכר: בשיחה שעוברת דרך לוויין גבוה יש הפסקה, והאסטרונאוטים על הירח ענו ליוסטון באיחור של יותר משתי שניות.",
    },
    {
      scene: "LightTravelScene",
      caption: {
        en: "A flash of light leaves the Earth, with sizes and distances to scale. The trip to the Moon runs in real time and takes 1.28 seconds. To the Sun it would be 8 minutes 19 seconds, so that one is speeded up 100 times.",
        he: "הבזק אור יוצא מכדור הארץ, והגדלים והמרחקים בקנה מידה נכון. הדרך לירח מוצגת בזמן אמיתי ונמשכת 1.28 שניות. הדרך לשמש הייתה נמשכת 8 דקות ו־19 שניות, ולכן היא מואצת פי 100.",
      },
    },
    {
      en: "Because the speed is so well known, a time can stand for a distance. A light-second is 299,792 km and a light-year about 9.46 million million km. Radar, satellite navigation and the laser beams sent to mirrors on the Moon all turn travel times into lengths.",
      he: "המהירות ידועה כל כך טוב, שזמן יכול לבוא במקום מרחק. שניית אור היא ⁦299,792 km⁩, ושנת אור היא בערך 9.46 מיליון מיליון קילומטרים. מכ״ם, ניווט בלוויינים ואלומות הלייזר ששולחים אל מראות על הירח, כולם הופכים זמני מעבר לאורכים.",
    },
  ],
  sections: [
    {
      title: { en: "The same for everybody", he: "זהה אצל כולם" },
      blocks: [
        {
          en: "A ball thrown from a moving train has the speed of the throw and that of the train. Light does not work in this way. Its speed in a vacuum does not depend on the motion of the lamp, and every observer in steady motion who measures it finds the same value. [[person:albert-einstein|Einstein]] took the first of these statements as one of his [[term:two-postulates|two postulates]] in 1905, and the second follows once the laws of physics are the same for all such observers.",
          he: "לכדור שזורקים מרכבת נעה יש המהירות של הזריקה ושל הרכבת יחד. האור לא מתנהג כך. מהירותו בריק לא תלויה בתנועת המנורה, וכל צופה שנע במהירות קבועה ומודד אותה מקבל אותו ערך. [[person:albert-einstein|איינשטיין]] בחר ב־1905 בראשונה מהטענות האלה כאחת מ[[term:two-postulates|שתי הנחות היסוד]] שלו, והשנייה נובעת ממנה ברגע שחוקי הפיזיקה זהים לכל הצופים האלה.",
        },
        {
          en: "It is also a limit. No body with mass can be brought up to c, however much energy is spent on it, and no signal can go faster. Shadows and spots of light can. Sweep a strong laser across the Moon and the spot may cross it faster than light, but nothing travels from one side to the other: each bit of light in it came from you.",
          he: "היא גם גבול. שום גוף בעל מסה לא יכול להגיע ל־c, לא משנה כמה אנרגיה משקיעים בו, ושום אות לא יכול לנוע מהר יותר. צללים וכתמי אור יכולים. העבירו לייזר חזק על פני הירח, והכתם עשוי לחצות אותו מהר יותר מהאור, אבל שום דבר לא עובר מצד אחד לצד האחר: כל קטע של האור שבכתם הגיע מכם.",
        },
      ],
    },
    {
      title: { en: "Slower in water and glass", he: "איטי יותר במים ובזכוכית" },
      blocks: [
        {
          en: "In a material the crests of a light wave move at c divided by the [[term:refractive-index|refractive index]]. In water that is about 225,000 km/s, in ordinary glass about 200,000, and in air only 0.03% less than in a vacuum. The limit c itself is not changed by this. In water a fast particle can overtake light, and it then gives off a glow, Cherenkov radiation.",
          he: "בתוך חומר נעות פסגות גל האור במהירות c חלקי [[term:refractive-index|מקדם השבירה]]. במים זה בערך ⁦225,000 km/s⁩, בזכוכית רגילה בערך ⁦200,000 km/s⁩, ובאוויר רק 0.03% פחות מאשר בריק. הגבול c עצמו לא משתנה בגלל זה. במים חלקיק מהיר יכול לעקוף את האור, ואז הוא פולט זוהר, קרינת צ׳רנקוב.",
        },
        {
          en: "That light is slower in water, not faster, was once the key question about its nature. It was settled in 1850 with a [[term:rotating-mirror|rotating mirror]].",
          he: "האור איטי יותר במים, לא מהיר יותר, וזו הייתה פעם שאלת המפתח על טבעו. היא הוכרעה ב־1850 בעזרת [[term:rotating-mirror|מראה מסתובבת]].",
        },
      ],
    },
    {
      title: { en: "Three centuries of measuring", he: "שלוש מאות שנה של מדידות" },
      blocks: [
        {
          en: "The first evidence came from the sky. In 1676 Ole Rømer noticed that the eclipses of Jupiter's moon Io come late when the Earth is far from Jupiter, and concluded that light needs 22 minutes to cross the Earth's orbit. The true figure is about 16.6. He gave no speed. [[person:christiaan-huygens|Huygens]] worked one out from his number, for illustration, and got the equivalent of 214,000 km/s.",
          he: "הראיה הראשונה באה מהשמיים. ב־1676 שם אולה רמר לב שהליקויים של איו, הירח של צדק, מאחרים כשכדור הארץ רחוק מצדק, והסיק שהאור זקוק ל־22 דקות כדי לחצות את מסלול כדור הארץ. המספר הנכון הוא בערך 16.6. מהירות הוא לא נתן. [[person:christiaan-huygens|הויגנס]] חישב מהירות מהמספר שלו, לשם המחשה, וקיבל ערך ששווה ל־⁦214,000 km/s⁩.",
        },
        {
          en: "In 1849 [[person:hippolyte-fizeau|Hippolyte Fizeau]] did it on the ground, with a toothed wheel and a mirror 8.6 km away. In 1862 [[person:leon-foucault|Léon Foucault]] did it inside one room with a rotating mirror. From then on each method was refined until the next one overtook it.",
          he: "ב־1849 עשה זאת [[person:hippolyte-fizeau|איפוליט פיזו]] על פני הקרקע, בעזרת גלגל שיניים ומראה במרחק ⁦8.6 km⁩. ב־1862 עשה זאת [[person:leon-foucault|לאון פוקו]] בתוך חדר אחד, בעזרת מראה מסתובבת. מאז שוכללה כל שיטה, עד שהבאה אחריה השיגה אותה.",
        },
        {
          scene: "LightSpeedHistoryScene",
          caption: {
            en: "Twelve published values of c, and how far each was from the truth. Dots show the distance from today's value, bars the error the authors claimed. A dot above its bar means that they were too sure of themselves.",
            he: "שנים־עשר ערכים של c שפורסמו, וכמה כל אחד היה רחוק מהאמת. הנקודות מראות את המרחק מהערך של היום, והקווים הקצרים את השגיאה שהמחברים הצהירו עליה. נקודה מעל הקו שלה פירושה שהם היו בטוחים בעצמם מדי.",
          },
        },
        {
          en: "The graph has a lesson in it. Foucault, [[person:albert-michelson|Michelson]] and Newcomb all missed by more than they had allowed for. Each of them had an error that he did not know about, and that kind does not appear in the scatter of the readings.",
          he: "יש בגרף לקח. פוקו, [[person:albert-michelson|מייקלסון]] וניוקום החטיאו כולם ביותר ממה שהביאו בחשבון. לכל אחד מהם הייתה שגיאה שלא ידע עליה, ושגיאה כזאת לא מתגלה בפיזור של הקריאות.",
        },
      ],
    },
    {
      title: { en: "Why the value is exact", he: "למה הערך מדויק" },
      blocks: [
        {
          en: "In 1972 a group at the National Bureau of Standards in Boulder, Colorado, measured the wavelength and the frequency of an infrared laser and multiplied them. They found 299,792,456.2 m/s, with an error of 1.1. By then the weak point was the metre. It was defined by the light of a krypton lamp, and that could not be reproduced any better.",
          he: "ב־1972 מדדה קבוצה בלשכת התקנים הלאומית בבולדר שבקולורדו את אורך הגל ואת התדירות של לייזר תת־אדום, והכפילה אותם זה בזה. היא מצאה ⁦299,792,456.2 m/s⁩, עם שגיאה של 1.1. הנקודה החלשה כבר הייתה המטר. הוא הוגדר לפי האור של מנורת קריפטון, ואי אפשר היה לשחזר אותו בדיוק טוב יותר.",
        },
        {
          en: "So the order was turned round. In 1983 the General Conference on Weights and Measures fixed the speed of light and defined the metre by it: the length of the path that light travels in a vacuum in 1/299,792,458 of a second. The odd number was chosen so that the new metre would match the old one. Since then nobody measures c in metres per second. The same experiment, done today, checks a metre.",
          he: "לכן הפכו את הסדר. ב־1983 קבעה הוועידה הכללית למידות ולמשקלות את מהירות האור, והגדירה באמצעותה את המטר: אורך הדרך שהאור עובר בריק ב־⁦1/299,792,458⁩ של שנייה. המספר המוזר נבחר כדי שהמטר החדש יתאים לישן. מאז איש לא מודד את c במטרים בשנייה. אותו ניסוי, אם יערכו אותו היום, בודק מטר.",
        },
        {
          en: "One consequence concerns the famous link with electricity, $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$. In the 1860s it was a discovery, since the right side came from measurements with charges and currents. Today c is fixed, and the relation is used to find the constants on the right. How [[person:james-clerk-maxwell|Maxwell]] came to it is told in [[/relativity/maxwell-and-the-speed-of-light|Maxwell and the speed of light]].",
          he: "אחת התוצאות נוגעת לקשר המפורסם עם החשמל, $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$. בשנות השישים של המאה ה־19 הוא היה תגלית, כי האגף השני בא ממדידות של מטענים וזרמים. היום c קבועה, והקשר משמש למציאת הקבועים שבאגף השני. איך הגיע אליו [[person:james-clerk-maxwell|מקסוול]], על זה מספר הנושא [[/relativity/maxwell-and-the-speed-of-light|מקסוול ומהירות האור]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "c = 299\\,792\\,458\\ \\text{m/s}",
      text: {
        en: "Exact, by the definition of the metre in force since 1983.",
        he: "מדויקת, לפי הגדרת המטר שבתוקף מאז 1983.",
      },
      topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    },
    {
      tex: "c = \\lambda f",
      text: {
        en: "Wavelength times frequency. It holds for every electromagnetic wave in a vacuum. Used with a laser, it gave the last and best measurement.",
        he: "אורך הגל כפול התדירות. הקשר נכון לכל גל אלקטרומגנטי בריק. עם לייזר, הוא נתן את המדידה האחרונה והטובה ביותר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
    },
    {
      tex: "c = \\dfrac{1}{\\sqrt{\\mu_0\\,\\varepsilon_0}}",
      text: {
        en: "The link with electricity and magnetism. The constants are the permeability and the permittivity of empty space.",
        he: "הקשר עם החשמל והמגנטיות. הקבועים הם החדירות המגנטית והפרמיטיביות של חלל ריק.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
    },
    {
      tex: "v = \\dfrac{c}{n}",
      text: {
        en: "Speed of the wave crests in a material with refractive index n.",
        he: "המהירות של פסגות הגל בחומר שמקדם השבירה שלו n.",
      },
    },
  ],
  table: {
    title: { en: "Historic measurements of the speed of light", he: "מדידות היסטוריות של מהירות האור" },
    intro: {
      en: "Published values in km/s with the errors their authors gave. Today's value is 299,792.458. A dash means that the sources used here give no error. Values measured in air from 1879 on are corrected to a vacuum. Those of 1879 and 1907 are given as corrected later. Bradley found only a ratio, light 10,210 times faster than the Earth; the speed uses today's value for the Earth.",
      he: "הערכים שפורסמו, ב־⁦km/s⁩, עם השגיאות שהמחברים נתנו. הערך היום הוא 299,792.458. מקף פירושו שבמקורות ששימשו כאן אין שגיאה. ערכים שנמדדו באוויר, מ־1879 ואילך, מתוקנים לריק. אלה של 1879 ו־1907 מובאים כפי שתוקנו אחר כך. ברדלי מצא רק יחס, אור מהיר פי 10,210 מכדור הארץ; המהירות מחושבת לפי הערך של היום לכדור הארץ.",
    },
    header: [
      { en: "Year", he: "שנה" },
      { en: "Who", he: "מי" },
      { en: "How", he: "איך" },
      { en: "Value (km/s)", he: "הערך (⁦km/s⁩)" },
      { en: "Error", he: "שגיאה" },
    ],
    rows: [
      ["1676", { en: "Rømer; speed by Huygens", he: "רמר; המהירות של הויגנס" }, { en: "Eclipses of Io", he: "ליקויים של איו" }, "214,000", "—"],
      ["1729", { en: "Bradley", he: "ברדלי" }, { en: "Aberration of starlight", he: "אברציית הכוכבים" }, { en: "about 304,000", he: "בערך 304,000" }, "—"],
      ["1849", { en: "Fizeau", he: "פיזו" }, { en: "Toothed wheel, 8.6 km", he: "גלגל שיניים, ⁦8.6 km⁩" }, { en: "about 315,000", he: "בערך 315,000" }, "—"],
      ["1862", { en: "Foucault", he: "פוקו" }, { en: "Rotating mirror, 20 m", he: "מראה מסתובבת, ⁦20 m⁩" }, "298,000", "±500"],
      ["1874", { en: "Cornu", he: "קורני" }, { en: "Toothed wheel, 22.9 km", he: "גלגל שיניים, ⁦22.9 km⁩" }, "300,400", "—"],
      ["1879", { en: "Michelson", he: "מייקלסון" }, { en: "Rotating mirror, 605 m", he: "מראה מסתובבת, ⁦605 m⁩" }, "299,910", "±50"],
      ["1882", { en: "Newcomb", he: "ניוקום" }, { en: "Rotating mirror, 3.7 km", he: "מראה מסתובבת, ⁦3.7 km⁩" }, "299,860", "±30"],
      ["1907", { en: "Rosa and Dorsey", he: "רוזה ודורסי" }, { en: "Ratio of electrical units", he: "היחס בין יחידות חשמליות" }, "299,788", "±30"],
      ["1926", { en: "Michelson", he: "מייקלסון" }, { en: "Rotating prism, 35 km", he: "מנסרה מסתובבת, ⁦35 km⁩" }, "299,796", "±4"],
      ["1950", { en: "Essen", he: "אסן" }, { en: "Microwaves in a metal cavity", he: "גלי מיקרו בתוך מהוד מתכת" }, "299,792.5", "±3"],
      ["1958", { en: "Froome", he: "פרום" }, { en: "Microwave interferometer", he: "אינטרפרומטר של גלי מיקרו" }, "299,792.5", "±0.1"],
      ["1972", { en: "Evenson and others", he: "אוונסון ואחרים" }, { en: "Laser, wavelength times frequency", he: "לייזר, אורך גל כפול תדירות" }, "299,792.4562", "±0.0011"],
      ["1983", { en: "General Conference on Weights and Measures", he: "הוועידה הכללית למידות ולמשקלות" }, { en: "Fixed by definition", he: "נקבע בהגדרה" }, "299,792.458", { en: "exact", he: "מדויק" }],
    ],
  },
  timeline: [
    {
      year: "1638",
      title: { en: "Two lanterns", he: "שני פנסים" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] describes how two people with covered lanterns could time light. Over less than a mile he could not tell whether it was instant, only that it was very fast.",
        he: "[[person:galileo-galilei|גלילאו]] מתאר איך שני אנשים עם פנסים מכוסים יכולים למדוד את זמן המעבר של האור. במרחק של פחות ממייל הוא לא הצליח לקבוע אם האור מיידי, רק שהוא מהיר מאוד.",
      },
    },
    {
      year: "1676",
      title: { en: "Light takes time", he: "האור זקוק לזמן" },
      text: {
        en: "Ole Rømer, in Paris, explains the late eclipses of Io by the time light needs to cross the Earth's orbit.",
        he: "אולה רמר, בפריז, מסביר את הליקויים המאחרים של איו בזמן שדרוש לאור כדי לחצות את מסלול כדור הארץ.",
      },
    },
    {
      year: "1729",
      title: { en: "Stars that lean", he: "כוכבים שנוטים" },
      text: {
        en: "James Bradley explains a yearly shift of the stars by [[term:stellar-aberration|aberration]], and finds that light takes 8 minutes and 12 or 13 seconds from the Sun.",
        he: "ג׳יימס ברדלי מסביר תזוזה שנתית של הכוכבים ב[[term:stellar-aberration|אברציה]], ומוצא שהאור מגיע מהשמש ב־8 דקות ו־12 או 13 שניות.",
      },
    },
    {
      year: "1849",
      title: { en: "Measured on the ground", he: "נמדדת על הקרקע" },
      text: {
        en: "[[person:hippolyte-fizeau|Fizeau]] sends light through a turning toothed wheel from Suresnes to Montmartre and back.",
        he: "[[person:hippolyte-fizeau|פיזו]] שולח אור דרך גלגל שיניים מסתובב מסורן למונמארטר ובחזרה.",
      },
    },
    {
      year: "1905",
      title: { en: "A law of nature", he: "חוק טבע" },
      text: {
        en: "[[person:albert-einstein|Einstein]] makes the independence of the speed of light from its source a starting point of special relativity.",
        he: "[[person:albert-einstein|איינשטיין]] הופך את אי־התלות של מהירות האור במקור לנקודת מוצא של תורת היחסות הפרטית.",
      },
    },
    {
      year: "1972",
      title: { en: "Down to a metre per second", he: "עד מטר אחד בשנייה" },
      text: {
        en: "The group in Boulder publishes its laser value, about a hundred times more accurate than any before.",
        he: "הקבוצה מבולדר מפרסמת את הערך שמדדה בלייזר, מדויק בערך פי מאה מכל קודמיו.",
      },
    },
    {
      year: "1983",
      title: { en: "Fixed for good", he: "נקבעת אחת ולתמיד" },
      text: {
        en: "The metre is redefined by the speed of light, which becomes an exact number.",
        he: "המטר מוגדר מחדש לפי מהירות האור, והיא נעשית מספר מדויק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How fast is the speed of light in km/h and in miles per second?", he: "מהי מהירות האור בקמ״ש ובמיילים לשנייה?" },
      answer: {
        en: "About 1,079 million km/h, or 186,282 miles per second. In one second light could go round the Earth's equator about seven and a half times.",
        he: "בערך 1,079 מיליון קמ״ש, או 186,282 מיילים לשנייה. בשנייה אחת האור היה יכול להקיף את קו המשווה של כדור הארץ בערך שבע פעמים וחצי.",
      },
    },
    {
      question: { en: "How long does light take from the Sun to the Earth?", he: "כמה זמן לוקח לאור להגיע מהשמש לכדור הארץ?" },
      answer: {
        en: "499 seconds on average, which is 8 minutes 19 seconds. From the Moon it takes 1.28 seconds.",
        he: "499 שניות בממוצע, כלומר 8 דקות ו־19 שניות. מהירח זה לוקח 1.28 שניות.",
      },
    },
    {
      question: { en: "Can anything go faster than light?", he: "האם משהו יכול לנוע מהר יותר מהאור?" },
      answer: {
        en: "Nothing that carries energy or a message can go faster than light in a vacuum. A spot of light or a shadow may cross a distant wall faster, because it is not a thing that travels.",
        he: "שום דבר שנושא אנרגיה או מסר לא יכול לנוע מהר יותר מהאור בריק. כתם אור או צל עשויים לחצות קיר רחוק מהר יותר, כי הם לא דבר שנע.",
      },
    },
    {
      question: { en: "Who first measured the speed of light?", he: "מי מדד לראשונה את מהירות האור?" },
      answer: {
        en: "Rømer showed in 1676 that it is finite and gave a travel time. The first measurement on the ground was Fizeau's in 1849, about 5% too high.",
        he: "רמר הראה ב־1676 שהיא סופית, ונתן את זמן המעבר. המדידה הראשונה על פני הקרקע הייתה של פיזו ב־1849, גבוהה מדי בערך ב־5%.",
      },
    },
    {
      question: { en: "Is the speed of light really constant?", he: "האם מהירות האור באמת קבועה?" },
      answer: {
        en: "In a vacuum it has been the same in every test, for any colour, direction or motion of the source. In a material it is lower and depends on the colour, which is why a prism spreads white light.",
        he: "בריק היא יצאה זהה בכל מבחן, לכל צבע, לכל כיוון ולכל תנועה של המקור. בחומר היא נמוכה יותר ותלויה בצבע, ולכן מנסרה מפרידה אור לבן לצבעים.",
      },
    },
  ],
  related: ["rotating-mirror", "two-postulates", "refractive-index", "stellar-aberration", "light-cone", "michelson-morley-experiment"],
  links: [
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/17-1983/resolution-1",
      label: { en: "Resolution 1 of the 17th CGPM: the metre defined by the speed of light", he: "החלטה 1 של הוועידה הכללית ה־17: המטר מוגדר לפי מהירות האור" },
      publisher: "BIPM",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/sp958-lide/191-193.pdf",
      label: { en: "The laser measurement of 1972", he: "מדידת הלייזר של 1972" },
      publisher: "NIST",
    },
    {
      url: "https://math.ucr.edu/home/baez/physics/Relativity/SpeedOfLight/measure_c.html",
      label: { en: "How is the speed of light measured? With a table of historic values", he: "איך מודדים את מהירות האור? עם טבלה של ערכים היסטוריים" },
      publisher: "Physics FAQ, University of California, Riverside",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Light",
      label: { en: "Simon Newcomb on the velocity of light, 1911", he: "סיימון ניוקום על מהירות האור, 1911" },
      publisher: "Encyclopædia Britannica, Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/R%C3%B8mer%27s_determination_of_the_speed_of_light",
      label: { en: "Rømer's determination of the speed of light", he: "איך קבע רמר את מהירות האור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Speed_of_light",
      label: { en: "Speed of light", he: "מהירות האור" },
      publisher: "Wikipedia",
    },
  ],
};
