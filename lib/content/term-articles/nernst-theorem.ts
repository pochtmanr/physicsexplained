import type { TermArticle } from "./types";

const THIRD = { branchSlug: "thermodynamics", topicSlug: "the-third-law" } as const;
const FREE = { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" } as const;

export const nernstTheorem: TermArticle = {
  seo: {
    title: { en: "Nernst's Heat Theorem: What It Says and How It Was Tested", he: "משפט החום של נרנסט: מה הוא אומר ואיך בחנו אותו" },
    description: { en: "Nernst's heat theorem: entropy changes vanish at absolute zero, so heat alone tells where a reaction stops. His curves, the sulphur test and the history.", he: "משפט החום של נרנסט: שינויי אנטרופיה מתאפסים באפס המוחלט, ולכן די בחום כדי לדעת היכן תגובה נעצרת. העקומות, מבחן הגופרית וההיסטוריה." },
  },
  definition: [
    { en: "Nernst's heat theorem says that near [[term:absolute-zero|absolute zero]] a change of a solid or liquid from one state to another no longer changes its [[term:entropy|entropy]]. Two crystal forms of one substance, or a mixture of elements and the compound they make, may have quite different entropies at room temperature. Cool both, and the difference disappears.", he: "משפט החום של נרנסט אומר שליד [[term:absolute-zero|האפס המוחלט]] מעבר של מוצק או נוזל ממצב אחד לאחר כבר לא משנה את ה[[term:entropy|אנטרופיה]] שלו. לשתי צורות גבישיות של חומר אחד, או לתערובת של יסודות ולתרכובת שהם יוצרים, יכולות להיות אנטרופיות שונות מאוד בטמפרטורת החדר. קררו את שתיהן, וההפרש נעלם." },
    { en: "[[person:walther-nernst|Walther Nernst]] was looking for something practical. Whether a chemical change runs by itself depends on the greatest work it can do, today called the fall in [[term:gibbs-free-energy|free energy]]. The heat it gives off is easy to measure, the work often is not. The first two laws link the two, but they leave one number open. The theorem supplies that number, and then heat alone is enough.", he: "[[person:walther-nernst|ולטר נרנסט]] חיפש משהו מעשי. אם שינוי כימי יתרחש מעצמו או לא, תלוי בעבודה הגדולה ביותר שהוא יכול לעשות, שהיום קוראים לה הירידה ב[[term:gibbs-free-energy|אנרגיה החופשית]]. את החום שהוא פולט קל למדוד, ואת העבודה לעיתים קרובות לא. שני החוקים הראשונים קושרים בין השניים, אבל הם משאירים מספר אחד פתוח. המשפט נותן את המספר הזה, ואז החום לבדו מספיק." },
    {
      scene: "NernstTangentScene",
      caption: { en: "The same heat, and many work curves that would fit it. Both energies belong to the change of one crystal form of sulphur into the other. They start together at absolute zero. Only if the work curve starts level does it cross zero at the temperature where the crystals really change. Tilt it and see.", he: "אותו חום, ועקומות עבודה רבות שהיו מתאימות לו. שתי האנרגיות שייכות למעבר של צורה גבישית אחת של גופרית לאחרת. הן מתחילות יחד באפס המוחלט. רק אם עקומת העבודה יוצאת אופקית, היא חוצה את האפס בטמפרטורה שבה הגבישים באמת עוברים מצורה לצורה. הטו אותה וראו." },
    },
    { en: "Nernst drew it in just this way. He wrote $U$ for the heat and $A$ for the work, and his theorem was that the two curves touch at absolute zero and do not cross at an angle. The slope of the work curve is the entropy change itself. A curve that starts level means an entropy change of zero.", he: "נרנסט צייר את זה בדיוק כך. הוא כתב $U$ לחום ו־$A$ לעבודה, והמשפט שלו היה ששתי העקומות משיקות זו לזו באפס המוחלט, ולא נחתכות בזווית. השיפוע של עקומת העבודה הוא בדיוק השינוי באנטרופיה. עקומה שיוצאת אופקית פירושה שינוי אנטרופיה אפס." },
  ],
  sections: [
    {
      title: { en: "The sulphur test", he: "מבחן הגופרית" },
      blocks: [
        { en: "Sulphur has two crystal forms, monoclinic and rhombic. Warm, the first is stable, cold, the second. In between is a temperature at which they are in balance and the work of the change is zero. That temperature can be measured directly, and it can be calculated from heat with the theorem. So sulphur puts the theorem on trial.", he: "לגופרית יש שתי צורות גבישיות, מונוקלינית ורומבית. בחום הראשונה יציבה, ובקור השנייה. ביניהן יש טמפרטורה שבה הן בשיווי משקל, ועבודת המעבר היא אפס. אפשר למדוד את הטמפרטורה הזאת ישירות, ואפשר לחשב אותה מתוך החום בעזרת המשפט. כך הגופרית מעמידה את המשפט למבחן." },
        { en: "The heat of the change had been measured by Johannes Brønsted. In calories per gram it follows $1.57 + 1.15 \\times 10^{-5}\\,T^2$. With the theorem the work must then be $1.57 - 1.15 \\times 10^{-5}\\,T^2$, and this is zero at 369.5 K. The direct measurement gave 368.4 K. [[person:max-planck|Planck]] used the example in a paper of 1912, and Nernst two years later.", he: "את חום המעבר מדד יוהנס ברנסטד. בקלוריות לגרם הוא $1.57 + 1.15 \\times 10^{-5}\\,T^2$. לפי המשפט העבודה חייבת אז להיות $1.57 - 1.15 \\times 10^{-5}\\,T^2$, והיא מתאפסת ב־⁦369.5 K⁩. המדידה הישירה נתנה ⁦368.4 K⁩. [[person:max-planck|פלאנק]] השתמש בדוגמה במאמר מ־1912, ונרנסט שנתיים אחר כך." },
        { en: "Today the test is made with entropies. Add up heat over temperature for each form from the lowest temperatures to the change point. Monoclinic sulphur comes out 1.09 J/(mol·K) above rhombic, exactly what the heat of the change requires. At absolute zero nothing is left between them.", he: "היום עושים את המבחן עם אנטרופיות. מחברים חום חלקי טמפרטורה לכל צורה, מהטמפרטורות הנמוכות ביותר ועד נקודת המעבר. הגופרית המונוקלינית יוצאת ⁦1.09 J/(mol·K)⁩ מעל הרומבית, בדיוק מה שחום המעבר דורש. באפס המוחלט לא נשאר ביניהן דבר." },
        {
          scene: "ThirdLawEntropyScene",
          caption: { en: "The difference between two crystals shrinks to nothing in the cold. The first graph shows two entropies, the second the difference between them. Sulphur obeys the theorem. Glass beside quartz does not, because a glass is not in equilibrium.", he: "ההפרש בין שני גבישים מתכווץ עד שלא נשאר ממנו דבר בקור. הגרף הראשון מראה שתי אנטרופיות, והשני את ההפרש ביניהן. הגופרית מצייתת למשפט. זכוכית לצד קוורץ לא, כי זכוכית אינה בשיווי משקל." },
        },
      ],
    },
    {
      title: { en: "How it came about", he: "איך זה קרה" },
      blocks: [
        { en: "Henry Le Chatelier had named the problem in 1888: find the constant that the heat measurements leave open, and all chemical equilibria can be calculated in advance. Others came close. Theodore Richards in America had measured that heat and work draw together in the cold, and later claimed the discovery. Fritz Haber, in his book on gas reactions, left the question of the constant open for lack of data.", he: "אנרי לה שטלייה הצביע על הבעיה ב־1888: מצאו את הקבוע שמדידות החום משאירות פתוח, ואפשר יהיה לחשב מראש כל שיווי משקל כימי. אחרים התקרבו. תאודור ריצ׳רדס באמריקה מדד שהחום והעבודה מתקרבים זה לזה בקור, ומאוחר יותר טען שהתגלית שלו. פריץ הבר, בספרו על תגובות של גזים, השאיר את שאלת הקבוע פתוחה כי לא היו די נתונים." },
        { en: "Nernst took the step with few data and much confidence. He had just moved from Göttingen to Berlin, and went back to Göttingen on 23 December 1905 to present a paper of forty pages. It was printed in 1906. In it he called his idea a new *hypothesis*, by which the curves of free energy and total energy “become tangent to one another at absolute zero”. It covered solids and liquids only. For gases he needed further steps.", he: "נרנסט עשה את הצעד עם מעט נתונים והרבה ביטחון. הוא בדיוק עבר מגטינגן לברלין, וב־23 בדצמבר 1905 חזר לגטינגן כדי להציג מאמר של ארבעים עמודים. המאמר נדפס ב־1906. הוא קרא בו לרעיון שלו *השערה* חדשה, שלפיה העקומות של האנרגיה החופשית ושל האנרגיה הכוללת ״נעשות משיקות זו לזו באפס המוחלט״. היא חלה רק על מוצקים ועל נוזלים. לגזים היה צריך צעדים נוספים." },
        { en: "For more than ten years most of his institute in Berlin worked on testing it. That meant measuring heat capacities at temperatures where few had been measured before. They fell towards zero, as Einstein's quantum theory of solids had said in 1907. A theorem made for chemists had become evidence for the quantum. Nernst received the Nobel Prize in Chemistry for 1920.", he: "יותר מעשר שנים עבד רוב המכון שלו בברלין על בחינת המשפט. לשם כך היה צריך למדוד קיבולי חום בטמפרטורות שבהן מעטים נמדדו קודם. הם ירדו לקראת אפס, כמו שאמרה תורת הקוונטים של איינשטיין למוצקים ב־1907. משפט שנוצר בשביל כימאים נעשה ראיה לקוונטים. נרנסט קיבל את פרס נובל לכימיה לשנת 1920." },
      ],
    },
    {
      title: { en: "From theorem to third law", he: "מהמשפט אל החוק השלישי" },
      blocks: [
        { en: "The names are often mixed up. The heat theorem is about differences: the entropy *change* goes to zero. It does not say what the entropy itself is. Planck went further in 1911 and set the entropy of each pure solid or liquid to zero. That, together with the claim that absolute zero cannot be reached, is what is now taught as the [[term:third-law-of-thermodynamics|third law of thermodynamics]].", he: "לעיתים קרובות מבלבלים בין השמות. משפט החום עוסק בהפרשים: ה*שינוי* באנטרופיה שואף לאפס. הוא לא אומר מהי האנטרופיה עצמה. פלאנק הלך רחוק יותר ב־1911, וקבע שהאנטרופיה של כל מוצק או נוזל טהור היא אפס. זה, יחד עם הטענה שאי אפשר להגיע לאפס המוחלט, הוא מה שמלמדים היום בשם [[term:third-law-of-thermodynamics|החוק השלישי של התרמודינמיקה]]." },
        { en: "Nernst himself avoided the word entropy where he could. In 1912 he tried to derive the theorem from the second law, by way of an engine whose cold side is at absolute zero. Einstein objected that the proof does not hold. The theorem is an independent law, and rests on experiment.", he: "נרנסט עצמו נמנע מהמילה אנטרופיה היכן שיכול היה. ב־1912 ניסה לגזור את המשפט מהחוק השני, בעזרת מנוע שהצד הקר שלו נמצא באפס המוחלט. איינשטיין טען שההוכחה לא תקפה. המשפט הוא חוק בלתי תלוי, והוא נשען על ניסוי." },
        { en: "Later work showed where it applies. In the 1920s glasses and some crystals were found to keep an entropy difference down to the lowest temperatures. Francis Simon, who had been Nernst's student, saved the theorem by naming its condition: it holds for states that are in internal equilibrium. The modern form is derived on the page about [[/thermodynamics/the-third-law|the third law]].", he: "עבודה מאוחרת יותר הראתה היכן הוא חל. בשנות ה־20 של המאה ה־20 נמצא שבזכוכיות ובכמה גבישים נשאר הפרש אנטרופיה עד הטמפרטורות הנמוכות ביותר. פרנסיס סימון, שהיה תלמידו של נרנסט, הציל את המשפט כשנתן שם לתנאי שלו: הוא תקף למצבים שנמצאים בשיווי משקל פנימי. הצורה המודרנית מפותחת בעמוד על [[/thermodynamics/the-third-law|החוק השלישי]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lim_{T \\to 0} \\Delta S = 0",
      text: { en: "The theorem in modern words. ΔS is the entropy change when a solid or liquid goes from one equilibrium state to another at the temperature T.", he: "המשפט במילים של היום. ⁦ΔS⁩ הוא השינוי באנטרופיה כשמוצק או נוזל עובר ממצב שיווי משקל אחד לאחר בטמפרטורה T." },
      topic: THIRD,
    },
    {
      tex: "\\lim_{T \\to 0} \\frac{dA}{dT} = \\lim_{T \\to 0} \\frac{dU}{dT} = 0",
      text: { en: "Nernst's own form. A is the greatest work of the change, U the heat it gives off. Both curves leave absolute zero level.", he: "הצורה של נרנסט עצמו. A היא העבודה הגדולה ביותר של השינוי, ו־U החום שהוא פולט. שתי העקומות יוצאות מהאפס המוחלט אופקיות." },
      topic: THIRD,
    },
    {
      tex: "U = A - T\\,\\frac{dA}{dT}",
      text: { en: "What the first two laws say about the two energies, the Gibbs–Helmholtz equation. For a given U it has many solutions A, which differ by a straight line. The theorem picks one of them.", he: "מה ששני החוקים הראשונים אומרים על שתי האנרגיות, משוואת גיבס–הלמהולץ. ל־U נתון יש לה פתרונות A רבים, שנבדלים זה מזה בקו ישר. המשפט בוחר אחד מהם." },
      topic: FREE,
    },
    {
      tex: "T_{\\text{change}} = \\sqrt{\\frac{1.57}{1.15 \\times 10^{-5}}} = 369.5\\ \\text{K}",
      text: { en: "The change point of sulphur, calculated from heat alone. Measured: 368.4 K.", he: "נקודת המעבר של גופרית, מחושבת מתוך החום לבדו. נמדדו: ⁦368.4 K⁩." },
      topic: THIRD,
    },
  ],
  table: {
    title: { en: "Heat and the theorem against direct measurement", he: "החום והמשפט מול מדידה ישירה" },
    intro: { en: "The first two are the cases that Planck and Nernst presented in 1912 and 1914. The others use modern tables.", he: "שני הראשונים הם המקרים שהציגו פלאנק ונרנסט ב־1912 וב־1914. האחרים משתמשים בטבלאות מודרניות." },
    header: [{ en: "Case", he: "מקרה" }, { en: "From heat, with the theorem", he: "מהחום, בעזרת המשפט" }, { en: "Measured directly", he: "במדידה ישירה" }],
    rows: [
      [{ en: "Sulphur, temperature of the change", he: "גופרית, טמפרטורת המעבר" }, "369.5 K", "368.4 K"],
      [{ en: "Copper sulphate taking up ice at 0 °C, greatest work", he: "נחושת גופרתית שקולטת קרח ב־⁦0 °C⁩, העבודה הגדולה ביותר" }, "4475 cal/mol", "4415 cal/mol"],
      [{ en: "Sulphur, entropy change at 368.3 K", he: "גופרית, השינוי באנטרופיה ב־⁦368.3 K⁩" }, "1.09 J/(mol·K)", "1.09 J/(mol·K)"],
      [{ en: "Quartz and silica glass, entropy difference at 0 K", he: "קוורץ וזכוכית סיליקה, הפרש האנטרופיה ב־⁦0 K⁩" }, "0", { en: "4.59 J/(mol·K): the glass is not in equilibrium", he: "⁦4.59 J/(mol·K)⁩: הזכוכית אינה בשיווי משקל" }],
    ],
  },
  timeline: [
    {
      year: "1888",
      title: { en: "The missing constant", he: "הקבוע החסר" },
      text: { en: "Henry Le Chatelier writes that one constant of integration stands between heat measurements and the laws of equilibrium.", he: "אנרי לה שטלייה כותב שקבוע אינטגרציה אחד עומד בין מדידות החום לבין חוקי שיווי המשקל." },
    },
    {
      year: "1905",
      title: { en: "The paper in Göttingen", he: "המאמר בגטינגן" },
      text: { en: "On 23 December [[person:walther-nernst|Nernst]] presents his theorem to the scientific society in Göttingen. The paper appears in 1906.", he: "ב־23 בדצמבר מציג [[person:walther-nernst|נרנסט]] את המשפט שלו לפני החברה המדעית בגטינגן. המאמר יוצא ב־1906." },
    },
    {
      year: "1906",
      title: { en: "Lectures at Yale", he: "הרצאות בייל" },
      text: { en: "Nernst explains the theorem in the Silliman lectures, printed in English in 1907. He asks for many more experiments, to show whether it is exact.", he: "נרנסט מסביר את המשפט בהרצאות סילימן, שנדפסו באנגלית ב־1907. הוא מבקש ניסויים רבים נוספים, כדי לברר אם הוא מדויק." },
    },
    {
      year: "1911",
      title: { en: "Planck and Solvay", he: "פלאנק וסולביי" },
      text: { en: "[[person:max-planck|Planck]] sets the entropy itself to zero. In the same year the first Solvay conference meets in Brussels, on Nernst's suggestion, to discuss the quantum.", he: "[[person:max-planck|פלאנק]] קובע שהאנטרופיה עצמה היא אפס. באותה שנה מתכנסת בבריסל, לפי הצעתו של נרנסט, ועידת סולביי הראשונה, כדי לדון בקוונטים." },
    },
    {
      year: "1912",
      title: { en: "Zero cannot be reached", he: "אי אפשר להגיע לאפס" },
      text: { en: "Nernst gives the theorem a second form: no procedure reaches absolute zero in a finite number of steps.", he: "נרנסט נותן למשפט צורה שנייה: שום תהליך לא מגיע לאפס המוחלט במספר סופי של צעדים." },
    },
    {
      year: "1920",
      title: { en: "The Nobel Prize", he: "פרס נובל" },
      text: { en: "Nernst is awarded the prize in chemistry for 1920, for his work on the heat of reactions.", he: "נרנסט זוכה בפרס לכימיה לשנת 1920, על עבודתו על החום של תגובות." },
    },
    {
      year: "1927",
      title: { en: "A clear condition", he: "תנאי ברור" },
      text: { en: "Francis Simon gives a clear statement of the principle that absolute zero cannot be reached, and answers the doubts about glasses: they are not in equilibrium.", he: "פרנסיס סימון מנסח בבהירות את העיקרון שאי אפשר להגיע לאפס המוחלט, ועונה על הספקות בעניין הזכוכיות: הן לא בשיווי משקל." },
    },
  ],
  questions: [
    {
      question: { en: "What does Nernst's heat theorem state?", he: "מה אומר משפט החום של נרנסט?" },
      answer: { en: "That the entropy change of any process between equilibrium states of solids or liquids goes to zero as the temperature goes to absolute zero.", he: "שהשינוי באנטרופיה בכל תהליך בין מצבי שיווי משקל של מוצקים או נוזלים שואף לאפס כשהטמפרטורה שואפת לאפס המוחלט." },
    },
    {
      question: { en: "Is Nernst's theorem the same as the third law of thermodynamics?", he: "האם המשפט של נרנסט הוא אותו דבר כמו החוק השלישי של התרמודינמיקה?" },
      answer: { en: "It is the first form of it. The theorem says that entropy *differences* vanish at absolute zero. The usual third law adds that the entropy itself is zero for a perfect crystal.", he: "הוא הצורה הראשונה שלו. המשפט אומר ש*הפרשים* של אנטרופיה מתאפסים באפס המוחלט. החוק השלישי המקובל מוסיף שהאנטרופיה עצמה היא אפס בגביש מושלם." },
    },
    {
      question: { en: "Is the heat theorem the same as the Nernst equation?", he: "האם משפט החום הוא אותו דבר כמו משוואת נרנסט?" },
      answer: { en: "No. The Nernst equation, from 1889, gives the voltage of a battery or a cell membrane from the concentrations on its two sides. The heat theorem came sixteen years later.", he: "לא. משוואת נרנסט, מ־1889, נותנת את המתח של סוללה או של קרום תא מתוך הריכוזים בשני הצדדים שלהם. משפט החום בא שש־עשרה שנים אחר כך." },
    },
    {
      question: { en: "Why was the theorem useful?", he: "למה המשפט היה שימושי?" },
      answer: { en: "It let chemists calculate where a reaction comes to rest from measurements of heat only. Before, each equilibrium had to be measured for itself.", he: "הוא אפשר לכימאים לחשב היכן תגובה נעצרת מתוך מדידות של חום בלבד. לפני כן היה צריך למדוד כל שיווי משקל בנפרד." },
    },
    {
      question: { en: "Does the theorem hold for glass?", he: "האם המשפט תקף לזכוכית?" },
      answer: { en: "No. A glass is a liquid that became stiff before it could crystallise, so it is not in equilibrium. Silica glass keeps 4.6 J/(mol·K) more than quartz at absolute zero.", he: "לא. זכוכית היא נוזל שהתקשה לפני שהספיק להתגבש, ולכן היא לא בשיווי משקל. לזכוכית סיליקה נשארים ⁦4.6 J/(mol·K)⁩ יותר מאשר לקוורץ באפס המוחלט." },
    },
  ],
  related: ["third-law-of-thermodynamics", "entropy", "gibbs-free-energy", "helmholtz-free-energy", "residual-entropy", "absolute-zero", "calorimetry", "debye-temperature"],
  links: [
    { url: "https://www.encyclopedia.com/people/science-and-technology/chemistry-biographies/hermann-walther-nernst", label: { en: "Hermann Walther Nernst: the paper of 23 December 1905, its forerunners and its reception", he: "הרמן ולטר נרנסט: המאמר מ־23 בדצמבר 1905, מה שקדם לו ואיך קיבלו אותו" }, publisher: "Encyclopedia.com" },
    { url: "https://web.lemoyne.edu/GIUNTA/Nernst1914.pdf", label: { en: "Walther Nernst, Thermodynamic calculation of chemical affinities (1914), in English: the curves for sulphur and copper sulphate", he: "ולטר נרנסט, חישוב תרמודינמי של זיקות כימיות (1914), באנגלית: העקומות לגופרית ולנחושת גופרתית" }, publisher: "Le Moyne College" },
    { url: "https://arxiv.org/pdf/2408.08008", label: { en: "Max Planck, On newer thermodynamic theories (1912), in English: 369.5 K calculated, 368.4 K measured", he: "מקס פלאנק, על תאוריות תרמודינמיות חדשות יותר (1912), באנגלית: ⁦369.5 K⁩ בחישוב, ⁦368.4 K⁩ במדידה" }, publisher: "arXiv" },
    { url: "https://arxiv.org/pdf/1904.11696", label: { en: "The third law of thermodynamics or an absolute definition for entropy (2019): Le Chatelier, Nernst, Planck, Simon", he: "החוק השלישי של התרמודינמיקה, או הגדרה מוחלטת לאנטרופיה (2019), באנגלית: לה שטלייה, נרנסט, פלאנק, סימון" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Nernst_heat_theorem", label: { en: "Nernst heat theorem", he: "משפט החום של נרנסט" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Walther_Nernst", label: { en: "Walther Nernst: life, the claim of Theodore Richards", he: "ולטר נרנסט: חייו, הטענה של תאודור ריצ׳רדס" }, publisher: "Wikipedia" },
  ],
};
