import type { TermArticle } from "./types";

const ARROW = { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" } as const;

export const poincareRecurrence: TermArticle = {
  seo: {
    title: { en: "Poincaré Recurrence: Theorem, Conditions, Waiting Times", he: "הישנות פואנקרה: המשפט, התנאים וזמני ההמתנה" },
    description: { en: "Poincaré recurrence theorem: a closed mechanical system returns close to almost any state it was in. When it holds, and how long you would have to wait.", he: "משפט ההישנות של פואנקרה: מערכת מכנית סגורה חוזרת קרוב כמעט לכל מצב שהייתה בו. מתי הוא תקף, וכמה זמן היה צריך לחכות." },
  },
  definition: [
    { en: "Poincaré recurrence is the return of a closed mechanical system to a state very close to one it was in before. [[person:henri-poincare|Henri Poincaré]] proved in 1890 that it must happen: shut in a limited space and left alone, a system comes back as near as you like to almost every state it starts from, and does so again and again.", he: "הישנות פואנקרה היא החזרה של מערכת מכנית סגורה למצב קרוב מאוד למצב שכבר הייתה בו. [[person:henri-poincare|אנרי פואנקרה]] הוכיח ב־1890 שזה חייב לקרות: מערכת שסגורה במרחב מוגבל והונחה לנפשה חוזרת, קרוב כרצונכם, כמעט לכל מצב שממנו התחילה, ועושה זאת שוב ושוב." },
    { en: "\"As near as you like\" has a price. The closer the return has to be, and the more parts there are that have to return together, the longer the wait. A few swinging pendulums are back in minutes. The air in a box would take a time beside which the age of the universe is nothing.", he: "ל״קרוב כרצונכם״ יש מחיר. ככל שהחזרה צריכה להיות קרובה יותר, וככל שיש יותר חלקים שצריכים לחזור יחד, ההמתנה ארוכה יותר. כמה מטוטלות מתנדנדות חוזרות בתוך דקות. לאוויר שבקופסה היה דרוש זמן שגיל היקום הוא כאין וכאפס לעומתו." },
    {
      scene: "ReturningHandsScene",
      caption: { en: "Hands that turn at different rates come back together. Their rates share no common beat, so they never line up exactly, but the longer you wait, the closer they have come. To have all of them within 10° of the start takes 7.5 turns on average with two hands, 78 with three and 914 with four.", he: "מחוגים שמסתובבים בקצבים שונים חוזרים להיפגש. לקצבים שלהם אין פעימה משותפת, ולכן הם אף פעם לא מתיישרים בדיוק, אבל ככל שמחכים יותר, כך הם כבר התקרבו יותר. כדי שכולם יהיו בתוך 10° מההתחלה דרושים בממוצע 7.5 סיבובים עם שני מחוגים, 78 עם שלושה ו־914 עם ארבעה." },
    },
    { en: "The theorem became famous as an objection to the [[term:second-law-of-thermodynamics|second law of thermodynamics]]. If the state returns, its [[term:entropy|entropy]] returns too, so entropy cannot rise for ever.", he: "המשפט התפרסם כהתנגדות ל[[term:second-law-of-thermodynamics|חוק השני של התרמודינמיקה]]. אם המצב חוזר, גם [[term:entropy|האנטרופיה]] שלו חוזרת, ולכן האנטרופיה לא יכולה לעלות לנצח." },
  ],
  sections: [
    {
      title: { en: "Why it has to come back", he: "למה היא חייבת לחזור" },
      blocks: [
        { en: "Picture every possible state of the system as a point in one large space, its [[term:phase-space|phase space]]. As time passes the point moves. Take a small blob of starting states around it and follow the whole blob. By [[term:liouvilles-theorem|Liouville's theorem]] the blob changes its shape but never its volume.", he: "דמיינו כל מצב אפשרי של המערכת כנקודה במרחב אחד גדול, [[term:phase-space|מרחב הפאזה]] שלה. ככל שהזמן עובר הנקודה נעה. קחו כתם קטן של מצבי התחלה סביבה, ועקבו אחרי הכתם כולו. לפי [[term:liouvilles-theorem|משפט ליוביל]] הכתם משנה את צורתו, אבל אף פעם לא את נפחו." },
        { en: "Look at it once a second. If it never again touched the place where it began, no two of its pictures could overlap, for two overlapping pictures could be run back until one of them lay on the start. So each second would use up fresh volume of the same size. But the room is limited, and sooner or later it is full. The blob must meet its starting place again.", he: "הסתכלו עליו פעם בשנייה. אילו לא היה נוגע שוב לעולם במקום שבו התחיל, אף שתיים מהתמונות שלו לא היו יכולות לחפוף, כי שתי תמונות חופפות אפשר להריץ לאחור עד שאחת מהן מונחת על ההתחלה. לכן כל שנייה הייתה מנצלת נפח חדש באותו גודל. אבל המקום מוגבל, ובמוקדם או במאוחר הוא מתמלא. הכתם חייב לפגוש שוב את מקום ההתחלה שלו." },
        { en: "A little more care shows that only a negligible part of the blob can stay away for ever, a part of volume zero. That is what \"almost every\" means. Exceptions exist, but a state picked at random is not one of them.", he: "אם מדייקים עוד מעט, רואים שרק חלק זניח של הכתם יכול להישאר רחוק לנצח, חלק שנפחו אפס. זה הפירוש של ״כמעט כל״. יש יוצאים מן הכלל, אבל מצב שנבחר באקראי אינו אחד מהם." },
      ],
    },
    {
      title: { en: "How long is the wait?", he: "כמה זמן מחכים?" },
      blocks: [
        { en: "In a system that visits all its states evenly the rule is simple: the average wait equals one divided by the share of the states you are waiting for. In 1907 Paul and Tatiana Ehrenfest proposed a toy that shows it. Numbered balls lie in two halves of a box, and at each step a number is drawn and that ball changes sides.", he: "במערכת שמבקרת בכל המצבים שלה באופן שווה הכלל פשוט: ההמתנה הממוצעת היא אחד חלקי החלק שתופסים המצבים שלהם מחכים. ב־1907 הציעו פאול וטטיאנה ארנפסט מודל צעצוע שמראה זאת. כדורים ממוספרים מונחים בשני חצאים של קופסה, ובכל צעד מגרילים מספר והכדור הזה עובר צד." },
        {
          scene: "EhrenfestUrnScene",
          caption: { en: "Balls that change sides by lot, until all are home again. With six balls the count stays near three, yet all six are back in the first half every 64 steps on average. Every further ball doubles the wait. With twelve it is 4096 steps, and this run of 4000 sees it only once.", he: "כדורים שעוברים צד לפי הגרלה, עד שכולם שוב בבית. עם שישה כדורים המספר נשאר קרוב לשלושה, ובכל זאת כל השישה חוזרים לחצי הראשון בממוצע פעם ב־64 צעדים. כל כדור נוסף מכפיל את ההמתנה. עם שנים־עשר היא 4096 צעדים, ובהרצה הזאת, בת 4000 צעדים, זה קורה רק פעם אחת." },
        },
        { en: "Doubling is what makes the difference. At one step a second ten balls come home every 17 minutes, and a hundred balls once in $4\\times10^{22}$ years. For the full return of the air in one cubic centimetre, [[person:ludwig-boltzmann|Boltzmann]] estimated in 1896 a number of seconds with about $10^{19}$ *digits*.", he: "ההכפלה היא שעושה את ההבדל. בקצב של צעד בשנייה עשרה כדורים חוזרים הביתה כל 17 דקות, ומאה כדורים פעם ב־$4\\times10^{22}$ שנים. לחזרה המלאה של האוויר שבסנטימטר מעוקב אחד אמד [[person:ludwig-boltzmann|בולצמן]] ב־1896 מספר שניות שיש בו בערך $10^{19}$ *ספרות*." },
      ],
    },
    {
      title: { en: "The quarrel with the second law", he: "הריב עם החוק השני" },
      blocks: [
        { en: "[[person:ernst-zermelo|Ernst Zermelo]], then an assistant of [[person:max-planck|Max Planck]] in Berlin, brought the theorem into thermodynamics in 1896. No quantity that depends on the state alone can grow for ever if the state comes back. So either the second law or the picture of gases as mechanical systems had to give way, he argued, and he left open which.", he: "[[person:ernst-zermelo|ארנסט צרמלו]], אז עוזר של [[person:max-planck|מקס פלאנק]] בברלין, הביא את המשפט לתרמודינמיקה ב־1896. שום גודל שתלוי רק במצב לא יכול לגדול לנצח אם המצב חוזר. לכן, טען, או החוק השני או התמונה של גזים כמערכות מכניות חייבים לפנות מקום, והוא השאיר פתוח מי מהם." },
        { en: "Boltzmann answered that the theorem was right and the conclusion wrong. A player whose dice never show a thousand ones in a row should not decide that they are loaded. He has simply not thrown them often enough. The second law tells us what will happen in any time that matters. On that ground recurrence and the law live together, and the law has become one of probability.", he: "בולצמן ענה שהמשפט נכון והמסקנה שגויה. שחקן שהקובייה שלו אף פעם לא מראה אלף אחדות ברצף לא צריך להחליט שהיא מזויפת. הוא פשוט לא הטיל אותה מספיק פעמים. החוק השני אומר לנו מה יקרה בכל זמן שיש לו חשיבות. על הבסיס הזה ההישנות והחוק חיים יחד, והחוק נעשה חוק של הסתברות." },
      ],
    },
    {
      title: { en: "When it does not apply", he: "מתי הוא לא חל" },
      blocks: [
        { en: "The room must be limited. A gas let out into empty space, or a comet that escapes from the Sun, need never return. And the system must keep its volume of states, which rules out friction: a pendulum that slows down in the air does not swing up again. Counted together with all the air around it, it is a closed system once more, with a far longer wait.", he: "המקום חייב להיות מוגבל. גז ששוחרר לחלל ריק, או שביט שנמלט מהשמש, לא חייבים לחזור לעולם. והמערכת חייבת לשמור על נפח המצבים שלה, וזה מוציא מכלל אפשרות חיכוך: מטוטלת שמאטה באוויר לא מתחילה שוב להתנדנד. כשסופרים אותה יחד עם כל האוויר שסביבה היא שוב מערכת סגורה, עם המתנה ארוכה בהרבה." },
        { en: "There is a quantum version as well. In 1957 P. Bocchieri and A. Loinger proved that an isolated system with separate [[term:energy-level|energy levels]] comes back as near as you like to its first state. In 2018 a group in Vienna saw a partial return in a cloud of thousands of ultracold atoms. They picked one property whose parts keep simple rhythms, so they did not have to wait for all the atoms.", he: "יש גם גרסה קוונטית. ב־1957 הוכיחו פ׳ בוקיירי וא׳ לוינגר שמערכת מבודדת עם [[term:energy-level|רמות אנרגיה]] נפרדות חוזרת, קרוב כרצונכם, למצבה הראשון. ב־2018 ראתה קבוצה בווינה חזרה חלקית בענן של אלפי אטומים קרים במיוחד. הם בחרו תכונה אחת שהחלקים שלה שומרים על קצבים פשוטים, ולכן לא היו צריכים לחכות לכל האטומים." },
        { en: "Whether recurrence says anything about the universe is doubtful. Space expands, and nobody knows whether the number of states open to it is limited. The [[/thermodynamics/the-arrow-of-time|topic on the arrow of time]] gives the numbers for a gas, and the [[/classical-mechanics/phase-space|topic on phase space]] explains the picture behind the proof.", he: "ספק אם ההישנות אומרת משהו על היקום. המרחב מתפשט, ואיש לא יודע אם מספר המצבים שפתוחים בפניו מוגבל. [[/thermodynamics/the-arrow-of-time|העמוד על חץ הזמן]] נותן את המספרים לגז, ו[[/classical-mechanics/phase-space|העמוד על מרחב הפאזה]] מסביר את התמונה שמאחורי ההוכחה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\bar t = \\frac{\\tau_0}{p}",
      text: { en: "Average wait for a state that takes up the share p of all states, for a system that moves on every τ₀ and visits all states evenly. It is due to Mark Kac, 1947.", he: "ההמתנה הממוצעת למצב שתופס את החלק p מכל המצבים, במערכת שעוברת הלאה כל ⁦τ₀⁩ ומבקרת בכל המצבים באופן שווה. הנוסחה היא של מארק קאץ, 1947." },
      topic: ARROW,
    },
    {
      tex: "\\bar t = 2^{N}\\,\\tau_0",
      text: { en: "The same for N molecules or balls that all have to be in one chosen half. Each further one doubles the wait.", he: "אותו דבר ל־N מולקולות או כדורים שכולם צריכים להיות בחצי אחד נבחר. כל אחד נוסף מכפיל את ההמתנה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
    },
    {
      tex: "t_{\\text{rec}} \\sim \\tau_0\\,e^{S/k_B}",
      text: { en: "A rough estimate for the full return of a large system with entropy S. It shows how the time grows, not its exact value.", he: "אומדן גס לחזרה המלאה של מערכת גדולה עם אנטרופיה S. הוא מראה איך הזמן גדל, לא את ערכו המדויק." },
      topic: ARROW,
    },
  ],
  table: {
    title: { en: "How long until all the molecules are in one half?", he: "כמה זמן עד שכל המולקולות בחצי אחד?" },
    intro: { en: "Average wait for N molecules of nitrogen at 300 K in a box 10 cm wide. A molecule crosses it in about 0.2 ms, which we take as the time between two tries. This is only a rough return: the molecules may be anywhere in that half.", he: "ההמתנה הממוצעת ל־N מולקולות חנקן ב־⁦300 K⁩ בקופסה ברוחב ⁦10 cm⁩. מולקולה חוצה אותה בערך ב־⁦0.2 ms⁩, וזה הזמן שלקחנו בין שני ניסיונות. זו רק חזרה גסה: המולקולות יכולות להיות בכל מקום באותו חצי." },
    header: [
      { en: "Molecules", he: "מולקולות" },
      { en: "One try in", he: "ניסיון אחד מתוך" },
      { en: "Average wait", he: "המתנה ממוצעת" },
    ],
    rows: [
      ["10", "1024", { en: "0.2 seconds", he: "0.2 שניות" }],
      ["20", { en: "1 million", he: "מיליון" }, { en: "4 minutes", he: "4 דקות" }],
      ["40", "10¹²", { en: "7 years", he: "7 שנים" }],
      ["60", "10¹⁸", { en: "8 million years", he: "8 מיליון שנים" }],
      ["100", "10³⁰", { en: "8 × 10¹⁸ years", he: "⁦8 × 10¹⁸⁩ שנים" }],
    ],
  },
  timeline: [
    { year: "1890", title: { en: "The theorem", he: "המשפט" }, text: { en: "Poincaré publishes it in his great paper on the motion of three bodies under gravity.", he: "פואנקרה מפרסם אותו במאמרו הגדול על התנועה של שלושה גופים תחת כבידה." } },
    { year: "1896", title: { en: "Zermelo's objection", he: "ההתנגדות של צרמלו" }, text: { en: "Zermelo turns the theorem against the mechanical explanation of the second law. Boltzmann replies in March.", he: "צרמלו מפנה את המשפט נגד ההסבר המכני של החוק השני. בולצמן עונה במרץ." } },
    { year: "1907", title: { en: "The Ehrenfests' balls", he: "הכדורים של בני הזוג ארנפסט" }, text: { en: "Paul and Tatiana Ehrenfest publish their toy model, in a paper about the two objections to Boltzmann.", he: "פאול וטטיאנה ארנפסט מפרסמים את מודל הצעצוע שלהם, במאמר על שתי ההתנגדויות לבולצמן." } },
    { year: "1919", title: { en: "A modern proof", he: "הוכחה מודרנית" }, text: { en: "Constantin Carathéodory proves the theorem with the new theory of measure.", he: "קונסטנטין קרתאודורי מוכיח את המשפט בעזרת תורת המידה החדשה." } },
    { year: "1947", title: { en: "The average wait", he: "ההמתנה הממוצעת" }, text: { en: "Mark Kac works out the mean time between returns, for the Ehrenfests' model as well.", he: "מארק קאץ מחשב את הזמן הממוצע בין חזרות, גם למודל של בני הזוג ארנפסט." } },
    { year: "1953", title: { en: "A surprise in the computer", he: "הפתעה במחשב" }, text: { en: "Enrico Fermi, John Pasta, Stanislaw Ulam and Mary Tsingou expect the energy of a vibrating chain to spread out. After a while nearly all of it is back where it began.", he: "אנריקו פרמי, ג׳ון פסטה, סטניסלב אולם ומרי צינגו מצפים שהאנרגיה של שרשרת רוטטת תתפזר. אחרי זמן מה כמעט כולה חזרה למקום שבו התחילה." } },
    { year: "1957", title: { en: "The quantum theorem", he: "המשפט הקוונטי" }, text: { en: "Bocchieri and Loinger prove a quantum version.", he: "בוקיירי ולוינגר מוכיחים גרסה קוונטית." } },
    { year: "2018", title: { en: "Seen with cold atoms", he: "נראית באטומים קרים" }, text: { en: "Bernhard Rauer and colleagues in Vienna report recurrences in a gas of thousands of atoms.", he: "ברנהרד ראואר ועמיתיו בווינה מדווחים על הישנויות בגז של אלפי אטומים." } },
  ],
  questions: [
    { question: { en: "What is the Poincaré recurrence theorem in simple words?", he: "מהו משפט ההישנות של פואנקרה במילים פשוטות?" }, answer: { en: "If something moves for ever in a limited space without friction, it has to come back close to where it has been. There is not enough room to do something new for ever.", he: "אם משהו נע לנצח במרחב מוגבל בלי חיכוך, הוא חייב לחזור קרוב למקום שכבר היה בו. אין מספיק מקום כדי לעשות משהו חדש לנצח." } },
    { question: { en: "Does it contradict the second law?", he: "האם הוא סותר את החוק השני?" }, answer: { en: "It contradicts the idea that entropy rises for ever without exception. It does not touch what we observe, because for anything we can see the wait is longer than any time that has passed or will matter.", he: "הוא סותר את הרעיון שהאנטרופיה עולה לנצח בלי יוצא מן הכלל. הוא לא נוגע במה שאנחנו רואים, כי לכל דבר שאפשר לראות ההמתנה ארוכה מכל זמן שעבר או שתהיה לו חשיבות." } },
    { question: { en: "Will the universe repeat itself?", he: "האם היקום יחזור על עצמו?" }, answer: { en: "Nobody knows. The theorem needs a closed system with a limited range of states. The universe expands, and it is not known whether that condition is met.", he: "איש לא יודע. המשפט דורש מערכת סגורה עם תחום מוגבל של מצבים. היקום מתפשט, ולא ידוע אם התנאי הזה מתקיים." } },
    { question: { en: "Does the system return exactly?", he: "האם המערכת חוזרת בדיוק?" }, answer: { en: "In general no. It comes as near as you like, but the nearer it has to be, the longer the wait. An exact return is the exception, as with a single pendulum without friction.", he: "בדרך כלל לא. היא מתקרבת כרצונכם, אבל ככל שהיא צריכה להתקרב יותר, ההמתנה ארוכה יותר. חזרה מדויקת היא היוצא מן הכלל, כמו במטוטלת אחת בלי חיכוך." } },
    { question: { en: "Why does milk never unmix from coffee, then?", he: "אז למה חלב אף פעם לא נפרד מהקפה?" }, answer: { en: "Because a cup holds more than 10²⁴ molecules. A return of just one hundred of them to one half of a box takes about 10¹⁹ years. For a cupful the number of years could not even be written down.", he: "כי בכוס יש יותר מ־⁦10²⁴⁩ מולקולות. חזרה של מאה מהן בלבד לחצי אחד של קופסה לוקחת בערך ⁦10¹⁹⁩ שנים. לכוס שלמה, את מספר השנים אפילו לא היה אפשר לרשום." } },
  ],
  related: ["phase-space", "liouvilles-theorem", "arrow-of-time", "loschmidt-paradox", "h-theorem", "fluctuation", "entropy", "chaos"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Poincar%C3%A9_recurrence_theorem", label: { en: "Poincaré recurrence theorem: statement, proof, conditions and the quantum version", he: "משפט ההישנות של פואנקרה: הניסוח, ההוכחה, התנאים והגרסה הקוונטית" }, publisher: "Wikipedia" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Uffink, Boltzmann's work in statistical physics, on Zermelo's objection", he: "אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית, על ההתנגדות של צרמלו" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://en.wikipedia.org/wiki/Ehrenfest_model", label: { en: "The Ehrenfest model and its waiting times", he: "מודל ארנפסט וזמני ההמתנה שלו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Kac%27s_lemma", label: { en: "Kac's lemma on the mean return time", he: "הלמה של קאץ על זמן החזרה הממוצע" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Fermi%E2%80%93Pasta%E2%80%93Ulam%E2%80%93Tsingou_problem", label: { en: "The Fermi–Pasta–Ulam–Tsingou problem", he: "בעיית פרמי–פסטה–אולם–צינגו" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/1705.08231", label: { en: "Rauer and others, Recurrences in an isolated quantum many-body system", he: "ראואר ואחרים, הישנויות במערכת קוונטית מבודדת של גופים רבים, באנגלית" }, publisher: "arXiv" },
  ],
};
