import type { TermArticle } from "./types";

const STATES = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const ensemble: TermArticle = {
  seo: {
    title: { en: "Ensemble in Statistical Mechanics: Meaning and Types", he: "צבר במכניקה סטטיסטית: המשמעות והסוגים" },
    description: { en: "An ensemble is a great many imagined copies of one system, each in its own microstate. How averages over it work, and the three main kinds compared.", he: "צבר הוא המון עותקים מדומיינים של מערכת אחת, כל אחד במיקרו־מצב משלו. איך ממצעים עליו, ומה ההבדל בין שלושת הסוגים העיקריים." },
  },
  definition: [
    { en: "An ensemble is a great number of imagined copies of one system, all prepared in the same way, each in a [[term:microstate|microstate]] of its own. To predict what a measurement will give, statistical mechanics takes the average over all the copies.", he: "צבר הוא מספר עצום של עותקים מדומיינים של מערכת אחת, שכולם הוכנו באותה דרך וכל אחד מהם נמצא ב[[term:microstate|מיקרו־מצב]] משלו. כדי לחזות מה תיתן מדידה, המכניקה הסטטיסטית לוקחת את הממוצע על כל העותקים." },
    { en: "The copies are needed because we know so little. A thermometer and a pressure gauge tell us nothing about where each molecule of a gas is. Many microstates fit the readings, and the ensemble is the collection of all of them, each with its probability. Every member is a complete system, not one molecule, and the copies take no notice of each other.", he: "העותקים נחוצים כי אנחנו יודעים כל כך מעט. מד־חום ומד לחץ לא מגלים לנו דבר על מקומה של כל מולקולה בגז. מיקרו־מצבים רבים מתאימים לקריאות שלהם, והצבר הוא האוסף של כולם, כל אחד עם ההסתברות שלו. כל חבר בצבר הוא מערכת שלמה, לא מולקולה אחת, והעותקים לא משפיעים זה על זה." },
    {
      scene: "EnsembleCopiesScene",
      caption: { en: "Many copies of one box, photographed at once. Each holds eight molecules. One curve is the mean over all the copies at each instant, the thicker one the mean over time of the marked copy alone. Both come to four molecules in the first half. Close the middle walls, and the marked copy keeps the number it began with for ever.", he: "עותקים רבים של תיבה אחת, מצולמים באותו רגע. בכל אחת שמונה מולקולות. עקומה אחת היא הממוצע על כל העותקים בכל רגע, והעבה יותר היא הממוצע בזמן של העותק המסומן לבדו. שתיהן מגיעות לארבע מולקולות בחצי הראשון. סגרו את הקירות האמצעיים, והעותק המסומן ישמור לתמיד על המספר שהתחיל בו." },
    },
    { en: "The word is French for \"together\". In physics it was brought in by [[person:josiah-willard-gibbs|Josiah Willard Gibbs]] in 1902, for an idea that [[person:ludwig-boltzmann|Boltzmann]] and [[person:james-clerk-maxwell|Maxwell]] had used before him.", he: "השם הלועזי, ⁦ensemble⁩, הוא המילה הצרפתית ל״יחד״. לפיזיקה הכניס אותו [[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] ב־1902, לרעיון ש[[person:ludwig-boltzmann|בולצמן]] ו[[person:james-clerk-maxwell|מקסוול]] השתמשו בו לפניו." },
  ],
  sections: [
    {
      title: { en: "Taking an average over the copies", he: "ממצעים על העותקים" },
      blocks: [
        { en: "Take a box with eight molecules and ask how many are in its first half. Each molecule is in one half or the other, so there are $2^8 = 256$ arrangements, and all are equally likely. In 70 of them, 27%, four molecules are in the first half. In one of them all eight are.", he: "קחו תיבה עם שמונה מולקולות ושאלו כמה מהן בחצי הראשון שלה. כל מולקולה נמצאת בחצי אחד או באחר, ולכן יש $2^8 = 256$ סידורים, וכולם סבירים באותה מידה. ב־70 מהם, 27%, יש ארבע מולקולות בחצי הראשון. באחד מהם נמצאות שם כל השמונה." },
        { en: "The ensemble has every arrangement in it. Add up the number in the first half over all 256 and divide by 256: the mean is 4. The same recipe works for any quantity. Multiply its value in each microstate by the probability of that microstate, and add. For a real gas the sum has far too many terms to write down, but it can often be worked out all the same.", he: "בצבר נמצאים כל הסידורים. חברו את המספרים שבחצי הראשון בכל ה־256 וחלקו ב־256: הממוצע הוא 4. אותו מתכון מתאים לכל גודל. כופלים את ערכו בכל מיקרו־מצב בהסתברות של אותו מיקרו־מצב, ומחברים. לגז אמיתי יש בסכום הזה הרבה יותר מדי איברים מכדי לרשום אותם, ובכל זאת אפשר לעתים קרובות לחשב אותו." },
        { en: "The ensemble gives more than the mean. It also says how far a single system is likely to stray from it, its [[term:fluctuation|fluctuations]]. For eight molecules the typical distance is 1.4 molecules, more than a third of the mean. For $10^{23}$ it is about 3 parts in a million million.", he: "הצבר נותן יותר מהממוצע. הוא אומר גם כמה מערכת בודדת צפויה לסטות ממנו, כלומר מהן ה[[term:fluctuation|תנודות]] שלה. בשמונה מולקולות הסטייה האופיינית היא 1.4 מולקולות, יותר משליש מהממוצע. ב־$10^{23}$ היא בערך 3 חלקים במיליון מיליון." },
        {
          scene: "TwoBoxGasScene",
          caption: { en: "The share of the copies that has each number in the first half. Every bar counts independent arrangements of the gas, so the heap of bars is a sample of the ensemble. The curve is the exact result. With 20 molecules the copies differ widely. Choose 500 and nearly all of them agree.", he: "החלק מהעותקים שיש לו כל מספר בחצי הראשון. כל עמודה סופרת סידורים בלתי תלויים של הגז, ולכן ערמת העמודות היא מדגם מהצבר. העקומה היא התוצאה המדויקת. עם 20 מולקולות העותקים שונים מאוד זה מזה. בחרו 500, וכמעט כולם מסכימים." },
        },
      ],
    },
    {
      title: { en: "Many copies, or one copy for a long time?", he: "עותקים רבים, או עותק אחד לאורך זמן?" },
      blocks: [
        { en: "A real gauge is attached to one gas, not to many. It takes time to respond, so what it shows is an average over time. Why should the average over imagined copies be the same number?", he: "מד אמיתי מחובר לגז אחד, לא להרבה גזים. לוקח לו זמן להגיב, ולכן מה שהוא מראה הוא ממוצע בזמן. למה שהממוצע על עותקים מדומיינים יהיה אותו מספר?" },
        { en: "One answer is that the system wanders through all its microstates, and spends the same time in each. A system whose averages over time and over the ensemble agree is called *ergodic*. In the first figure the open boxes are ergodic. With the walls closed they are not: a copy that starts with six molecules in its first half shows six for ever, while the mean over the copies stays near four.", he: "תשובה אחת היא שהמערכת נודדת בין כל המיקרו־מצבים שלה, ומבלה אותו זמן בכל אחד. מערכת שהממוצע שלה בזמן והממוצע על הצבר שווים נקראת *ארגודית*. באיור הראשון התיבות הפתוחות ארגודיות. כשהקירות סגורים הן לא: עותק שמתחיל עם שש מולקולות בחצי הראשון מראה שש לתמיד, בזמן שהממוצע על העותקים נשאר קרוב לארבע." },
        { en: "Mathematicians have shown what a motion must be like for the two to agree. [[person:ludwig-boltzmann|Boltzmann]] hoped that a gas would pass through every state that has its energy. Strictly that is impossible, as was proved in 1913. To show that a given real system comes near enough to it is hard, and some do not. In 1953 a chain of 'atoms' joined by slightly uneven springs was put on one of the first computers. It was expected to spread its energy over all its ways of vibrating, and it kept coming back almost to its start.", he: "מתמטיקאים הראו איזו תנועה נדרשת כדי ששני הממוצעים יהיו שווים. [[person:ludwig-boltzmann|בולצמן]] קיווה שגז יעבור בכל מצב שיש לו האנרגיה שלו. במובן המדויק זה בלתי אפשרי, כפי שהוכח ב־1913. קשה להראות שמערכת אמיתית מסוימת מתקרבת לכך במידה מספקת, ויש מערכות שלא. ב־1953 הריצו באחד המחשבים הראשונים שרשרת של ״אטומים״ מחוברים בקפיצים שאינם לגמרי אחידים. ציפו שהאנרגיה שלה תתפזר על כל דרכי הרטט שלה, והיא חזרה שוב ושוב כמעט אל נקודת ההתחלה." },
        { en: "There is also a plainer reason, and for large bodies it is the stronger one. A mole of gas could never visit all its microstates in the age of the universe. It does not have to. Almost all of them look alike to a gauge, so nearly any one of them gives the ensemble's average.", he: "יש גם סיבה פשוטה יותר, ובגופים גדולים היא החזקה מהשתיים. מול של גז לא יכול היה לבקר בכל המיקרו־מצבים שלו בכל גיל היקום. הוא גם לא צריך. כמעט כולם נראים אותו דבר למכשיר המדידה, ולכן כמעט כל אחד מהם נותן את הממוצע של הצבר." },
      ],
    },
    {
      title: { en: "Which copies belong", he: "אילו עותקים שייכים לצבר" },
      blocks: [
        { en: "The ensemble has to match what is held fixed. If the system is closed off from everything, all copies have the same energy, and every microstate counts the same. That is the [[term:microcanonical-ensemble|microcanonical ensemble]]. If it stands in contact with surroundings at a fixed temperature, the copies differ in energy and are weighted accordingly: the [[term:canonical-ensemble|canonical ensemble]]. If it can exchange matter as well, it is the [[term:grand-canonical-ensemble|grand canonical ensemble]].", he: "הצבר צריך להתאים למה שמוחזק קבוע. אם המערכת סגורה בפני הכול, לכל העותקים אותה אנרגיה, וכל מיקרו־מצב נחשב באותה מידה. זה [[term:microcanonical-ensemble|הצבר המיקרו־קנוני]]. אם היא במגע עם סביבה בטמפרטורה קבועה, האנרגיה שונה מעותק לעותק, ולכל עותק ניתן משקל בהתאם: [[term:canonical-ensemble|הצבר הקנוני]]. אם היא יכולה להחליף גם חומר, זה [[term:grand-canonical-ensemble|הצבר הגרנד־קנוני]]." },
        { en: "For a litre of gas the three give the same pressure, the same entropy and the same heat capacity. The energy of a large body in contact with its surroundings hardly fluctuates, so it might as well be fixed. One then picks the ensemble that makes the sum easiest, which is usually the canonical one. The [[/thermodynamics/the-partition-function|topic on the partition function]] shows how. The choice does matter for a few molecules, and for systems held together by gravity.", he: "לליטר של גז שלושתם נותנים אותו לחץ, אותה אנטרופיה ואותו קיבול חום. האנרגיה של גוף גדול שבמגע עם סביבתו כמעט לא מתנודדת, ולכן אפשר היה גם לקבוע אותה. בוחרים אז את הצבר שבו הסכום הכי קל לחישוב, ובדרך כלל זה הקנוני. [[/thermodynamics/the-partition-function|העמוד על פונקציית החלוקה]] מראה איך. הבחירה כן חשובה כשיש רק כמה מולקולות, ובמערכות שהכבידה מחזיקה אותן יחד." },
      ],
    },
    {
      title: { en: "Ensembles of the weather", he: "צברים של מזג אוויר" },
      blocks: [
        { en: "The idea has spread far beyond gases. A weather service does not know the present state of the air exactly, so it does not trust a single calculation. The European centre in Reading runs its model from one best estimate and fifty slightly altered ones. If 35 of the 50 bring rain to a town, the chance of rain is put at about 70%. When all the forecasts stay together, the weather is easy to predict. When they fan out, it is not.", he: "הרעיון התפשט הרחק מעבר לגזים. שירות מטאורולוגי לא יודע בדיוק מה מצב האוויר ברגע זה, ולכן הוא לא סומך על חישוב אחד. המרכז האירופי ברדינג מריץ את המודל שלו מהערכה אחת מיטבית ומחמישים גרסאות שלה ששונו מעט. אם 35 מתוך ה־50 מביאות גשם לעיר מסוימת, הסיכוי לגשם נקבע בערך 70%. כשכל התחזיות נשארות צמודות זו לזו, קל לחזות את מזג האוויר. כשהן נפרשות כמניפה, קשה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\langle A\\rangle = \\sum_i p_i\\,A_i",
      text: { en: "The ensemble average of any quantity A: its value in each microstate i, times the probability of that microstate, added up.", he: "הממוצע על הצבר של גודל כלשהו A: ערכו בכל מיקרו־מצב i, כפול ההסתברות של אותו מיקרו־מצב, והכול מחובר." },
      topic: PARTITION,
    },
    {
      tex: "\\langle A\\rangle \\approx \\frac{1}{M}\\sum_{j=1}^{M} A_j",
      text: { en: "The same average from a sample of M copies. It gets better slowly: four times the copies halve the error.", he: "אותו ממוצע מתוך מדגם של M עותקים. הוא משתפר לאט: פי ארבעה עותקים מקטינים את השגיאה פי שניים." },
      topic: STATES,
    },
    {
      tex: "\\bar A = \\lim_{\\tau\\to\\infty}\\frac{1}{\\tau}\\int_0^{\\tau} A(t)\\,dt",
      text: { en: "The average over time of one system. For an ergodic system it equals the ensemble average.", he: "הממוצע בזמן של מערכת אחת. במערכת ארגודית הוא שווה לממוצע על הצבר." },
      topic: STATES,
    },
    {
      tex: "\\frac{\\sigma}{\\langle k\\rangle} = \\frac{1}{\\sqrt N}",
      text: { en: "How much the copies differ: the spread of the number of molecules in one half of a box, compared with its mean, for N molecules.", he: "כמה העותקים שונים זה מזה: סטיית התקן של מספר המולקולות בחצי אחד של תיבה, ביחס לממוצע, כשיש N מולקולות." },
      topic: STATES,
    },
  ],
  table: {
    title: { en: "Three ensembles compared", he: "שלושת הצברים זה מול זה" },
    intro: { en: "What is the same in all copies, and what differs from copy to copy. V is the volume and N the number of particles.", he: "מה זהה בכל העותקים, ומה משתנה מעותק לעותק. V הוא הנפח ו־N מספר החלקיקים." },
    header: [{ en: "Ensemble", he: "הצבר" }, { en: "The same in every copy", he: "זהה בכל עותק" }, { en: "Differs between copies", he: "שונה בין עותקים" }, { en: "Weight of a microstate", he: "המשקל של מיקרו־מצב" }, { en: "Example", he: "דוגמה" }],
    rows: [
      [{ en: "Microcanonical", he: "מיקרו־קנוני" }, { en: "energy, V, N", he: "אנרגיה, V, N" }, { en: "nothing that is held fixed", he: "שום דבר ממה שמוחזק קבוע" }, { en: "the same for all", he: "זהה לכולם" }, { en: "a gas in a perfectly closed flask", he: "גז בבקבוק סגור לחלוטין" }],
      [{ en: "Canonical", he: "קנוני" }, { en: "temperature, V, N", he: "טמפרטורה, V, N" }, { en: "energy", he: "אנרגיה" }, { en: "falls exponentially with energy", he: "יורד מעריכית עם האנרגיה" }, { en: "a crystal in a bath of liquid helium", he: "גביש באמבט של הליום נוזלי" }],
      [{ en: "Grand canonical", he: "גרנד־קנוני" }, { en: "temperature, V, chemical potential", he: "טמפרטורה, V, פוטנציאל כימי" }, { en: "energy and N", he: "אנרגיה ו־N" }, { en: "depends on energy and N", he: "תלוי באנרגיה וב־N" }, { en: "the air in one cubic centimetre of a room", he: "האוויר בסנטימטר מעוקב אחד של חדר" }],
    ],
  },
  timeline: [
    {
      year: "1871",
      title: { en: "An average over states", he: "ממוצע על מצבים" },
      text: { en: "[[person:ludwig-boltzmann|Boltzmann]] mostly thinks of the time a system spends in a state. In one paper of this year he takes an average over many systems instead.", he: "[[person:ludwig-boltzmann|בולצמן]] חושב בדרך כלל על הזמן שמערכת מבלה במצב. במאמר אחד מאותה שנה הוא לוקח במקום זה ממוצע על מערכות רבות." },
    },
    {
      year: "1879",
      title: { en: "Maxwell states his preference", he: "מקסוול מסביר מה הוא מעדיף" },
      text: { en: "[[person:james-clerk-maxwell|Maxwell]] finds it convenient \"instead of considering one system of material particles, to consider a large number of systems similar to each other in all respects except in the initial circumstances of the motion\".", he: "[[person:james-clerk-maxwell|מקסוול]] כותב שנוח לו ״במקום לבחון מערכת אחת של חלקיקי חומר, לבחון מספר גדול של מערכות הדומות זו לזו מכל בחינה, מלבד התנאים ההתחלתיים של התנועה״." },
    },
    {
      year: "1884",
      title: { en: "Boltzmann's own names", he: "השמות של בולצמן עצמו" },
      text: { en: "Boltzmann studies such collections in general and calls them monodes. Two of them, the ergode and the holode, are today's microcanonical and canonical ensembles.", he: "בולצמן חוקר אוספים כאלה באופן כללי וקורא להם מונודות. שניים מהם, הארגודה וההולודה, הם הצבר המיקרו־קנוני והצבר הקנוני של היום." },
    },
    {
      year: "1902",
      title: { en: "Gibbs writes the book", he: "גיבס כותב את הספר" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] builds all of statistical mechanics on ensembles. \"We may imagine a great number of systems of the same nature,\" he writes, \"but differing in the configurations and velocities which they have at a given instant\".", he: "[[person:josiah-willard-gibbs|גיבס]] בונה את כל המכניקה הסטטיסטית על צברים. ״אנחנו יכולים לדמיין מספר גדול של מערכות מאותו טבע״, הוא כותב, ״אבל שונות בתצורות ובמהירויות שיש להן ברגע נתון״." },
    },
    {
      year: "1931",
      title: { en: "The ergodic theorem", he: "המשפט הארגודי" },
      text: { en: "George David Birkhoff proves that averages over a long time exist for almost every motion of a wide class, and when they equal the average over all states. John von Neumann proves a related theorem.", he: "ג׳ורג׳ דייוויד בירקהוף מוכיח שכמעט לכל תנועה ממחלקה רחבה יש ממוצעים לאורך זמן רב, ומתי הם שווים לממוצע על כל המצבים. ג׳ון פון נוימן מוכיח משפט קרוב." },
    },
    {
      year: "1953",
      title: { en: "A chain that would not settle", he: "שרשרת שלא נרגעה" },
      text: { en: "At Los Alamos Enrico Fermi, John Pasta, Stanislaw Ulam and Mary Tsingou follow a chain of masses on a computer. It does not behave ergodically, against all expectation.", he: "בלוס אלמוס עוקבים אנריקו פרמי, ג׳ון פסטה, סטניסלב אולם ומרי צינגו במחשב אחר שרשרת של מסות. בניגוד לכל הציפיות, היא לא מתנהגת באופן ארגודי." },
    },
    {
      year: "1992",
      title: { en: "Forecasts by the dozen", he: "תחזיות בעשרות" },
      text: { en: "The European Centre for Medium-Range Weather Forecasts begins to make its predictions with an ensemble of runs.", he: "המרכז האירופי לתחזיות מזג אוויר לטווח בינוני מתחיל להכין את התחזיות שלו מצבר של הרצות." },
    },
  ],
  questions: [
    {
      question: { en: "What is an ensemble in simple terms?", he: "מהו צבר, במילים פשוטות?" },
      answer: { en: "Many imagined copies of the same system, each in a different exact state that fits what we know. The average over the copies is the prediction for the real one.", he: "הרבה עותקים מדומיינים של אותה מערכת, כל אחד במצב מדויק אחר שמתאים למה שאנחנו יודעים. הממוצע על העותקים הוא התחזית למערכת האמיתית." },
    },
    {
      question: { en: "What are the three types of ensemble?", he: "מהם שלושת סוגי הצברים?" },
      answer: { en: "Microcanonical, with fixed energy; canonical, with fixed temperature; and grand canonical, where matter can come and go too. For large systems they give the same results.", he: "מיקרו־קנוני, עם אנרגיה קבועה; קנוני, עם טמפרטורה קבועה; וגרנד־קנוני, שבו גם חומר יכול להיכנס ולצאת. במערכות גדולות הם נותנים אותן תוצאות." },
    },
    {
      question: { en: "Is an ensemble the same as a gas of many molecules?", he: "האם צבר הוא אותו דבר כמו גז של מולקולות רבות?" },
      answer: { en: "No. Each member is a whole system, for example an entire flask of gas with all its molecules. The members do not touch or influence each other.", he: "לא. כל חבר בצבר הוא מערכת שלמה, למשל בקבוק שלם של גז על כל המולקולות שבו. החברים לא נוגעים זה בזה ולא משפיעים זה על זה." },
    },
    {
      question: { en: "What is the difference between a time average and an ensemble average?", he: "מה ההבדל בין ממוצע בזמן לממוצע על הצבר?" },
      answer: { en: "A time average follows one system for a long time. An ensemble average looks at many copies at one instant. If the system is ergodic, the two are equal.", he: "ממוצע בזמן עוקב אחרי מערכת אחת לאורך זמן רב. ממוצע על הצבר מסתכל על הרבה עותקים ברגע אחד. אם המערכת ארגודית, השניים שווים." },
    },
    {
      question: { en: "Do the copies really exist?", he: "האם העותקים באמת קיימים?" },
      answer: { en: "No, they are a way to state probabilities. But an experiment that is repeated many times, or a computer that runs many copies, produces a real sample of an ensemble.", he: "לא, הם דרך לנסח הסתברויות. אבל ניסוי שחוזרים עליו פעמים רבות, או מחשב שמריץ הרבה עותקים, מפיק מדגם אמיתי מצבר." },
    },
  ],
  related: ["microcanonical-ensemble", "canonical-ensemble", "grand-canonical-ensemble", "microstate", "macrostate", "fundamental-postulate-of-statistical-mechanics", "fluctuation", "partition-function"],
  links: [
    { url: "https://archive.org/stream/elementaryprinci00gibbrich/elementaryprinci00gibbrich_djvu.txt", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902)", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/scientificpapers02maxwuoft/scientificpapers02maxwuoft_djvu.txt", label: { en: "Maxwell, On Boltzmann's Theorem (1879), in Scientific Papers, vol. II", he: "מקסוול, על המשפט של בולצמן (1879), בתוך כתבים מדעיים, כרך ב׳, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Boltzmann's Work in Statistical Physics: averages, the ergodic hypothesis and its limits", he: "עבודתו של בולצמן בפיזיקה סטטיסטית: ממוצעים, ההשערה הארגודית וגבולותיה, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://arxiv.org/pdf/1604.04239", label: { en: "Gallavotti, Ergodicity: a historical perspective (2016), with Boltzmann's paper of 1884", he: "גלבוטי, ארגודיות: מבט היסטורי (2016), עם המאמר של בולצמן מ־1884, באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Ergodic_theory", label: { en: "The ergodic theorems of Birkhoff and von Neumann", he: "המשפטים הארגודיים של בירקהוף ושל פון נוימן" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Fermi%E2%80%93Pasta%E2%80%93Ulam%E2%80%93Tsingou_problem", label: { en: "The Fermi–Pasta–Ulam–Tsingou problem", he: "בעיית פרמי–פסטה–אולם–צינגו" }, publisher: "Wikipedia" },
    { url: "https://www.ecmwf.int/en/research/modelling-and-prediction/quantifying-forecast-uncertainty", label: { en: "How forecast ensembles are made", he: "איך יוצרים צבר תחזיות" }, publisher: "ECMWF" },
  ],
};
