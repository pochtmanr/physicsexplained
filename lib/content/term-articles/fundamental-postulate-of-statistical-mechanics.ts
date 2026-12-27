import type { TermArticle } from "./types";

const COUNTING = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const fundamentalPostulateOfStatisticalMechanics: TermArticle = {
  seo: {
    title: { en: "Fundamental Postulate of Statistical Mechanics Explained", he: "הנחת היסוד של המכניקה הסטטיסטית: הסבר" },
    description: { en: "Every microstate of an isolated system in equilibrium is equally likely. What the postulate says, where it applies, and why physicists trust it unproved.", he: "כל מיקרו־מצב של מערכת מבודדת בשיווי משקל סביר באותה מידה. מה ההנחה אומרת, היכן היא תקפה, ולמה פיזיקאים סומכים עליה בלי הוכחה." },
  },
  definition: [
    { en: "The fundamental postulate of statistical mechanics says that an isolated system in equilibrium is equally likely to be in any of the [[term:microstate|microstates]] open to it. *Isolated* means that no energy or matter goes in or out. *Open to it* means that the microstate has the right energy, volume and number of particles, and that the system can get there.", he: "הנחת היסוד של המכניקה הסטטיסטית אומרת שמערכת מבודדת בשיווי משקל יכולה להימצא, באותה סבירות, בכל אחד מה[[term:microstate|מיקרו־מצבים]] הפתוחים בפניה. *מבודדת* פירושו שלא נכנסים ולא יוצאים אנרגיה או חומר. *פתוח בפניה* פירושו שלמיקרו־מצב יש האנרגיה, הנפח ומספר החלקיקים הנכונים, ושהמערכת יכולה להגיע אליו." },
    { en: "It is also called the postulate of equal a priori probabilities. It does for matter what the word \"fair\" does for dice. Once every microstate has the same chance, any other chance can be found by counting.", he: "היא נקראת גם הנחת ההסתברויות השוות אפריורי. היא עושה בשביל החומר מה שהמילה ״הוגן״ עושה בשביל קוביות. ברגע שלכל מיקרו־מצב אותו סיכוי, כל סיכוי אחר אפשר למצוא בספירה." },
    {
      scene: "EqualVisitsScene",
      caption: { en: "Quanta hop at random, and every microstate gets its share of time. Three oscillators share five quanta, which can be done in 21 ways. The bars count the time spent in each. With fair hops they level out. Cut one oscillator off, or load the rule, and they do not.", he: "קוונטים קופצים באקראי, וכל מיקרו־מצב מקבל את חלקו בזמן. שלושה מתנדים מתחלקים בחמישה קוונטים, ויש לכך 21 דרכים. העמודות סופרות את הזמן שעובר בכל אחת. עם קפיצות הוגנות הן מתיישרות. נתקו מתנד אחד, או הטו את הכלל, והן לא." },
    },
    { en: "It is an assumption. It has not been derived from the laws of motion for matter in general. Physicists hold on to it because its results agree with experiment.", he: "זו הנחה. היא לא נגזרה מחוקי התנועה לחומר באופן כללי. פיזיקאים מחזיקים בה כי התוצאות שלה מתאימות לניסוי." },
  ],
  sections: [
    {
      title: { en: "Equal microstates, unequal results", he: "מיקרו־מצבים שווים, תוצאות לא שוות" },
      blocks: [
        { en: "The postulate does not say that everything you might see is equally likely. A [[term:macrostate|macrostate]] gets a chance in proportion to its number of microstates, its [[term:multiplicity|multiplicity]]. In the first figure, all three oscillators have a quantum or more in only 6 of the 21 microstates. So you find them like that in 29% of the time.", he: "ההנחה לא אומרת שכל מה שאפשר לראות סביר באותה מידה. ל[[term:macrostate|מאקרו־מצב]] יש סיכוי יחסי למספר המיקרו־מצבים שלו, ה[[term:multiplicity|ריבוי]] שלו. באיור הראשון, רק ב־6 מתוך 21 המיקרו־מצבים יש לכל שלושת המתנדים קוונט אחד או יותר. לכן מוצאים אותם כך ב־29% מהזמן." },
        {
          scene: "CoinMultiplicityScene",
          caption: { en: "Every row of coins is equally likely, yet the counts of heads pile up. Every throw is one microstate, drawn at the top. All rows have the same chance, and most rows have about as many heads as tails. That alone makes the heap.", he: "כל שורה של מטבעות סבירה באותה מידה, ובכל זאת ספירות העצים נערמות באמצע. כל הטלה היא מיקרו־מצב אחד, שמצויר למעלה. לכל השורות אותו סיכוי, וברוב השורות יש בערך אותו מספר של עצים ופלי. זה לבדו יוצר את הערמה." },
        },
        { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] compared it in 1877 with the lottery game of Lotto, where any five numbers are as improbable as 1, 2, 3, 4, 5. A particular uniform arrangement of a gas is no likelier than a particular lopsided one, he wrote. A uniform gas is likelier only because there are far more uniform arrangements.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] השווה זאת ב־1877 למשחק ההגרלה לוטו, שבו כל חמישה מספרים בלתי סבירים בדיוק כמו 1, 2, 3, 4, 5. סידור אחיד מסוים של גז אינו סביר יותר מסידור לא מאוזן מסוים, הוא כתב. גז אחיד סביר יותר רק משום שיש הרבה יותר סידורים אחידים." },
      ],
    },
    {
      title: { en: "Where it applies, and where it does not", he: "היכן היא תקפה, והיכן לא" },
      blocks: [
        { en: "All three conditions matter. The system must be in equilibrium: a gas that has just been let into one corner is certainly not in all its microstates with equal chance. It must be isolated. A cup of tea that trades energy with the room favours microstates of lower energy, by a rule called the [[term:boltzmann-distribution|Boltzmann distribution]]. That rule *follows* from the postulate, if you apply it to the tea and the room together.", he: "שלושת התנאים חשובים. המערכת צריכה להיות בשיווי משקל: גז ששוחרר זה עתה לפינה אחת בוודאי לא נמצא בכל המיקרו־מצבים שלו באותו סיכוי. היא צריכה להיות מבודדת. כוס תה שמחליפה אנרגיה עם החדר מעדיפה מיקרו־מצבים של אנרגיה נמוכה יותר, לפי כלל שנקרא [[term:boltzmann-distribution|התפלגות בולצמן]]. הכלל הזה *נובע* מההנחה, אם מחילים אותה על התה והחדר יחד." },
        { en: "And the microstates must be within reach. Diamond would turn into graphite if its atoms could try all their arrangements. At room temperature they cannot, in any time we could wait. In the figure the cut-off oscillator plays this part: it leaves 5 microstates out of 21, and the postulate holds for those five.", he: "והמיקרו־מצבים צריכים להיות בהישג יד. יהלום היה הופך לגרפיט אילו האטומים שלו יכלו לנסות את כל הסידורים שלהם. בטמפרטורת החדר הם לא יכולים, בשום זמן שהיינו מסוגלים לחכות. באיור ממלא את התפקיד הזה המתנד המנותק: הוא משאיר 5 מיקרו־מצבים מתוך 21, וההנחה תקפה לחמישה האלה." },
        { en: "A great many imagined copies of a system, one or more in each allowed microstate, form a [[term:microcanonical-ensemble|microcanonical ensemble]]. It is the postulate in the shape of a picture.", he: "המון עותקים מדומיינים של מערכת, אחד או יותר בכל מיקרו־מצב מותר, יוצרים [[term:microcanonical-ensemble|צבר מיקרו־קנוני]]. זו ההנחה בצורת תמונה." },
      ],
    },
    {
      title: { en: "Why believe it?", he: "למה להאמין בה?" },
      blocks: [
        { en: "There are three arguments, and none is a proof. The first is ignorance: if nothing sets one microstate apart, treat them alike. That is sensible, but what we do not know cannot make a gas behave in some way.", he: "יש שלושה טיעונים, ואף אחד מהם אינו הוכחה. הראשון הוא אי־ידיעה: אם שום דבר לא מייחד מיקרו־מצב אחד, נתייחס לכולם באותה דרך. זה הגיוני, אבל מה שאנחנו לא יודעים אינו יכול לגרום לגז להתנהג בצורה כלשהי." },
        { en: "The second comes from mechanics. Spread a swarm of microstates evenly over all those of one energy, and let each move by the laws of motion. The swarm stays even. (This is a theorem of Liouville.) So an equal chance for all, once there, does not change, as equilibrium requires. In the figure the same holds because a hop and the hop back are equally likely.", he: "השני בא מהמכניקה. פזרו נחיל של מיקרו־מצבים באופן אחיד על כל אלה שיש להם אנרגיה אחת, ותנו לכל אחד לנוע לפי חוקי התנועה. הנחיל נשאר אחיד. (זה משפט של ליוביל.) לכן סיכוי שווה לכולם, ברגע שהוא קיים, לא משתנה, כפי ששיווי משקל דורש. באיור זה נכון משום שקפיצה והקפיצה חזרה סבירות באותה מידה." },
        { en: "The third is the *ergodic hypothesis*, which goes back to Boltzmann's papers of 1868 and 1871: left alone for long enough, a system passes through all its microstates and spends equal times in equal parts of them. Taken literally this is impossible. Arthur Rosenthal and Michel Plancherel showed in 1913 that no single path can pass through every point. A weaker form, in which almost every path spends equal times in equal parts, has been proved for a model gas of hard balls, and that took until about 2010. Many systems do not satisfy even that, and a mole of gas would need far longer than the age of the universe to make the tour.", he: "השלישי הוא *ההשערה הארגודית*, ששורשיה במאמרים של בולצמן מ־1868 ומ־1871: אם מניחים למערכת לנפשה זמן רב מספיק, היא עוברת בכל המיקרו־מצבים שלה ומבלה זמנים שווים בחלקים שווים שלהם. במובן המילולי זה בלתי אפשרי. ארתור רוזנטל ומישל פלאנשרל הראו ב־1913 ששום מסלול יחיד לא יכול לעבור בכל נקודה. צורה חלשה יותר, שבה כמעט כל מסלול מבלה זמנים שווים בחלקים שווים, הוכחה לגז לדוגמה של כדורים קשים, וגם זה נמשך עד 2010 בערך. מערכות רבות לא מקיימות אפילו את זה, ומול של גז היה צריך הרבה יותר מגיל היקום כדי להשלים את הסיור." },
        { en: "So the postulate rests on its results. Richard Tolman put it so in his textbook of 1938: it is \"a postulate which can be ultimately justified only by the correspondence between the conclusions which it permits and the regularities in the behaviour of actual systems\".", he: "אם כן, ההנחה נשענת על התוצאות שלה. כך ניסח זאת ריצ׳רד טולמן בספר הלימוד שלו מ־1938: היא ״הנחה שבסופו של דבר אפשר להצדיק רק בהתאמה בין המסקנות שהיא מאפשרת לבין הסדירויות בהתנהגות של מערכות ממשיות״." },
      ],
    },
    {
      title: { en: "What follows from it", he: "מה נובע ממנה" },
      blocks: [
        { en: "Nearly all of the physics of heat in equilibrium. Two bodies in contact settle at the split of energy with the most microstates, and that gives [[term:temperature|temperature]] its meaning. The entropy $S = k_B\\ln\\Omega$ tends to its largest value. The pressure of a gas, the heat capacity of a crystal and the colours of a glowing body come out by counting. The [[/thermodynamics/microstates-and-macrostates|topic on microstates]] takes the first steps, and the [[/thermodynamics/the-partition-function|partition function]] is the tool for the rest.", he: "כמעט כל הפיזיקה של חום בשיווי משקל. שני גופים במגע מתייצבים בחלוקת האנרגיה שיש לה הכי הרבה מיקרו־מצבים, וזה מה שנותן ל[[term:temperature|טמפרטורה]] את משמעותה. האנטרופיה $S = k_B\\ln\\Omega$ שואפת לערך הגדול ביותר שלה. הלחץ של גז, קיבול החום של גביש והצבעים של גוף לוהט יוצאים כולם מספירה. [[/thermodynamics/microstates-and-macrostates|העמוד על מיקרו־מצבים]] עושה את הצעדים הראשונים, ו[[/thermodynamics/the-partition-function|פונקציית החלוקה]] היא הכלי לכל השאר." },
        { en: "When a result disagrees with experiment, it has so far been the list of microstates that was wrong, and not the postulate. Classical physics counted the vibrations of light and got the radiation of a hot body badly wrong. With quantum states the same postulate gave the right answer.", he: "כשתוצאה לא התאימה לניסוי, עד היום תמיד הייתה זו רשימת המיקרו־מצבים שהייתה שגויה, ולא ההנחה. הפיזיקה הקלאסית ספרה את הרטטים של האור וטעתה מאוד בקרינה של גוף חם. עם מצבים קוונטיים נתנה אותה הנחה את התשובה הנכונה." },
      ],
    },
  ],
  formulas: [
    { tex: "p_i = \\frac{1}{\\Omega}", text: { en: "The postulate in symbols. If Ω microstates are open to an isolated system in equilibrium, each has the probability one over Ω.", he: "ההנחה בסמלים. אם Ω מיקרו־מצבים פתוחים בפני מערכת מבודדת בשיווי משקל, לכל אחד ההסתברות אחד חלקי Ω." }, topic: COUNTING },
    { tex: "P(\\text{macrostate}) = \\frac{\\Omega(\\text{macrostate})}{\\Omega_{\\text{all}}}", text: { en: "The probability of a macrostate is its share of all the microstates.", he: "ההסתברות של מאקרו־מצב היא חלקו מכלל המיקרו־מצבים." }, topic: COUNTING },
    { tex: "p_i = \\frac{e^{-E_i/k_BT}}{Z}", text: { en: "What becomes of it for a small system that exchanges energy with large surroundings at the temperature T. Microstates of higher energy E are rarer. Z makes the probabilities add up to one.", he: "מה שנעשה ממנה במערכת קטנה שמחליפה אנרגיה עם סביבה גדולה בטמפרטורה T. מיקרו־מצבים עם אנרגיה E גבוהה יותר נדירים יותר. Z דואג שסכום ההסתברויות יהיה אחד." }, topic: PARTITION },
  ],
  table: {
    title: { en: "The postulate put to the test", he: "ההנחה עומדת במבחן" },
    intro: { en: "Results of counting equally likely microstates, and measured values, in J/K for one mole. The first three are heat capacities.", he: "תוצאות של ספירת מיקרו־מצבים סבירים באותה מידה, וערכים מדודים, ב־⁦J/K⁩ למול אחד. שלושת הראשונים הם קיבולי חום." },
    header: [
      { en: "Quantity", he: "גודל" },
      { en: "From counting", he: "מתוך ספירה" },
      { en: "Measured", he: "נמדד" },
    ],
    rows: [
      [{ en: "Argon gas, constant volume", he: "גז ארגון, נפח קבוע" }, { en: "12.47 (three directions of motion)", he: "12.47 (שלושה כיווני תנועה)" }, "12.47"],
      [{ en: "Nitrogen gas, constant volume", he: "גז חנקן, נפח קבוע" }, { en: "20.79 (motion and turning)", he: "20.79 (תנועה וסיבוב)" }, "20.8"],
      [{ en: "Copper at 25 °C", he: "נחושת ב־⁦25 °C⁩" }, { en: "24.9 (classical vibrations)", he: "24.9 (רטט קלאסי)" }, "24.5"],
      [{ en: "Ice near absolute zero, entropy", he: "קרח ליד האפס המוחלט, אנטרופיה" }, { en: "3.37 (places of the hydrogen atoms)", he: "3.37 (המקומות של אטומי המימן)" }, { en: "about 3.4", he: "בערך 3.4" }],
    ],
  },
  timeline: [
    { year: "1868", title: { en: "Probability for a whole gas", he: "הסתברות לגז שלם" }, text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] speaks of the probability of a state of the whole gas and takes it to be the share of time spent there.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מדבר על ההסתברות של מצב של הגז כולו, ורואה בה את החלק מהזמן שעובר במצב הזה." } },
    { year: "1902", title: { en: "Gibbs names the ensemble", he: "גיבס נותן שם לצבר" }, text: { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] studies imagined copies of a system that all have the same energy, evenly spread, and calls the collection microcanonical.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] חוקר עותקים מדומיינים של מערכת שלכולם אותה אנרגיה, מפוזרים באופן אחיד, וקורא לאוסף מיקרו־קנוני." } },
    { year: "1911–1913", title: { en: "The hypothesis fails as stated", he: "ההשערה נכשלת כפי שנוסחה" }, text: { en: "Paul and Tatiana Ehrenfest doubt that a system can pass through every state of its energy. Rosenthal and Plancherel then prove that it cannot.", he: "פאול וטטיאנה ארנפסט מטילים ספק בכך שמערכת יכולה לעבור בכל מצב של האנרגיה שלה. אחר כך מוכיחים רוזנטל ופלאנשרל שהיא לא יכולה." } },
    { year: "1931", title: { en: "The ergodic theorem", he: "המשפט הארגודי" }, text: { en: "George David Birkhoff proves a theorem on averages over long times. It gives the weaker idea of an ergodic system a firm footing.", he: "ג׳ורג׳ דייוויד בירקהוף מוכיח משפט על ממוצעים לאורך זמן רב. הוא נותן לרעיון החלש יותר של מערכת ארגודית בסיס מוצק." } },
    { year: "1938", title: { en: "Openly a postulate", he: "בגלוי הנחה" }, text: { en: "Richard Tolman builds his textbook on the \"fundamental hypothesis\" of equal a priori probabilities, and says that only its results can justify it.", he: "ריצ׳רד טולמן בונה את ספר הלימוד שלו על ״ההשערה היסודית״ של הסתברויות שוות אפריורי, ואומר שרק התוצאות שלה יכולות להצדיק אותה." } },
    { year: "1953", title: { en: "A model that will not mix", he: "מודל שלא רוצה להתערבב" }, text: { en: "Enrico Fermi, John Pasta, Stanislaw Ulam and Mary Tsingou let a computer follow a chain of masses and springs. They expect the energy to spread over all its ways to vibrate. Most of it comes back to where it began.", he: "אנריקו פרמי, ג׳ון פסטה, סטניסלב אולם ומרי צינגו נותנים למחשב לעקוב אחרי שרשרת של מסות וקפיצים. הם מצפים שהאנרגיה תתפזר על כל דרכי הרטט שלה. רובה חוזרת למקום שבו התחילה." } },
  ],
  questions: [
    { question: { en: "What is the fundamental postulate of statistical mechanics?", he: "מהי הנחת היסוד של המכניקה הסטטיסטית?" }, answer: { en: "That an isolated system in equilibrium is equally likely to be in any of its accessible microstates.", he: "שמערכת מבודדת בשיווי משקל יכולה להימצא, באותה סבירות, בכל אחד מהמיקרו־מצבים הנגישים לה." } },
    { question: { en: "Has the fundamental postulate been proved?", he: "האם הנחת היסוד הוכחה?" }, answer: { en: "Not for matter in general. For a model gas of hard balls a proof exists that it is ergodic, which is a step towards it. In physics it is accepted because its predictions agree with measurements.", he: "לא לחומר באופן כללי. לגז לדוגמה של כדורים קשים יש הוכחה שהוא ארגודי, וזה צעד לקראתה. בפיזיקה מקבלים אותה כי התחזיות שלה מתאימות למדידות." } },
    { question: { en: "Why are all microstates equally probable?", he: "למה כל המיקרו־מצבים סבירים באותה מידה?" }, answer: { en: "Nobody has a complete reason. The laws of motion keep an even spread even, and nothing in them prefers one microstate of the same energy to another. That makes the assumption natural, and experiment supports it.", he: "לאיש אין סיבה מלאה. חוקי התנועה שומרים על פיזור אחיד כפי שהוא, ואין בהם שום דבר שמעדיף מיקרו־מצב אחד על אחר באותה אנרגיה. זה הופך את ההנחה לטבעית, והניסוי תומך בה." } },
    { question: { en: "Does it hold for a system at constant temperature?", he: "האם היא תקפה למערכת בטמפרטורה קבועה?" }, answer: { en: "Not for the system alone, because it exchanges energy with its surroundings and favours microstates of low energy. It holds for the system and its surroundings together.", he: "לא למערכת לבדה, כי היא מחליפה אנרגיה עם סביבתה ומעדיפה מיקרו־מצבים של אנרגיה נמוכה. היא תקפה למערכת ולסביבתה יחד." } },
    { question: { en: "What does the ergodic hypothesis have to do with it?", he: "מה הקשר של ההשערה הארגודית אליה?" }, answer: { en: "It was meant as the reason. If a system spends equal times in equal parts of its microstates, chances can be read as shares of time. Many systems are not ergodic, and even for those that are, the time needed is far too long to explain what we see in a laboratory.", he: "היא נועדה להיות הסיבה. אם מערכת מבלה זמנים שווים בחלקים שווים של המיקרו־מצבים שלה, אפשר לקרוא סיכויים כחלקים של זמן. מערכות רבות אינן ארגודיות, וגם באלה שכן הזמן הדרוש ארוך מכדי להסביר את מה שרואים במעבדה." } },
  ],
  related: ["microstate", "macrostate", "multiplicity", "microcanonical-ensemble", "ensemble", "boltzmann-distribution", "thermal-equilibrium"],
  links: [
    { url: "https://archive.org/details/ThePrinciplesOfStatisticalMechanicsTolmanOxfordAtTheClarendonPress1938", label: { en: "Tolman, The Principles of Statistical Mechanics (1938), section 23", he: "טולמן, עקרונות המכניקה הסטטיסטית (1938), סעיף 23, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Boltzmann's work: the ergodic hypothesis and its critics", he: "עבודתו של בולצמן: ההשערה הארגודית ומבקריה, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Philosophy of statistical mechanics: what ergodicity can and cannot explain", he: "הפילוסופיה של המכניקה הסטטיסטית: מה ארגודיות יכולה להסביר ומה לא, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://plato.stanford.edu/entries/ergodic-hierarchy/", label: { en: "The ergodic hierarchy: what has been proved for hard balls", he: "ההיררכיה הארגודית: מה הוכח לכדורים קשים, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://www.mdpi.com/1099-4300/17/4/1971", label: { en: "Sharp and Matschinsky, translation of Boltzmann's paper of 1877: the game of Lotto", he: "שארפ ומצ׳ינסקי, תרגום המאמר של בולצמן מ־1877: משחק הלוטו, באנגלית" }, publisher: "Entropy" },
    { url: "https://archive.org/details/elementaryprinci00gibbrich", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902)", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Fermi%E2%80%93Pasta%E2%80%93Ulam%E2%80%93Tsingou_problem", label: { en: "The Fermi–Pasta–Ulam–Tsingou problem", he: "בעיית פרמי–פסטה–אולם–צינגו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities", label: { en: "Measured heat capacities of argon, nitrogen and copper", he: "קיבולי חום מדודים של ארגון, חנקן ונחושת" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Ice_Ih", label: { en: "The entropy left in ice", he: "האנטרופיה שנשארת בקרח" }, publisher: "Wikipedia" },
  ],
};
