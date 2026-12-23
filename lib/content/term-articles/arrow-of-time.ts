import type { TermArticle } from "./types";

export const arrowOfTime: TermArticle = {
  seo: {
    title: {
      en: "Arrow of Time: Why Time Runs One Way, with Two Experiments",
      he: "חץ הזמן: למה הזמן רץ בכיוון אחד, עם שני ניסויים",
    },
    description: {
      en: "The arrow of time is the difference between past and future. Turn a gas back towards its past, and watch films so small that time seems to run backwards.",
      he: "חץ הזמן הוא ההבדל בין העבר לעתיד. החזירו גז אל העבר שלו, וצפו בסרטים כל כך קטנים שהזמן נראה בהם כאילו הוא רץ לאחור.",
    },
  },
  definition: [
    {
      en: "The arrow of time is the difference between past and future that we see in the behaviour of things. Milk mixes into coffee and never separates out, hot soup cools, and we remember yesterday but not tomorrow.",
      he: "חץ הזמן הוא ההבדל בין העבר לעתיד כפי שהוא נראה בהתנהגות של דברים. חלב מתערבב בקפה ולעולם לא נפרד ממנו, מרק חם מתקרר, ואנחנו זוכרים את אתמול אבל לא את מחר.",
    },
    {
      en: "The puzzle is that the laws that move the molecules have no such difference. Film two molecules colliding, play the film backwards, and you see another collision that obeys the same laws. The arrow appears only in crowds. Physicists measure it with [[term:entropy|entropy]]: the future is the direction in which the total entropy grows, as the [[term:second-law-of-thermodynamics|second law of thermodynamics]] says.",
      he: "החידה היא שבחוקים שמזיזים את המולקולות אין הבדל כזה. צלמו שתי מולקולות מתנגשות, הקרינו את הסרט לאחור, ותראו התנגשות אחרת שמצייתת לאותם חוקים. החץ מופיע רק בהמון. בפיזיקה מודדים אותו בעזרת [[term:entropy|אנטרופיה]]: העתיד הוא הכיוון שבו האנטרופיה הכוללת גדלה, כפי שאומר [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]].",
    },
    {
      en: "The name comes from the astronomer [[person:arthur-eddington|Arthur Eddington]]. In a book of 1928 he wrote that if we follow the arrow and find more and more of the random element in the world, the arrow points to the future, and he added: “That is the only distinction known to physics.”",
      he: "השם בא מהאסטרונום [[person:arthur-eddington|ארתור אדינגטון]]. בספר מ־1928 הוא כתב שאם עוקבים אחרי החץ ומוצאים בעולם יותר ויותר מן היסוד האקראי, החץ מצביע אל העתיד, והוסיף: ״זוהי ההבחנה היחידה שהפיזיקה מכירה.״",
    },
  ],
  sections: [
    {
      title: { en: "Can a gas be sent back to its past?", he: "האם אפשר להחזיר גז אל העבר שלו?" },
      blocks: [
        {
          en: "In 1876 [[person:josef-loschmidt|Josef Loschmidt]] put the puzzle to [[person:ludwig-boltzmann|Ludwig Boltzmann]] in its sharpest form. Let a gas spread out from a corner of a box. Then turn the velocity of every molecule exactly round. Each one retraces its path, collision by collision, and the gas goes back into the corner while its entropy falls. No law of motion is broken.",
          he: "ב־1876 הציג [[person:josef-loschmidt|יוזף לושמידט]] ל[[person:ludwig-boltzmann|לודוויג בולצמן]] את החידה בצורתה החדה ביותר. תנו לגז להתפשט מפינה של קופסה. אז הפכו בדיוק את המהירות של כל מולקולה. כל אחת חוזרת על עקבותיה, התנגשות אחר התנגשות, והגז חוזר לפינה בזמן שהאנטרופיה שלו יורדת. אף חוק תנועה לא הופר.",
        },
        {
          en: "On a computer we can do what Loschmidt could only imagine. The 144 discs here collide like tiny billiard balls.",
          he: "במחשב אפשר לעשות את מה שלושמידט יכול היה רק לדמיין. 144 הדיסקיות כאן מתנגשות כמו כדורי ביליארד זעירים.",
        },
        {
          scene: "LoschmidtReversalScene",
          caption: {
            en: "Loschmidt's reversal: a gas sent back to where it began. The discs spread from the shaded corner, and at the marked moment every velocity is turned round. Turned exactly, they gather in the corner again. Add an error of one part in a million and part of the gas never finds its way. The later the turn, the smaller the error that ruins it.",
            he: "ההיפוך של לושמידט: גז שנשלח בחזרה למקום שבו התחיל. הדיסקיות מתפשטות מהפינה המוצללת, וברגע המסומן כל המהירויות מתהפכות. בהיפוך מדויק הן מתאספות שוב בפינה. הוסיפו שגיאה של חלק אחד למיליון, וחלק מהגז לא ימצא את הדרך. ככל שההיפוך מאוחר יותר, שגיאה קטנה יותר מקלקלת אותו.",
          },
        },
        {
          en: "So the way back exists, but it is as narrow as a knife edge. Each collision makes a small error many times larger, and after a few collisions a disc misses the partner it had to hit. The way forward has no such weakness: nudge the spreading gas and it still spreads.",
          he: "אם כך, הדרך חזרה קיימת, אבל היא צרה כחוד הסכין. כל התנגשות מגדילה שגיאה קטנה פי כמה וכמה, ואחרי כמה התנגשויות דיסקית מחמיצה את השותפה שהייתה אמורה לפגוע בה. לדרך קדימה אין חולשה כזאת: דחפו מעט את הגז המתפשט, והוא עדיין מתפשט.",
        },
        {
          en: "Look also at what happens after a perfect return. The discs meet in the corner and spread out again. The low point of the curve looks the same on both sides, and entropy grows away from it in both directions of time. The arrow points away from the special moment. It is not hidden in the collisions.",
          he: "שימו לב גם למה שקורה אחרי חזרה מושלמת. הדיסקיות נפגשות בפינה ומתפשטות שוב. סביב הנקודה הנמוכה העקומה נראית אותו דבר משני הצדדים, והאנטרופיה גדלה ממנה והלאה בשני כיווני הזמן. החץ מצביע הרחק מן הרגע המיוחד. הוא לא מסתתר בהתנגשויות.",
        },
        {
          heading: { en: "It has been done with real atoms", he: "זה נעשה עם אטומים אמיתיים" },
        },
        {
          en: "Nobody can turn round the molecules of a gas, but atomic nuclei in a magnetic field are easier. In 1950 Erwin Hahn found that nuclear spins that had drifted out of step could be brought back together by a pulse of radio waves. They returned a signal that seemed lost, the *spin echo*. Magnetic resonance uses such echoes to this day. As with the discs, the echo grows weaker the longer one waits.",
          he: "אף אחד לא יכול להפוך את מולקולות הגז, אבל עם גרעיני אטומים בשדה מגנטי זה קל יותר. ב־1950 גילה ארווין האן שספינים של גרעינים שיצאו מתיאום יכולים לחזור אליו בעזרת פולס של גלי רדיו. הם החזירו אות שנראה אבוד, *הד ספין*. תהודה מגנטית משתמשת בהדים כאלה עד היום. כמו עם הדיסקיות, ההד נחלש ככל שמחכים יותר.",
        },
      ],
    },
    {
      title: { en: "How small can the arrow be?", he: "כמה קטן יכול החץ להיות?" },
      blocks: [
        {
          en: "If the arrow belongs to crowds, it should blur when the crowd is small, and it does. In 2002 a group in Canberra pulled a plastic bead a few thousandths of a millimetre wide through water with a trap made of light. Usually the trap did work on the bead and the water warmed up. In some short films it went the other way: the kicks of the water carried the bead ahead, and for a second or two entropy fell.",
          he: "אם החץ שייך להמון, הוא צריך להיטשטש כשההמון קטן, וכך אכן קורה. ב־2002 משכה קבוצה בקנברה חרוז פלסטיק ברוחב של כמה אלפיות המילימטר דרך מים, בעזרת מלכודת עשויה אור. בדרך כלל המלכודת עשתה עבודה על החרוז והמים התחממו. בחלק מהסרטים הקצרים זה הלך הפוך: הבעיטות של המים נשאו את החרוז קדימה, ובמשך שנייה או שתיים האנטרופיה ירדה.",
        },
        {
          scene: "DraggedBeadScene",
          caption: {
            en: "A film so small that time can seem to run backwards. A trap of light pulls a bead through water, and the graph counts the entropy made. After three seconds almost every run is above zero. In the first second about one run in seven is below it, and its film looks more natural when played in reverse.",
            he: "סרט כל כך קטן שהזמן יכול להיראות בו כאילו הוא רץ לאחור. מלכודת אור מושכת חרוז במים, והגרף סופר את האנטרופיה שנוצרה. אחרי שלוש שניות כמעט כל הריצות נמצאות מעל האפס. אחרי שנייה אחת, בערך אחת משבע נמצאת מתחתיו, והסרט שלה נראה טבעי יותר כשהוא מוקרן לאחור.",
          },
        },
        {
          en: "The rule is simple. If a film shows an amount S of entropy being made, it is $e^{S/k}$ times more likely to have happened that way than the reverse, where k is the [[term:boltzmann-constant|Boltzmann constant]]. With S equal to one k you may well guess wrong. With five k you are right more than 99 times in 100. Everyday events make so much entropy that the odds have more digits than could ever be printed.",
          he: "הכלל פשוט. אם בסרט נוצרת אנטרופיה בכמות S, הסיכוי שזה קרה כך גדול פי $e^{S/k}$ מהסיכוי שזה קרה הפוך, כאשר k הוא [[term:boltzmann-constant|קבוע בולצמן]]. כש־S שווה ל־k אחד בהחלט אפשר לטעות בניחוש. עם חמישה k תצדקו יותר מ־99 פעמים מתוך 100. אירועים יומיומיים יוצרים כל כך הרבה אנטרופיה, שמספר הספרות של היחס הזה גדול ממה שאפשר אי פעם להדפיס.",
        },
      ],
    },
    {
      title: { en: "Where the arrow comes from", he: "מאיפה בא החץ" },
      blocks: [
        {
          en: "The discs spread because they began in a corner. In the same way coffee and milk can mix today because they began apart. That order had to come from somewhere: the milk from a cow, the cow from grass, the grass from sunlight, the Sun from a thin cloud of gas. Each step leads back to a state of lower total entropy. Follow the chain and you reach the early universe.",
          he: "הדיסקיות מתפשטות כי הן התחילו בפינה. באותו אופן קפה וחלב יכולים להתערבב היום כי הם התחילו בנפרד. הסדר הזה היה חייב לבוא ממקום כלשהו: החלב מהפרה, הפרה מהעשב, העשב מאור השמש, והשמש מענן גז דליל. כל צעד מוביל אחורה למצב שהאנטרופיה הכוללת בו נמוכה יותר. עקבו אחרי השרשרת ותגיעו ליקום המוקדם.",
        },
        {
          en: "Most physicists therefore accept that the universe began with very low entropy. This is called the [[term:past-hypothesis|past hypothesis]]. It explains why every arrow around us points the same way. It does not explain why the beginning was like that, and nobody knows. The [[/thermodynamics/the-arrow-of-time|topic on the arrow of time]] follows this question further, with Zermelo's objection and Maxwell's demon.",
          he: "לכן רוב הפיזיקאים מקבלים שהיקום התחיל באנטרופיה נמוכה מאוד. לזה קוראים [[term:past-hypothesis|השערת העבר]]. היא מסבירה למה כל החצים סביבנו מצביעים לאותו כיוון. היא לא מסבירה למה ההתחלה הייתה כזאת, ואף אחד לא יודע. [[/thermodynamics/the-arrow-of-time|הנושא על חץ הזמן]] ממשיך עם השאלה הזאת, עם ההתנגדות של צרמלו והשד של מקסוול.",
        },
        {
          heading: { en: "One exception in the laws", he: "חריג אחד בחוקים" },
        },
        {
          en: "The laws are not perfectly symmetric after all. The weak force, which acts in some radioactive decays, tells the two directions of time apart. In 2012 the BaBar experiment in California saw it directly: particles called B mesons changed from one form to another at a different rate than they changed back. The effect is real but plays no part in melting ice or mixing milk. It would not give an arrow to a cup of coffee.",
          he: "בכל זאת, החוקים לא סימטריים לגמרי. הכוח החלש, שפועל בחלק מההתפרקויות הרדיואקטיביות, מבחין בין שני כיווני הזמן. ב־2012 ראה זאת ישירות ניסוי ⁦BaBar⁩ בקליפורניה: חלקיקים שנקראים מזוני B עברו מצורה אחת לאחרת בקצב שונה מהקצב שבו עברו בחזרה. התופעה אמיתית, אבל אין לה חלק בהפשרת קרח או בערבוב חלב. היא לא הייתה נותנת חץ לכוס קפה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{total}} \\ge 0",
      text: {
        en: "The arrow as a law. The entropy of a thing and its surroundings together does not fall on any scale we can see. One part may lose entropy if another gains more.",
        he: "החץ בתור חוק. האנטרופיה של דבר ושל סביבתו יחד לא יורדת בשום קנה מידה שאנחנו רואים. חלק אחד יכול לאבד אנטרופיה אם חלק אחר מרוויח יותר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
    {
      tex: "\\frac{P(+S)}{P(-S)} = e^{S/k}",
      text: {
        en: "The fluctuation theorem, for the bead and its trap. It compares the chance that a run makes entropy S with the chance that it loses as much. The second law is what is left when S is much larger than k.",
        he: "משפט התנודות, עבור החרוז והמלכודת. הוא משווה בין הסיכוי שריצה תיצור אנטרופיה S לסיכוי שהיא תאבד אותה כמות. החוק השני הוא מה שנשאר כש־S גדול בהרבה מ־k.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    },
    {
      tex: "m\\,\\frac{d^2x}{dt^2} = F(x)",
      text: {
        en: "Newton's law with a force that depends only on position. Time enters squared, so if x(t) is a possible motion, x(−t) is one too. This is why a film of two molecules has no arrow.",
        he: "חוק ניוטון עם כוח שתלוי רק במקום. הזמן מופיע בריבוע, ולכן אם ⁦x(t)⁩ היא תנועה אפשרית, גם ⁦x(−t)⁩ אפשרית. לכן לסרט של שתי מולקולות אין חץ.",
      },
    },
  ],
  table: {
    title: { en: "How sure can you be which way time runs?", he: "כמה אפשר להיות בטוחים לאן הזמן רץ?" },
    intro: {
      en: "The entropy made in each event, in units of k, and the odds that it runs forwards and not backwards. The surroundings are at 20 °C, except for the bead, which is in water at 30 °C.",
      he: "האנטרופיה שנוצרת בכל אירוע, ביחידות k, ופי כמה סביר יותר שהוא קורה קדימה ולא לאחור. הסביבה היא ב־⁦20 °C⁩, חוץ מהחרוז, שנמצא במים ב־⁦30 °C⁩.",
    },
    header: [
      { en: "Event", he: "אירוע" },
      { en: "Entropy made (k)", he: "אנטרופיה שנוצרה (k)" },
      { en: "Odds, forwards to backwards", he: "היחס בין קדימה לאחור" },
    ],
    rows: [
      [{ en: "One molecule gets twice the room", he: "מולקולה אחת מקבלת מקום כפול" }, "0.69", { en: "2 to 1", he: "2 ל־1" }],
      [{ en: "Average bead run, 1 second", he: "ריצת חרוז ממוצעת, שנייה אחת" }, "2.1", { en: "8 to 1", he: "8 ל־1" }],
      [{ en: "Average bead run, 3 seconds", he: "ריצת חרוז ממוצעת, 3 שניות" }, "15", { en: "3 million to 1", he: "3 מיליון ל־1" }],
      [{ en: "100 molecules get twice the room", he: "100 מולקולות מקבלות מקום כפול" }, "69", { en: "10³⁰ to 1", he: "⁦10³⁰⁩ ל־1" }],
      [{ en: "A 1 kg book falls 1 metre", he: "ספר של ⁦1 kg⁩ נופל מגובה מטר" }, "2.4 × 10²¹", { en: "1 followed by 10²¹ zeros", he: "1 ואחריו ⁦10²¹⁩ אפסים" }],
      [{ en: "A cup of tea cools from 80 to 79 °C", he: "כוס תה מתקררת מ־80 ל־⁦79 °C⁩" }, "3.5 × 10²²", { en: "1 followed by 10²² zeros", he: "1 ואחריו ⁦10²²⁩ אפסים" }],
      [{ en: "A 20 g ice cube melts", he: "קוביית קרח של ⁦20 g⁩ נמסה" }, "1.2 × 10²³", { en: "1 followed by 5 × 10²² zeros", he: "1 ואחריו ⁦5 × 10²²⁩ אפסים" }],
    ],
  },
  timeline: [
    {
      year: "1876",
      title: { en: "Turn the molecules round", he: "להפוך את המולקולות" },
      text: {
        en: "Josef Loschmidt objects that laws with no direction in time cannot by themselves prove that entropy must grow.",
        he: "יוזף לושמידט טוען שחוקים שאין להם כיוון בזמן לא יכולים להוכיח בעצמם שהאנטרופיה חייבת לגדול.",
      },
    },
    {
      year: "1896",
      title: { en: "Wait long enough", he: "לחכות די זמן" },
      text: {
        en: "[[person:ernst-zermelo|Ernst Zermelo]] adds that a closed system must one day return close to where it started, the [[term:poincare-recurrence|Poincaré recurrence]].",
        he: "[[person:ernst-zermelo|ארנסט צרמלו]] מוסיף שמערכת סגורה חייבת לחזור יום אחד קרוב לנקודת ההתחלה, [[term:poincare-recurrence|החזרה של פואנקרה]].",
      },
    },
    {
      year: "1928",
      title: { en: "The name", he: "השם" },
      text: {
        en: "Arthur Eddington writes of “time's arrow” in *The Nature of the Physical World*, based on his lectures in Edinburgh the year before.",
        he: "ארתור אדינגטון כותב על ״חץ הזמן״ בספרו *טבעו של העולם הפיזיקלי*, על סמך הרצאותיו באדינבורו שנה קודם לכן.",
      },
    },
    {
      year: "1950",
      title: { en: "Spins turned back", he: "ספינים שהוחזרו לאחור" },
      text: {
        en: "Erwin Hahn discovers the spin echo, a laboratory version of Loschmidt's reversal.",
        he: "ארווין האן מגלה את הד הספין, גרסת מעבדה של ההיפוך של לושמידט.",
      },
    },
    {
      year: "2002",
      title: { en: "Entropy seen to fall", he: "רואים אנטרופיה יורדת" },
      text: {
        en: "G. M. Wang and colleagues in Canberra follow a single bead in a light trap and count the short runs in which entropy goes down.",
        he: "⁦G. M. Wang⁩ ועמיתיו בקנברה עוקבים אחרי חרוז יחיד במלכודת אור, וסופרים את הריצות הקצרות שבהן האנטרופיה יורדת.",
      },
    },
    {
      year: "2012",
      title: { en: "An arrow in the weak force", he: "חץ בכוח החלש" },
      text: {
        en: "The BaBar experiment reports the first direct observation of a process that runs at a different rate from its own reverse.",
        he: "ניסוי ⁦BaBar⁩ מדווח על התצפית הישירה הראשונה בתהליך שקצבו שונה מקצב התהליך ההפוך לו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the arrow of time in simple words?", he: "מה זה חץ הזמן במילים פשוטות?" },
      answer: {
        en: "It is the fact that you can tell a film from the same film played backwards. Things mix, cool, break and wear out in one direction only, and that direction is what we call the future.",
        he: "זו העובדה שאפשר להבחין בין סרט לבין אותו סרט כשהוא מוקרן לאחור. דברים מתערבבים, מתקררים, נשברים ונשחקים בכיוון אחד בלבד, ולכיוון הזה אנחנו קוראים עתיד.",
      },
    },
    {
      question: { en: "Does the arrow mean that time flows?", he: "האם החץ אומר שהזמן זורם?" },
      answer: {
        en: "No. The arrow is about what happens in time: events are arranged differently towards the past and towards the future. An arrow on a map does not move either. Whether time itself flows is a question that physics has not settled.",
        he: "לא. החץ עוסק במה שקורה בתוך הזמן: האירועים מסודרים אחרת לכיוון העבר ולכיוון העתיד. גם חץ על מפה לא זז. השאלה אם הזמן עצמו זורם היא שאלה שהפיזיקה לא הכריעה בה.",
      },
    },
    {
      question: {
        en: "A refrigerator makes ice. Does it turn the arrow round?",
        he: "מקרר מייצר קרח. האם הוא הופך את החץ?",
      },
      answer: {
        en: "No. The entropy of the water falls as it freezes, but the back of the refrigerator warms the kitchen, and the entropy gained there is larger. The arrow is about the total. Living things grow in the same way, by making more entropy around them.",
        he: "לא. האנטרופיה של המים יורדת כשהם קופאים, אבל גב המקרר מחמם את המטבח, והאנטרופיה שנוספת שם גדולה יותר. החץ עוסק בסכום הכולל. כך גם יצורים חיים גדלים, בכך שהם יוצרים יותר אנטרופיה סביבם.",
      },
    },
    {
      question: { en: "Could time run backwards one day?", he: "האם הזמן יכול לרוץ יום אחד לאחור?" },
      answer: {
        en: "For a bead in water it seems to, now and then, for a second or so. For anything you can hold it is not forbidden, only so unlikely that nobody will ever see it. The table gives the odds.",
        he: "אצל חרוז במים זה נראה כך מדי פעם, לשנייה בערך. אצל כל דבר שאפשר להחזיק ביד זה לא אסור, רק כל כך לא סביר שאף אחד לא יראה את זה לעולם. הטבלה מראה את היחסים.",
      },
    },
  ],
  related: [
    "entropy",
    "second-law-of-thermodynamics",
    "past-hypothesis",
    "loschmidt-paradox",
    "poincare-recurrence",
    "maxwells-demon",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/time-thermo/",
      label: { en: "Thermodynamic asymmetry in time", he: "אי־סימטריה תרמודינמית בזמן" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://seminaire-poincare.pages.math.cnrs.fr/price.pdf",
      label: { en: "Huw Price, Time's arrow and Eddington's challenge", he: "יו פרייס, חץ הזמן והאתגר של אדינגטון" },
      publisher: "Séminaire Poincaré, 2010",
    },
    {
      url: "https://en.wikipedia.org/wiki/Arrow_of_time",
      label: { en: "Arrow of time, with Eddington's passage", he: "חץ הזמן, עם הקטע של אדינגטון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1206.6348",
      label: { en: "Loschmidt echo: reversing time in the laboratory", he: "הד לושמידט: היפוך הזמן במעבדה" },
      publisher: "Goussev, Jalabert, Pastawski and Wisniacki, 2012",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.89.050601",
      label: { en: "Wang and others, Violations of the second law for small systems and short times", he: "וואנג ואחרים, הפרות של החוק השני במערכות קטנות ובזמנים קצרים" },
      publisher: "Physical Review Letters, 2002",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0208154",
      label: { en: "Tasaki, Terasaki and Monnai, a comment on that experiment", he: "טסאקי, טרסאקי ומונאי, הערה על הניסוי הזה" },
      publisher: "arXiv, 2002",
    },
    {
      url: "https://threeplusone.com/pubs/feng2008a/",
      label: { en: "Feng and Crooks, The length of time's arrow", he: "פנג וקרוקס, אורכו של חץ הזמן" },
      publisher: "Physical Review Letters, 2008",
    },
    {
      url: "https://arxiv.org/abs/1207.5832",
      label: { en: "Observation of time reversal violation in the B⁰ meson system", he: "תצפית בהפרת היפוך הזמן במערכת מזוני ⁦B⁰⁩" },
      publisher: "BaBar Collaboration, 2012",
    },
  ],
};
