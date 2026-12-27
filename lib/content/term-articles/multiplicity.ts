import type { TermArticle } from "./types";

const COUNTING = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const multiplicity: TermArticle = {
  seo: {
    title: { en: "Multiplicity in Thermodynamics: Meaning and Formula", he: "ריבוי בתרמודינמיקה: משמעות ונוסחה" },
    description: { en: "Multiplicity Ω is the number of microscopic ways to get what you see. How to count it, why its peak is so sharp for large systems, and its link to entropy.", he: "הריבוי Ω הוא מספר הדרכים המיקרוסקופיות לקבל את מה שרואים. איך סופרים אותו, למה השיא שלו חד כל כך במערכות גדולות, ומה הקשר לאנטרופיה." },
  },
  definition: [
    { en: "Multiplicity is the number of different arrangements of the parts that give the same overall result. In the language of statistical physics, it is the number of [[term:microstate|microstates]] that belong to one [[term:macrostate|macrostate]]. It is written $\\Omega$ (the Greek letter omega), or $W$, as in the formula on Boltzmann's grave.", he: "ריבוי הוא מספר הסידורים השונים של החלקים שנותנים אותה תוצאה כוללת. בשפת הפיזיקה הסטטיסטית, זה מספר ה[[term:microstate|מיקרו־מצבים]] ששייכים ל[[term:macrostate|מאקרו־מצב]] אחד. מסמנים אותו $\\Omega$ (האות היוונית אומגה), או $W$, כמו בנוסחה שעל הקבר של בולצמן." },
    { en: "Take 100 small magnets, each pointing up or down. There is one way for all of them to point up. There are about $10^{29}$ ways for half of them to do so, because the fifty can be chosen in so many ways.", he: "קחו 100 מגנטים קטנים, שכל אחד מצביע למעלה או למטה. יש דרך אחת שבה כולם מצביעים למעלה. יש בערך $10^{29}$ דרכים שבהן חצי מהם מצביעים למעלה, כי את החמישים אפשר לבחור בכל כך הרבה דרכים." },
    {
      scene: "MultiplicityPeakScene",
      caption: { en: "The more magnets there are, the sharper the peak in the number of ways. The curve compares the multiplicity of every share of up-magnets with the largest one. The dashed curve is for 10 magnets. With a million the peak is only 0.12% wide, and any other share is hopelessly outnumbered.", he: "ככל שיש יותר מגנטים, השיא במספר הדרכים חד יותר. העקומה משווה את הריבוי של כל חלק של מגנטים שמצביעים למעלה לריבוי הגדול ביותר. העקומה המקווקוות היא ל־10 מגנטים. עם מיליון, רוחב השיא הוא רק 0.12%, וכל חלק אחר נמצא במיעוט חסר תקווה." },
    },
    { en: "The figure shows why this plain count matters so much. In a large system one kind of result has nearly all the arrangements. You will find the system there, whatever it does in detail.", he: "האיור מראה למה הספירה הפשוטה הזאת חשובה כל כך. במערכת גדולה, לסוג אחד של תוצאה יש כמעט את כל הסידורים. שם תמצאו את המערכת, לא משנה מה היא עושה בפרטים." },
  ],
  sections: [
    {
      title: { en: "How to count", he: "איך סופרים" },
      blocks: [
        { en: "For things with two states there is a ready formula. Choose which $k$ of the $N$ magnets point up. The first can be any of $N$, the next any of the $N-1$ left, and so on; then divide by the $k!$ orders in which the same ones could have been picked. The result is $\\Omega = N!/(k!\\,(N-k)!)$, the number that mathematicians call a binomial coefficient. For 2 of 4 it is 6. For 60 of 100 it is $1.37\\times10^{28}$, only 7.3 times fewer than for 50.", he: "לדברים שיש להם שני מצבים יש נוסחה מוכנה. בחרו אילו $k$ מתוך $N$ המגנטים מצביעים למעלה. הראשון יכול להיות כל אחד מ־$N$, הבא כל אחד מ־$N-1$ שנותרו, וכן הלאה; אחר כך מחלקים ב־$k!$ הסדרים שבהם אפשר היה לבחור את אותם מגנטים. התוצאה היא $\\Omega = N!/(k!\\,(N-k)!)$, המספר שמתמטיקאים קוראים לו מקדם בינומי. ל־2 מתוך 4 הוא 6. ל־60 מתוך 100 הוא $1.37\\times10^{28}$, רק פי 7.3 פחות מאשר ל־50." },
        { en: "The same formula counts hands of cards. Five cards out of 52 can be dealt in 2,598,960 ways. A royal flush has a multiplicity of 4, a single pair one of 1,098,240. Poker ranks its hands by multiplicity: the fewer ways, the better the hand.", he: "אותה נוסחה סופרת ידיים של קלפים. חמישה קלפים מתוך 52 אפשר לחלק ב־2,598,960 דרכים. לרויאל פלאש יש ריבוי של 4, לזוג אחד ריבוי של 1,098,240. הפוקר מדרג את הידיים שלו לפי הריבוי: ככל שיש פחות דרכים, היד טובה יותר." },
        { en: "For energy the count works with portions. If $q$ equal portions are shared out among $N$ oscillators, there are $(q+N-1)!/(q!\\,(N-1)!)$ ways. Four portions among three oscillators give 15.", he: "באנרגיה הספירה עובדת עם מנות. אם מחלקים $q$ מנות שוות בין $N$ מתנדים, יש $(q+N-1)!/(q!\\,(N-1)!)$ דרכים. ארבע מנות בין שלושה מתנדים נותנות 15." },
      ],
    },
    {
      title: { en: "Put two systems together, and the numbers multiply", he: "מצרפים שתי מערכות, והמספרים מוכפלים" },
      blocks: [
        { en: "Every arrangement of one system can go with every arrangement of the other. If the first has 8 and the second 4, the pair has 32, and not 12. Entropy behaves differently: that of two bodies is the sum of the two. A logarithm turns the one rule into the other.", he: "כל סידור של מערכת אחת יכול לבוא עם כל סידור של האחרת. אם לראשונה יש 8 ולשנייה 4, לזוג יש 32, ולא 12. אנטרופיה מתנהגת אחרת: זו של שני גופים היא הסכום של השתיים. לוגריתם הופך את הכלל האחד לאחר." },
        {
          scene: "MultiplyAddScene",
          caption: { en: "Two sets of coins, and a square for each arrangement of the pair. The numbers of arrangements multiply. Their logarithms add, end to end. Change the size of either set and see that the two always agree.", he: "שתי קבוצות של מטבעות, ומשבצת לכל סידור של הזוג. מספרי הסידורים מוכפלים. הלוגריתמים שלהם מתחברים, קצה אל קצה. שנו את הגודל של אחת הקבוצות וראו שהשניים תמיד מסכימים." },
        },
        { en: "This is why [[term:entropy|entropy]] is $k_B\\ln\\Omega$ and not $\\Omega$ itself. The formula carries the name of [[person:ludwig-boltzmann|Ludwig Boltzmann]], and has [[term:boltzmann-entropy-formula|an article of its own]]. The [[term:boltzmann-constant|Boltzmann constant]] turns the bare number into joules per kelvin.", he: "לכן [[term:entropy|האנטרופיה]] היא $k_B\\ln\\Omega$ ולא $\\Omega$ עצמו. הנוסחה נושאת את שמו של [[person:ludwig-boltzmann|לודוויג בולצמן]], ויש לה [[term:boltzmann-entropy-formula|ערך משלה]]. [[term:boltzmann-constant|קבוע בולצמן]] הופך את המספר החשוף לג׳אולים לקלווין." },
      ],
    },
    {
      title: { en: "Why the peak gets so sharp", he: "למה השיא נעשה חד כל כך" },
      blocks: [
        { en: "Compare two results, 50% up and 60% up. With 10 magnets there are 252 ways against 210, nearly the same. With 1000 the first has 540 million times as many. With a million it has $10^{8745}$ times as many. The share is always the same, but each added magnet multiplies the advantage a little further.", he: "השוו שתי תוצאות, 50% למעלה ו־60% למעלה. עם 10 מגנטים יש 252 דרכים מול 210, כמעט אותו דבר. עם 1000 יש לראשונה פי 540 מיליון. עם מיליון יש לה פי $10^{8745}$. החלק תמיד אותו חלק, אבל כל מגנט שמוסיפים מכפיל את היתרון עוד קצת." },
        { en: "The width of the peak shrinks as one over the square root of the number of magnets. A hundred times as many magnets make it ten times narrower. For a mole it would be about $1.5\\times10^{-10}$% wide. This is where the reliable laws of heat come from: they describe what happens in nearly all the arrangements. The [[/thermodynamics/microstates-and-macrostates|topic page]] derives the width.", he: "רוחב השיא קטן כמו אחד חלקי השורש של מספר המגנטים. פי מאה מגנטים עושים אותו צר פי עשרה. במול הוא היה ברוחב של $1.5\\times10^{-10}$% בערך. מכאן באים החוקים האמינים של החום: הם מתארים מה קורה כמעט בכל הסידורים. [[/thermodynamics/microstates-and-macrostates|דף הנושא]] מפתח את הרוחב." },
      ],
    },
    {
      title: { en: "Multiplicities of real things", he: "הריבוי של דברים אמיתיים" },
      blocks: [
        { en: "For a piece of matter nobody counts the ways one by one. You measure the entropy with a [[term:calorimetry|calorimeter]] and work back: $\\Omega = e^{S/k_B}$. A mole of argon at 25 °C and 1 bar has $10^{4.9\\times10^{24}}$ microstates. Warm a body at 300 K by one joule, and $\\Omega$ is multiplied by a one followed by $1.0\\times10^{20}$ zeros.", he: "בפיסת חומר איש לא סופר את הדרכים אחת אחת. מודדים את האנטרופיה ב[[term:calorimetry|קלורימטר]] וחוזרים לאחור: $\\Omega = e^{S/k_B}$. למול של ארגון ב־⁦25 °C⁩ וב־⁦1 bar⁩ יש $10^{4.9\\times10^{24}}$ מיקרו־מצבים. חממו גוף ב־⁦300 K⁩ בג׳אול אחד, ו־$\\Omega$ יוכפל באחת שאחריה $1.0\\times10^{20}$ אפסים." },
        { en: "Two warnings. Atoms of the same kind are identical, and swapping two of them does not make a new arrangement. Counting as if it did leads to the [[term:gibbs-paradox|Gibbs paradox]]. And the word has another meaning: in spectroscopy the *multiplicity* of a level is $2S+1$, where $S$ is the total [[term:spin|spin]]. Singlet and triplet are named after it.", he: "שתי אזהרות. אטומים מאותו סוג הם זהים, וחילוף בין שניים מהם לא יוצר סידור חדש. מי שסופר כאילו כן מגיע ל[[term:gibbs-paradox|פרדוקס גיבס]]. ולמילה יש משמעות נוספת: בספקטרוסקופיה ה*ריבוי* של רמה הוא $2S+1$, כאשר $S$ הוא ה[[term:spin|ספין]] הכולל. סינגלט וטריפלט נקראים על שמו." },
      ],
    },
  ],
  formulas: [
    { tex: "\\Omega(N,k) = \\binom{N}{k} = \\frac{N!}{k!\\,(N-k)!}", text: { en: "Ways to choose which k of N two-state objects are in the first state. The sign ! means the product of all whole numbers up to that one.", he: "הדרכים לבחור אילו k מתוך N עצמים בעלי שני מצבים נמצאים במצב הראשון. הסימן ! פירושו המכפלה של כל המספרים השלמים עד אותו מספר." }, topic: COUNTING },
    { tex: "\\Omega(N,q) = \\frac{(q+N-1)!}{q!\\,(N-1)!}", text: { en: "Ways to share q equal portions of energy among N oscillators.", he: "הדרכים לחלק q מנות שוות של אנרגיה בין N מתנדים." }, topic: COUNTING },
    { tex: "\\Omega_{AB} = \\Omega_A\\,\\Omega_B", text: { en: "Two independent systems together: their multiplicities multiply.", he: "שתי מערכות בלתי תלויות יחד: הריבויים שלהן מוכפלים." }, topic: BOLTZMANN },
    { tex: "S = k_B \\ln \\Omega", text: { en: "Entropy from multiplicity. The logarithm makes the entropies of separate systems add.", he: "אנטרופיה מתוך ריבוי. הלוגריתם גורם לאנטרופיות של מערכות נפרדות להתחבר." }, topic: BOLTZMANN },
  ],
  table: {
    title: { en: "In how many ways?", he: "בכמה דרכים?" },
    intro: { en: "Multiplicities from cards to matter. The share is out of all arrangements of the same system.", he: "ריבויים, מקלפים ועד חומר. החלק הוא מתוך כל הסידורים של אותה מערכת." },
    header: [
      { en: "Result", he: "תוצאה" },
      { en: "Multiplicity", he: "ריבוי" },
      { en: "Share of all", he: "החלק מהכול" },
    ],
    rows: [
      [{ en: "Poker: royal flush", he: "פוקר: רויאל פלאש" }, "4", "0.00015%"],
      [{ en: "Poker: four of a kind", he: "פוקר: רביעייה" }, "624", "0.024%"],
      [{ en: "Poker: flush (not straight)", he: "פוקר: פלאש (לא רצף)" }, "5,108", "0.20%"],
      [{ en: "Poker: one pair", he: "פוקר: זוג אחד" }, "1,098,240", "42%"],
      [{ en: "Poker: no pair, straight or flush", he: "פוקר: בלי זוג, רצף או פלאש" }, "1,302,540", "50%"],
      [{ en: "10 magnets, 5 up", he: "10 מגנטים, 5 למעלה" }, "252", "25%"],
      [{ en: "100 magnets, 50 up", he: "100 מגנטים, 50 למעלה" }, "1.01 × 10²⁹", "8.0%"],
      [{ en: "1000 magnets, 500 up", he: "1000 מגנטים, 500 למעלה" }, "2.70 × 10²⁹⁹", "2.5%"],
      [{ en: "1000 magnets, 600 up", he: "1000 מגנטים, 600 למעלה" }, "4.97 × 10²⁹⁰", "4.6 × 10⁻⁹%"],
    ],
  },
  timeline: [
    { year: { en: "Before 1642", he: "לפני 1642" }, title: { en: "Galileo counts throws", he: "גלילאו סופר הטלות" }, text: { en: "Asked why three dice give 10 more often than 9, [[person:galileo-galilei|Galileo]] counts the ways: 27 against 25, out of 216.", he: "כששואלים את [[person:galileo-galilei|גלילאו]] למה שלוש קוביות נותנות 10 יותר מאשר 9, הוא סופר את הדרכים: 27 מול 25, מתוך 216." } },
    { year: "1738", title: { en: "The shape of the peak", he: "הצורה של השיא" }, text: { en: "Abraham de Moivre prints, in the second edition of *The Doctrine of Chances*, the bell curve that the number of heads in many coin tosses follows.", he: "אברהם דה מואבר מדפיס, במהדורה השנייה של ⁦*The Doctrine of Chances*⁩, את עקומת הפעמון שלפיה מתפלג מספר העצים בהטלות מטבע רבות." } },
    { year: "1877", title: { en: "Boltzmann ties it to heat", he: "בולצמן קושר אותו לחום" }, text: { en: "[[person:ludwig-boltzmann|Boltzmann]] shows that the logarithm of the number of arrangements of a gas behaves as the entropy does. He calls it the measure of permutability.", he: "[[person:ludwig-boltzmann|בולצמן]] מראה שהלוגריתם של מספר הסידורים של גז מתנהג כמו האנטרופיה. הוא קורא לו מידת התמורתיות." } },
    { year: "1901", title: { en: "Planck's short formula", he: "הנוסחה הקצרה של פלאנק" }, text: { en: "[[person:max-planck|Max Planck]] prints the formula with the constant $k$ in it and uses it to explain the radiation of hot bodies. In his lectures he calls the number of arrangements the thermodynamic probability.", he: "[[person:max-planck|מקס פלאנק]] מדפיס את הנוסחה עם הקבוע $k$ בתוכה ומסביר בעזרתה את הקרינה של גופים חמים. בהרצאותיו הוא קורא למספר הסידורים ההסתברות התרמודינמית." } },
  ],
  questions: [
    { question: { en: "What does multiplicity mean in physics?", he: "מה פירוש ריבוי בפיזיקה?" }, answer: { en: "The number of microscopic arrangements that look the same from outside. A result with a high multiplicity can come about in many ways, so it is likely.", he: "מספר הסידורים המיקרוסקופיים שנראים אותו דבר מבחוץ. תוצאה עם ריבוי גבוה יכולה להתקבל בהרבה דרכים, ולכן היא סבירה." } },
    { question: { en: "How do you calculate multiplicity?", he: "איך מחשבים ריבוי?" }, answer: { en: "For $N$ objects with two states, $k$ of them in the first, use $\\Omega = N!/(k!\\,(N-k)!)$. For 3 of 5 that is $120/(6\\times2) = 10$. For several independent systems, multiply their numbers.", he: "ל־$N$ עצמים עם שני מצבים, ש־$k$ מהם בראשון, השתמשו ב־$\\Omega = N!/(k!\\,(N-k)!)$. ל־3 מתוך 5 זה $120/(6\\times2) = 10$. בכמה מערכות בלתי תלויות, כפלו את המספרים שלהן." } },
    { question: { en: "What is the difference between multiplicity and entropy?", he: "מה ההבדל בין ריבוי לאנטרופיה?" }, answer: { en: "Multiplicity is a pure number of ways. [[term:entropy|Entropy]] is its natural logarithm times the Boltzmann constant. They always rise and fall together.", he: "ריבוי הוא מספר טהור של דרכים. [[term:entropy|אנטרופיה]] היא הלוגריתם הטבעי שלו כפול קבוע בולצמן. הם תמיד עולים ויורדים יחד." } },
    { question: { en: "Can the multiplicity be 1?", he: "האם הריבוי יכול להיות 1?" }, answer: { en: "Yes. All magnets up, or a perfect crystal at absolute zero, can come about in one way only. The entropy is then zero.", he: "כן. כל המגנטים למעלה, או גביש מושלם באפס המוחלט, יכולים להתקבל רק בדרך אחת. האנטרופיה היא אז אפס." } },
    { question: { en: "Is multiplicity the same as probability?", he: "האם ריבוי הוא אותו דבר כמו הסתברות?" }, answer: { en: "Not quite. It is a number of ways and can be enormous. Divide it by the number of all arrangements and you have the probability, provided that every arrangement is [[term:fundamental-postulate-of-statistical-mechanics|equally likely]].", he: "לא בדיוק. זה מספר של דרכים, והוא יכול להיות עצום. חלקו אותו במספר כל הסידורים ותקבלו את ההסתברות, בתנאי שכל הסידורים [[term:fundamental-postulate-of-statistical-mechanics|סבירים באותה מידה]]." } },
  ],
  related: ["microstate", "macrostate", "boltzmann-entropy-formula", "entropy", "boltzmann-constant", "fundamental-postulate-of-statistical-mechanics", "gibbs-paradox"],
  links: [
    { url: "https://www.mdpi.com/1099-4300/17/4/1971", label: { en: "Sharp and Matschinsky, translation of Boltzmann's paper of 1877", he: "שארפ ומצ׳ינסקי, תרגום המאמר של בולצמן מ־1877, באנגלית" }, publisher: "Entropy" },
    { url: "https://www.gutenberg.org/ebooks/40030", label: { en: "Planck, The Theory of Heat Radiation: thermodynamic probability", he: "פלאנק, התאוריה של קרינת החום, באנגלית: ההסתברות התרמודינמית" }, publisher: "Project Gutenberg" },
    { url: "https://en.wikipedia.org/wiki/Poker_probability", label: { en: "Poker hands and their frequencies", he: "ידיים של פוקר והשכיחויות שלהן" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Binomial_coefficient", label: { en: "Binomial coefficients", he: "מקדמים בינומיים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/De_Moivre%E2%80%93Laplace_theorem", label: { en: "De Moivre and the bell curve", he: "דה מואבר ועקומת הפעמון" }, publisher: "Wikipedia" },
    { url: "https://www.york.ac.uk/depts/maths/histstat/galileo.htm", label: { en: "Galileo, On a discovery about dice, in English", he: "גלילאו, על תגלית בעניין קוביות, באנגלית" }, publisher: "University of York" },
    { url: "https://en.wikipedia.org/wiki/Multiplicity_(chemistry)", label: { en: "The other multiplicity, of spin", he: "הריבוי האחר, של ספין" }, publisher: "Wikipedia" },
  ],
};
