import type { TermArticle } from "./types";

const ARROW = { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" } as const;

export const loschmidtParadox: TermArticle = {
  seo: {
    title: { en: "Loschmidt's Paradox: Reverse Every Molecule", he: "פרדוקס לושמידט: להפוך כל מולקולה" },
    description: { en: "Loschmidt's paradox: if the laws of motion run both ways, how can entropy only rise? The objection of 1876, Boltzmann's answer, and echoes in the lab.", he: "אם חוקי התנועה פועלים בשני הכיוונים, איך האנטרופיה יכולה רק לעלות? ההתנגדות מ־1876, התשובה של בולצמן, והדים במעבדה." },
  },
  definition: [
    { en: "Loschmidt's paradox is a question about the [[term:second-law-of-thermodynamics|second law of thermodynamics]]. The laws that move molecules work equally well in both directions of time. How can they lead to a law that runs in one direction only, with [[term:entropy|entropy]] always rising?", he: "פרדוקס לושמידט הוא שאלה על [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]. החוקים שמזיזים מולקולות פועלים היטב באותה מידה בשני כיווני הזמן. איך הם יכולים להוביל לחוק שפועל רק בכיוון אחד, ושבו [[term:entropy|האנטרופיה]] תמיד עולה?" },
    { en: "[[person:josef-loschmidt|Josef Loschmidt]] made the question sharp in 1876. Let a gas spread out, and then turn the velocity of every molecule exactly round. Each goes back the way it came, collision by collision, and the gas gathers where it began. Its entropy falls, and no law of motion is broken.", he: "[[person:josef-loschmidt|יוזף לושמידט]] חידד את השאלה ב־1876. תנו לגז להתפשט, ואז הפכו בדיוק את המהירות של כל מולקולה. כל אחת חוזרת בדרך שבה באה, התנגשות אחר התנגשות, והגז נאסף במקום שבו התחיל. האנטרופיה שלו יורדת, ואף חוק תנועה לא הופר." },
    {
      scene: "LoschmidtReversalScene",
      caption: { en: "Loschmidt's question, put to 144 discs. They spread from the shaded corner, and at the marked moment every velocity is turned round. With no error the entropy falls back almost to zero. With an error of one part in a hundred it stays above half of its maximum, and the corner never fills again.", he: "השאלה של לושמידט, הפעם ל־144 דיסקיות. הן מתפשטות מהפינה המוצללת, וברגע המסומן כל המהירויות מתהפכות. בלי שגיאה האנטרופיה יורדת כמעט עד אפס. עם שגיאה של חלק אחד למאה היא נשארת מעל מחצית המקסימום שלה, והפינה לא מתמלאת שוב לעולם." },
    },
    { en: "The paradox does not show that the second law is wrong. It shows that the law cannot follow from the laws of motion alone. Something else must go in: a count of how many states there are of each kind, and the fact that things start out in special ones. The objection is also called the *reversibility paradox*.", he: "הפרדוקס לא מראה שהחוק השני שגוי. הוא מראה שהחוק לא יכול לנבוע מחוקי התנועה לבדם. משהו נוסף חייב להיכנס: ספירה של המצבים מכל סוג, והעובדה שדברים מתחילים במצבים מיוחדים. להתנגדות הזאת קוראים גם *פרדוקס ההפיכות*." },
  ],
  sections: [
    {
      title: { en: "What Loschmidt was aiming at", he: "למה לושמידט כיוון" },
      blocks: [
        { en: "Four years earlier his Vienna colleague [[person:ludwig-boltzmann|Ludwig Boltzmann]] had proved the [[term:h-theorem|H-theorem]]: collisions in a gas can only push it towards balance. Loschmidt's remark came almost in passing, in a paper about something else, the temperature of a column of air. He pictured a gas in which one atom moves while all the others lie on the floor. After a while the motion has spread to all. Reverse it, and in the end one atom is moving again and the rest lie still.", he: "ארבע שנים קודם לכן הוכיח עמיתו מווינה, [[person:ludwig-boltzmann|לודוויג בולצמן]], את [[term:h-theorem|משפט H]]: התנגשויות בגז יכולות רק לדחוף אותו לעבר שיווי משקל. ההערה של לושמידט באה כמעט בדרך אגב, במאמר על נושא אחר, הטמפרטורה של עמוד אוויר. הוא דמיין גז שבו אטום אחד נע וכל האחרים מונחים על הרצפה. אחרי זמן מה התנועה התפשטה לכולם. הפכו אותה, ובסוף שוב נע אטום אחד והשאר מונחים בלי תנועה." },
        { en: "He was not the first. In 1874 [[person:lord-kelvin|William Thomson]] had described the same reversal in print: \"Each molecule will retrace its former path\". He added that afterwards the gas would even out again, just as before.", he: "הוא לא היה הראשון. ב־1874 תיאר [[person:lord-kelvin|ויליאם תומסון]] בדפוס את אותו היפוך: ״כל מולקולה תחזור על מסלולה הקודם״. הוא הוסיף שאחר כך הגז שוב יתיישר, בדיוק כמו קודם." },
      ],
    },
    {
      title: { en: "Why the way back is never found", he: "למה אף פעם לא מוצאים את הדרך חזרה" },
      blocks: [
        { en: "Boltzmann replied in January 1877. The reversed states exist, he said, but there are far fewer of them than of states that lead to an even gas. Mechanics allows as many roads down as up. The roads down, though, begin at starting points lost among an overwhelming number of others, and a gas left to itself will practically never stand on one.", he: "בולצמן ענה בינואר 1877. המצבים ההפוכים קיימים, אמר, אבל הם מעטים בהרבה מהמצבים שמובילים לגז אחיד. המכניקה מרשה אותו מספר של דרכים למטה ולמעלה. אבל הדרכים למטה מתחילות בנקודות שאבודות בין מספר עצום של אחרות, וגז שהונח לנפשו כמעט לעולם לא יעמוד על אחת מהן." },
        {
          scene: "ReversibleMoviesScene",
          caption: { en: "Four discs and a crowd, filmed and run backwards. Every collision obeys the same laws either way. The film of the four gives nothing away. The crowd was let out of one half of its box, and its film run in reverse shows a gathering that nobody would believe. The more discs, the longer the odds.", he: "ארבע דיסקיות והמון, מצולמים ומוקרנים לאחור. כל התנגשות מצייתת לאותם חוקים בשני הכיוונים. הסרט של הארבע לא מסגיר דבר. ההמון שוחרר מחצי אחד של הקופסה, והסרט ההפוך שלו מראה התאספות שאיש לא היה מאמין בה. ככל שיש יותר דיסקיות, הסיכוי קטן יותר." },
        },
        { en: "Nor could anyone aim well enough. A molecule turned round with a small error misses the spot where it should strike its partner, and it leaves that collision with a larger error. In air each collision multiplies the error by about 360. Suppose every molecule were sent back to within one part in a hundred million million. After six collisions, less than a billionth of a second, the memory of the start is gone.", he: "וגם אי אפשר לכוון בדיוק מספיק. מולקולה שהתהפכה בשגיאה קטנה מחמיצה את הנקודה שבה הייתה צריכה לפגוע בשותפתה, ויוצאת מההתנגשות עם שגיאה גדולה יותר. באוויר כל התנגשות מגדילה את השגיאה בערך פי 360. נניח שכל מולקולה נשלחה בחזרה בדיוק של חלק אחד למאה מיליון מיליון. אחרי שש התנגשויות, פחות ממיליארדית השנייה, הזיכרון של ההתחלה נעלם." },
      ],
    },
    {
      title: { en: "Two answers that belong together", he: "שתי תשובות ששייכות זו לזו" },
      blocks: [
        { en: "The first answer concerns the proof. The H-theorem assumes that molecules about to collide are strangers. In the reversed gas they are not, since each heads for a partner it has met before. So the theorem never applied to the reversed gas.", he: "התשובה הראשונה נוגעת להוכחה. משפט H מניח שמולקולות שעומדות להתנגש זרות זו לזו. בגז ההפוך הן לא, כי כל אחת פונה אל שותפה שכבר פגשה. לכן המשפט מעולם לא חל על הגז ההפוך." },
        { en: "The second is about the world. Entropy rises after we open a bottle because the gas began in the bottle, in a rare state. But the counting works in both directions: from a half-spread gas alone one would conclude that it was more spread out before as well. To get the past right we have to add that things began with low entropy. Carried back far enough, this becomes the [[term:past-hypothesis|past hypothesis]].", he: "השנייה נוגעת לעולם. האנטרופיה עולה אחרי שפותחים בקבוק כי הגז התחיל בתוך הבקבוק, במצב נדיר. אבל הספירה פועלת בשני הכיוונים: מגז שהתפשט רק למחצה היינו מסיקים שגם קודם הוא היה מפוזר יותר. כדי לקבל את העבר הנכון צריך להוסיף שהדברים התחילו באנטרופיה נמוכה. אם הולכים אחורה די רחוק, זו נעשית [[term:past-hypothesis|השערת העבר]]." },
      ],
    },
    {
      title: { en: "Echoes in the laboratory", he: "הדים במעבדה" },
      blocks: [
        { en: "With atomic nuclei a reversal can be done. In 1950 Erwin Hahn let nuclear spins in a magnetic field drift out of step and then flipped them with a pulse of radio waves. They came back into step and gave a signal, the *spin echo*. Hahn saw at once that this was a form of Loschmidt's idea.", he: "בגרעינים של אטומים אפשר לבצע היפוך. ב־1950 נתן ארווין האן לספינים של גרעינים בשדה מגנטי לצאת מהקצב המשותף, ואז הפך אותם בפולס של גלי רדיו. הם חזרו לקצב ונתנו אות, *הד הספין*. האן ראה מיד שזו צורה של הרעיון של לושמידט." },
        { en: "His pulse did not undo the pull of the spins on one another. Around 1970 Won-Kyu Rhim, Alexander Pines and John Waugh managed that too, with a sequence called the *magic echo*. Today physicists speak of a *Loschmidt echo* when they reverse a quantum system and measure how much of the start comes back. As with the discs, the longer the outward journey, the weaker the echo.", he: "הפולס שלו לא ביטל את ההשפעה של הספינים זה על זה. בסביבות 1970 הצליחו גם בזה וון־קיו רים, אלכסנדר פיינס וג׳ון וו, בסדרת פולסים שנקראת *הד הקסם*. היום פיזיקאים מדברים על *הד לושמידט* כשהם הופכים מערכת קוונטית ומודדים כמה מההתחלה חוזר. כמו בדיסקיות, ככל שהדרך החוצה ארוכה יותר, ההד חלש יותר." },
        { en: "The [[/thermodynamics/the-arrow-of-time|topic on the arrow of time]] works out the odds, and in the [[/play/gas-lab|Gas Lab]] you can reverse a gas yourself.", he: "[[/thermodynamics/the-arrow-of-time|העמוד על חץ הזמן]] מחשב את יחס הסיכויים, וב[[/play/gas-lab|מעבדת הגז]] אפשר להפוך גז בעצמכם." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf{x}(t)\\ \\text{allowed} \\;\\Rightarrow\\; \\mathbf{x}(-t)\\ \\text{allowed}",
      text: { en: "The symmetry behind the paradox. If a motion obeys Newton's law with forces that depend only on position, so does the same motion in reverse.", he: "הסימטריה שמאחורי הפרדוקס. אם תנועה מצייתת לחוק של ניוטון, עם כוחות שתלויים רק במקום, גם אותה תנועה לאחור מצייתת לו." },
      topic: ARROW,
    },
    {
      tex: "\\frac{P(A \\to B)}{P(B \\to A)} = e^{(S_B - S_A)/k_B}",
      text: { en: "The way out of it. Of two states A and B, the change towards the higher entropy is the more likely one, by a factor that grows enormously with the size of the system.", he: "הדרך החוצה ממנו. מבין שני מצבים A ו־B, השינוי לעבר האנטרופיה הגבוהה יותר הוא הסביר יותר, בגורם שגדל בעוצמה עם גודל המערכת." },
      topic: ARROW,
    },
    {
      tex: "\\frac{\\delta_{\\text{after}}}{\\delta_{\\text{before}}} \\approx \\frac{2\\lambda}{d}",
      text: { en: "How much one collision enlarges an error in the direction of flight. λ is the mean free path and d the diameter of a molecule. In air 2 × 67 nm / 0.37 nm is about 360.", he: "פי כמה מגדילה התנגשות אחת שגיאה בכיוון התעופה. λ הוא המהלך החופשי הממוצע ו־d הקוטר של מולקולה. באוויר ⁦2 × 67 nm / 0.37 nm⁩ הם בערך 360." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
  ],
  table: {
    title: { en: "How exact would the reversal have to be?", he: "כמה מדויק ההיפוך היה צריך להיות?" },
    intro: { en: "Our own estimate for nitrogen at 300 K and 1 atm. Each collision multiplies an error of direction by about 360, and there are 0.14 ns between collisions. When the error reaches about one, the molecules no longer meet their old partners.", he: "אומדן שלנו לחנקן ב־⁦300 K⁩ וב־⁦1 atm⁩. כל התנגשות מגדילה שגיאה בכיוון בערך פי 360, ובין התנגשויות עוברות ⁦0.14 ns⁩. כשהשגיאה מגיעה בערך לאחת, המולקולות כבר לא פוגשות את שותפותיהן הישנות." },
    header: [
      { en: "Error in the turn", he: "השגיאה בהיפוך" },
      { en: "Lost after collisions", he: "אובד אחרי מספר התנגשויות" },
      { en: "Lost after (ns)", he: "אובד אחרי (ns)" },
    ],
    rows: [
      ["10⁻³", "2", "0.3"],
      ["10⁻⁶", "3", "0.4"],
      ["10⁻¹⁴", "6", "0.8"],
      ["10⁻³⁰", "12", "1.7"],
      ["10⁻¹⁰⁰", "40", "5.6"],
    ],
  },
  timeline: [
    { year: "1872", title: { en: "A proof that entropy rises", he: "הוכחה שהאנטרופיה עולה" }, text: { en: "Boltzmann publishes the H-theorem and presents it as strictly proved.", he: "בולצמן מפרסם את משפט H ומציג אותו כמוכח בקפדנות." } },
    { year: "1874", title: { en: "Thomson reverses a gas", he: "תומסון הופך גז" }, text: { en: "William Thomson describes what would happen if the motion of every particle were instantly reversed, and defends the second law as a matter of large numbers.", he: "ויליאם תומסון מתאר מה היה קורה אילו התנועה של כל חלקיק התהפכה ברגע אחד, ומגן על החוק השני כעניין של מספרים גדולים." } },
    { year: "1876", title: { en: "The objection", he: "ההתנגדות" }, text: { en: "Loschmidt presents his remark to the Vienna Academy on 27 January.", he: "לושמידט מציג את ההערה שלו לאקדמיה של וינה ב־27 בינואר." } },
    { year: "1877", title: { en: "Boltzmann's answer", he: "התשובה של בולצמן" }, text: { en: "First a reply to Loschmidt, then, in the autumn, the paper that counts the arrangements of a gas.", he: "קודם תשובה ללושמידט, ואחר כך, בסתיו, המאמר שסופר את הסידורים של גז." } },
    { year: "1894–1895", title: { en: "The debate in *Nature*", he: "הוויכוח ב־*Nature*" }, text: { en: "Samuel Burbury shows that the H-theorem contains a condition which the reversed gas does not meet.", he: "סמואל ברברי מראה שמשפט H מכיל תנאי שהגז ההפוך לא מקיים." } },
    { year: "1950", title: { en: "The spin echo", he: "הד הספין" }, text: { en: "Erwin Hahn brings nuclear spins back into step.", he: "ארווין האן מחזיר ספינים של גרעינים לקצב משותף." } },
    { year: { en: "about 1970", he: "בסביבות 1970" }, title: { en: "The magic echo", he: "הד הקסם" }, text: { en: "Rhim, Pines and Waugh reverse the forces between the spins as well.", he: "רים, פיינס וג׳ון וו הופכים גם את הכוחות בין הספינים." } },
  ],
  questions: [
    { question: { en: "What is Loschmidt's paradox in simple words?", he: "מהו פרדוקס לושמידט במילים פשוטות?" }, answer: { en: "A film of molecules looks right in both directions, yet a film of a spreading gas looks right in only one. If the molecules have no preferred direction, where does the direction of the gas come from?", he: "סרט של מולקולות בודדות נראה נכון בשני הכיוונים, אבל סרט של גז מתפשט נראה נכון רק באחד. אם למולקולות אין כיוון מועדף, מאיפה בא הכיוון של הגז?" } },
    { question: { en: "Has the paradox been solved?", he: "האם הפרדוקס נפתר?" }, answer: { en: "For most physicists, yes: the direction comes from the enormous number of high-entropy states together with a start of low entropy. What is still debated is why the start was like that, and how exactly probability enters.", he: "לדעת רוב הפיזיקאים כן: הכיוון בא מהמספר העצום של מצבים עם אנטרופיה גבוהה, יחד עם התחלה באנטרופיה נמוכה. עדיין מתווכחים למה ההתחלה הייתה כזאת, ואיך בדיוק נכנסת ההסתברות." } },
    { question: { en: "Could the air in a room be reversed in practice?", he: "האם אפשר בפועל להפוך את האוויר בחדר?" }, answer: { en: "No. Even if every molecule could be turned round, the smallest error would grow so fast that the way back is lost within about a billionth of a second.", he: "לא. גם אילו היה אפשר להפוך כל מולקולה, השגיאה הקטנה ביותר הייתה גדלה כל כך מהר שהדרך חזרה הייתה אובדת בתוך בערך מיליארדית השנייה." } },
    { question: { en: "Did Boltzmann really answer \"then go and reverse them\"?", he: "האם בולצמן באמת ענה ״אז לך תהפוך אותן״?" }, answer: { en: "The story is often told, but we know of no document that shows it. His written answer of 1877 is about numbers: the states that run back exist, and they are vastly outnumbered.", he: "מרבים לספר את זה, אבל אנחנו לא מכירים שום מסמך שמראה זאת. התשובה הכתובה שלו מ־1877 עוסקת במספרים: המצבים שרצים לאחור קיימים, והם במיעוט עצום." } },
    { question: { en: "How does it differ from Zermelo's objection?", he: "במה זה שונה מההתנגדות של צרמלו?" }, answer: { en: "Loschmidt turns the molecules round. [[person:ernst-zermelo|Ernst Zermelo]] only waits: a closed system must some day come back near its start by itself, by [[term:poincare-recurrence|Poincaré's theorem]].", he: "לושמידט הופך את המולקולות. [[person:ernst-zermelo|ארנסט צרמלו]] רק מחכה: מערכת סגורה חייבת לחזור יום אחד מעצמה אל קרבת ההתחלה שלה, לפי [[term:poincare-recurrence|משפט ההישנות של פואנקרה]]." } },
  ],
  related: ["h-theorem", "arrow-of-time", "past-hypothesis", "poincare-recurrence", "second-law-of-thermodynamics", "entropy", "irreversible-process", "chaos"],
  links: [
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Uffink, Boltzmann's work in statistical physics: the objection, the reply of 1877 and the later debate", he: "אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית: ההתנגדות, התשובה מ־1877 והוויכוח שבא אחר כך" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://zapatopi.net/kelvin/papers/kinetic_theory.html", label: { en: "Thomson, Kinetic theory of the dissipation of energy (1874), full text", he: "תומסון, התאוריה הקינטית של פיזור האנרגיה (1874), הטקסט המלא באנגלית" }, publisher: "Kelvin Library" },
    { url: "https://arxiv.org/abs/1206.6348", label: { en: "Goussev, Jalabert, Pastawski and Wisniacki, Loschmidt echo (2012), with the spin and magic echoes", he: "גוסב, ז׳לבר, פסטבסקי וויסניאצקי, הד לושמידט (2012), באנגלית, עם הד הספין והד הקסם" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Loschmidt%27s_paradox", label: { en: "Loschmidt's paradox", he: "פרדוקס לושמידט" }, publisher: "Wikipedia" },
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Frigg and Werndl, Philosophy of statistical mechanics, on reversibility", he: "פריג וורנדל, הפילוסופיה של המכניקה הסטטיסטית, באנגלית, על הפיכות" }, publisher: "Stanford Encyclopedia of Philosophy" },
  ],
};
