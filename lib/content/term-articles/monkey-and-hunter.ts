import type { TermArticle } from "./types";

export const monkeyAndHunter: TermArticle = {
  seo: {
    title: { en: "Monkey and Hunter Problem: Why the Dart Always Hits", he: "הקוף והצייד: למה החץ תמיד פוגע" },
    description: {
      en: "A dart aimed straight at a monkey that lets go at the shot still hits it. See the reason, the view that makes it obvious, and what happens if it is late.",
      he: "חץ שמכוון ישר אל קוף, והקוף מרפה ברגע הירייה, בכל זאת פוגע בו. ראו את הסיבה, את נקודת המבט שעושה אותה מובנת מאליה, ומה קורה אם הקוף מאחר.",
    },
  },
  definition: [
    {
      en: "The monkey and the hunter is a classic problem about falling bodies. A hunter aims a dart straight at a monkey that hangs from a branch, and the monkey lets go at the instant of the shot. The dart hits it all the same, at any speed that brings the dart there before the ground does.",
      he: "הקוף והצייד היא בעיה קלאסית על גופים נופלים. צייד מכוון חץ ישר אל קוף שתלוי על ענף, והקוף מרפה ברגע הירייה. החץ פוגע בו בכל זאת, בכל מהירות שמביאה את החץ לשם לפני שהוא מגיע לקרקע.",
    },
    {
      en: "The reason is that both start falling at the same moment and fall equally fast. Without gravity the dart would fly along the line of aim to the branch, where the monkey would still be. Gravity takes the same distance off the height of each, so they meet lower down.",
      he: "הסיבה היא ששניהם מתחילים ליפול באותו רגע ונופלים באותו קצב. בלי כבידה החץ היה עף לאורך קו הכיוון עד הענף, והקוף היה עדיין שם. הכבידה מורידה אותו מרחק מהגובה של כל אחד מהם, ולכן הם נפגשים נמוך יותר.",
    },
    {
      scene: "MonkeyHunterScene",
      caption: {
        en: "Aim straight at the monkey, and fire at any speed. The monkey lets go when the dart is fired, and both fall from the line of aim by the same amount. A faster dart meets it higher up. A very slow one lands before it gets there.",
        he: "כוונו ישר אל הקוף, וירו בכל מהירות. הקוף מרפה כשהחץ נורה, ושניהם נופלים מתחת לקו הכיוון באותה מידה. חץ מהיר יותר פוגש אותו גבוה יותר. חץ איטי מאוד נוחת לפני שהוא מגיע.",
      },
    },
    {
      en: "The surprise is that the hunter must *not* allow for the fall. Against a monkey that stays on its branch a straight aim would miss, because the dart passes below it.",
      he: "ההפתעה היא שהצייד *לא* צריך להתחשב בנפילה. מול קוף שנשאר על הענף, כיוון ישר היה מחטיא, כי החץ עובר מתחתיו.",
    },
  ],
  sections: [
    {
      title: { en: "Fall along with them", he: "ליפול יחד איתם" },
      blocks: [
        {
          en: "The problem becomes simple if you imagine falling too, from the instant of the shot. Everything around you that falls freely then seems to be without gravity. The monkey hangs still in front of you. The dart moves along a straight line at a steady speed, directly at the monkey, and of course it hits.",
          he: "הבעיה נעשית פשוטה אם מדמיינים שגם אתם נופלים, מרגע הירייה. כל מה שנופל חופשי סביבכם נראה אז כאילו אין כבידה. הקוף תלוי בלי לזוז מולכם. החץ נע בקו ישר ובמהירות קבועה, ישר אל הקוף, וכמובן פוגע.",
        },
        {
          scene: "MonkeyHeightsScene",
          caption: {
            en: "Seen while falling along, the dart flies straight at a monkey at rest. The upper drawing shows this view, in which the ground and the branch rush upwards. The graph gives the heights as seen from the ground. Let the monkey go late, and the dart passes below it.",
            he: "כשנופלים יחד איתם, רואים חץ שעף ישר אל קוף במנוחה. הציור העליון מראה את המבט הזה, והקרקע והענף דוהרים בו כלפי מעלה. הגרף נותן את הגבהים כפי שרואים אותם מהקרקע. תנו לקוף להרפות באיחור, והחץ יעבור מתחתיו.",
          },
        },
        {
          en: "The step into the falling view takes away the same motion from both bodies, so it cannot change whether they meet. The strength of gravity drops out for the same reason: the dart also hits on the Moon. In [[person:albert-einstein|Einstein's]] hands the remark that gravity vanishes for a falling observer became the [[term:equivalence-principle|equivalence principle]].",
          he: "המעבר למבט הנופל מוריד משני הגופים אותה תנועה, ולכן הוא לא יכול לשנות את השאלה אם הם נפגשים. מאותה סיבה גם עוצמת הכבידה מצטמצמת: החץ פוגע גם על הירח. אצל [[person:albert-einstein|איינשטיין]] ההבחנה שהכבידה נעלמת בשביל מי שנופל הפכה ל[[term:equivalence-principle|עקרון השקילות]].",
        },
      ],
    },
    {
      title: { en: "What the trick needs", he: "מה הטריק צריך" },
      blocks: [
        {
          en: "Everything depends on the two starting together. In the figure the monkey is 9 m away and 5 m up, and the dart flies at 16 m/s. If the monkey lets go 0.2 s after the shot, about the time it takes to react, the dart passes more than a metre below it. A delay of a hundredth of a second already makes 6 cm.",
          he: "הכול תלוי בכך שהשניים מתחילים יחד. באיור הקוף נמצא במרחק ⁦9 m⁩ ובגובה ⁦5 m⁩, והחץ עף ב־⁦16 m/s⁩. אם הקוף מרפה ⁦0.2 s⁩ אחרי הירייה, בערך הזמן שלוקח להגיב, החץ עובר יותר ממטר מתחתיו. איחור של מאית שנייה כבר עושה ⁦6 cm⁩.",
        },
        {
          en: "The dart must also arrive in time. Below about 10.2 m/s it reaches the ground before it has crossed the 9 m. And the air must not matter much. [[term:drag|Drag]] holds back a fast dart more than a monkey that has just begun to fall, and then the two falls are no longer equal.",
          he: "החץ צריך גם להגיע בזמן. מתחת ל־⁦10.2 m/s⁩ בערך הוא מגיע לקרקע לפני שעבר את ⁦9 m⁩ המרחק. וההשפעה של האוויר צריכה להיות קטנה. [[term:drag|הגרר]] מעכב חץ מהיר יותר מאשר קוף שרק התחיל ליפול, ואז שתי הנפילות כבר לא שוות.",
        },
        {
          en: "The masses do not matter, since [[term:free-fall|free fall]] is the same for all bodies. Nor does the distance, except that a longer flight means a longer fall.",
          he: "המסות לא חשובות, כי [[term:free-fall|הנפילה החופשית]] זהה לכל הגופים. גם המרחק לא חשוב, אלא שמעוף ארוך יותר פירושו נפילה ארוכה יותר.",
        },
      ],
    },
    {
      title: { en: "In the lecture hall", he: "באולם ההרצאות" },
      blocks: [
        {
          en: "The problem is also a classic demonstration. In one version, at the University of Maryland, a toy with a metal cap hangs from an electromagnet at the far end of the room. A launcher is aimed straight at it. As the ball leaves the muzzle it breaks an electric circuit, the magnet lets go, and the ball hits the falling toy.",
          he: "הבעיה היא גם הדגמה קלאסית. בגרסה אחת, באוניברסיטת מרילנד, צעצוע עם כובע מתכת תלוי על אלקטרומגנט בקצה הרחוק של האולם. משגר מכוון ישר אליו. כשהכדור יוצא מהלוע הוא מנתק מעגל חשמלי, המגנט מרפה, והכדור פוגע בצעצוע הנופל.",
        },
        {
          en: "It tests one idea: that motion along and motion down do not disturb each other. The [[/classical-mechanics/vectors-and-projectile-motion|topic on projectile motion]] builds the whole path of a [[term:projectile-motion|projectile]] on it.",
          he: "ההדגמה בודקת רעיון אחד: התנועה קדימה והתנועה למטה לא מפריעות זו לזו. [[/classical-mechanics/vectors-and-projectile-motion|הנושא על תנועת קליע]] בונה על הרעיון הזה את כל המסלול של [[term:projectile-motion|קליע]].",
        },
      ],
    },
    {
      title: { en: "The same question with a cannon", he: "אותה שאלה עם תותח" },
      blocks: [
        {
          en: "The monkey is a modern invention, but the idea was put to the test long ago. [[person:galileo-galilei|Galileo]] claimed that a ball fired level from a tower and a ball dropped from its muzzle at the same moment reach the ground together, however far the first one flies, if the air is left out of account.",
          he: "הקוף הוא המצאה מודרנית, אבל הרעיון נבדק כבר לפני זמן רב. [[person:galileo-galilei|גלילאו]] טען שכדור שנורה אופקית ממגדל וכדור שנשמט מהלוע באותו רגע מגיעים לקרקע יחד, ולא משנה כמה רחוק הראשון עף, אם לא מביאים בחשבון את האוויר.",
        },
        {
          en: "Members of the Accademia del Cimento in Florence tried it at the old fortress in Livorno in April 1662. The gun stood 50 *braccia*, about 29 m, above the sea and fired level across the water. The dropped ball took four swings of their pendulum, and the fired one four and a half. In a second trial the times were five and five and a half. They took this as support for Galileo, with the difference put down to the air.",
          he: "חברי האקדמיה דל צ׳ימנטו בפירנצה ניסו זאת במבצר הישן בליבורנו באפריל 1662. התותח עמד בגובה 50 *braccia*, כ־⁦29 m⁩, מעל הים, וירה אופקית מעל המים. נפילת הכדור שנשמט נמשכה ארבע תנודות של המטוטלת שלהם, ונפילת הכדור שנורה ארבע וחצי. בניסיון שני הזמנים היו חמש וחמש וחצי. הם ראו בכך תמיכה בגלילאו, וייחסו את ההפרש לאוויר.",
        },
        {
          en: "The television programme *MythBusters* repeated the test with a bullet in 2009. The bullet that was fired landed about 40 thousandths of a second after the one that was dropped. That is a small gap, but not nothing: it is nearly a tenth of the time of the fall, and drag accounts for it.",
          he: "ב־2009 חזרה תוכנית הטלוויזיה *מכסחי המיתוסים* על הניסוי עם קליע רובה. הקליע שנורה נחת כ־40 אלפיות השנייה אחרי זה שנשמט. זה פער קטן, אבל הוא לא אפס: זו כמעט עשירית מזמן הנפילה, והגרר מסביר אותו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "y_{\\text{dart}} = x\\tan\\theta - \\tfrac12\\,g\\,t^2",
      text: {
        en: "Height of the dart: the height of the line of aim at that distance, less the fall.",
        he: "הגובה של החץ: הגובה של קו הכיוון במרחק הזה, פחות הנפילה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "y_{\\text{monkey}} = H - \\tfrac12\\,g\\,t^2",
      text: {
        en: "Height of the monkey, which hung at H. The fall is the same.",
        he: "הגובה של הקוף, שהיה תלוי בגובה H. הנפילה זהה.",
      },
    },
    {
      tex: "t = \\frac{D}{v_0\\cos\\theta}",
      text: {
        en: "When the dart has crossed the horizontal distance D. At that moment the line of aim is at the height H, so the two heights are equal.",
        he: "הרגע שבו החץ עבר את המרחק האופקי D. באותו רגע קו הכיוון נמצא בגובה H, ולכן שני הגבהים שווים.",
      },
    },
    {
      tex: "v_0 > \\sqrt{\\frac{g\\,(D^2 + H^2)}{2H}}",
      text: {
        en: "The speed the dart needs to arrive before both are on the ground.",
        he: "המהירות שהחץ צריך כדי להגיע לפני ששניהם על הקרקע.",
      },
    },
    {
      tex: "\\Delta y = g\\left(T\\tau - \\tfrac12\\,\\tau^2\\right)",
      text: {
        en: "How far above the dart the monkey is if it lets go a time τ too late and the dart needs the time T.",
        he: "כמה גבוה מעל החץ נמצא הקוף אם הוא מרפה באיחור של τ, והחץ זקוק לזמן T.",
      },
    },
  ],
  table: {
    title: { en: "Where they meet", he: "היכן הם נפגשים" },
    intro: {
      en: "For a monkey 9 m away and 5 m up, a dart from ground level and no air. The faster the dart, the less time both have to fall.",
      he: "לקוף במרחק ⁦9 m⁩ ובגובה ⁦5 m⁩, חץ שנורה מגובה הקרקע, ובלי אוויר. ככל שהחץ מהיר יותר, לשניהם יש פחות זמן ליפול.",
    },
    header: [
      { en: "Speed of the dart", he: "מהירות החץ" },
      { en: "Time of flight", he: "זמן מעוף" },
      { en: "Both have fallen", he: "שניהם נפלו" },
      { en: "They meet at", he: "נפגשים בגובה" },
    ],
    rows: [
      [
        "9 m/s",
        { en: "The dart lands first", he: "החץ נוחת קודם" },
        "–",
        "–",
      ],
      [
        "11 m/s",
        "0.94 s",
        "4.30 m",
        "0.70 m",
      ],
      [
        "14 m/s",
        "0.74 s",
        "2.65 m",
        "2.35 m",
      ],
      [
        "16 m/s",
        "0.64 s",
        "2.03 m",
        "2.97 m",
      ],
      [
        "20 m/s",
        "0.51 s",
        "1.30 m",
        "3.70 m",
      ],
      [
        "28 m/s",
        "0.37 s",
        "0.66 m",
        "4.34 m",
      ],
      [
        { en: "300 m/s, a rifle bullet", he: "⁦300 m/s⁩, קליע של רובה" },
        "0.034 s",
        "0.6 cm",
        "4.99 m",
      ],
    ],
  },
  timeline: [
    {
      year: "1609",
      title: { en: "Galileo states the idea", he: "גלילאו מנסח את הרעיון" },
      text: {
        en: "In a letter of 11 February to Antonio de' Medici he writes that shots fired level from the same height take equal times to reach the ground, whatever the distance.",
        he: "במכתב מ־11 בפברואר לאנטוניו דה מדיצ׳י הוא כותב שיריות אופקיות מאותו גובה מגיעות לקרקע בזמנים שווים, ולא משנה מה המרחק.",
      },
    },
    {
      year: "1632",
      title: { en: "A cannon on a tower", he: "תותח על מגדל" },
      text: {
        en: "In the *Dialogue* Galileo lets his speakers marvel that a ball sent ten thousand yards should land together with one that is simply dropped.",
        he: "ב*דיאלוג* גלילאו נותן לדוברים שלו להתפלא על כך שכדור שנשלח למרחק עשרת אלפים יארד נוחת יחד עם כדור שפשוט נשמט.",
      },
    },
    {
      year: "1638",
      title: { en: "The two motions combined", he: "שתי התנועות יחד" },
      text: {
        en: "The Fourth Day of *Two New Sciences* builds the parabola from a steady motion along and an accelerated motion down, and says that neither disturbs the other.",
        he: "היום הרביעי של *שני מדעים חדשים* בונה את הפרבולה מתנועה קדימה במהירות קבועה ומתנועה מואצת למטה, ואומר שאף אחת מהן לא מפריעה לשנייה.",
      },
    },
    {
      year: "1667",
      title: { en: "The Florentine experiment in print", he: "הניסוי מפירנצה בדפוס" },
      text: {
        en: "The *Saggi* of the Accademia del Cimento report the shots from the fortress of Livorno: four and a half swings of the pendulum for the fired ball, four for the dropped one.",
        he: "ה־*Saggi* של האקדמיה דל צ׳ימנטו מדווחים על היריות מהמבצר בליבורנו: ארבע תנודות וחצי של המטוטלת לכדור שנורה, ארבע לכדור שנשמט.",
      },
    },
    {
      year: "2009",
      title: { en: "A bullet on television", he: "קליע בטלוויזיה" },
      text: {
        en: "*MythBusters* fires one bullet and drops another. They land about 0.04 s apart.",
        he: "*מכסחי המיתוסים* יורים קליע אחד ושומטים אחר. הם נוחתים בהפרש של כ־⁦0.04 s⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Should the hunter aim at the monkey or below it?", he: "האם הצייד צריך לכוון אל הקוף או מתחתיו?" },
      answer: {
        en: "Straight at it, if it lets go at the instant of the shot. The dart and the monkey then fall by the same amount, and the dart arrives where the monkey is.",
        he: "ישר אליו, אם הוא מרפה ברגע הירייה. החץ והקוף נופלים אז באותה מידה, והחץ מגיע למקום שבו הקוף נמצא.",
      },
    },
    {
      question: { en: "Does the speed of the dart matter?", he: "האם מהירות החץ חשובה?" },
      answer: {
        en: "Not for the hit, as long as the dart gets there before it lands. The speed only decides how high they meet: a faster dart leaves less time to fall.",
        he: "לא לעצם הפגיעה, כל עוד החץ מגיע לפני שהוא נוחת. המהירות קובעת רק באיזה גובה הם נפגשים: חץ מהיר יותר משאיר פחות זמן לנפילה.",
      },
    },
    {
      question: { en: "Does it still work if the monkey is heavier than the dart?", he: "האם זה עובד גם אם הקוף כבד מהחץ?" },
      answer: {
        en: "Yes. Without air all bodies fall equally fast, whatever their mass.",
        he: "כן. בלי אוויר כל הגופים נופלים באותו קצב, ולא משנה מה המסה שלהם.",
      },
    },
    {
      question: { en: "What if the monkey does not let go?", he: "ומה אם הקוף לא מרפה?" },
      answer: {
        en: "Then the dart passes below it, by the distance it falls on the way. At 16 m/s over 9 m that is about 2 m. To hit a monkey that stays put, the hunter must aim above it.",
        he: "אז החץ עובר מתחתיו, במרחק ששווה לנפילה שלו בדרך. ב־⁦16 m/s⁩ לאורך ⁦9 m⁩ אלה כ־⁦2 m⁩. כדי לפגוע בקוף שנשאר במקומו, הצייד צריך לכוון מעליו.",
      },
    },
    {
      question: { en: "Is this what real hunters do?", he: "האם כך עושים ציידים אמיתיים?" },
      answer: {
        en: "No, it is a thought experiment that became a classroom demonstration. A real animal reacts late, and a real dart is slowed by the air.",
        he: "לא, זה ניסוי מחשבתי שהפך להדגמה בכיתה. חיה אמיתית מגיבה באיחור, וחץ אמיתי מואט על ידי האוויר.",
      },
    },
  ],
  related: [
    "projectile-motion",
    "free-fall",
    "parabola",
    "vector",
    "equivalence-principle",
    "range",
    "drag",
  ],
  links: [
    {
      url: "https://lecdem.physics.umd.edu/tools-and-resources/lecdem-blog/595-demo-highlight-projectile-motion-pellet-and-falling-target-blog.html",
      label: { en: "Demonstration: pellet and falling target", he: "הדגמה: כדורית ומטרה נופלת" },
      publisher: "University of Maryland",
    },
    {
      url: "https://lecdem.physics.umd.edu/c/c2/778-c2-22.html",
      label: { en: "Demonstration C2-22: monkey and hunter", he: "הדגמה C2-22: הקוף והצייד" },
      publisher: "University of Maryland",
    },
    {
      url: "https://animations.physics.unsw.edu.au/jw/monkey_hunter.html",
      label: { en: "The monkey and the hunter", he: "הקוף והצייד" },
      publisher: "University of New South Wales",
    },
    {
      url: "https://en.wikipedia.org/wiki/Monkey_and_hunter",
      label: { en: "Monkey and hunter", he: "הקוף והצייד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://etheses.whiterose.ac.uk/7912/1/C%20France%20Corrected%20final%20thesis%20for%20deposit.pdf",
      label: { en: "Gunnery and the struggle for the new science (thesis), with the experiments at Livorno", he: "התותחנות והמאבק על המדע החדש (עבודת דוקטור), עם הניסויים בליבורנו" },
      publisher: "University of Leeds",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_244to279.html",
      label: { en: "Galileo's Two New Sciences, the Fourth Day", he: "״שני מדעים חדשים״ של גלילאו, היום הרביעי" },
      publisher: "University of Virginia",
    },
    {
      url: "https://colgatephys111.blogspot.com/2011/11/physics-of-bullet-drop-problem.html",
      label: { en: "Physics of the bullet drop problem", he: "הפיזיקה של בעיית הקליע הנופל" },
      publisher: "Colgate University",
    },
    {
      url: "https://vttoth.com/CMS/physics-notes/121",
      label: { en: "The MythBusters bullets and air resistance (Viktor Toth)", he: "הקליעים של ״מכסחי המיתוסים״ והתנגדות האוויר (ויקטור טות)" },
      publisher: "vttoth.com",
    },
  ],
};
