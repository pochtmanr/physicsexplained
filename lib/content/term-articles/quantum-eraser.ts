import type { TermArticle } from "./types";

export const quantumEraser: TermArticle = {
  seo: {
    title: { en: "Quantum Eraser Explained: No Signal Back in Time", he: "מחק קוונטי: הסבר, ומדוע אין אות שחוזר בזמן" },
    description: {
      en: "A quantum eraser brings interference fringes back by sorting particles, not by changing the past. How it works, and what a delayed choice really does.",
      he: "מחק קוונטי מחזיר את פסי ההתאבכות על ידי מיון של חלקיקים, לא על ידי שינוי העבר. איך הוא פועל, ומה בחירה מושהית באמת עושה.",
    },
  },
  definition: [
    {
      en: "A quantum eraser is an experiment in which particles leave a record of their path, so that their interference fringes disappear, and the record is then measured in a way that can no longer reveal the path. When the particles are sorted by the result of that measurement, each group shows fringes again.",
      he: "מחק קוונטי הוא ניסוי שבו חלקיקים משאירים רישום של המסלול שלהם, ולכן פסי ההתאבכות נעלמים, ואז מודדים את הרישום בדרך שכבר אינה יכולה לגלות את המסלול. כשממיינים את החלקיקים לפי תוצאת המדידה הזאת, כל קבוצה שוב מראה פסים.",
    },
    {
      en: "The fringes come back only in the *sorted groups*. Taken together, the particles never show any. One group has its bright fringes exactly where the other has its dark ones, and the two fill each other in. Nothing on the screen changes when the record is measured, and nobody who sees only the screen can tell whether it has been.",
      he: "הפסים חוזרים רק ב*קבוצות הממוינות*. כשלוקחים את כל החלקיקים יחד, הם אף פעם אינם מראים פסים. הפסים הבהירים של קבוצה אחת נמצאים בדיוק במקום הפסים הכהים של האחרת, והשתיים ממלאות זו את זו. דבר אינו משתנה על המסך כשמודדים את הרישום, ומי שרואה רק את המסך אינו יכול לדעת אם הוא נמדד.",
    },
    {
      en: "In the figure every electron has left a *marker*, a small quantum system whose state depends on the slit. Look at the screen first, then put a question to the markers. The screen stays as it is, dot for dot. Only the two graphs of sorted hits depend on the question.",
      he: "באיור כל אלקטרון השאיר *סמן*, מערכת קוונטית קטנה שהמצב שלה תלוי בסדק. הסתכלו קודם על המסך, ואז שאלו את הסמנים שאלה. המסך נשאר כפי שהוא, נקודה בנקודה. רק שני הגרפים של הפגיעות הממוינות תלויים בשאלה.",
    },
    {
      scene: "QuantumEraserScene",
      caption: {
        en: "The eraser sorts the hits; it does not move them. Ask the markers for the path, then ask the eraser question. The screen stays the same. After the eraser question each half has full fringes, shifted by half a fringe, and stacked together they give the smooth total.",
        he: "המחק ממיין את הפגיעות; הוא אינו מזיז אותן. שאלו את הסמנים על המסלול, ואז שאלו את שאלת המחק. המסך נשאר זהה. אחרי שאלת המחק יש בכל חצי פסים מלאים, מוסטים בחצי פס, וכשעורמים את שניהם מתקבל הסכום החלק.",
      },
    },
    {
      en: "Each marker can be asked only one question, so the two ways of sorting belong to two different runs. That is [[term:complementarity|complementarity]] at work: path and fringes are both there to be had, but never for the same particle.",
      he: "כל סמן אפשר לשאול רק שאלה אחת, ולכן שתי דרכי המיון שייכות לשתי הרצות שונות. זו [[term:complementarity|קומפלמנטריות]] בפעולה: אפשר לקבל גם את המסלול וגם את הפסים, אבל לעולם לא לאותו חלקיק.",
    },
  ],
  sections: [
    {
      title: { en: "How it works", he: "איך זה עובד" },
      blocks: [
        {
          en: "Say that the marker ends in state $a$ if the particle came through the first slit and in state $b$ if it came through the second. The two states can be told apart, so this is full [[term:which-path-information|which-path information]] and there are no fringes.",
          he: "נניח שהסמן מסיים במצב $a$ אם החלקיק עבר בסדק הראשון, ובמצב $b$ אם עבר בשני. אפשר להבחין בין שני המצבים, ולכן זה [[term:which-path-information|מידע מלא על המסלול]] ואין פסים.",
        },
        {
          en: "But $a$ and $b$ are not the only states of the marker. Like any quantum system it can also be asked whether it is in the *sum* $a + b$ or the *difference* $a - b$. Both contain equal parts of $a$ and $b$, so the answer says nothing about the slit. For a photon as marker, $a$ and $b$ might be polarizations at 0° and 90°. The question about the sum and the difference is then simply a filter turned to 45°.",
          he: "אבל $a$ ו־$b$ אינם המצבים היחידים של הסמן. כמו כל מערכת קוונטית, אפשר גם לשאול אותו אם הוא נמצא ב*סכום* $a + b$ או ב*הפרש* $a - b$. שניהם מכילים חלקים שווים של $a$ ושל $b$, ולכן התשובה אינה אומרת דבר על הסדק. כשהסמן הוא פוטון, $a$ ו־$b$ יכולים להיות קיטובים ב־⁦0°⁩ וב־⁦90°⁩. השאלה על הסכום וההפרש היא אז פשוט מסנן שסובבו ל־⁦45°⁩.",
        },
        {
          en: "For particles whose marker answered *sum*, the two paths are again indistinguishable. Their [[term:probability-amplitude|amplitudes]] add, and there are fringes. For those whose marker answered *difference*, one amplitude has changed sign, so the fringes are shifted by half their spacing. The answers come up at random, about half and half, and no one can choose which it will be. Add both groups and the plus and minus terms cancel.",
          he: "בחלקיקים שהסמן שלהם ענה *סכום*, שוב אי אפשר להבחין בין שני המסלולים. ה[[term:probability-amplitude|משרעות]] שלהם מתחברות, ויש פסים. באלה שהסמן שלהם ענה *הפרש*, משרעת אחת החליפה סימן, ולכן הפסים מוסטים בחצי מהמרחק ביניהם. התשובות מתקבלות באקראי, בערך חצי וחצי, ואיש אינו יכול לבחור איזו מהן תהיה. חברו את שתי הקבוצות, ואיברי הפלוס והמינוס יתבטלו.",
        },
        {
          en: "The first step, losing the fringes by keeping a record, can be seen on its own in the next figure.",
          he: "את הצעד הראשון, אובדן הפסים בגלל רישום, אפשר לראות לבדו באיור הבא.",
        },
        {
          scene: "DoubleSlitBuildupScene",
          caption: {
            en: "Before the eraser: a record of the slit removes the fringes. Press “Record the path” and the dots spread evenly under a broad hump. This smooth pattern is what the screen of a quantum eraser always shows, whatever is done to the records afterwards.",
            he: "לפני המחק: רישום של הסדק מסלק את הפסים. לחצו על ״רשמו את הדרך״, והנקודות יתפזרו באופן אחיד מתחת לבליטה רחבה. התבנית החלקה הזאת היא מה שהמסך של מחק קוונטי מראה תמיד, מה שלא ייעשה אחר כך ברישומים.",
          },
        },
      ],
    },
    {
      title: { en: "The delayed-choice quantum eraser", he: "המחק הקוונטי עם בחירה מושהית" },
      blocks: [
        {
          en: "The markers can be measured after the particles have landed. The best-known case is the experiment of Yoon-Ho Kim and colleagues, posted in 1999 and published in 2000. A crystal behind a double slit turned photons into pairs. One photon of each pair went to a detector that played the part of the screen. Its partner was sent on a path about 2.5 m longer and arrived some 8 billionths of a second later.",
          he: "אפשר למדוד את הסמנים אחרי שהחלקיקים נחתו. המקרה הידוע ביותר הוא הניסוי של יון־הו קים ועמיתיו, שהועלה לרשת ב־1999 ופורסם ב־2000. גביש מאחורי סדק כפול הפך פוטונים לזוגות. פוטון אחד מכל זוג הלך לגלאי שמילא את תפקיד המסך. בן הזוג שלו נשלח בדרך ארוכה יותר בכ־⁦2.5 m⁩, והגיע כ־8 מיליארדיות השנייה אחריו.",
        },
        {
          en: "Half-silvered mirrors sent each partner at random to one of four detectors. Two of them could be reached from one slit only, so a click there named the path. At the other two the ways from both slits were mixed, so a click there said nothing about the path. Counting the first photons together with each of the four detectors gave no fringes for the two path detectors, fringes for one of the mixing detectors, and fringes shifted by half their spacing for the other.",
          he: "מראות חצי־מחזירות שלחו כל בן זוג באקראי לאחד מארבעה גלאים. לשניים מהם אפשר היה להגיע רק מסדק אחד, ולכן נקישה שם נקבה במסלול. בשני האחרים התערבבו הדרכים משני הסדקים, ולכן נקישה שם לא אמרה דבר על המסלול. ספירת הפוטונים הראשונים יחד עם כל אחד מארבעת הגלאים לא נתנה פסים בשני גלאי המסלול, נתנה פסים באחד מגלאי הערבוב, ופסים מוסטים בחצי מהמרחק ביניהם באחר.",
        },
        {
          en: "In 2013 a group led by Anton Zeilinger published a stricter version. The choice between path and eraser was made by a random-number generator, so far away and so timed that no signal at the speed of light could have linked it to the interference. In one of the two experiments the photons were 144 km apart, on La Palma and Tenerife. The result was the same.",
          he: "ב־2013 פרסמה קבוצה בראשות אנטון ציילינגר גרסה מחמירה יותר. את הבחירה בין מסלול למחק עשה מחולל מספרים אקראיים, רחוק כל כך ובתזמון כזה ששום אות במהירות האור לא יכול היה לקשר בינה לבין ההתאבכות. באחד משני הניסויים היו הפוטונים במרחק ⁦144 km⁩ זה מזה, בלה פלמה ובטנריף. התוצאה הייתה זהה.",
        },
      ],
    },
    {
      title: { en: "Does it change the past?", he: "האם הוא משנה את העבר?" },
      blocks: [
        {
          en: "No. It is tempting to say that a late choice makes the first photon *have been* a wave or a particle. But the first photon's dot is already on the list, and it stays where it is. The complete list of dots has no fringes, whatever is done to the partners later, and so there is nothing in it from which a later choice could be read.",
          he: "לא. מפתה לומר שבחירה מאוחרת גורמת לפוטון הראשון *להיות* בדיעבד גל או חלקיק. אבל הנקודה של הפוטון הראשון כבר נמצאת ברשימה, והיא נשארת במקומה. ברשימה המלאה של הנקודות אין פסים, מה שלא ייעשה אחר כך בבני הזוג, ולכן אין בה דבר שאפשר לקרוא ממנו בחירה מאוחרת.",
        },
        {
          en: "The fringes exist only in a comparison. Someone must bring the list of the partners' answers to the list of dots and pick out the dots that belong to answer 1. That second list travels by ordinary means, no faster than light. So a quantum eraser cannot send a message, neither faster than light nor back in time.",
          he: "הפסים קיימים רק בהשוואה. מישהו צריך להביא את רשימת התשובות של בני הזוג אל רשימת הנקודות, ולבחור את הנקודות ששייכות לתשובה 1. הרשימה השנייה הזאת מגיעה בדרכים רגילות, לא מהר מהאור. לכן מחק קוונטי אינו יכול לשלוח הודעה, לא מהר מהאור ולא אחורה בזמן.",
        },
        {
          en: "The order of the measurements does not matter either. In 2001 a group in Belo Horizonte sent one photon of each pair through a real double slit and measured the partner first in one run and second in another. The results were alike. Quantum theory predicts only how the two answers are correlated, and that is the same in either order. If the dot comes first, it is the *marker's* answer that depends on where the dot fell.",
          he: "גם סדר המדידות אינו משנה. ב־2001 שלחה קבוצה בבלו הוריזונטה פוטון אחד מכל זוג דרך סדק כפול אמיתי, ומדדה את בן הזוג ראשון בהרצה אחת ושני בהרצה אחרת. התוצאות היו דומות. תורת הקוונטים חוזה רק את המתאם בין שתי התשובות, והוא זהה בכל סדר. אם הנקודה באה קודם, התשובה של ה*סמן* היא שתלויה במקום שבו נפלה הנקודה.",
        },
        {
          en: "How to describe what lies behind such correlations is a matter of interpretation. That they carry no signal is not.",
          he: "איך לתאר את מה שעומד מאחורי מתאמים כאלה היא שאלה של פרשנות. שהם אינם נושאים אות, זו אינה שאלה של פרשנות.",
        },
      ],
    },
    {
      title: { en: "What is really erased?", he: "מה באמת נמחק?" },
      blocks: [
        {
          en: "The name suggests that a written note is rubbed out. In fact the note has not yet been read when the eraser question is put, and afterwards the question of the path can no longer be answered. The philosopher of physics Ruth Kastner argued in 2019 that nothing is erased at all and that the name is a misnomer. Once a marker has been measured for the path and the result has spread into the apparatus, no eraser helps.",
          he: "השם רומז שמוחקים רשימה כתובה. למעשה הרשימה עוד לא נקראה כששואלים את שאלת המחק, ואחר כך כבר אי אפשר לענות על השאלה מה היה המסלול. הפילוסופית של הפיזיקה רות קסטנר טענה ב־2019 ששום דבר אינו נמחק כלל ושהשם מטעה. אחרי שמדדו את המסלול של סמן והתוצאה התפשטה אל תוך המכשיר, שום מחק לא יעזור.",
        },
        {
          en: "A bench version needs only a laser pointer, a thin wire and pieces of polarizing film. *Scientific American* published instructions in 2007. Light passing on the two sides of the wire is given crossed polarizations and the fringes go; a filter at 45° in front of the screen brings them back. Here the screen does change, because the filter absorbs half of the light. It passes one sorted group and blocks the other. Ordinary laser light shows this too, and wave optics explains it. It takes single photons or pairs to show the quantum side.",
          he: "גרסה לשולחן העבודה דורשת רק מצביע לייזר, חוט דק וחתיכות של יריעה מקטבת. *Scientific American* פרסם הוראות ב־2007. נותנים לאור שעובר משני צדי החוט קיטובים מאונכים זה לזה, והפסים נעלמים; מסנן ב־⁦45°⁩ לפני המסך מחזיר אותם. כאן המסך כן משתנה, כי המסנן בולע חצי מהאור. הוא מעביר קבוצה ממוינת אחת וחוסם את האחרת. גם אור לייזר רגיל מראה את זה, והאופטיקה של גלים מסבירה זאת. כדי להראות את הצד הקוונטי צריך פוטונים בודדים או זוגות.",
        },
        {
          en: "The rules used here are derived in the [[/quantum/the-double-slit-one-at-a-time|topic on the double slit, one particle at a time]].",
          he: "הכללים שהשתמשנו בהם כאן נגזרים ב[[/quantum/the-double-slit-one-at-a-time|פרק על שני סדקים, חלקיק אחד בכל פעם]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P_1 = A^2\\,(1 + \\cos\\varphi)",
      text: {
        en: "Hits whose marker gave answer 1. A is the amplitude of one slit and φ the phase difference between the two paths. Full fringes.",
        he: "פגיעות שהסמן שלהן נתן תשובה 1. ⁦A⁩ היא המשרעת של סדק אחד ו־⁦φ⁩ הוא הפרש המופע בין שני המסלולים. פסים מלאים.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "P_2 = A^2\\,(1 - \\cos\\varphi)",
      text: {
        en: "Hits whose marker gave answer 2. The same fringes, moved by half their spacing.",
        he: "פגיעות שהסמן שלהן נתן תשובה 2. אותם פסים, מוסטים בחצי מהמרחק ביניהם.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "P_1 + P_2 = 2A^2",
      text: {
        en: "All the hits. The fringes cancel, and what is left is two one-slit patterns added, exactly as if the markers had never been measured.",
        he: "כל הפגיעות. הפסים מתבטלים, ומה שנשאר הוא סכום של שתי תבניות של סדק אחד, בדיוק כאילו הסמנים לא נמדדו מעולם.",
      },
    },
  ],
  table: {
    title: { en: "Quantum erasers in the laboratory", he: "מחקים קוונטיים במעבדה" },
    intro: {
      en: "The marker carries the record of the path. In all of them the fringes appear only after sorting.",
      he: "הסמן נושא את רישום המסלול. בכולם הפסים מופיעים רק אחרי מיון.",
    },
    header: [
      { en: "Experiment", he: "הניסוי" },
      { en: "What interfered", he: "מה התאבך" },
      { en: "Marker", he: "הסמן" },
      { en: "Marker measured", he: "מתי נמדד הסמן" },
    ],
    rows: [
      [
        { en: "Kim and others, Maryland (2000)", he: "קים ואחרים, מרילנד (2000)" },
        { en: "One photon of a pair, two source regions 0.7 mm apart", he: "פוטון אחד מזוג, שני אזורי מקור במרחק ⁦0.7 mm⁩ זה מזה" },
        { en: "The partner photon, which comes from the same region", he: "הפוטון בן הזוג, שבא מאותו אזור" },
        { en: "8 ns or more after the first photon", he: "⁦8 ns⁩ או יותר אחרי הפוטון הראשון" },
      ],
      [
        { en: "Walborn and others, Belo Horizonte (2001)", he: "וולבורן ואחרים, בלו הוריזונטה (2001)" },
        { en: "One photon of a pair, real double slit", he: "פוטון אחד מזוג, סדק כפול אמיתי" },
        { en: "Polarization, read with the help of the partner", he: "קיטוב, שנקרא בעזרת בן הזוג" },
        { en: "Before, and in a second run after", he: "לפני, ובהרצה שנייה אחרי" },
      ],
      [
        { en: "Ma and others, Vienna (measured in 2007)", he: "מא ואחרים, וינה (נמדד ב־2007)" },
        { en: "One photon of a pair, two-path interferometer", he: "פוטון אחד מזוג, אינטרפרומטר בעל שני מסלולים" },
        { en: "The partner's polarization, 55 m of fibre away", he: "הקיטוב של בן הזוג, במרחק ⁦55 m⁩ של סיב אופטי" },
        { en: "Out of reach of any signal", he: "מחוץ להישג ידו של כל אות" },
      ],
      [
        { en: "Ma and others, Canary Islands (measured in 2008)", he: "מא ואחרים, האיים הקנריים (נמדד ב־2008)" },
        { en: "The same", he: "אותו דבר" },
        { en: "The partner's polarization, 144 km away", he: "הקיטוב של בן הזוג, במרחק ⁦144 km⁩" },
        { en: "Out of reach of any signal", he: "מחוץ להישג ידו של כל אות" },
      ],
    ],
  },
  timeline: [
    {
      year: "1978",
      title: { en: "Wheeler's delayed choice", he: "הבחירה המושהית של וילר" },
      text: {
        en: "[[person:john-archibald-wheeler|John Wheeler]] suggests choosing between path and fringes while the particle is already on its way.",
        he: "[[person:john-archibald-wheeler|ג׳ון וילר]] מציע לבחור בין המסלול לפסים כשהחלקיק כבר בדרך.",
      },
    },
    {
      year: "1982",
      title: { en: "The proposal", he: "ההצעה" },
      text: {
        en: "Marlan Scully and Kai Drühl propose the quantum eraser in *Physical Review A*, and note that it could be run with a delayed choice.",
        he: "מרלן סקאלי וקאי דריל מציעים את המחק הקוונטי ב־*Physical Review A*, ומעירים שאפשר להריץ אותו עם בחירה מושהית.",
      },
    },
    {
      year: "1991",
      title: { en: "Atoms and cavities", he: "אטומים וחללים" },
      text: {
        en: "Scully, Berthold-Georg Englert and Herbert Walther design a version in which atoms leave a photon behind in one of two cavities. It starts a debate on whether the record or a push removes the fringes.",
        he: "סקאלי, ברתולד־גאורג אנגלרט והרברט ולתר מתכננים גרסה שבה אטומים משאירים מאחוריהם פוטון באחד משני חללים. היא פותחת ויכוח בשאלה אם הרישום הוא שמסלק את הפסים, או דחיפה.",
      },
    },
    {
      year: "1995",
      title: { en: "Erasers with photon pairs", he: "מחקים בזוגות של פוטונים" },
      text: {
        en: "T. J. Herzog, Anton Zeilinger and colleagues mark and erase the paths of photons by measuring their partners.",
        he: "ט׳ ג׳ הרצוג, אנטון ציילינגר ועמיתיהם מסמנים ומוחקים את המסלולים של פוטונים על ידי מדידה של בני הזוג שלהם.",
      },
    },
    {
      year: "1999–2000",
      title: { en: "The delayed-choice eraser", he: "המחק עם בחירה מושהית" },
      text: {
        en: "Kim, Yu, Kulik, Shih and Scully find fringes in the sorted counts although the partner photons are detected later.",
        he: "קים, יו, קוליק, שי וסקאלי מוצאים פסים בספירות הממוינות, אף שהפוטונים בני הזוג מתגלים מאוחר יותר.",
      },
    },
    {
      year: "2001–2002",
      title: { en: "With a real double slit", he: "עם סדק כפול אמיתי" },
      text: {
        en: "Stephen Walborn and colleagues in Belo Horizonte build an eraser around an actual pair of slits.",
        he: "סטיבן וולבורן ועמיתיו בבלו הוריזונטה בונים מחק סביב זוג סדקים ממשי.",
      },
    },
    {
      year: "2013",
      title: { en: "No possible signal", he: "בלי שום אות אפשרי" },
      text: {
        en: "The Vienna group publishes erasers in which the choice is cut off from the interference even for signals at the speed of light.",
        he: "הקבוצה בווינה מפרסמת מחקים שבהם הבחירה מנותקת מההתאבכות גם לאותות במהירות האור.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the quantum eraser experiment in simple terms?", he: "מהו ניסוי המחק הקוונטי במילים פשוטות?" },
      answer: {
        en: "Particles go through two slits and each leaves a mark that tells its slit, so there are no fringes. The marks are then read in a way that hides the slit and gives one of two answers. Look only at the particles with the same answer and you find fringes.",
        he: "חלקיקים עוברים בשני סדקים, וכל אחד משאיר סימן שמגלה את הסדק שלו, ולכן אין פסים. אחר כך קוראים את הסימנים בדרך שמסתירה את הסדק ונותנת אחת משתי תשובות. הסתכלו רק על החלקיקים עם אותה תשובה, ותמצאו פסים.",
      },
    },
    {
      question: { en: "Does the quantum eraser change the past?", he: "האם המחק הקוונטי משנה את העבר?" },
      answer: {
        en: "No. Every dot stays where it landed, and all the dots together never show fringes. The later measurement only decides how the dots can be sorted.",
        he: "לא. כל נקודה נשארת במקום שבו נחתה, וכל הנקודות יחד לעולם אינן מראות פסים. המדידה המאוחרת קובעת רק איך אפשר למיין את הנקודות.",
      },
    },
    {
      question: { en: "Can a quantum eraser send information back in time?", he: "האם מחק קוונטי יכול לשלוח מידע אחורה בזמן?" },
      answer: {
        en: "No. The screen looks the same whether the markers are erased, read or left alone. The fringes can be found only after the markers' answers have been delivered in the ordinary way.",
        he: "לא. המסך נראה אותו דבר בין שהסמנים נמחקו, נקראו או הושארו לנפשם. את הפסים אפשר למצוא רק אחרי שהתשובות של הסמנים הגיעו בדרך הרגילה.",
      },
    },
    {
      question: { en: "Why are the fringes of the two groups shifted?", he: "מדוע הפסים של שתי הקבוצות מוסטים?" },
      answer: {
        en: "In one group the amplitudes of the two paths are added, in the other they are subtracted. Subtracting turns every bright place into a dark one, a shift of half a fringe.",
        he: "בקבוצה אחת מחברים את המשרעות של שני המסלולים, ובאחרת מחסרים אותן. החיסור הופך כל מקום בהיר לכהה, הסטה של חצי פס.",
      },
    },
    {
      question: { en: "What is the delayed-choice quantum eraser?", he: "מהו המחק הקוונטי עם בחירה מושהית?" },
      answer: {
        en: "A quantum eraser in which the marker is measured after the particle has been detected. The sorted groups show the same fringes as when the marker is measured first.",
        he: "מחק קוונטי שבו מודדים את הסמן אחרי שהחלקיק כבר התגלה. הקבוצות הממוינות מראות אותם פסים כמו כשהסמן נמדד ראשון.",
      },
    },
  ],
  related: [
    "which-path-information",
    "complementarity",
    "fringe-visibility",
    "probability-amplitude",
    "double-slit-diffraction",
    "wave-particle-duality",
    "photon",
    "light-polarization",
  ],
  links: [
    {
      url: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.25.2208",
      label: { en: "Scully and Drühl, the proposal of the quantum eraser (1982), abstract", he: "סקאלי ודריל, ההצעה של המחק הקוונטי (1982), תקציר" },
      publisher: "Physical Review A",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/9903047",
      label: { en: "Kim and colleagues, A Delayed Choice Quantum Eraser (1999)", he: "קים ועמיתיו, מחק קוונטי עם בחירה מושהית (1999)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0106078",
      label: { en: "Walborn and colleagues, A double-slit quantum eraser (2001)", he: "וולבורן ועמיתיו, מחק קוונטי בסדק כפול (2001)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1206.6578",
      label: { en: "Ma and colleagues, Quantum erasure with causally disconnected choice (2013)", he: "מא ועמיתיו, מחיקה קוונטית עם בחירה מנותקת סיבתית (2013)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1407.2930",
      label: { en: "Ma, Kofler and Zeilinger, a review of delayed-choice experiments", he: "מא, קופלר וציילינגר, סקירה של ניסויי בחירה מושהית" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2510.23539",
      label: { en: "T. Qureshi, The Enigma of Delayed Choice Quantum Eraser, on why nothing acts backwards (2025)", he: "ט׳ קורשי, החידה של המחק הקוונטי עם בחירה מושהית, על כך שדבר אינו פועל לאחור (2025)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1905.03137",
      label: { en: "R. E. Kastner, The 'Delayed Choice Quantum Eraser' Neither Erases Nor Delays (2019)", he: "ר׳ א׳ קסטנר, ״המחק הקוונטי עם בחירה מושהית״ אינו מוחק ואינו משהה (2019)" },
      publisher: "arXiv",
    },
    {
      url: "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Tutorials_(Rioux)/01%3A_Quantum_Fundamentals/1.42%3A_The_Quantum_Eraser",
      label: { en: "F. Rioux, the version with a wire and three polarizers worked out", he: "פ׳ ריו, הגרסה עם חוט ושלושה מקטבים, בחישוב מלא" },
      publisher: "LibreTexts",
    },
    {
      url: "https://www.scientificamerican.com/article/a-do-it-yourself-quantum-2007-05/",
      label: { en: "A Do-It-Yourself Quantum Eraser: what you need (2007)", he: "מחק קוונטי שאפשר לבנות בבית: מה צריך (2007)" },
      publisher: "Scientific American",
    },
  ],
};
