import type { TermArticle } from "./types";

export const torsionBalance: TermArticle = {
  seo: {
    title: { en: "Torsion Balance: How Coulomb and Cavendish Used It", he: "מאזני פיתול: איך השתמשו בהם קולון וקוונדיש" },
    description: {
      en: "A torsion balance measures tiny forces by the twist of a thin wire. See how it weighed electric charge in 1785 and the Earth in 1798, and its use today.",
      he: "מאזני פיתול מודדים כוחות זעירים לפי הפיתול של תיל דק. ראו איך מדדו בהם מטען חשמלי ב־1785 ואת כדור הארץ ב־1798, ומה עושים בהם היום.",
    },
  },
  definition: [
    {
      en: "A torsion balance measures very small forces by the twist of a thin wire. A light rod hangs level from the wire. A force on one end of the rod turns it, the wire resists being twisted, and the angle at which the rod comes to rest tells how strong the force is.",
      he: "מאזני פיתול מודדים כוחות קטנים מאוד לפי הפיתול של תיל דק. מוט קל תלוי אופקית על התיל. כוח שפועל על קצה המוט מסובב אותו, התיל מתנגד לפיתול, והזווית שבה המוט נעצר מגלה כמה חזק הכוח.",
    },
    {
      en: "It can feel forces that no ordinary scale can, because gravity does not get in the way. The weight of the rod pulls straight down along the wire and has no effect on the twist. Only a sideways force turns the rod, and a fine wire gives way to a very slight one.",
      he: "הם מרגישים כוחות ששום משקל רגיל לא ירגיש, כי הכבידה לא מפריעה. המשקל של המוט מושך ישר למטה לאורך התיל, ואינו משפיע על הפיתול. רק כוח מהצד מסובב את המוט, ותיל דק נכנע גם לכוח קלוש.",
    },
    {
      en: "Two famous experiments used it. In 1785 [[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]] measured the force between electric charges with it. In 1798 [[person:henry-cavendish|Henry Cavendish]] used a much larger one, designed by John Michell, to measure the gravity between balls of lead. The figure shows Coulomb's.",
      he: "שני ניסויים מפורסמים נעשו בהם. ב־1785 מדד בהם [[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] את הכוח בין מטענים חשמליים. ב־1798 השתמש [[person:henry-cavendish|הנרי קוונדיש]] במאזניים גדולים בהרבה, לפי תכנון של ג׳ון מישל, כדי למדוד את הכבידה בין כדורי עופרת. באיור מופיעים המאזניים של קולון.",
    },
    {
      scene: "TorsionBalanceScene",
      caption: {
        en: "Coulomb's balance: the twist of the wire measures the repulsion. Turn the micrometer to push the two balls together and compare the total twist with his three readings. Half the distance needs four times the twist.",
        he: "המאזניים של קולון: פיתול התיל מודד את הדחייה. סובבו את המיקרומטר כדי לדחוק את שני הכדורים זה אל זה, והשוו את הפיתול הכולל לשלוש המדידות שלו. חצי מהמרחק דורש פי ארבעה פיתול.",
      },
    },
    {
      en: "The wire is a measuring device because of a law that Coulomb had established the year before: the turning effect of a twisted wire grows in proportion to the angle. Twice the twist means twice the force.",
      he: "התיל יכול למדוד בזכות חוק שקולון עצמו מצא שנה קודם: המומנט שמפעיל תיל מפותל פרופורציוני לזווית. פיתול כפול פירושו כוח כפול.",
    },
  ],
  sections: [
    {
      title: { en: "How Coulomb measured repulsion", he: "איך קולון מדד דחייה" },
      blocks: [
        {
          en: "The balance stood inside a glass cylinder about 32 cm wide, with a tall glass tube on top. From the head of the tube hung a silver wire 76 cm long, close to the thickness of a hair. It carried a needle made of a silk thread or a straw coated with sealing wax, with a small ball of elder pith at one end and a paper disc at the other to balance it and to damp its swings.",
          he: "המאזניים עמדו בתוך גליל זכוכית ברוחב של כ־⁦32 cm⁩, שמעליו צינור זכוכית גבוה. מראש הצינור ירד תיל כסף באורך ⁦76 cm⁩, בעובי של שערה בערך. הוא נשא מחט מחוט משי או מקש, בציפוי של שעוות חותם. בקצה אחד שלה היה כדור קטן מליבת ענף של סמבוק, ובקצה השני דיסקת נייר, שאיזנה את הכדור וריסנה את התנודות.",
        },
        {
          en: "A second pith ball was fixed at the place where the first one rested. Coulomb touched both with the charged head of a pin. They took the same kind of charge and sprang apart by 36 degrees. He then twisted the wire from the top to push them together again. For 18 degrees the total twist had to be 144 degrees, and for 8.5 degrees it was 575.5.",
          he: "כדור קל שני היה קבוע במקום שבו נח הראשון. קולון נגע בשניהם בראש טעון של סיכה. הם קיבלו מטען מאותו סוג וקפצו זה מזה עד 36 מעלות. אז פיתל את התיל מלמעלה כדי לדחוק אותם שוב זה אל זה. כדי להגיע ל־18 מעלות נדרש פיתול כולל של 144 מעלות, וכדי להגיע ל־8.5 מעלות נדרשו 575.5.",
        },
        {
          en: "Half the angle needed four times the twist. A little less than half of that needed four times more, where an exact law asks for somewhat more still. This is, nearly, the [[term:inverse-square-law|inverse-square law]]. Three readings are a thin basis, and people who repeated the experiment have found it hard to get results as neat as his. The [[/electromagnetism/coulombs-law|topic on Coulomb's law]] goes through the numbers and the errors.",
          he: "חצי מהזווית דרש פי ארבעה פיתול. זווית של קצת פחות מחצי מזו דרשה שוב פי ארבעה, וחוק מדויק היה דורש אפילו מעט יותר. זהו, בקירוב, [[term:inverse-square-law|חוק הריבוע ההפוך]]. שלוש מדידות הן בסיס דל, ומי שחזרו על הניסוי התקשו להגיע לתוצאות מסודרות כמו שלו. [[/electromagnetism/coulombs-law|הנושא על חוק קולון]] עובר על המספרים ועל השגיאות.",
        },
      ],
    },
    {
      title: { en: "Attraction needed another method", he: "למשיכה נדרשה שיטה אחרת" },
      blocks: [
        {
          en: "Balls that attract each other are hard to hold at a distance. As they come closer the pull grows faster than the twist of the wire, and they snap together. In his second memoir Coulomb therefore let the force set the pace of a swing. A small charged disc on a needle of shellac, hung from a single fibre of silk, swung in front of a charged globe 32 cm across.",
          he: "קשה להחזיק במרחק קבוע כדורים שמושכים זה את זה. כשהם מתקרבים, המשיכה גדלה מהר יותר מהפיתול של התיל, והם נצמדים בבת אחת. לכן בחיבור השני שלו נתן קולון לכוח לקבוע את הקצב של תנודה. דיסקה טעונה קטנה על מחט משרף שלאק, תלויה על סיב משי יחיד, התנדנדה מול כדור טעון בקוטר ⁦32 cm⁩.",
        },
        {
          en: "The stronger the pull, the faster the swing. If the force follows the inverse square, the time of a swing should grow in proportion to the distance from the centre of the globe. At distances in the ratio 3 : 6 : 8 fifteen swings took 20, 41 and 60 seconds. The law predicts 20, 40 and 54. Coulomb explained most of the excess by charge that leaked away during the four minutes of the test.",
          he: "ככל שהמשיכה חזקה יותר, התנודה מהירה יותר. אם הכוח מציית לחוק הריבוע ההפוך, זמן התנודה צריך לגדול ביחס ישר למרחק ממרכז הכדור. במרחקים שהיחס ביניהם ⁦3 : 6 : 8⁩ נמשכו חמש־עשרה תנודות 20, 41 ו־60 שניות. החוק חוזה 20, 40 ו־54. את רוב ההפרש הסביר קולון במטען שדלף בארבע הדקות של הניסוי.",
        },
      ],
    },
    {
      title: { en: "How Cavendish weighed the Earth", he: "איך קוונדיש שקל את כדור הארץ" },
      blocks: [
        {
          en: "John Michell had the idea of measuring the gravity between lead balls in this way, and by Cavendish's account he told him about it before Coulomb had published anything. Michell died before he could use his apparatus. It passed to Francis Wollaston in Cambridge and then to Cavendish, who rebuilt most of it.",
          he: "הרעיון למדוד כך את הכבידה בין כדורי עופרת היה של ג׳ון מישל. לפי קוונדיש, מישל סיפר לו עליו עוד לפני שקולון פרסם משהו. מישל מת לפני שהספיק להשתמש במכשיר שבנה. המכשיר עבר לפרנסיס וולסטון בקיימברידג׳, וממנו לקוונדיש, שבנה את רובו מחדש.",
        },
        {
          en: "A light rod about 1.9 m long hung from a thin wire, with a lead ball two inches across at each end. Two lead weights of 158 kg each could be swung up close to the balls. The pull on each ball was about $1.5 \\times 10^{-7}$ N, one part in 47 million of its weight. A draught from the warmth of a body would have hidden it, so Cavendish shut the room, moved the weights with a cord from outside and read the scale through a telescope.",
          he: "מוט קל באורך של כ־⁦1.9 m⁩ היה תלוי על תיל דק, ובכל קצה שלו כדור עופרת בקוטר שני אינצ׳ים. שתי משקולות עופרת, ⁦158 kg⁩ כל אחת, אפשר היה לסובב עד קרוב לכדורים. המשיכה על כל כדור הייתה בערך $1.5 \\times 10^{-7}$ N, חלק אחד מ־47 מיליון של המשקל שלו. די היה ברוח קלה מהחום של גוף אדם כדי להסתיר אותה. לכן סגר קוונדיש את החדר, הזיז את המשקולות מבחוץ בעזרת חבל, וקרא את הסקלה דרך טלסקופ.",
        },
        {
          scene: "CavendishBalanceScene",
          caption: {
            en: "Two lead weights pull the arm to a new resting place. The ball swings slowly around it, and the graph shows its place minute by minute. A softer wire gives a larger shift and a slower swing.",
            he: "שתי משקולות עופרת מושכות את הזרוע אל מקום מנוחה חדש. הכדור מתנדנד סביבו לאט, והגרף מראה את מקומו דקה אחר דקה. תיל רך יותר נותן תזוזה גדולה יותר ותנודה איטית יותר.",
          },
        },
        {
          en: "To turn the shift into a force he had to know how stiff the wire was. That came from the time of the swing: a stiff wire brings the arm back quickly. The first wire took about 15 minutes for one swing from end to end, and the arm was drawn so far that the balls would have struck the case if he had not moved the weights back in time. A stiffer wire gave 7 minutes and a shift of about 4 mm.",
          he: "כדי להפוך את התזוזה לכוח היה עליו לדעת כמה קשיח התיל. את זה גילה זמן התנודה: תיל קשיח מחזיר את הזרוע מהר. עם התיל הראשון נמשך מעבר אחד מקצה לקצה כ־15 דקות, והזרוע נמשכה כל כך רחוק שהכדורים היו פוגעים בדופן התיבה אילו לא החזיר את המשקולות בזמן. עם תיל קשיח יותר נמשך המעבר 7 דקות, והתזוזה הייתה בערך ⁦4 mm⁩.",
        },
        {
          en: "Cavendish compared the pull of the weights with the pull of the Earth on the same balls, and so found the density of the Earth: 5.48 times that of water. The accepted value is 5.51. The 29 results printed in his table average 5.45, a little less. They give his 5.48 if the one printed as 4.88 was really 5.88, so there is a misprint or a slip in the sum. He never wrote of a gravitational constant. That way of stating the result came later, and in modern units his 5.45 corresponds to $G = 6.75 \\times 10^{-11}\\ \\text{m}^3\\,\\text{kg}^{-1}\\,\\text{s}^{-2}$, about 1% too large.",
          he: "קוונדיש השווה בין משיכת המשקולות לבין המשיכה של כדור הארץ על אותם כדורים, וכך מצא את הצפיפות של כדור הארץ: פי 5.48 מצפיפות המים. הערך המקובל הוא 5.51. הממוצע של 29 התוצאות שנדפסו בטבלה שלו הוא 5.45, מעט פחות. הן נותנות את 5.48 שלו אם התוצאה שנדפסה כ־4.88 הייתה באמת 5.88, ולכן יש שם טעות דפוס או טעות בחיבור. על קבוע כבידה הוא לא כתב מעולם. הניסוח הזה הגיע מאוחר יותר, וביחידות של היום ה־5.45 שלו מתאים ל־$G = 6.75 \\times 10^{-11}\\ \\text{m}^3\\,\\text{kg}^{-1}\\,\\text{s}^{-2}$, גבוה מדי ב־⁦1%⁩ בערך.",
        },
      ],
    },
    {
      title: { en: "Where it is used today", he: "איפה משתמשים בהם היום" },
      blocks: [
        {
          en: "The torsion balance is still among the most sensitive instruments for weak forces. In 2018 a group in Wuhan published two values of the gravitational constant, both from torsion pendulums and each uncertain by about 12 parts per million. They differ from each other by 45, so something is still not understood. In 2020 a group in Seattle used one to test gravity between bodies 52 micrometres apart and found the inverse-square law intact.",
          he: "מאזני הפיתול הם עדיין מהמכשירים הרגישים ביותר לכוחות חלשים. ב־2018 פרסמה קבוצה בווהאן שני ערכים של קבוע הכבידה, שניהם ממטוטלות פיתול, ולכל אחד אי־ודאות של כ־12 חלקים למיליון. ההפרש ביניהם הוא 45 חלקים למיליון, כלומר יש שם משהו שעדיין לא הובן. ב־2020 בדקה קבוצה בסיאטל במטוטלת כזאת את הכבידה בין גופים במרחק של ⁦52 µm⁩, ומצאה שחוק הריבוע ההפוך עדיין מתקיים.",
        },
        {
          en: "The basic difficulties are the ones Coulomb and Cavendish met. The wire must settle, its rest position drifts, the air must be still, and stray electric and magnetic forces can be far larger than the one that is sought.",
          he: "הקשיים הבסיסיים הם אותם קשיים שפגשו קולון וקוונדיש. התיל צריך להתייצב, מקום המנוחה שלו נסחף, האוויר חייב להיות דומם, וכוחות חשמליים ומגנטיים תועים יכולים להיות גדולים בהרבה מהכוח שמחפשים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\tau = \\kappa\\,\\theta",
      text: {
        en: "The law of torsion. A wire twisted by the angle θ pushes back with the torque τ. κ is its stiffness, in newton metres per radian.",
        he: "חוק הפיתול. תיל שפותל בזווית θ מתנגד במומנט τ. ‏κ היא הקשיחות שלו, שנקראת גם קבוע הפיתול, בניוטון־מטר לרדיאן.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    },
    {
      tex: "\\kappa = \\frac{\\pi\\,\\mu\\,a^{4}}{2\\,\\ell}",
      text: {
        en: "The stiffness of a round wire of radius a and length ℓ. μ is the shear modulus of the metal. Half the thickness makes the wire sixteen times softer.",
        he: "הקשיחות של תיל עגול ברדיוס a ובאורך ℓ. ‏μ הוא מודול הגזירה של המתכת. תיל בחצי העובי רך פי שישה־עשר.",
      },
    },
    {
      tex: "F = \\frac{\\kappa\\,\\theta}{L}",
      text: {
        en: "The force on a ball at the distance L from the wire, if it acts at right angles to the rod and on one end only.",
        he: "הכוח על כדור במרחק L מהתיל, אם הוא פועל במאונך למוט ורק על קצה אחד.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{I}{\\kappa}}",
      text: {
        en: "The full period of the swinging rod, there and back. I is its moment of inertia. Timing the swing gives κ without touching the wire.",
        he: "זמן המחזור המלא של המוט המתנדנד, הלוך ושוב. ‏I הוא מומנט ההתמד שלו. מדידת הזמן נותנת את κ בלי לגעת בתיל.",
      },
    },
    {
      tex: "F = \\frac{G M m}{d^{2}}",
      text: {
        en: "What Cavendish's balance felt: the gravity between a lead weight M and a ball m whose centres are a distance d apart.",
        he: "מה שהרגישו המאזניים של קוונדיש: הכבידה בין משקולת עופרת M לכדור m, כשהמרחק בין המרכזים הוא d.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
  ],
  table: {
    title: { en: "Five torsion balances", he: "חמישה מאזני פיתול" },
    intro: {
      en: "Lengths are converted from the inches of the originals. The last column shows what the instrument could tell.",
      he: "האורכים הומרו מהאינצ׳ים של המקור. העמודה האחרונה מראה מה המכשיר הצליח לגלות.",
    },
    header: [
      { en: "Balance", he: "המאזניים" },
      { en: "Wire", he: "התיל" },
      { en: "What acted", he: "מה פעל" },
      { en: "Result", he: "התוצאה" },
    ],
    rows: [
      [{ en: "Coulomb, 1785, repulsion", he: "קולון, 1785, דחייה" }, { en: "Silver, 76 cm", he: "כסף, ⁦76 cm⁩" }, { en: "Charge on pith balls", he: "מטען על כדורים קלים" }, { en: "Three readings: twist of 36°, 144° and 575.5° at 36°, 18° and 8.5°", he: "שלוש מדידות: פיתול של ⁦36°⁩, ⁦144°⁩ ו־⁦575.5°⁩ בזוויות ⁦36°⁩, ⁦18°⁩ ו־⁦8.5°⁩" }],
      [{ en: "Coulomb, second memoir, attraction", he: "קולון, החיבור השני, משיכה" }, { en: "One fibre of silk", he: "סיב משי אחד" }, { en: "A charged globe on a small disc", he: "כדור טעון על דיסקה קטנה" }, { en: "Fifteen swings in 20, 41 and 60 s at 24, 49 and 65 cm", he: "חמש־עשרה תנודות ב־20, 41 ו־⁦60 s⁩, במרחקים 24, 49 ו־⁦65 cm⁩" }],
      [{ en: "Cavendish, 1798", he: "קוונדיש, 1798" }, { en: "Copper, silvered, about 1 m", he: "נחושת מוכספת, בערך ⁦1 m⁩" }, { en: "Lead weights of 158 kg", he: "משקולות עופרת של ⁦158 kg⁩" }, { en: "Density of the Earth 5.48 times that of water", he: "צפיפות כדור הארץ פי 5.48 מצפיפות המים" }],
      [{ en: "Wuhan, 2018", he: "ווהאן, 2018" }, { en: "Fibre of a torsion pendulum", he: "סיב של מטוטלת פיתול" }, { en: "Steady masses, two methods", he: "מסות נייחות, בשתי שיטות" }, { en: "G to 12 parts per million, twice", he: "‏G עד כדי 12 חלקים למיליון, פעמיים" }],
      [{ en: "Seattle, 2020", he: "סיאטל, 2020" }, { en: "Fibre of a torsion pendulum", he: "סיב של מטוטלת פיתול" }, { en: "A patterned disc turning below", he: "דיסקה עם דגם, שמסתובבת מתחת" }, { en: "Inverse-square law holds down to 52 µm", he: "חוק הריבוע ההפוך מתקיים עד ⁦52 µm⁩" }],
    ],
  },
  timeline: [
    {
      year: "1784",
      title: { en: "The law of torsion", he: "חוק הפיתול" },
      text: {
        en: "Coulomb reports that the torque of a twisted wire is proportional to the angle, to the fourth power of the thickness and to one over the length.",
        he: "קולון מדווח שהמומנט של תיל מפותל פרופורציוני לזווית, לעובי בחזקת ארבע ולאחד חלקי האורך.",
      },
    },
    {
      year: "1785",
      title: { en: "The electric balance", he: "המאזניים החשמליים" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Coulomb]] shows his balance to the Paris Academy in June. The memoir on repulsion and the one on attraction are printed in 1788.",
        he: "[[person:charles-augustin-de-coulomb|קולון]] מציג את המאזניים שלו לאקדמיה בפריז ביוני. החיבור על הדחייה והחיבור על המשיכה נדפסים ב־1788.",
      },
    },
    {
      year: "1798",
      title: { en: "The density of the Earth", he: "הצפיפות של כדור הארץ" },
      text: {
        en: "[[person:henry-cavendish|Cavendish]]'s paper is read to the Royal Society on 21 June. He credits the plan and the first apparatus to John Michell.",
        he: "המאמר של [[person:henry-cavendish|קוונדיש]] נקרא בפני החברה המלכותית ב־21 ביוני. את התכנון ואת המכשיר הראשון הוא זוקף לזכותו של ג׳ון מישל.",
      },
    },
    {
      year: "2018",
      title: { en: "Two values of G", he: "שני ערכים של G" },
      text: {
        en: "A group in Wuhan measures the gravitational constant by the time of swing and by angular acceleration. The results are 6.674184 and 6.674484 × 10⁻¹¹.",
        he: "קבוצה בווהאן מודדת את קבוע הכבידה לפי זמן התנודה ולפי תאוצה זוויתית. התוצאות הן 6.674184 ו־⁦6.674484 × 10⁻¹¹⁩.",
      },
    },
    {
      year: "2020",
      title: { en: "Gravity below a tenth of a millimetre", he: "כבידה מתחת לעשירית המילימטר" },
      text: {
        en: "The University of Washington tests the inverse-square law at distances from 3 mm down to 52 µm.",
        he: "אוניברסיטת וושינגטון בודקת את חוק הריבוע ההפוך במרחקים מ־⁦3 mm⁩ ועד ⁦52 µm⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does a torsion balance measure?", he: "מה מודדים במאזני פיתול?" },
      answer: {
        en: "A torque, by the angle through which it twists a wire. If you know the length of the rod, the torque gives the force on its end. It is used for forces too small for a scale with a pan or a spring.",
        he: "מומנט, לפי הזווית שבה הוא מפתל תיל. אם יודעים את אורך המוט, המומנט נותן את הכוח שפועל על הקצה שלו. משתמשים בהם לכוחות קטנים מדי בשביל מאזני כפות או מאזני קפיץ.",
      },
    },
    {
      question: { en: "Did Coulomb or Michell invent the torsion balance?", he: "מי המציא את מאזני הפיתול, קולון או מישל?" },
      answer: {
        en: "Probably each on his own. Cavendish wrote that Michell had told him of his plan before Coulomb published. Coulomb worked out the law of torsion and was the first to publish results with the instrument.",
        he: "כנראה כל אחד בעצמו. קוונדיש כתב שמישל סיפר לו על התוכנית לפני שקולון פרסם. קולון מצא את חוק הפיתול, והיה הראשון שפרסם תוצאות מהמכשיר.",
      },
    },
    {
      question: { en: "Did Cavendish measure G?", he: "האם קוונדיש מדד את G?" },
      answer: {
        en: "Not in those words. He reported the density of the Earth, and the gravitational constant was introduced later. His measurement contains the same information, so G can be worked out from it.",
        he: "לא במילים האלה. הוא דיווח על הצפיפות של כדור הארץ, וקבוע הכבידה הוכנס לשימוש מאוחר יותר. המדידה שלו מכילה את אותו מידע, ולכן אפשר לחשב ממנה את G.",
      },
    },
    {
      question: { en: "Why use a twisted wire and not a spring scale?", he: "למה תיל מתפתל ולא מאזני קפיץ?" },
      answer: {
        en: "A spring scale has to carry the body and measure the force along the same line, so a tiny force drowns in the weight. In a torsion balance the weight acts along the wire and the force acts across it.",
        he: "מאזני קפיץ צריכים גם לשאת את הגוף וגם למדוד את הכוח לאורך אותו קו, ולכן כוח זעיר טובע במשקל. במאזני פיתול המשקל פועל לאורך התיל, והכוח פועל לרוחבו.",
      },
    },
    {
      question: { en: "Why is the wire so thin?", he: "למה התיל דק כל כך?" },
      answer: {
        en: "Its stiffness falls with the fourth power of its thickness. A wire half as thick turns sixteen times as far for the same force, but it is also easier to break. Coulomb wrote that his was so fine that it broke at the least disturbance.",
        he: "הקשיחות שלו קטנה עם העובי בחזקת ארבע. תיל בחצי העובי מסתובב פי שישה־עשר יותר באותו כוח, אבל גם נקרע בקלות רבה יותר. קולון כתב שהתיל שלו היה דק כל כך שנקרע מההפרעה הקלה ביותר.",
      },
    },
  ],
  related: ["inverse-square-law", "electric-charge", "torque", "moment-of-inertia", "restoring-force", "coulomb-unit", "superposition-principle"],
  links: [
    {
      url: "https://www.ifi.unicamp.br/~assis/Coulomb-in-English.pdf",
      label: { en: "Coulomb's memoirs on torsion, electricity and magnetism, in English (Assis and Bucciarelli)", he: "החיבורים של קולון על פיתול, חשמל ומגנטיות, באנגלית (אסיס ובוצ׳ארלי)" },
      publisher: "University of Campinas",
    },
    {
      url: "https://jhanley.biostat.mcgill.ca/bios601/Mean-Quantile/Cavendish1798.pdf",
      label: { en: "Cavendish's paper of 1798", he: "המאמר של קוונדיש מ־1798" },
      publisher: "Philosophical Transactions, copy at McGill University",
    },
    {
      url: "https://www.aps.org/apsnews/2008/06/1798-cavendish-weighs-world",
      label: { en: "Cavendish weighs the world", he: "קוונדיש שוקל את העולם" },
      publisher: "American Physical Society",
    },
    {
      url: "https://ideas.repec.org/a/nat/nature/v560y2018i7720d10.1038_s41586-018-0431-5.html",
      label: { en: "Measurements of the gravitational constant by two methods (2018), summary", he: "מדידות של קבוע הכבידה בשתי שיטות (2018), תקציר" },
      publisher: "Nature",
    },
    {
      url: "https://arxiv.org/abs/2002.11761",
      label: { en: "Test of the gravitational inverse-square law down to 52 micrometres", he: "מבחן של חוק הריבוע ההפוך בכבידה עד 52 מיקרומטר" },
      publisher: "arXiv",
    },
  ],
};
