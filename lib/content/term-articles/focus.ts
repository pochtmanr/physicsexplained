import type { TermArticle } from "./types";

export const focus: TermArticle = {
  seo: {
    title: {
      en: "Focus of an Ellipse or Parabola: Meaning and Formula",
      he: "מוקד של אליפסה ושל פרבולה: משמעות ונוסחה",
    },
    description: {
      en: "What the focus of an ellipse is, why rays from one focus meet at the other, why the Sun sits at a focus, and what is at the empty one. With formulas.",
      he: "מהו מוקד של אליפסה, למה קרניים ממוקד אחד נפגשות בשני, למה השמש נמצאת במוקד, ומה יש במוקד הריק. עם נוסחאות.",
    },
  },
  definition: [
    {
      en: "A focus is a special point inside a curve such as an ellipse or a parabola. Everything that leaves it in a straight line and bounces off the curve is sent on in an orderly way. From a focus of an ellipse it all arrives at one other point. From the focus of a parabola it all goes off in parallel lines.",
      he: "מוקד הוא נקודה מיוחדת בתוך עקומה כמו אליפסה או פרבולה. כל מה שיוצא ממנה בקו ישר ומוחזר מהעקומה ממשיך הלאה בסדר מופתי. ממוקד של אליפסה הכול מגיע לנקודה אחת אחרת. מהמוקד של פרבולה הכול יוצא בקווים מקבילים.",
    },
    {
      en: "An [[term:ellipse|ellipse]] has two foci, the plural of focus. They lie on its long axis, equally far from the centre on either side. A circle is the case where the two have merged at the centre. A [[term:parabola|parabola]] has one.",
      he: "ל[[term:ellipse|אליפסה]] יש שני מוקדים. הם נמצאים על הציר הארוך שלה, במרחק שווה מהמרכז, אחד בכל צד. מעגל הוא המקרה שבו השניים התאחדו במרכז. ל[[term:parabola|פרבולה]] יש מוקד אחד.",
    },
    {
      en: "In astronomy the word has a second job. A planet moves on an ellipse with the Sun at one focus, not at the centre. Nothing is at the other.",
      he: "באסטרונומיה יש למילה תפקיד נוסף. כוכב לכת נע על אליפסה כשהשמש נמצאת באחד המוקדים, ולא במרכז. במוקד השני אין כלום.",
    },
    {
      en: "Let a lamp flash at one focus of an ellipse. The flash reaches different parts of the wall at different times, yet all of it comes together again at the other focus at the same instant. Every route there is equally long.",
      he: "תנו למנורה להבהב במוקד אחד של אליפסה. ההבזק מגיע לחלקים שונים של הקיר בזמנים שונים, ובכל זאת כולו מתאסף שוב במוקד השני באותו רגע. כל הדרכים לשם ארוכות באותה מידה.",
    },
    {
      scene: "FocusReflectionScene",
      caption: {
        en: "What leaves one focus meets at the other. The gold dot is a lamp at F₁, in a mirror 2 m long. All 24 pulses reach F₂ after exactly 2 m. Move the lamp off the focus and they miss. Switch to the parabola and they leave side by side as one straight front.",
        he: "מה שיוצא ממוקד אחד נפגש בשני. הנקודה הזהובה היא מנורה ב־⁦F₁⁩, בתוך מראה באורך ⁦2 m⁩. כל 24 ההבזקים מגיעים ל־⁦F₂⁩ אחרי ⁦2 m⁩ בדיוק. הזיזו את המנורה מהמוקד והם יחטיאו. עברו לפרבולה והם ייצאו זה לצד זה, בחזית ישרה אחת.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why the rays meet", he: "למה הקרניים נפגשות" },
      blocks: [
        {
          en: "Two facts are at work, and either one leads to the other. The first is about length. From one focus to any point of the ellipse and on to the other focus is always the same distance, the full length of the ellipse. So waves that set out together arrive together.",
          he: "פועלות כאן שתי עובדות, וכל אחת מובילה לשנייה. הראשונה עוסקת באורך. ממוקד אחד אל נקודה כלשהי על האליפסה ומשם אל המוקד השני זה תמיד אותו מרחק, האורך המלא של האליפסה. לכן גלים שיצאו יחד מגיעים יחד.",
        },
        {
          en: "The second is about angles. At every point of the curve, the lines to the two foci make equal angles with the wall. That is the law of reflection, so a ray that comes from one focus has no choice but to leave towards the other.",
          he: "השנייה עוסקת בזוויות. בכל נקודה של העקומה, הקווים אל שני המוקדים יוצרים זוויות שוות עם הקיר. זה חוק ההחזרה, ולכן לקרן שמגיעה ממוקד אחד אין ברירה אלא לצאת לעבר השני.",
        },
        {
          en: "Now stretch the ellipse until its far focus is infinitely far away. Near the remaining focus the curve becomes a parabola, and rays aimed at a point infinitely far away are parallel. Run it backwards and you have a dish: parallel light from a star, or radio waves from a satellite, gathers at the focus. A headlamp uses it forwards, with the bulb at the focus.",
          he: "עכשיו מתחו את האליפסה עד שהמוקד הרחוק שלה יהיה רחוק לאינסוף. ליד המוקד שנשאר העקומה הופכת לפרבולה, וקרניים שמכוונות לנקודה אינסופית הן מקבילות. בכיוון ההפוך קיבלתם צלחת: אור מקביל מכוכב, או גלי רדיו מלוויין, מתאספים במוקד. פנס של מכונית משתמש בזה בכיוון הרגיל, עם הנורה במוקד.",
        },
        {
          en: "The focus of a lens is the same word and nearly the same idea: the point where a lens brings parallel light together. Its distance from the lens is the [[term:focal-length|focal length]]. There is one difference. A parabola brings light along its axis to an exact point, while an ordinary lens or a mirror shaped like part of a sphere only comes close. [[/electromagnetism/geometric-optics|Geometric optics]] follows the rays through both.",
          he: "המוקד של עדשה הוא אותה מילה וכמעט אותו רעיון: הנקודה שבה העדשה מאחדת אור מקביל. המרחק שלו מהעדשה הוא [[term:focal-length|אורך המוקד]]. יש הבדל אחד. פרבולה מרכזת אור שמגיע לאורך הציר שלה לנקודה מדויקת, ואילו עדשה רגילה או מראה בצורת חלק של כדור רק מתקרבות לכך. [[/electromagnetism/geometric-optics|אופטיקה גאומטרית]] עוקבת אחרי הקרניים בשתיהן.",
        },
      ],
    },
    {
      title: { en: "The Sun is at a focus, not at the centre", he: "השמש נמצאת במוקד, לא במרכז" },
      blocks: [
        {
          en: "Because the Sun is off centre, its distance from a planet changes during the orbit. It is least at one end of the long axis, the *perihelion*, and greatest at the other, the *aphelion*. The difference between the two is exactly the distance between the foci. For the Earth that is 5.0 million km, against an average distance of 150 million km.",
          he: "מכיוון שהשמש לא במרכז, המרחק שלה מכוכב הלכת משתנה לאורך המסלול. הוא קטן ביותר בקצה אחד של הציר הארוך, *הפריהליון*, וגדול ביותר בקצה השני, *האפהליון*. ההפרש בין השניים שווה בדיוק למרחק בין המוקדים. בכדור הארץ אלה 5.0 מיליון ק״מ, לעומת מרחק ממוצע של 150 מיליון ק״מ.",
        },
        {
          en: "The figure draws real orbits in their true shape. Their foci are often more telling than their outline. The orbit of Mars is only 0.4% narrower than it is long, and to the eye it is a circle, yet its foci are 43 million km apart. How far the foci lie from the centre, as a share of half the length, is the [[term:eccentricity|eccentricity]]. Half the length itself is the [[term:semi-major-axis|semi-major axis]], which sets the time for one orbit.",
          he: "האיור מצייר מסלולים אמיתיים בצורתם הנכונה. לא פעם המוקדים מספרים יותר מקו המתאר. רוחב המסלול של מאדים קטן מאורכו ב־0.4% בלבד, ולעין הוא מעגל, ובכל זאת בין המוקדים שלו יש 43 מיליון ק״מ. כמה המוקדים רחוקים מהמרכז, כחלק ממחצית האורך, אומרת [[term:eccentricity|האקסצנטריות]]. מחצית האורך עצמה היא [[term:semi-major-axis|חצי הציר הגדול]], שקובע את הזמן של הקפה אחת.",
        },
        {
          scene: "FocusOrbitScene",
          caption: {
            en: "The Sun at one focus, nothing at the other. The gold line is the planet's distance from the Sun and the dashed cyan line its distance from the empty focus. In the graph one rises as the other falls, and the sum never changes. Try Earth, then Halley's comet. The second graph shows how fast the planet turns as seen from each focus.",
            he: "השמש במוקד אחד, ובשני אין כלום. הקו הזהוב הוא המרחק של כוכב הלכת מהשמש, והקו התכלת המקווקו הוא המרחק שלו מהמוקד הריק. בגרף האחד עולה כשהשני יורד, והסכום לא משתנה. נסו את כדור הארץ, ואז את השביט של האלי. הגרף השני מראה כמה מהר כוכב הלכת סובב כשמביטים מכל מוקד.",
          },
        },
        {
          en: "Why a focus and not the centre? It depends on how the force changes with distance. [[person:isaac-newton|Newton]] worked out both cases in the *Principia*. A body held by a force that grows in step with the distance, like the pull of a spring, moves on an ellipse around its *centre*. An ellipse around a *focus* needs a force that weakens as the square of the distance. So the place of the Sun is a clue to the [[term:inverse-square-law|inverse-square law]] of gravity. The [[/classical-mechanics/kepler|topic on planetary motion]] takes the laws one by one.",
          he: "למה מוקד ולא המרכז? זה תלוי באופן שבו הכוח משתנה עם המרחק. [[person:isaac-newton|ניוטון]] פתר את שני המקרים ב*פרינקיפיה*. גוף שמחזיק אותו כוח שגדל יחד עם המרחק, כמו המשיכה של קפיץ, נע על אליפסה סביב *המרכז* שלה. אליפסה סביב *מוקד* דורשת כוח שנחלש עם ריבוע המרחק. מקומה של השמש הוא אפוא רמז ל[[term:inverse-square-law|חוק הריבוע ההפוך]] של הכבידה. [[/classical-mechanics/kepler|הנושא על חוקי כוכבי הלכת]] עובר על החוקים אחד אחד.",
        },
        {
          en: "Strictly, the fixed focus is the centre of mass of the two bodies, and the Sun moves a little around it too. For most planets that point is deep inside the Sun. With Jupiter it lies about 742,000 km from the Sun's centre, just outside the surface.",
          he: "ליתר דיוק, המוקד הקבוע הוא מרכז המסה של שני הגופים, וגם השמש נעה מעט סביבו. ברוב כוכבי הלכת הנקודה הזאת עמוק בתוך השמש. עם צדק היא נמצאת כ־⁦742,000 km⁩ ממרכז השמש, ממש מחוץ לפני השטח.",
        },
      ],
    },
    {
      title: { en: "Does anything happen at the empty focus?", he: "האם קורה משהו במוקד הריק?" },
      blocks: [
        {
          en: "No force comes from it, and a planet passing near would notice nothing. But it is not quite idle. Seen from the Sun, a planet speeds up and slows down a lot: Mars turns 21% faster than its average at the nearest point and 17% slower at the farthest. Seen from the empty focus, the same planet turns at an almost steady rate, within half a percent.",
          he: "שום כוח לא יוצא ממנו, וכוכב לכת שיחלוף לידו לא ירגיש כלום. אבל הוא לא לגמרי חסר תפקיד. כשמביטים מהשמש, כוכב לכת מאיץ ומאט מאוד: מאדים סובב מהר ב־21% מהממוצע שלו בנקודה הקרובה, ולאט ב־17% ברחוקה. כשמביטים מהמוקד הריק, אותו כוכב לכת סובב בקצב כמעט קבוע, עד כדי חצי אחוז.",
        },
        {
          en: "[[person:claudius-ptolemy|Ptolemy]] had put just such a point, the *equant*, into his models of the planets fifteen centuries earlier (see [[term:epicycle|epicycle]]). In 1656 the English astronomer Seth Ward built a whole theory on the empty focus, treating the turning about it as perfectly steady. That is much easier to calculate than [[person:johannes-kepler|Kepler]]'s rule of equal areas. It is only an approximation, though a good one for orbits that are nearly round: for Mars the direction is never off by more than about 0.14°.",
          he: "[[person:claudius-ptolemy|תלמי]] הכניס נקודה כזאת בדיוק, *האקוואנט*, למודלים שלו לכוכבי הלכת חמש עשרה מאות קודם לכן (ראו [[term:epicycle|אפיציקל]]). ב־1656 האסטרונום האנגלי סת׳ וורד בנה תאוריה שלמה על המוקד הריק, והתייחס לסיבוב סביבו כאילו הוא אחיד לגמרי. קל הרבה יותר לחשב כך מאשר לפי כלל השטחים השווים של [[person:johannes-kepler|קפלר]]. זה רק קירוב, אבל טוב למסלולים כמעט עגולים: במאדים הכיוון אף פעם לא שגוי ביותר מ־0.14° בערך.",
        },
        {
          en: "You can see a trace of it in the Moon. The Moon spins evenly, once per orbit, so its face keeps pointing almost exactly at the *empty* focus of its orbit, about 42,000 km from the Earth, and not at us. From here it seems to shake its head slowly during the month, and we get to see a little way round its eastern and western edges. Astronomers call this libration.",
          he: "אפשר לראות לזה סימן בירח. הירח סובב סביב עצמו בקצב אחיד, פעם אחת בכל הקפה, ולכן הפנים שלו פונות כמעט בדיוק אל המוקד *הריק* של מסלולו, כ־⁦42,000 km⁩ מכדור הארץ, ולא אלינו. מכאן נדמה שהוא מניד את ראשו לאט במשך החודש, ואנחנו זוכים להציץ קצת מעבר לקצה המזרחי ולקצה המערבי שלו. האסטרונומים קוראים לזה ליברציה.",
        },
      ],
    },
    {
      title: { en: "Whispers, stones and telescopes", he: "לחישות, אבנים וטלסקופים" },
      blocks: [
        {
          en: "Ellipses are used where something has to get from one point to another. In shock wave treatment of kidney stones, a spark under water goes off at one focus of a metal reflector shaped like part of an ellipsoid. The patient is placed so that the stone is at the other. The wave is spread out when it enters the body and strong only where it comes together.",
          he: "משתמשים באליפסות כשמשהו צריך לעבור מנקודה אחת לאחרת. בטיפול באבני כליה בגלי הלם, ניצוץ מתחת למים נוצר במוקד אחד של מחזיר מתכת בצורת חלק של אליפסואיד. את המטופל מניחים כך שהאבן תהיה במוקד השני. הגל מפוזר כשהוא נכנס לגוף, וחזק רק במקום שבו הוא מתאסף.",
        },
        {
          en: "The telescope James Gregory described in 1663 uses both curves. A parabolic mirror brings starlight to its focus. That point is also the first focus of a small elliptical mirror, which passes the light on to its second focus, behind a hole in the large mirror.",
          he: "הטלסקופ שג׳יימס גרגורי תיאר ב־1663 משתמש בשתי העקומות. מראה פרבולית מרכזת את אור הכוכבים במוקד שלה. הנקודה הזאת היא גם המוקד הראשון של מראה אליפטית קטנה, שמעבירה את האור אל המוקד השני שלה, מאחורי חור במראה הגדולה.",
        },
        {
          en: "Whispering galleries are the favourite example, and often a wrong one. The gallery of St Paul's Cathedral in London is round. [[person:john-william-strutt-rayleigh|Lord Rayleigh]] explained that a whisper there clings to the wall and can be heard all the way along it, not only at one special point.",
          he: "גלריות לחישה הן הדוגמה האהובה, ולא פעם דוגמה שגויה. הגלריה של קתדרלת סנט פול בלונדון עגולה. [[person:john-william-strutt-rayleigh|לורד ריילי]] הסביר שלחישה שם נצמדת לקיר ונשמעת לכל אורכו, ולא רק בנקודה מיוחדת אחת.",
        },
        {
          en: "In the old House chamber of the US Capitol, now National Statuary Hall, people do hear each other across the room. The story that John Quincy Adams sat at a focus and listened in on his opponents is unlikely to be true. In his day the hall was notorious for its echoes, its ceiling was later rebuilt, and the echoes now fall in different places.",
          he: "באולם הישן של בית הנבחרים בקפיטול בוושינגטון, שהוא היום אולם הפסלים הלאומי, אנשים אכן שומעים זה את זה מצד לצד. הסיפור שג׳ון קווינסי אדמס ישב במוקד והאזין ליריביו כנראה לא נכון. בימיו האולם היה ידוע לשמצה בהדים שלו, התקרה נבנתה מחדש אחר כך, והיום ההדים נופלים במקומות אחרים.",
        },
      ],
    },
    {
      title: { en: "Kepler's hearth", he: "האח של קפלר" },
      blocks: [
        {
          en: "The points are much older than their name. Around 200 BC Apollonius of Perga proved the equal angles and the constant sum for the ellipse, but gave the points no name of their own. Diocles, at about the same time, proved that a parabolic mirror gathers sunlight at one point. His book is called *On Burning Mirrors*.",
          he: "הנקודות עתיקות בהרבה משמן. בערך ב־200 לפנה״ס אפולוניוס מפרגה הוכיח את הזוויות השוות ואת הסכום הקבוע באליפסה, אבל לא נתן לנקודות שם משלהן. דיוקלס, בערך באותה תקופה, הוכיח שמראה פרבולית מרכזת את אור השמש בנקודה אחת. לספר שלו קוראים *על מראות שורפות*.",
        },
        {
          en: "*Focus* is Latin for hearth or fireplace. Kepler gave the points that name in 1604, in his book on optics. He chose it, he wrote, \"for the sake of light\". He would have said *centres*, since they lie on the axis, but that word was already taken. He also gave the parabola a second focus, infinitely far away, and called it the *blind* focus.",
          he: "המילה הלטינית *focus* פירושה אח, המקום שבו בוערת האש בבית. גם המילה העברית *מוקד* קשורה לאש. קפלר נתן לנקודות את השם הזה ב־1604, בספרו על האופטיקה. הוא בחר בו, כתב, ״למען האור״. הוא היה קורא להן *מרכזים*, כי הן נמצאות על הציר, אבל המילה כבר הייתה תפוסה. הוא גם נתן לפרבולה מוקד שני, רחוק לאינסוף, וקרא לו המוקד *העיוור*.",
        },
        {
          en: "At that time he was not yet thinking of orbits. Five years later he published the orbit of Mars: an ellipse, with the Sun at the point he had named after a fire.",
          he: "באותו זמן הוא עוד לא חשב על מסלולים. חמש שנים אחר כך פרסם את המסלול של מאדים: אליפסה, כשהשמש נמצאת בנקודה שהוא קרא לה על שם האש.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "r_1 + r_2 = 2a",
      text: {
        en: "The distances from any point of the ellipse to its two foci add up to its full length, 2a. This is why all routes from one focus to the other are equally long.",
        he: "סכום המרחקים מכל נקודה על האליפסה אל שני המוקדים שלה שווה לאורכה המלא, 2a. לכן כל הדרכים ממוקד אחד לשני ארוכות באותה מידה.",
      },
    },
    {
      tex: "c = \\sqrt{a^{2} - b^{2}} = e\\,a",
      text: {
        en: "How far each focus is from the centre. Here a is half the length of the ellipse, b half its width and e its eccentricity. With a = 5 and b = 4, c = 3.",
        he: "המרחק של כל מוקד מהמרכז. כאן a הוא מחצית האורך של האליפסה, b מחצית הרוחב ו־e האקסצנטריות. עם ⁦a = 5⁩ ו־⁦b = 4⁩ מקבלים ⁦c = 3⁩.",
      },
    },
    {
      tex: "2c = r_{\\max} - r_{\\min}",
      text: {
        en: "The distance between the foci of an orbit is its greatest distance from the Sun minus its least. For Mars, 249.3 − 206.7 = 42.6 million km.",
        he: "המרחק בין המוקדים של מסלול הוא המרחק הגדול ביותר מהשמש פחות הקטן ביותר. במאדים, ⁦249.3 − 206.7 = 42.6⁩ מיליון ק״מ.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    },
    {
      tex: "y = \\frac{x^{2}}{4f}",
      text: {
        en: "A parabola with its lowest point at the origin. The focus is at height f above it. A dish 2 m wide and 25 cm deep has x = 1 m and y = 0.25 m at its rim, so f = 1 m.",
        he: "פרבולה שהנקודה הנמוכה שלה בראשית. המוקד נמצא בגובה f מעליה. לצלחת ברוחב ⁦2 m⁩ ובעומק ⁦25 cm⁩ יש בשפה ⁦x = 1 m⁩ ו־⁦y = 0.25 m⁩, ולכן ⁦f = 1 m⁩.",
      },
    },
    {
      tex: "f \\approx \\frac{R}{2}",
      text: {
        en: "A mirror shaped like part of a sphere of radius R has no exact focus. Rays close to its axis come together about halfway between the mirror and the centre of the sphere.",
        he: "למראה בצורת חלק של כדור ברדיוס R אין מוקד מדויק. קרניים שקרובות לציר שלה נפגשות בערך באמצע הדרך בין המראה למרכז הכדור.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    },
  ],
  table: {
    title: { en: "How far apart the foci are", he: "המרחק בין המוקדים" },
    intro: {
      en: "Distances in millions of kilometres. The last column is the farthest minus the nearest distance. The Sun's diameter is 1.39 on this scale, so even for Venus, whose orbit is the roundest of the planets, the empty focus lies outside the Sun.",
      he: "המרחקים במיליוני קילומטרים. העמודה האחרונה היא המרחק הרחוק פחות הקרוב. קוטר השמש בסולם הזה הוא 1.39, ולכן אפילו אצל נוגה, שמסלולה העגול ביותר מבין כוכבי הלכת, המוקד הריק נמצא מחוץ לשמש.",
    },
    header: [
      { en: "Orbit", he: "מסלול" },
      { en: "Nearest", he: "הקרוב ביותר" },
      { en: "Farthest", he: "הרחוק ביותר" },
      { en: "Between the foci", he: "בין המוקדים" },
    ],
    rows: [
      [{ en: "Mercury", he: "כוכב חמה" }, "46.0", "69.8", "23.8"],
      [{ en: "Venus", he: "נוגה" }, "107.5", "108.9", "1.46"],
      [{ en: "Earth", he: "כדור הארץ" }, "147.1", "152.1", "5.01"],
      [{ en: "Mars", he: "מאדים" }, "206.7", "249.3", "42.6"],
      [{ en: "Jupiter", he: "צדק" }, "740.6", "816.4", "75.8"],
      [{ en: "Saturn", he: "שבתאי" }, "1357.6", "1506.5", "149"],
      [{ en: "Uranus", he: "אורנוס" }, "2732.7", "3001.4", "269"],
      [{ en: "Neptune", he: "נפטון" }, "4471.1", "4558.9", "87.8"],
      [{ en: "Halley's comet", he: "השביט של האלי" }, "86.0", "5280", "5190"],
      [{ en: "Moon, round the Earth", he: "הירח, סביב כדור הארץ" }, "0.363", "0.406", "0.042"],
    ],
  },
  timeline: [
    {
      year: { en: "About 200 BC", he: "בערך 200 לפנה״ס" },
      title: { en: "The points before the name", he: "הנקודות לפני השם" },
      text: {
        en: "In Book III of his *Conics*, Apollonius of Perga proves that lines to the two points make equal angles with the ellipse and have a constant sum. He does not mention the focus of the parabola.",
        he: "בספר השלישי של *חתכי החרוט* אפולוניוס מפרגה מוכיח שהקווים אל שתי הנקודות יוצרים זוויות שוות עם האליפסה ושהסכום שלהם קבוע. את המוקד של הפרבולה הוא לא מזכיר.",
      },
    },
    {
      year: { en: "Early 2nd century BC", he: "תחילת המאה ה־2 לפנה״ס" },
      title: { en: "A mirror that burns at a point", he: "מראה ששורפת בנקודה" },
      text: {
        en: "Diocles proves the focal property of the parabola in *On Burning Mirrors*. The Greek text is lost. An Arabic translation found in Mashhad, Iran, was published in 1976.",
        he: "דיוקלס מוכיח את תכונת המוקד של הפרבולה ב*על מראות שורפות*. הטקסט היווני אבד. תרגום ערבי שנמצא במשהד שבאיראן פורסם ב־1976.",
      },
    },
    {
      year: "1604",
      title: { en: "Kepler names the focus", he: "קפלר נותן למוקד את שמו" },
      text: {
        en: "In his *Optics*, [[person:johannes-kepler|Kepler]] treats the circle, ellipse, parabola and hyperbola as one family and calls their special points foci.",
        he: "ב*אופטיקה* שלו [[person:johannes-kepler|קפלר]] מתייחס למעגל, לאליפסה, לפרבולה ולהיפרבולה כמשפחה אחת, וקורא לנקודות המיוחדות שלהן מוקדים.",
      },
    },
    {
      year: "1609",
      title: { en: "The Sun at a focus", he: "השמש במוקד" },
      text: {
        en: "Kepler's *Astronomia nova* gives Mars an elliptical orbit with the Sun at one focus. He later extends this to the other planets.",
        he: "ב־*Astronomia nova* קפלר נותן למאדים מסלול אליפטי עם השמש באחד המוקדים. אחר כך הוא מרחיב זאת לשאר כוכבי הלכת.",
      },
    },
    {
      year: "1656",
      title: { en: "A theory of the empty focus", he: "תאוריה של המוקד הריק" },
      text: {
        en: "Seth Ward's *Astronomia geometrica* has the planets turn evenly about the focus where the Sun is not.",
        he: "ב־*Astronomia geometrica* של סת׳ וורד כוכבי הלכת סובבים בקצב אחיד סביב המוקד שהשמש לא נמצאת בו.",
      },
    },
    {
      year: "1663",
      title: { en: "Two mirrors, shared focus", he: "שתי מראות, מוקד משותף" },
      text: {
        en: "James Gregory publishes a telescope with a parabolic and an elliptical mirror. The opticians of the day cannot make the mirrors, and the first one is built about ten years later.",
        he: "ג׳יימס גרגורי מפרסם תכנון של טלסקופ עם מראה פרבולית ומראה אליפטית. האופטיקאים של אותם ימים לא מצליחים לייצר את המראות, והראשון נבנה כעשר שנים אחר כך.",
      },
    },
    {
      year: "1687",
      title: { en: "The law behind the focus", he: "החוק שמאחורי המוקד" },
      text: {
        en: "In the *Principia* [[person:isaac-newton|Newton]] shows that motion on an ellipse around a focus requires a force that falls as the square of the distance. His proof uses the empty focus as well.",
        he: "ב*פרינקיפיה* [[person:isaac-newton|ניוטון]] מראה שתנועה על אליפסה סביב מוקד דורשת כוח שנחלש עם ריבוע המרחק. ההוכחה שלו משתמשת גם במוקד הריק.",
      },
    },
    {
      year: "1980",
      title: { en: "Stones broken without surgery", he: "אבנים נשברות בלי ניתוח" },
      text: {
        en: "On 7 February the first patient has a kidney stone broken up by focused shock waves from outside the body, in Germany.",
        he: "ב־7 בפברואר, בגרמניה, מרסקים לראשונה אבן כליה של מטופל בגלי הלם ממוקדים מחוץ לגוף.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the focus of an ellipse in simple terms?", he: "מהו מוקד של אליפסה במילים פשוטות?" },
      answer: {
        en: "One of two points inside it on the long axis. Add the distances from any point of the ellipse to both, and the total is always the same. Light from one of them bounces off the ellipse to the other.",
        he: "אחת משתי נקודות בתוכה, על הציר הארוך. חברו את המרחקים מנקודה כלשהי על האליפסה אל שתיהן, והסכום תמיד זהה. אור שיוצא מאחת מהן מוחזר מהאליפסה אל השנייה.",
      },
    },
    {
      question: {
        en: "What is at the other focus of the Earth's orbit?",
        he: "מה יש במוקד השני של מסלול כדור הארץ?",
      },
      answer: {
        en: "Nothing. It is an empty point about 5 million km from the Sun's centre, less than four times the Sun's diameter. It has no pull and nothing marks it.",
        he: "כלום. זו נקודה ריקה כ־5 מיליון ק״מ ממרכז השמש, פחות מארבעה קטרים של השמש. היא לא מושכת ושום דבר לא מסמן אותה.",
      },
    },
    {
      question: { en: "How do you find the foci of an ellipse?", he: "איך מוצאים את המוקדים של אליפסה?" },
      answer: {
        en: "Take half the length, a, and half the width, b. Each focus is $\\sqrt{a^2 - b^2}$ from the centre along the long axis. With a compass, open it to a, put the point at one end of the short axis and mark where the arc crosses the long axis.",
        he: "קחו את מחצית האורך, a, ואת מחצית הרוחב, b. כל מוקד נמצא במרחק $\\sqrt{a^2 - b^2}$ מהמרכז, לאורך הציר הארוך. ועם מחוגה: פתחו אותה לאורך a, הציבו את החוד בקצה הציר הקצר, וסמנו היכן הקשת חוצה את הציר הארוך.",
      },
    },
    {
      question: {
        en: "What is the difference between focus and focal length?",
        he: "מה ההבדל בין מוקד לאורך מוקד?",
      },
      answer: {
        en: "The focus is a point, where parallel light comes together. The focal length is a distance, from the lens or mirror to that point.",
        he: "המוקד הוא נקודה, המקום שבו אור מקביל מתאסף. אורך המוקד הוא מרחק, מהעדשה או מהמראה אל הנקודה הזאת.",
      },
    },
    {
      question: { en: "Is it foci or focuses?", he: "איך אומרים מוקדים באנגלית?" },
      answer: {
        en: "Both are correct as plurals of the noun. In mathematics and astronomy *foci* is usual.",
        he: "גם ⁦foci⁩ וגם ⁦focuses⁩ נכונים כצורת הרבים של ⁦focus⁩. במתמטיקה ובאסטרונומיה מקובל ⁦foci⁩.",
      },
    },
    {
      question: { en: "Does a circle have a focus?", he: "האם למעגל יש מוקד?" },
      answer: {
        en: "Yes, its centre. The two foci of an ellipse move together as it gets rounder, and in a circle they coincide. Light from the centre bounces straight back to it.",
        he: "כן, המרכז שלו. שני המוקדים של אליפסה מתקרבים ככל שהיא עגולה יותר, ובמעגל הם מתלכדים. אור שיוצא מהמרכז חוזר ישר אליו.",
      },
    },
  ],
  related: [
    "ellipse",
    "eccentricity",
    "semi-major-axis",
    "parabola",
    "focal-length",
    "inverse-square-law",
    "epicycle",
    "telescope",
  ],
  links: [
    {
      url: "https://tll-open.badw.de/en/002334738/002334738.pdf",
      label: {
        en: "Kepler's Optics of 1604 in Latin, with the passage that names the foci",
        he: "האופטיקה של קפלר מ־1604 בלטינית, עם הקטע שנותן למוקדים את שמם",
      },
      publisher: "Bavarian Academy of Sciences",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/f/",
      label: {
        en: "Earliest known uses of mathematical words: focus",
        he: "השימושים המוקדמים הידועים במונחים מתמטיים: מוקד",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.daviddarling.info/encyclopedia/F/focus.html",
      label: { en: "Where the word focus comes from", he: "מאיפה באה המילה ⁦focus⁩" },
      publisher: "David Darling's encyclopedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Apollonius.pdf",
      label: { en: "Apollonius, with his results on the foci", he: "אפולוניוס, עם התוצאות שלו על המוקדים" },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Diocles/",
      label: { en: "Diocles and his book on burning mirrors", he: "דיוקלס והספר שלו על מראות שורפות" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kepler/",
      label: { en: "Johannes Kepler and the orbit of Mars", he: "יוהנס קפלר והמסלול של מאדים" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookI-III",
      label: {
        en: "Newton's Principia in English: motion about a focus",
        he: "הפרינקיפיה של ניוטון באנגלית: תנועה סביב מוקד",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookI-II",
      label: {
        en: "Newton's Principia in English: motion about the centre",
        he: "הפרינקיפיה של ניוטון באנגלית: תנועה סביב המרכז",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://lindahall.org/about/news/scientist-of-the-day/seth-ward",
      label: { en: "Seth Ward and the empty focus", he: "סת׳ וורד והמוקד הריק" },
      publisher: "Linda Hall Library",
    },
    {
      url: "https://arxiv.org/abs/0904.3515",
      label: {
        en: "Why a moon keeps its face towards the empty focus",
        he: "למה ירח מפנה את פניו אל המוקד הריק",
      },
      publisher: "arXiv",
    },
    {
      url: "https://svs.gsfc.nasa.gov/5195",
      label: { en: "The Moon's libration in longitude", he: "הליברציה של הירח לאורך" },
      publisher: "NASA",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Gregory/",
      label: { en: "James Gregory and his telescope", he: "ג׳יימס גרגורי והטלסקופ שלו" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gregorian_telescope",
      label: { en: "The Gregorian telescope and its two mirrors", he: "הטלסקופ הגרגוריאני ושתי המראות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://patents.google.com/patent/US4570634A/en",
      label: {
        en: "A reflector for shock waves, with the spark at one focus and the stone at the other",
        he: "מחזיר לגלי הלם, עם הניצוץ במוקד אחד והאבן בשני",
      },
      publisher: "Google Patents",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10002114",
      label: {
        en: "History of shock wave treatment of kidney stones",
        he: "ההיסטוריה של הטיפול באבני כליה בגלי הלם",
      },
      publisher: "PubMed Central",
    },
    {
      url: "https://en.wikipedia.org/wiki/Whispering-gallery_wave",
      label: {
        en: "How a whisper travels round St Paul's Cathedral",
        he: "איך לחישה נעה סביב קתדרלת סנט פול",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections",
      label: {
        en: "Conic sections, their reflections and the story about Adams",
        he: "חתכי חרוט, ההחזרות בהם והסיפור על אדמס",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://www.aoc.gov/explore-capitol-campus/buildings-grounds/capitol-building/house-wing/statuary-hall",
      label: { en: "National Statuary Hall and its echoes", he: "אולם הפסלים הלאומי וההדים שלו" },
      publisher: "Architect of the Capitol",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: {
        en: "Nearest and farthest distances of the planets and the Moon",
        he: "המרחקים הקרובים והרחוקים של כוכבי הלכת והירח",
      },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html",
      label: { en: "Orbits of comets, with Halley's", he: "מסלולים של שביטים, ובהם השביט של האלי" },
      publisher: "NASA",
    },
  ],
};
