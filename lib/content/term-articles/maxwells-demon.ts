import type { TermArticle } from "./types";

const ARROW = { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" } as const;

export const maxwellsDemon: TermArticle = {
  seo: {
    title: { en: "What Is Maxwell's Demon? The Thought Experiment Explained", he: "מהו השד של מקסוול? הסבר לניסוי המחשבתי" },
    description: { en: "Maxwell's demon sorts fast and slow molecules at a tiny door and seems to beat the second law. What Maxwell wrote, who named it, and what pays in the end.", he: "השד של מקסוול ממיין מולקולות מהירות ואיטיות בדלת זעירה, ונראה שהוא מנצח את החוק השני. מה כתב מקסוול, מי נתן את השם, ומה משלם בסוף." },
  },
  definition: [
    { en: "Maxwell's demon is an imagined being, small and quick enough to see single molecules, that guards a tiny door between two halves of a gas. It lets fast molecules through one way and slow ones the other way. One half grows hot and the other cold, though nobody has done any work.", he: "השד של מקסוול הוא יצור דמיוני, קטן וזריז מספיק כדי לראות מולקולות בודדות, ששומר על דלת זעירה בין שני חצאים של גז. הוא נותן למולקולות מהירות לעבור בכיוון אחד ולאיטיות בכיוון ההפוך. חצי אחד מתחמם והאחר מתקרר, אף שאיש לא עשה שום עבודה." },
    { en: "That should be impossible. By the [[term:second-law-of-thermodynamics|second law of thermodynamics]] a gas at one temperature does not divide itself into hot and cold. [[person:james-clerk-maxwell|James Clerk Maxwell]] thought of the being in 1867, not to overthrow the law but to show what kind of law it is: one about crowds of molecules, not about each of them.", he: "זה אמור להיות בלתי אפשרי. לפי [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]], גז בטמפרטורה אחת לא מתחלק מעצמו לחם ולקר. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] חשב על היצור ב־1867, לא כדי להפיל את החוק אלא כדי להראות איזה מין חוק הוא: חוק על המונים של מולקולות, לא על כל אחת מהן." },
    {
      scene: "SortingDoorScene",
      caption: { en: "A door that sorts the molecules of a gas. Both halves begin at 300 K with 100 molecules each. The guard lets fast ones pass only from A to B and slow ones only from B to A. The temperatures part, and the entropy of the gas goes down. With the door simply left open nothing of the kind happens.", he: "דלת שממיינת את המולקולות של גז. שני החצאים מתחילים ב־⁦300 K⁩ עם 100 מולקולות בכל אחד. השומר נותן למהירות לעבור רק מ־A ל־B ולאיטיות רק מ־B ל־A. הטמפרטורות מתרחקות זו מזו, והאנטרופיה של הגז יורדת. כשהדלת פשוט נשארת פתוחה, שום דבר כזה לא קורה." },
    },
    { en: "No such being has ever beaten the law. The usual answer is that the demon needs a memory. It has to record what it sees, and it cannot go on for ever without wiping the record. Wiping gives the surroundings at least as much [[term:entropy|entropy]] as the gas has lost.", he: "שום יצור כזה לא ניצח מעולם את החוק. התשובה הרגילה היא שהשד צריך זיכרון. הוא חייב לרשום מה הוא רואה, ולא יכול להמשיך לנצח בלי למחוק את הרישום. המחיקה נותנת לסביבה לפחות אותה כמות [[term:entropy|אנטרופיה]] שהגז איבד." },
  ],
  sections: [
    {
      title: { en: "What Maxwell wrote", he: "מה כתב מקסוול" },
      blocks: [
        { en: "The idea is in a letter to his friend Peter Guthrie Tait, dated 11 December 1867. Maxwell speaks of \"a finite being who knows the paths and velocities of all the molecules by simple inspection\" and who can do no work \"except to open and close a hole\". We cannot do the same, he adds, \"not being clever enough\".", he: "הרעיון מופיע במכתב לחברו פיטר גאת׳רי טייט, מ־11 בדצמבר 1867. מקסוול מדבר על ״יצור סופי שיודע את המסלולים ואת המהירויות של כל המולקולות בהתבוננות פשוטה״, ושלא יכול לעשות עבודה ״מלבד לפתוח ולסגור חור״. אנחנו לא יכולים לעשות כמוהו, הוא מוסיף, ״כי איננו פיקחים מספיק״." },
        { en: "In print it came in his *Theory of Heat* of 1871. A being \"whose faculties are so sharpened that he can follow every molecule in its course\" would \"without expenditure of work, raise the temperature of B and lower that of A, in contradiction to the second law of thermodynamics\". The word *demon* is not Maxwell's. [[person:lord-kelvin|William Thomson]] wrote of \"Maxwell's 'intelligent demons'\" in 1874, and explained in 1879 that he meant the word in its old Greek sense, a supernatural being and not an evil one.", he: "בדפוס זה הופיע בספרו ⁦*Theory of Heat*⁩ מ־1871. יצור ״שכישוריו מחודדים עד כדי כך שהוא יכול לעקוב אחרי כל מולקולה במסלולה״ היה ״מעלה, בלי להשקיע עבודה, את הטמפרטורה של B ומוריד את זו של A, בסתירה לחוק השני של התרמודינמיקה״. המילה *שד* אינה של מקסוול. [[person:lord-kelvin|ויליאם תומסון]] כתב ב־1874 על ״׳השדים התבוניים׳ של מקסוול״, והסביר ב־1879 שהתכוון למילה במובנה היווני העתיק, יצור על־טבעי ולא יצור רע." },
        { en: "In a letter of 1870 Maxwell drew the moral. The second law, he wrote, \"has the same degree of truth as the statement that if you throw a tumblerful of water into the sea you cannot get the same tumblerful of water out again\".", he: "במכתב מ־1870 הסיק מקסוול את מוסר ההשכל. לחוק השני, כתב, ״יש אותה מידת אמת כמו לטענה שאם תשפכו כוס מלאה מים לים, לא תוכלו להוציא ממנו שוב את אותה כוס מים״." },
      ],
    },
    {
      title: { en: "Why not simply use a clever door?", he: "למה לא פשוט להשתמש בדלת מתוחכמת?" },
      blocks: [
        { en: "Without a guard the molecules pass both ways. In a small gas the numbers in the two halves swing about, and now and then one half has clearly more. A demon would shut the door at such a moment.", he: "בלי שומר, המולקולות עוברות בשני הכיוונים. בגז קטן המספרים בשני החצאים מתנודדים, ומדי פעם יש בחצי אחד הרבה יותר בבירור. ברגע כזה שד היה סוגר את הדלת." },
        {
          scene: "TwoBoxGasScene",
          caption: { en: "The lucky moments a demon would have to catch. Twenty molecules move freely between two halves. An even split is the most likely, but swings to one side are common. Go up to 500 molecules, and the swings shrink to a few per cent. To gain from them, something must notice when they happen.", he: "רגעי המזל ששד היה צריך לתפוס. עשרים מולקולות נעות בחופשיות בין שני חצאים. חלוקה שווה היא הסבירה ביותר, אבל תנודות לצד אחד נפוצות. עלו ל־500 מולקולות, והתנודות מצטמצמות לכמה אחוזים. כדי להרוויח מהן, משהו חייב להבחין מתי הן קורות." },
        },
        { en: "Could a machine do it, such as a trapdoor with a weak spring that opens one way only? In 1912 [[person:marian-smoluchowski|Marian Smoluchowski]] explained why not. A door light enough to be pushed open by one molecule is itself knocked about by molecules. Once it is as warm as the gas it flutters at random and lets as many back as it let through. It works only as long as it is kept colder than the gas, and then it is an ordinary [[term:heat-engine|heat engine]].", he: "האם מכונה יכולה לעשות זאת, למשל דלתית עם קפיץ חלש שנפתחת רק לכיוון אחד? ב־1912 הסביר [[person:marian-smoluchowski|מריאן סמולוכובסקי]] למה לא. דלת קלה מספיק כדי שמולקולה אחת תדחוף ותפתח אותה, גם היא עצמה חוטפת מכות ממולקולות. ברגע שהיא חמה כמו הגז היא מרפרפת באקראי ונותנת לחזור לאותו מספר שעברו דרכה. היא עובדת רק כל עוד היא נשמרת קרה מהגז, ואז היא [[term:heat-engine|מנוע חום]] רגיל." },
      ],
    },
    {
      title: { en: "What pays", he: "מה משלם" },
      blocks: [
        { en: "A being that looks and decides is harder to rule out. In 1929 [[person:leo-szilard|Leo Szilard]] reduced the problem to a [[term:szilard-engine|single molecule in a box]] and argued that finding out which side it is on must cost entropy. Léon Brillouin worked this out in 1951 for a demon that uses a lamp to see. For a time measurement was thought to be the answer.", he: "קשה יותר לשלול יצור שמסתכל ומחליט. ב־1929 צמצם [[person:leo-szilard|לאו סילארד]] את הבעיה ל[[term:szilard-engine|מולקולה אחת בתיבה]] וטען שלגלות באיזה צד היא נמצאת חייב לעלות באנטרופיה. לאון ברילואן פיתח זאת ב־1951 לשד שמשתמש במנורה כדי לראות. במשך זמן מה חשבו שהמדידה היא התשובה." },
        { en: "The answer most physicists give today is different. In 1961 [[person:rolf-landauer|Rolf Landauer]] argued that erasing one bit of memory, whatever it is made of, puts at least $k_B T\\ln 2$ of heat into the surroundings. At 300 K that is $2.9\\times10^{-21}$ J. In 1982 [[person:charles-bennett|Charles Bennett]] argued that looking can in principle be free, but forgetting cannot. A demon with a blank memory can sort for a while. The entropy it takes from the gas is then stored in its notes, and clearing them pays the bill. This is [[term:landauer-principle|Landauer's principle]].", he: "התשובה שרוב הפיזיקאים נותנים היום אחרת. ב־1961 טען [[person:rolf-landauer|רולף לנדאואר]] שמחיקת סיבית אחת של זיכרון, ממה שלא יהיה עשוי, מכניסה לסביבה לפחות $k_B T\\ln 2$ של חום. ב־⁦300 K⁩ אלה $2.9\\times10^{-21}$ ⁦J⁩. ב־1982 טען [[person:charles-bennett|צ׳ארלס בנט]] שההסתכלות יכולה באופן עקרוני להיות בחינם, אבל השכחה לא. שד עם זיכרון ריק יכול למיין זמן מה. האנטרופיה שהוא לוקח מהגז שמורה אז ברשימות שלו, ומחיקתן פורעת את החשבון. זהו [[term:landauer-principle|עקרון לנדאואר]]." },
        { en: "It is a lower bound: real erasing costs more. Depending on how the demon is built, part of the cost can fall on the measurement instead. The total for gas, demon and surroundings never comes out negative. A few philosophers and physicists still argue about whether the principle explains the second law or only restates it. The page on [[/thermodynamics/free-energies-and-maxwells-demon|free energies and Maxwell's demon]] goes through the account step by step.", he: "זה חסם תחתון: מחיקה אמיתית עולה יותר. לפי מבנה השד, חלק מהמחיר יכול ליפול במקום זה על המדידה. הסכום של הגז, השד והסביבה אף פעם לא יוצא שלילי. כמה פילוסופים ופיזיקאים עדיין מתווכחים אם העיקרון מסביר את החוק השני או רק מנסח אותו מחדש. העמוד על [[/thermodynamics/free-energies-and-maxwells-demon|אנרגיות חופשיות והשד של מקסוול]] עובר על החשבון צעד אחר צעד." },
      ],
    },
    {
      title: { en: "Demons in the laboratory", he: "שדים במעבדה" },
      blocks: [
        { en: "Demons of a kind have been built. In 2010 a group in Japan watched a tiny bead that jittered on a spiral staircase of electric forces, and moved the barrier behind it each time it happened to have climbed. The bead went up without being pushed, and 28 per cent of the information gained was turned into energy. In 2014 a group in Finland did the like with a single electron.", he: "שדים מסוג מסוים כבר נבנו. ב־2010 צפתה קבוצה ביפן בחרוז זעיר שרעד על גרם מדרגות לולייני של כוחות חשמליים, והזיזה את המחסום שמאחוריו בכל פעם שבמקרה טיפס. החרוז עלה בלי שדחפו אותו, ו־28 אחוזים מהמידע שהתקבל הפכו לאנרגיה. ב־2014 עשתה קבוצה בפינלנד דבר דומה עם אלקטרון בודד." },
        { en: "Erasing has been measured too. In 2012 a group in Lyon used a glass bead caught between two light traps as a memory of one bit, and found that the heat of erasing came down to Landauer's limit when it was done slowly, and not below it on average. None of these machines breaks the second law: the computers and lasers that ran them used vastly more energy than the beads ever gained.", he: "גם את המחיקה מדדו. ב־2012 השתמשה קבוצה בליון בחרוז זכוכית שלכוד בין שתי מלכודות אור כזיכרון של סיבית אחת, ומצאה שחום המחיקה ירד עד לגבול לנדאואר כשהיא נעשתה לאט, ובממוצע לא מתחתיו. אף אחת מהמכונות האלה לא שוברת את החוק השני: המחשבים והלייזרים שהפעילו אותן צרכו הרבה יותר אנרגיה ממה שהחרוזים הרוויחו אי פעם." },
        { en: "In the [[/play/gas-lab|Gas Lab]] you can watch a gas spread that has no such guard.", he: "ב[[/play/gas-lab|מעבדת הגז]] אפשר לראות גז מתפשט שאין לו שומר כזה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{gas}} + \\Delta S_{\\text{demon}} + \\Delta S_{\\text{surroundings}} \\ge 0",
      text: { en: "The second law with the demon counted in. The gas may lose entropy only if the demon's memory or the surroundings gain at least as much.", he: "החוק השני כשסופרים גם את השד. הגז יכול לאבד אנטרופיה רק אם הזיכרון של השד או הסביבה מקבלים לפחות אותה כמות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
    {
      tex: "Q_{\\text{erase}} \\ge k_B T \\ln 2",
      text: { en: "Landauer's bound for one bit of memory erased at temperature T. At 300 K it is 2.9 × 10⁻²¹ J, a small fraction of an electronvolt.", he: "החסם של לנדאואר לסיבית אחת של זיכרון שנמחקת בטמפרטורה T. ב־⁦300 K⁩ הוא ⁦2.9 × 10⁻²¹ J⁩, חלק קטן של אלקטרון־וולט." },
      topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    },
    {
      tex: "\\frac{\\Delta S_{\\text{gas}}}{k_B} = \\sum_{i=A,B} N_i\\left[\\ln\\frac{N}{2N_i} + \\frac{3}{2}\\ln\\frac{T_i}{T}\\right]",
      text: { en: "What the sorting takes from a gas of single atoms. Nᵢ and Tᵢ are the number and temperature in each half, N and T those of the whole. It is never above zero. For the flat gas of the figure the factor 3/2 is 1.", he: "מה שהמיון לוקח מגז של אטומים בודדים. ⁦Nᵢ⁩ ו־⁦Tᵢ⁩ הם המספר והטמפרטורה בכל חצי, N ו־T הם אלה של השלם. זה אף פעם לא מעל אפס. בגז השטוח של האיור הגורם ⁦3/2⁩ הוא 1." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "Demons and what pays for them", he: "שדים ומה משלם עליהם" },
    intro: { en: "In thought and in the laboratory. In none of them does the total entropy fall.", he: "במחשבה ובמעבדה. באף אחד מהם האנטרופיה הכוללת לא יורדת." },
    header: [
      { en: "Demon", he: "השד" },
      { en: "Year", he: "שנה" },
      { en: "What it does", he: "מה הוא עושה" },
      { en: "What pays", he: "מה משלם" },
    ],
    rows: [
      [{ en: "Maxwell's being", he: "היצור של מקסוול" }, "1867", { en: "Sorts molecules by speed", he: "ממיין מולקולות לפי מהירות" }, { en: "Left open by Maxwell", he: "מקסוול השאיר פתוח" }],
      [{ en: "Smoluchowski's trapdoor", he: "הדלתית של סמולוכובסקי" }, "1912", { en: "Opens one way only", he: "נפתחת רק לכיוון אחד" }, { en: "It has to be kept cold", he: "צריך לשמור עליה קרה" }],
      [{ en: "Szilard's engine", he: "המנוע של סילארד" }, "1929", { en: "Finds the side of one molecule and lets it push", he: "מגלה באיזה צד נמצאת מולקולה אחת ונותן לה לדחוף" }, { en: "The measurement, he thought", he: "המדידה, כך חשב" }],
      [{ en: "Bennett's demon", he: "השד של בנט" }, "1982", { en: "Records without cost", he: "רושם בלי מחיר" }, { en: "Erasing the record", he: "מחיקת הרישום" }],
      [{ en: "Bead on a staircase, Japan", he: "חרוז על מדרגות, יפן" }, "2010", { en: "Blocks the way back after lucky steps", he: "חוסם את הדרך חזרה אחרי צעדים בני מזל" }, { en: "Camera and computer", he: "המצלמה והמחשב" }],
      [{ en: "Single electron, Finland", he: "אלקטרון בודד, פינלנד" }, "2014", { en: "Follows one electron on a metal island", he: "עוקב אחרי אלקטרון אחד על אי של מתכת" }, { en: "The feedback circuit", he: "מעגל המשוב" }],
    ],
  },
  timeline: [
    { year: "1867", title: { en: "The letter", he: "המכתב" }, text: { en: "Maxwell describes the being to Tait on 11 December.", he: "מקסוול מתאר את היצור לטייט ב־11 בדצמבר." } },
    { year: "1871", title: { en: "In print", he: "בדפוס" }, text: { en: "It appears near the end of *Theory of Heat*, in a section on the limits of the second law.", he: "הוא מופיע לקראת סוף הספר ⁦*Theory of Heat*⁩, בסעיף על גבולות החוק השני." } },
    { year: "1874", title: { en: "The name", he: "השם" }, text: { en: "Thomson calls it a demon in *Nature*. In 1879 he lectures on \"The Sorting Demon of Maxwell\".", he: "תומסון קורא לו שד בכתב העת ⁦*Nature*⁩. ב־1879 הוא מרצה על ״השד הממיין של מקסוול״." } },
    { year: "1912", title: { en: "No automatic demon", he: "אין שד אוטומטי" }, text: { en: "Smoluchowski shows that a one-way trapdoor is defeated by its own jitter.", he: "סמולוכובסקי מראה שדלתית חד־כיוונית מובסת בידי הרעד של עצמה." } },
    { year: "1929", title: { en: "One molecule, one bit", he: "מולקולה אחת, סיבית אחת" }, text: { en: "Szilard links the demon's gain to a single yes or no.", he: "סילארד קושר את הרווח של השד לכן או לא יחיד." } },
    { year: "1961", title: { en: "Forgetting costs", he: "השכחה עולה" }, text: { en: "Landauer argues that erasing a bit must give off heat.", he: "לנדאואר טוען שמחיקת סיבית חייבת לפלוט חום." } },
    { year: "1982", title: { en: "Bennett puts them together", he: "בנט מחבר בין הדברים" }, text: { en: "Bennett argues that measuring can be free and that the demon pays when it clears its memory.", he: "בנט טוען שהמדידה יכולה להיות בחינם ושהשד משלם כשהוא מנקה את הזיכרון שלו." } },
    { year: "2012", title: { en: "The bound is measured", he: "החסם נמדד" }, text: { en: "Antoine Bérut and colleagues in Lyon erase a one-bit memory slowly and see the heat level off at Landauer's limit.", he: "אנטואן ברו ועמיתיו בליון מוחקים לאט זיכרון של סיבית אחת ורואים את החום מתייצב בגבול לנדאואר." } },
  ],
  questions: [
    { question: { en: "Does Maxwell's demon break the second law?", he: "האם השד של מקסוול שובר את החוק השני?" }, answer: { en: "No. The gas alone does lose entropy, but the demon belongs to the count as well. Its memory fills up with records, and wiping them gives the surroundings at least as much entropy as the gas has lost.", he: "לא. הגז לבדו אכן מאבד אנטרופיה, אבל גם השד שייך לחשבון. הזיכרון שלו מתמלא ברישומים, ומחיקתם נותנת לסביבה לפחות אותה כמות אנטרופיה שהגז איבד." } },
    { question: { en: "Why is it called a demon?", he: "למה קוראים לו שד?" }, answer: { en: "William Thomson used the word in 1874. He later explained that in Greek it first meant a supernatural being, not an evil one. Maxwell himself wrote of a \"finite being\".", he: "ויליאם תומסון השתמש במילה ב־1874. מאוחר יותר הסביר שביוונית פירושה המקורי היה יצור על־טבעי, לא יצור רע. מקסוול עצמו כתב על ״יצור סופי״." } },
    { question: { en: "Could a real Maxwell's demon be built?", he: "האם אפשר לבנות שד של מקסוול אמיתי?" }, answer: { en: "Small ones have been, with beads and single electrons. They gain energy from watching jitter, but the apparatus that watches uses far more. They show that information and heat are linked, not that energy is free.", he: "קטנים כבר נבנו, עם חרוזים ועם אלקטרונים בודדים. הם מרוויחים אנרגיה מהתבוננות ברעד, אבל המתקן שמתבונן צורך הרבה יותר. הם מראים שמידע וחום קשורים זה בזה, לא שאנרגיה היא בחינם." } },
    { question: { en: "Does an air conditioner work like a demon?", he: "האם מזגן עובד כמו שד?" }, answer: { en: "It makes one place cold and another hot, as the demon does, but it pays openly, with work. A vortex tube, which splits compressed air into a hot and a cold stream, pays with the pressure of the air.", he: "הוא מקרר מקום אחד ומחמם אחר, כמו השד, אבל הוא משלם בגלוי, בעבודה. צינור מערבולת, שמפצל אוויר דחוס לזרם חם ולזרם קר, משלם בלחץ של האוויר." } },
    { question: { en: "Do living cells use demons?", he: "האם תאים חיים משתמשים בשדים?" }, answer: { en: "Proteins in cell walls do sort: some let one kind of ion through and turn back others. They are [[/thermodynamics/thermodynamics-meets-life|driven by fuel]] or by differences in concentration, so they obey the second law like any engine.", he: "חלבונים בדפנות של תאים אכן ממיינים: יש כאלה שנותנים לסוג אחד של יונים לעבור ומחזירים אחרים. מניעים אותם [[/thermodynamics/thermodynamics-meets-life|דלק]] או הבדלי ריכוז, ולכן הם מצייתים לחוק השני כמו כל מנוע." } },
  ],
  related: ["landauer-principle", "szilard-engine", "second-law-of-thermodynamics", "entropy", "arrow-of-time", "perpetual-motion", "fluctuation", "brownian-motion"],
  links: [
    { url: "https://archive.org/stream/theoryofheat00maxwrich/theoryofheat00maxwrich_djvu.txt", label: { en: "Maxwell, Theory of Heat, pages 338–339", he: "מקסוול, ⁦Theory of Heat⁩, עמודים 338–339, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://todayinsci.com/QuotationsCategories/M_Cat/MaxwellsDemon-Quotations.htm", label: { en: "The letters of 1867 and 1870, from Harman's edition of Maxwell's papers", he: "המכתבים מ־1867 ומ־1870, מתוך מהדורת הרמן לכתבי מקסוול, באנגלית" }, publisher: "Today in Science History" },
    { url: "https://zapatopi.net/kelvin/papers/kinetic_theory.html", label: { en: "Thomson, Kinetic theory of the dissipation of energy (1874), with the word demon", he: "תומסון, התאוריה הקינטית של פיזור האנרגיה (1874), באנגלית, עם המילה שד" }, publisher: "Kelvin Library" },
    { url: "https://zapatopi.net/kelvin/papers/the_sorting_demon_of_maxwell.html", label: { en: "Thomson, The sorting demon of Maxwell (1879)", he: "תומסון, השד הממיין של מקסוול (1879), באנגלית" }, publisher: "Kelvin Library" },
    { url: "https://arxiv.org/abs/0707.3400", label: { en: "Maruyama, Nori and Vedral, The physics of Maxwell's demon and information: Smoluchowski, Szilard, Brillouin, Bennett", he: "מרויאמה, נורי וודרל, הפיזיקה של השד של מקסוול ומידע, באנגלית: סמולוכובסקי, סילארד, ברילואן, בנט" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1009.5287", label: { en: "Toyabe and others, the bead on a staircase (2010)", he: "טויאבה ואחרים, החרוז על המדרגות (2010), באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1503.06537", label: { en: "Bérut, Petrosyan and Ciliberto, the measurement of Landauer's bound", he: "ברו, פטרוסיאן וצ׳יליברטו, המדידה של החסם של לנדאואר, באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1405.1272", label: { en: "Koski and others, the single-electron demon (2014)", he: "קוסקי ואחרים, השד של האלקטרון הבודד (2014), באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Landauer%27s_principle", label: { en: "Landauer's principle, its tests and its critics", he: "עקרון לנדאואר, הבדיקות שלו ומבקריו" }, publisher: "Wikipedia" },
  ],
};
