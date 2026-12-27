import type { TermArticle } from "./types";

const ENTROPY = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;

export const entropyOfMixing: TermArticle = {
  seo: {
    title: { en: "Entropy of Mixing: Meaning, Formula and Real Examples", he: "אנטרופיית הערבוב: הסבר, נוסחה ודוגמאות אמיתיות" },
    description: { en: "Two different gases that mix gain entropy although no heat flows: 11.5 J/K for a mole of each. Why, how to calculate it, and what unmixing costs.", he: "שני גזים שונים שמתערבבים מרוויחים אנטרופיה בלי שזורם חום: ⁦11.5 J/K⁩ למול מכל אחד. למה, איך מחשבים, וכמה עולה להפריד אותם." },
  },
  definition: [
    { en: "The entropy of mixing is the [[term:entropy|entropy]] gained when different substances spread into one another. Remove the wall between a mole of oxygen and a mole of nitrogen at the same temperature and pressure, and the entropy rises by 11.5 J/K. No heat has entered, no work was done and the temperature has not changed.", he: "אנטרופיית הערבוב היא [[term:entropy|האנטרופיה]] שנוספת כשחומרים שונים מתפשטים זה לתוך זה. הסירו את המחיצה בין מול של חמצן למול של חנקן באותה טמפרטורה ובאותו לחץ, והאנטרופיה עולה ב־⁦11.5 J/K⁩. לא נכנס חום, לא נעשתה עבודה והטמפרטורה לא השתנתה." },
    { en: "The gain comes from room. Each gas had half of the box and now has all of it, so its molecules can be in many more places. Each expands into the other as if the other were not there.", he: "הרווח בא מהמקום. לכל גז היה חצי מהתיבה ועכשיו יש לו את כולה, ולכן המולקולות שלו יכולות להיות בהרבה יותר מקומות. כל אחד מתפשט אל תוך האחר כאילו האחר לא היה שם." },
    {
      scene: "EntropyMixingScene",
      caption: { en: "Take the wall away, and two gases drift into each other. The curve counts the entropy gained from the share of each gas on either side, and climbs to 11.5 J/K for a mole of each. Choose the same gas twice: the molecules cross just as before, and nothing is gained.", he: "הסירו את המחיצה, ושני גזים נודדים זה לתוך זה. העקומה סופרת את האנטרופיה שנוספה לפי החלק של כל גז בכל צד, ומטפסת עד ⁦11.5 J/K⁩ למול מכל אחד. בחרו פעמיים באותו גז: המולקולות עוברות בדיוק כמו קודם, ולא נוסף דבר." },
    },
    { en: "Mixing is therefore a one-way street. Left alone the gases never separate again, and to pull them apart takes work.", he: "לכן ערבוב הוא רחוב חד־סטרי. אם לא נוגעים בהם, הגזים אף פעם לא נפרדים שוב, וכדי להפריד אותם צריך עבודה." },
  ],
  sections: [
    {
      title: { en: "Counting it up", he: "עושים את החשבון" },
      blocks: [
        { en: "A mole of ideal gas that doubles its volume at a constant temperature gains $R\\ln 2 = 5.76$ J/K. When equal amounts of two gases mix, both double their volume, and the two gains add up to 11.5 J/K. In general, a gas that makes up the share $x$ of the mixture has its volume multiplied by $1/x$, and gains $R\\ln(1/x)$ per mole.", he: "מול של גז אידאלי שמכפיל את נפחו בטמפרטורה קבועה מקבל $R\\ln 2 = 5.76$ ⁦J/K⁩. כשמתערבבות כמויות שוות של שני גזים, שניהם מכפילים את נפחם, ושני הרווחים מסתכמים ב־⁦11.5 J/K⁩. באופן כללי, הנפח של גז שהוא חלק $x$ מהתערובת גדל פי $1/x$, והוא מקבל $R\\ln(1/x)$ למול." },
        { en: "The kinds of gas do not enter. Helium with argon gives the same as oxygen with nitrogen, as long as they are ideal gases and there are equal numbers of molecules. Only the amounts count. Equal parts give the most per mole of mixture. With one part in ten the figure is 2.7 J/K, less than half as much.", he: "סוגי הגזים אינם נכנסים לחשבון. הליום עם ארגון נותן אותו דבר כמו חמצן עם חנקן, כל עוד אלה גזים אידאליים ומספרי המולקולות שווים. רק הכמויות קובעות. חלקים שווים נותנים את המרב למול של תערובת. כשהיחס הוא אחד מתוך עשרה המספר הוא ⁦2.7 J/K⁩, פחות מחצי." },
        { en: "The same formula holds for *ideal* solutions and alloys, whose molecules or atoms do not care which neighbours they have. In others the forces between unlike molecules matter too, and may keep them from mixing at all, as with oil and water.", he: "אותה נוסחה חלה על תמיסות וסגסוגות *אידאליות*, שלמולקולות או לאטומים שלהן לא משנה מי השכנים שלהם. באחרות פועלים גם הכוחות בין מולקולות שונות, והם יכולים למנוע מהן להתערבב בכלל, כמו בשמן ומים." },
      ],
    },
    {
      title: { en: "Why the same gas does not count", he: "למה אותו גז לא נחשב" },
      blocks: [
        { en: "Take away a wall between two halves of one and the same gas, and the molecules wander across in just the same way. Yet nothing about the gas is different: put the wall back and you have what you had. The entropy has not changed.", he: "הסירו מחיצה בין שני חצאים של אותו גז עצמו, והמולקולות נודדות לצד השני בדיוק באותה דרך. ובכל זאת שום דבר בגז אינו שונה: החזירו את המחיצה ויש לכם מה שהיה לכם. האנטרופיה לא השתנתה." },
        { en: "This is odd if you imagine two gases that become more and more alike. The gain stays at 11.5 J/K however small the difference, and drops to zero only when there is none. The puzzle is called the [[term:gibbs-paradox|Gibbs paradox]]. Its answer has to do with what counts as a different arrangement when two molecules are exactly alike, and the [[/thermodynamics/boltzmanns-entropy-formula|topic on Boltzmann's formula]] takes it up.", he: "זה מוזר אם מדמיינים שני גזים שנעשים דומים יותר ויותר. הרווח נשאר ⁦11.5 J/K⁩ לא משנה כמה ההבדל קטן, וצונח לאפס רק כשאין הבדל. החידה נקראת [[term:gibbs-paradox|פרדוקס גיבס]]. התשובה קשורה לשאלה מה נחשב סידור אחר כששתי מולקולות זהות לגמרי, ו[[/thermodynamics/boltzmanns-entropy-formula|העמוד על נוסחת בולצמן]] דן בה." },
      ],
    },
    {
      title: { en: "What it costs to unmix", he: "כמה עולה להפריד" },
      blocks: [
        { en: "The entropy gained sets a price. To separate a mixture again at temperature $T$, an ideal process needs at least the work $T\\Delta S$. For the oxygen and nitrogen of the first figure at 300 K that is 3.46 kJ. The same work could have been won if the gases had been allowed to mix in a clever way, each pushing its own piston. [[person:john-william-strutt-rayleigh|Lord Rayleigh]] showed this in 1875. When they simply mix, that chance is lost.", he: "האנטרופיה שנוספה קובעת מחיר. כדי להפריד שוב תערובת בטמפרטורה $T$, תהליך אידאלי צריך לפחות את העבודה $T\\Delta S$. לחמצן ולחנקן של האיור הראשון ב־⁦300 K⁩ אלה ⁦3.46 kJ⁩. אותה עבודה היה אפשר להרוויח אילו נתנו לגזים להתערבב בדרך מתוחכמת, כשכל אחד דוחף בוכנה משלו. [[person:john-william-strutt-rayleigh|לורד ריילי]] הראה זאת ב־1875. כשהם פשוט מתערבבים, ההזדמנות אבודה." },
        {
          scene: "UnmixingCostScene",
          caption: { en: "The rarer a substance, the more each mole of it costs. The upper curve is the entropy gained by a mole of mixture and peaks at equal parts. The lower one shares the least work of separation among the moles of one substance. It climbs from 3.5 kJ at one half to 14 kJ at one percent.", he: "ככל שחומר נדיר יותר, כל מול שלו עולה יותר. העקומה העליונה היא האנטרופיה שמול של תערובת מקבל, והשיא שלה בחלקים שווים. התחתונה מחלקת את עבודת ההפרדה המינימלית בין המולים של חומר אחד. היא מטפסת מ־⁦3.5 kJ⁩ בחצי עד ⁦14 kJ⁩ באחוז אחד." },
        },
        { en: "This is why it is easier to catch carbon dioxide in a chimney than in open air, where it is about 0.04% of the molecules. To take it out of air completely needs at least 22 kJ per mole at 25 °C, and real plants need far more. Sea water is another example. To press fresh water out of it takes at least about 1 kWh per cubic metre. The world's plants used about 3 kWh in 2018, and 20 to 30 kWh in 1970.", he: "לכן קל יותר ללכוד פחמן דו־חמצני בארובה מאשר באוויר הפתוח, שבו הוא כ־0.04% מהמולקולות. כדי להוציא אותו מהאוויר עד הסוף דרושים לפחות ⁦22 kJ⁩ למול ב־⁦25 °C⁩, ומתקנים אמיתיים צריכים הרבה יותר. מי ים הם דוגמה נוספת. כדי לסחוט מהם מים מתוקים דרוש לפחות בערך ⁦1 kWh⁩ למטר מעוקב. מתקני ההתפלה בעולם צרכו כ־⁦3 kWh⁩ ב־2018, ו־20 עד ⁦30 kWh⁩ ב־1970." },
      ],
    },
    {
      title: { en: "Mixing as chance", he: "ערבוב כמקריות" },
      blocks: [
        { en: "Nothing pushes the gases into each other. Every molecule only flies about, and almost all the ways of placing them are mixed ones. With four molecules of each kind in two halves of a box, all of them would be back in their first halves now and then: the chance is one in 256. With a mole of each you could wait for ever.", he: "שום דבר לא דוחף את הגזים זה לתוך זה. כל מולקולה רק מתעופפת, וכמעט כל הדרכים להציב אותן הן מעורבבות. עם ארבע מולקולות מכל סוג בשני חצאים של תיבה, כולן היו חוזרות מדי פעם לחצי הראשון שלהן: הסיכוי הוא אחד ל־256. עם מול מכל אחד הייתם יכולים לחכות לנצח." },
        { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] drew the lesson in 1876, in his discussion of mixed gases. The molecules could in principle separate again by their ordinary motions. So, he wrote, \"the impossibility of an uncompensated decrease of entropy seems to be reduced to improbability\". [[person:ludwig-boltzmann|Ludwig Boltzmann]] put the sentence at the head of the second volume of his lectures on the theory of gases.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] הסיק את המסקנה ב־1876, כשדן בגזים מעורבבים. באופן עקרוני המולקולות יכולות להיפרד שוב בתנועות הרגילות שלהן. לכן, כתב, ״נראה שחוסר האפשרות של ירידה לא מקוזזת באנטרופיה מצטמצם לחוסר סבירות״. [[person:ludwig-boltzmann|לודוויג בולצמן]] הציב את המשפט בראש הכרך השני של הרצאותיו על תורת הגזים." },
        { en: "Metallurgists use the same chance to their advantage. In a *high-entropy alloy* five or more metals are mixed in nearly equal parts. The entropy of mixing is then large, $1.61R$ per mole for five equal parts, and at high temperature it helps the atoms to stay mixed in one simple crystal instead of sorting themselves into compounds.", he: "מטלורגים מנצלים את אותה מקריות לטובתם. ב*סגסוגת עתירת אנטרופיה* מערבבים חמש מתכות או יותר בחלקים כמעט שווים. אנטרופיית הערבוב גדולה אז, $1.61R$ למול כשיש חמישה חלקים שווים, ובטמפרטורה גבוהה היא עוזרת לאטומים להישאר מעורבבים בגביש פשוט אחד במקום להתמיין לתרכובות." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S = -R\\,(n_A \\ln x_A + n_B \\ln x_B)",
      text: { en: "Entropy gained when n_A and n_B moles of two different ideal gases mix at one temperature and pressure. x is the share of each gas. The logarithm of a share is negative, so the result is positive.", he: "האנטרופיה שנוספת כש־⁦n_A⁩ ו־⁦n_B⁩ מולים של שני גזים אידאליים שונים מתערבבים באותה טמפרטורה ובאותו לחץ. x הוא החלק של כל גז. הלוגריתם של חלק הוא שלילי, ולכן התוצאה חיובית." },
      topic: ENTROPY,
    },
    {
      tex: "\\Delta S = 2nR\\ln 2",
      text: { en: "The case of equal parts, n moles of each: 11.5 J/K for one mole and one mole.", he: "המקרה של חלקים שווים, n מולים מכל אחד: ⁦11.5 J/K⁩ למול אחד ועוד מול אחד." },
      topic: ENTROPY,
    },
    {
      tex: "W_{\\min} = T\\,\\Delta S",
      text: { en: "The least work that separates an ideal mixture again at the temperature T and constant pressure.", he: "העבודה המינימלית שמפרידה שוב תערובת אידאלית בטמפרטורה T ובלחץ קבוע." },
      topic: ENTROPY,
    },
  ],
  table: {
    title: { en: "Entropy gained by some mixtures", he: "האנטרופיה שמקבלות כמה תערובות" },
    intro: { en: "Calculated for ideal mixtures. The work is the least needed to separate one mole of the mixture completely at 300 K.", he: "מחושב לתערובות אידאליות. העבודה היא המינימום הדרוש להפרדה מלאה של מול אחד של תערובת ב־⁦300 K⁩." },
    header: [
      { en: "Mixture", he: "התערובת" },
      { en: "Parts, by number of molecules or atoms", he: "החלקים, לפי מספר המולקולות או האטומים" },
      { en: "Gain per mole", he: "הרווח למול" },
      { en: "Least work to separate", he: "העבודה המינימלית להפרדה" },
    ],
    rows: [
      [{ en: "One gas with itself", he: "גז עם עצמו" }, "–", "0", "0"],
      [{ en: "Natural uranium", he: "אורניום טבעי" }, { en: "0.72% uranium-235, the rest uranium-238", he: "0.72% אורניום־235, והשאר אורניום־238" }, "0.35 J/K", "0.11 kJ"],
      [{ en: "One part in ten", he: "חלק אחד מתוך עשרה" }, "10%, 90%", "2.70 J/K", "0.81 kJ"],
      [{ en: "Dry air", he: "אוויר יבש" }, { en: "78.08% nitrogen, 20.95% oxygen, 0.93% argon, 0.04% carbon dioxide", he: "78.08% חנקן, 20.95% חמצן, 0.93% ארגון, 0.04% פחמן דו־חמצני" }, "4.72 J/K", "1.42 kJ"],
      [{ en: "Two gases in equal parts", he: "שני גזים בחלקים שווים" }, "50%, 50%", "5.76 J/K", "1.73 kJ"],
      [{ en: "Alloy of five metals in equal parts", he: "סגסוגת של חמש מתכות בחלקים שווים" }, { en: "20% each", he: "20% מכל אחת" }, "13.4 J/K", "4.01 kJ"],
    ],
  },
  timeline: [
    {
      year: "1865",
      title: { en: "Entropy has a name", he: "לאנטרופיה יש שם" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] introduces entropy as heat over temperature. In mixing no heat flows, so it takes some thought to see that the entropy grows.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מציג את האנטרופיה כחום חלקי טמפרטורה. בערבוב לא זורם חום, ולכן צריך לחשוב מעט כדי לראות שהאנטרופיה גדלה." },
    },
    {
      year: "1875",
      title: { en: "Rayleigh finds the lost work", he: "ריילי מוצא את העבודה שאבדה" },
      text: { en: "[[person:john-william-strutt-rayleigh|Lord Rayleigh]] shows that two gases which mix freely throw away work, as much as each could have done by expanding on its own.", he: "[[person:john-william-strutt-rayleigh|לורד ריילי]] מראה ששני גזים שמתערבבים בחופשיות מבזבזים עבודה, בדיוק כמה שכל אחד היה יכול לעשות אילו התפשט לבדו." },
    },
    {
      year: "1876",
      title: { en: "Gibbs and the identical gases", he: "גיבס והגזים הזהים" },
      text: { en: "In his great memoir on equilibrium [[person:josiah-willard-gibbs|Gibbs]] notes that the gain does not depend on the kinds of gas, except that they must be different. If they are the same there is no increase.", he: "בחיבורו הגדול על שיווי משקל [[person:josiah-willard-gibbs|גיבס]] מציין שהרווח לא תלוי בסוגי הגזים, ובלבד שהם שונים. אם הם זהים, אין עלייה." },
    },
    {
      year: "1877",
      title: { en: "Maxwell on what we can tell apart", he: "מקסוול על מה שאפשר להבחין בו" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] writes in the Encyclopædia Britannica that two gases now thought to be the same may one day be told apart. Their mixing would then count as a loss after all.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] כותב באנציקלופדיה בריטניקה ששני גזים שנחשבים היום לאותו גז עשויים להתגלות יום אחד כשונים. הערבוב שלהם ייחשב אז בכל זאת להפסד." },
    },
    {
      year: "2004",
      title: { en: "Alloys named after it", he: "סגסוגות על שמה" },
      text: { en: "Jien-Wei Yeh in Taiwan calls mixtures of many metals in nearly equal parts high-entropy alloys.", he: "ג׳ין־ווי יה מטאיוואן קורא לתערובות של מתכות רבות בחלקים כמעט שווים סגסוגות עתירות אנטרופיה." },
    },
  ],
  questions: [
    {
      question: { en: "What is the entropy of mixing?", he: "מהי אנטרופיית הערבוב?" },
      answer: { en: "It is the entropy gained when different substances spread into each other. For ideal gases it is the same as if each gas had expanded into the whole volume by itself.", he: "זו האנטרופיה שנוספת כשחומרים שונים מתפשטים זה לתוך זה. בגזים אידאליים היא זהה למה שהיה נוסף אילו כל גז התפשט לבדו אל הנפח כולו." },
    },
    {
      question: { en: "Why does entropy increase when gases mix?", he: "למה האנטרופיה גדלה כשגזים מתערבבים?" },
      answer: { en: "Because every molecule has more room than before, so there are many more ways to place them all. The gases need not exchange any heat.", he: "כי לכל מולקולה יש יותר מקום מקודם, ולכן יש הרבה יותר דרכים להציב את כולן. הגזים לא צריכים להחליף שום חום." },
    },
    {
      question: { en: "How do you calculate the entropy of mixing?", he: "איך מחשבים את אנטרופיית הערבוב?" },
      answer: { en: "For each gas multiply its moles by the logarithm of its share of the mixture, add the results, and multiply by $-R$. For 1 mol and 1 mol: $-8.314 \\times (\\ln 0.5 + \\ln 0.5) = 11.5$ J/K.", he: "לכל גז כפלו את מספר המולים בלוגריתם של החלק שלו בתערובת, חברו את התוצאות, וכפלו ב־$-R$. עבור ⁦1 mol⁩ ו־⁦1 mol⁩: $-8.314 \\times (\\ln 0.5 + \\ln 0.5) = 11.5$ ⁦J/K⁩." },
    },
    {
      question: { en: "Is the entropy of mixing zero for identical gases?", he: "האם אנטרופיית הערבוב היא אפס בגזים זהים?" },
      answer: { en: "Yes. If the same gas is on both sides at the same temperature and pressure, taking the wall away changes nothing that could be measured.", he: "כן. אם אותו גז נמצא בשני הצדדים באותה טמפרטורה ובאותו לחץ, הסרת המחיצה לא משנה שום דבר שאפשר למדוד." },
    },
    {
      question: { en: "Can the entropy of mixing be negative?", he: "האם אנטרופיית הערבוב יכולה להיות שלילית?" },
      answer: { en: "Not for an ideal mixture, because the logarithm of a share is never positive. In real solutions the molecules can arrange themselves around each other, and the change can then be smaller than the formula says.", he: "לא בתערובת אידאלית, כי הלוגריתם של חלק אף פעם אינו חיובי. בתמיסות אמיתיות המולקולות יכולות להסתדר זו סביב זו, והשינוי יכול אז להיות קטן ממה שהנוסחה נותנת." },
    },
  ],
  related: ["entropy", "gibbs-paradox", "free-expansion", "irreversible-process", "second-law-of-thermodynamics", "gibbs-free-energy", "ideal-gas-law"],
  links: [
    { url: "https://archive.org/stream/scientificpapers01gibbuoft/scientificpapers01gibbuoft_djvu.txt", label: { en: "Gibbs, Scientific Papers, vol. I: on the mixture of gases", he: "גיבס, כתבים מדעיים, כרך א׳, באנגלית: על תערובת של גזים" }, publisher: "Internet Archive" },
    { url: "https://pdfs.semanticscholar.org/b5dc/e0533d10826404735a8e313a1287edcb9984.pdf", label: { en: "Darrigol, The Gibbs Paradox: Early History and Solutions (2018): Rayleigh, Gibbs, Maxwell and Boltzmann", he: "דריגול, פרדוקס גיבס: היסטוריה מוקדמת ופתרונות (2018), באנגלית: ריילי, גיבס, מקסוול ובולצמן" }, publisher: "Entropy" },
    { url: "https://en.wikipedia.org/wiki/Entropy_of_mixing", label: { en: "Entropy of mixing for ideal materials", he: "אנטרופיית הערבוב בחומרים אידאליים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/High-entropy_alloy", label: { en: "High-entropy alloys", he: "סגסוגות עתירות אנטרופיה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Desalination", label: { en: "The energy desalination needs, least and real", he: "האנרגיה שהתפלה צריכה, המינימלית והאמיתית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Atmosphere_of_Earth", label: { en: "The composition of air", he: "הרכב האוויר" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Natural_uranium", label: { en: "Natural uranium", he: "אורניום טבעי" }, publisher: "Wikipedia" },
  ],
};
