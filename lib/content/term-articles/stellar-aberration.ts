import type { TermArticle } from "./types";

export const stellarAberration: TermArticle = {
  seo: {
    title: { en: "Stellar Aberration: Why Moving Observers See Stars Shift", he: "אברציית הכוכבים: למה צופה נע רואה את הכוכבים מוסטים" },
    description: {
      en: "Every star circles its true place once a year by up to 20.5 seconds of arc. Tilt a moving telescope, follow a star, and see why this is not parallax.",
      he: "כל כוכב מקיף פעם בשנה את מקומו האמיתי, במרחק של עד 20.5 שניות קשת. הטו טלסקופ נע, עקבו אחרי כוכב, וראו למה זו לא פרלקסה.",
    },
  },
  definition: [
    {
      en: "Stellar aberration is a small shift in the direction in which a star is seen, caused by the motion of the observer. A star always appears displaced towards the point the observer is moving to. For the Earth on its way round the Sun the shift is at most 20.5 seconds of arc, and in the course of a year it draws a small ellipse on the sky.",
      he: "אברציית הכוכבים היא הסטה קטנה בכיוון שבו רואים כוכב, שנגרמת מתנועת הצופה. הכוכב נראה תמיד מוסט אל הנקודה שאליה הצופה נע. אצל כדור הארץ, בדרכו סביב השמש, ההסטה היא לכל היותר 20.5 שניות קשת, ובמשך שנה היא מציירת בשמיים אליפסה קטנה.",
    },
    {
      en: "Rain gives the idea. It falls straight down on someone who stands still, and slants into the face of someone who runs, so the runner tilts the umbrella forward. Light is far faster than rain, but not infinitely fast. While it comes down the tube of a telescope, the Earth carries the telescope along.",
      he: "גשם ממחיש את הרעיון. הוא יורד ישר למטה על מי שעומד, ומכה באלכסון בפניו של מי שרץ, ולכן הרץ מטה את המטרייה קדימה. האור מהיר בהרבה מהגשם, אבל לא מהיר עד אין סוף. בזמן שהוא יורד בצינור של טלסקופ, כדור הארץ נושא את הטלסקופ הלאה.",
    },
    {
      en: "To keep the light in the middle of the tube, the telescope has to lean in the direction of its motion. The star then seems to stand where the tube points.",
      he: "כדי שהאור יישאר באמצע הצינור, הטלסקופ צריך לנטות בכיוון תנועתו. ואז נדמה שהכוכב עומד במקום שאליו הצינור מצביע.",
    },
    {
      scene: "TiltedTelescopeScene",
      caption: {
        en: "A moving telescope has to lean forward to catch the light. Light from a star overhead falls through the tube while the tube moves on. Find the tilt that brings it to the eyepiece, then look at the same event from the telescope. The speeds are vastly exaggerated.",
        he: "טלסקופ נע צריך לנטות קדימה כדי לתפוס את האור. אור מכוכב שנמצא ממעל יורד בצינור בזמן שהצינור מתקדם. מצאו את ההטיה שמביאה אותו אל העינית, ואחר כך הסתכלו על אותו אירוע מהטלסקופ. המהירויות מוגזמות מאוד.",
      },
    },
    {
      en: "The tilt depends on one ratio, the speed of the observer divided by the [[term:speed-of-light|speed of light]]. For the Earth this is 29.8 km/s over 300,000 km/s, a ten-thousandth. As an angle it is 20.5″, about the width of a small coin seen from 200 metres.",
      he: "ההטיה תלויה ביחס אחד, מהירות הצופה חלקי [[term:speed-of-light|מהירות האור]]. אצל כדור הארץ אלה ⁦29.8 km/s⁩ חלקי ⁦300,000 km/s⁩, חלק אחד מעשרת אלפים. כזווית זה ⁦20.5″⁩, בערך רוחבו של מטבע קטן ממרחק של 200 מטר.",
    },
  ],
  sections: [
    {
      title: { en: "The path of a star through the year", he: "המסלול של כוכב לאורך השנה" },
      blocks: [
        {
          en: "If the Earth always moved the same way, the shift would be constant and nobody would notice it. But its direction of motion turns through a full circle in a year, and the shift turns with it. A star near the pole of the ecliptic, square to the plane of the Earth's orbit, goes round a circle. A star in that plane swings to and fro along a line. All others trace ellipses, and all of them, near or far, have the same half-length of 20.5″.",
          he: "אילו כדור הארץ נע תמיד באותו כיוון, ההסטה הייתה קבועה ואיש לא היה מבחין בה. אבל כיוון התנועה שלו משלים סיבוב מלא בשנה, וההסטה מסתובבת איתו. כוכב ליד קוטב המלקה, בניצב למישור המסלול של כדור הארץ, נע במעגל. כוכב במישור הזה מתנודד הלוך ושוב לאורך קו. כל האחרים מתארים אליפסות, ואצל כולם, קרובים ורחוקים, מחצית האורך זהה: ⁦20.5″⁩.",
        },
        {
          scene: "AberrationYearScene",
          caption: {
            en: "One year of a star's shift, with parallax for comparison. The drawing is the path on the sky, the graph the shift to the north month by month. Parallax, enlarged ten times, runs a quarter of a year out of step. Choose Eltanin to see what Bradley saw.",
            he: "שנה אחת בהסטה של כוכב, ולצידה הפרלקסה להשוואה. הציור הוא המסלול בשמיים, והגרף הוא ההסטה צפונה חודש אחר חודש. הפרלקסה, בהגדלה של פי עשרה, אינה מתואמת איתה: יש ביניהן פער של רבע שנה. בחרו באלתנין כדי לראות מה ראה ברדלי.",
          },
        },
        {
          en: "Eltanin, in the constellation Draco, is farthest south in March and farthest north in September. As seen against the sky there, the Earth is moving south in March and north in September, and the star is always shifted the way the Earth is going.",
          he: "אלתנין, בקבוצת דרקון, נמצא הכי דרומה במרץ והכי צפונה בספטמבר. ביחס לשמיים באזור הזה, כדור הארץ נע דרומה במרץ וצפונה בספטמבר, והכוכב מוסט תמיד לכיוון שאליו כדור הארץ נע.",
        },
      ],
    },
    {
      title: { en: "Aberration is not parallax", he: "אברציה אינה פרלקסה" },
      blocks: [
        {
          en: "Both make stars move in yearly ellipses, and the two are easily mixed up. Parallax comes from the **place** of the Earth: from the two ends of its orbit a near star is seen against a different background. Aberration comes from the **speed** of the Earth.",
          he: "שתיהן גורמות לכוכבים לנוע באליפסות שנתיות, וקל להתבלבל ביניהן. הפרלקסה באה מ**המקום** של כדור הארץ: משני קצות המסלול שלו רואים כוכב קרוב על רקע שונה. האברציה באה מ**המהירות** של כדור הארץ.",
        },
        {
          en: "Three signs tell them apart. Parallax is different for every star and shrinks with distance; aberration is the same for all stars in one part of the sky. Parallax is small: even for Proxima Centauri, the nearest star after the Sun, it is only 0.77″. And the two are out of step by three months, because the velocity of the Earth is at right angles to its position.",
          he: "שלושה סימנים מבדילים ביניהן. הפרלקסה שונה מכוכב לכוכב וקטנה עם המרחק; האברציה זהה לכל הכוכבים באותו אזור בשמיים. הפרלקסה קטנה: אפילו אצל פרוקסימה קנטאורי, הכוכב הקרוב ביותר אחרי השמש, היא רק ⁦0.77″⁩. ויש ביניהן פער של שלושה חודשים, כי המהירות של כדור הארץ ניצבת למקום שלו.",
        },
      ],
    },
    {
      title: { en: "How Bradley found it", he: "איך ברדלי מצא אותה" },
      blocks: [
        {
          en: "In December 1725 Samuel Molyneux and James Bradley began to watch Eltanin from Molyneux's house at Kew, near London, with a telescope fixed to a chimney. They were looking for parallax, the proof that the Earth goes round the Sun. The star did move, by nearly 40″ in all, but at the wrong time of the year.",
          he: "בדצמבר 1725 התחילו סמואל מולינו וג׳יימס ברדלי לעקוב אחרי אלתנין מביתו של מולינו בקיו, ליד לונדון, בטלסקופ שהיה מקובע לארובה. הם חיפשו פרלקסה, ההוכחה שכדור הארץ מקיף את השמש. הכוכב באמת זז, כמעט ⁦40″⁩ בסך הכול, אבל בזמן הלא נכון של השנה.",
        },
        {
          en: "In August 1727 Bradley began again at Wanstead with a new instrument that reached many more stars. He tried several explanations and gave them up, among them a nodding of the Earth's axis. In the autumn of 1728 he found the right one: light takes time, and the observer moves. His account was read to the Royal Society in January 1729.",
          he: "באוגוסט 1727 התחיל ברדלי מחדש בוונסטד, עם מכשיר חדש שהגיע להרבה יותר כוכבים. הוא ניסה כמה הסברים וזנח אותם, ובהם ניעה של ציר כדור הארץ. בסתיו 1728 מצא את ההסבר הנכון: לאור דרוש זמן, והצופה נע. הדיווח שלו הוקרא בחברה המלכותית בינואר 1729.",
        },
        {
          en: "A well-known story says that he understood it on a boat on the Thames, when he saw the vane at the masthead swing each time the boat turned. His own account does not mention it. What he did state was a result nobody had planned: from the size of the shift, light needs 8 minutes and 12 seconds from the Sun to the Earth. The modern value is 8 minutes and 19 seconds.",
          he: "סיפור ידוע אומר שהוא הבין זאת על סירה בתמזה, כשראה את שבשבת הרוח שבראש התורן זזה בכל פעם שהסירה פנתה. בדיווח שלו עצמו זה לא מוזכר. מה שהוא כן כתב הוא תוצאה שאיש לא תכנן: לפי גודל ההסטה, לאור דרושות 8 דקות ו־12 שניות מהשמש לכדור הארץ. הערך המודרני הוא 8 דקות ו־19 שניות.",
        },
        {
          en: "He had also found the first direct evidence that the Earth moves. The parallax that he had looked for was too small for him, and was first measured by Friedrich Bessel in 1838.",
          he: "הוא גם מצא את הראיה הישירה הראשונה לכך שכדור הארץ נע. הפרלקסה שחיפש הייתה קטנה מכדי שיוכל לראות אותה, ואת הראשונה מדד פרידריך בסל ב־1838.",
        },
      ],
    },
    {
      title: { en: "Why it matters for relativity", he: "למה זה חשוב לתורת היחסות" },
      blocks: [
        {
          en: "In the nineteenth century light was taken for a wave in the [[term:aether-luminiferous|aether]], and aberration said something about it. If the Earth dragged the aether along, the light would be carried with the telescope and no tilt would be needed. So the aether had to be at rest. Then the Earth should feel an aether wind, and the [[term:michelson-morley-experiment|Michelson–Morley experiment]] found none.",
          he: "במאה ה־19 ראו באור גל ב[[term:aether-luminiferous|אתר]], והאברציה סיפרה עליו משהו. אילו כדור הארץ היה סוחף איתו את האתר, האור היה נישא עם הטלסקופ ולא היה צורך בהטיה. לכן האתר היה חייב לנוח. אבל אז כדור הארץ אמור להרגיש רוח אתר, ו[[term:michelson-morley-experiment|ניסוי מייקלסון–מורלי]] לא מצא אותה.",
        },
        {
          en: "[[person:albert-einstein|Einstein]] solved the puzzle in his paper of 1905 with a formula for aberration that needs no aether. Only the relative motion of two observers counts: the formula says from which direction each of them sees the same light come. In the frame of the telescope the light still moves at exactly $c$, but its direction is different. The sine of the tilt is $v/c$, where the old reasoning gave the tangent. For the Earth the two differ by about a ten-millionth of a second of arc.",
          he: "[[person:albert-einstein|איינשטיין]] פתר את החידה במאמרו מ־1905, עם נוסחה לאברציה שלא זקוקה לאתר. רק התנועה היחסית של שני צופים קובעת: הנוסחה אומרת מאיזה כיוון כל אחד מהם רואה את אותו אור מגיע. במערכת של הטלסקופ האור עדיין נע בדיוק במהירות $c$, אבל הכיוון שלו שונה. הסינוס של זווית ההטיה הוא $v/c$, ואילו החישוב הישן נתן את הטנגנס. אצל כדור הארץ ההבדל בין השניים הוא בערך עשירית המיליונית של שניית קשת.",
        },
        {
          en: "At high speed the effect is dramatic. A traveller at half the speed of light would see the stars that were square to the path crowd forward by 30°. The same formula makes fast particles throw their light ahead in a narrow beam, which is called [[term:relativistic-beaming|relativistic beaming]].",
          he: "במהירות גבוהה האפקט דרמטי. נוסע בחצי ממהירות האור היה רואה את הכוכבים שבניצב למסלולו מצטופפים קדימה ב־30°. אותה נוסחה גורמת לחלקיקים מהירים להטיל את האור שלהם קדימה באלומה צרה, תופעה שנקראת [[term:relativistic-beaming|מיקוד יחסותי]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\kappa = \\frac{v}{c} \\approx 9.94 \\times 10^{-5}\\ \\text{rad} = 20.5''",
      text: {
        en: "The constant of aberration: the Earth's mean orbital speed divided by the speed of light, as an angle.",
        he: "קבוע האברציה: המהירות הממוצעת של כדור הארץ במסלולו חלקי מהירות האור, כזווית.",
      },
      topic: { branchSlug: "relativity", topicSlug: "michelson-morley" },
    },
    {
      tex: "\\sin\\alpha = \\frac{v}{c}",
      text: {
        en: "Tilt of a telescope that moves at v, for a star at right angles to the motion in the star's own frame. Exact in special relativity.",
        he: "ההטיה של טלסקופ שנע במהירות v, לכוכב שנמצא בזווית ישרה לתנועה במערכת של הכוכב עצמו. מדויק בתורת היחסות הפרטית.",
      },
    },
    {
      tex: "\\cos\\theta' = \\frac{\\cos\\theta + v/c}{1 + (v/c)\\cos\\theta}",
      text: {
        en: "The general rule. θ is the angle between the star and the direction of motion for an observer at rest, θ′ for the moving one. θ′ is always smaller, so stars crowd towards the front.",
        he: "הכלל הכללי. θ היא הזווית בין הכוכב לכיוון התנועה אצל צופה נח, ו־θ′ אצל הצופה הנע. θ′ תמיד קטנה יותר, ולכן הכוכבים מצטופפים לפנים.",
      },
      topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
    },
    {
      tex: "\\kappa \\quad\\text{and}\\quad \\kappa\\,\\sin b",
      text: {
        en: "The two half-axes of the yearly ellipse for a star at the angle b from the plane of the Earth's orbit.",
        he: "שני חצאי הצירים של האליפסה השנתית, לכוכב בזווית b ממישור המסלול של כדור הארץ.",
      },
    },
  ],
  table: {
    title: { en: "Which motion shifts the stars by how much", he: "איזו תנועה מסיטה את הכוכבים, ובכמה" },
    intro: {
      en: "The largest shift for each motion, worked out as v/c. The last two are nearly constant. They cannot be seen as a yearly movement, because they displace every star in the same way all the time.",
      he: "ההסטה הגדולה ביותר בכל תנועה, מחושבת כ־v/c. שתי האחרונות כמעט קבועות. אי אפשר לראות אותן כתנועה שנתית, כי הן מסיטות כל כוכב באותה דרך כל הזמן.",
    },
    header: [
      { en: "Motion of the observer", he: "תנועת הצופה" },
      { en: "Speed (km/s)", he: "מהירות (⁦km/s⁩)" },
      { en: "Largest shift", he: "ההסטה הגדולה ביותר" },
      { en: "Repeats", he: "חוזרת" },
    ],
    rows: [
      [{ en: "Turning of the Earth, at the equator", he: "סיבוב כדור הארץ, בקו המשווה" }, "0.465", "0.32″", { en: "Every day", he: "כל יום" }],
      [{ en: "The Moon's motion round the Earth", he: "תנועת הירח סביב כדור הארץ" }, "1.02", "0.70″", { en: "Every month, for an observer on the Moon", he: "כל חודש, לצופה על הירח" }],
      [{ en: "A satellite in low orbit", he: "לוויין במסלול נמוך" }, "7.7", "5.3″", { en: "About every 90 minutes", he: "בערך כל 90 דקות" }],
      [{ en: "The Earth round the Sun", he: "כדור הארץ סביב השמש" }, "29.8", "20.5″", { en: "Every year", he: "כל שנה" }],
      [{ en: "The Sun round the centre of the Galaxy", he: "השמש סביב מרכז הגלקסיה" }, "230", { en: "about 160″", he: "בערך ⁦160″⁩" }, { en: "About every 225 million years", he: "בערך כל 225 מיליון שנה" }],
      [{ en: "The Sun relative to the cosmic microwave background", he: "השמש ביחס לקרינת הרקע הקוסמית" }, "370", { en: "about 250″", he: "בערך ⁦250″⁩" }, { en: "Constant", he: "קבועה" }],
    ],
  },
  timeline: [
    {
      year: "1674–1680",
      title: { en: "Shifts without a cause", he: "הסטות בלי הסבר" },
      text: {
        en: "[[person:robert-hooke|Robert Hooke]] publishes a seasonal shift of Eltanin, and Jean Picard one of the Pole Star. Picard's does not fit parallax.",
        he: "[[person:robert-hooke|רוברט הוק]] מפרסם הסטה עונתית של אלתנין, וז׳אן פיקאר הסטה של כוכב הצפון. זו של פיקאר לא מתאימה לפרלקסה.",
      },
    },
    {
      year: "1725",
      title: { en: "Eltanin watched", he: "עוקבים אחרי אלתנין" },
      text: {
        en: "In December Molyneux and Bradley start their observations at Kew.",
        he: "בדצמבר מתחילים מולינו וברדלי את התצפיות שלהם בקיו.",
      },
    },
    {
      year: "1727–1728",
      title: { en: "The explanation", he: "ההסבר" },
      text: {
        en: "Bradley follows many stars at Wanstead and finds that the shift comes from the speed of light together with the motion of the Earth.",
        he: "ברדלי עוקב אחרי כוכבים רבים בוונסטד, ומוצא שההסטה באה ממהירות האור יחד עם תנועת כדור הארץ.",
      },
    },
    {
      year: "1871",
      title: { en: "A telescope full of water", he: "טלסקופ מלא מים" },
      text: {
        en: "George Airy fills his telescope with water, in which light is slower. The angle stays the same, against the simple picture of falling light.",
        he: "ג׳ורג׳ איירי ממלא את הטלסקופ שלו במים, שבהם האור איטי יותר. הזווית נשארת זהה, בניגוד לתמונה הפשוטה של אור שיורד.",
      },
    },
    {
      year: "1905",
      title: { en: "Aberration in relativity", he: "האברציה בתורת היחסות" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives the exact law from his two postulates.",
        he: "[[person:albert-einstein|איינשטיין]] מפתח את החוק המדויק משתי הנחות היסוד שלו.",
      },
    },
    {
      year: "2020",
      title: { en: "The Sun's own curve", he: "העיקול של השמש עצמה" },
      text: {
        en: "The Gaia satellite finds that the pattern of distant quasars changes by 5 millionths of a second of arc per year, because the Sun's path round the Galaxy bends.",
        he: "הלוויין גאיה מגלה שהתבנית של קוואזרים רחוקים משתנה ב־5 מיליוניות של שניית קשת בשנה, כי מסלולה של השמש סביב הגלקסיה מתעקל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is stellar aberration in simple words?", he: "מהי אברציית הכוכבים במילים פשוטות?" },
      answer: {
        en: "Stars seem to stand a little farther forward, in the direction in which we move, just as rain seems to come from the front when we run.",
        he: "נדמה שהכוכבים עומדים מעט קדימה יותר, בכיוון שאליו אנחנו נעים, כמו שנדמה שהגשם בא מלפנים כשרצים.",
      },
    },
    {
      question: { en: "What is the difference between aberration and parallax?", he: "מה ההבדל בין אברציה לפרלקסה?" },
      answer: {
        en: "Parallax depends on where the Earth is and on how far away the star is. Aberration depends on how fast the Earth moves, and is the same for near and distant stars. It is also at least 26 times larger.",
        he: "הפרלקסה תלויה במקום שבו כדור הארץ נמצא ובמרחק של הכוכב. האברציה תלויה במהירות שבה כדור הארץ נע, והיא זהה לכוכבים קרובים ורחוקים. היא גם גדולה לפחות פי 26.",
      },
    },
    {
      question: { en: "Does aberration depend on the motion of the star?", he: "האם האברציה תלויה בתנועת הכוכב?" },
      answer: {
        en: "No. Two stars that circle each other move at different speeds, yet they show the same yearly shift. Only the change in the observer's motion can be seen. The star's own motion changes its place on the sky in other ways.",
        he: "לא. שני כוכבים שמקיפים זה את זה נעים במהירויות שונות, ובכל זאת מראים אותה הסטה שנתית. אפשר להבחין רק בשינוי בתנועת הצופה. התנועה של הכוכב עצמו משנה את מקומו בשמיים בדרכים אחרות.",
      },
    },
    {
      question: { en: "Can I see it with a telescope?", he: "אפשר לראות אותה בטלסקופ?" },
      answer: {
        en: "Not by looking, because all stars in the field shift together. It shows in measured positions, and every observatory and star tracker on a spacecraft has to correct for it.",
        he: "לא במבט, כי כל הכוכבים בשדה הראייה מוסטים יחד. היא מתגלה במדידות של מיקום, וכל מצפה כוכבים וכל עוקב כוכבים בחללית חייבים לתקן אותה.",
      },
    },
  ],
  related: [
    "speed-of-light",
    "aether-luminiferous",
    "michelson-morley-experiment",
    "relativistic-beaming",
    "velocity-addition-relativistic",
    "lorentz-transformation",
    "telescope",
    "relativistic-doppler",
  ],
  links: [
    { url: "https://en.wikipedia.org/wiki/Aberration_(astronomy)", label: { en: "Aberration in astronomy, with Bradley's measurements", he: "אברציה באסטרונומיה, עם המדידות של ברדלי" }, publisher: "Wikipedia" },
    { url: "https://mathshistory.st-andrews.ac.uk/DSB/Bradley.pdf", label: { en: "James Bradley, from the Dictionary of Scientific Biography", he: "ג׳יימס ברדלי, מתוך המילון לביוגרפיות של מדענים" }, publisher: "University of St Andrews" },
    { url: "https://en.wikipedia.org/wiki/James_Bradley", label: { en: "James Bradley", he: "ג׳יימס ברדלי" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Gamma_Draconis", label: { en: "Eltanin (Gamma Draconis)", he: "אלתנין (גמא דרקוניס)" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/61_Cygni", label: { en: "61 Cygni, whose parallax Bessel measured in 1838", he: "61 בקבוצת ברבור, שבסל מדד את הפרלקסה שלו ב־1838" }, publisher: "Wikipedia" },
    { url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/", label: { en: "Einstein's paper of 1905 in English, section 7", he: "המאמר של איינשטיין מ־1905 באנגלית, סעיף 7" }, publisher: "Fourmilab" },
    { url: "https://arxiv.org/abs/2012.02036", label: { en: "Gaia: acceleration of the Solar System", he: "גאיה: התאוצה של מערכת השמש" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Cosmic_microwave_background", label: { en: "Cosmic microwave background, with the Sun's motion relative to it", he: "קרינת הרקע הקוסמית, עם תנועת השמש ביחס אליה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Galactic_year", label: { en: "Galactic year and the Sun's orbital speed", he: "השנה הגלקטית והמהירות של השמש במסלולה" }, publisher: "Wikipedia" },
  ],
};
