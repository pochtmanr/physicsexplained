import type { TermArticle } from "./types";

const ARROW = { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" } as const;

export const pastHypothesis: TermArticle = {
  seo: {
    title: { en: "Past Hypothesis: Did the Universe Start in Low Entropy?", he: "השערת העבר: האם היקום התחיל באנטרופיה נמוכה?" },
    description: { en: "The past hypothesis says that the universe began with very low entropy. Why physicists want it, what it explains, the objections, and the rival idea.", he: "השערת העבר אומרת שהיקום התחיל באנטרופיה נמוכה מאוד. למה פיזיקאים צריכים אותה, מה היא מסבירה, מה טוענים נגדה, ומהו הרעיון המתחרה." },
  },
  definition: [
    { en: "The past hypothesis is the assumption that the universe began in a state of very low [[term:entropy|entropy]]. It is meant to explain why entropy has been rising ever since, and why the past looks so different from the future.", he: "השערת העבר היא ההנחה שהיקום התחיל במצב של [[term:entropy|אנטרופיה]] נמוכה מאוד. היא אמורה להסביר למה האנטרופיה עולה מאז, ולמה העבר נראה שונה כל כך מהעתיד." },
    { en: "It is needed because of a gap in the usual argument. Counting states tells us that a gas with uneven density will most likely be more even later. But the same count, used for the past, says that it was most likely more even earlier too. That is wrong nearly every time, and only a fact about the beginning can put it right.", he: "היא נחוצה בגלל פער בטיעון הרגיל. ספירת המצבים אומרת לנו שגז שהצפיפות שלו לא אחידה יהיה מאוחר יותר, קרוב לוודאי, אחיד יותר. אבל אותה ספירה, כשמפעילים אותה על העבר, אומרת שקרוב לוודאי הוא היה אחיד יותר גם קודם. זה שגוי כמעט תמיד, ורק עובדה על ההתחלה יכולה לתקן זאת." },
    {
      scene: "TwoPastsScene",
      caption: { en: "One present and two pasts. A gas is partly spread over two halves of a box. From the present alone, the most likely past is a mirror of the future, with more entropy than now. Add that the gas began in one half, and the past comes out with less. The future is the same in both cases.", he: "הווה אחד ושני עברים. גז מפוזר חלקית על שני חצאים של תיבה. לפי ההווה לבדו, העבר הסביר ביותר הוא תמונת ראי של העתיד, עם יותר אנטרופיה מעכשיו. הוסיפו שהגז התחיל בחצי אחד, ובעבר יוצאת פחות. העתיד זהה בשני המקרים." },
    },
    { en: "The philosopher David Albert gave the assumption its name in 2000. Most physicists who work on the question accept something like it. It is not a law that has been tested on its own, and people disagree about what it says exactly and whether it calls for an explanation.", he: "הפילוסוף דייוויד אלברט נתן להנחה את שמה ב־2000. רוב הפיזיקאים שעוסקים בשאלה מקבלים משהו דומה לה. היא אינה חוק שנבחן בפני עצמו, ויש מחלוקת מה בדיוק היא אומרת והאם היא דורשת הסבר." },
  ],
  sections: [
    {
      title: { en: "From a cup of tea to the Big Bang", he: "מכוס תה ועד המפץ הגדול" },
      blocks: [
        { en: "A hot cup of tea cools because it began hotter than the room. It was hot because of a power station, the station burned fuel, the fuel was once plants, and the plants lived on sunlight. The Sun shines because it formed from a thin cloud of gas. Each of these was at an earlier time further from balance than what came after. Follow any chain back and you come to the early universe.", he: "כוס תה חמה מתקררת כי בהתחלה הייתה חמה מהחדר. היא הייתה חמה בזכות תחנת כוח, התחנה שרפה דלק, הדלק היה פעם צמחים, והצמחים חיו מאור השמש. השמש זורחת כי נוצרה מענן גז דליל. כל אחד מאלה היה בזמן מוקדם יותר רחוק יותר משיווי משקל ממה שבא אחריו. לכו אחורה לאורך כל שרשרת כזאת, ותגיעו ליקום המוקדם." },
        { en: "That is why one assumption is enough for every cup. If the beginning was special, then almost everything that came from it has an [[term:arrow-of-time|arrow of time]] that points the same way. The films below show the same on a small scale.", he: "לכן הנחה אחת מספיקה לכל הכוסות. אם ההתחלה הייתה מיוחדת, אז כמעט לכל מה שבא ממנה יש [[term:arrow-of-time|חץ זמן]] שמצביע לאותו כיוון. הסרטים שלמטה מראים אותו דבר בקנה מידה קטן." },
        {
          scene: "ReversibleMoviesScene",
          caption: { en: "A special start is what gives a film its direction. The crowd was set free from one half of its box, and you can tell at once which way its film runs. The four discs began anywhere, and their film has no arrow. The laws of collision are the same in both boxes.", he: "התחלה מיוחדת היא שנותנת לסרט את הכיוון שלו. ההמון שוחרר מחצי אחד של התיבה שלו, ומיד רואים לאיזה כיוון הסרט שלו רץ. ארבע הדיסקיות התחילו במקום כלשהו, ובסרט שלהן אין חץ. חוקי ההתנגשות זהים בשתי התיבות." },
        },
      ],
    },
    {
      title: { en: "How can a hot, even gas have low entropy?", he: "איך לגז חם ואחיד יכולה להיות אנטרופיה נמוכה?" },
      blocks: [
        { en: "Light from the early universe, the [[term:cosmic-microwave-background|cosmic microwave background]], shows matter that was hot and almost perfectly even. In a box of gas that would be the state of highest entropy. Gravity turns this round. It pulls matter together, and a gas that falls into clumps gets hot, shines and loses the energy it sets free. With gravity the even state is the rare one, and stars and [[term:bekenstein-hawking-entropy|black holes]] are [[/thermodynamics/thermodynamics-of-the-universe|what it runs down to]].", he: "האור מהיקום המוקדם, [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], מראה חומר שהיה חם ואחיד כמעט לחלוטין. בתיבה של גז זה היה מצב האנטרופיה הגבוהה ביותר. הכבידה הופכת את התמונה. היא מושכת חומר יחד, וגז שקורס לגושים מתחמם, זורח ומאבד את האנרגיה שהוא משחרר. כשיש כבידה המצב האחיד הוא הנדיר, וכוכבים ו[[term:bekenstein-hawking-entropy|חורים שחורים]] הם [[/thermodynamics/thermodynamics-of-the-universe|מה שהוא מידרדר אליו]]." },
        { en: "[[person:roger-penrose|Roger Penrose]] put the difference into a number. If all the matter we can see fell into one black hole, its entropy would be about $10^{123}$ Boltzmann constants. Today's total is about $10^{104}$, nearly all of it in the giant black holes at the centres of galaxies. By the usual rule for chances, a start picked at random would be as smooth as ours once in about $10^{10^{123}}$ tries. The estimate stretches rules made for gases a long way, so it is best taken as a sign of how special the start was.", he: "[[person:roger-penrose|רוג׳ר פנרוז]] ביטא את ההבדל במספר. אילו כל החומר שאנחנו רואים היה נופל לתוך חור שחור אחד, האנטרופיה שלו הייתה בערך $10^{123}$ פעמים קבוע בולצמן. הסכום היום הוא בערך $10^{104}$, כמעט כולו בחורים השחורים הענקיים שבמרכזי הגלקסיות. לפי הכלל הרגיל לסיכויים, התחלה שנבחרת באקראי הייתה חלקה כמו שלנו בערך פעם אחת ב־$10^{10^{123}}$ ניסיונות. האומדן מותח רחוק מאוד כללים שנועדו לגזים, ולכן מוטב לראות בו סימן לכמה מיוחדת הייתה ההתחלה." },
      ],
    },
    {
      title: { en: "The rival: a lucky fluctuation", he: "המתחרה: תנודה בת מזל" },
      blocks: [
        { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] weighed two possibilities in 1897. The universe may have started in a very improbable state. Or it is in balance as a whole and has always been, and our part of it is a rare [[term:fluctuation|fluctuation]] in which entropy happens to be low.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] שקל ב־1897 שתי אפשרויות. ייתכן שהיקום התחיל במצב מאוד לא סביר. או שהוא בשיווי משקל כשלם ותמיד היה, והחלק שלנו בו הוא [[term:fluctuation|תנודה]] נדירה שבה האנטרופיה במקרה נמוכה." },
        { en: "The second idea defeats itself. A small fluctuation is enormously more likely than a large one, as [[person:arthur-eddington|Arthur Eddington]] pointed out in 1931. The figure shows it with 100 molecules: the present state turns up by luck once in 36 million looks, the special start once in $10^{30}$. If we were a fluctuation, we should expect the smallest one that will do, with false memories and no real past. In the extreme case a single brain would form by chance, with all its memories, a *Boltzmann brain*. We do not think that our records are false, and so we do not think we are a fluctuation.", he: "הרעיון השני מכשיל את עצמו. תנודה קטנה סבירה לאין שיעור יותר מגדולה, כפי שציין [[person:arthur-eddington|ארתור אדינגטון]] ב־1931. האיור מראה זאת עם 100 מולקולות: המצב הנוכחי מתקבל במקרה פעם ב־36 מיליון הצצות, ההתחלה המיוחדת פעם ב־$10^{30}$. אילו היינו תנודה, היינו צריכים לצפות לקטנה ביותר שמספיקה, עם זיכרונות כוזבים ובלי עבר אמיתי. במקרה הקיצוני היה נוצר במקרה מוח בודד על כל זיכרונותיו, *מוח בולצמן*. אנחנו לא חושבים שהרישומים שלנו כוזבים, ולכן אנחנו לא חושבים שאנחנו תנודה." },
      ],
    },
    {
      title: { en: "What is disputed", he: "על מה מתווכחים" },
      blocks: [
        { en: "Is a cause needed? The philosopher Huw Price and many cosmologists think that a start so special calls for an explanation. Craig Callender doubts it: a first state may simply be a fact, or even a law. Some propose that a short, very fast expansion, inflation, made the early universe smooth. Others describe universes whose entropy has no upper limit, so that no special start is required.", he: "האם צריך סיבה? הפילוסוף יו פרייס וקוסמולוגים רבים חושבים שהתחלה מיוחדת כל כך דורשת הסבר. קרייג קלנדר מטיל בכך ספק: מצב ראשון יכול להיות פשוט עובדה, או אפילו חוק. יש המציעים שהתפשטות קצרה ומהירה מאוד, האינפלציה, עשתה את היקום המוקדם חלק. אחרים מתארים יקומים שלאנטרופיה שלהם אין גבול עליון, ולכן לא נדרשת בהם התחלה מיוחדת." },
        { en: "Is it even clear? The philosopher John Earman argued in 2006 that in Einstein's theory of gravity the entropy of the whole universe has no agreed meaning, so the statement is not yet definite enough to be false. And it is not obvious how a low start for the whole ensures that every cup of tea cools on its own.", he: "האם זה בכלל ברור? הפילוסוף ג׳ון ארמן טען ב־2006 שבתורת הכבידה של איינשטיין אין לאנטרופיה של היקום כולו משמעות מוסכמת, ולכן הטענה עדיין לא מוגדרת מספיק אפילו כדי להיות שגויה. וגם לא מובן מאליו איך התחלה נמוכה של השלם מבטיחה שכל כוס תה תתקרר בפני עצמה." },
        { en: "The [[/thermodynamics/the-arrow-of-time|topic on the arrow of time]] shows how the counting works and where this assumption enters it.", he: "[[/thermodynamics/the-arrow-of-time|העמוד על חץ הזמן]] מראה איך הספירה עובדת והיכן ההנחה הזאת נכנסת אליה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "S(\\text{start}) \\ll S(\\text{today}) \\ll S_{\\text{max}}",
      text: { en: "The past hypothesis in one line, with the reason why things still happen: entropy began low, and it is still far below the most it could be.", he: "השערת העבר בשורה אחת, יחד עם הסיבה לכך שדברים עדיין קורים: האנטרופיה התחילה נמוכה, והיא עדיין הרבה מתחת למרב שיכלה להיות." },
      topic: ARROW,
    },
    {
      tex: "P \\approx e^{-(S_{\\text{max}} - S)/k_B}",
      text: { en: "The chance of finding a system in a state of entropy S if it has been left alone for a very long time. It makes large fluctuations far rarer than small ones.", he: "הסיכוי למצוא מערכת במצב שהאנטרופיה שלו S אם הניחו לה לנפשה זמן רב מאוד. לפיו תנודות גדולות נדירות הרבה יותר מקטנות." },
      topic: ARROW,
    },
    {
      tex: "\\langle x(-t)\\rangle = \\langle x(+t)\\rangle",
      text: { en: "What counting says if only the present is known: the expected state before now is the same as the expected state after now. This is the wrong answer that the past hypothesis corrects.", he: "מה שהספירה אומרת כשיודעים רק את ההווה: המצב הצפוי לפני עכשיו זהה למצב הצפוי אחרי עכשיו. זו התשובה השגויה שהשערת העבר מתקנת." },
      topic: ARROW,
    },
  ],
  table: {
    title: { en: "Where the entropy of the universe is today", he: "היכן נמצאת האנטרופיה של היקום היום" },
    intro: { en: "Estimates by Egan and Lineweaver (2010) for the part of the universe we can see, in Boltzmann constants. The first value is uncertain by a factor of about two, that for dark matter by a factor of ten. The last row is Penrose's figure for the most it could reach.", he: "אומדנים של איגן וליינוויבר (2010) לחלק של היקום שאנחנו יכולים לראות, ביחידות של קבוע בולצמן. בערך הראשון יש אי־ודאות של פי שניים בערך, ובזה של החומר האפל פי עשרה. השורה האחרונה היא המספר של פנרוז למרב שאפשר להגיע אליו." },
    header: [
      { en: "Part", he: "החלק" },
      { en: "Entropy (k)", he: "אנטרופיה (⁦k⁩)" },
    ],
    rows: [
      [{ en: "Giant black holes in galaxies", he: "חורים שחורים ענקיים בגלקסיות" }, "3 × 10¹⁰⁴"],
      [{ en: "Black holes left by stars", he: "חורים שחורים שהשאירו כוכבים" }, "6 × 10⁹⁷"],
      [{ en: "Light, nearly all of it the cosmic background", he: "אור, כמעט כולו קרינת הרקע הקוסמית" }, "5 × 10⁸⁹"],
      [{ en: "Neutrinos from the early universe", he: "נייטרינו מהיקום המוקדם" }, "5 × 10⁸⁹"],
      [{ en: "Dark matter (tentative)", he: "חומר אפל (משוער)" }, "2 × 10⁸⁸"],
      [{ en: "Gas between the stars and galaxies", he: "הגז שבין הכוכבים והגלקסיות" }, "7 × 10⁸¹"],
      [{ en: "Stars", he: "כוכבים" }, "9.5 × 10⁷⁹"],
      [{ en: "All the matter in one black hole", he: "כל החומר בחור שחור אחד" }, { en: "about 10¹²³", he: "בערך ⁦10¹²³⁩" }],
    ],
  },
  timeline: [
    { year: "1897", title: { en: "Boltzmann's two choices", he: "שתי הברירות של בולצמן" }, text: { en: "Boltzmann writes that either the universe began in a very improbable state, or our world is a fluctuation in a universe that is otherwise in balance.", he: "בולצמן כותב שאו שהיקום התחיל במצב מאוד לא סביר, או שהעולם שלנו הוא תנודה ביקום שחוץ מזה נמצא בשיווי משקל." } },
    { year: "1931", title: { en: "Eddington's objection", he: "ההתנגדות של אדינגטון" }, text: { en: "Eddington points out that observers in small fluctuations would vastly outnumber those in large ones.", he: "אדינגטון מציין שצופים בתנודות קטנות היו רבים לאין שיעור מצופים בתנודות גדולות." } },
    { year: "1979", title: { en: "Penrose looks at gravity", he: "פנרוז מסתכל על הכבידה" }, text: { en: "Penrose links the low entropy of the start to its smoothness, and proposes that a law made it so.", he: "פנרוז קושר את האנטרופיה הנמוכה של ההתחלה לחלקות שלה, ומציע שחוק הוא שעשה אותה כזאת." } },
    { year: "2000", title: { en: "The name", he: "השם" }, text: { en: "In *Time and Chance* David Albert calls it the Past Hypothesis: the world came into being in some \"low-entropy highly condensed big-bang sort of macrocondition\".", he: "בספר ⁦*Time and Chance*⁩ דייוויד אלברט קורא לה השערת העבר: העולם נוצר ב״מאקרו־מצב כלשהו מסוג המפץ הגדול, דחוס מאוד ובעל אנטרופיה נמוכה״." } },
    { year: "2006", title: { en: "Earman's criticism", he: "הביקורת של ארמן" }, text: { en: "John Earman argues that the hypothesis cannot be stated properly in general relativity.", he: "ג׳ון ארמן טוען שבתורת היחסות הכללית אי אפשר לנסח את ההשערה כראוי." } },
    { year: "2010", title: { en: "A budget of entropy", he: "תקציב של אנטרופיה" }, text: { en: "Chas Egan and Charles Lineweaver find that giant black holes hold far more entropy than earlier estimates gave them.", he: "צ׳ס איגן וצ׳רלס ליינוויבר מוצאים שבחורים השחורים הענקיים יש הרבה יותר אנטרופיה ממה שנתנו להם אומדנים קודמים." } },
  ],
  questions: [
    { question: { en: "What is the past hypothesis in simple words?", he: "מהי השערת העבר, במילים פשוטות?" }, answer: { en: "The universe began in an unusually orderly state, and everything has been running down from it since. That is why eggs break and never unbreak.", he: "היקום התחיל במצב מסודר בצורה יוצאת דופן, ומאז הכול הולך ומידרדר ממנו. לכן ביצים נשברות ולא חוזרות להיות שלמות." } },
    { question: { en: "Is the past hypothesis proven?", he: "האם השערת העבר הוכחה?" }, answer: { en: "No. It fits everything we see, and without it the usual argument gives the wrong past. But it is an assumption, and some physicists and philosophers doubt that it is well defined for the whole universe.", he: "לא. היא מתאימה לכל מה שאנחנו רואים, ובלעדיה הטיעון הרגיל נותן עבר שגוי. אבל זו הנחה, ויש פיזיקאים ופילוסופים שמפקפקים אם היא מוגדרת היטב ליקום כולו." } },
    { question: { en: "Why did the universe start with low entropy?", he: "למה היקום התחיל באנטרופיה נמוכה?" }, answer: { en: "Nobody knows. Some look for a cause, such as a law about the beginning or a state before it. Others think that a first state needs no cause.", he: "איש לא יודע. יש המחפשים סיבה, כמו חוק על ההתחלה או מצב שקדם לה. אחרים חושבים שמצב ראשון לא צריך סיבה." } },
    { question: { en: "Does the Big Bang not look like a state of high entropy?", he: "האם המפץ הגדול לא נראה כמו מצב של אנטרופיה גבוהה?" }, answer: { en: "The gas was hot and even, which would be high entropy without gravity. With gravity an even spread of matter is far from balance, because it can still fall together.", he: "הגז היה חם ואחיד, ובלי כבידה זו הייתה אנטרופיה גבוהה. כשיש כבידה, פיזור אחיד של חומר רחוק משיווי משקל, כי החומר עדיין יכול ליפול יחד." } },
    { question: { en: "What is a Boltzmann brain?", he: "מהו מוח בולצמן?" }, answer: { en: "A brain that forms by pure chance in a universe in balance, with false memories. If our world were a fluctuation, such brains should be far more common than real histories. This counts against the fluctuation idea.", he: "מוח שנוצר במקרה גמור ביקום שבשיווי משקל, עם זיכרונות כוזבים. אילו העולם שלנו היה תנודה, מוחות כאלה היו אמורים להיות נפוצים הרבה יותר מהיסטוריות אמיתיות. זה נזקף לחובת רעיון התנודה." } },
  ],
  related: ["arrow-of-time", "entropy", "second-law-of-thermodynamics", "loschmidt-paradox", "fluctuation", "heat-death", "cosmic-microwave-background", "bekenstein-hawking-entropy"],
  links: [
    { url: "https://plato.stanford.edu/entries/time-thermo/", label: { en: "Callender, Thermodynamic asymmetry in time: the hypothesis, Earman, Price and the alternatives", he: "קלנדר, אסימטריה תרמודינמית בזמן, באנגלית: ההשערה, ארמן, פרייס והחלופות" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Frigg and Werndl, Philosophy of statistical mechanics, with Albert's wording", he: "פריג וורנדל, הפילוסופיה של המכניקה הסטטיסטית, באנגלית, עם הניסוח של אלברט" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://en.wikipedia.org/wiki/Past_hypothesis", label: { en: "Past hypothesis", he: "השערת העבר" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Boltzmann_brain", label: { en: "Boltzmann brain, with Eddington's argument of 1931", he: "מוח בולצמן, עם הטיעון של אדינגטון מ־1931" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/0909.3983", label: { en: "Egan and Lineweaver, A larger estimate of the entropy of the universe (2010)", he: "איגן וליינוויבר, אומדן גדול יותר של האנטרופיה של היקום (2010), באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/2308.00371", label: { en: "Soo, Cosmic time and the initial state of the universe, with Penrose's estimate", he: "סו, הזמן הקוסמי והמצב ההתחלתי של היקום, באנגלית, עם האומדן של פנרוז" }, publisher: "arXiv" },
  ],
};
