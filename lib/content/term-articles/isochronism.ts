import type { TermArticle } from "./types";

export const isochronism: TermArticle = {
  seo: {
    title: {
      en: "Isochronism: Does a Pendulum Keep Equal Time?",
      he: "איזוכרוניות: האם כל תנודה של מטוטלת שווה?",
    },
    description: {
      en: "Isochronism means every swing takes the same time, wide or narrow. See where the pendulum obeys, how far it strays, and how Huygens fixed it.",
      he: "איזוכרוניות פירושה שכל תנודה נמשכת אותו זמן, רחבה או צרה. ראו מתי המטוטלת מצייתת, בכמה היא סוטה, ואיך הויגנס תיקן את זה.",
    },
  },
  definition: [
    {
      en: "Isochronism is the property of an oscillator whose period does not depend on how far it swings. A wide swing and a narrow one take the same time, because the wide swing covers more ground at a higher speed.",
      he: "איזוכרוניות היא תכונה של מתנד שזמן המחזור שלו לא תלוי ברוחב התנודה. תנודה רחבה ותנודה צרה נמשכות אותו זמן, כי התנודה הרחבה עוברת דרך ארוכה יותר במהירות גבוהה יותר.",
    },
    {
      en: "It is what makes an oscillator useful for keeping time. Friction makes every swing shrink, and no clock pushes its pendulum with exactly the same force each time. If the period depended on the size of the swing, the clock would run unevenly. An isochronous oscillator does not care.",
      he: "בזכות התכונה הזאת מתנד מתאים למדידת זמן. החיכוך מקטין כל תנודה, ואין שעון שדוחף את המטוטלת בדיוק באותו כוח בכל פעם. אילו זמן המחזור היה תלוי בגודל התנודה, השעון היה מתקדם בקצב לא אחיד. למתנד איזוכרוני זה לא משנה.",
    },
    {
      en: "The famous example is the pendulum, and the pendulum only comes close. Its period grows slowly with the angle of release. At 5° it is 0.05 % longer than for a tiny swing, at 15° 0.4 %, at 60° already 7 %. [[person:galileo-galilei|Galileo]] believed the swings were exactly equal. The figure uses the exact equation, so the wide pendulum really falls behind.",
      he: "הדוגמה המפורסמת היא המטוטלת, והמטוטלת רק מתקרבת לזה. זמן המחזור שלה גדל לאט עם זווית השחרור. ב־5° הוא ארוך ב־0.05% מזה של תנודה זעירה, ב־15° ב־0.4%, וב־60° כבר ב־7%. [[person:galileo-galilei|גלילאו]] האמין שהתנודות שוות בדיוק. האיור משתמש במשוואה המדויקת, ולכן המטוטלת הרחבה באמת מפגרת.",
    },
    {
      scene: "IsochronismScene",
      caption: {
        en: "Two pendulums of equal length, let go from different angles. They start together, but the wide swing takes longer, and after a few swings the two curves are clearly out of step. Make both angles small and they stay together.",
        he: "שתי מטוטלות באורך שווה, משוחררות מזוויות שונות. הן מתחילות יחד, אבל התנודה הרחבה נמשכת יותר, ואחרי כמה תנודות רואים בבירור ששתי העקומות לא מתואמות. הקטינו את שתי הזוויות והן יישארו יחד.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where equal times come from", he: "מאיפה באים הזמנים השווים" },
      blocks: [
        {
          en: "An oscillator is isochronous when the [[term:restoring-force|restoring force]] is proportional to the distance from the middle. Double the swing and the force doubles, so do the acceleration and the speed at every stage, and the time stays the same. This is the [[term:simple-harmonic-oscillator|simple harmonic oscillator]].",
          he: "מתנד הוא איזוכרוני כש[[term:restoring-force|הכוח המשחזר]] פרופורציוני למרחק מהאמצע. הכפילו את התנודה והכוח יוכפל, וכך גם התאוצה והמהירות בכל שלב, והזמן יישאר אותו זמן. זהו [[term:simple-harmonic-oscillator|המתנד ההרמוני הפשוט]].",
        },
        {
          en: "On a pendulum the pull along the arc is proportional to $\\sin\\theta$, not to $\\theta$. For small angles the two are almost equal, and the period depends only on the length of the string and the strength of gravity. For large angles $\\sin\\theta$ lags behind $\\theta$. The pull is weaker than it would have to be, and the swing takes longer.",
          he: "במטוטלת המשיכה לאורך הקשת פרופורציונית ל־$\\sin\\theta$, ולא ל־$\\theta$. בזוויות קטנות השניים כמעט שווים, וזמן המחזור תלוי רק באורך החוט ובעוצמת הכבידה. בזוויות גדולות $\\sin\\theta$ מפגר אחרי $\\theta$. המשיכה חלשה מהנדרש, והתנודה נמשכת יותר זמן.",
        },
        {
          scene: "PendulumPeriodScene",
          caption: {
            en: "What does set the period: length and gravity. The bob is always released at 10°, where the small-angle formula is good to 0.2 %. Change the length or move to another world and the rhythm changes.",
            he: "מה כן קובע את זמן המחזור: האורך והכבידה. המשקולת משתחררת תמיד ב־10°, ושם הנוסחה לזוויות קטנות מדויקת עד כדי 0.2%. שנו את האורך או עברו לעולם אחר, והקצב ישתנה.",
          },
        },
      ],
    },
    {
      title: { en: "Huygens makes it exact", he: "הויגנס הופך את זה למדויק" },
      blocks: [
        {
          en: "[[person:christiaan-huygens|Christiaan Huygens]] built the first successful [[term:pendulum-clock|pendulum clock]] in 1656, and he knew that wide swings take slightly longer. In 1659 he found the cure. If the bob follows a [[term:cycloid|cycloid]] instead of a circle, the pull along the path is exactly proportional to the distance along it, and every swing takes the same time. That makes the cycloid the [[term:tautochrone|tautochrone]], the curve of equal times.",
          he: "[[person:christiaan-huygens|כריסטיאן הויגנס]] בנה ב־1656 את [[term:pendulum-clock|שעון המטוטלת]] המוצלח הראשון, והוא ידע שתנודות רחבות נמשכות מעט יותר. ב־1659 הוא מצא את התרופה. אם המשקולת נעה על [[term:cycloid|ציקלואידה]] במקום על מעגל, המשיכה לאורך המסלול פרופורציונית בדיוק למרחק לאורכו, וכל תנודה נמשכת אותו זמן. לכן הציקלואידה היא [[term:tautochrone|הטאוטוכרונה]], עקומת הזמנים השווים.",
        },
        {
          en: "To guide the bob he hung the string between two curved metal cheeks. The string wraps on them as it swings out, which shortens its free part by just the right amount. The right shape for the cheeks is again a cycloid.",
          he: "כדי לכוון את המשקולת הוא תלה את החוט בין שתי לחיי מתכת מעוקלות. כשהחוט נוטה הצידה הוא נכרך עליהן, והחלק החופשי שלו מתקצר בדיוק במידה הנכונה. גם הצורה הנכונה של הלחיים היא ציקלואידה.",
        },
        {
          scene: "CycloidPendulumScene",
          caption: {
            en: "Huygens's cheeks bend the path into a cycloid. With the cheeks on, the wide and the small pendulum cross the middle together every time. Turn them off and the wide one falls behind.",
            he: "הלחיים של הויגנס מעקמות את המסלול לציקלואידה. עם הלחיים, המטוטלת הרחבה והקטנה חוצות את האמצע יחד בכל פעם. הסירו אותן, והרחבה תפגר.",
          },
        },
        {
          en: "In practice clockmakers took a simpler road. The anchor escapement, in use from about 1670, let the pendulum swing through only a few degrees, where the error is small and hardly changes.",
          he: "בפועל השענים בחרו בדרך פשוטה יותר. מחגר העוגן, שהיה בשימוש מסביבות 1670, הניח למטוטלת להתנדנד רק בכמה מעלות, שם השגיאה קטנה וכמעט לא משתנה.",
        },
      ],
    },
    {
      title: { en: "Isochronism beyond the pendulum", he: "איזוכרוניות מעבר למטוטלת" },
      blocks: [
        {
          en: "A mass on a spring is isochronous as long as the spring obeys Hooke's law, that is, as long as its force grows in proportion to the stretch. The balance wheel of a mechanical watch uses the same idea with a coiled spring, so the watch can be tilted and carried, which a pendulum cannot. Overstretch the spring and the equal times are gone.",
          he: "מסה על קפיץ היא איזוכרונית כל עוד הקפיץ מציית לחוק הוק, כלומר כל עוד הכוח שלו גדל ביחס ישר למתיחה. גלגל האיזון בשעון מכני משתמש באותו רעיון עם קפיץ ספירלי, ולכן אפשר להטות את השעון ולשאת אותו, מה שאי אפשר לעשות עם מטוטלת. מתחו את הקפיץ יותר מדי, והזמנים השווים ייעלמו.",
        },
        {
          en: "A charged particle circling in a uniform magnetic field is another case. A faster particle runs round a larger circle, and the two effects cancel: the time for one turn is the same. The cyclotron depends on this, because an electric field reversing at a fixed rate can keep pushing the particles in step. Close to the speed of light the turns get longer and the rhythm is lost. Machines called isochronous cyclotrons restore it by making the field stronger towards the edge.",
          he: "מקרה נוסף הוא חלקיק טעון שחג בשדה מגנטי אחיד. חלקיק מהיר יותר נע במעגל גדול יותר, ושתי ההשפעות מתקזזות: הזמן לסיבוב אחד נשאר זהה. הציקלוטרון מסתמך על כך, כי שדה חשמלי שמתהפך בקצב קבוע יכול להמשיך לדחוף את החלקיקים בתיאום. קרוב למהירות האור הסיבובים מתארכים והקצב אובד. מכונות שנקראות ציקלוטרונים איזוכרוניים מחזירות אותו בעזרת שדה שמתחזק לקראת השוליים.",
        },
      ],
    },
    {
      title: { en: "The chandelier of Pisa", he: "הנברשת של פיזה" },
      blocks: [
        {
          en: "The story is told everywhere: in 1583 the student Galileo watches a lamp swing in Pisa cathedral and times it with his pulse. It comes from his pupil and biographer Vincenzo Viviani, who wrote in 1654, long after the event and after Galileo's death. The bronze lamp that visitors are shown today was hung only around 1587. Another lamp from the time survives in the Camposanto nearby, so the scene is possible, but nothing from 1583 confirms it.",
          he: "הסיפור מסופר בכל מקום: ב־1583 הסטודנט גלילאו מביט במנורה שמתנדנדת בקתדרלה של פיזה ומודד את הזמן לפי הדופק שלו. מקורו בתלמידו ובביוגרף שלו, וינצ׳נצו ויויאני, שכתב ב־1654, הרבה אחרי האירוע ואחרי מותו של גלילאו. מנורת הארד שמראים היום למבקרים נתלתה רק סביב 1587. מנורה אחרת מאותה תקופה נשמרה בקמפוסנטו הסמוך, כך שהסיפור אפשרי, אבל אין דבר מ־1583 שמאשר אותו.",
        },
        {
          en: "The first firm evidence is a letter of 1602 from Galileo to Guidobaldo del Monte. In it he claims that pendulums of equal length swing in equal times, and admits that he has not been able to prove it.",
          he: "העדות המוצקה הראשונה היא מכתב מ־1602 מגלילאו לגווידובלדו דל מונטה. הוא טוען בו שמטוטלות באורך שווה מתנדנדות בזמנים שווים, ומודה שלא הצליח להוכיח זאת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_0 = 2\\pi\\sqrt{\\frac{L}{g}}",
      text: {
        en: "Period of a pendulum for very small swings. The release angle does not appear, and neither does the mass.",
        he: "זמן המחזור של מטוטלת בתנודות קטנות מאוד. זווית השחרור לא מופיעה בנוסחה, וגם המסה לא.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    },
    {
      tex: "T = 4\\sqrt{\\frac{L}{g}}\\;K\\!\\left(\\sin\\tfrac{\\theta_0}{2}\\right) \\approx T_0\\left(1 + \\frac{\\theta_0^2}{16}\\right)",
      text: {
        en: "The exact period for a release angle θ₀, with K the complete elliptic integral, and its first correction, with θ₀ in radians.",
        he: "זמן המחזור המדויק לזווית שחרור θ₀, כש־K הוא האינטגרל האליפטי השלם, והתיקון הראשון שלו, כש־θ₀ ברדיאנים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{m}{k}}",
      text: {
        en: "A mass m on a spring of stiffness k. Within the range of Hooke's law this holds for every amplitude.",
        he: "מסה m על קפיץ שקשיחותו k. בתחום של חוק הוק זה נכון לכל משרעת.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    },
    {
      tex: "T = \\frac{2\\pi m}{|q|\\,B}",
      text: {
        en: "Time for one turn of a particle of mass m and charge q in a magnetic field B, at speeds well below that of light. Neither the speed nor the radius appears.",
        he: "הזמן לסיבוב אחד של חלקיק שמסתו m ומטענו q בשדה מגנטי B, במהירויות נמוכות בהרבה ממהירות האור. המהירות והרדיוס לא מופיעים בנוסחה.",
      },
    },
  ],
  table: {
    title: { en: "How far a pendulum strays from equal time", he: "בכמה מטוטלת סוטה מזמנים שווים" },
    intro: {
      en: "Release angle from the vertical, the exact extra period, and what a clock would lose in a day if it had been set for very tiny swings. The length of the pendulum makes no difference. At 60° the loss is 1 hour 38 minutes.",
      he: "זווית השחרור מהאנך, התוספת המדויקת לזמן המחזור, והפיגור היומי של שעון שכוון לתנודות זעירות. אורך המטוטלת לא משנה. ב־60° הפיגור הוא שעה ו־38 דקות.",
    },
    header: [
      { en: "Release angle", he: "זווית השחרור" },
      { en: "Extra period", he: "תוספת לזמן המחזור" },
      { en: "Lost per day", he: "פיגור ביממה" },
    ],
    rows: [
      ["1°", "0.0019 %", "1.6 s"],
      ["2°", "0.0076 %", "6.6 s"],
      ["5°", "0.048 %", "41 s"],
      ["10°", "0.19 %", "164 s"],
      ["15°", "0.43 %", "370 s"],
      ["30°", "1.7 %", "1478 s"],
      ["60°", "7.3 %", "5892 s"],
      ["90°", "18 %", "13201 s"],
    ],
  },
  timeline: [
    {
      year: "1583",
      title: { en: "The lamp in the cathedral, by legend", he: "המנורה בקתדרלה, לפי האגדה" },
      text: {
        en: "Viviani's later account places Galileo's discovery in this year. No document of the time mentions it.",
        he: "הסיפור המאוחר של ויויאני ממקם את התגלית של גלילאו בשנה הזאת. אף מסמך מאותה תקופה לא מזכיר אותה.",
      },
    },
    {
      year: "1602",
      title: { en: "Galileo's letter", he: "המכתב של גלילאו" },
      text: {
        en: "He tells Guidobaldo del Monte that swings along large and small arcs take equal times. It is his first written statement of isochronism.",
        he: "הוא כותב לגווידובלדו דל מונטה שתנודות בקשתות גדולות וקטנות נמשכות זמן שווה. זו הפעם הראשונה שהוא מנסח את האיזוכרוניות בכתב.",
      },
    },
    {
      year: { en: "By the 1640s", he: "עד שנות ה־40 של המאה ה־17" },
      title: { en: "Mersenne finds it is not exact", he: "מרסן מגלה שזה לא מדויק" },
      text: {
        en: "Marin Mersenne notices that the period does depend on the amplitude, and that equal times hold well only for small swings.",
        he: "מרן מרסן שם לב שזמן המחזור כן תלוי במשרעת, ושהזמנים שווים בקירוב טוב רק בתנודות קטנות.",
      },
    },
    {
      year: "1656",
      title: { en: "The pendulum clock", he: "שעון המטוטלת" },
      text: {
        en: "Huygens joins a pendulum to a clock. He dated the invention to Christmas Day and patented it the next year.",
        he: "הויגנס מחבר מטוטלת לשעון. הוא תיארך את ההמצאה ליום חג המולד ורשם עליה פטנט בשנה שאחריה.",
      },
    },
    {
      year: "1659",
      title: { en: "The cycloid", he: "הציקלואידה" },
      text: {
        en: "Huygens proves that a pendulum whose bob follows a cycloid is exactly isochronous.",
        he: "הויגנס מוכיח שמטוטלת שהמשקולת שלה נעה על ציקלואידה היא איזוכרונית בדיוק.",
      },
    },
    {
      year: { en: "About 1670", he: "סביב 1670" },
      title: { en: "The anchor escapement", he: "מחגר העוגן" },
      text: {
        en: "English clocks begin to swing their pendulums through only a few degrees. Who invented the mechanism is disputed.",
        he: "בשעונים אנגליים המטוטלות מתחילות להתנדנד בכמה מעלות בלבד. על זהות הממציא של המנגנון יש מחלוקת.",
      },
    },
    {
      year: "1673",
      title: { en: "*Horologium Oscillatorium*", he: "*Horologium Oscillatorium*" },
      text: {
        en: "Huygens publishes the proof, the cheeks and the clock in one book.",
        he: "הויגנס מפרסם את ההוכחה, את הלחיים ואת השעון בספר אחד.",
      },
    },
    {
      year: "1675",
      title: { en: "The balance spring", he: "קפיץ האיזון" },
      text: {
        en: "Huygens announces a watch controlled by a spiral spring, which gives a nearly isochronous oscillator that can be carried. [[person:robert-hooke|Robert Hooke]] claims the idea as his.",
        he: "הויגנס מכריז על שעון שקפיץ ספירלי מווסת אותו, וכך מתקבל מתנד כמעט איזוכרוני שאפשר לשאת. [[person:robert-hooke|רוברט הוק]] טוען שהרעיון שלו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is a pendulum really isochronous?", he: "האם מטוטלת באמת איזוכרונית?" },
      answer: {
        en: "Only approximately. The period grows with the release angle: by 0.05 % at 5° and by 18 % at 90°. For swings of a few degrees the difference is too small to notice without a good clock.",
        he: "רק בקירוב. זמן המחזור גדל עם זווית השחרור: ב־0.05% ב־5° וב־18% ב־90°. בתנודות של כמה מעלות ההבדל קטן מכדי להבחין בו בלי שעון טוב.",
      },
    },
    {
      question: { en: "Who discovered isochronism?", he: "מי גילה את האיזוכרוניות?" },
      answer: {
        en: "Galileo was the first known to claim it for the pendulum, in a letter of 1602. Huygens proved in 1659 that it holds exactly only when the bob follows a cycloid.",
        he: "גלילאו הוא הראשון שידוע שטען זאת לגבי המטוטלת, במכתב מ־1602. הויגנס הוכיח ב־1659 שזה נכון בדיוק רק כשהמשקולת נעה על ציקלואידה.",
      },
    },
    {
      question: { en: "Does a heavier pendulum swing faster?", he: "האם מטוטלת כבדה יותר מתנדנדת מהר יותר?" },
      answer: {
        en: "No. A heavier bob is pulled harder but is also harder to move, and the two cancel. Length and gravity set the period, with a small effect from the angle.",
        he: "לא. משקולת כבדה יותר נמשכת חזק יותר, אבל גם קשה יותר להזיז אותה, והשניים מתקזזים. האורך והכבידה קובעים את זמן המחזור, ולזווית יש השפעה קטנה.",
      },
    },
    {
      question: { en: "Why is isochronism important for clocks?", he: "למה איזוכרוניות חשובה לשעונים?" },
      answer: {
        en: "The swing of a real clock changes a little with friction and with the force of its spring or weight. If the period does not depend on the swing, the clock keeps its rate anyway.",
        he: "התנודה של שעון אמיתי משתנה מעט עם החיכוך ועם הכוח של הקפיץ או המשקולת. אם זמן המחזור לא תלוי ברוחב התנודה, השעון שומר על הקצב בכל זאת.",
      },
    },
  ],
  related: [
    "tautochrone",
    "cycloid",
    "pendulum-clock",
    "simple-harmonic-oscillator",
    "restoring-force",
    "elliptic-integral",
    "frequency",
  ],
  links: [
    {
      url: "https://museogalileo.it/en/galileo/life.html",
      label: {
        en: "Galileo's life: the lantern of 1583 and the letter of 1602",
        he: "חיי גלילאו: המנורה של 1583 והמכתב מ־1602",
      },
      publisher: "Museo Galileo",
    },
    {
      url: "https://brunelleschi.imss.fi.it/itineraries/place/CathedralOfSantaMaria.html",
      label: { en: "Pisa cathedral and the two lamps", he: "הקתדרלה של פיזה ושתי המנורות" },
      publisher: "Museo Galileo",
    },
    {
      url: "https://catalogue.museogalileo.it/indepth/IsochronismPendulum.html",
      label: { en: "Isochronism of the pendulum", he: "האיזוכרוניות של המטוטלת" },
      publisher: "Museo Galileo",
    },
    {
      url: "https://www.lindahall.org/about/news/scientist-of-the-day/christian-huygens/",
      label: { en: "Huygens, his clock and the cycloidal cheeks", he: "הויגנס, השעון שלו והלחיים הציקלואידיות" },
      publisher: "Linda Hall Library",
    },
  ],
};
