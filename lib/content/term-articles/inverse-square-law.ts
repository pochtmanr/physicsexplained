import type { TermArticle } from "./types";

export const inverseSquareLaw: TermArticle = {
  seo: {
    title: {
      en: "Inverse-Square Law: What It Is and Why It Is Squared",
      he: "חוק הריבוע ההפוך: מהו, ולמה דווקא ריבוע",
    },
    description: {
      en: "Double the distance and a quarter is left. See why light, gravity and electric force thin out with the square of distance, and where the law stops working.",
      he: "הכפילו את המרחק ויישאר רבע. ראו למה אור, כבידה וכוח חשמלי נחלשים עם ריבוע המרחק, ואיפה החוק מפסיק לעבוד.",
    },
  },
  definition: [
    {
      en: "The inverse-square law says that a strength falls with the square of the distance from its source. Twice as far away it is a quarter as strong, three times as far a ninth, ten times as far a hundredth.",
      he: "חוק הריבוע ההפוך אומר שעוצמה נחלשת עם ריבוע המרחק מהמקור שלה. במרחק כפול היא רבע ממה שהייתה, במרחק פי שלושה תשיעית, ובמרחק פי עשרה מאית.",
    },
    {
      en: "Light from a small lamp, sound in open air, the pull of a planet and the force between two electric charges all follow it. They have little else in common. What they share is geometry: each spreads evenly in all directions through space that has three dimensions.",
      he: "האור של מנורה קטנה, קול באוויר הפתוח, המשיכה של כוכב לכת והכוח בין שני מטענים חשמליים מצייתים לו כולם. חוץ מזה אין להם הרבה במשותף. מה שמשותף להם הוא הגאומטריה: כל אחד מהם מתפשט באופן אחיד לכל הכיוונים, במרחב שיש לו שלושה ממדים.",
    },
    {
      en: "The square comes from area. Let light from a small lamp pass a square hole one metre away. Two metres away the patch of light is twice as wide and also twice as high, so it covers four times the area. No light was added on the way, so each part of the patch gets a quarter of what it had.",
      he: "הריבוע בא מהשטח. תנו לאור של מנורה קטנה לעבור דרך חור ריבועי במרחק מטר. במרחק שני מטרים כתם האור רחב פי שניים וגם גבוה פי שניים, ולכן הוא מכסה שטח גדול פי ארבעה. בדרך לא נוסף שום אור, ולכן כל חלק של הכתם מקבל רבע ממה שהיה.",
    },
    {
      scene: "InverseSquareSpreadScene",
      caption: {
        en: "The same light over a growing square. The light that passes a 10 cm hole is drawn as 144 dots. Move the screen back and they spread over 4, 9 and then 16 small squares, so each square gets a quarter, a ninth and a sixteenth.",
        he: "אותו אור על ריבוע הולך וגדל. האור שעובר דרך חור של ⁦10 cm⁩ מצויר כ־144 נקודות. הרחיקו את המסך והן יתפזרו על 4, על 9 ואז על 16 ריבועים קטנים, כך שכל ריבוע מקבל רבע, תשיעית וחלק אחד מ־16.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why squared, and not some other power", he: "למה ריבוע, ולא חזקה אחרת" },
      blocks: [
        {
          en: "Surround the lamp with an imaginary sphere. All its light crosses that sphere, whatever the radius, and the area of a sphere is $4\\pi r^2$. Divide a fixed amount by that area and the result falls as $1/r^2$. Physicists call the total that crosses a surface its [[term:flux|flux]].",
          he: "הקיפו את המנורה בכדור דמיוני. כל האור שלה חוצה את פני הכדור, יהיה הרדיוס אשר יהיה, ושטח הפנים של כדור הוא $4\\pi r^2$. חלקו כמות קבועה בשטח הזה, והתוצאה תקטן כמו $1/r^2$. הפיזיקאים קוראים לסך הכול שחוצה משטח [[term:flux|שטף]].",
        },
        {
          en: "Gravity and the electric force do not stream out of their sources the way light does, but the same counting works for them. Draw the field as [[term:field-line|lines]] that never start or end in empty space. The same number of lines crosses every sphere around the source, and they thin out as the sphere grows. [[/electromagnetism/gauss-law|Gauss's law]] is the exact form of this idea.",
          he: "הכבידה והכוח החשמלי לא זורמים מהמקור שלהם כמו אור, אבל אותה ספירה עובדת גם אצלם. ציירו את השדה כ[[term:field-line|קווים]] שלעולם לא מתחילים או נגמרים במרחב ריק. אותו מספר של קווים חוצה כל כדור סביב המקור, והם מידלדלים ככל שהכדור גדל. [[/electromagnetism/gauss-law|חוק גאוס]] הוא הניסוח המדויק של הרעיון הזה.",
        },
        {
          en: "So the 2 is the number of dimensions minus one. If something can only spread in a plane, like the ripple from a stone dropped in a pond, the circle it crosses grows with $r$ and its strength falls as $1/r$. In a space of four dimensions the same reasoning would give $1/r^3$.",
          he: "ה־2 הוא אפוא מספר הממדים פחות אחד. אם משהו יכול להתפשט רק במישור, כמו האדווה של אבן שנפלה לבריכה, המעגל שהוא חוצה גדל עם $r$ והעוצמה שלו קטנה כמו $1/r$. במרחב בן ארבעה ממדים אותו שיקול היה נותן $1/r^3$.",
        },
      ],
    },
    {
      title: { en: "What doubling the distance does", he: "מה קורה כשמכפילים את המרחק" },
      blocks: [
        {
          en: "The law compares distances, so it does not matter where you start. From 1 m to 2 m, or from the Earth's distance to twice that distance from the Sun, the answer is always a quarter. To cut a strength in half you need to go only about 1.4 times as far, the square root of 2.",
          he: "החוק משווה בין מרחקים, ולכן לא משנה מאיפה מתחילים. ממטר לשני מטרים, או ממרחק כדור הארץ מהשמש למרחק כפול, התשובה היא תמיד רבע. כדי לחתוך עוצמה בחצי מספיק להתרחק פי 1.4 בערך, השורש הריבועי של 2.",
        },
        {
          en: "Other falloffs lose a different factor. Light from a very long row of lamps, or the noise of a busy road, spreads over a cylinder and only halves. Far from a small magnet the field falls as the cube and drops to an eighth, because the effects of the two poles nearly cancel.",
          he: "דעיכות אחרות מאבדות גורם אחר. האור של שורת מנורות ארוכה מאוד, או הרעש של כביש סואן, מתפשט על פני גליל ורק קטן בחצי. רחוק ממגנט קטן השדה נחלש כמו החזקה השלישית ויורד לשמינית, כי ההשפעות של שני הקטבים כמעט מבטלות זו את זו.",
        },
        {
          scene: "InverseSquareDoublingScene",
          caption: {
            en: "Three ways to fade with distance. Each curve starts at 100% at 1 m, and the marks show the drop from a distance r to 2r. It is a half, a quarter or an eighth wherever r is. On the logarithmic scale the laws become straight lines.",
            he: "שלוש דרכים להיחלש עם המרחק. כל עקומה מתחילה ב־100% במרחק ⁦1 m⁩, והסימנים מראים את הירידה ממרחק r ל־2r. זה חצי, רבע או שמינית, יהיה r אשר יהיה. בסולם הלוגריתמי החוקים הופכים לקווים ישרים.",
          },
        },
        {
          en: "With sound, be careful about which quantity is meant. Intensity, the power through each square metre, follows the inverse-square law and loses 6 decibels per doubling. Sound pressure, which a microphone measures, falls only as $1/r$. The two statements agree, because intensity goes with the square of the pressure.",
          he: "בקול צריך לשים לב לאיזה גודל הכוונה. העוצמה, ההספק שעובר דרך כל מטר מרובע, מצייתת לחוק הריבוע ההפוך ומאבדת 6 דציבלים בכל הכפלה. לחץ הקול, שאותו מודד מיקרופון, קטן רק כמו $1/r$. אין כאן סתירה, כי העוצמה הולכת לפי ריבוע הלחץ.",
        },
      ],
    },
    {
      title: { en: "Where the law fails", he: "איפה החוק נכשל" },
      blocks: [
        {
          en: "The law is about a *point* source in *empty* space. Close to a wide source, neither the distance nor the direction is the same for all its parts. Move towards a glowing ceiling panel and it hardly gets brighter once you are near. A common rule in light measurement is to stay at least five times the width of the source away. For a round, evenly glowing lamp the error there is about 1%.",
          he: "החוק עוסק במקור *נקודתי* במרחב *ריק*. קרוב למקור רחב, המרחק והכיוון אינם זהים לכל חלקיו. התקרבו ללוח תאורה בתקרה, וכשתהיו קרובים הוא כמעט לא יאיר חזק יותר. כלל מקובל במדידות אור הוא להתרחק לפחות פי חמישה מרוחב המקור. במנורה עגולה שזוהרת באופן אחיד, השגיאה שם היא 1% בערך.",
        },
        {
          en: "Far away the trouble is what lies in between. Fog, smoke, water and even air absorb or scatter light and sound, which removes a fixed share per metre on top of the spreading. That loss is exponential, so at a great enough distance it always beats the inverse square.",
          he: "רחוק מהמקור הבעיה היא מה שנמצא בדרך. ערפל, עשן, מים ואפילו אוויר בולעים או מפזרים אור וקול, וכך נגרע חלק קבוע בכל מטר, נוסף על ההתפשטות. האובדן הזה מעריכי, ולכן במרחק גדול מספיק הוא תמיד גובר על הריבוע ההפוך.",
        },
        {
          scene: "InverseSquareLimitsScene",
          caption: {
            en: "A real lamp against the ideal law. Close to the lamp the gold curve bends below the dotted line, because the lamp is not a point. Add haze and it bends away again far out. In between, the law holds well.",
            he: "מנורה אמיתית מול החוק האידיאלי. קרוב למנורה העקומה הזהובה מתכופפת אל מתחת לקו המנוקד, כי המנורה איננה נקודה. הוסיפו אובך, והיא תסטה שוב רחוק ממנה. באמצע החוק מתקיים היטב.",
          },
        },
        {
          en: "Beams seem to break the law. A laser pointer makes almost the same spot across a room, because its light leaves nearly parallel instead of in all directions. But no beam stays parallel. An ideal red beam of 650 nm with a radius of 1 mm at its narrowest starts to widen noticeably after about 5 m. Far beyond that, its spot grows in step with the distance, and the light on a given area falls with the square again.",
          he: "נדמה שאלומות שוברות את החוק. סמן לייזר יוצר כמעט אותו כתם גם בקצה השני של החדר, כי האור שלו יוצא כמעט מקביל ולא לכל הכיוונים. אבל שום אלומה לא נשארת מקבילה. אלומה אדומה אידיאלית של ⁦650 nm⁩, ברדיוס ⁦1 mm⁩ במקום הצר ביותר, מתחילה להתרחב באופן ניכר אחרי ⁦5 m⁩ בערך. הרבה מעבר לזה הכתם גדל יחד עם המרחק, והאור על שטח נתון שוב קטן עם הריבוע.",
        },
        {
          en: "A ball is a lucky exception for gravity. [[person:isaac-newton|Newton]] proved that a uniform sphere pulls on anything outside it exactly as if all its mass were at the centre, so the law holds right down to the surface. This is the [[term:shell-theorem|shell theorem]]. Inside the sphere it no longer applies, and at the centre the pull is zero.",
          he: "בכבידה, כדור הוא יוצא דופן משמח. [[person:isaac-newton|ניוטון]] הוכיח שכדור אחיד מושך כל מה שמחוצה לו בדיוק כאילו כל המסה שלו במרכז, ולכן החוק מתקיים עד פני השטח ממש. זהו [[term:shell-theorem|משפט הקליפה]]. בתוך הכדור הוא כבר לא תקף, ובמרכז המשיכה היא אפס.",
        },
      ],
    },
    {
      title: { en: "Who found it", he: "מי מצא אותו" },
      blocks: [
        {
          en: "There is no single discoverer. [[person:johannes-kepler|Kepler]] stated the law for light in 1604, by comparing spheres around a source. He did not carry it over to the planets: the force he imagined coming from the Sun spread only in a plane, and weakened simply with distance.",
          he: "אין מגלה אחד. [[person:johannes-kepler|קפלר]] ניסח את החוק לאור ב־1604, בעזרת השוואה בין כדורים סביב מקור. הוא לא העביר אותו אל כוכבי הלכת: הכוח שדמיין יוצא מהשמש התפשט רק במישור, ונחלש פשוט עם המרחק.",
        },
        {
          en: "The French astronomer Ismaël Boulliau, in Latin Bullialdus, objected in 1645. If the Sun really moved the planets by such a force, he argued, it would have to weaken with the square of the distance, as light does. He is often named as the first to propose the law of gravity. In fact he used the point against Kepler: he did not believe the force existed.",
          he: "האסטרונום הצרפתי איסמעאל בוליו, בלטינית בוליאלדוס, התנגד לכך ב־1645. אם השמש באמת מניעה את כוכבי הלכת בכוח כזה, טען, הוא חייב להיחלש עם ריבוע המרחק, כמו האור. לא פעם מזכירים אותו כראשון שהציע את חוק הכבידה. למעשה הוא השתמש בטענה נגד קפלר: הוא לא האמין שהכוח קיים.",
        },
        {
          en: "By 1669 Newton had worked out, from [[person:johannes-kepler|Kepler]]'s rule for the periods of the planets, that their tendency to fly outwards goes as the inverse square of the distance. [[person:robert-hooke|Robert Hooke]] wrote to him in January 1680 that he supposed the Sun's attraction to follow the same law. Edmond Halley and Christopher Wren reached it too. What none of them could show was that it leads to the orbits Kepler had found. Newton did that, and the [[/classical-mechanics/universal-gravitation|topic on universal gravitation]] follows the argument.",
          he: "עד 1669 כבר הסיק ניוטון, מהכלל של [[person:johannes-kepler|קפלר]] על זמני המחזור של כוכבי הלכת, שהנטייה שלהם להתרחק החוצה הולכת לפי הריבוע ההפוך של המרחק. [[person:robert-hooke|רוברט הוק]] כתב לו בינואר 1680 שלהשערתו גם המשיכה של השמש מצייתת לאותו חוק. גם אדמונד האלי וכריסטופר רן הגיעו אליו. מה שאיש מהם לא הצליח להראות הוא שהחוק מוביל למסלולים שקפלר מצא. ניוטון עשה זאת, וב[[/classical-mechanics/universal-gravitation|נושא על הכבידה האוניברסלית]] אפשר לעקוב אחרי הטיעון.",
        },
        {
          en: "For electricity the law was first a guess by analogy. Joseph Priestley made it in 1767, and [[person:henry-cavendish|Henry Cavendish]] tested it in 1772 and 1773 but never published. [[person:charles-augustin-de-coulomb|Coulomb]]'s balance of 1785 gave the law its name. His published test of repulsion rested on only three readings, and stronger evidence came later from Cavendish's method, which looks for any charge inside a closed conductor.",
          he: "בחשמל החוק היה תחילה ניחוש מתוך דמיון. ג׳וזף פריסטלי העלה אותו ב־1767, ו[[person:henry-cavendish|הנרי קוונדיש]] בדק אותו ב־1772 וב־1773 אבל מעולם לא פרסם. המאזניים של [[person:charles-augustin-de-coulomb|קולון]] מ־1785 נתנו לחוק את שמו. הבדיקה שפרסם לכוח הדחייה נשענה על שלוש מדידות בלבד, וראיות חזקות יותר הגיעו אחר כך מהשיטה של קוונדיש, שמחפשת מטען כלשהו בתוך מוליך סגור.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "I = \\frac{P}{4\\pi r^{2}}",
      text: {
        en: "Intensity at distance r from a source that sends out power P equally in all directions. It is the power divided by the area of a sphere, in watts per square metre.",
        he: "העוצמה במרחק r ממקור שפולט הספק P באופן שווה לכל הכיוונים. זהו ההספק חלקי שטח הפנים של כדור, בוואט למטר מרובע.",
      },
    },
    {
      tex: "\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^{2}",
      text: {
        en: "The form to use in practice. If you know the strength at one distance, this gives it at any other, with no need to know the power of the source.",
        he: "הצורה השימושית ביותר. אם יודעים את העוצמה במרחק אחד, מקבלים ממנה את העוצמה בכל מרחק אחר, בלי לדעת את הספק המקור.",
      },
    },
    {
      tex: "F = \\frac{G\\,m_1 m_2}{r^{2}}",
      text: {
        en: "Newton's law of gravitation. The distance r is measured between the centres of the two bodies, not between their surfaces.",
        he: "חוק הכבידה של ניוטון. המרחק r נמדד בין המרכזים של שני הגופים, ולא בין פני השטח שלהם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
    {
      tex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{|q_1 q_2|}{r^{2}}",
      text: {
        en: "Coulomb's law for the size of the force between two charges at rest. The 4π of the sphere is written out here. Like charges repel and unlike charges attract.",
        he: "חוק קולון לגודל הכוח בין שני מטענים במנוחה. כאן ה־4π של הכדור כתוב במפורש. מטענים שווי סימן דוחים זה את זה, ומטענים הפוכי סימן מושכים זה את זה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    },
  ],
  table: {
    title: { en: "Sunlight at the planets", he: "אור השמש בכוכבי הלכת" },
    intro: {
      en: "Distance from the Sun with the Earth's as 1, and the sunlight above the atmosphere. The last column equals one over the distance squared, apart from rounding. The same shares apply to the Sun's pull on each kilogram, since gravity follows the same law.",
      he: "המרחק מהשמש, כשמרחק כדור הארץ הוא 1, ואור השמש מעל האטמוספרה. העמודה האחרונה שווה לאחד חלקי ריבוע המרחק, עד כדי עיגול. אותם יחסים נכונים גם למשיכה של השמש על כל קילוגרם, כי הכבידה מצייתת לאותו חוק.",
    },
    header: [
      { en: "Planet", he: "כוכב לכת" },
      { en: "Distance (Earth = 1)", he: "מרחק (כדור הארץ = 1)" },
      { en: "Sunlight (W/m²)", he: "אור שמש (W/m²)" },
      { en: "Compared with Earth", he: "יחסית לכדור הארץ" },
    ],
    rows: [
      [{ en: "Mercury", he: "כוכב חמה" }, "0.387", "9083", "6.67"],
      [{ en: "Venus", he: "נוגה" }, "0.723", "2601", "1.91"],
      [{ en: "Earth", he: "כדור הארץ" }, "1", "1361", "1"],
      [{ en: "Mars", he: "מאדים" }, "1.52", "586", "0.431"],
      [{ en: "Jupiter", he: "צדק" }, "5.20", "50.3", "0.037"],
      [{ en: "Saturn", he: "שבתאי" }, "9.57", "14.8", "0.011"],
      [{ en: "Uranus", he: "אורנוס" }, "19.2", "3.69", "0.0027"],
      [{ en: "Neptune", he: "נפטון" }, "30.2", "1.51", "0.0011"],
    ],
  },
  timeline: [
    {
      year: "1604",
      title: { en: "Kepler's law for light", he: "החוק של קפלר לאור" },
      text: {
        en: "In his book on optics, Kepler compares a narrow and a wide sphere around a source. The same light crosses both, so its density is inverse to their areas.",
        he: "בספרו על האופטיקה קפלר משווה בין כדור קטן לכדור גדול סביב מקור. אותו אור חוצה את שניהם, ולכן הצפיפות שלו הפוכה לשטחים שלהם.",
      },
    },
    {
      year: "1645",
      title: { en: "Boulliau's argument against Kepler", he: "הטיעון של בוליו נגד קפלר" },
      text: {
        en: "*Astronomia philolaica* says that a force from the Sun, if there were one, would weaken with the square of the distance. Boulliau himself thinks there is none.",
        he: "ב־*Astronomia philolaica* נאמר שכוח מהשמש, אילו היה כזה, היה נחלש עם ריבוע המרחק. בוליו עצמו חושב שאין כוח כזה.",
      },
    },
    {
      year: "1680",
      title: { en: "Hooke writes to Newton", he: "הוק כותב לניוטון" },
      text: {
        en: "On 6 January Hooke tells Newton of his supposition that the attraction is always “in a duplicate proportion to the Distance from the Center Reciprocall”.",
        he: "ב־6 בינואר הוק מספר לניוטון על השערתו שהמשיכה עומדת תמיד ביחס הפוך לריבוע המרחק מהמרכז.",
      },
    },
    {
      year: "1684",
      title: { en: "A prize offered in London", he: "פרס מוצע בלונדון" },
      text: {
        en: "Wren offers Hooke and Halley a book worth forty shillings for a proof that the law gives the planets' motions. Neither delivers. In August Halley puts the question to Newton.",
        he: "רן מציע להוק ולהאלי ספר בשווי ארבעים שילינג תמורת הוכחה שהחוק נותן את תנועות כוכבי הלכת. איש מהם לא מספק אותה. באוגוסט האלי מפנה את השאלה לניוטון.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton's Principia", he: "הפרינקיפיה של ניוטון" },
      text: {
        en: "Newton derives the planets' motions from the law and extends it to all matter. At the Moon, 60 Earth radii away, gravity is 3600 times weaker than at the ground.",
        he: "ניוטון גוזר מהחוק את תנועות כוכבי הלכת ומרחיב אותו לכל החומר. ליד הירח, במרחק 60 רדיוסים של כדור הארץ, הכבידה חלשה פי 3600 מאשר על הקרקע.",
      },
    },
    {
      year: "1785",
      title: { en: "Coulomb's torsion balance", he: "מאזני הפיתול של קולון" },
      text: {
        en: "Coulomb measures the repulsion between charged balls by the twist of a fine wire. For attraction, where the balls tend to snap together, he times a swinging needle instead.",
        he: "קולון מודד את הדחייה בין כדורים טעונים לפי הפיתול של תיל דק. במשיכה, שבה הכדורים נוטים להיצמד, הוא מודד במקום זאת את זמן התנודה של מחט.",
      },
    },
    {
      year: "1879",
      title: { en: "Maxwell repeats Cavendish's test", he: "מקסוול חוזר על הבדיקה של קוונדיש" },
      text: {
        en: "[[person:james-clerk-maxwell|Maxwell]] publishes Cavendish's old notes, which put the exponent within about 1/50 of 2. His own version with Donald MacAlister narrows that to 1/21600.",
        he: "[[person:james-clerk-maxwell|מקסוול]] מפרסם את הרשימות הישנות של קוונדיש, שלפיהן המעריך קרוב ל־2 עד כדי 1/50 בערך. הגרסה שלו, עם דונלד מק־אליסטר, מצמצמת זאת ל־1/21600.",
      },
    },
    {
      year: "2020",
      title: { en: "Gravity at a hair's breadth", he: "כבידה במרחק של עובי שערה" },
      text: {
        en: "A torsion balance at the University of Washington finds gravity still following the inverse square between bodies 52 micrometres apart.",
        he: "מאזני פיתול באוניברסיטת וושינגטון מראים שהכבידה עדיין מצייתת לריבוע ההפוך בין גופים במרחק 52 מיקרומטר זה מזה.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the inverse-square law in simple terms?",
        he: "מהו חוק הריבוע ההפוך במילים פשוטות?",
      },
      answer: {
        en: "Things that spread out evenly from a small source get weaker with the square of the distance. Go twice as far and you get a quarter, three times as far and you get a ninth.",
        he: "דברים שמתפשטים באופן אחיד ממקור קטן נחלשים עם ריבוע המרחק. התרחקו פי שניים ותקבלו רבע, פי שלושה ותקבלו תשיעית.",
      },
    },
    {
      question: { en: "Why is it the square of the distance?", he: "למה דווקא ריבוע המרחק?" },
      answer: {
        en: "Because the same amount spreads over a surface, and a surface grows in two directions at once. A sphere of twice the radius has four times the area.",
        he: "כי אותה כמות מתפזרת על פני משטח, ומשטח גדל בשני כיוונים בבת אחת. לכדור ברדיוס כפול יש שטח פנים גדול פי ארבעה.",
      },
    },
    {
      question: { en: "Who discovered the inverse-square law?", he: "מי גילה את חוק הריבוע ההפוך?" },
      answer: {
        en: "Kepler stated it for light in 1604. For gravity several people reached it in the 17th century, Hooke, Halley and Wren among them, and Newton showed that it explains the planets. For electric charges it carries Coulomb's name.",
        he: "קפלר ניסח אותו לאור ב־1604. בכבידה הגיעו אליו כמה אנשים במאה ה־17, ובהם הוק, האלי ורן, וניוטון הראה שהוא מסביר את כוכבי הלכת. במטענים חשמליים הוא נושא את שמו של קולון.",
      },
    },
    {
      question: { en: "Does a laser obey the inverse-square law?", he: "האם לייזר מציית לחוק הריבוע ההפוך?" },
      answer: {
        en: "Not near the laser, where the beam hardly widens. Far away every beam spreads at a steady angle, and the light on a given area then falls with the square of the distance.",
        he: "לא קרוב ללייזר, ששם האלומה כמעט לא מתרחבת. רחוק ממנו כל אלומה מתפשטת בזווית קבועה, ואז האור על שטח נתון קטן עם ריבוע המרחק.",
      },
    },
    {
      question: {
        en: "Why does gravity not become infinite when you touch the Earth?",
        he: "למה הכבידה לא נעשית אינסופית כשנוגעים בכדור הארץ?",
      },
      answer: {
        en: "Because r is measured to the Earth's centre, not to the ground. On the surface you are already 6371 km away. Below the surface the formula for a point no longer applies.",
        he: "כי r נמדד אל מרכז כדור הארץ, ולא אל הקרקע. על פני השטח אתם כבר במרחק ⁦6371 km⁩. מתחת לפני השטח הנוסחה לנקודה כבר לא תקפה.",
      },
    },
  ],
  related: [
    "flux",
    "shell-theorem",
    "gravitational-field",
    "electric-field",
    "field-line",
    "tidal-force",
    "far-field-zone",
  ],
  links: [
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Boulliau/",
      label: {
        en: "Ismaël Boulliau, with his passage on the inverse square",
        he: "איסמעאל בוליו, עם הקטע שלו על הריבוע ההפוך",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://johnplaice.substack.com/p/johannes-kepler-and-inverse-square",
      label: {
        en: "Kepler and the inverse square, with Proposition 9 in Latin and English (John Plaice)",
        he: "קפלר והריבוע ההפוך, עם טענה 9 בלטינית ובאנגלית (ג׳ון פלייס)",
      },
      publisher: "Substack",
    },
    {
      url: "https://newtonproject.ox.ac.uk/view/texts/normalized/OTHE00128",
      label: {
        en: "Brewster's life of Newton, chapter XII, with Halley's letter of 1686",
        he: "הביוגרפיה של ניוטון מאת ברוסטר, פרק 12, עם המכתב של האלי מ־1686",
      },
      publisher: "The Newton Project, Oxford",
    },
    {
      url: "https://arxiv.org/abs/physics/0504093",
      label: {
        en: "Hooke's memorandum on orbital dynamics, with Newton's and Hooke's letters (Michael Nauenberg)",
        he: "התזכיר של הוק על תנועה במסלול, עם מכתבי ניוטון והוק (מייקל נאונברג)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1608.01520",
      label: {
        en: "Maxwell's and Cavendish's test of the electric force law (Isobel Falconer)",
        he: "הבדיקה של מקסוול ושל קוונדיש לחוק הכוח החשמלי (איזובל פלקונר)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.aps.org/apsnews/2016/06/coulomb-measures-electric-force",
      label: { en: "Coulomb measures the electric force", he: "קולון מודד את הכוח החשמלי" },
      publisher: "American Physical Society",
    },
    {
      url: "https://arxiv.org/abs/2002.11761",
      label: {
        en: "Test of the gravitational 1/r² law down to 52 micrometres",
        he: "בדיקת חוק הכבידה ⁦1/r²⁩ עד 52 מיקרומטר",
      },
      publisher: "arXiv",
    },
    {
      url: "https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/RYER/ch06.html",
      label: {
        en: "The inverse-square law and the five times rule in light measurement",
        he: "חוק הריבוע ההפוך וכלל פי חמישה במדידות אור",
      },
      publisher: "University of Edinburgh",
    },
    {
      url: "https://www.epd.gov.hk/epd/noise_education/web/ENG_EPD_HTML/m1/intro_6.html",
      label: {
        en: "How sound from a point and from a busy road fades with distance",
        he: "איך קול ממקור נקודתי ומכביש סואן נחלש עם המרחק",
      },
      publisher: "Environmental Protection Department, Hong Kong",
    },
    {
      url: "https://pwg.gsfc.nasa.gov/stargaze/Sgravity.htm",
      label: { en: "Newton's test of the law with the Moon", he: "הבדיקה של ניוטון לחוק בעזרת הירח" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html",
      label: {
        en: "Mercury fact sheet, with sunlight at Mercury and the Earth",
        he: "דף נתונים על כוכב חמה, עם אור השמש בכוכב חמה ובכדור הארץ",
      },
      publisher: "NASA",
    },
  ],
};
