import type { TermArticle } from "./types";

export const restoringForce: TermArticle = {
  seo: {
    title: {
      en: "Restoring Force: Definition, Direction and Formula",
      he: "כוח משחזר: הגדרה, כיוון ונוסחה",
    },
    description: {
      en: "A restoring force always points back to equilibrium, whichever way the body is moving. See it on a spring, a pendulum and a graph, with formulas.",
      he: "כוח משחזר פונה תמיד חזרה אל שיווי המשקל, לא משנה לאן הגוף נע. ראו אותו על קפיץ, על מטוטלת ובגרף, עם נוסחאות.",
    },
  },
  definition: [
    {
      en: "A restoring force is a force that acts to bring a body back to its equilibrium position, the place where it can stay at rest. It always points opposite to the displacement: move the body to the right and the force points left, move it to the left and the force points right.",
      he: "כוח משחזר הוא כוח שפועל להחזיר גוף אל נקודת שיווי המשקל שלו, המקום שבו הוא יכול להישאר במנוחה. הוא פונה תמיד בכיוון ההפוך להעתק: הזיזו את הגוף ימינה והכוח יפנה שמאלה, הזיזו אותו שמאלה והכוח יפנה ימינה.",
    },
    {
      en: "At the equilibrium position itself the restoring force is zero. A stretched spring pulls back, a squeezed spring pushes back, and between the two there is one length at which it does neither.",
      he: "בנקודת שיווי המשקל עצמה הכוח המשחזר הוא אפס. קפיץ מתוח מושך חזרה, קפיץ דחוס דוחף חזרה, וביניהם יש אורך אחד שבו הוא לא עושה לא את זה ולא את זה.",
    },
    {
      en: "The figure shows a block on a spring. Watch the arrow marked F. It points to the dashed line at every moment, from either side, and it is longest where the block is farthest out.",
      he: "באיור נראה גוף על קפיץ. עקבו אחרי החץ המסומן F. הוא פונה אל הקו המקווקו בכל רגע, משני הצדדים, והוא הארוך ביותר כשהגוף הכי רחוק.",
    },
    {
      scene: "RestoringForceScene",
      caption: {
        en: "The force points to the middle, wherever the block is heading. Pulled 0.30 m to the right, a spring of 20 N/m pulls to the left with 6 N. The second arrow, v, is the velocity. It points towards the middle on the way in and away from it on the way out, while F never changes sides until the block crosses the line.",
        he: "הכוח פונה אל האמצע, לא משנה לאן הגוף נע. קפיץ של ⁦20 N/m⁩ שנמתח ⁦0.30 m⁩ ימינה מושך שמאלה ב־⁦6 N⁩. החץ השני, v, הוא המהירות. הוא פונה אל האמצע בדרך פנימה ומתרחק ממנו בדרך החוצה, ואילו F לא מחליף כיוון עד שהגוף חוצה את הקו.",
      },
    },
    {
      en: "So the direction is set by *where the body is*, not by where it is going. On the way out the force points against the motion and slows the body down. On the way back it points along the motion and speeds it up.",
      he: "הכיוון נקבע אפוא לפי *המקום שבו הגוף נמצא*, ולא לפי הכיוון שאליו הוא נע. בדרך החוצה הכוח פועל נגד התנועה ומאט את הגוף. בדרך חזרה הוא פועל עם התנועה ומאיץ אותו.",
    },
  ],
  sections: [
    {
      title: { en: "How strong is it?", he: "כמה הוא חזק?" },
      blocks: [
        {
          en: "The name says nothing about the size of the force, only about its direction. The simplest case is a spring. Stretch it twice as far and it pulls twice as hard. This is Hooke's law, $F = -kx$, and $k$ is the stiffness: the number of newtons for each metre of stretch. A restoring force of this kind is called *linear*, because its graph is a straight line.",
          he: "השם לא אומר דבר על גודל הכוח, רק על הכיוון שלו. המקרה הפשוט ביותר הוא קפיץ. מתחו אותו פי שניים והוא ימשוך חזק פי שניים. זהו חוק הוק, $F = -kx$, ו־$k$ היא הקשיחות: מספר הניוטונים לכל מטר של מתיחה. כוח משחזר כזה נקרא *לינארי*, כי הגרף שלו הוא קו ישר.",
        },
        {
          en: "A pendulum has a restoring force too, but its graph is not straight. The pull along the arc follows the sine of the angle. For small swings it keeps pace with a spring. Farther out it falls behind, and beyond 90° it gets weaker as the bob rises. Compare the two, and add a ball on a level table, which has no restoring force at all.",
          he: "גם למטוטלת יש כוח משחזר, אבל הגרף שלו לא ישר. המשיכה לאורך הקשת הולכת לפי הסינוס של הזווית. בתנודות קטנות היא עומדת בקצב של קפיץ. רחוק יותר היא מפגרת אחריו, ומעבר ל־90° היא נחלשת ככל שהמשקולת עולה. השוו בין השניים, והוסיפו כדור על שולחן אופקי, שאין לו כוח משחזר כלל.",
        },
        {
          scene: "RestoringForceGraphScene",
          caption: {
            en: "Force against displacement for a spring, a pendulum and a level table. At 1 m the spring pulls back with 9.8 N and the pendulum with 8.3 N. At 2 m it is 19.6 N against 8.9 N. The ball on the table feels no force along the table at any distance, so it stays wherever you put it.",
            he: "הכוח מול ההעתק לקפיץ, למטוטלת ולשולחן אופקי. ב־⁦1 m⁩ הקפיץ מושך חזרה ב־⁦9.8 N⁩ והמטוטלת ב־⁦8.3 N⁩. ב־⁦2 m⁩ היחס הוא ⁦19.6 N⁩ מול ⁦8.9 N⁩. על הכדור שעל השולחן לא פועל כוח לאורך השולחן בשום מרחק, ולכן הוא נשאר היכן ששמתם אותו.",
          },
        },
        {
          en: "Read the direction from the graph by looking at the signs. A restoring force runs through the upper left and the lower right, where force and displacement have opposite signs. The slope in the middle gives the stiffness.",
          he: "את הכיוון קוראים בגרף לפי הסימנים. כוח משחזר עובר ברבע השמאלי העליון וברבע הימני התחתון, שבהם לכוח ולהעתק יש סימנים הפוכים. השיפוע באמצע נותן את הקשיחות.",
        },
        {
          en: "Zoom in close enough on almost any smooth curve of this kind and it looks straight. That is why Hooke's law works for so many things that are not springs, as long as they are moved only a little. The exceptions are forces whose graph is flat in the middle: they have no linear part to find.",
          he: "התקרבו מספיק אל כמעט כל עקומה חלקה מהסוג הזה, והיא תיראה ישרה. לכן חוק הוק עובד בדברים רבים כל כך שאינם קפיצים, כל עוד מזיזים אותם רק מעט. יוצאי הדופן הם כוחות שהגרף שלהם שטוח באמצע: אין בהם חלק לינארי.",
        },
      ],
    },
    {
      title: { en: "Where the force comes from", he: "מאיפה הכוח בא" },
      blocks: [
        {
          en: "*Restoring* describes what a force does, not what kind of force it is. In a spring it comes from atoms that have been pulled slightly apart or pressed together. On a guitar string it comes from the tension, which pulls a bent string straight. A floating block pushed down into the water is lifted by extra [[term:buoyancy|buoyancy]], and one raised a little sinks back because it has lost some.",
          he: "המילה *משחזר* מתארת מה הכוח עושה, לא איזה סוג של כוח הוא. בקפיץ הוא בא מאטומים שהתרחקו מעט זה מזה או נלחצו זה אל זה. במיתר של גיטרה הוא בא מהמתיחות, שמיישרת מיתר כפוף. גוף צף שנדחף אל תוך המים מורם בידי [[term:buoyancy|כוח עילוי]] נוסף, וגוף שהורם מעט שוקע חזרה כי איבד חלק ממנו.",
        },
        {
          en: "On a pendulum it is gravity. The weight points straight down, not towards the lowest point. Split it in two, and the part along the string only keeps the string tight. The part along the arc is the restoring force.",
          he: "במטוטלת זו הכבידה. המשקל פונה ישר למטה, ולא אל הנקודה הנמוכה ביותר. פצלו אותו לשניים: החלק שלאורך החוט רק שומר עליו מתוח, והחלק שלאורך הקשת הוא הכוח המשחזר.",
        },
        {
          scene: "PendulumForcesScene",
          caption: {
            en: "On a pendulum, one part of the weight is the restoring force. The part along the arc, mg sin θ, points back to the lowest point from either side and vanishes there. The tension acts along the string, so it can bend the path but cannot speed the bob up or slow it down.",
            he: "במטוטלת, חלק אחד של המשקל הוא הכוח המשחזר. החלק שלאורך הקשת, ⁦mg sin θ⁩, פונה חזרה אל הנקודה הנמוכה משני הצדדים ומתאפס בה. המתיחות פועלת לאורך החוט, ולכן היא יכולה לעקם את המסלול אבל לא להאיץ את המשקולת או להאט אותה.",
          },
        },
        {
          en: "Twisting works the same way. A twisted wire pushes back with a [[term:torque|torque]] that grows with the angle. [[person:charles-augustin-de-coulomb|Coulomb]] measured this in the 1780s and used it to weigh tiny electric forces: he let the twist of a thin wire balance the push between two charged balls.",
          he: "פיתול עובד באותה דרך. תיל מפותל מתנגד ב[[term:torque|מומנט]] שגדל עם הזווית. [[person:charles-augustin-de-coulomb|קולון]] מדד את זה בשנות ה־80 של המאה ה־18, והשתמש בזה כדי לשקול כוחות חשמליים זעירים: הוא נתן לפיתול של תיל דק לאזן את הדחייה בין שני כדורים טעונים.",
        },
      ],
    },
    {
      title: { en: "When nothing pulls back", he: "כששום דבר לא מושך חזרה" },
      blocks: [
        {
          en: "A body can be in equilibrium and still have no restoring force. The test is to move it a little and see which way the force points.",
          he: "גוף יכול להיות בשיווי משקל בלי שיהיה לו כוח משחזר. המבחן הוא להזיז אותו מעט ולראות לאן הכוח פונה.",
        },
        {
          en: "If the force points back, the equilibrium is *stable*, like a marble at the bottom of a bowl. If it points away, the equilibrium is *unstable*, like a pencil balanced on its tip: the smallest lean grows. If there is no force either way, the equilibrium is *neutral*, like a ball on a level table.",
          he: "אם הכוח פונה חזרה, שיווי המשקל *יציב*, כמו גולה בתחתית קערה. אם הוא פונה החוצה, שיווי המשקל *לא יציב*, כמו עיפרון שעומד על חודו: גם ההטיה הקטנה ביותר גדלה. אם אין כוח לשום כיוון, שיווי המשקל *אדיש*, כמו כדור על שולחן אופקי.",
        },
        {
          en: "Energy tells the same story. A stable position is the bottom of a [[term:potential-well|potential well]], and the force always points downhill, towards lower [[term:potential-energy|potential energy]]. The steeper the side of the well, the stronger the force.",
          he: "האנרגיה מספרת את אותו סיפור. מקום יציב הוא תחתית של [[term:potential-well|בור פוטנציאל]], והכוח פונה תמיד במורד, אל [[term:potential-energy|אנרגיה פוטנציאלית]] נמוכה יותר. ככל שדופן הבור תלולה יותר, הכוח חזק יותר.",
        },
        {
          en: "A pull towards a centre is not always of this kind. The gravity of a planet points to its centre, but by the [[term:inverse-square-law|inverse-square law]] it grows weaker with distance outside the planet, not stronger, and it is not zero where the two bodies meet.",
          he: "לא כל משיכה אל מרכז היא מהסוג הזה. הכבידה של כוכב לכת פונה אל מרכזו, אבל לפי [[term:inverse-square-law|חוק הריבוע ההפוך]] היא נחלשת עם המרחק מחוץ לכוכב ולא מתחזקת, והיא לא מתאפסת במקום שבו שני הגופים נפגשים.",
        },
      ],
    },
    {
      title: { en: "Why the body does not just stop in the middle", he: "למה הגוף לא פשוט נעצר באמצע" },
      blocks: [
        {
          en: "The force is zero at equilibrium, but the body arrives there moving. Nothing stops it at that point, so its [[term:inertia|inertia]] carries it across, and the force turns round and begins to slow it from the other side. A restoring force together with inertia gives an oscillation.",
          he: "בשיווי המשקל הכוח הוא אפס, אבל הגוף מגיע לשם בתנועה. שום דבר לא עוצר אותו בנקודה הזאת, ולכן [[term:inertia|ההתמדה]] שלו נושאת אותו הלאה, והכוח מתהפך ומתחיל להאט אותו מהצד השני. כוח משחזר יחד עם התמדה יוצרים תנודה.",
        },
        {
          en: "If the force is linear, the result is the [[term:simple-harmonic-oscillator|simple harmonic oscillator]], whose period is the same for wide and narrow swings. That property is called [[term:isochronism|isochronism]]. If the force falls behind the straight line, as on a pendulum, wide swings take longer. A [[term:phase-portrait|phase portrait]] shows the whole motion at once, as a loop.",
          he: "אם הכוח לינארי, התוצאה היא [[term:simple-harmonic-oscillator|המתנד ההרמוני הפשוט]], שזמן המחזור שלו זהה בתנודות רחבות ובתנודות צרות. התכונה הזאת נקראת [[term:isochronism|איזוכרוניות]]. אם הכוח מפגר אחרי הקו הישר, כמו במטוטלת, תנודות רחבות נמשכות יותר. [[term:phase-portrait|דיאגרמת פאזה]] מראה את כל התנועה בבת אחת, כלולאה.",
        },
        {
          en: "[[term:friction|Friction]] and [[term:drag|drag]] are different. They point against the velocity, not against the displacement. They take energy out of the motion, an effect called [[term:damping|damping]], but they have no favourite place to return to.",
          he: "[[term:friction|חיכוך]] ו[[term:drag|גרר]] הם עניין אחר. הם פועלים נגד המהירות, ולא נגד ההעתק. הם מוציאים אנרגיה מהתנועה, תופעה שנקראת [[term:damping|ריסון]], אבל אין להם מקום מועדף לחזור אליו.",
        },
      ],
    },
    {
      title: { en: "Hooke's power of restoring", he: "כוח השחזור של הוק" },
      blocks: [
        {
          en: "The idea is in the title of the book that made it famous. In 1678 [[person:robert-hooke|Robert Hooke]] published *Lectures de Potentia Restitutiva, or of Spring*. The Latin means *on the power of restoring*. In it he wrote that the power of every springing body \"to restore it self to its natural position is always proportionate to the Distance or space it is removed therefrom\".",
          he: "הרעיון נמצא כבר בכותרת של הספר שפרסם אותו. ב־1678 הוציא [[person:robert-hooke|רוברט הוק]] את *Lectures de Potentia Restitutiva, or of Spring*. פירוש המילים הלטיניות הוא *על כוח השחזור*. הוא כתב שם שכוחו של כל גוף קפיצי להשיב את עצמו למצבו הטבעי פרופורציוני תמיד למרחק שהורחק ממנו.",
        },
        {
          en: "By then he had been sitting on the law for years. He said he had found it about eighteen years earlier and kept it back because he hoped to make use of it. Two years before the book he printed it as a puzzle, the letters *ceiiinosssttuu*. The solution was *Ut tensio sic vis*: as the stretch, so the force.",
          he: "עד אז הוא כבר החזיק בחוק שנים. לדבריו מצא אותו כשמונה־עשרה שנים קודם לכן, ולא פרסם אותו כי קיווה להפיק ממנו תועלת. שנתיים לפני הספר הוא הדפיס אותו כחידה, האותיות *ceiiinosssttuu*. הפתרון היה *Ut tensio sic vis*: כמידת המתיחה, כן הכוח.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F = -k\\,x",
      text: {
        en: "Hooke's law. The force F is proportional to the displacement x, and the minus sign says that it points the other way. With k = 20 N/m and x = 0.30 m, F = −6 N.",
        he: "חוק הוק. הכוח F פרופורציוני להעתק x, וסימן המינוס אומר שהוא פונה לכיוון ההפוך. כאשר ⁦k = 20 N/m⁩ ו־⁦x = 0.30 m⁩, מתקבל ⁦F = −6 N⁩.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "oscillators-everywhere",
      },
    },
    {
      tex: "F = -m g \\sin\\theta \\;\\approx\\; -\\frac{m g}{L}\\,s",
      text: {
        en: "A pendulum of length L. The exact force follows the sine of the angle. For small swings it acts like a spring of stiffness mg/L, where s is the distance along the arc.",
        he: "מטוטלת באורך L. הכוח המדויק הולך לפי הסינוס של הזווית. בתנודות קטנות היא מתנהגת כמו קפיץ שקשיחותו ⁦mg/L⁩, כש־s הוא המרחק לאורך הקשת.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "the-simple-pendulum",
      },
    },
    {
      tex: "F = -\\frac{dU}{dx}",
      text: {
        en: "The force is minus the slope of the potential energy U, so it points downhill. It restores wherever U rises on both sides of the resting position.",
        he: "הכוח הוא מינוס השיפוע של האנרגיה הפוטנציאלית U, ולכן הוא פונה במורד. הוא משחזר בכל מקום שבו U עולה משני צידי מקום המנוחה.",
      },
    },
    {
      tex: "\\tau = -\\kappa\\,\\theta",
      text: {
        en: "The same law for twisting. The torque τ of a wire is proportional to the angle of twist θ, as long as the twist is not too large. The constant κ measures how stiff the wire is.",
        he: "אותו חוק לפיתול. המומנט τ של תיל פרופורציוני לזווית הפיתול θ, כל עוד הפיתול לא גדול מדי. הקבוע κ מודד כמה התיל קשיח.",
      },
    },
    {
      tex: "F = -\\rho\\, g\\, A\\, y",
      text: {
        en: "A floating body with straight sides, moved down or up by y from where it floats at rest. A is its cross-section at the water line and ρ the density of the water.",
        he: "גוף צף עם דפנות ישרות, שהוזז ב־y למטה או למעלה מהמקום שבו הוא צף במנוחה. A הוא שטח החתך שלו בקו המים, ו־ρ היא צפיפות המים.",
      },
    },
  ],
  table: {
    title: { en: "How stiff things are", he: "כמה דברים קשיחים" },
    intro: {
      en: "Stiffness k is the restoring force for each metre of displacement, for small displacements. The bond in hydrogen chloride is about fifty times stiffer than the pendulum.",
      he: "הקשיחות k היא הכוח המשחזר לכל מטר של העתק, בהעתקים קטנים. הקשר במימן כלורי קשיח פי חמישים בערך מהמטוטלת.",
    },
    header: [
      { en: "System", he: "המערכת" },
      { en: "What pulls it back", he: "מה מושך אותה חזרה" },
      { en: "Stiffness k", he: "קשיחות k" },
      { en: "Where the number comes from", he: "מאיפה המספר" },
    ],
    rows: [
      [
        { en: "Plastic bead, 0.5 µm wide, held by a laser beam", he: "חרוז פלסטיק ברוחב ⁦0.5 µm⁩ שקרן לייזר מחזיקה" },
        { en: "Light", he: "אור" },
        "8 × 10⁻⁵ N/m",
        { en: "One measured example, 0.08 pN/nm", he: "דוגמה מדודה אחת, ⁦0.08 pN/nm⁩" },
      ],
      [
        { en: "Lever of an atomic force microscope", he: "הזרוע של מיקרוסקופ כוח אטומי" },
        { en: "Bending of the lever", he: "כיפוף הזרוע" },
        { en: "0.01 to 100 N/m", he: "0.01 עד ⁦100 N/m⁩" },
        { en: "Range you can choose from", he: "הטווח שאפשר לבחור ממנו" },
      ],
      [
        { en: "Pendulum, 1 kg on 1 m of string", he: "מטוטלת, ⁦1 kg⁩ על חוט של ⁦1 m⁩" },
        { en: "Gravity", he: "כבידה" },
        "9.8 N/m",
        { en: "Calculated, mg/L", he: "חישוב, ⁦mg/L⁩" },
      ],
      [
        { en: "Bond in hydrogen chloride, HCl", he: "הקשר במימן כלורי, HCl" },
        { en: "Electric forces", he: "כוחות חשמליים" },
        "480 N/m",
        { en: "From the frequency of its vibration", he: "מתדירות הרטט שלו" },
      ],
      [
        { en: "Bond in carbon monoxide, CO", he: "הקשר בפחמן חד־חמצני, CO" },
        { en: "Electric forces", he: "כוחות חשמליים" },
        "1860 N/m",
        { en: "From the frequency of its vibration", he: "מתדירות הרטט שלו" },
      ],
      [
        { en: "Floating block, 1 m² at the water line", he: "גוף צף, ⁦1 m²⁩ בקו המים" },
        { en: "Gravity and buoyancy", he: "כבידה ועילוי" },
        "9.8 × 10³ N/m",
        { en: "Calculated for fresh water, ρgA", he: "חישוב למים מתוקים, ρgA" },
      ],
      [
        { en: "Suspension of a car", he: "המתלים של מכונית" },
        { en: "Springs", he: "קפיצים" },
        "6.5 × 10⁴ N/m",
        { en: "Textbook example: 80 kg lowers it by 1.2 cm", he: "דוגמה מספר לימוד: ⁦80 kg⁩ מורידים אותה ב־⁦1.2 cm⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "About 1660", he: "1660 בערך" },
      title: { en: "Hooke finds the law of springs", he: "הוק מוצא את חוק הקפיצים" },
      text: {
        en: "By his own later account, [[person:robert-hooke|Robert Hooke]] discovers that the force of a spring grows in step with its stretch. He does not publish it.",
        he: "לפי עדותו המאוחרת שלו עצמו, [[person:robert-hooke|רוברט הוק]] מגלה שהכוח של קפיץ גדל יחד עם המתיחה. הוא לא מפרסם זאת.",
      },
    },
    {
      year: "1673",
      title: { en: "Huygens and the cycloid", he: "הויגנס והציקלואידה" },
      text: {
        en: "In *Horologium Oscillatorium* [[person:christiaan-huygens|Christiaan Huygens]] proves that a body sliding along a [[term:cycloid|cycloid]] reaches the bottom in the same time from any height. In modern terms, the restoring force along that curve is exactly proportional to the distance.",
        he: "ב־*Horologium Oscillatorium* [[person:christiaan-huygens|כריסטיאן הויגנס]] מוכיח שגוף שמחליק על [[term:cycloid|ציקלואידה]] מגיע לתחתית באותו זמן מכל גובה. בלשון ימינו, הכוח המשחזר לאורך העקומה הזאת פרופורציוני בדיוק למרחק.",
      },
    },
    {
      year: "1676",
      title: { en: "A law in a puzzle", he: "חוק בתוך חידה" },
      text: {
        en: "Hooke prints the law as a jumble of letters at the end of a book on helioscopes, instruments for viewing the Sun.",
        he: "הוק מדפיס את החוק כערבוביה של אותיות בסוף ספר על הליוסקופים, מכשירים לצפייה בשמש.",
      },
    },
    {
      year: "1678",
      title: { en: "The power of restoring", he: "כוח השחזור" },
      text: {
        en: "*De Potentia Restitutiva* gives the solution and describes the experiments, with coiled springs, a watch spring and a long straight wire.",
        he: "הספר *De Potentia Restitutiva* מגלה את הפתרון ומתאר את הניסויים, עם קפיצי סליל, קפיץ של שעון ותיל ישר ארוך.",
      },
    },
    {
      year: "1777",
      title: { en: "Coulomb twists hairs and silk", he: "קולון מפתל שערות ומשי" },
      text: {
        en: "In a prize-winning work on compass needles, [[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]] finds that a hanging thread swings back in equal times from any angle. He concludes that its force of torsion is proportional to the twist.",
        he: "בעבודה עטורת פרס על מחטי מצפן, [[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] מוצא שחוט תלוי ומפותל מתנודד בזמנים שווים מכל זווית. הוא מסיק שכוח הפיתול שלו פרופורציוני לפיתול.",
      },
    },
    {
      year: "1784",
      title: { en: "The law for metal wires", he: "החוק לתילי מתכת" },
      text: {
        en: "Coulomb reads a paper to the Academy in Paris showing that the torque of a twisted wire grows with the angle and with the fourth power of the thickness. The torsion balance is built on it.",
        he: "קולון קורא באקדמיה בפריז מאמר שמראה שהמומנט של תיל מפותל גדל עם הזווית ועם החזקה הרביעית של העובי. על כך בנויים מאזני הפיתול.",
      },
    },
    {
      year: "1986",
      title: { en: "A spring that feels atoms", he: "קפיץ שמרגיש אטומים" },
      text: {
        en: "Gerd Binnig, Calvin Quate and Christoph Gerber introduce the atomic force microscope. It reads the force on a sharp tip from the bending of a tiny lever.",
        he: "גרד ביניג, קלווין קווייט וכריסטוף גרבר מציגים את מיקרוסקופ הכוח האטומי. הוא קורא את הכוח על חוד זעיר לפי הכיפוף של זרוע קטנטנה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "In which direction does a restoring force act?", he: "באיזה כיוון פועל כוח משחזר?" },
      answer: {
        en: "Always towards the equilibrium position, opposite to the displacement. It does not matter which way the body is moving at that moment.",
        he: "תמיד אל נקודת שיווי המשקל, בכיוון ההפוך להעתק. לא משנה לאן הגוף נע באותו רגע.",
      },
    },
    {
      question: { en: "What does the minus sign in F = −kx mean?", he: "מה פירוש סימן המינוס ב־⁦F = −kx⁩?" },
      answer: {
        en: "It says that the force and the displacement have opposite directions. If x is positive, to the right, F is negative and points left. It does not mean that the force is small or that it takes energy away.",
        he: "הוא אומר שלכוח ולהעתק יש כיוונים הפוכים. אם x חיובי, כלומר ימינה, F שלילי ופונה שמאלה. אין פירושו שהכוח קטן או שהוא גוזל אנרגיה.",
      },
    },
    {
      question: {
        en: "Is a restoring force always proportional to displacement?",
        he: "האם כוח משחזר תמיד פרופורציוני להעתק?",
      },
      answer: {
        en: "No. That is the special case called Hooke's law. The force on a pendulum follows the sine of the angle, and a rubber band pulls back without following a straight line. What makes a force restoring is its direction.",
        he: "לא. זה המקרה המיוחד שנקרא חוק הוק. הכוח על מטוטלת הולך לפי הסינוס של הזווית, וגומייה מושכת חזרה בלי לציית לקו ישר. מה שהופך כוח למשחזר הוא הכיוון שלו.",
      },
    },
    {
      question: { en: "Is gravity a restoring force?", he: "האם הכבידה היא כוח משחזר?" },
      answer: {
        en: "It can be. On a pendulum, or on a marble in a bowl, part of the weight points back to the lowest point. For a ball falling freely there is no equilibrium position to return to, so gravity does not act as a restoring force.",
        he: "היא יכולה להיות. במטוטלת, או בגולה בתוך קערה, חלק מהמשקל פונה חזרה אל הנקודה הנמוכה ביותר. לכדור בנפילה חופשית אין נקודת שיווי משקל לחזור אליה, ולכן שם הכבידה לא פועלת ככוח משחזר.",
      },
    },
    {
      question: { en: "Is friction a restoring force?", he: "האם חיכוך הוא כוח משחזר?" },
      answer: {
        en: "No. Friction points against the motion, not towards a particular place. A block sliding on a rough table stops wherever it happens to be.",
        he: "לא. החיכוך פועל נגד התנועה, ולא אל מקום מסוים. גוף שמחליק על שולחן מחוספס נעצר היכן שהוא במקרה נמצא.",
      },
    },
    {
      question: { en: "Where is the restoring force greatest?", he: "היכן הכוח המשחזר הגדול ביותר?" },
      answer: {
        en: "On a spring, at the point farthest from equilibrium, where the block stops for an instant and turns back. It is zero at equilibrium, where the block moves fastest. On a pendulum this holds for swings up to 90°.",
        he: "בקפיץ, בנקודה הרחוקה ביותר משיווי המשקל, שם הגוף נעצר לרגע ומסתובב חזרה. בשיווי המשקל הוא אפס, ושם הגוף נע הכי מהר. במטוטלת זה נכון לתנודות של עד 90°.",
      },
    },
  ],
  related: [
    "simple-harmonic-oscillator",
    "isochronism",
    "potential-well",
    "static-equilibrium",
    "phase-portrait",
    "damping",
    "force",
    "torque",
  ],
  links: [
    {
      url: "https://zenodo.org/records/13828616/files/Hooke%20-%202024%20-%20Lic%CC%A7o%CC%83es%20...%20Da%20Mola.pdf",
      label: {
        en: "Hooke's lecture on springs of 1678, English text with a Portuguese translation",
        he: "ההרצאה של הוק על קפיצים מ־1678, הטקסט האנגלי עם תרגום לפורטוגזית",
      },
      publisher: "Zenodo",
    },
    {
      url: "https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited",
      label: {
        en: "Hooke's law, restoring force and the car suspension example",
        he: "חוק הוק, כוח משחזר והדוגמה של מתלי המכונית",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
      label: {
        en: "Potential energy, stable and unstable equilibrium",
        he: "אנרגיה פוטנציאלית, שיווי משקל יציב ולא יציב",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://www.ifi.unicamp.br/~assis/Coulomb-in-English.pdf",
      label: {
        en: "Coulomb's memoirs on torsion, electricity and magnetism in English",
        he: "המאמרים של קולון על פיתול, חשמל ומגנטיות, באנגלית",
      },
      publisher: "University of Campinas",
    },
    {
      url: "https://arxiv.org/html/2509.05308v2",
      label: { en: "Huygens, the cycloid and the force along it", he: "הויגנס, הציקלואידה והכוח לאורכה" },
      publisher: "arXiv",
    },
    {
      url: "https://physicstoday.aip.org/features/exploring-the-nanoworld-with-atomic-force-microscopy",
      label: {
        en: "How the atomic force microscope was invented and how its lever works",
        he: "איך הומצא מיקרוסקופ הכוח האטומי ואיך הזרוע שלו עובדת",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://arxiv.org/pdf/2007.15112",
      label: { en: "Calibrating the levers of atomic force microscopes", he: "כיול הזרועות של מיקרוסקופי כוח אטומי" },
      publisher: "arXiv",
    },
    {
      url: "https://hyperphysics.gsu.edu/hbase/molecule/vibspe.html",
      label: { en: "Stiffness of bonds in two-atom molecules", he: "קשיחות הקשרים במולקולות דו־אטומיות" },
      publisher: "HyperPhysics",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1523313",
      label: {
        en: "Optical trapping, a review, with measured trap stiffness",
        he: "מלכודות אופטיות, סקירה עם מדידות של קשיחות",
      },
      publisher: "PubMed Central",
    },
  ],
};
