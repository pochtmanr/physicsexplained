import type { TermArticle } from "./types";

export const lorentzTransformation: TermArticle = {
  seo: {
    title: { en: "Lorentz Transformation: Formula, Meaning and History", he: "טרנספורמציית לורנץ: נוסחה, משמעות והיסטוריה" },
    description: {
      en: "The Lorentz transformation turns the place and time of an event in one frame into those in another. The formula, its Galilean limit, and who wrote it when.",
      he: "טרנספורמציית לורנץ הופכת את המקום והזמן של אירוע במערכת אחת לאלה שבמערכת אחרת. הנוסחה, הגבול של גלילאו, ומי כתב אותה ומתי.",
    },
  },
  definition: [
    {
      en: "The Lorentz transformation is the rule that turns the place and time of an event in one [[term:inertial-frame|inertial frame]] into its place and time in another. It replaces the older rule of Galileo, in which time is the same for everybody, and it leaves the [[term:speed-of-light|speed of light]] equal in both frames.",
      he: "טרנספורמציית לורנץ היא הכלל שהופך את המקום והזמן של אירוע ב[[term:inertial-frame|מערכת ייחוס אינרציאלית]] אחת למקום ולזמן שלו במערכת אחרת. היא מחליפה את הכלל הישן של גלילאו, שבו הזמן זהה לכולם, ושומרת על [[term:speed-of-light|מהירות האור]] שווה בשתי המערכות.",
    },
    {
      en: "Let the frame $S'$ move at speed $v$ along the $x$ axis of $S$, and let their origins meet at time zero. An event at $x$ and $t$ in $S$ then has the coordinates $x' = \\gamma\\,(x - vt)$ and $t' = \\gamma\\,(t - vx/c^2)$ in $S'$, with $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. Distances across the motion do not change.",
      he: "נניח שהמערכת $S'$ נעה במהירות $v$ לאורך ציר $x$ של $S$, ושהראשיות שלהן נפגשות בזמן אפס. לאירוע שנמצא ב־$x$ וב־$t$ במערכת $S$ יש אז ב־$S'$ הקואורדינטות $x' = \\gamma\\,(x - vt)$ ו־$t' = \\gamma\\,(t - vx/c^2)$, כאשר $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. מרחקים שניצבים לתנועה לא משתנים.",
    },
    {
      en: "Two things are new compared with Galileo. The factor $\\gamma$ stretches both formulas. And the time in one frame depends on the *place* in the other, through the term $vx/c^2$. Clocks that are in step in one frame are out of step in the other, and that is the [[term:simultaneity-relative|relativity of simultaneity]].",
      he: "שני דברים חדשים כאן לעומת גלילאו. הגורם $\\gamma$ מותח את שתי הנוסחאות. והזמן במערכת אחת תלוי ב*מקום* במערכת האחרת, דרך האיבר $vx/c^2$. שעונים שמסונכרנים במערכת אחת לא מסונכרנים באחרת, וזוהי [[term:simultaneity-relative|יחסיות הבו־זמניות]].",
    },
    {
      scene: "BoostGridScene",
      caption: {
        en: "The grid of a moving frame, laid over the grid of one at rest. Drag the event and read its place and time in both. By the rule of Galileo only the lines of equal place lean. By that of Lorentz both sets tilt, and light keeps its speed.",
        he: "הרשת של מערכת נעה, מעל הרשת של מערכת נחה. גררו את האירוע וקראו את המקום והזמן שלו בשתיהן. לפי הכלל של גלילאו נוטים רק הקווים של מקום שווה. לפי הכלל של לורנץ נוטות שתי קבוצות הקווים, והאור שומר על מהירותו.",
      },
    },
    {
      en: "The other famous effects are contained in it. Follow one clock at rest in $S'$, and you find [[term:time-dilation|time dilation]]. Mark both ends of a moving rod at one moment in $S$, and you find [[term:length-contraction|length contraction]]. The [[/relativity/the-lorentz-transformation|topic on the Lorentz transformation]] derives the rule and these results.",
      he: "גם שאר האפקטים המפורסמים נמצאים בתוכה. עקבו אחרי שעון אחד שנח ב־$S'$, ותקבלו את [[term:time-dilation|התארכות הזמן]]. סמנו את שני הקצוות של מוט נע ברגע אחד ב־$S$, ותקבלו את [[term:length-contraction|התכווצות האורך]]. [[/relativity/the-lorentz-transformation|הנושא על טרנספורמציית לורנץ]] גוזר את הכלל ואת התוצאות האלה.",
    },
  ],
  sections: [
    {
      title: { en: "What it leaves unchanged", he: "מה היא לא משנה" },
      blocks: [
        {
          en: "Places and times change from frame to frame, but one combination does not: $(ct)^2 - x^2 - y^2 - z^2$, the square of the [[term:invariant-interval|interval]] from the origin. Turning a sheet of paper changes the coordinates of a point and keeps its distance from the centre. The Lorentz transformation does something similar to space and time, with a minus sign in place of a plus.",
          he: "המקומות והזמנים משתנים ממערכת למערכת, אבל צירוף אחד לא משתנה: $(ct)^2 - x^2 - y^2 - z^2$, הריבוע של [[term:invariant-interval|המרווח]] מהראשית. כשמסובבים דף נייר משתנות הקואורדינטות של נקודה, והמרחק שלה מהמרכז נשמר. טרנספורמציית לורנץ עושה משהו דומה למרחב ולזמן, עם סימן מינוס במקום פלוס.",
        },
        {
          en: "To go back from $S'$ to $S$, change the sign of $v$. Two transformations along one line, one after the other, give a third of the same kind. Its speed is not the sum of the two but follows the [[term:velocity-addition-relativistic|relativistic rule for adding velocities]], and it never passes $c$.",
          he: "כדי לחזור מ־$S'$ ל־$S$, הפכו את הסימן של $v$. שתי טרנספורמציות לאורך אותו קו, זו אחר זו, נותנות טרנספורמציה שלישית מאותו סוג. המהירות שלה היא לא הסכום של השתיים. היא נקבעת לפי [[term:velocity-addition-relativistic|הכלל היחסותי לחיבור מהירויות]], ולעולם לא עוברת את $c$.",
        },
        {
          en: "[[term:maxwell-equations-term|Maxwell's equations]] keep their form under this rule, and not under that of Galileo. This is how the transformation was found, years before anyone took it for a statement about real clocks and rods.",
          he: "[[term:maxwell-equations-term|משוואות מקסוול]] שומרות על צורתן לפי הכלל הזה, ולא לפי הכלל של גלילאו. כך נמצאה הטרנספורמציה, שנים לפני שמישהו ראה בה קביעה על שעונים וסרגלים אמיתיים.",
        },
      ],
    },
    {
      title: { en: "How Galileo's rule comes back", he: "איך חוזר הכלל של גלילאו" },
      blocks: [
        {
          en: "At low speeds $\\gamma$ is almost 1, and the first formula becomes $x' = x - vt$. In the second, $vx/c^2$ is tiny unless $x$ is very large, and what remains is $t' = t$. That is the [[term:galilean-invariance|Galilean transformation]]. It is not wrong so much as limited: for things that are themselves slow, its errors grow only with the square of $v/c$.",
          he: "במהירויות נמוכות $\\gamma$ הוא כמעט 1, והנוסחה הראשונה הופכת ל־$x' = x - vt$. בשנייה, $vx/c^2$ זעיר אלא אם כן $x$ גדול מאוד, ומה שנשאר הוא $t' = t$. זוהי [[term:galilean-invariance|טרנספורמציית גליליי]]. היא לא שגויה אלא מוגבלת: לגופים שהם עצמם איטיים, השגיאות שלה גדלות רק עם הריבוע של $v/c$.",
        },
        {
          scene: "GalileanLimitScene",
          caption: {
            en: "How little γ differs from 1 at the speeds we know. Both axes count in powers of ten. Pick an example, from a car to ions in a ring, and compare the true curve with the dashed line for low speeds. The dotted level is the accuracy of a very good clock.",
            he: "כמה מעט γ שונה מ־1 במהירויות שאנחנו מכירים. שני הצירים מתקדמים בחזקות של עשר. בחרו דוגמה, ממכונית ועד יונים בטבעת, והשוו בין העקומה האמיתית לקו המקווקו למהירויות נמוכות. הקו המנוקד הוא הדיוק של שעון טוב מאוד.",
          },
        },
        {
          en: "The graph is a straight line over most of its length, because each tenfold drop in speed makes the difference a hundred times smaller. For a car it is five parts in a thousand trillion. Even for the Earth in its orbit it is only five in a billion, and that is why the rule of Galileo served so well for so long.",
          he: "לאורך רוב הדרך הגרף הוא קו ישר, כי בכל פעם שהמהירות קטנה פי עשרה, ההפרש קטן פי מאה. למכונית הוא חמישה חלקים באלף טריליון. גם לכדור הארץ במסלולו הוא רק חמישה חלקים במיליארד, ולכן הכלל של גלילאו שירת היטב זמן רב כל כך.",
        },
      ],
    },
    {
      title: { en: "Whose transformation is it?", he: "של מי הטרנספורמציה?" },
      blocks: [
        {
          en: "Several people had the formulas before 1905, and they did not mean the same by them. [[person:hendrik-antoon-lorentz|Lorentz]] and [[person:joseph-larmor|Larmor]] believed in an aether at rest. For them $t$ was the true time, and $t'$ was a quantity that made the calculations work. [[person:henri-poincare|Poincaré]] gave the rule its modern form and its name in June 1905, and noticed that the transformations form a group.",
          he: "כמה אנשים החזיקו בנוסחאות לפני 1905, והם לא התכוונו כולם לאותו דבר. [[person:hendrik-antoon-lorentz|לורנץ]] ו[[person:joseph-larmor|לרמור]] האמינו באתר שנמצא במנוחה. בשבילם $t$ היה הזמן האמיתי, ו־$t'$ היה גודל עזר שבזכותו החישובים הצליחו. [[person:henri-poincare|פואנקרה]] נתן לכלל את צורתו המודרנית ואת שמו ביוני 1905, ושם לב שהטרנספורמציות יוצרות חבורה.",
        },
        {
          en: "[[person:albert-einstein|Einstein]] derived the same formulas in the same month from [[term:two-postulates|two postulates]], and read them in a new way. In his paper $t'$ is simply what good clocks at rest in $S'$ show, as real as $t$, and the aether is “superfluous”. So it is fair to say that the formulas have many fathers, and that their meaning in physics today is the one Einstein gave them.",
          he: "[[person:albert-einstein|איינשטיין]] גזר את אותן נוסחאות באותו חודש מ[[term:two-postulates|שתי הנחות יסוד]], וקרא אותן בדרך חדשה. במאמר שלו $t'$ הוא פשוט הזמן שמראים שעונים טובים שנחים ב־$S'$, אמיתי בדיוק כמו $t$, והאתר ״מיותר״. לכן אפשר לומר ביושר שלנוסחאות יש אבות רבים, ושהמשמעות שלהן בפיזיקה של היום היא זו שנתן להן איינשטיין.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "x' = \\gamma\\,(x - vt), \\qquad t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right), \\qquad y' = y, \\qquad z' = z",
      text: {
        en: "The rule for a frame S′ that moves at v along x, when the origins meet at time zero.",
        he: "הכלל למערכת S′ שנעה במהירות v לאורך x, כשהראשיות נפגשות בזמן אפס.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    },
    {
      tex: "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}",
      text: {
        en: "The Lorentz factor. It is 1 at rest, 1.25 at 0.6 c, and has no upper limit.",
        he: "גורם לורנץ. הוא 1 במנוחה, 1.25 ב־⁦0.6 c⁩, ואין לו גבול עליון.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    },
    {
      tex: "x = \\gamma\\,(x' + vt'), \\qquad t = \\gamma\\left(t' + \\frac{vx'}{c^2}\\right)",
      text: {
        en: "The way back. Only the sign of v changes, since S moves at −v in the frame S′.",
        he: "הדרך חזרה. רק הסימן של v משתנה, כי S נעה במהירות ⁦−v⁩ במערכת S′.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    },
    {
      tex: "(ct')^2 - x'^2 = (ct)^2 - x^2",
      text: {
        en: "What both frames agree on. For light from the origin both sides are zero.",
        he: "מה ששתי המערכות מסכימות עליו. לאור שיצא מהראשית שני האגפים הם אפס.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
    },
  ],
  table: {
    title: { en: "Who wrote which form, and when", he: "מי כתב איזו צורה, ומתי" },
    intro: {
      en: "In modern letters. The papers use other symbols, and several take two steps to get there. Here γ is the Lorentz factor.",
      he: "בסימונים מודרניים. במאמרים יש סימנים אחרים, וכמה מהם מגיעים לשם בשני צעדים. כאן γ הוא גורם לורנץ.",
    },
    header: [
      { en: "Year", he: "שנה" },
      { en: "Author", he: "מחבר" },
      { en: "Time in the moving frame", he: "הזמן במערכת הנעה" },
      { en: "What was written", he: "מה נכתב" },
    ],
    rows: [
      [
        "1887",
        { en: "Woldemar Voigt", he: "וולדמר פויגט" },
        { en: "t′ = t − vx/c²", he: "⁦t′ = t − vx/c²⁩" },
        {
          en: "With x′ = x − vt, y′ = y/γ and z′ = z/γ, for waves in an elastic medium. Multiply all four by γ, and it is the modern rule.",
          he: "עם ⁦x′ = x − vt⁩, ‏⁦y′ = y/γ⁩ ו־⁦z′ = z/γ⁩, לגלים בתווך אלסטי. כופלים את ארבע הנוסחאות ב־γ, ומתקבל הכלל המודרני.",
        },
      ],
      [
        "1892",
        { en: "Hendrik Antoon Lorentz", he: "הנדריק אנטון לורנץ" },
        { en: "t′ = γ²(t − vx/c²)", he: "⁦t′ = γ²(t − vx/c²)⁩" },
        { en: "With x′ = γ(x − vt). Complete but for one factor γ in the time.", he: "עם ⁦x′ = γ(x − vt)⁩. שלם, פרט לגורם γ אחד בזמן." },
      ],
      [
        "1895",
        { en: "Hendrik Antoon Lorentz", he: "הנדריק אנטון לורנץ" },
        { en: "t′ = t − vx/c²", he: "⁦t′ = t − vx/c²⁩" },
        {
          en: "With x′ = x − vt. Correct to the first order in v/c. He calls t′ the local time.",
          he: "עם ⁦x′ = x − vt⁩. נכון עד סדר ראשון ב־⁦v/c⁩. הוא קורא ל־⁦t′⁩ הזמן המקומי.",
        },
      ],
      [
        "1899",
        { en: "Hendrik Antoon Lorentz", he: "הנדריק אנטון לורנץ" },
        { en: "As in the modern rule, with a common factor left open", he: "כמו בכלל המודרני, עם גורם משותף שנשאר פתוח" },
        { en: "He notes that vibrations in the moving system would be slower.", he: "הוא מציין שתנודות במערכת הנעה יהיו איטיות יותר." },
      ],
      [
        "1900",
        { en: "Joseph Larmor", he: "ג׳וזף לרמור" },
        { en: "t′ = γ(t − vx/c²)", he: "⁦t′ = γ(t − vx/c²)⁩" },
        {
          en: "The full rule, in the book Aether and Matter. He shows that Maxwell's equations keep their form to the second order in v/c.",
          he: "הכלל המלא, בספר ״אתר וחומר״. הוא מראה שמשוואות מקסוול שומרות על צורתן עד סדר שני ב־⁦v/c⁩.",
        },
      ],
      [
        "1904",
        { en: "Hendrik Antoon Lorentz", he: "הנדריק אנטון לורנץ" },
        { en: "t′ = γ(t − vx/c²)", he: "⁦t′ = γ(t − vx/c²)⁩" },
        {
          en: "The full rule, with an argument that the open factor is 1. His equations for moving charge do not quite keep their form.",
          he: "הכלל המלא, עם נימוק לכך שהגורם הפתוח הוא 1. המשוואות שלו למטען נע לא שומרות בדיוק על צורתן.",
        },
      ],
      [
        { en: "June 1905", he: "יוני 1905" },
        { en: "Henri Poincaré", he: "אנרי פואנקרה" },
        { en: "t′ = γ(t − vx/c²)", he: "⁦t′ = γ(t − vx/c²)⁩" },
        {
          en: "The modern form, the name “Lorentz transformation”, the proof that it forms a group, and exact equations.",
          he: "הצורה המודרנית, השם ״טרנספורמציית לורנץ״, ההוכחה שהיא יוצרת חבורה, ומשוואות מדויקות.",
        },
      ],
      [
        { en: "June 1905", he: "יוני 1905" },
        { en: "Albert Einstein", he: "אלברט איינשטיין" },
        { en: "t′ = γ(t − vx/c²)", he: "⁦t′ = γ(t − vx/c²)⁩" },
        {
          en: "The same rule, derived from two postulates, as a relation between real clocks and rods with no aether.",
          he: "אותו כלל, נגזר משתי הנחות יסוד, כקשר בין שעונים וסרגלים אמיתיים בלי אתר.",
        },
      ],
    ],
  },
  timeline: [
    {
      year: "1887",
      title: { en: "Voigt", he: "פויגט" },
      text: {
        en: "In a paper for the Göttingen academy Woldemar Voigt changes variables in the wave equation to treat the [[term:doppler-effect|Doppler effect]]. Lorentz learns of the paper only much later and regrets having missed it.",
        he: "במאמר לאקדמיה של גטינגן מחליף וולדמר פויגט משתנים במשוואת הגלים כדי לטפל ב[[term:doppler-effect|אפקט דופלר]]. לורנץ שומע על המאמר רק הרבה אחר כך, ומצטער שהחמיץ אותו.",
      },
    },
    {
      year: "1892",
      title: { en: "Lorentz begins", he: "לורנץ מתחיל" },
      text: {
        en: "[[person:hendrik-antoon-lorentz|Lorentz]] introduces new variables for the electromagnetic field in moving bodies. In the same year he proposes that bodies shorten along their motion.",
        he: "[[person:hendrik-antoon-lorentz|לורנץ]] מכניס משתנים חדשים לשדה האלקטרומגנטי בגופים נעים. באותה שנה הוא מציע שגופים מתקצרים לאורך תנועתם.",
      },
    },
    {
      year: "1900",
      title: { en: "Larmor's full rule", he: "הכלל המלא של לרמור" },
      text: {
        en: "[[person:joseph-larmor|Joseph Larmor]] publishes the complete formulas in *Aether and Matter*. He had already noticed in 1897 that moving electrons would circle more slowly.",
        he: "[[person:joseph-larmor|ג׳וזף לרמור]] מפרסם את הנוסחאות השלמות ב*אתר וחומר*. כבר ב־1897 הוא שם לב שאלקטרונים נעים היו מקיפים את מסלולם לאט יותר.",
      },
    },
    {
      year: "1904",
      title: { en: "Lorentz's full rule", he: "הכלל המלא של לורנץ" },
      text: {
        en: "Lorentz publishes the transformation for any speed below that of light, still with an aether at rest.",
        he: "לורנץ מפרסם את הטרנספורמציה לכל מהירות שקטנה ממהירות האור, עדיין עם אתר במנוחה.",
      },
    },
    {
      year: "1905",
      title: { en: "A name and a group", he: "שם וחבורה" },
      text: {
        en: "On 5 June [[person:henri-poincare|Poincaré]] presents a note to the Paris Academy with the modern formulas, “which I shall call after the name of Lorentz”.",
        he: "ב־5 ביוני מציג [[person:henri-poincare|פואנקרה]] לאקדמיה בפריז הודעה עם הנוסחאות המודרניות, ״שאקרא להן על שמו של לורנץ״.",
      },
    },
    {
      year: "1905",
      title: { en: "A new meaning", he: "משמעות חדשה" },
      text: {
        en: "In a paper received on 30 June [[person:albert-einstein|Einstein]] derives the formulas from the principle of relativity and the constant speed of light.",
        he: "במאמר שהתקבל ב־30 ביוני גוזר [[person:albert-einstein|איינשטיין]] את הנוסחאות מעקרון היחסות ומהמהירות הקבועה של האור.",
      },
    },
    {
      year: "1908",
      title: { en: "Geometry", he: "גאומטריה" },
      text: {
        en: "[[person:hermann-minkowski|Hermann Minkowski]] presents the transformation as a change of axes in a world of four dimensions, [[term:spacetime|spacetime]].",
        he: "[[person:hermann-minkowski|הרמן מינקובסקי]] מציג את הטרנספורמציה כהחלפת צירים בעולם בעל ארבעה ממדים, [[term:spacetime|מרחב־זמן]].",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Lorentz transformation used for?", he: "למה משמשת טרנספורמציית לורנץ?" },
      answer: {
        en: "For translating between observers in fast relative motion. Particle physicists use it every day to move between the laboratory and the frame of a particle. It also shows how [[term:lorentz-transformation-of-fields|electric and magnetic fields]] turn into each other.",
        he: "לתרגום בין נקודות המבט של צופים שנעים מהר זה ביחס לזה. פיזיקאים של חלקיקים משתמשים בה מדי יום כדי לעבור בין המעבדה למערכת של חלקיק. היא גם מראה איך [[term:lorentz-transformation-of-fields|שדות חשמליים ומגנטיים]] הופכים זה לזה.",
      },
    },
    {
      question: {
        en: "What is the difference between the Galilean and the Lorentz transformation?",
        he: "מה ההבדל בין טרנספורמציית גליליי לטרנספורמציית לורנץ?",
      },
      answer: {
        en: "In that of Galileo time is the same in both frames, and speeds add. In that of Lorentz time depends on the frame and on the place, and the speed of light stays the same. At low speeds the two give almost the same numbers.",
        he: "אצל גלילאו הזמן זהה בשתי המערכות, ומהירויות מתחברות. אצל לורנץ הזמן תלוי במערכת ובמקום, ומהירות האור לא משתנה. במהירויות נמוכות השתיים נותנות כמעט אותם מספרים.",
      },
    },
    {
      question: { en: "Did Lorentz or Einstein discover it?", he: "מי גילה אותה, לורנץ או איינשטיין?" },
      answer: {
        en: "Lorentz, Larmor and Poincaré had the formulas first. Einstein derived them from two simple principles and recognised that they describe time and space themselves.",
        he: "הנוסחאות היו קודם בידי לורנץ, לרמור ופואנקרה. איינשטיין גזר אותן משני עקרונות פשוטים, והבין שהן מתארות את הזמן והמרחב עצמם.",
      },
    },
    {
      question: { en: "Does it work for accelerated observers?", he: "האם היא מתאימה לצופים בתאוצה?" },
      answer: {
        en: "The rule connects inertial frames only. An accelerating body can still be treated: at each moment one uses the inertial frame that moves along with it just then. Gravity needs general relativity.",
        he: "הכלל מקשר רק בין מערכות אינרציאליות. ובכל זאת אפשר לטפל גם בגוף מאיץ: בכל רגע משתמשים במערכת האינרציאלית שנעה יחד איתו באותו רגע. כבידה דורשת את תורת היחסות הכללית.",
      },
    },
  ],
  related: [
    "galilean-invariance",
    "time-dilation",
    "length-contraction",
    "simultaneity-relative",
    "velocity-addition-relativistic",
    "invariant-interval",
    "two-postulates",
    "spacetime",
    "lorentz-transformation-of-fields",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/History_of_Lorentz_transformations",
      label: { en: "History of the Lorentz transformations, with each author's formulas", he: "ההיסטוריה של טרנספורמציות לורנץ, עם הנוסחאות של כל מחבר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/Translation:On_the_Principle_of_Doppler",
      label: { en: "Voigt, 1887, with his notes of 1915", he: "פויגט, 1887, עם ההערות שלו מ־1915" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/Electromagnetic_phenomena",
      label: { en: "Lorentz, 1904", he: "לורנץ, 1904" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/Translation:On_the_Dynamics_of_the_Electron_(June)",
      label: { en: "Poincaré's note of 5 June 1905", he: "ההודעה של פואנקרה מ־5 ביוני 1905" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905 in English", he: "המאמר של איינשטיין מ־1905 באנגלית" },
      publisher: "Fourmilab",
    },
    {
      url: "https://en.wikisource.org/wiki/Aether_and_Matter/Chapter_11",
      label: { en: "Larmor, Aether and Matter, 1900, chapter 11", he: "לרמור, אתר וחומר (⁦Aether and Matter⁩), 1900, פרק 11" },
      publisher: "Wikisource",
    },
    {
      url: "https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-Sun",
      label: { en: "Speed of Parker Solar Probe, an example in the graph", he: "מהירות הגשושית פארקר, אחת הדוגמאות בגרף" },
      publisher: "NASA",
    },
    {
      url: "https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale",
      label: { en: "Accuracy of the aluminium-ion clock, 2010", he: "הדיוק של שעון יון האלומיניום, 2010" },
      publisher: "NIST",
    },
  ],
};
