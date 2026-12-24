import type { TermArticle } from "./types";

export const gravitationalAcceleration: TermArticle = {
  seo: {
    title: { en: "Gravitational Acceleration g: 9.81 m/s² and Why It Varies", he: "תאוצת הכובד ⁦g: 9.81 m/s²⁩, ולמה היא משתנה" },
    description: {
      en: "What g is, why it is 9.78 m/s² at the equator and 9.83 at the poles, how it is measured to eight digits, and its value on the Moon and the planets.",
      he: "מהי g, למה היא ⁦9.78 m/s²⁩ בקו המשווה ו־9.83 בקטבים, איך מודדים אותה בדיוק של שמונה ספרות, ומה הערך שלה על הירח ועל כוכבי הלכת.",
    },
  },
  definition: [
    {
      en: "Gravitational acceleration is the rate at which a body gains speed when nothing but gravity acts on it. Its symbol is g, and near the Earth's surface it is about 9.8 m/s².",
      he: "תאוצת הכובד היא הקצב שבו גוף צובר מהירות כשרק הכבידה פועלת עליו. מסמנים אותה g, וסמוך לפני כדור הארץ היא בערך ⁦9.8 m/s²⁩.",
    },
    {
      en: "In numbers: a stone in [[term:free-fall|free fall]] is 9.8 m/s faster after each second. The value does not depend on the stone. A heavier one is pulled harder and is harder to move in the same proportion, so all bodies at one place share the same g.",
      he: "במספרים: אבן ב[[term:free-fall|נפילה חופשית]] מהירה יותר ב־⁦9.8 m/s⁩ אחרי כל שנייה. הערך לא תלוי באבן. אבן כבדה יותר נמשכת חזק יותר, וקשה יותר להניע אותה באותו יחס, ולכן לכל הגופים במקום אחד יש אותו g.",
    },
    {
      en: "g also sets how hard things press on the ground. The weight of a body is its [[term:mass|mass]] times g. One kilogram weighs 9.8 newtons on the Earth and 1.6 newtons on the Moon. The same number can therefore be read in two units, as 9.8 metres per second squared or as 9.8 newtons per kilogram.",
      he: "g גם קובעת כמה חזק דברים לוחצים על הקרקע. המשקל של גוף הוא [[term:mass|המסה]] שלו כפול g. קילוגרם אחד שוקל 9.8 ניוטון על כדור הארץ ו־1.6 ניוטון על הירח. לכן אפשר לקרוא את אותו מספר בשתי יחידות, כ־9.8 מטרים לשנייה בריבוע או כ־9.8 ניוטון לקילוגרם.",
    },
    {
      en: "It is not a constant of nature. It changes with latitude, with height and with the rock under your feet, by about 0.7 % over the whole surface of the Earth. For calculations that need one agreed figure there is *standard gravity*, 9.80665 m/s². The third General Conference on Weights and Measures confirmed it in 1901, and today it is a fixed number, no longer a measurement.",
      he: "היא לא קבוע של הטבע. היא משתנה עם קו הרוחב, עם הגובה ועם הסלע שמתחת לרגליים, בכ־0.7% על פני כדור הארץ כולו. לחישובים שצריכים מספר מוסכם אחד יש *ערך תקני*, ⁦9.80665 m/s²⁩. הוועידה הכללית השלישית למידות ולמשקלות אישרה אותו ב־1901, והיום הוא מספר קבוע ולא תוצאה של מדידה.",
    },
    {
      scene: "GravityLatitudeScene",
      caption: {
        en: "g grows from the equator to the poles, and it shrinks with height. The curve is the WGS 84 formula, the reference that satellite navigation uses. A pendulum clock set right in Paris runs slow near the equator, and that is how the effect was found.",
        he: "g גדלה מקו המשווה אל הקטבים, וקטנה עם הגובה. העקומה היא נוסחת ⁦WGS 84⁩, הייחוס שבו משתמש הניווט הלווייני. שעון מטוטלת שכוון בפריז מפגר סמוך לקו המשווה, וכך התגלתה התופעה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why it changes with latitude", he: "למה היא משתנה עם קו הרוחב" },
      blocks: [
        {
          en: "There are two reasons, and the rotation of the Earth is behind both. At the equator you are carried round a circle of 6378 km radius once a day. Part of gravity is used up in holding you on that circle, and only the rest makes things fall or press on a scale. This lowers g by 0.034 m/s². At the poles there is no circle and no loss.",
          he: "יש לכך שתי סיבות, ומאחורי שתיהן עומד הסיבוב של כדור הארץ. בקו המשווה אתם נישאים פעם ביממה על מעגל ברדיוס ⁦6378 km⁩. חלק מהכבידה מושקע בהחזקה שלכם על המעגל הזה, ורק מה שנשאר מפיל גופים או לוחץ על המאזניים. זה מקטין את g ב־⁦0.034 m/s²⁩. בקטבים אין מעגל, ולכן גם אין הפסד.",
        },
        {
          en: "The rotation has also shaped the planet. The Earth bulges at the equator, so the surface there is 21 km farther from the centre than at the poles. The bulge accounts for another 0.018 m/s². Together they make the difference between 9.780 at the equator and 9.832 at the poles.",
          he: "הסיבוב גם עיצב את כדור הארץ. הוא תופח בקו המשווה, ולכן פני השטח שם רחוקים מהמרכז ב־⁦21 km⁩ יותר מאשר בקטבים. הבליטה מוסיפה הפרש של ⁦0.018 m/s²⁩. שתי הסיבות יחד יוצרות את ההבדל בין 9.780 בקו המשווה ל־⁦9.832 m/s²⁩ בקטבים.",
        },
        {
          en: "The formula behind the figure treats the Earth as a smooth ellipsoid. Real ground adds local differences, because mountains, valleys and dense ore bodies pull a little more or less than the average. A model of 2013 puts the lowest value anywhere on the surface at Mount Huascarán in Peru, about 9.764 m/s², and the highest on the Arctic Sea, about 9.834.",
          he: "הנוסחה שמאחורי האיור מתארת את כדור הארץ כאליפסואיד חלק. בקרקע האמיתית נוספים הבדלים מקומיים, כי הרים, עמקים וגופי עפרה צפופים מושכים קצת יותר או קצת פחות מהממוצע. לפי מודל מ־2013, הערך הנמוך ביותר על פני השטח הוא בהר ואסקראן שבפרו, כ־⁦9.764 m/s²⁩, והגבוה ביותר הוא באוקיינוס הארקטי, כ־9.834.",
        },
      ],
    },
    {
      title: { en: "Up into space and down into the Earth", he: "למעלה אל החלל ולמטה אל תוך כדור הארץ" },
      blocks: [
        {
          en: "Above the surface g falls with the square of the distance *from the Earth's centre*. That distance is already 6371 km on the ground, so climbing a mountain changes little: each kilometre up takes off 0.003 m/s². At the height of the space station, 400 km, g is still about 8.7 m/s². At the Moon it is down to 0.0027 m/s².",
          he: "מעל פני השטח g קטנה כמו ריבוע המרחק *ממרכז כדור הארץ*. על הקרקע המרחק הזה כבר ⁦6371 km⁩, ולכן טיפוס על הר משנה מעט: כל קילומטר למעלה מוריד ⁦0.003 m/s²⁩. בגובה של תחנת החלל, ⁦400 km⁩, g היא עדיין כ־⁦8.7 m/s²⁩. במרחק הירח היא כבר רק ⁦0.0027 m/s²⁩.",
        },
        {
          en: "Below the surface things are less obvious. Only the mass closer to the centre than you are pulls you down. The shell of rock outside cancels itself out, a result known as the [[term:shell-theorem|shell theorem]]. If the Earth had the same density throughout, g would shrink evenly on the way down.",
          he: "מתחת לפני השטח הדברים פחות מובנים מאליהם. רק המסה שקרובה למרכז יותר מכם מושכת אתכם למטה. קליפת הסלע שמעליכם מבטלת את עצמה, תוצאה שנקראת [[term:shell-theorem|משפט הקליפה]]. אילו הייתה לכדור הארץ אותה צפיפות בכל מקום, g הייתה קטנה בקצב אחיד בדרך למטה.",
        },
        {
          scene: "GravityDepthScene",
          caption: {
            en: "Inside the Earth g does not simply shrink. Going down you lose the pull of the rock above, but you come closer to the dense iron core. The two nearly balance through the whole mantle, and g is largest at the edge of the core.",
            he: "בתוך כדור הארץ g לא פשוט הולכת וקטנה. בדרך למטה אתם מאבדים את המשיכה של הסלע שמעליכם, אבל מתקרבים אל ליבת הברזל הצפופה. לאורך כל המעטפת השניים כמעט מתקזזים, ו־g מגיעה לשיא בשפת הליבה.",
          },
        },
        {
          en: "The iron core changes this. Through 2900 km of mantle g stays close to 10 m/s² and even rises, to 10.7 at the edge of the core. Only inside the core does it fall, and at the centre it is zero: there the Earth pulls equally in every direction. These values cannot be measured with a pendulum. They come from the densities that geophysicists work out from earthquake waves.",
          he: "ליבת הברזל משנה את התמונה. לאורך ⁦2900 km⁩ של מעטפת g נשארת קרובה ל־⁦10 m/s²⁩ ואפילו עולה, עד 10.7 בשפת הליבה. רק בתוך הליבה היא יורדת, ובמרכז היא אפס: שם כדור הארץ מושך במידה שווה לכל הכיוונים. את הערכים האלה אי אפשר למדוד במטוטלת. הם מחושבים מהצפיפויות שגאופיזיקאים מסיקים מגלי רעידות אדמה.",
        },
      ],
    },
    {
      title: { en: "How g is measured", he: "איך מודדים את g" },
      blocks: [
        {
          en: "Timing a stone with a stopwatch gives g to a few per cent. A pendulum does much better, since you can let it swing a thousand times and divide. A pendulum one metre long takes 2.006 s for a full swing where g is 9.81. From the length L and the time T follows $g = 4\\pi^2 L/T^2$. [[person:christiaan-huygens|Christiaan Huygens]] measured g this way in 1659 and gave the result as a fall of 15 Paris feet and 1 inch in the first second, or 4.9 m.",
          he: "מדידת זמן של אבן בשעון עצר נותנת את g בדיוק של אחוזים אחדים. מטוטלת טובה בהרבה, כי אפשר לתת לה להתנדנד אלף פעמים ולחלק. למטוטלת באורך מטר אחד יש זמן מחזור של ⁦2.006 s⁩ במקום שבו g היא 9.81. מהאורך L ומזמן המחזור T מקבלים $g = 4\\pi^2 L/T^2$. [[person:christiaan-huygens|כריסטיאן הויגנס]] מדד כך את g ב־1659, ונתן את התוצאה כנפילה של 15 רגל פריזאיות ואינץ׳ 1 בשנייה הראשונה, כלומר ⁦4.9 m⁩.",
        },
        {
          en: "George Atwood's machine of the 1780s slows the fall down instead. Two weights hang from a cord over a light wheel. If they are 104 g and 100 g, only the extra 4 g drives the motion, but all 204 g have to be moved. The acceleration is then only $\\tfrac{4}{204}$ of g, or 0.19 m/s², and the weight takes a comfortable 3.2 s to sink one metre. Atwood used it to demonstrate the laws of motion, and it still stands in many classrooms.",
          he: "המכונה של ג׳ורג׳ אטווד, משנות ה־80 של המאה ה־18, מאטה את הנפילה. שתי משקולות תלויות על חוט שעובר מעל גלגל קל. אם המסות שלהן ⁦104 g⁩ ו־⁦100 g⁩, רק ארבעת הגרמים העודפים מניעים את התנועה, אבל צריך להזיז את כל ⁦204 g⁩. לכן התאוצה היא רק $\\tfrac{4}{204}$ מ־g, כלומר ⁦0.19 m/s²⁩, והמשקולת יורדת מטר אחד ב־⁦3.2 s⁩ נוחים למדידה. אטווד הדגים בעזרתה את חוקי התנועה, והיא עדיין עומדת בכיתות רבות.",
        },
        {
          en: "Today the best instruments return to the falling body. In an absolute gravimeter a glass corner reflector drops about 20 cm in a vacuum chamber. A laser beam bounces off it and is combined with a second beam from a reflector at rest. As the glass falls, bright and dark follow each other, one cycle for each half wavelength, and an atomic clock times them. A single drop takes 0.2 s. A set of some 200 drops gives g to about 2 parts in 10⁹.",
          he: "היום המכשירים הטובים ביותר חוזרים אל הגוף הנופל. בגרווימטר מוחלט נופל מחזיר אור מזכוכית, בצורת פינה, כ־⁦20 cm⁩ בתא ריק. קרן לייזר חוזרת ממנו ומצטרפת לקרן שנייה, שחזרה ממחזיר אור נייח. כשהזכוכית נופלת, אור וחושך מתחלפים, מחזור אחד לכל חצי אורך גל, ושעון אטומי מודד את הזמנים. נפילה אחת נמשכת ⁦0.2 s⁩. סדרה של כ־200 נפילות נותנת את g בדיוק של כ־2 חלקים ב־10⁹.",
        },
        {
          en: "At that precision the ground itself becomes the subject. The tides of the solid Earth show in g and have to be corrected for, and so does a falling water table. Surveyors carry smaller instruments across the land and look for ore, oil and hollow spaces in the differences from place to place.",
          he: "בדיוק כזה הקרקע עצמה נעשית נושא המחקר. הגאות והשפל של כדור הארץ המוצק ניכרים ב־g, וצריך לתקן את המדידה בגללם; כך גם כשמפלס מי התהום יורד. מודדים נושאים מכשירים קטנים יותר ברחבי השטח, ומחפשים עפרות, נפט וחללים בהבדלים ממקום למקום.",
        },
      ],
    },
    {
      title: { en: "Other worlds", he: "עולמות אחרים" },
      blocks: [
        {
          en: "What counts is the mass of a body and its radius, $g = GM/r^2$. Mars has about half the diameter of the Earth and a tenth of its mass, and g there is 38 % of ours. Saturn has 95 times the Earth's mass. But it is so large that g at its cloud tops is a little lower than at home.",
          he: "מה שקובע הוא המסה של הגוף והרדיוס שלו, $g = GM/r^2$. הקוטר של מאדים הוא בערך חצי מזה של כדור הארץ, והמסה שלו עשירית, ו־g עליו היא 38% מזו שלנו. המסה של שבתאי גדולה פי 95 משל כדור הארץ. אבל הוא גדול כל כך, ש־g בראש העננים שלו נמוכה מעט מזו שבבית.",
        },
        {
          en: "The formula also works backwards. Whoever knows g and the radius of a planet knows its mass. With 9.82 m/s² and 6371 km the Earth comes out at 6.0 × 10²⁴ kg. That sum needs the constant G. In 1798 [[person:henry-cavendish|Henry Cavendish]] measured the pull between lead balls in a laboratory and gave the result as the density of the Earth. Today it is read as a measurement of G, and it is often called weighing the Earth.",
          he: "הנוסחה עובדת גם בכיוון ההפוך. מי שיודע את g ואת הרדיוס של כוכב לכת יודע גם את המסה שלו. עם ⁦9.82 m/s²⁩ ו־⁦6371 km⁩ יוצא שהמסה של כדור הארץ היא ⁦6.0 × 10²⁴ kg⁩. החישוב הזה דורש את הקבוע G. ב־1798 מדד [[person:henry-cavendish|הנרי קוונדיש]] במעבדה את המשיכה בין כדורי עופרת, והציג את התוצאה כצפיפות של כדור הארץ. היום קוראים אותה כמדידה של G, ולעתים קרובות מכנים אותה ״שקילת כדור הארץ״.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "g = \\frac{GM}{r^2}",
      text: {
        en: "g at a distance r from the centre of a round body of mass M, on its surface or above it. G is the gravitational constant, 6.674 × 10⁻¹¹ m³/(kg s²).",
        he: "g במרחק r ממרכזו של גוף כדורי שמסתו M, על פניו או מעליהם. G הוא קבוע הכבידה, ⁦6.674 × 10⁻¹¹ m³/(kg s²)⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
    {
      tex: "W = mg",
      text: {
        en: "The weight of a mass m, in newtons. A person of 70 kg weighs 687 N on the Earth and 113 N on the Moon.",
        he: "המשקל של מסה m, בניוטונים. אדם שמסתו ⁦70 kg⁩ שוקל ⁦687 N⁩ על כדור הארץ ו־⁦113 N⁩ על הירח.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "g(\\varphi) = 9.7803\\ \\text{m/s}^2 \\times \\frac{1 + 0.0019319\\,\\sin^2\\varphi}{\\sqrt{1 - 0.0066944\\,\\sin^2\\varphi}}",
      text: {
        en: "g at sea level for the latitude φ, from the World Geodetic System of 1984. It includes the effect of the Earth's rotation.",
        he: "g בגובה פני הים בקו הרוחב φ, לפי המערכת הגאודטית העולמית מ־1984. ההשפעה של סיבוב כדור הארץ כלולה בה.",
      },
    },
    {
      tex: "g = \\frac{4\\pi^2 L}{T^2}",
      text: {
        en: "g from a pendulum of length L with period T, for small swings. A period of 2.006 s at one metre gives 9.81 m/s².",
        he: "g ממטוטלת באורך L עם זמן מחזור T, בתנודות קטנות. זמן מחזור של ⁦2.006 s⁩ באורך מטר אחד נותן ⁦9.81 m/s²⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    },
    {
      tex: "a = g\\,\\frac{m_1 - m_2}{m_1 + m_2}",
      text: {
        en: "The slow acceleration in Atwood's machine, for a light wheel without friction. Measure a, and the two masses give g.",
        he: "התאוצה האיטית במכונת אטווד, כשהגלגל קל ואין חיכוך. מדדו את a, ושתי המסות נותנות את g.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
  ],
  table: {
    title: { en: "g on the Earth and elsewhere", he: "g על כדור הארץ ובמקומות אחרים" },
    intro: {
      en: "The first five values are calculated, four with the WGS 84 formula and the space station's from the distance. The Moon and Mars have the values used throughout this site. The others are from NASA. For planets without solid ground they belong to the level where the pressure is 1 bar. The last column is the time to fall 2 m from rest without air.",
      he: "חמשת הערכים הראשונים חושבו, ארבעה בנוסחת ⁦WGS 84⁩ והערך של תחנת החלל לפי המרחק. לירח ולמאדים ניתנו הערכים שמשמשים בכל האתר הזה. השאר הם של נאס״א. בכוכבי לכת בלי קרקע מוצקה הם שייכים לגובה שבו הלחץ הוא ⁦1 bar⁩. בעמודה האחרונה מופיע הזמן שנדרש ליפול ⁦2 m⁩ ממנוחה, בלי אוויר.",
    },
    header: [{ en: "Place", he: "מקום" }, { en: "g (m/s²)", he: "⁦g (m/s²)⁩" }, { en: "Compared with 9.80665", he: "ביחס ל־9.80665" }, { en: "Fall of 2 m", he: "נפילה של ⁦2 m⁩" }],
    rows: [
      [{ en: "Equator, sea level", he: "קו המשווה, גובה פני הים" }, "9.780", { en: "99.7 %", he: "99.7%" }, "0.64 s"],
      [{ en: "Paris, sea level", he: "פריז, גובה פני הים" }, "9.810", { en: "100.0 %", he: "100.0%" }, "0.64 s"],
      [{ en: "Pole, sea level", he: "הקוטב, גובה פני הים" }, "9.832", { en: "100.3 %", he: "100.3%" }, "0.64 s"],
      [{ en: "Airliner at 11 km, latitude 45°", he: "מטוס נוסעים בגובה ⁦11 km⁩, קו רוחב 45°" }, "9.772", { en: "99.6 %", he: "99.6%" }, "0.64 s"],
      [{ en: "Height of the space station, 400 km", he: "הגובה של תחנת החלל, ⁦400 km⁩" }, "8.69", { en: "89 %", he: "89%" }, "0.68 s"],
      [{ en: "Mercury", he: "כוכב חמה" }, "3.7", { en: "38 %", he: "38%" }, "1.04 s"],
      [{ en: "Venus", he: "נוגה" }, "8.9", { en: "91 %", he: "91%" }, "0.67 s"],
      [{ en: "Moon", he: "הירח" }, "1.62", { en: "17 %", he: "17%" }, "1.57 s"],
      [{ en: "Mars", he: "מאדים" }, "3.71", { en: "38 %", he: "38%" }, "1.04 s"],
      [{ en: "Jupiter", he: "צדק" }, "23.1", { en: "236 %", he: "236%" }, "0.42 s"],
      [{ en: "Saturn", he: "שבתאי" }, "9.0", { en: "92 %", he: "92%" }, "0.67 s"],
      [{ en: "Uranus", he: "אורנוס" }, "8.7", { en: "89 %", he: "89%" }, "0.68 s"],
      [{ en: "Neptune", he: "נפטון" }, "11.0", { en: "112 %", he: "112%" }, "0.60 s"],
      [{ en: "Pluto", he: "פלוטו" }, "0.6", { en: "6 %", he: "6%" }, "2.6 s"],
      [{ en: "The Sun, visible surface", he: "השמש, פני השטח הנראים" }, "274", { en: "2,790 %", he: "2,790%" }, "0.12 s"],
    ],
  },
  timeline: [
    {
      year: "1651",
      title: { en: "A tower in Bologna", he: "מגדל בבולוניה" },
      text: {
        en: "Giovanni Battista Riccioli publishes timed drops of up to 280 Roman feet. In modern units they give g to within about 5 %.",
        he: "ג׳ובאני בטיסטה ריצ׳ולי מפרסם זמני נפילה מגבהים של עד 280 רגל רומיות. ביחידות של היום הם נותנים את g בדיוק של כ־5%.",
      },
    },
    {
      year: "1659",
      title: { en: "The pendulum", he: "המטוטלת" },
      text: {
        en: "[[person:christiaan-huygens|Christiaan Huygens]] finds from a pendulum how far a body falls in the first second. He publishes the method in 1673.",
        he: "[[person:christiaan-huygens|כריסטיאן הויגנס]] מוצא בעזרת מטוטלת כמה גוף נופל בשנייה הראשונה. את השיטה הוא מפרסם ב־1673.",
      },
    },
    {
      year: "1672",
      title: { en: "A clock runs slow", he: "שעון מפגר" },
      text: {
        en: "Jean Richer takes a pendulum clock from Paris to Cayenne, near the equator, where it loses 2 minutes 28 seconds a day.",
        he: "ז׳אן רישה לוקח שעון מטוטלת מפריז לקאיין, סמוך לקו המשווה, ושם הוא מפגר 2 דקות ו־28 שניות ביממה.",
      },
    },
    {
      year: "1687",
      title: { en: "The reason", he: "הסיבה" },
      text: {
        en: "[[person:isaac-newton|Newton]] explains the slow clock by the rotation of the Earth and by the bulge that the rotation causes.",
        he: "[[person:isaac-newton|ניוטון]] מסביר את השעון המפגר בסיבוב של כדור הארץ ובבליטה שהסיבוב יוצר.",
      },
    },
    {
      year: "1784",
      title: { en: "Atwood's machine", he: "מכונת אטווד" },
      text: {
        en: "George Atwood of Cambridge describes his apparatus with two weights and a wheel, built for him by the instrument maker George Adams.",
        he: "ג׳ורג׳ אטווד מקיימברידג׳ מתאר את המתקן שלו, שתי משקולות וגלגל, שבנה בשבילו יצרן המכשירים ג׳ורג׳ אדמס.",
      },
    },
    {
      year: "1901",
      title: { en: "Standard gravity", he: "הערך התקני" },
      text: {
        en: "The General Conference on Weights and Measures records 980.665 cm/s² as the standard value.",
        he: "הוועידה הכללית למידות ולמשקלות רושמת ⁦980.665 cm/s²⁩ כערך התקני.",
      },
    },
    {
      year: "1909",
      title: { en: "Potsdam as the reference", he: "פוטסדאם כנקודת ייחוס" },
      text: {
        en: "The world's surveyors adopt 9.81274 m/s², measured at Potsdam with pendulums from 1898 to 1904, as the value to which all others are tied.",
        he: "הגאודטים של העולם מאמצים את הערך ⁦9.81274 m/s²⁩, שנמדד בפוטסדאם במטוטלות בין 1898 ל־1904, כערך שאליו קשורים כל האחרים.",
      },
    },
    {
      year: "1971",
      title: { en: "A correction", he: "תיקון" },
      text: {
        en: "A new worldwide network, based on falling bodies as well as pendulums, replaces it. The old Potsdam value had been too high by 0.00014 m/s².",
        he: "רשת עולמית חדשה, שמבוססת גם על גופים נופלים ולא רק על מטוטלות, מחליפה אותו. הערך הישן של פוטסדאם היה גבוה מדי ב־⁦0.00014 m/s²⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is g 9.8, 9.81 or 10 m/s²?", he: "האם g היא 9.8, ‏9.81 או ⁦10 m/s²⁩?" },
      answer: {
        en: "All three are roundings. The true value lies between 9.76 and 9.83 on the Earth's surface, and in much of Europe it is close to 9.81. Schoolbooks take 10 for quick sums, which is 2 % too much.",
        he: "כל השלושה הם ערכים מעוגלים. הערך האמיתי על פני כדור הארץ הוא בין 9.76 ל־9.83, ובחלק גדול מאירופה הוא קרוב ל־9.81. בספרי לימוד לוקחים 10 לחישוב מהיר, וזה 2% יותר מדי.",
      },
    },
    {
      question: { en: "What is the difference between g and G?", he: "מה ההבדל בין g ל־G?" },
      answer: {
        en: "G is the gravitational constant, the same everywhere in the universe as far as anybody has found. g is the acceleration at one place. It follows from G, the mass of the planet and your distance from its centre.",
        he: "G הוא קבוע הכבידה, זהה בכל מקום ביקום, עד כמה שידוע. g היא התאוצה במקום אחד. היא נקבעת לפי G, לפי המסה של כוכב הלכת ולפי המרחק שלכם מהמרכז שלו.",
      },
    },
    {
      question: { en: "Does g depend on the mass of the falling body?", he: "האם g תלויה במסה של הגוף הנופל?" },
      answer: {
        en: "No. A larger mass is pulled more strongly and resists the pull more strongly, and the two cancel. What counts is the mass of the Earth.",
        he: "לא. מסה גדולה יותר נמשכת חזק יותר וגם מתנגדת למשיכה חזק יותר, והשניים מתקזזים. מה שקובע הוא המסה של כדור הארץ.",
      },
    },
    {
      question: { en: "Would I weigh less at the equator?", he: "האם אשקול פחות בקו המשווה?" },
      answer: {
        en: "A little. Between a pole and the equator the weight changes by 0.5 %, which is about 0.4 kg on the display of a spring scale for somebody of 70 kg. Your mass stays the same.",
        he: "קצת. בין קוטב לקו המשווה המשקל משתנה ב־0.5%, שהם כ־⁦0.4 kg⁩ בתצוגה של מאזני קפיץ למי ששוקל ⁦70 kg⁩. המסה שלכם לא משתנה.",
      },
    },
    {
      question: { en: "What does an acceleration of 1 g mean?", he: "מה פירוש תאוצה של ⁦1 g⁩?" },
      answer: {
        en: "An acceleration of 9.80665 m/s², used as a unit. A driver who brakes at 0.7 g loses 6.9 m/s in every second.",
        he: "תאוצה של ⁦9.80665 m/s²⁩, שמשמשת כיחידה. נהג שבולם ב־⁦0.7 g⁩ מאבד ⁦6.9 m/s⁩ בכל שנייה.",
      },
    },
  ],
  related: ["free-fall", "acceleration", "mass", "gravitational-field", "surface-gravity", "shell-theorem", "pendulum-clock", "centrifugal-force"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Theoretical_gravity",
      label: { en: "The WGS 84 formula for g by latitude and height", he: "נוסחת ⁦WGS 84⁩ ל־g לפי קו רוחב וגובה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ddfe.curtin.edu.au/gravitymodels/GGMplus/hirt2013_ultrahighres_gravity.pdf",
      label: { en: "A map of g for the whole Earth, with its extremes", he: "מפה של g בכל כדור הארץ, עם ערכי הקיצון" },
      publisher: "Geophysical Research Letters, via Curtin University",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2",
      label: { en: "The resolution on standard gravity, 1901", he: "ההחלטה על הערך התקני, 1901" },
      publisher: "BIPM",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: { en: "Gravity, mass and size of the planets", he: "הכבידה, המסה והגודל של כוכבי הלכת" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
      label: { en: "Fact sheet of the Sun", he: "דף הנתונים של השמש" },
      publisher: "NASA",
    },
    {
      url: "https://www.gutenberg.org/ebooks/35024",
      label: { en: "Development of Gravity Pendulums in the 19th Century, with Richer's clock", he: "התפתחות מטוטלות הכבידה במאה ה־19, עם השעון של רישה" },
      publisher: "Smithsonian Institution, via Project Gutenberg",
    },
    {
      url: "https://physicstoday.aip.org/features/anatomy-of-a-fall-giovanni-battista-riccioli-and-the-story-of-g",
      label: { en: "Riccioli, Huygens and the first values of g", he: "ריצ׳ולי, הויגנס והערכים הראשונים של g" },
      publisher: "Physics Today",
    },
    {
      url: "https://dl.tufts.edu/concern/videos/jh344473g/transcriptonly",
      label: { en: "How Huygens measured the fall in the first second", he: "איך מדד הויגנס את הנפילה בשנייה הראשונה" },
      publisher: "Tufts University",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Atwood/",
      label: { en: "George Atwood and his machine", he: "ג׳ורג׳ אטווד והמכונה שלו" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://bgo.ogs.it/sites/default/files/2023-08/bgta40.3.4_MORELLI.pdf",
      label: { en: "From the Potsdam value to the network of 1971", he: "מהערך של פוטסדאם אל הרשת של 1971" },
      publisher: "Bollettino di Geofisica Teorica ed Applicata",
    },
    {
      url: "https://arxiv.org/pdf/1008.2884",
      label: { en: "Inside a gravimeter with a falling corner cube", he: "בתוך גרווימטר עם מחזיר אור נופל" },
      publisher: "arXiv",
    },
    {
      url: "https://pubs.usgs.gov/fs/fs-0239-95/fs-0239-95.pdf",
      label: { en: "What gravity surveys are used for", he: "למה משמשים סקרי כבידה" },
      publisher: "USGS",
    },
    {
      url: "https://www.keele.ac.uk/geophysics/microgravity/applications/",
      label: { en: "Finding cavities and falling groundwater with a gravimeter", he: "איתור חללים וירידת מי תהום בעזרת גרווימטר" },
      publisher: "Keele University",
    },
    {
      url: "https://www.aps.org/apsnews/2008/06/1798-cavendish-weighs-world",
      label: { en: "Cavendish weighs the world, 1798", he: "קוונדיש שוקל את העולם, 1798" },
      publisher: "American Physical Society",
    },
    {
      url: "https://gi.copernicus.org/articles/15/65/2026/",
      label: { en: "The accuracy of absolute gravimeters", he: "הדיוק של גרווימטרים מוחלטים" },
      publisher: "Geoscientific Instrumentation, Methods and Data Systems",
    },
  ],
};
