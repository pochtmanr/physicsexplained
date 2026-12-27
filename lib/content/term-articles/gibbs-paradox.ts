import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const gibbsParadox: TermArticle = {
  seo: {
    title: { en: "Gibbs Paradox: Why Mixing the Same Gas Changes Nothing", he: "פרדוקס גיבס: למה ערבוב של גז עם עצמו לא משנה דבר" },
    description: { en: "Mix two gases that differ ever so slightly and the entropy jumps by the full amount. Mix one gas with itself and it does not change. The puzzle explained.", he: "ערבבו שני גזים ששונים אך במעט, והאנטרופיה קופצת במלוא הכמות. ערבבו גז עם עצמו, והיא לא משתנה. הסבר לחידה." },
  },
  definition: [
    { en: "The Gibbs paradox is a puzzle about mixing. Let two different gases mix, a mole of each, and the [[term:entropy|entropy]] grows by 11.5 J/K. It is the same for helium and argon as for two gases that are nearly alike. But let two portions of one and the same gas mix, and it does not grow at all.", he: "פרדוקס גיבס הוא חידה על ערבוב. תנו לשני גזים שונים להתערבב, מול מכל אחד, ו[[term:entropy|האנטרופיה]] גדלה ב־⁦11.5 J/K⁩. זה כך בהליום ובארגון, וזה כך גם בשני גזים שכמעט זהים. אבל תנו לשתי מנות של אותו גז להתערבב, והיא לא גדלה בכלל." },
    { en: "One would expect something in between. As the gases become more and more alike, their other differences fade away step by step: the lead of the faster molecules, the difference in weight. The entropy of mixing keeps its full size to the last and then drops to nothing. How can a difference as small as you like make the whole difference?", he: "היינו מצפים למשהו באמצע. ככל שהגזים נעשים דומים יותר, ההבדלים האחרים ביניהם דועכים צעד אחר צעד: היתרון של המולקולות המהירות, ההפרש במשקל. אנטרופיית הערבוב שומרת על מלוא גודלה עד הסוף, ואז צונחת לאפס. איך יכול הבדל קטן כרצוננו לעשות את כל ההבדל?" },
    {
      scene: "MixingJumpScene",
      caption: { en: "The gain is all or nothing for real gases. Seven pairs are ordered by how much their masses differ. All six different pairs gain 11.5 J/K, and only the pair of equal gases gains nothing. Switch to two directions of spin, which can truly be brought together, and the jump is gone.", he: "בגזים אמיתיים מקבלים הכול או לא כלום. שבעה זוגות מסודרים לפי ההפרש בין המסות שלהם. כל ששת הזוגות השונים מקבלים ⁦11.5 J/K⁩, ורק הזוג של גזים זהים לא מקבל דבר. עברו לשני כיוונים של ספין, שאותם באמת אפשר לקרב זה לזה, והקפיצה נעלמת." },
    },
    { en: "The answer in short: gases cannot become alike step by step. Two kinds of molecule either can be told apart and separated, or they are the same kind. In nature there is nothing between.", he: "התשובה בקצרה: גזים לא יכולים להפוך לזהים צעד אחר צעד. שני סוגי מולקולות או שאפשר להבחין ביניהם ולהפריד אותם, או שהם אותו סוג. בטבע אין שום דבר באמצע." },
  ],
  sections: [
    {
      title: { en: "Two questions in one", he: "שתי שאלות בשם אחד" },
      blocks: [
        { en: "The name covers two different puzzles. The first is the *jump*, described above. [[person:josiah-willard-gibbs|Josiah Willard Gibbs]] raised it in 1876. He saw no limit to how much two gases might resemble each other, and noted that the gain would still be the same.", he: "השם מכסה שתי חידות שונות. הראשונה היא *הקפיצה* שתיארנו למעלה. [[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] העלה אותה ב־1876. הוא לא ראה גבול למידת הדמיון בין שני גזים, וציין שהרווח עדיין יהיה זהה." },
        { en: "The second is about *counting*. Entropy is found by counting arrangements, and when the wall goes every molecule has twice the room. That seems to hold for one gas as much as for two. Why, then, does the count not give 11.5 J/K for a single gas as well? This is what many textbooks mean by the Gibbs paradox today.", he: "השנייה עוסקת ב*ספירה*. אנטרופיה מוצאים בספירת סידורים, וכשהקיר נעלם יש לכל מולקולה מקום כפול. נראה שזה נכון לגז אחד בדיוק כמו לשניים. אם כך, למה הספירה לא נותנת ⁦11.5 J/K⁩ גם לגז אחד? לזה מתכוונים היום ספרי לימוד רבים כשהם מדברים על פרדוקס גיבס." },
      ],
    },
    {
      title: { en: "The counting puzzle", he: "חידת הספירה" },
      blocks: [
        { en: "The mistake lies in treating the molecules of one gas as if they were numbered. Let molecule 5 change places with molecule 8 in a gas of argon. A list with numbers has changed, but the gas has not. So the swaps must be taken out of the count.", he: "הטעות היא להתייחס למולקולות של גז אחד כאילו הן ממוספרות. נניח שבגז ארגון מולקולה 5 מתחלפת במקום עם מולקולה 8. רשימה עם מספרים השתנתה, אבל הגז לא. לכן צריך להוציא את החילופים מהספירה." },
        { en: "For one gas on both sides, opening the wall gives each molecule more room, and that adds arrangements. It also makes swaps possible between the two halves, and these have to be divided out. The two effects cancel. With two different gases, a swap across the box puts a nitrogen molecule where an argon atom was, which is a real change, and nothing is taken off.", he: "כשאותו גז נמצא בשני הצדדים, הסרת הקיר נותנת לכל מולקולה יותר מקום, וזה מוסיף סידורים. היא גם מאפשרת חילופים בין שני החצאים, ובהם צריך לחלק. שתי ההשפעות מתקזזות. בשני גזים שונים, חילוף בין שני צידי הקופסה שם מולקולת חנקן במקום שבו היה אטום ארגון. זה שינוי אמיתי, ולא מורידים דבר." },
        {
          scene: "MultiplicityToEntropyScene",
          caption: { en: "More room, less the swaps that do not count. Take the wall away with two gases and the entropy climbs. Choose the same gas twice, and what the added room brings is taken off again by the swaps between the halves.", he: "יותר מקום, פחות החילופים שלא נחשבים. הסירו את הקיר עם שני גזים, והאנטרופיה מטפסת. בחרו פעמיים באותו גז, ומה שהמקום הנוסף מביא, החילופים בין החצאים מורידים בחזרה." },
        },
        { en: "In a formula, the number of arrangements is divided by $N! = 1 \\cdot 2 \\cdot 3 \\cdots N$, the number of ways to number $N$ molecules. The [[/thermodynamics/boltzmanns-entropy-formula|topic on Boltzmann's formula]] carries this out, and shows that without the $N!$ even the entropy of twice as much gas would come out wrong.", he: "בנוסחה מחלקים את מספר הסידורים ב־$N! = 1 \\cdot 2 \\cdot 3 \\cdots N$, מספר הדרכים למספר $N$ מולקולות. [[/thermodynamics/boltzmanns-entropy-formula|העמוד על הנוסחה של בולצמן]] עושה את החישוב, ומראה שבלי ה־$N!$ אפילו האנטרופיה של כמות כפולה של גז הייתה יוצאת שגויה." },
      ],
    },
    {
      title: { en: "What entropy asks", he: "מה האנטרופיה שואלת" },
      blocks: [
        { en: "Gibbs found the reason in what we ask for. To undo the mixing of two gases means to bring each kind back to its side. For one gas nobody asks that each molecule should return to where it was. A state that cannot be distinguished from the old one is good enough, and that state is there already.", he: "גיבס מצא את הסיבה במה שאנחנו מבקשים. לבטל ערבוב של שני גזים פירושו להחזיר כל סוג לצד שלו. בגז אחד איש לא מבקש שכל מולקולה תחזור למקום שבו הייתה. מספיק מצב שאי אפשר להבדיל בינו לבין הקודם, והמצב הזה כבר קיים." },
        { en: "Entropy is also a matter of work. If two gases can be separated by some membrane, they could have done work while mixing: up to 3.46 kJ for a mole of each at 300 K. If no membrane in the world tells them apart, there is no such work. So the gain is not a property of the motion alone. The molecules may travel along the very same paths in both cases.", he: "אנטרופיה היא גם עניין של עבודה. אם קרום כלשהו יכול להפריד בין שני גזים, הם היו יכולים לעשות עבודה בזמן הערבוב: עד ⁦3.46 kJ⁩ למול מכל אחד ב־⁦300 K⁩. אם שום קרום בעולם לא מבחין ביניהם, אין עבודה כזאת. לכן הרווח אינו תכונה של התנועה לבדה. המולקולות יכולות לנוע בשני המקרים בדיוק באותם מסלולים." },
        { en: "The physicist Edwin Jaynes made the point with a tale. Suppose there were two kinds of argon that no one has yet told apart, until an invented metal, \"Whifnium\", turns out to dissolve only one of them. From that day on, mixing them would count as a gain of entropy, and an engine could be built to use it. Nothing in our old measurements would have been wrong. [[person:james-clerk-maxwell|James Clerk Maxwell]] had thought of such a case already in 1877.", he: "הפיזיקאי אדווין ג׳יינס הבהיר את העניין בסיפור. נניח שיש שני סוגי ארגון שאיש עוד לא הבחין ביניהם, עד שמתברר שמתכת מומצאת, ״וויפניום״, ממיסה רק אחד מהם. מאותו יום ואילך ייחשב הערבוב שלהם לרווח באנטרופיה, ואפשר יהיה לבנות מנוע שינצל אותו. שום דבר במדידות הישנות שלנו לא היה שגוי. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] חשב על מקרה כזה כבר ב־1877." },
      ],
    },
    {
      title: { en: "Differences without steps", he: "הבדלים בלי מדרגות ביניים" },
      blocks: [
        { en: "The jump rests on a fact of nature: kinds of molecule come in steps. Hydrogen has two forms, para- and orthohydrogen, whose molecules differ in how the spins of their two nuclei stand to each other, and because of that in how they turn. In cold gas their masses differ by only one part in $10^{11}$. Yet without a catalyst the two forms live side by side for a long time, and they can be separated. There is no form halfway between them.", he: "הקפיצה נשענת על עובדה של הטבע: סוגי המולקולות באים במדרגות. למימן יש שתי צורות, פארא־מימן ואורתו־מימן. המולקולות שלהן נבדלות ביחס בין הספינים של שני הגרעינים, ולכן גם בדרך שבה הן מסתובבות. בגז קר המסות שלהן נבדלות רק בחלק אחד ל־$10^{11}$. ובכל זאת, בלי זרז שתי הצורות מתקיימות זו לצד זו זמן רב, ואפשר להפריד אותן. אין צורה שנמצאת באמצע הדרך ביניהן." },
        { en: "Something that changes smoothly does exist, though: the direction in which an atom's spin points. Take two portions of one gas, the atoms of the first with their spins up, those of the second tilted by some angle. At 180° a filter separates them perfectly, and mixing them gains the full 11.5 J/K. At smaller angles no filter can do so without mistakes. This is a rule of quantum mechanics and not a matter of poor tools. By John von Neumann's quantum formula for the entropy, the gain falls smoothly, to 6.9 J/K at 90° and 0.23 J/K at 10°.", he: "אבל יש דבר שמשתנה ברציפות: הכיוון שאליו מצביע הספין של אטום. קחו שתי מנות של אותו גז, אחת שספיני האטומים שלה מצביעים למעלה, ואחת שהספינים שלה נטויים בזווית כלשהי. ב־180° מסנן מפריד אותן לגמרי, והערבוב שלהן מוסיף את מלוא ⁦11.5 J/K⁩. בזוויות קטנות יותר שום מסנן לא יכול לעשות זאת בלי טעויות. זה כלל של מכניקת הקוונטים, ולא עניין של כלים גרועים. לפי הנוסחה הקוונטית של ג׳ון פון נוימן לאנטרופיה, הרווח יורד ברציפות, ל־⁦6.9 J/K⁩ ב־90° ול־⁦0.23 J/K⁩ ב־10°." },
        { en: "So where differences can shrink to zero, the entropy goes with them. Where it jumps, the difference jumps too.", he: "אם כן, במקום שבו הבדלים יכולים להתכווץ עד אפס, האנטרופיה מתכווצת איתם. במקום שבו היא קופצת, גם ההבדל קופץ." },
      ],
    },
    {
      title: { en: "Does it need quantum theory?", he: "האם צריך בשביל זה תורת קוונטים?" },
      blocks: [
        { en: "Many books say that the Gibbs paradox was the first sign of quantum physics, because identical particles have no identity of their own there. Gibbs himself did not need it. In 1902 he proposed to count states as the same when they differ only by an exchange of similar particles, long before there was a quantum mechanics.", he: "בספרים רבים כתוב שפרדוקס גיבס היה הסימן הראשון לפיזיקת הקוונטים, כי בה אין לחלקיקים זהים זהות משלהם. גיבס עצמו לא היה זקוק לה. ב־1902 הוא הציע לספור מצבים כאותו מצב כשהם נבדלים רק בחילוף של חלקיקים דומים לגמרי, הרבה לפני שהייתה מכניקת קוונטים." },
        { en: "What the matter really shows is still argued about. Some hold that the $N!$ only follows from quantum theory. Others justify it from classical physics, and a third group says that comparing the entropies of different amounts of gas is a matter of convention to begin with. All agree on what is measured.", he: "על מה שהעניין מלמד באמת עדיין מתווכחים. יש הסבורים שה־$N!$ נובע רק מתורת הקוונטים. אחרים מצדיקים אותו מתוך הפיזיקה הקלאסית, וקבוצה שלישית אומרת שההשוואה בין אנטרופיות של כמויות שונות של גז היא מלכתחילה עניין של מוסכמה. על מה שמודדים כולם מסכימים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S = 2nR\\ln 2",
      text: { en: "Entropy gained when n moles each of two different ideal gases mix at one temperature and pressure. For one and the same gas it is zero.", he: "האנטרופיה שנוספת כש־n מולים מכל אחד משני גזים אידאליים שונים מתערבבים באותה טמפרטורה ובאותו לחץ. באותו גז עצמו היא אפס." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\Omega = \\dfrac{M^N}{N!}",
      text: { en: "Number of arrangements of N identical molecules over M small cells, when there are many more cells than molecules. Without the N! the paradox appears.", he: "מספר הסידורים של N מולקולות זהות ב־M תאים קטנים, כשיש הרבה יותר תאים ממולקולות. בלי ה־⁦N!⁩ מופיע הפרדוקס." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\Delta S = -2nR\\,[\\,p\\ln p + (1-p)\\ln(1-p)\\,]",
      text: { en: "The quantum case, for two portions of one gas in states that overlap. p = (1 + overlap)/2. With no overlap p = ½ and the gain is full, with complete overlap p = 1 and there is none.", he: "המקרה הקוונטי, לשתי מנות של אותו גז במצבים חופפים. ⁦p = (1 + s)/2⁩, כש־s היא החפיפה. בלי חפיפה ⁦p = ½⁩ והרווח מלא, בחפיפה מלאה ⁦p = 1⁩ ואין רווח." },
    },
  ],
  table: {
    title: { en: "How different are the gases, and what is gained", he: "כמה שונים הגזים, ומה מרוויחים" },
    intro: { en: "One mole of each at the same temperature and pressure. The last column says how much faster the lighter molecules fly on average.", he: "מול מכל אחד, באותה טמפרטורה ובאותו לחץ. הטור האחרון אומר בכמה המולקולות הקלות מהירות יותר בממוצע." },
    header: [{ en: "Gases", he: "הגזים" }, { en: "Difference in mass", he: "ההפרש במסה" }, { en: "Entropy gained", he: "האנטרופיה שנוספת" }, { en: "Lead in speed", he: "היתרון במהירות" }],
    rows: [
      [{ en: "Helium and argon", he: "הליום וארגון" }, { en: "9 times", he: "פי 9" }, "11.5 J/K", "216%"],
      [{ en: "Hydrogen and deuterium", he: "מימן ודאוטריום" }, "100%", "11.5 J/K", "41%"],
      [{ en: "Nitrogen and oxygen", he: "חנקן וחמצן" }, "14%", "11.5 J/K", "6.9%"],
      [{ en: "Uranium hexafluoride with ²³⁵U and with ²³⁸U", he: "אורניום הקסאפלואוריד עם ⁦²³⁵U⁩ ועם ⁦²³⁸U⁩" }, "0.86%", "11.5 J/K", "0.43%"],
      [{ en: "Carbon monoxide and nitrogen", he: "פחמן חד־חמצני וחנקן" }, "0.04%", "11.5 J/K", "0.02%"],
      [{ en: "Cold para- and orthohydrogen", he: "פארא־מימן ואורתו־מימן קרים" }, "8 × 10⁻¹²", "11.5 J/K", "4 × 10⁻¹²"],
      [{ en: "Nitrogen and nitrogen", he: "חנקן וחנקן" }, "0", "0", "0"],
    ],
  },
  timeline: [
    {
      year: "1876",
      title: { en: "Gibbs states the puzzle", he: "גיבס מנסח את החידה" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] writes that two masses of the same gas \"would also mix, but there would be no increase of entropy\", however alike two different gases may be. He does not call it a paradox.", he: "[[person:josiah-willard-gibbs|גיבס]] כותב ששתי מנות של אותו גז ״יתערבבו גם הן, אבל לא תהיה שום עלייה באנטרופיה״, דומים ככל שיהיו שני גזים שונים. הוא לא קורא לזה פרדוקס." },
    },
    {
      year: "1894",
      title: { en: "It gets its name", he: "היא מקבלת שם" },
      text: { en: "Otto Wiedeburg in Leipzig publishes an article under the title \"Das Gibbs'sche Paradoxon\".", he: "אוטו וידבורג בלייפציג מפרסם מאמר בשם ״Das Gibbs'sche Paradoxon״, הפרדוקס של גיבס." },
    },
    {
      year: "1902",
      title: { en: "A rule for counting", he: "כלל לספירה" },
      text: { en: "In his book on statistical mechanics Gibbs counts arrangements that differ only by an exchange of similar particles as one.", he: "בספרו על מכניקה סטטיסטית גיבס סופר כסידור אחד סידורים שנבדלים רק בחילוף של חלקיקים דומים לגמרי." },
    },
    {
      year: "1912",
      title: { en: "The N! goes to work", he: "ה־⁦N!⁩ נכנס לעבודה" },
      text: { en: "Hugo Tetrode uses Gibbs's rule to calculate the whole entropy of a gas. Paul Ehrenfest later objects that the step lacks a foundation, and a long debate begins.", he: "הוגו טטרודה משתמש בכלל של גיבס כדי לחשב את האנטרופיה המלאה של גז. פאול ארנפסט טוען אחר כך שלצעד הזה חסר ביסוס, ומתחיל ויכוח ארוך." },
    },
    {
      year: "1932",
      title: { en: "Von Neumann's middle ground", he: "דרך הביניים של פון נוימן" },
      text: { en: "In his book on quantum mechanics John von Neumann shows that states which overlap can be separated only in part, and says that this clears up an old paradox of thermodynamics.", he: "בספרו על מכניקת הקוונטים מראה ג׳ון פון נוימן שמצבים חופפים אפשר להפריד רק חלקית, ואומר שזה מיישב פרדוקס ישן של התרמודינמיקה." },
    },
    {
      year: "1992",
      title: { en: "Jaynes and \"Whifnium\"", he: "ג׳יינס ו״וויפניום״" },
      text: { en: "Edwin Jaynes argues that Gibbs had already given the answer, and that entropy depends on what we are able to tell apart.", he: "אדווין ג׳יינס טוען שגיבס כבר נתן את התשובה, ושהאנטרופיה תלויה במה שאנחנו מסוגלים להבחין בו." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Gibbs paradox in simple words?", he: "מהו פרדוקס גיבס במילים פשוטות?" },
      answer: { en: "Mixing two different gases raises the entropy by the same amount however similar they are. Mixing a gas with itself does not raise it. It seems odd that there is no middle way.", he: "ערבוב של שני גזים שונים מעלה את האנטרופיה באותה כמות, דומים ככל שיהיו. ערבוב של גז עם עצמו לא מעלה אותה. נראה מוזר שאין דרך אמצע." },
    },
    {
      question: { en: "How is the Gibbs paradox resolved?", he: "איך פותרים את פרדוקס גיבס?" },
      answer: { en: "Kinds of molecule differ in steps, never by less and less. And when identical molecules change places, no new arrangement arises, so for one gas the added room brings nothing.", he: "סוגי מולקולות נבדלים במדרגות, ואף פעם לא בפחות ופחות. וכשמולקולות זהות מתחלפות במקום לא נוצר סידור חדש, ולכן בגז אחד המקום הנוסף לא מביא דבר." },
    },
    {
      question: { en: "Why do you divide by N factorial?", he: "למה מחלקים ב־N עצרת?" },
      answer: { en: "Because $N$ identical molecules can be numbered in $N!$ ways, and all these lists describe one and the same gas. For three molecules there are $3! = 6$.", he: "כי אפשר למספר $N$ מולקולות זהות ב־$N!$ דרכים, וכל הרשימות האלה מתארות אותו גז בדיוק. לשלוש מולקולות יש $3! = 6$." },
    },
    {
      question: { en: "Do isotopes of one element count as different gases?", he: "האם איזוטופים של יסוד אחד נחשבים לגזים שונים?" },
      answer: { en: "Yes. They can be separated, so mixing them does raise the entropy. In chemical reactions the isotopes stay mixed in the same shares throughout, so this part cancels out and is usually left out of the tables.", he: "כן. אפשר להפריד אותם, ולכן הערבוב שלהם באמת מעלה את האנטרופיה. בתגובות כימיות האיזוטופים נשארים מעורבבים לכל אורך הדרך באותם חלקים, ולכן התרומה הזאת מתקזזת, ובדרך כלל לא כוללים אותה בטבלאות." },
    },
    {
      question: { en: "Does the entropy fall when the wall is put back?", he: "האם האנטרופיה יורדת כשמחזירים את הקיר?" },
      answer: { en: "No. With two gases both halves then hold the mixture, and the gain remains. With one gas nothing had changed in the first place.", he: "לא. בשני גזים יש אז תערובת בכל אחד מהחצאים, והרווח נשאר. בגז אחד לא השתנה דבר מלכתחילה." },
    },
  ],
  related: ["entropy-of-mixing", "entropy", "boltzmann-entropy-formula", "extensive-quantity", "microstate", "multiplicity", "spin"],
  links: [
    { url: "https://www.mdpi.com/1099-4300/20/6/443", label: { en: "Darrigol, The Gibbs Paradox: Early History and Solutions (2018)", he: "דריגול, פרדוקס גיבס: היסטוריה מוקדמת ופתרונות (2018), באנגלית" }, publisher: "Entropy" },
    { url: "https://archive.org/stream/scientificpapers01gibbuoft/scientificpapers01gibbuoft_djvu.txt", label: { en: "Gibbs, Scientific Papers, vol. I: on the mixture of gases", he: "גיבס, כתבים מדעיים, כרך א׳, באנגלית: על תערובת של גזים" }, publisher: "Internet Archive" },
    { url: "https://bayes.wustl.edu/etj/articles/gibbs.paradox.pdf", label: { en: "Jaynes, The Gibbs Paradox (1992)", he: "ג׳יינס, פרדוקס גיבס (1992), באנגלית" }, publisher: "Washington University in St. Louis" },
    { url: "https://arxiv.org/pdf/1003.0179", label: { en: "Dieks, The Gibbs paradox revisited: against the quantum explanation", he: "דיקס, מבט נוסף על פרדוקס גיבס: נגד ההסבר הקוונטי, באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/pdf/2610.40852", label: { en: "Quantum information with identical particles: the entropy of mixing for tilted spins", he: "מידע קוונטי עם חלקיקים זהים: אנטרופיית הערבוב לספינים נטויים, באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Spin_isomers_of_hydrogen", label: { en: "Para- and orthohydrogen", he: "פארא־מימן ואורתו־מימן" }, publisher: "Wikipedia" },
    { url: "https://www.osti.gov/biblio/4301230", label: { en: "Cunningham, Chapin and Johnston, separation of orthohydrogen from parahydrogen (1958)", he: "קנינגהם, צ׳ייפין וג׳ונסטון, הפרדה של אורתו־מימן מפארא־מימן (1958), באנגלית" }, publisher: "OSTI" },
  ],
};
