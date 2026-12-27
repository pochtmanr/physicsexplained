import type { TermArticle } from "./types";

export const workThermodynamic: TermArticle = {
  seo: {
    title: { en: "Thermodynamic Work: Definition, W = PΔV and Sign Rules", he: "עבודה תרמודינמית: הגדרה, W = PΔV וכללי הסימן" },
    description: {
      en: "Thermodynamic work is energy a gas passes on by pushing: W = PΔV at constant pressure. See why it depends on the path and what its sign means.",
      he: "עבודה תרמודינמית היא אנרגיה שגז מעביר כשהוא דוחף: W = PΔV בלחץ קבוע. ראו למה היא תלויה במסלול ומה אומר הסימן שלה.",
    },
  },
  definition: [
    {
      en: "Thermodynamic work is energy that a system hands to its surroundings by pushing on them, or receives when they push on it. The usual example is a gas in a cylinder. It presses on the piston, the piston moves, and energy leaves the gas without any difference of temperature being needed.",
      he: "עבודה תרמודינמית היא אנרגיה שמערכת מעבירה לסביבה כשהיא דוחפת אותה, או מקבלת כשהסביבה דוחפת אותה. הדוגמה הרגילה היא גז בגליל. הוא לוחץ על הבוכנה, הבוכנה זזה, ואנרגיה יוצאת מהגז בלי שיהיה צורך בהפרש טמפרטורות.",
    },
    {
      en: "This is ordinary mechanical [[term:work|work]], force times distance, seen from the side of the gas. A piston of area $A$ feels the force $PA$. When it moves out by $h$, the gas has done the work $PA\\,h$, and $A\\,h$ is just the volume it has gained. So at constant [[term:pressure|pressure]] the work is pressure times the change of volume. Even a piston with nothing on it takes work to raise, because the air above has to be pushed back.",
      he: "זו [[term:work|עבודה]] מכנית רגילה, כוח כפול דרך, מנקודת המבט של הגז. על בוכנה ששטחה $A$ פועל הכוח $PA$. כשהיא נעה החוצה מרחק $h$, הגז עשה את העבודה $PA\\,h$, ו־$A\\,h$ הוא בדיוק הנפח שהתווסף לו. לכן ב[[term:pressure|לחץ]] קבוע העבודה היא הלחץ כפול השינוי בנפח. גם בוכנה שאין עליה דבר דורשת עבודה כדי לעלות, כי צריך לדחוף לאחור את האוויר שמעליה.",
    },
    {
      scene: "LoadedPistonScene",
      caption: {
        en: "Warm gas raises a loaded piston, and pays for two things. Part of its work lifts the load and part pushes the outside air away. On the graph the two parts make one rectangle, pressure times the volume gained.",
        he: "גז חם מרים בוכנה עם משקולת, ומשלם על שני דברים. חלק מהעבודה שלו מרים את המשקולת, וחלק דוחף הצידה את האוויר שבחוץ. בגרף שני החלקים יוצרים מלבן אחד: הלחץ כפול הנפח שהתווסף.",
      },
    },
    {
      en: "With a load of 50 kg on a piston of 100 cm² that rises by 20 cm, the gas does 301 J of work: 98 J for the load and 203 J for the air. The [[term:atmospheric-pressure|atmosphere]] presses on that small piston like a load of 103 kg.",
      he: "עם משקולת של ⁦50 kg⁩ על בוכנה של ⁦100 cm²⁩ שעולה ב־⁦20 cm⁩, הגז עושה עבודה של ⁦301 J⁩: ⁦98 J⁩ על המשקולת ו־⁦203 J⁩ על האוויר. [[term:atmospheric-pressure|האטמוספרה]] לוחצת על הבוכנה הקטנה הזאת כמו משקולת של ⁦103 kg⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Work is an area", he: "עבודה היא שטח" },
      blocks: [
        {
          en: "The pressure is not constant in general. A gas that expands without being heated pushes less and less as it goes. Then the change is cut into small pieces, each so short that the pressure hardly alters, and the pieces $P\\,\\Delta V$ are added up. On a [[term:pv-diagram|PV diagram]] each piece is a thin strip, and the sum is the whole area under the curve.",
          he: "בדרך כלל הלחץ אינו קבוע. גז שמתפשט בלי שמחממים אותו דוחף פחות ופחות תוך כדי התנועה. במקרה כזה מחלקים את השינוי לקטעים קטנים, כל אחד קצר כל כך שהלחץ כמעט לא משתנה בו, ומחברים את החלקים $P\\,\\Delta V$. ב[[term:pv-diagram|דיאגרמת PV]] כל חלק הוא רצועה דקה, והסכום הוא כל השטח שמתחת לעקומה.",
        },
        {
          en: "One kilopascal times one litre is exactly one joule, so such areas are easy to estimate. A gas that goes from 10 to 25 litres while its pressure falls from 249 to 100 kPa along the 300 K curve does 2286 J.",
          he: "קילו־פסקל אחד כפול ליטר אחד הם בדיוק ג׳אול אחד, ולכן קל להעריך שטחים כאלה. גז שעובר מ־10 ל־25 ליטר, בזמן שהלחץ שלו יורד מ־249 ל־⁦100 kPa⁩ לאורך העקומה של ⁦300 K⁩, עושה ⁦2286 J⁩.",
        },
        {
          en: "The rule needs a gas with one pressure at every moment, which means a [[term:quasi-static-process|quasi-static]] change. In a sudden one, use the outside pressure that the gas pushes against. If that is zero, as in a [[term:free-expansion|free expansion]] into empty space, the gas does no work at all, however much it expands.",
          he: "הכלל דורש שלגז יהיה לחץ אחד בכל רגע, כלומר שינוי [[term:quasi-static-process|קוואזי־סטטי]]. בשינוי פתאומי השתמשו בלחץ החיצוני שהגז דוחף כנגדו. אם הוא אפס, כמו ב[[term:free-expansion|התפשטות חופשית]] אל חלל ריק, הגז לא עושה שום עבודה, ולא משנה כמה התפשט.",
        },
      ],
    },
    {
      title: { en: "Why it depends on the path", he: "למה היא תלויה במסלול" },
      blocks: [
        {
          en: "There is no such thing as the work *in* a gas. Take the same mole of gas from 300 K and 10 litres to 450 K and 25 litres along two different paths, and it does two different amounts of work.",
          he: "אין דבר כזה, העבודה ש*בתוך* הגז. קחו את אותו מול של גז מ־⁦300 K⁩ ו־10 ליטר אל ⁦450 K⁩ ו־25 ליטר בשני מסלולים שונים, והוא יעשה שתי כמויות שונות של עבודה.",
        },
        {
          scene: "TwoPathsPvScene",
          caption: {
            en: "One change of state, two amounts of work. Drag the corner of the solid path and watch its area. Work and heat both change, and the change of internal energy does not.",
            he: "שינוי מצב אחד, שתי כמויות של עבודה. גררו את הפינה של המסלול הרציף ועקבו אחרי השטח שלו. העבודה והחום משתנים שניהם, והשינוי באנרגיה הפנימית לא.",
          },
        },
        {
          en: "Expanding first, at high pressure, gives 3742 J. Cooling first and expanding at low pressure gives 2245 J. The [[term:internal-energy|internal energy]] rises by 1871 J either way, because it is a [[term:state-function|state function]]: it depends only on where the gas is, not on how it got there. The path with more work simply took in more [[term:heat|heat]].",
          he: "התפשטות תחילה, בלחץ גבוה, נותנת ⁦3742 J⁩. קירור תחילה והתפשטות בלחץ נמוך נותנים ⁦2245 J⁩. [[term:internal-energy|האנרגיה הפנימית]] עולה ב־⁦1871 J⁩ בשני המקרים, כי היא [[term:state-function|פונקציית מצב]]: היא תלויה רק במצב שבו הגז נמצא, ולא בדרך שבה הגיע אליו. המסלול עם העבודה הגדולה יותר פשוט קלט יותר [[term:heat|חום]].",
        },
        {
          en: "That is why careful books write $\\delta W$ for a small amount of work and $dU$ for a small change of energy. The first is an amount that crossed the boundary. The second is a change in something the system has. Our page on [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]] follows this through to engines.",
          he: "לכן ספרים מדויקים כותבים $\\delta W$ לכמות קטנה של עבודה ו־$dU$ לשינוי קטן באנרגיה. הראשון הוא כמות שעברה את הגבול. השני הוא שינוי במשהו שיש למערכת. העמוד שלנו על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]] ממשיך מכאן עד למנועים.",
        },
      ],
    },
    {
      title: { en: "The sign, and the first law", he: "הסימן והחוק הראשון" },
      blocks: [
        {
          en: "On this site $W$ is the work done *by* the system. It is positive in an expansion and negative in a compression, and the [[term:first-law-of-thermodynamics|first law]] reads $\\Delta U = Q - W$. That is the engineer's point of view: heat goes in, work comes out.",
          he: "באתר הזה $W$ היא העבודה שעושה *המערכת*. היא חיובית בהתפשטות ושלילית בדחיסה, ו[[term:first-law-of-thermodynamics|החוק הראשון]] נכתב $\\Delta U = Q - W$. זו נקודת המבט של מהנדסים: חום נכנס, עבודה יוצאת.",
        },
        {
          en: "In chemistry $W$ usually means the work done *on* the system, and the law is written $\\Delta U = Q + W$. The physics is the same and only the sign of $W$ is turned round. Before using a formula from a book, look up which of the two it means.",
          he: "בכימיה $W$ מציינת בדרך כלל את העבודה שנעשית *על* המערכת, והחוק נכתב $\\Delta U = Q + W$. הפיזיקה זהה, ורק הסימן של $W$ מתהפך. לפני שמשתמשים בנוסחה מספר, כדאי לבדוק לאיזו מהשתיים הוא מתכוון.",
        },
      ],
    },
    {
      title: { en: "Not only gases, and not heat", he: "לא רק גזים, ולא חום" },
      blocks: [
        {
          en: "Anything that pushes, turns or pulls can do thermodynamic work. A shaft does $2\\pi\\tau$ for each turn against a torque $\\tau$. A soap film does work when it shrinks, a spring when it relaxes, and a battery when it drives charge round a circuit. In every case a force of some kind is multiplied by the distance, angle, area or charge through which it acts.",
          he: "כל דבר שדוחף, מסובב או מושך יכול לעשות עבודה תרמודינמית. ציר עושה $2\\pi\\tau$ בכל סיבוב כנגד מומנט כוח $\\tau$. קרום סבון עושה עבודה כשהוא מתכווץ, קפיץ כשהוא משתחרר, וסוללה כשהיא מניעה מטען במעגל. בכל המקרים מכפילים כוח מסוג כלשהו במרחק, בזווית, בשטח או במטען שדרכם הוא פועל.",
        },
        {
          en: "Heat is the other way for energy to cross the boundary of a closed system. The difference lies in how it crosses, not in what arrives. When a piston moves, all the molecules that meet it are met by the same organised motion. When heat flows through a wall, the energy passes in countless random collisions. Once inside, the energy carries no label: gas warmed by squeezing is in no way different from gas warmed over a flame. The [[/play/gas-lab|Gas Lab]] lets you do both to the same box of molecules.",
          he: "חום הוא הדרך האחרת שבה אנרגיה חוצה את הגבול של מערכת סגורה. ההבדל הוא באופן המעבר, לא במה שמגיע. כשבוכנה נעה, כל המולקולות שפוגשות אותה פוגשות את אותה תנועה מסודרת. כשחום זורם דרך דופן, האנרגיה עוברת באינספור התנגשויות אקראיות. בפנים כבר אין על האנרגיה תווית: גז שהתחמם מדחיסה אינו שונה בשום דבר מגז שהתחמם מעל להבה. ב[[/play/gas-lab|מעבדת הגז]] אפשר לעשות את שני הדברים לאותה תיבה של מולקולות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "W = P\\,\\Delta V",
      text: {
        en: "Work done by a system that expands at constant pressure. P in pascals and V in cubic metres give joules, and so do kilopascals and litres. For 101 kPa and one litre it is 101 J.",
        he: "העבודה שעושה מערכת שמתפשטת בלחץ קבוע. P בפסקל ו־V במטר מעוקב נותנים ג׳אול, וכך גם קילו־פסקל וליטר. עבור ⁦101 kPa⁩ וליטר אחד זה ⁦101 J⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "W = \\int_{V_1}^{V_2} P\\,dV",
      text: {
        en: "The general rule for a gradual change: add P dV along the path. It is the area under the path on a PV diagram.",
        he: "הכלל הכללי לשינוי הדרגתי: מחברים את P dV לאורך המסלול. זה השטח שמתחת למסלול בדיאגרמת PV.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "W = P_{\\text{ext}}\\,(V_2 - V_1)",
      text: {
        en: "Work in a sudden change against a constant outside pressure. Against a vacuum it is zero.",
        he: "העבודה בשינוי פתאומי כנגד לחץ חיצוני קבוע. כנגד ריק היא אפס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "The first law, with W the work done by the system. Written as Q + W, the W stands for work done on the system.",
        he: "החוק הראשון, כש־W היא העבודה שעושה המערכת. כשכותבים Q + W, האות W היא העבודה שנעשית על המערכת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
  ],
  table: {
    title: { en: "How much work is that?", he: "כמה עבודה זה?" },
    intro: {
      en: "Work done by the system. Air at normal pressure, 101 kPa, is pushed back wherever nothing else is said. One mole of a monatomic ideal gas starts at 300 K and 10 litres in the two rows that name it.",
      he: "העבודה שעושה המערכת. כשלא נאמר אחרת, היא דוחפת אוויר בלחץ רגיל, ⁦101 kPa⁩. בשתי השורות שמזכירות אותו, מול אחד של גז אידאלי חד־אטומי מתחיל ב־⁦300 K⁩ וב־10 ליטר.",
    },
    header: [
      { en: "What happens", he: "מה קורה" },
      { en: "Work", he: "עבודה" },
    ],
    rows: [
      [
        { en: "A gas expands into a vacuum", he: "גז מתפשט אל ריק" },
        { en: "0", he: "0" },
      ],
      [
        { en: "One heartbeat: 70 mL of blood pushed out at 90 mmHg", he: "פעימת לב אחת: ⁦70 mL⁩ של דם נדחפים החוצה ב־⁦90 mmHg⁩" },
        { en: "about 0.8 J", he: "בערך ⁦0.8 J⁩" },
      ],
      [
        { en: "One mole of any ideal gas is warmed by 1 K at constant pressure", he: "מול אחד של גז אידאלי כלשהו מתחמם ב־⁦1 K⁩ בלחץ קבוע" },
        { en: "8.31 J", he: "⁦8.31 J⁩" },
      ],
      [
        { en: "A kilogram of water freezes and swells by 0.09 L", he: "קילוגרם מים קופא ותופח ב־⁦0.09 L⁩" },
        { en: "about 9 J", he: "בערך ⁦9 J⁩" },
      ],
      [
        { en: "Something grows by one litre in open air", he: "משהו גדל בליטר אחד באוויר הפתוח" },
        { en: "101 J", he: "⁦101 J⁩" },
      ],
      [
        { en: "One mole expands to 25 L with no heat let in", he: "מול אחד מתפשט ל־⁦25 L⁩ בלי שנכנס חום" },
        { en: "1710 J", he: "⁦1710 J⁩" },
      ],
      [
        { en: "One mole expands to 25 L at a constant 300 K", he: "מול אחד מתפשט ל־⁦25 L⁩ בטמפרטורה קבועה של ⁦300 K⁩" },
        { en: "2286 J", he: "⁦2286 J⁩" },
      ],
      [
        { en: "A kilogram of water boils away into 1.67 m³ of steam", he: "קילוגרם מים רותח ונעשה ⁦1.67 m³⁩ של קיטור" },
        { en: "about 170 kJ", he: "בערך ⁦170 kJ⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1783",
      title: { en: "A price for a horse", he: "המחיר של סוס" },
      text: {
        en: "[[person:james-watt|James Watt]] and Matthew Boulton settle on 33 000 foot-pounds of work a minute for the power of one horse, about 746 watts, so that engines can be compared with the animals they replace.",
        he: "[[person:james-watt|ג׳יימס ואט]] ומתיו בולטון קובעים שהספק של סוס אחד הוא 33,000 רגל־ליברה של עבודה בדקה, בערך 746 ואט, כדי שאפשר יהיה להשוות מנועים לבעלי החיים שהם מחליפים.",
      },
    },
    {
      year: "1824",
      title: { en: "A weight and a height", he: "משקל וגובה" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] measures what he calls the motive power of an engine by the weight it could lift times the height.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מודד את מה שהוא מכנה הכוח המניע של מנוע לפי המשקל שהוא יכול להרים כפול הגובה.",
      },
    },
    {
      year: "1829",
      title: { en: "The word work", he: "המילה עבודה" },
      text: {
        en: "[[person:gaspard-gustave-de-coriolis|Gaspard-Gustave de Coriolis]] uses *travail*, work, for force times distance in a book on the effect of machines.",
        he: "[[person:gaspard-gustave-de-coriolis|גספר־גוסטב דה קוריוליס]] משתמש במילה *travail*, עבודה, עבור כוח כפול דרך, בספר על פעולתן של מכונות.",
      },
    },
    {
      year: "1834",
      title: { en: "The area under a curve", he: "השטח שמתחת לעקומה" },
      text: {
        en: "[[person:benoit-clapeyron|Benoît Clapeyron]] writes the work of an expanding gas as the sum of pressure times change of volume, and draws it as an area.",
        he: "[[person:benoit-clapeyron|בנואה קלפרון]] כותב את העבודה של גז מתפשט כסכום של לחץ כפול שינוי בנפח, ומצייר אותה כשטח.",
      },
    },
    {
      year: "1850",
      title: { en: "Work into heat", he: "עבודה לחום" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] reports that 772 foot-pounds of work warm a pound of water by one degree Fahrenheit. Work and heat can now be entered in one account.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] מדווח ש־772 רגל־ליברה של עבודה מחממות ליברה של מים במעלת פרנהייט אחת. מעכשיו אפשר לרשום עבודה וחום באותו חשבון.",
      },
    },
    {
      year: "1889",
      title: { en: "The joule", he: "הג׳אול" },
      text: {
        en: "A congress of electrical engineers in Paris adopts the joule as a unit of energy. In 1948 it also becomes the preferred unit for heat.",
        he: "קונגרס של מהנדסי חשמל בפריז מאמץ את הג׳אול כיחידת אנרגיה. ב־1948 הוא נעשה גם היחידה המועדפת לחום.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is work in thermodynamics in simple terms?", he: "מהי עבודה בתרמודינמיקה במילים פשוטות?" },
      answer: {
        en: "Energy passed on by pushing. When a gas pushes a piston outwards it does work and loses energy; when the piston is pushed in, work is done on the gas and it gains energy.",
        he: "אנרגיה שעוברת בדחיפה. כשגז דוחף בוכנה החוצה הוא עושה עבודה ומאבד אנרגיה; כשדוחפים את הבוכנה פנימה, נעשית עבודה על הגז והוא מקבל אנרגיה.",
      },
    },
    {
      question: { en: "Why is work equal to pressure times change in volume?", he: "למה העבודה שווה ללחץ כפול השינוי בנפח?" },
      answer: {
        en: "The force on a piston is pressure times area, and work is force times distance. Area times distance is the volume swept out, so the product is pressure times change of volume. This holds as it stands only if the pressure is constant.",
        he: "הכוח על בוכנה הוא לחץ כפול שטח, והעבודה היא כוח כפול דרך. שטח כפול דרך הוא הנפח שהבוכנה עוברת, ולכן המכפלה היא לחץ כפול השינוי בנפח. בצורה הזאת הכלל נכון רק אם הלחץ קבוע.",
      },
    },
    {
      question: { en: "Is thermodynamic work a state function?", he: "האם עבודה תרמודינמית היא פונקציית מצב?" },
      answer: {
        en: "No. It depends on the path between the two states, not only on the states themselves. One exception is worth knowing: when no heat is exchanged, the work is fixed by the change of internal energy, whatever the path.",
        he: "לא. היא תלויה במסלול שבין שני המצבים, ולא רק במצבים עצמם. יש יוצא מן הכלל שכדאי להכיר: כשאין חילופי חום, השינוי באנרגיה הפנימית קובע את העבודה, בכל מסלול שהוא.",
      },
    },
    {
      question: { en: "When is work negative?", he: "מתי העבודה שלילית?" },
      answer: {
        en: "With the sign rule used here, when the system is compressed: its surroundings do work on it. In chemistry the rule is the opposite, and compression counts as positive work.",
        he: "לפי כלל הסימן שלנו, כשהמערכת נדחסת: הסביבה עושה עליה עבודה. בכימיה הכלל הפוך, ודחיסה נחשבת לעבודה חיובית.",
      },
    },
    {
      question: { en: "Can a gas be heated without doing work?", he: "האם אפשר לחמם גז בלי שיעשה עבודה?" },
      answer: {
        en: "Yes, if its volume cannot change. In a sealed rigid bottle nothing moves, so all the heat goes into internal energy. This is an [[term:isochoric-process|isochoric process]].",
        he: "כן, אם הנפח שלו לא יכול להשתנות. בבקבוק קשיח ואטום שום דבר לא זז, ולכן כל החום הופך לאנרגיה פנימית. זהו [[term:isochoric-process|תהליך איזוכורי]].",
      },
    },
  ],
  related: [
    "pv-diagram",
    "work",
    "heat",
    "first-law-of-thermodynamics",
    "internal-energy",
    "isobaric-process",
    "quasi-static-process",
    "free-expansion",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy",
      label: { en: "Work, heat and internal energy", he: "עבודה, חום ואנרגיה פנימית" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Work_(thermodynamics)",
      label: { en: "Work in thermodynamics: sign rules and kinds of work", he: "עבודה בתרמודינמיקה: כללי סימן וסוגי עבודה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.gutenberg.org/ebooks/78610",
      label: { en: "Carnot, Reflections on the motive power of heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Horsepower",
      label: { en: "Watt's horsepower of 1783", he: "כוח הסוס של ואט מ־1783" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gaspard-Gustave_de_Coriolis",
      label: { en: "Coriolis and the word travail", he: "קוריוליס והמילה travail" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule",
      label: { en: "History of the joule", he: "ההיסטוריה של הג׳אול" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
      label: { en: "Volume of blood pumped by one heartbeat", he: "נפח הדם שהלב שואב בפעימה אחת" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mean_arterial_pressure",
      label: { en: "Mean pressure in the arteries", he: "הלחץ הממוצע בעורקים" },
      publisher: "Wikipedia",
    },
  ],
};
