import type { TermArticle } from "./types";

export const rotatingMirror: TermArticle = {
  seo: {
    title: { en: "Rotating Mirror: How It Timed Light, Foucault to Michelson", he: "מראה מסתובבת: איך היא מדדה את האור, מפוקו עד מייקלסון" },
    description: {
      en: "A rotating mirror turns the travel time of light into an angle. How Wheatstone, Foucault and Michelson used it, and how it compared light in air and water.",
      he: "מראה מסתובבת הופכת את זמן המעבר של האור לזווית. איך השתמשו בה ויטסטון, פוקו ומייקלסון, ואיך היא השוותה בין אור באוויר ובמים.",
    },
  },
  definition: [
    {
      en: "A rotating mirror is an instrument that measures very short times. A small mirror spins hundreds of times a second and throws a flash of light towards a fixed mirror. When the flash comes back, the spinning mirror has turned a little further, and it reflects the light in a slightly different direction. From the angle and the speed of the mirror follows the time the light was away.",
      he: "מראה מסתובבת היא מכשיר שמודד זמנים קצרים מאוד. מראה קטנה מסתובבת מאות פעמים בשנייה וזורקת הבזק אור אל מראה קבועה. כשההבזק חוזר, המראה כבר הסתובבה עוד מעט, והיא מחזירה את האור בכיוון שונה במקצת. מהזווית וממהירות המראה מקבלים את הזמן שבו האור היה בדרך.",
    },
    {
      en: "With it, light was timed for the first time inside a single room. In Paris in 1850 it showed that light is slower in water than in air, and from 1862 to the 1920s it gave most of the best values for the [[term:speed-of-light|speed of light]].",
      he: "בעזרתה מדדו לראשונה את זמן המעבר של האור בתוך חדר אחד. ב־1850, בפריז, היא הראתה שהאור איטי יותר במים מאשר באוויר, ומ־1862 ועד שנות העשרים של המאה ה־20 היא נתנה את רוב הערכים הטובים ביותר ל[[term:speed-of-light|מהירות האור]].",
    },
    {
      scene: "FoucaultRotatingMirrorScene",
      caption: {
        en: "Foucault's mirror of 1862 moves the image of a slit by 0.7 mm. Raise the speed of the mirror or lengthen the path, and the shift grows. The speed of light is worked out from it.",
        he: "המראה של פוקו מ־1862 מזיזה את הדמות של סדק ב־⁦0.7 mm⁩. הגבירו את מהירות המראה או האריכו את המסלול, וההסטה גדלה. ממנה מחשבים את מהירות האור.",
      },
    },
    {
      en: "Two things make it work. The returning ray turns by twice the angle of the mirror, and the image keeps still although the mirror spins, because every flash comes back after the same delay. The eye sees one steady line, displaced a little to the side.",
      he: "שני דברים מאפשרים את זה. הקרן החוזרת מסתובבת בזווית כפולה מזו של המראה, והדמות עומדת במקום אף שהמראה מסתובבת, כי כל הבזק חוזר אחרי אותו עיכוב. העין רואה קו יציב אחד, מוסט מעט הצידה.",
    },
  ],
  sections: [
    {
      title: { en: "First a spark, then light", he: "קודם ניצוץ, אחר כך אור" },
      blocks: [
        {
          en: "The method began with electricity. In 1834 the English physicist Charles Wheatstone looked at electric sparks in a mirror that turned 800 times a second. He checked its speed by the pitch of the sound it made. In such a mirror anything that lasts is drawn out into a streak. A spark was not, so it had to be over in less than a millionth of a second.",
          he: "השיטה התחילה בחשמל. ב־1834 הסתכל הפיזיקאי האנגלי צ׳ארלס ויטסטון על ניצוצות חשמליים במראה שהסתובבה 800 פעמים בשנייה. את מהירותה בדק לפי גובה הצליל שהשמיעה. במראה כזאת כל דבר שנמשך זמן מה נמתח לפס. ניצוץ לא נמתח, ולכן הוא נגמר בהכרח בפחות ממיליונית השנייה.",
        },
        {
          en: "He also led a discharge through half a mile of wire with three gaps in it, at the ends and in the middle. The spark in the middle came a little later than the other two. He estimated a speed of 288,000 miles a second from the shift, a figure nobody trusts today, but the way of measuring was new.",
          he: "הוא גם העביר פריקה דרך חצי מייל של תיל שהיו בו שלושה מרווחים, בשני הקצוות ובאמצע. הניצוץ שבאמצע הופיע מעט אחרי שני האחרים. מההסטה העריך מהירות של 288,000 מיילים לשנייה, מספר שאיש לא סומך עליו היום, אבל דרך המדידה הייתה חדשה.",
        },
        {
          en: "In 1838 François Arago told the Paris Academy what else could be done with it: send light through air and through water, side by side, and see which arrives first. That would decide what light is. If it is a wave, it must be slower in water, because of the way it bends there. If it is a stream of particles that the water attracts, as [[person:isaac-newton|Newton]] had thought, it must be faster. Arago had mirrors made that turned 1000 times a second. But his plan needed an observer lucky enough to catch a single flash in an unknown direction, and by 1850 his eyes had failed him.",
          he: "ב־1838 סיפר פרנסואה אראגו לאקדמיה בפריז מה עוד אפשר לעשות בה: לשלוח אור דרך אוויר ודרך מים, זה לצד זה, ולראות מה מגיע ראשון. זה יכריע מהו האור. אם הוא גל, הוא חייב להיות איטי יותר במים, בגלל האופן שבו הוא נשבר בהם. אם הוא זרם של חלקיקים שהמים מושכים, כמו שחשב [[person:isaac-newton|ניוטון]], הוא חייב להיות מהיר יותר. אראגו הזמין מראות שהסתובבו 1000 פעמים בשנייה. אבל התוכנית שלו דרשה צופה בר מזל, שיצליח לתפוס הבזק יחיד בכיוון לא ידוע, ועד 1850 כבר בגדו בו עיניו.",
        },
      ],
    },
    {
      title: { en: "Air against water, 1850", he: "אוויר מול מים, 1850" },
      blocks: [
        {
          en: "[[person:leon-foucault|Léon Foucault]] removed the luck. He put a concave mirror at the far end, which always sends the light back to the spinning mirror, wherever that points. Every turn then adds a flash to the same steady image. For the second path he used a tube with 3 metres of water. A small steam turbine drove the mirror at 600 to 800 turns a second.",
          he: "[[person:leon-foucault|לאון פוקו]] ביטל את הצורך במזל. בקצה הרחוק הוא הציב מראה קעורה, שתמיד מחזירה את האור אל המראה המסתובבת, לא משנה לאן זו פונה. כך כל סיבוב מוסיף הבזק לאותה דמות יציבה. למסלול השני הוא השתמש בצינור עם 3 מטרים של מים. טורבינת קיטור קטנה סובבה את המראה 600 עד 800 פעמים בשנייה.",
        },
        {
          scene: "AirOrWaterScene",
          caption: {
            en: "Which image moves further, the one through air or the one through water? The later the flash, the larger its shift. Compare what waves should do with what particles should do. Foucault saw the first.",
            he: "איזו דמות זזה יותר, זו שעברה באוויר או זו שעברה במים? ככל שההבזק מאחר, ההסטה שלו גדולה יותר. השוו מה אמורים לעשות גלים ומה אמורים לעשות חלקיקים. פוקו ראה את האפשרות הראשונה.",
          },
        },
        {
          en: "The light that had gone through water was faint and greenish, and it was shifted further. It had been away longer. “Light moves faster in air than in water,” he told the Academy on 6 May 1850. [[person:hippolyte-fizeau|Hippolyte Fizeau]] and the instrument maker Louis Breguet, who worked with Arago's own mirrors, announced the same result six weeks later.",
          he: "האור שעבר במים היה חלש וירקרק, והוא הוסט יותר. הוא היה בדרך זמן רב יותר. ״האור נע מהר יותר באוויר מאשר במים״, אמר לאקדמיה ב־6 במאי 1850. [[person:hippolyte-fizeau|איפוליט פיזו]] ובונה המכשירים לואי ברגה, שעבדו עם המראות של אראגו עצמו, הודיעו על אותה תוצאה כעבור שישה שבועות.",
        },
        {
          en: "It was the end of Newton's particles of light. The [[term:photon|photon]] of the twentieth century is something else, and it does not go faster in water.",
          he: "זה היה סופם של חלקיקי האור של ניוטון. ה[[term:photon|פוטון]] של המאה ה־20 הוא דבר אחר, והוא לא מהיר יותר במים.",
        },
      ],
    },
    {
      title: { en: "From a comparison to a number", he: "מהשוואה למספר" },
      blocks: [
        {
          en: "For the actual speed Foucault needed a longer path and a mirror whose speed he knew exactly. In 1862 he folded the light between five concave mirrors, 20 metres out and 20 back. A turbine driven by air, with bellows from the organ builder Cavaillé-Coll, kept the mirror at 400 turns a second. A toothed disc turned by clockwork told him when the speed was right: lit by the flashes from the mirror, its teeth seemed to stand still.",
          he: "כדי למצוא את המהירות עצמה היה פוקו זקוק למסלול ארוך יותר, ולמראה שמהירותה ידועה לו במדויק. ב־1862 הוא קיפל את האור בין חמש מראות קעורות, 20 מטרים הלוך ו־20 חזור. טורבינה שאוויר הניע אותה, עם מפוחים של בונה העוגבים קוואיה־קול, שמרה את המראה על 400 סיבובים בשנייה. דיסקה משוננת, שמנגנון שעון סובב אותה, הראתה לו מתי המהירות נכונה: לאור ההבזקים מהמראה נראו השיניים שלה עומדות במקום.",
        },
        {
          en: "The shift was 0.7 mm. His result was 298,000 km/s, and he thought it could not be wrong by more than 500. It was too low by 1,792, but the value accepted until then had been too high by about 8,000.",
          he: "ההסטה הייתה ⁦0.7 mm⁩. התוצאה שלו הייתה ⁦298,000 km/s⁩, והוא חשב שהיא לא יכולה להיות שגויה ביותר מ־⁦500 km/s⁩. היא הייתה נמוכה מדי ב־⁦1,792 km/s⁩, אבל הערך שהיה מקובל עד אז היה גבוה מדי בערך ב־⁦8,000 km/s⁩.",
        },
        {
          en: "In 1879 [[person:albert-michelson|Albert Michelson]], a young officer at the Naval Academy in Annapolis, put the mirrors 605 m apart. The shift was now more than 110 mm, some 160 times larger, and could be read far more exactly. His last version, on two mountains in California in 1926, had a prism with polished sides in place of the mirror. It turned so fast that the light found the *next* side in exactly the place of the last one, so almost no angle was left to measure.",
          he: "ב־1879 הרחיק [[person:albert-michelson|אלברט מייקלסון]], קצין צעיר באקדמיה הימית באנאפוליס, את המראות זו מזו למרחק ⁦605 m⁩. עכשיו הייתה ההסטה יותר מ־⁦110 mm⁩, גדולה בערך פי 160, ואפשר היה לקרוא אותה בדיוק רב בהרבה. בגרסה האחרונה שלו, בין שני הרים בקליפורניה ב־1926, תפסה את מקום המראה מנסרה שפאותיה מלוטשות. היא הסתובבה כל כך מהר, שהאור מצא את הפאה *הבאה* בדיוק במקום של הקודמת, ולכן כמעט לא נשארה זווית למדוד.",
        },
        {
          en: "The wider story, with Fizeau's wheel and Maxwell's equations, is in [[/relativity/maxwell-and-the-speed-of-light|Maxwell and the speed of light]].",
          he: "הסיפור הרחב יותר, עם הגלגל של פיזו והמשוואות של מקסוול, נמצא בנושא [[/relativity/maxwell-and-the-speed-of-light|מקסוול ומהירות האור]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\theta = 2\\pi N \\cdot \\dfrac{2L}{c}",
      text: {
        en: "Angle by which a mirror with N turns a second moves on while light goes out and back over the distance L.",
        he: "הזווית שבה ממשיכה להסתובב מראה עם N סיבובים בשנייה, בזמן שהאור עובר את המרחק L הלוך וחזור.",
      },
      topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    },
    {
      tex: "d = 2\\theta\\, r = \\dfrac{8\\pi N L\\, r}{c}",
      text: {
        en: "Shift of the image at the distance r from the mirror. The factor 2 is there because a reflected ray turns by twice the angle of the mirror.",
        he: "ההסטה של הדמות במרחק r מהמראה. הגורם 2 מופיע כי קרן מוחזרת מסתובבת בזווית כפולה מזו של המראה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    },
    {
      tex: "c = \\dfrac{8\\pi N L\\, r}{d}",
      text: {
        en: "The same, solved for the speed. With Foucault's numbers, 400 turns a second, 20.24 m, 1.026 m and 0.7 mm, it gives 298,000 km/s.",
        he: "אותו קשר, פתור עבור המהירות. עם המספרים של פוקו, 400 סיבובים בשנייה, ⁦20.24 m⁩, ⁦1.026 m⁩ ו־⁦0.7 mm⁩, הוא נותן ⁦298,000 km/s⁩.",
      },
      topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    },
  ],
  table: {
    title: { en: "Rotating mirrors from 1834 to 1926", he: "מראות מסתובבות מ־1834 עד 1926" },
    intro: {
      en: "The path is the distance between the spinning mirror and the far one. The light covers it twice. Michelson's speed of 1879 is the one corrected later; he first printed 299,940.",
      he: "המסלול הוא המרחק בין המראה המסתובבת למראה הרחוקה. האור עובר אותו פעמיים. המהירות של מייקלסון מ־1879 היא זו שתוקנה אחר כך; בהתחלה הוא פרסם 299,940.",
    },
    header: [
      { en: "Year", he: "שנה" },
      { en: "Who", he: "מי" },
      { en: "Turns a second", he: "סיבובים בשנייה" },
      { en: "Path", he: "המסלול" },
      { en: "Result", he: "התוצאה" },
    ],
    rows: [
      [
        "1834",
        { en: "Wheatstone", he: "ויטסטון" },
        "800",
        { en: "None: sparks seen directly", he: "אין: הסתכלות ישירה בניצוצות" },
        { en: "A spark lasts less than a millionth of a second", he: "ניצוץ נמשך פחות ממיליונית השנייה" },
      ],
      [
        "1850",
        { en: "Foucault", he: "פוקו" },
        { en: "600 to 800", he: "600 עד 800" },
        { en: "4 m, with 3 m of water in one arm", he: "⁦4 m⁩, ובזרוע אחת ⁦3 m⁩ של מים" },
        { en: "Light is slower in water", he: "האור איטי יותר במים" },
      ],
      ["1862", { en: "Foucault", he: "פוקו" }, "400", "20 m", { en: "298,000 ± 500 km/s", he: "⁦298,000 ± 500 km/s⁩" }],
      [
        "1879",
        { en: "Michelson", he: "מייקלסון" },
        { en: "about 257", he: "בערך 257" },
        "605 m",
        { en: "299,910 ± 50 km/s", he: "⁦299,910 ± 50 km/s⁩" },
      ],
      [
        { en: "1880 to 1882", he: "1880 עד 1882" },
        { en: "Newcomb", he: "ניוקום" },
        { en: "about 210 to 250", he: "בערך 210 עד 250" },
        "3.7 km",
        { en: "299,860 ± 30 km/s", he: "⁦299,860 ± 30 km/s⁩" },
      ],
      [
        "1926",
        { en: "Michelson", he: "מייקלסון" },
        { en: "about 528, with a prism of 8 sides", he: "בערך 528, עם מנסרה בת 8 פאות" },
        "35 km",
        { en: "299,796 ± 4 km/s", he: "⁦299,796 ± 4 km/s⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1834",
      title: { en: "Wheatstone's sparks", he: "הניצוצות של ויטסטון" },
      text: {
        en: "A paper read to the Royal Society in June describes the spinning mirror and what it shows about electric sparks.",
        he: "מאמר שנקרא ביוני בפני החברה המלכותית מתאר את המראה המסתובבת ומה היא מגלה על ניצוצות חשמליים.",
      },
    },
    {
      year: "1838",
      title: { en: "Arago's proposal", he: "ההצעה של אראגו" },
      text: {
        en: "Arago tells the Paris Academy how a rotating mirror could decide between waves and particles of light.",
        he: "אראגו מספר לאקדמיה בפריז איך מראה מסתובבת יכולה להכריע בין גלים לחלקיקים של אור.",
      },
    },
    {
      year: "1850",
      title: { en: "Slower in water", he: "איטי יותר במים" },
      text: {
        en: "[[person:leon-foucault|Foucault]] reports his result on 6 May, and [[person:hippolyte-fizeau|Fizeau]] and Breguet theirs on 17 June.",
        he: "[[person:leon-foucault|פוקו]] מדווח על התוצאה שלו ב־6 במאי, ו[[person:hippolyte-fizeau|פיזו]] וברגה מדווחים על שלהם ב־17 ביוני.",
      },
    },
    {
      year: "1862",
      title: { en: "The speed of light in one room", he: "מהירות האור בחדר אחד" },
      text: {
        en: "Foucault publishes 298,000 km/s, and from it a new distance to the Sun, shorter than the accepted one.",
        he: "פוקו מפרסם ⁦298,000 km/s⁩, ומתוך המספר הזה מרחק חדש לשמש, קצר מהמקובל.",
      },
    },
    {
      year: "1879",
      title: { en: "Annapolis", he: "אנאפוליס" },
      text: {
        en: "[[person:albert-michelson|Michelson]] repeats the measurement over 605 m, in a hundred sets of readings made in June and July.",
        he: "[[person:albert-michelson|מייקלסון]] חוזר על המדידה במסלול של ⁦605 m⁩, במאה סדרות של קריאות שעשה ביוני וביולי.",
      },
    },
    {
      year: "1926",
      title: { en: "From mountain to mountain", he: "בין שני הרים" },
      text: {
        en: "Michelson sends light from Mount Wilson to Mount San Antonio, 35 km away, and times it with rotating prisms.",
        he: "מייקלסון שולח אור מראש הר וילסון אל הר סן אנטוניו, במרחק ⁦35 km⁩, ומודד את זמן המעבר במנסרות מסתובבות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How does a rotating mirror measure the speed of light?", he: "איך מראה מסתובבת מודדת את מהירות האור?" },
      answer: {
        en: "Light bounces off the spinning mirror, travels to a fixed one and returns. In that time the spinning mirror has turned a little, so the light leaves it in a new direction. The angle gives the time, and the length of the path divided by the time gives the speed.",
        he: "האור מוחזר מהמראה המסתובבת, נע אל מראה קבועה וחוזר. בינתיים המראה הסתובבה מעט, ולכן האור יוצא ממנה בכיוון חדש. הזווית נותנת את הזמן, ואורך המסלול חלקי הזמן נותן את המהירות.",
      },
    },
    {
      question: { en: "Why does the image stay still if the mirror is spinning?", he: "למה הדמות עומדת במקום אם המראה מסתובבת?" },
      answer: {
        en: "The light always comes back after the same delay, so the mirror has always turned by the same angle when it does. Hundreds of flashes a second fall on the same spot, and the eye blends them into a steady image.",
        he: "האור תמיד חוזר אחרי אותו עיכוב, ולכן ברגע שהוא חוזר המראה תמיד הסתובבה באותה זווית. מאות הבזקים בשנייה נופלים על אותה נקודה, והעין ממזגת אותם לדמות יציבה.",
      },
    },
    {
      question: { en: "What is the difference between Fizeau's and Foucault's methods?", he: "מה ההבדל בין השיטה של פיזו לשיטה של פוקו?" },
      answer: {
        en: "Fizeau chopped the light with a toothed wheel and needed a path of more than 8 km. Foucault turned the delay into an angle, which can be measured finely enough for 20 m.",
        he: "פיזו חתך את האור בגלגל שיניים, והיה זקוק למסלול של יותר מ־⁦8 km⁩. פוקו הפך את העיכוב לזווית, ואותה אפשר למדוד בעדינות שמספיקה גם ל־⁦20 m⁩.",
      },
    },
    {
      question: { en: "Did Foucault prove that light is a wave?", he: "האם פוקו הוכיח שהאור הוא גל?" },
      answer: {
        en: "He showed that Newton's particle theory made a wrong prediction, and that the wave theory made the right one. Physicists had largely gone over to waves already, because of interference and diffraction.",
        he: "הוא הראה שהתחזית של תורת החלקיקים של ניוטון שגויה, ושהתחזית של תורת הגלים נכונה. רוב הפיזיקאים כבר עברו אז לגלים, בגלל ההתאבכות והעקיפה.",
      },
    },
  ],
  related: ["speed-of-light", "refractive-index", "foucault-pendulum", "interferometer", "michelson-morley-experiment"],
  links: [
    {
      url: "https://archive.org/details/recueildestrava01lissgoog",
      label: { en: "Foucault's collected papers, with the reports of 1850 and 1862 (in French)", he: "כתבי פוקו, עם הדוחות מ־1850 ומ־1862 (בצרפתית)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.gutenberg.org/ebooks/11753",
      label: { en: "Michelson's own account of the measurement of 1879", he: "התיאור של מייקלסון עצמו למדידה של 1879" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Foucault%27s_measurements_of_the_speed_of_light",
      label: { en: "Foucault's measurements of the speed of light", he: "המדידות של פוקו למהירות האור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Light",
      label: { en: "Simon Newcomb on the velocity of light, 1911", he: "סיימון ניוקום על מהירות האור, 1911" },
      publisher: "Encyclopædia Britannica, Wikisource",
    },
    {
      url: "https://van.physics.illinois.edu/ask/listing/20351",
      label: { en: "How Michelson timed light between two mountains", he: "איך מדד מייקלסון את זמן האור בין שני הרים" },
      publisher: "University of Illinois, Physics Van",
    },
  ],
};
