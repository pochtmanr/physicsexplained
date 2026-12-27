import type { TermArticle } from "./types";

export const firstLawOfThermodynamics: TermArticle = {
  seo: {
    title: { en: "What Is the First Law of Thermodynamics? In Simple Terms", he: "מהו החוק הראשון של התרמודינמיקה? במילים פשוטות" },
    description: {
      en: "In simple terms: energy cannot be made or destroyed, only moved as heat or work. The meaning, everyday examples, a table of processes and who found it.",
      he: "במילים פשוטות: אי אפשר ליצור אנרגיה או להשמיד אותה, רק להעביר אותה כחום או כעבודה. המשמעות, דוגמאות מהיום־יום, טבלת תהליכים ומי גילה.",
    },
  },
  definition: [
    {
      en: "The first law of thermodynamics says that energy is never made and never destroyed, and that [[term:heat|heat]] counts as energy. The energy inside a system can change only by what crosses its boundary. If no matter goes in or out, only two things can cross: heat and [[term:work-thermodynamic|work]].",
      he: "החוק הראשון של התרמודינמיקה אומר שאנרגיה לעולם לא נוצרת ולעולם לא נעלמת, ושגם [[term:heat|חום]] נחשב אנרגיה. האנרגיה שבתוך מערכת יכולה להשתנות רק לפי מה שחוצה את הגבול שלה. אם חומר לא נכנס ולא יוצא, רק שני דברים יכולים לחצות אותו: חום ו[[term:work-thermodynamic|עבודה]].",
    },
    {
      en: "It works like a bank account. Heat that flows in is a deposit. Work the system does on the outside is a withdrawal. The balance is the [[term:internal-energy|internal energy]], and the statement of account always adds up. A gas that takes in 1000 J of heat and does 600 J of work, pushing a piston, has 400 J more than before.",
      he: "זה פועל כמו חשבון בנק. חום שזורם פנימה הוא הפקדה. עבודה שהמערכת עושה על מה שבחוץ היא משיכה. היתרה היא [[term:internal-energy|האנרגיה הפנימית]], ודף החשבון תמיד מסתדר. לגז שקולט ⁦1000 J⁩ של חום ועושה ⁦600 J⁩ של עבודה, כשהוא דוחף בוכנה, יש ⁦400 J⁩ יותר מקודם.",
    },
    {
      en: "In symbols: $\\Delta U = Q - W$. Here $Q$ is the heat that enters, $W$ the work done by the system, and $\\Delta U$ the change of its internal energy.",
      he: "בסימונים: $\\Delta U = Q - W$. כאן $Q$ הוא החום שנכנס, $W$ היא העבודה שהמערכת עושה, ו־$\\Delta U$ הוא השינוי באנרגיה הפנימית שלה.",
    },
    {
      scene: "FirstLawAccountingScene",
      caption: {
        en: "The first law as an account. The first bar is the heat, the second the work with its sign reversed, and the third is what they leave: the change of internal energy. Set your own amounts, or choose one of four processes. In a full cycle heat and work are locked together.",
        he: "החוק הראשון כדף חשבון. העמודה הראשונה היא החום, השנייה היא העבודה בסימן הפוך, והשלישית היא מה שנשאר מהן: השינוי באנרגיה הפנימית. קבעו כמויות משלכם, או בחרו אחד מארבעה תהליכים. במחזור מלא החום והעבודה נעולים יחד.",
      },
    },
    {
      en: "Try stirring. No heat flows, the stirrer does 600 J of work on the gas, and the gas is 600 J richer. Heat is not needed to make something hotter, and your hands know it when you rub them.",
      he: "נסו בחישה. חום לא זורם, הבוחש עושה ⁦600 J⁩ של עבודה על הגז, והגז עשיר יותר ב־⁦600 J⁩. לא צריך חום כדי לחמם משהו, והידיים שלכם יודעות את זה כשאתם משפשפים אותן.",
    },
  ],
  sections: [
    {
      title: { en: "What the law tells you", he: "מה החוק אומר לכם" },
      blocks: [
        {
          en: "**Heat and work are exchangeable at a fixed rate.** A joule of either changes the internal energy by one joule. That is why both are measured in the same unit.",
          he: "**חום ועבודה ניתנים להחלפה בשער קבוע.** ג׳אול אחד של כל אחד מהם משנה את האנרגיה הפנימית בג׳אול אחד. לכן מודדים את שניהם באותה יחידה.",
        },
        {
          en: "**A cycle keeps nothing.** An engine returns to its starting state again and again, so its internal energy does not change over a cycle, and the net work equals the net heat. An engine that takes in 1000 J and gives 700 J to its cooling water delivers 300 J of work.",
          he: "**מחזור לא שומר דבר.** מנוע חוזר למצב ההתחלתי שלו שוב ושוב, ולכן האנרגיה הפנימית שלו לא משתנה במחזור, והעבודה נטו שווה לחום נטו. מנוע שקולט ⁦1000 J⁩ ונותן ⁦700 J⁩ למי הקירור שלו מספק ⁦300 J⁩ של עבודה.",
        },
        {
          en: "**No free energy.** A machine that gives out work for ever and takes in nothing is a [[term:perpetual-motion|perpetual motion]] machine of the first kind. The law forbids it. The Royal Academy of Sciences in Paris stopped examining such machines in 1775, long before the law was written down.",
          he: "**אין אנרגיה בחינם.** מכונה שנותנת עבודה לנצח ולא קולטת דבר היא מכונה של [[term:perpetual-motion|תנועה נצחית]] מהסוג הראשון. החוק אוסר עליה. האקדמיה המלכותית למדעים בפריז הפסיקה לבדוק מכונות כאלה ב־1775, הרבה לפני שהחוק נכתב.",
        },
        {
          en: "**An isolated system keeps its energy.** If nothing crosses the boundary, $U$ is constant. The [[term:conservation-of-energy|conservation of energy]] in mechanics is the special case where nothing gets warm.",
          he: "**מערכת מבודדת שומרת על האנרגיה שלה.** אם שום דבר לא חוצה את הגבול, $U$ קבועה. [[term:conservation-of-energy|שימור האנרגיה]] במכניקה הוא המקרה המיוחד שבו שום דבר לא מתחמם.",
        },
      ],
    },
    {
      title: { en: "Everyday examples", he: "דוגמאות מהיום־יום" },
      blocks: [
        {
          en: "**A bicycle pump** gets hot because you do work on the air faster than heat can escape.",
          he: "**משאבת אופניים** מתחממת כי אתם עושים עבודה על האוויר מהר יותר משהחום מספיק לברוח.",
        },
        {
          en: "**A refrigerator** takes heat from the food and work from the socket, and gives the sum of the two to the kitchen through the grille at its back. Leave its door open, and the kitchen gets warmer, not cooler.",
          he: "**מקרר** לוקח חום מהאוכל ועבודה מהשקע, ונותן את הסכום של השניים למטבח דרך הסבכה שבגבו. השאירו את הדלת שלו פתוחה, והמטבח יתחמם, לא יתקרר.",
        },
        {
          en: "**An electric heater** turns all the electrical work it receives into heat for the room. A cheap one and an expensive one of the same power warm the room equally.",
          he: "**תנור חשמלי** הופך לחום לחדר את כל העבודה החשמלית שהוא מקבל. תנור זול ותנור יקר באותו הספק מחממים את החדר באותה מידה.",
        },
        {
          en: "**Your body** draws on the energy of food. Part goes out as work and most as heat, and what is left over is stored. The first law holds here too, but food, air and water cross the boundary, so they have to be in the account.",
          he: "**הגוף שלכם** משתמש באנרגיה של המזון. חלק יוצא כעבודה ורובה כחום, ומה שנותר נאגר. החוק הראשון נכון גם כאן, אבל מזון, אוויר ומים חוצים את הגבול, ולכן הם חייבים להיכלל בחשבון.",
        },
      ],
    },
    {
      title: { en: "The plus or minus question", he: "שאלת הפלוס או המינוס" },
      blocks: [
        {
          en: "Many books, above all in chemistry, write $\\Delta U = Q + W$. There is no conflict. In that version $W$ is the work done *on* the system; in ours it is the work done *by* it. The two $W$ have opposite signs, and the physics is the same.",
          he: "ספרים רבים, ובעיקר בכימיה, כותבים $\\Delta U = Q + W$. אין כאן סתירה. בגרסה הזאת $W$ היא העבודה שנעשית *על* המערכת; אצלנו היא העבודה שעושה *המערכת*. לשתי ה־$W$ סימנים הפוכים, והפיזיקה זהה.",
        },
        {
          en: "The form with the minus sign suits engines, which take in heat and give out work, and it goes back to [[person:rudolf-clausius|Rudolf Clausius]], who put the heat supplied on one side and the energy plus the work done on the other. Before you use a formula from a book, look up which $W$ it means. The derivation and worked problems are on the page about [[/thermodynamics/internal-energy-and-the-first-law|internal energy and the first law]].",
          he: "הצורה עם המינוס מתאימה למנועים, שקולטים חום ונותנים עבודה, והיא חוזרת אל [[person:rudolf-clausius|רודולף קלאוזיוס]], ששם את החום שסופק בצד אחד ואת האנרגיה ועוד העבודה שנעשתה בצד האחר. לפני שמשתמשים בנוסחה מספר, כדאי לבדוק לאיזו $W$ היא מתכוונת. הפיתוח ובעיות פתורות נמצאים בעמוד על [[/thermodynamics/internal-energy-and-the-first-law|אנרגיה פנימית והחוק הראשון]].",
        },
      ],
    },
    {
      title: { en: "What the law does not tell you", he: "מה החוק לא אומר לכם" },
      blocks: [
        {
          en: "The first law keeps the books and asks nothing else. A stone could cool down and jump into the air with the energy; a lukewarm bath could split into ice and boiling water. The sums would be right, and it never happens. The direction of events is the business of the [[/thermodynamics/the-second-law|second law]].",
          he: "החוק הראשון מנהל את הספרים ולא שואל שום דבר אחר. אבן הייתה יכולה להתקרר ולקפוץ לאוויר בעזרת האנרגיה הזאת; אמבטיה פושרת הייתה יכולה להתפצל לקרח ולמים רותחים. הסכומים היו נכונים, וזה לא קורה אף פעם. הכיוון של האירועים הוא עניינו של [[/thermodynamics/the-second-law|החוק השני]].",
        },
        {
          en: "Nor does it say how much of the change comes as heat and how much as work. It fixes only the difference, because internal energy is a [[term:state-function|state function]] and the other two are not.",
          he: "הוא גם לא אומר כמה מהשינוי בא כחום וכמה כעבודה. הוא קובע רק את ההפרש, כי האנרגיה הפנימית היא [[term:state-function|פונקציית מצב]] והשניים האחרים אינם כאלה.",
        },
      ],
    },
    {
      title: { en: "Who discovered it", he: "מי גילה אותו" },
      blocks: [
        {
          en: "Several people within a few years. [[person:julius-von-mayer|Julius Robert Mayer]], a ship's doctor, published the idea and a rate of exchange in 1842. [[person:james-prescott-joule|James Joule]] measured the rate from 1843 on, by ever better methods. Ludvig Colding in Copenhagen reached the same law from friction. [[person:hermann-von-helmholtz|Hermann von Helmholtz]] showed in 1847 how far the principle reaches, from mechanics to electricity.",
          he: "כמה אנשים בתוך שנים ספורות. [[person:julius-von-mayer|יוליוס רוברט מאייר]], רופא אונייה, פרסם את הרעיון ושער חליפין ב־1842. [[person:james-prescott-joule|ג׳יימס ג׳ול]] מדד את השער החל ב־1843, בשיטות טובות יותר ויותר. לודוויג קולדינג בקופנהגן הגיע לאותו חוק מתוך חיכוך. [[person:hermann-von-helmholtz|הרמן פון הלמהולץ]] הראה ב־1847 עד כמה רחוק העיקרון מגיע, מהמכניקה ועד החשמל.",
        },
        {
          scene: "ThreeDiscoveriesTimelineScene",
          caption: {
            en: "Ten papers from 1842 to 1850. Each point is the number of joules per calorie that its author published, and the dashed line is today's value. Papers that gave no number of their own stand in the lower row. Click a point to read what it said.",
            he: "עשרה מאמרים מ־1842 עד 1850. כל נקודה היא מספר הג׳אולים לקלוריה שפרסם מחבר המאמר, והקו המקווקו הוא הערך של היום. מאמרים שלא נתנו מספר משלהם עומדים בשורה התחתונה. לחצו על נקודה כדי לקרוא מה נאמר במאמר.",
          },
        },
        {
          en: "Mayer's number was 14.5 % too low, Joule's of 1850 within one percent. In 1850 Clausius turned the principle into an equation with the function $U$ in it. A year later [[person:lord-kelvin|William Thomson]] put it at the head of his theory of heat as \"Prop. I. (Joule)\": when equal amounts of work are produced from heat, or lost in making heat, equal amounts of heat are put out of existence or generated.",
          he: "המספר של מאייר היה נמוך מדי ב־14.5%, וזה של ג׳ול מ־1850 היה במרחק של פחות מאחוז אחד. ב־1850 הפך קלאוזיוס את העיקרון למשוואה שמופיעה בה הפונקציה $U$. שנה אחר כך הציב אותו [[person:lord-kelvin|ויליאם תומסון]] בראש תורת החום שלו כ־״Prop. I. (Joule)״: כשמפיקים כמויות שוות של עבודה מחום, או מאבדים אותן ביצירת חום, כמויות שוות של חום נעלמות או נוצרות.",
        },
        {
          en: "In the twentieth century the order was turned round. The physicist George Bryan in 1907 and the mathematician Constantin Carathéodory in 1909 started from work and energy, which mechanics already understands, and *defined* heat as the energy that crosses without work being done. Many textbooks now follow them.",
          he: "במאה העשרים התהפך הסדר. הפיזיקאי ג׳ורג׳ בריאן ב־1907 והמתמטיקאי קונסטנטין קרתאודורי ב־1909 התחילו מעבודה ומאנרגיה, שהמכניקה כבר מבינה, ו*הגדירו* את החום כאנרגיה שעוברת בלי שנעשית עבודה. ספרי לימוד רבים הולכים היום בעקבותיהם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "The first law for a closed system. Q: heat that enters. W: work done by the system on its surroundings.",
        he: "החוק הראשון למערכת סגורה. Q: החום שנכנס. W: העבודה שהמערכת עושה על הסביבה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "dU = \\delta Q - \\delta W",
      text: {
        en: "The same for a small step. The sign δ marks amounts that depend on the route.",
        he: "אותו דבר לצעד קטן. הסימן δ מציין כמויות שתלויות במסלול.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "W_{\\text{net}} = Q_{\\text{net}}",
      text: {
        en: "Over a full cycle the internal energy returns to its first value, so the net work equals the net heat.",
        he: "במחזור מלא האנרגיה הפנימית חוזרת לערך הראשון שלה, ולכן העבודה נטו שווה לחום נטו.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "Q = \\Delta U + P\\,\\Delta V = \\Delta H",
      text: {
        en: "Heating at constant pressure, when expansion is the only work: the heat equals the change of enthalpy.",
        he: "חימום בלחץ קבוע, כשההתפשטות היא העבודה היחידה: החום שווה לשינוי באנתלפיה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\Delta U = -W",
      text: {
        en: "A change without heat, called adiabatic. Work done by the gas is paid for from its internal energy, so it cools.",
        he: "שינוי בלי חום, שנקרא אדיאבטי. הגז משלם על העבודה שלו מהאנרגיה הפנימית, ולכן הוא מתקרר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
  ],
  table: {
    title: { en: "The first law in seven processes", he: "החוק הראשון בשבעה תהליכים" },
    intro: {
      en: "One mole of a diatomic ideal gas such as nitrogen near room temperature, except in the last row. Q is heat in, W work done by the gas, all in joules.",
      he: "מול אחד של גז אידאלי דו־אטומי, כמו חנקן ליד טמפרטורת החדר, פרט לשורה האחרונה. Q הוא החום שנכנס, W היא העבודה שהגז עושה, והכול בג׳אול.",
    },
    header: [
      { en: "Process", he: "התהליך" },
      { en: "The law reads", he: "מה אומר החוק" },
      { en: "Q", he: "Q" },
      { en: "W", he: "W" },
      { en: "ΔU", he: "ΔU" },
    ],
    rows: [
      [{ en: "Warmed by 100 K, volume fixed", he: "חימום ב־⁦100 K⁩, נפח קבוע" }, "Q = ΔU", "2079", "0", "2079"],
      [{ en: "Warmed by 100 K, pressure fixed", he: "חימום ב־⁦100 K⁩, לחץ קבוע" }, "Q = ΔU + W", "2910", "831", "2079"],
      [{ en: "Warmed by 100 K, by stirring only", he: "חימום ב־⁦100 K⁩, בבחישה בלבד" }, "ΔU = −W", "0", "−2079", "2079"],
      [{ en: "Slow expansion at 300 K, 10 to 25 L", he: "התפשטות איטית ב־⁦300 K⁩, מ־10 ל־⁦25 L⁩" }, "Q = W", "2286", "2286", "0"],
      [{ en: "Insulated expansion that cools it by 100 K", he: "התפשטות מבודדת שמקררת אותו ב־⁦100 K⁩" }, "ΔU = −W", "0", "2079", "−2079"],
      [{ en: "Free expansion into a vacuum", he: "התפשטות חופשית אל ריק" }, "ΔU = 0", "0", "0", "0"],
      [{ en: "One cycle of an engine: 1000 J in, 700 J out", he: "מחזור אחד של מנוע: ⁦1000 J⁩ נכנסים, ⁦700 J⁩ יוצאים" }, "W = Q", "300", "300", "0"],
    ],
  },
  timeline: [
    {
      year: "1775",
      title: { en: "No more perpetual motion", he: "לא עוד תנועה נצחית" },
      text: {
        en: "On 3 May the Royal Academy of Sciences in Paris resolves to examine no further machines claimed to run for ever.",
        he: "ב־3 במאי מחליטה האקדמיה המלכותית למדעים בפריז לא לבדוק עוד מכונות שנטען שהן פועלות לנצח.",
      },
    },
    {
      year: "1842",
      title: { en: "Mayer publishes", he: "מאייר מפרסם" },
      text: {
        en: "Julius Robert Mayer gives the first printed rate: water warms by 1 °C if it falls “about 365 metres”, 3.58 J per calorie.",
        he: "יוליוס רוברט מאייר נותן את השער הראשון שהופיע בדפוס: מים מתחממים ב־⁦1 °C⁩ אם הם נופלים ״בערך 365 מטר״, ⁦3.58 J⁩ לקלוריה.",
      },
    },
    {
      year: "1843",
      title: { en: "Joule and Colding", he: "ג׳ול וקולדינג" },
      text: {
        en: "James Joule reports 838 foot-pounds, from the heat made by the current of a small generator and the work needed to turn it. In Copenhagen Ludvig Colding reads his paper on friction, which is printed only in 1856.",
        he: "ג׳יימס ג׳ול מדווח על 838 רגל־ליברה, מתוך החום שיוצר הזרם של גנרטור קטן והעבודה שדרושה כדי לסובב אותו. בקופנהגן קורא לודוויג קולדינג את מאמרו על חיכוך, שיודפס רק ב־1856.",
      },
    },
    {
      year: "1847",
      title: { en: "Helmholtz widens it", he: "הלמהולץ מרחיב אותו" },
      text: {
        en: "On 23 July Hermann von Helmholtz reads *Über die Erhaltung der Kraft* in Berlin. He assumes that perpetual motion is impossible and draws the consequences for all of physics.",
        he: "ב־23 ביולי קורא הרמן פון הלמהולץ בברלין את *Über die Erhaltung der Kraft*. הוא מניח שתנועה נצחית אינה אפשרית, ומסיק מכך את המסקנות לכל הפיזיקה.",
      },
    },
    {
      year: "1850",
      title: { en: "A number and an equation", he: "מספר ומשוואה" },
      text: {
        en: "Joule publishes 772.692 foot-pounds from his paddle wheel, and Rudolf Clausius writes the law with the function $U$.",
        he: "ג׳ול מפרסם 772.692 רגל־ליברה מגלגל הכפות שלו, ורודולף קלאוזיוס כותב את החוק עם הפונקציה $U$.",
      },
    },
    {
      year: "1851",
      title: { en: "Thomson's Proposition I", he: "טענה I של תומסון" },
      text: {
        en: "William Thomson rests his dynamical theory of heat on two propositions and gives the first to Joule.",
        he: "ויליאם תומסון מעמיד את התאוריה הדינמית של החום שלו על שתי טענות, ומייחס את הראשונה לג׳ול.",
      },
    },
    {
      year: "1909",
      title: { en: "Heat defined by the law", he: "החום מוגדר מתוך החוק" },
      text: {
        en: "Constantin Carathéodory publishes thermodynamics as a set of axioms, with heat defined as the change of energy that work does not explain.",
        he: "קונסטנטין קרתאודורי מפרסם את התרמודינמיקה כמערכת של אקסיומות, שבה החום מוגדר כשינוי באנרגיה שהעבודה לא מסבירה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the first law of thermodynamics in simple terms?", he: "מהו החוק הראשון של התרמודינמיקה במילים פשוטות?" },
      answer: {
        en: "Energy cannot be created or destroyed. Heat and work are two ways to move it, and whatever goes into a system and does not come out stays there as internal energy.",
        he: "אי אפשר ליצור אנרגיה או להשמיד אותה. חום ועבודה הם שתי דרכים להעביר אותה, ומה שנכנס למערכת ולא יוצא נשאר בה כאנרגיה פנימית.",
      },
    },
    {
      question: { en: "What is an example of the first law of thermodynamics?", he: "מהי דוגמה לחוק הראשון של התרמודינמיקה?" },
      answer: {
        en: "Rubbing your hands. The muscles do work, no heat flows in, and the skin gets warmer by exactly the energy the work supplied.",
        he: "שפשוף הידיים. השרירים עושים עבודה, שום חום לא זורם פנימה, והעור מתחמם בדיוק לפי האנרגיה שהעבודה סיפקה.",
      },
    },
    {
      question: { en: "Is it ΔU = Q − W or ΔU = Q + W?", he: "מה נכון, ΔU = Q − W או ΔU = Q + W?" },
      answer: {
        en: "Both are right. With a minus, $W$ is the work done by the system. With a plus, $W$ is the work done on it. This site uses the minus.",
        he: "שניהם נכונים. עם מינוס, $W$ היא העבודה שהמערכת עושה. עם פלוס, $W$ היא העבודה שנעשית עליה. האתר הזה משתמש במינוס.",
      },
    },
    {
      question: { en: "Is the first law the same as conservation of energy?", he: "האם החוק הראשון הוא אותו דבר כמו שימור האנרגיה?" },
      answer: {
        en: "It is conservation of energy with heat and internal energy included. Mechanics alone cannot balance the account when friction warms something.",
        he: "זהו שימור האנרגיה כשכוללים בו גם חום ואנרגיה פנימית. המכניקה לבדה לא יכולה לאזן את החשבון כשחיכוך מחמם משהו.",
      },
    },
    {
      question: {
        en: "What is the difference between the first and the second law?",
        he: "מה ההבדל בין החוק הראשון לחוק השני?",
      },
      answer: {
        en: "The first says how much: the energy adds up. The second says which way: heat flows by itself from hot to cold, and no engine turns all the heat it takes in over a cycle into work.",
        he: "הראשון אומר כמה: האנרגיה מסתכמת. השני אומר לאיזה כיוון: חום זורם מעצמו מחם לקר, ושום מנוע לא הופך לעבודה את כל החום שהוא קולט במחזור.",
      },
    },
    {
      question: { en: "Does the first law hold for open systems?", he: "האם החוק הראשון נכון גם למערכות פתוחות?" },
      answer: {
        en: "Yes, but the energy carried by matter that enters or leaves has to be added. For a steady flow it is counted with [[term:enthalpy|enthalpy]].",
        he: "כן, אבל צריך להוסיף את האנרגיה שנושא איתו החומר שנכנס או יוצא. בזרימה קבועה סופרים אותה בעזרת [[term:enthalpy|אנתלפיה]].",
      },
    },
  ],
  related: [
    "internal-energy",
    "heat",
    "work-thermodynamic",
    "conservation-of-energy",
    "perpetual-motion",
    "mechanical-equivalent-of-heat",
    "state-function",
    "thermodynamic-system",
    "enthalpy",
    "adiabatic-process",
  ],
  links: [
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Thomson%20Phil%20Mag%201852.pdf",
      label: {
        en: "William Thomson, On the Dynamical Theory of Heat (1851, reprinted 1852): Joule's proposition",
        he: "ויליאם תומסון, על התאוריה הדינמית של החום (1851, נדפס שוב ב־1852): הטענה של ג׳ול",
      },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://archive.org/details/mechanicaltheory00clau_0",
      label: {
        en: "Rudolf Clausius, The Mechanical Theory of Heat (1879, translated by W. R. Browne): chapter I on the energy U, its names and its dependence on the state alone",
        he: "רודולף קלאוזיוס, התאוריה המכנית של החום (1879, בתרגום ו״ר בראון): פרק I על האנרגיה U, שמותיה והתלות שלה במצב בלבד",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mechanical_equivalent_of_heat",
      label: {
        en: "Mechanical equivalent of heat: Mayer in 1842, Joule from 1843",
        he: "השקול המכני של החום: מאייר ב־1842, ג׳ול החל ב־1843",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ludwig_A._Colding",
      label: { en: "Ludvig Colding and his paper of 1843", he: "לודוויג קולדינג והמאמר שלו מ־1843" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/First_law_of_thermodynamics",
      label: {
        en: "First law of thermodynamics: statements, sign conventions, Bryan and Carathéodory",
        he: "החוק הראשון של התרמודינמיקה: ניסוחים, מוסכמות סימן, בריאן וקרתאודורי",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Constantin_Carath%C3%A9odory",
      label: { en: "Constantin Carathéodory: life and the paper of 1909", he: "קונסטנטין קרתאודורי: חייו והמאמר מ־1909" },
      publisher: "Wikipedia",
    },
  ],
};
