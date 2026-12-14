import type { TermArticle } from "./types";

export const epicycle: TermArticle = {
  seo: {
    title: {
      en: "Epicycle: Ptolemy's Model and Retrograde Motion",
      he: "אפיציקל: המודל של תלמי ותנועת הנסיגה",
    },
    description: {
      en: "What an epicycle is, how it makes planets loop backwards, how Earth's distance to them changes, and why the Sun-centred model shows the same sky.",
      he: "מהו אפיציקל, איך הוא גורם לכוכבי הלכת לנוע לאחור, איך משתנה המרחק שלהם מכדור הארץ, ולמה המודל שהשמש במרכזו מראה אותם שמיים.",
    },
  },
  definition: [
    {
      en: "An epicycle is a small circle whose centre travels along a larger circle, called the deferent. In ancient astronomy a planet rode on the epicycle while the deferent carried it round the Earth, and the two motions together made the planet stop, run backwards and go forwards again in the sky.",
      he: "אפיציקל הוא מעגל קטן שמרכזו נע לאורך מעגל גדול יותר, שנקרא דפרנט. באסטרונומיה העתיקה כוכב הלכת נע על האפיציקל, והדפרנט נשא אותו סביב כדור הארץ. שתי התנועות יחד גרמו לו לעצור בשמיים, לנוע לאחור ולהמשיך שוב קדימה.",
    },
    {
      en: "The device answered a real puzzle. Night after night the planets drift eastwards against the stars, but now and then each one slows down, reverses for some weeks or months, and then resumes its course. This is *retrograde motion*. Greek astronomers wanted to explain it with steady motion in circles, and two circles are enough.",
      he: "הרעיון ענה על חידה אמיתית. לילה אחרי לילה כוכבי הלכת זזים מזרחה על רקע הכוכבים, אבל מדי פעם כל אחד מהם מאט, נע לאחור במשך שבועות או חודשים, ואז חוזר למסלולו. זו *תנועת נסיגה*. האסטרונומים היוונים רצו להסביר אותה בתנועה קבועה במעגלים, ושני מעגלים מספיקים.",
    },
    {
      en: "The direction of turning matters. In [[person:claudius-ptolemy|Ptolemy]]'s planetary models the epicycle turns the same way as the deferent. On the inner side of the epicycle, nearest the Earth, the planet therefore moves against the deferent, and if it is fast enough it goes backwards. That fits the sky: Mars, Jupiter and Saturn look brightest around the middle of their backward run, because they are closest then. The figure plots the distance to show it.",
      he: "כיוון הסיבוב חשוב. במודלים של [[person:claudius-ptolemy|תלמי]] לכוכבי הלכת האפיציקל מסתובב באותו כיוון כמו הדפרנט. לכן בצד הפנימי של האפיציקל, הקרוב לכדור הארץ, כוכב הלכת נע נגד כיוון הדפרנט, ואם הוא מהיר מספיק הוא הולך לאחור. זה מתאים לשמיים: מאדים, צדק ושבתאי נראים הכי בהירים בערך באמצע הנסיגה, כי אז הם הכי קרובים. האיור מראה זאת בגרף של המרחק.",
    },
    {
      scene: "EpicycleScene",
      caption: {
        en: "A planet on an epicycle, and its distance from the Earth. The amber circle is carried round the deferent while the planet runs round it. The backward stretches, in magenta, fall at the dips of the distance curve, when the planet is nearest.",
        he: "כוכב לכת על אפיציקל, והמרחק שלו מכדור הארץ. המעגל הצהוב נישא לאורך הדפרנט, וכוכב הלכת מקיף אותו. קטעי הנסיגה, במגנטה, נופלים בשקעים של עקומת המרחק, כשכוכב הלכת הכי קרוב.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How the two circles make a loop", he: "איך שני מעגלים יוצרים לולאה" },
      blocks: [
        {
          en: "Three numbers fix the simple model: the size of the epicycle compared with the deferent, the time for one trip round the deferent, and the time from one loop to the next. Ptolemy set every deferent radius at 60 parts, because the model predicts directions and needs only the ratio. For Mars he took an epicycle of 39;30 parts, which is 39½ in base 60. The modern orbits of the Earth and Mars give 39.4.",
          he: "שלושה מספרים קובעים את המודל הפשוט: גודל האפיציקל ביחס לדפרנט, זמן ההקפה של הדפרנט, והזמן מלולאה ללולאה. תלמי קבע לכל דפרנט רדיוס של 60 חלקים, כי המודל מנבא כיוונים וצריך רק את היחס. למאדים הוא בחר אפיציקל של 39;30 חלקים, כלומר 39½ בבסיס 60. המסלולים המודרניים של כדור הארץ ומאדים נותנים 39.4.",
        },
        {
          en: "A loop does not appear by itself. The planet must move round its epicycle fast enough to beat the motion of the deferent at the nearest point. Ptolemy credits the exact condition for the stationary points to Apollonius of Perga. With the rhythm of Mars, the epicycle must be larger than about 0.53 of the deferent. Below that, the planet slows down but never turns back.",
          he: "לולאה לא נוצרת מעצמה. כוכב הלכת צריך להקיף את האפיציקל מהר מספיק כדי לגבור על תנועת הדפרנט בנקודה הקרובה ביותר. תלמי מייחס את התנאי המדויק לנקודות העצירה לאפולוניוס מפרגה. בקצב של מאדים, האפיציקל חייב להיות גדול מכ־0.53 מהדפרנט. מתחת לזה כוכב הלכת מאט, אבל אף פעם לא חוזר לאחור.",
        },
      ],
    },
    {
      title: { en: "Why it worked: the same sky from the Sun", he: "למה זה עבד: אותם שמיים, והשמש במרכז" },
      blocks: [
        {
          en: "Epicycles were no lucky guess. What we see is the direction from the Earth to the planet, and that depends on two motions: the planet's round the Sun and the Earth's round the Sun. For Mars, Jupiter and Saturn the deferent plays the part of the planet's own orbit, and the epicycle plays the part of the Earth's. For Mercury and Venus the roles are swapped.",
          he: "האפיציקלים לא היו ניחוש מוצלח. מה שאנחנו רואים הוא הכיוון מכדור הארץ לכוכב הלכת, והוא תלוי בשתי תנועות: של כוכב הלכת סביב השמש ושל כדור הארץ סביב השמש. אצל מאדים, צדק ושבתאי הדפרנט ממלא את תפקיד המסלול של כוכב הלכת עצמו, והאפיציקל את תפקיד המסלול של כדור הארץ. אצל כוכב חמה ונוגה התפקידים מתחלפים.",
        },
        {
          en: "Adding two arrows in either order gives the same result. So with circular orbits the Earth-centred and Sun-centred pictures give exactly the same line of sight at every moment. It also explains an oddity of the old system: the arm of each outer planet's epicycle always had to stay parallel to the direction of the Sun. From the Earth alone that is a coincidence. From the Sun it is obvious.",
          he: "חיבור של שני חצים נותן אותה תוצאה בכל סדר. לכן, כשהמסלולים מעגליים, התמונה שכדור הארץ במרכזה והתמונה שהשמש במרכזה נותנות בכל רגע בדיוק אותו קו ראייה. זה גם מסביר מוזרות של השיטה הישנה: הזרוע של האפיציקל אצל כל כוכב לכת חיצוני הייתה חייבת להישאר תמיד מקבילה לכיוון השמש. כשמסתכלים רק מכדור הארץ זה צירוף מקרים. מהשמש זה מובן מאליו.",
        },
        {
          scene: "EpicycleEquivalenceScene",
          caption: {
            en: "Earth at the centre or Sun at the centre: one line of sight. Both models show the same planet at the same moment, and the two lines stay parallel. Below, the direction among the stars comes out the same from both, backward stretch included.",
            he: "כדור הארץ במרכז או השמש במרכז: קו ראייה אחד. שני המודלים מראים אותו כוכב לכת באותו רגע, ושני הקווים נשארים מקבילים. למטה, הכיוון בין הכוכבים יוצא זהה בשניהם, כולל קטע הנסיגה.",
          },
        },
      ],
    },
    {
      title: { en: "The eccentric and the equant", he: "האקסצנטר והאקוואנט" },
      blocks: [
        {
          en: "Real orbits are not centred circles and planets do not keep a steady speed, so a plain deferent and epicycle drift away from the sky. Loops of Mars differ in size and spacing depending on where in the zodiac they happen. Ptolemy dealt with this in two steps. He moved the centre of the deferent away from the Earth, which makes it an *eccentric*. Then he let the epicycle's centre move at a steady rate as seen from a third point, the *equant*, as far from the deferent's centre as the Earth but on the other side. Mercury needed a more complicated arrangement.",
          he: "מסלולים אמיתיים אינם מעגלים ממורכזים, וכוכבי הלכת לא שומרים על מהירות קבועה. לכן דפרנט ואפיציקל פשוטים סוטים עם הזמן מהשמיים. הלולאות של מאדים שונות בגודלן ובמרווחים ביניהן, לפי המקום בגלגל המזלות שבו הן קורות. תלמי טיפל בזה בשני צעדים. הוא הרחיק את מרכז הדפרנט מכדור הארץ, וכך נוצר *אקסצנטר*. אחר כך קבע שמרכז האפיציקל ינוע בקצב קבוע כשמסתכלים עליו מנקודה שלישית, *האקוואנט*, שמרחקה ממרכז הדפרנט כמו של כדור הארץ, אבל בצד השני. כוכב חמה דרש סידור מורכב יותר.",
        },
        {
          en: "The equant was his boldest idea and the most criticised. It imitates very well what [[person:johannes-kepler|Kepler]] later found: a planet speeds up when it is near the Sun. But it also means that the epicycle's centre does not move evenly along its own circle, which broke the rule of uniform circular motion. Astronomers connected with the observatory at Maragha in Persia, and later Ibn al-Shatir in Damascus, replaced the equant with extra small circles that each turn evenly.",
          he: "האקוואנט היה הרעיון הנועז ביותר שלו, וגם זה שספג הכי הרבה ביקורת. הוא מחקה היטב את מה ש[[person:johannes-kepler|קפלר]] גילה אחר כך: כוכב לכת מאיץ כשהוא קרוב לשמש. אבל פירושו גם שמרכז האפיציקל לא נע בקצב אחיד לאורך המעגל שלו, וזה שבר את הכלל של תנועה מעגלית אחידה. אסטרונומים שהיו קשורים למצפה במראגה שבפרס, ואחריהם אבן א־שאטר בדמשק, החליפו את האקוואנט במעגלים קטנים נוספים שכל אחד מהם מסתובב בקצב אחיד.",
        },
      ],
    },
    {
      title: { en: "Two popular stories that are wrong", he: "שני סיפורים נפוצים ושגויים" },
      blocks: [
        {
          en: "The first story says that astronomers kept piling epicycles on epicycles until the system collapsed under its own weight. The historian Owen Gingerich recomputed the Alfonsine Tables of the 13th century and found plain Ptolemaic theory: an eccentric, an equant and a single epicycle for each outer planet. The same simple scheme was still used to predict planetary positions around 1500.",
          he: "הסיפור הראשון אומר שהאסטרונומים ערמו אפיציקלים על אפיציקלים עד שהשיטה קרסה תחת משקלה. ההיסטוריון אוון גינגריץ׳ חישב מחדש את הלוחות האלפונסיניים מהמאה ה־13 ומצא בהם את התאוריה הפשוטה של תלמי: אקסצנטר, אקוואנט ואפיציקל אחד לכל כוכב לכת חיצוני. באותה שיטה פשוטה עדיין חזו את מיקומי כוכבי הלכת סביב שנת 1500.",
        },
        {
          en: "The second says that [[person:nicolaus-copernicus|Copernicus]] needed fewer epicycles. He did remove the large ones that make the planets loop, because in his system the Earth's own motion does that work. But he also refused the equant and put small circles in its place. Counting the circles for motion along the zodiac, Gingerich gives 18 for Copernicus and 15 for Ptolemy. The gain was a different one: one cause for all the loops, and a fixed order and scale for the planets. The need for epicycles ended when Kepler replaced circles with the [[term:ellipse|ellipse]].",
          he: "השני אומר ש[[person:nicolaus-copernicus|קופרניקוס]] הסתפק בפחות אפיציקלים. הוא אכן ביטל את הגדולים, אלה שיוצרים את הלולאות, כי בשיטה שלו תנועת כדור הארץ עושה את העבודה הזאת. אבל הוא גם דחה את האקוואנט ושם במקומו מעגלים קטנים. לפי הספירה של גינגריץ׳, של המעגלים הדרושים לתנועה לאורך גלגל המזלות, לקופרניקוס יש 18 ולתלמי 15. הרווח היה אחר: סיבה אחת לכל הלולאות, וסדר וקנה מידה קבועים לכוכבי הלכת. הצורך באפיציקלים נעלם כשקפלר החליף את המעגלים ב[[term:ellipse|אליפסה]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "x = R\\cos\\omega t + r\\cos\\Omega t, \\qquad y = R\\sin\\omega t + r\\sin\\Omega t",
      text: {
        en: "Position of the planet with the Earth at the origin. R and r are the radii of the deferent and the epicycle, ω and Ω the rates at which the two arms turn. Both have the same sign.",
        he: "מיקום כוכב הלכת כשכדור הארץ בראשית הצירים. R ו־r הם הרדיוסים של הדפרנט ושל האפיציקל, ו־ω ו־Ω הם קצבי הסיבוב של שתי הזרועות. לשניהם אותו סימן.",
      },
    },
    {
      tex: "d = \\sqrt{R^2 + r^2 + 2Rr\\cos\\varphi}, \\qquad \\varphi = (\\Omega - \\omega)\\,t",
      text: {
        en: "Distance from the Earth. It runs from R + r, when the arms point the same way, down to R − r, when they point opposite ways.",
        he: "המרחק מכדור הארץ. הוא נע בין R + r, כשהזרועות פונות לאותו כיוון, ל־R − r, כשהן פונות לכיוונים מנוגדים.",
      },
    },
    {
      tex: "r\\,\\Omega > R\\,\\omega",
      text: {
        en: "The condition for backward motion when r is smaller than R: at the nearest point, the speed on the epicycle must beat the speed of the deferent.",
        he: "התנאי לתנועה לאחור כש־r קטן מ־R: בנקודה הקרובה ביותר המהירות על האפיציקל חייבת לגבור על מהירות הדפרנט.",
      },
    },
    {
      tex: "\\frac{r}{R} = \\frac{a_{\\text{Earth}}}{a_{\\text{planet}}}",
      text: {
        en: "For an outer planet, the epicycle ratio is the Earth's distance from the Sun divided by the planet's. For Mercury and Venus the fraction is turned over.",
        he: "אצל כוכב לכת חיצוני, יחס האפיציקל הוא המרחק של כדור הארץ מהשמש חלקי המרחק של כוכב הלכת ממנה. אצל כוכב חמה ונוגה השבר מתהפך.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    },
  ],
  table: {
    title: { en: "Ptolemy's epicycles and the modern orbits", he: "האפיציקלים של תלמי והמסלולים המודרניים" },
    intro: {
      en: "Epicycle radius when the deferent is 60. The modern column comes from the planets' mean distances from the Sun. Days spent moving backwards are computed for circular orbits; real loops vary around these values, most of all for Mercury and Mars.",
      he: "רדיוס האפיציקל כשהדפרנט הוא 60. העמודה המודרנית מחושבת מהמרחקים הממוצעים של כוכבי הלכת מהשמש. ימי הנסיגה מחושבים למסלולים מעגליים; הלולאות האמיתיות נעות סביב הערכים האלה, ובעיקר אצל כוכב חמה ומאדים.",
    },
    header: [
      { en: "Planet", he: "כוכב לכת" },
      { en: "Ptolemy's epicycle", he: "האפיציקל של תלמי" },
      { en: "From modern orbits", he: "לפי המסלולים המודרניים" },
      { en: "Loop to loop (days)", he: "מלולאה ללולאה (ימים)" },
      { en: "Moving backwards (days)", he: "בתנועה לאחור (ימים)" },
    ],
    rows: [
      [{ en: "Mercury", he: "כוכב חמה" }, "22.5", "23.2", "116", "23"],
      [{ en: "Venus", he: "נוגה" }, "43.2", "43.4", "584", "42"],
      [{ en: "Mars", he: "מאדים" }, "39.5", "39.4", "780", "73"],
      [{ en: "Jupiter", he: "צדק" }, "11.5", "11.5", "399", "121"],
      [{ en: "Saturn", he: "שבתאי" }, "6.5", "6.3", "378", "138"],
    ],
  },
  timeline: [
    {
      year: { en: "About 200 BC", he: "סביב 200 לפנה״ס" },
      title: { en: "Apollonius studies the epicycle", he: "אפולוניוס חוקר את האפיציקל" },
      text: {
        en: "Apollonius of Perga compares epicycles with off-centre circles and works out where a planet stands still. His own text is lost; we know of it through Ptolemy.",
        he: "אפולוניוס מפרגה משווה בין אפיציקלים למעגלים לא ממורכזים ומחשב היכן כוכב לכת עוצר. הטקסט שלו אבד, ואנחנו מכירים אותו דרך תלמי.",
      },
    },
    {
      year: { en: "2nd century BC", he: "המאה ה־2 לפנה״ס" },
      title: { en: "Hipparchus compares two hypotheses", he: "היפרכוס משווה בין שתי השערות" },
      text: {
        en: "[[person:hipparchus|Hipparchus]] remarks that an off-centre circle and an epicycle give the same motion, and that mathematicians should ask why.",
        he: "[[person:hipparchus|היפרכוס]] מציין שמעגל לא ממורכז ואפיציקל נותנים אותה תנועה, ושראוי שהמתמטיקאים ישאלו למה.",
      },
    },
    {
      year: { en: "About AD 150", he: "סביב 150 לספירה" },
      title: { en: "Ptolemy's Almagest", he: "האלמגסט של תלמי" },
      text: {
        en: "Ptolemy combines deferent, epicycle and equant into tables that predict the position of every planet known at the time.",
        he: "תלמי מחבר דפרנט, אפיציקל ואקוואנט ללוחות שמנבאים את המיקום של כל כוכב לכת שהיה ידוע אז.",
      },
    },
    {
      year: { en: "13th century", he: "המאה ה־13" },
      title: { en: "The Maragha astronomers", he: "האסטרונומים של מראגה" },
      text: {
        en: "Nasir al-Din al-Tusi and his colleagues build models without the equant. The Tusi couple makes a straight back-and-forth motion out of two turning circles.",
        he: "נסיר א־דין א־טוסי ועמיתיו בונים מודלים בלי אקוואנט. ״זוג טוסי״ יוצר משני מעגלים מסתובבים תנועה ישרה הלוך ושוב.",
      },
    },
    {
      year: { en: "14th century", he: "המאה ה־14" },
      title: { en: "Ibn al-Shatir in Damascus", he: "אבן א־שאטר בדמשק" },
      text: {
        en: "He replaces eccentric and equant with secondary epicycles. His model of the Moon is mathematically the same as the one Copernicus used later; how the idea might have travelled is still debated.",
        he: "הוא מחליף את האקסצנטר והאקוואנט באפיציקלים משניים. מודל הירח שלו זהה מתמטית לזה שקופרניקוס השתמש בו אחר כך. איך הרעיון אולי הגיע אליו, על כך עדיין מתווכחים.",
      },
    },
    {
      year: "1543",
      title: { en: "Copernicus puts the Sun in the middle", he: "קופרניקוס מציב את השמש במרכז" },
      text: {
        en: "*De revolutionibus* explains the backward loops by the Earth's own motion. Small epicycles remain, to account for the uneven speeds.",
        he: "*De revolutionibus* מסביר את הלולאות לאחור בתנועה של כדור הארץ עצמו. אפיציקלים קטנים נשארים, כדי להסביר את המהירויות הלא אחידות.",
      },
    },
    {
      year: "1609",
      title: { en: "Kepler's ellipse", he: "האליפסה של קפלר" },
      text: {
        en: "In *Astronomia nova* Kepler shows from [[person:tycho-brahe|Tycho Brahe]]'s observations of Mars that its orbit is not a circle. One ellipse does the work of the remaining circles.",
        he: "ב־*Astronomia nova* קפלר מראה, מתוך התצפיות של [[person:tycho-brahe|טיכו ברהה]] במאדים, שהמסלול שלו אינו מעגל. אליפסה אחת עושה את העבודה של המעגלים שנותרו.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between an epicycle and a deferent?",
        he: "מה ההבדל בין אפיציקל לדפרנט?",
      },
      answer: {
        en: "The deferent is the large circle around the Earth. The epicycle is the small circle whose centre rides on the deferent, and the planet sits on the epicycle.",
        he: "הדפרנט הוא המעגל הגדול סביב כדור הארץ. האפיציקל הוא המעגל הקטן שמרכזו נע על הדפרנט, וכוכב הלכת נמצא על האפיציקל.",
      },
    },
    {
      question: { en: "How do epicycles explain retrograde motion?", he: "איך אפיציקלים מסבירים את תנועת הנסיגה?" },
      answer: {
        en: "Both circles turn the same way, so on the side of the epicycle nearest the Earth the planet moves against the deferent. Where that backward speed wins, the planet appears to reverse among the stars.",
        he: "שני המעגלים מסתובבים באותו כיוון, ולכן בצד של האפיציקל הקרוב לכדור הארץ כוכב הלכת נע נגד כיוון הדפרנט. היכן שהמהירות הזאת גוברת, נראה שכוכב הלכת חוזר לאחור בין הכוכבים.",
      },
    },
    {
      question: { en: "Did Copernicus use epicycles?", he: "האם קופרניקוס השתמש באפיציקלים?" },
      answer: {
        en: "Yes. He no longer needed them for the backward loops, but he kept small ones for the planets' uneven speeds. By one careful count his system had 18 circles against Ptolemy's 15.",
        he: "כן. הוא כבר לא היה צריך אותם ללולאות לאחור, אבל השאיר אפיציקלים קטנים בשביל המהירויות הלא אחידות של כוכבי הלכת. לפי ספירה קפדנית אחת היו בשיטה שלו 18 מעגלים, לעומת 15 אצל תלמי.",
      },
    },
    {
      question: { en: "Is the epicycle model wrong?", he: "האם מודל האפיציקלים שגוי?" },
      answer: {
        en: "As a picture of what the planets really circle, yes. As a way to compute their direction it is sound geometry, and for circular orbits it matches the Sun-centred model exactly.",
        he: "כתיאור של מה שכוכבי הלכת באמת מקיפים, כן. כדרך לחשב את הכיוון שלהם זו גאומטריה תקינה, ובמסלולים מעגליים היא מתאימה בדיוק למודל שהשמש במרכזו.",
      },
    },
  ],
  related: ["ellipse", "eccentricity", "focus", "semi-major-axis", "astrolabe", "fourier-series", "precession-of-equinoxes"],
  links: [
    {
      url: "https://people.sc.fsu.edu/~dduke/lectures/lecture5.pdf",
      label: {
        en: "Ancient planetary models, with Ptolemy's values beside the modern ones (Dennis Duke)",
        he: "מודלים עתיקים של כוכבי הלכת, עם הערכים של תלמי לצד המודרניים (דניס דיוק)",
      },
      publisher: "Florida State University",
    },
    {
      url: "https://people.clas.ufl.edu/ufhatch/2022/07/28/summary-of-ptolemaic-astronomy",
      label: {
        en: "Summary of Ptolemaic astronomy: epicycle, eccentric and equant",
        he: "סיכום האסטרונומיה של תלמי: אפיציקל, אקסצנטר ואקוואנט",
      },
      publisher: "University of Florida",
    },
    {
      url: "https://dash.harvard.edu/handle/1/4258973",
      label: {
        en: "Owen Gingerich, “Crisis” versus Aesthetic in the Copernican Revolution",
        he: "אוון גינגריץ׳, ״משבר״ מול אסתטיקה במהפכה הקופרניקנית",
      },
      publisher: "Harvard University",
    },
    {
      url: "https://islamsci.mcgill.ca/RASI/BEA/Ibn_al-Shatir_BEA.htm",
      label: {
        en: "Ibn al-Shatir, in the Biographical Encyclopedia of Astronomers",
        he: "אבן א־שאטר, באנציקלופדיה הביוגרפית של האסטרונומים",
      },
      publisher: "McGill University",
    },
    {
      url: "https://ssd.jpl.nasa.gov/planets/approx_pos.html",
      label: { en: "Orbital elements of the planets", he: "נתוני המסלולים של כוכבי הלכת" },
      publisher: "NASA / JPL",
    },
  ],
};
