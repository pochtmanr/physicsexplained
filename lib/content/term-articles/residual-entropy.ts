import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;
const CLAUSIUS = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;

export const residualEntropy: TermArticle = {
  seo: {
    title: { en: "Residual Entropy: Why Ice Keeps Some at Absolute Zero", he: "אנטרופיה שיורית: למה לקרח נשארת אנטרופיה באפס המוחלט" },
    description: { en: "Residual entropy is what a solid still has near absolute zero, because its molecules froze in many possible arrangements. Ice, carbon monoxide and glass.", he: "אנטרופיה שיורית היא מה שנשאר למוצק ליד האפס המוחלט, כי המולקולות שלו קפאו באחד מסידורים אפשריים רבים. קרח, פחמן חד־חמצני וזכוכית." },
  },
  definition: [
    { en: "Residual entropy is the [[term:entropy|entropy]] a substance still has when it is cooled to [[term:absolute-zero|absolute zero]]. Most crystals have none, because their atoms end up in one single arrangement. In some solids the molecules can sit in several ways that cost practically the same energy. They freeze as chance has placed them and can no longer change.", he: "אנטרופיה שיורית היא [[term:entropy|האנטרופיה]] שעדיין יש לחומר כשמקררים אותו עד [[term:absolute-zero|האפס המוחלט]]. לרוב הגבישים אין כזאת, כי האטומים שלהם מגיעים בסוף לסידור אחד ויחיד. במוצקים אחדים המולקולות יכולות לשבת בכמה דרכים שעולות כמעט אותה אנרגיה. הן קופאות כפי שהמקרה הציב אותן, וכבר לא יכולות להשתנות." },
    { en: "Ordinary ice is the best-known case. Its oxygen atoms form a perfectly regular lattice, but its hydrogen nuclei, the protons, do not. Between every two neighbouring oxygens lies one proton, nearer to one of them. The only rule is that each oxygen has two protons near it and two far, so that it remains a water molecule. A great many arrangements obey this rule, and a piece of ice has picked one of them at random.", he: "קרח רגיל הוא המקרה הידוע ביותר. אטומי החמצן שלו יוצרים סריג סדיר לחלוטין, אבל גרעיני המימן, הפרוטונים, לא. בין כל שני חמצנים שכנים נמצא פרוטון אחד, קרוב יותר לאחד מהם. הכלל היחיד הוא שלכל חמצן יש שני פרוטונים קרובים ושניים רחוקים, כך שהוא נשאר מולקולת מים. סידורים רבים מאוד מקיימים את הכלל הזה, וגוש קרח בחר באחד מהם באקראי." },
    {
      scene: "IceRuleScene",
      caption: { en: "Two protons near, two far, and still very many ways. Each step moves the protons round one closed loop and leaves every oxygen a proper water molecule. Below are the sixteen patterns round one oxygen, of which the rule allows six.", he: "שני פרוטונים קרובים, שניים רחוקים, ועדיין המון דרכים. כל צעד מזיז את הפרוטונים לאורך לולאה סגורה אחת, וכל חמצן נשאר מולקולת מים תקינה. למטה מופיעות שש־עשרה התבניות האפשריות סביב חמצן אחד, והכלל מתיר שש מהן." },
    },
    { en: "Per mole of ice the leftover is about 3.4 J/K. That is little, a twentieth of the entropy of liquid water at room temperature. But it was found by careful measuring, and it can be calculated by counting.", he: "למול של קרח השארית היא בערך ⁦3.4 J/K⁩. זה מעט, החלק העשרים מהאנטרופיה של מים נוזליים בטמפרטורת החדר. אבל היא נמצאה במדידה קפדנית, ואפשר לחשב אותה בספירה." },
  ],
  sections: [
    {
      title: { en: "How it was noticed", he: "איך שמו לב אליה" },
      blocks: [
        { en: "The entropy of a gas can be found in two ways. The first adds up heat over temperature, from the coldest solid through melting and boiling to the gas. The second counts the states of the molecules, using their masses and their spectrum, by the [[term:boltzmann-entropy-formula|Boltzmann entropy formula]]. For most substances the two agree. For water vapour the first way comes out 3.4 J/(mol·K) too low.", he: "את האנטרופיה של גז אפשר למצוא בשתי דרכים. הראשונה מחברת חום חלקי טמפרטורה, מהמוצק הקר ביותר, דרך ההתכה והרתיחה, ועד הגז. השנייה סופרת את המצבים של המולקולות, מתוך המסות והספקטרום שלהן, לפי [[term:boltzmann-entropy-formula|נוסחת האנטרופיה של בולצמן]]. ברוב החומרים השתיים מתאימות. באדי מים הדרך הראשונה נותנת ⁦3.4 J/(mol·K)⁩ פחות מדי." },
        { en: "The heat is measured correctly. But adding up heat tells only what has been *gained* since absolute zero. Whatever was there at the start does not show in a calorimeter.", he: "החום נמדד נכון. אבל חיבור של חום אומר רק מה *נוסף* מאז האפס המוחלט. מה שהיה שם מההתחלה לא נראה בקלורימטר." },
        {
          scene: "LeftoverEntropyScene",
          caption: { en: "Heat tells only what the ice has gained since absolute zero. The lower curve adds up heat over temperature for a mole of ice. The upper one includes the entropy that was there from the start. The band between them has the same width at every temperature, 3.4 J/K.", he: "החום מגלה רק מה שהקרח קיבל מאז האפס המוחלט. העקומה התחתונה מחברת חום חלקי טמפרטורה למול של קרח. העליונה כוללת גם את האנטרופיה שהייתה שם מההתחלה. הרצועה שביניהן ברוחב זהה בכל טמפרטורה, ⁦3.4 J/K⁩." },
        },
        { en: "[[person:william-giauque|William Giauque]] in Berkeley made such comparisons for one gas after another. In 1936 he and John Stout put the gap for water at 3.4 ± 0.2 J/(mol·K).", he: "[[person:william-giauque|ויליאם ג׳יוק]] ערך בברקלי השוואות כאלה בגז אחר גז. ב־1936 קבעו הוא וג׳ון סטאוט שהפער במים הוא ⁦3.4 ± 0.2 J/(mol·K)⁩." },
      ],
    },
    {
      title: { en: "Pauling's count", he: "הספירה של פאולינג" },
      blocks: [
        { en: "[[person:linus-pauling|Linus Pauling]] had explained the gap in 1935 with a short count. In a piece of ice with $N$ molecules there are $2N$ bonds between oxygens. Each has two places for its proton, so without any rule there are $2^{2N} = 4^N$ placements.", he: "[[person:linus-pauling|לינוס פאולינג]] כבר הסביר את הפער ב־1935, בספירה קצרה. בגוש קרח עם $N$ מולקולות יש $2N$ קשרים בין חמצנים. בכל אחד יש שני מקומות לפרוטון, ולכן בלי שום כלל יש $2^{2N} = 4^N$ הצבות." },
        { en: "Now look at one oxygen. Its four bonds can be filled in $2^4 = 16$ ways, and only in 6 of them are exactly two protons near. If every oxygen lets the share $6/16$ of all placements pass, what is left is $(4 \\times \\tfrac{6}{16})^N = (\\tfrac32)^N$. Each molecule has, so to speak, one and a half ways to sit. The entropy is $R \\ln \\tfrac32 = 3.37$ J/(mol·K), inside the error of the measurement.", he: "עכשיו הסתכלו על חמצן אחד. את ארבעת הקשרים שלו אפשר למלא ב־$2^4 = 16$ דרכים, ורק ב־6 מהן יש בדיוק שני פרוטונים קרובים. אם כל חמצן מעביר רק את החלק $6/16$ מכל ההצבות, מה שנשאר הוא $(4 \\times \\tfrac{6}{16})^N = (\\tfrac32)^N$. אפשר לומר שלכל מולקולה יש דרך וחצי לשבת. האנטרופיה היא $R \\ln \\tfrac32 = 3.37$ ⁦J/(mol·K)⁩, בתוך תחום השגיאה של המדידה." },
        { en: "The count is not exact, because neighbouring oxygens share a bond and are not independent. John Nagle corrected it by computer in 1966 and found 1.5068 instead of 1.5. That gives 3.41 J/(mol·K). For a flat sheet of ice Elliott Lieb solved the problem exactly in 1967.", he: "הספירה לא מדויקת, כי חמצנים שכנים חולקים קשר ולכן אינם בלתי תלויים. ג׳ון נייגל תיקן אותה במחשב ב־1966, וקיבל 1.5068 במקום 1.5. זה נותן ⁦3.41 J/(mol·K)⁩. ליריעת קרח שטוחה פתר אליוט ליב את הבעיה בדיוק ב־1967." },
      ],
    },
    {
      title: { en: "Other substances", he: "חומרים אחרים" },
      blocks: [
        { en: "The carbon monoxide molecule has two different ends that look almost alike to its neighbours. In the crystal it can lie either way round. If that were pure chance, the leftover would be $R \\ln 2 = 5.76$ J/(mol·K). The measured 4.6 shows that a little order arises before the molecules stick. Nitrous oxide, a rod with a similar choice, comes close to the full value.", he: "למולקולת הפחמן החד־חמצני יש שני קצוות שונים, שנראים לשכנות שלה כמעט זהים. בגביש היא יכולה לשכב בשני הכיוונים. אילו זה היה מקרי לגמרי, השארית הייתה $R \\ln 2 = 5.76$ ⁦J/(mol·K)⁩. הערך שנמדד, 4.6, מראה שנוצר מעט סדר לפני שהמולקולות נתקעות. חנקן תת־חמצני, מולקולה דמוית מוט עם ברירה דומה, מתקרב לערך המלא." },
        { en: "A [[term:supercooling|supercooled liquid]] that turns into glass keeps a leftover for a different reason. It has not found its crystal at all and holds the jumble it had when it became stiff. For glycerol this is about 19 J/(mol·K), and how much it is depends on how slowly the liquid was cooled. George Gibson and Giauque showed it in 1923.", he: "ל[[term:supercooling|נוזל בקירור יתר]] שהופך לזכוכית נשארת שארית מסיבה אחרת. הוא בכלל לא מצא את הגביש שלו, ושומר על הערבוביה שהייתה בו כשהתקשה. בגליצרול זה בערך ⁦19 J/(mol·K)⁩, והכמות תלויה בקצב שבו קיררו את הנוזל. ג׳ורג׳ גיבסון וג׳יוק הראו זאת ב־1923." },
        { en: "Magnets can do it too. In the crystal Dy₂Ti₂O₇ the magnetic atoms sit at the corners of tetrahedra, and at each tetrahedron two point inwards and two outwards. That is the rule of ice in another dress. In 1999 the missing entropy was found to be close to Pauling's number, and the material was called *spin ice*. Later measurements, with much longer waiting, have put the size of the leftover in question.", he: "גם מגנטים יכולים. בגביש ⁦Dy₂Ti₂O₇⁩ האטומים המגנטיים יושבים בקודקודים של ארבעונים, ובכל ארבעון שניים מצביעים פנימה ושניים החוצה. זה הכלל של הקרח בלבוש אחר. ב־1999 נמצא שהאנטרופיה החסרה קרובה למספר של פאולינג, והחומר נקרא *קרח ספינים*. מדידות מאוחרות יותר, עם המתנה ארוכה בהרבה, הטילו ספק בגודל השארית." },
      ],
    },
    {
      title: { en: "Is the third law broken?", he: "האם החוק השלישי מופר?" },
      blocks: [
        { en: "No. The [[term:third-law-of-thermodynamics|third law]] says that the entropy of a *perfect* crystal, one in equilibrium with a single lowest state, goes to zero. Ice at 10 K is not in equilibrium. Its protons are stuck.", he: "לא. [[term:third-law-of-thermodynamics|החוק השלישי]] אומר שהאנטרופיה של גביש *מושלם*, גביש בשיווי משקל עם מצב נמוך ביותר אחד ויחיד, שואפת לאפס. קרח ב־⁦10 K⁩ לא נמצא בשיווי משקל. הפרוטונים שלו תקועים." },
        { en: "If they could move, they would choose the order with the lowest energy. This has been seen. A trace of potassium hydroxide in the ice lets the protons hop, and near 72 K such ice changes to an orderly form, called ice XI. Most of the residual entropy disappears in the change.", he: "אילו יכלו לזוז, הם היו בוחרים בסדר בעל האנרגיה הנמוכה ביותר. את זה כבר ראו. שמץ של אשלגן הידרוקסידי בקרח מאפשר לפרוטונים לקפוץ, וליד ⁦72 K⁩ קרח כזה עובר לצורה מסודרת, שנקראת קרח XI. רוב האנטרופיה השיורית נעלמת במעבר." },
      ],
    },
  ],
  formulas: [
    {
      tex: "S_0 = R \\ln w",
      text: { en: "Residual entropy per mole when each molecule has w equally good ways to be frozen in. R = 8.314 J/(mol·K).", he: "האנטרופיה השיורית למול, כשלכל מולקולה יש w דרכים טובות באותה מידה לקפוא. ⁦R = 8.314 J/(mol·K)⁩." },
      topic: BOLTZMANN,
    },
    {
      tex: "S_0 = R \\ln \\tfrac32 = 3.37\\ \\text{J/(mol·K)}",
      text: { en: "Pauling's estimate for ice: four ways for the protons of a molecule, of which six in sixteen are allowed.", he: "האומדן של פאולינג לקרח: ארבע דרכים לפרוטונים של מולקולה, ומתוכן מותרות שש מכל שש־עשרה." },
      topic: BOLTZMANN,
    },
    {
      tex: "S_0 = S_{\\text{count}} - S_{\\text{heat}}",
      text: { en: "How it is found: the entropy of the gas from its molecular states, less the entropy from adding up heat over temperature.", he: "כך מוצאים אותה: האנטרופיה של הגז מתוך מצבי המולקולות שלו, פחות האנטרופיה מחיבור של חום חלקי טמפרטורה." },
      topic: CLAUSIUS,
    },
  ],
  table: {
    title: { en: "Entropy left at absolute zero", he: "האנטרופיה שנשארת באפס המוחלט" },
    intro: { en: "Per mole. The calculated values take every allowed arrangement as equally likely.", he: "למול. הערכים המחושבים מניחים שכל הסידורים המותרים סבירים באותה מידה." },
    header: [{ en: "Substance", he: "החומר" }, { en: "What is frozen in", he: "מה קפא" }, { en: "Calculated, J/(mol·K)", he: "מחושב, ⁦J/(mol·K)⁩" }, { en: "Measured, J/(mol·K)", he: "נמדד, ⁦J/(mol·K)⁩" }],
    rows: [
      [{ en: "Ice", he: "קרח" }, { en: "places of the protons", he: "מקומות הפרוטונים" }, { en: "3.37 (Pauling), 3.41 (Nagle)", he: "3.37 (פאולינג), 3.41 (נייגל)" }, "3.4 ± 0.2"],
      [{ en: "Carbon monoxide, CO", he: "פחמן חד־חמצני, CO" }, { en: "which end is where", he: "לאיזה צד פונה כל קצה" }, "5.76", "4.6"],
      [{ en: "Nitrous oxide, N₂O", he: "חנקן תת־חמצני, ⁦N₂O⁩" }, { en: "which end is where", he: "לאיזה צד פונה כל קצה" }, "5.76", "6"],
      [{ en: "p-Bromochlorobenzene", he: "פארא־ברומוכלורובנזן" }, { en: "which end is where", he: "לאיזה צד פונה כל קצה" }, "5.76", "5.7"],
      [{ en: "Dysprosium titanate, per mole of dysprosium", he: "דיספרוזיום טיטנאט, למול של דיספרוזיום" }, { en: "directions of the magnetic atoms", he: "הכיוונים של האטומים המגנטיים" }, "1.69", { en: "1.86 (1999)", he: "1.86 (1999)" }],
      [{ en: "Glycerol glass", he: "זכוכית של גליצרול" }, { en: "the jumble of the liquid", he: "הערבוביה של הנוזל" }, { en: "no simple count", he: "אין ספירה פשוטה" }, "19.4"],
    ],
  },
  timeline: [
    {
      year: "1906",
      title: { en: "Nernst's heat theorem", he: "משפט החום של נרנסט" },
      text: { en: "[[person:walther-nernst|Walther Nernst]] proposes that differences of entropy between solids vanish at absolute zero. The search for exceptions begins.", he: "[[person:walther-nernst|ולטר נרנסט]] מציע שהפרשי האנטרופיה בין מוצקים מתאפסים באפס המוחלט. מתחיל החיפוש אחר יוצאים מן הכלל." },
    },
    {
      year: "1923",
      title: { en: "A glass is not a crystal", he: "זכוכית אינה גביש" },
      text: { en: "Gibson and [[person:william-giauque|Giauque]] show with glycerol that a glass keeps more entropy at absolute zero than the crystal.", he: "גיבסון ו[[person:william-giauque|ג׳יוק]] מראים בגליצרול שלזכוכית נשארת באפס המוחלט יותר אנטרופיה מאשר לגביש." },
    },
    {
      year: "1935",
      title: { en: "Pauling counts the protons", he: "פאולינג סופר את הפרוטונים" },
      text: { en: "[[person:linus-pauling|Linus Pauling]] explains the missing entropy of ice with the rule of two near and two far, and gets R ln 3/2.", he: "[[person:linus-pauling|לינוס פאולינג]] מסביר את האנטרופיה החסרה של הקרח בכלל של שניים קרובים ושניים רחוקים, ומקבל ⁦R ln 3/2⁩." },
    },
    {
      year: "1936",
      title: { en: "Measured to a few percent", he: "מדידה בדיוק של אחוזים אחדים" },
      text: { en: "Giauque and Stout measure the heat capacity of ice from low temperatures up to its melting point. The gap is 3.4 ± 0.2 J/(mol·K).", he: "ג׳יוק וסטאוט מודדים את קיבול החום של קרח מטמפרטורות נמוכות ועד נקודת ההתכה שלו. הפער הוא ⁦3.4 ± 0.2 J/(mol·K)⁩." },
    },
    {
      year: "1966",
      title: { en: "A better count", he: "ספירה טובה יותר" },
      text: { en: "Nagle finds 1.5068 ways per molecule in place of Pauling's 1.5.", he: "נייגל מוצא 1.5068 דרכים למולקולה, במקום 1.5 של פאולינג." },
    },
    {
      year: "1982",
      title: { en: "Ice that loses it", he: "קרח שמאבד אותה" },
      text: { en: "Tajima, Matsuo and Suga measure how ice with a little potassium hydroxide orders its protons and gives up most of its residual entropy.", he: "טג׳ימה, מטסואו וסוגה מודדים איך קרח עם מעט אשלגן הידרוקסידי מסדר את הפרוטונים שלו, ומוותר על רוב האנטרופיה השיורית שלו." },
    },
    {
      year: "1999",
      title: { en: "Ice made of magnets", he: "קרח ממגנטים" },
      text: { en: "Arthur Ramirez and colleagues find a leftover like that of ice in the magnetic crystal Dy₂Ti₂O₇.", he: "ארתור רמירז ועמיתיו מוצאים בגביש המגנטי ⁦Dy₂Ti₂O₇⁩ שארית כמו זו של קרח." },
    },
  ],
  questions: [
    {
      question: { en: "What is residual entropy?", he: "מהי אנטרופיה שיורית?" },
      answer: { en: "The entropy that remains in a solid at absolute zero, because its molecules are frozen in one of many possible arrangements.", he: "האנטרופיה שנשארת במוצק באפס המוחלט, כי המולקולות שלו קפאו באחד מסידורים אפשריים רבים." },
    },
    {
      question: { en: "Why does ice have residual entropy?", he: "למה לקרח יש אנטרופיה שיורית?" },
      answer: { en: "Its oxygens are in perfect order, but its protons are not. Each oxygen must have two near and two far, and that can be done in about $1.5^N$ ways for $N$ molecules.", he: "החמצנים שלו בסדר מושלם, אבל הפרוטונים לא. לכל חמצן צריכים להיות שניים קרובים ושניים רחוקים, ואפשר לעשות זאת בערך ב־$1.5^N$ דרכים ל־$N$ מולקולות." },
    },
    {
      question: { en: "Why does carbon monoxide have residual entropy?", he: "למה לפחמן חד־חמצני יש אנטרופיה שיורית?" },
      answer: { en: "Because its two ends are so alike that the molecules in the crystal lie either way round. Two ways for each molecule would give $R \\ln 2 = 5.76$ J/(mol·K). About 4.6 is measured.", he: "כי שני הקצוות שלו דומים כל כך שהמולקולות בגביש שוכבות בשני הכיוונים. שתי דרכים לכל מולקולה היו נותנות $R \\ln 2 = 5.76$ ⁦J/(mol·K)⁩. בפועל מודדים בערך 4.6." },
    },
    {
      question: { en: "How is residual entropy measured?", he: "איך מודדים אנטרופיה שיורית?" },
      answer: { en: "As a difference. The entropy of the gas is found once by adding up all the heat it took to warm the substance from near absolute zero, and once from the energy levels of its molecules. What the first is short of is the residual entropy.", he: "כהפרש. את האנטרופיה של הגז מוצאים פעם אחת מחיבור כל החום שנדרש כדי לחמם את החומר מקרבת האפס המוחלט, ופעם אחת מרמות האנרגיה של המולקולות שלו. מה שחסר לראשונה הוא האנטרופיה השיורית." },
    },
    {
      question: { en: "Does residual entropy matter in practice?", he: "האם לאנטרופיה שיורית יש חשיבות מעשית?" },
      answer: { en: "Yes, in tables. Standard entropies used for chemical reactions have to include it. If the entropy of water were taken from heat alone, it would be 3.4 J/(mol·K) too small in every reaction.", he: "כן, בטבלאות. האנטרופיות התקניות שמשתמשים בהן לתגובות כימיות חייבות לכלול אותה. אילו לקחו את האנטרופיה של מים מהחום בלבד, היא הייתה קטנה מדי ב־⁦3.4 J/(mol·K)⁩ בכל תגובה." },
    },
  ],
  related: ["entropy", "third-law-of-thermodynamics", "absolute-zero", "boltzmann-entropy-formula", "multiplicity", "microstate", "supercooling"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Phases_of_ice", label: { en: "The structure of ice, Pauling's and Nagle's counts, ice XI", he: "המבנה של קרח, הספירות של פאולינג ושל נייגל, קרח XI" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Ice-type_model", label: { en: "Ice-type models: Pauling 1935, Nagle 1966, Lieb 1967", he: "מודלים מסוג קרח: פאולינג 1935, נייגל 1966, ליב 1967" }, publisher: "Wikipedia" },
    { url: "https://iapws.org/documents/release/Ice-2009", label: { en: "IAPWS R10-06: the equation of state of ordinary ice, with its entropy", he: "IAPWS R10-06: משוואת המצב של קרח רגיל, עם האנטרופיה שלו, באנגלית" }, publisher: "IAPWS" },
    { url: "https://arxiv.org/pdf/2006.08330", label: { en: "Pauling's model of ice, with the measured value", he: "המודל של פאולינג לקרח, עם הערך שנמדד, באנגלית" }, publisher: "arXiv" },
    { url: "https://www.mdpi.com/1099-4300/10/3/274", label: { en: "Kozliak and Lambert, Residual entropy, the third law and latent heat (2008): measured values", he: "קוזליאק ולמברט, אנטרופיה שיורית, החוק השלישי וחום כמוס (2008), באנגלית: ערכים שנמדדו" }, publisher: "Entropy" },
    { url: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C56815&Mask=2", label: { en: "Glycerol: entropy of the glass and the crystal", he: "גליצרול: האנטרופיה של הזכוכית ושל הגביש, באנגלית" }, publisher: "NIST Chemistry WebBook" },
    { url: "https://www.nature.com/articles/299810a0", label: { en: "Tajima, Matsuo and Suga, Phase transition in KOH-doped hexagonal ice (1982)", he: "טג׳ימה, מטסואו וסוגה, מעבר פאזה בקרח משושה עם תוספת KOH (1982), באנגלית" }, publisher: "Nature" },
    { url: "https://arxiv.org/pdf/cond-mat/0201427", label: { en: "Bramwell and Gingras, Spin ice state in frustrated magnetic pyrochlore materials (2001)", he: "ברמוול וג׳ינגרס, מצב קרח הספינים בחומרי פירוכלור מגנטיים מתוסכלים (2001), באנגלית" }, publisher: "arXiv" },
  ],
};
