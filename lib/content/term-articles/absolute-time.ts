import type { TermArticle } from "./types";

export const absoluteTime: TermArticle = {
  seo: {
    title: { en: "Absolute Time: Newton's Idea and Why Einstein Dropped It", he: "זמן מוחלט: הרעיון של ניוטון ולמה איינשטיין ויתר עליו" },
    description: {
      en: "Absolute time is Newton's single time, the same for everyone everywhere. What he meant by it, what Einstein found missing, and how clocks settled it.",
      he: "זמן מוחלט הוא הזמן היחיד של ניוטון, זהה לכולם ובכל מקום. למה התכוון ניוטון, מה מצא איינשטיין שחסר בו, ואיך השעונים הכריעו.",
    },
  },
  definition: [
    {
      en: "Absolute time is the idea that there is one time for the whole universe. It passes at the same rate everywhere, whether or not anything happens, and all observers agree about it however they move. If two events happen together for one observer, they happen together for all.",
      he: "זמן מוחלט הוא הרעיון שיש זמן אחד לכל היקום. הוא חולף באותו קצב בכל מקום, בין שקורה משהו ובין שלא, וכל הצופים מסכימים עליו, לא משנה איך הם נעים. אם שני אירועים קורים יחד בעיני צופה אחד, הם קורים יחד בעיני כולם.",
    },
    {
      en: "[[person:isaac-newton|Newton]] built his mechanics on it, and daily life still does. It is not true. Observers who move past each other disagree about which distant events are simultaneous, and their clocks do not keep in step. At ordinary speeds the difference is so small that nobody noticed it before the twentieth century.",
      he: "[[person:isaac-newton|ניוטון]] בנה עליו את המכניקה שלו, וגם חיי היומיום נשענים עליו. הוא לא נכון. צופים שחולפים זה על פני זה לא מסכימים אילו אירועים רחוקים הם בו־זמניים, והשעונים שלהם לא נשארים מתואמים. במהירויות רגילות ההבדל קטן כל כך, שאיש לא הבחין בו לפני המאה העשרים.",
    },
    {
      scene: "SharedNowScene",
      caption: {
        en: "For Newton a traveller shares our “now”; for Einstein it is tilted. Flashes A and B happen together at home. Choose a rule and a speed, and read off when the traveller's clocks put them. The lines join events that the traveller calls simultaneous.",
        he: "אצל ניוטון הנוסע שותף ל״עכשיו״ שלנו; אצל איינשטיין הוא נטוי. ההבזקים A ו־B קורים יחד בבית. בחרו כלל ומהירות, וקראו מתי הם קרו לפי השעונים של הנוסע. הקווים מחברים אירועים שהנוסע קורא להם בו־זמניים.",
      },
    },
    {
      en: "With Newton's rule the lines of “now” stay level whatever the speed is. With Einstein's rule they tilt. A traveller at 0.6 of the speed of light puts flash B, which lies ahead, 3 seconds before the moment of passing us, and flash A 3 seconds after it. These are not errors caused by the time light takes to arrive. That has been taken off already.",
      he: "לפי הכלל של ניוטון, הקווים של ״עכשיו״ נשארים אופקיים בכל מהירות. לפי הכלל של איינשטיין הם נוטים. אצל נוסע שנע ב־0.6 ממהירות האור, הבזק B, שנמצא בכיוון נסיעתו, קורה 3 שניות לפני הרגע שבו הוא חולף על פנינו, והבזק A קורה 3 שניות אחריו. אלה לא שגיאות שנובעות מהזמן שדרוש לאור כדי להגיע. את הזמן הזה כבר החסרנו.",
    },
  ],
  sections: [
    {
      title: { en: "What Newton said", he: "מה ניוטון אמר" },
      blocks: [
        {
          en: "In a note near the beginning of the *Principia*, Newton separated two things that share one word. “Absolute, true, and mathematical time, of itself, and from its own nature, flows equably without relation to anything external.” What we call hours, days and years is only a measure of it, taken from some motion, and may be more or less accurate.",
          he: "בהערה סמוך לתחילת ה־*Principia* הפריד ניוטון בין שני דברים שנקראים באותה מילה. ״זמן מוחלט, אמיתי ומתמטי, מעצמו ומטבעו, זורם באופן שווה, בלי יחס לשום דבר חיצוני.״ מה שאנחנו קוראים לו שעות, ימים ושנים הוא רק מידה שלו, שלקוחה מתנועה כלשהי, ויכולה להיות מדויקת יותר או פחות.",
        },
        {
          en: "He was careful about the measure. Even the day is not quite even, and astronomers correct for it. It may be, he added, that there is no perfectly regular motion at all by which time could be measured exactly. The flow of absolute time itself would not be touched by that.",
          he: "במידה עצמה הוא נזהר. אפילו היממה אינה אחידה לגמרי, והאסטרונומים מתקנים זאת. ייתכן, הוסיף, שאין בכלל תנועה סדירה לחלוטין שאפשר למדוד בה את הזמן במדויק. לזרימה של הזמן המוחלט עצמו זה לא היה משנה דבר.",
        },
        {
          en: "[[person:gottfried-wilhelm-leibniz|Leibniz]] objected that time is only the order in which things happen, and that without things there would be no time. In the nineteenth century [[person:ernst-mach|Ernst Mach]] was blunter. A time that cannot be compared with any motion has no use in science, and he called it “an idle metaphysical conception”.",
          he: "[[person:gottfried-wilhelm-leibniz|לייבניץ]] התנגד: הזמן הוא רק הסדר שבו דברים קורים, ובלי דברים לא היה זמן. במאה ה־19 התבטא [[person:ernst-mach|ארנסט מאך]] בחריפות רבה יותר. לזמן שאי אפשר להשוות לשום תנועה אין שימוש במדע, והוא קרא לו ״מושג מטפיזי בטל״.",
        },
      ],
    },
    {
      title: { en: "The question nobody had asked", he: "השאלה שאיש לא שאל" },
      blocks: [
        {
          en: "How do you know that something far away happens *now*? In 1898 [[person:henri-poincare|Henri Poincaré]] pointed out that we have no direct sense of it. Astronomers and telegraph engineers use rules to compare distant clocks, and the rules contain an assumption about the speed of the signals.",
          he: "איך אתם יודעים שמשהו רחוק קורה *עכשיו*? ב־1898 הצביע [[person:henri-poincare|אנרי פואנקרה]] על כך שאין לנו תחושה ישירה של זה. אסטרונומים ומהנדסי טלגרף משתמשים בכללים כדי להשוות שעונים רחוקים, ובכללים האלה יש הנחה על מהירות האותות.",
        },
        {
          en: "In 1905 [[person:albert-einstein|Einstein]] made such a rule his starting point. Two clocks at a distance are set together if light needs the same time on the way out as on the way back. Everyone can set clocks in this way. But light has the same speed for every observer, so two observers in relative motion who both follow the rule end up with settings that do not agree. He concluded that we cannot give any absolute meaning to the word *simultaneous*. The full argument is in the [[/relativity/relative-simultaneity|topic on simultaneity]].",
          he: "ב־1905 הפך [[person:albert-einstein|איינשטיין]] כלל כזה לנקודת המוצא שלו. שני שעונים רחוקים זה מזה מסונכרנים אם האור זקוק לאותו זמן בדרך הלוך ובדרך חזור. כל אחד יכול לכוון שעונים כך. אבל מהירות האור זהה אצל כל הצופים, ולכן שני צופים שנעים זה ביחס לזה, ושניהם פועלים לפי הכלל, מכוונים את השעונים באופן שלא מתאים. הוא הסיק שאי אפשר לתת משמעות מוחלטת למילה *בו־זמני*. הטיעון המלא נמצא ב[[/relativity/relative-simultaneity|נושא על הבו־זמניות]].",
        },
      ],
    },
    {
      title: { en: "Why it went unnoticed", he: "למה לא הבחינו בזה" },
      blocks: [
        {
          en: "A clock that moves past you runs slow, by a factor that depends on the square of its speed. In an airliner it loses 30 billionths of a second a day. The first pendulum clocks of the 1650s were wrong by about 15 seconds a day, half a billion times more.",
          he: "שעון שחולף על פניכם הולך לאט, לפי גורם שתלוי בריבוע המהירות שלו. במטוס נוסעים הוא מפסיד 30 מיליארדיות השנייה ביממה. שעוני המטוטלת הראשונים, משנות החמישים של המאה ה־17, טעו בערך ב־15 שניות ביממה, פי חצי מיליארד יותר.",
        },
        {
          scene: "ClockLagScene",
          caption: {
            en: "How far a moving clock falls behind in one day, at any speed. The scale runs from a walk to nearly the speed of light. The level lines are the errors of three real clocks. A lag can be seen only by a clock whose line lies below it.",
            he: "כמה שעון נע מפגר אחרי יממה אחת, בכל מהירות. הסקלה נמשכת מהליכה ועד כמעט מהירות האור. הקווים האופקיים הם השגיאות של שלושה שעונים אמיתיים. רק שעון שהקו שלו עובר מתחת לפיגור יכול להבחין בו.",
          },
        },
        {
          en: "Atomic clocks changed that. In October 1971 Joseph Hafele and Richard Keating took four caesium clocks round the world on ordinary airliners, once eastward and once westward. Compared with clocks that stayed at the U.S. Naval Observatory, the eastbound ones had lost 59 billionths of a second and the westbound ones had gained 273. The predictions, −40 and +275, include a second effect, the faster running of clocks at a height. In 2010 a laboratory in Colorado saw a clock run slow because of a motion of less than 10 metres per second.",
          he: "השעונים האטומיים שינו את זה. באוקטובר 1971 לקחו ג׳וזף הייפלי וריצ׳רד קיטינג ארבעה שעוני צזיום סביב העולם במטוסי נוסעים רגילים, פעם אחת מזרחה ופעם אחת מערבה. בהשוואה לשעונים שנשארו במצפה הכוכבים של הצי האמריקני, השעונים שטסו מזרחה הפסידו 59 מיליארדיות השנייה, והשעונים שטסו מערבה הרוויחו 273. התחזיות, ⁦−40⁩ ו־⁦+275⁩, כוללות אפקט נוסף: שעונים בגובה הולכים מהר יותר. ב־2010 ראו במעבדה בקולורדו שעון שהולך לאט בגלל תנועה של פחות מ־10 מטרים בשנייה.",
        },
      ],
    },
    {
      title: { en: "What is left of it", he: "מה נשאר ממנו" },
      blocks: [
        {
          en: "The end of absolute time does not mean that anything goes. If one event can have caused another, because a signal no faster than light could pass between them, all observers agree on which came first. The order can be reversed only for events too far apart for that. And the time shown by one clock between two events that it is present at is the same for everybody. Anyone can look at the dial.",
          he: "סופו של הזמן המוחלט לא אומר שהכול אפשרי. אם אירוע אחד היה יכול לגרום לאחר, כי אות שאינו מהיר מהאור יכול היה לעבור ביניהם, כל הצופים מסכימים מי מהם קרה קודם. הסדר יכול להתהפך רק באירועים שרחוקים מדי זה מזה בשביל אות כזה. וגם הזמן שמראה שעון אחד בין שני אירועים שהוא נוכח בהם זהה אצל כולם. כל אחד יכול להסתכל על הלוח שלו.",
        },
        {
          en: "In place of one time for the universe there is a time for each clock along its own path. The [[term:lorentz-transformation|Lorentz transformation]] says how the times of two observers are connected, as the [[term:galilean-transformation|Galilean transformation]] did when it stated $t' = t$.",
          he: "במקום זמן אחד ליקום יש זמן לכל שעון, לאורך המסלול שלו. [[term:lorentz-transformation|טרנספורמציית לורנץ]] אומרת איך קשורים הזמנים של שני צופים, כמו שעשתה [[term:galilean-transformation|טרנספורמציית גליליי]] כשקבעה ש־$t' = t$.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "t' = t",
      text: {
        en: "Absolute time in one line: the second observer gives every event the same time as the first.",
        he: "זמן מוחלט בשורה אחת: הצופה השני נותן לכל אירוע אותו זמן כמו הראשון.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "t' = \\gamma\\left(t - \\dfrac{v x}{c^2}\\right), \\qquad \\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}}",
      text: {
        en: "What takes its place. The time of an event for a moving observer depends on where it happens as well as on when.",
        he: "מה שבא במקומו. הזמן של אירוע אצל צופה נע תלוי גם במקום שבו הוא קורה, ולא רק ברגע.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    },
    {
      tex: "\\Delta t' = -\\gamma\\,\\dfrac{v\\,\\Delta x}{c^2}",
      text: {
        en: "Time difference, for the moving observer, between two events that are simultaneous for us and Δx apart. The minus sign says that the one in front happens first.",
        he: "הפרש הזמנים, אצל הצופה הנע, בין שני אירועים שהם בו־זמניים אצלנו ונמצאים במרחק Δx זה מזה. סימן המינוס אומר שהאירוע שנמצא בכיוון התנועה קורה קודם.",
      },
      topic: { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
    },
    {
      tex: "\\dfrac{\\text{lag}}{\\text{time}} = \\gamma - 1 \\approx \\dfrac{v^2}{2c^2}",
      text: {
        en: "Fraction by which a moving clock falls behind clocks at rest. The short form is good far below the speed of light.",
        he: "החלק היחסי שבו שעון נע מפגר אחרי שעונים במנוחה. הצורה הקצרה טובה הרחק מתחת למהירות האור.",
      },
      topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
    },
  ],
  table: {
    title: { en: "How far a moving clock falls behind in a day", he: "כמה שעון נע מפגר ביממה" },
    intro: {
      en: "Compared with clocks at rest in an inertial frame. Only the effect of speed is counted. Gravity adds an effect of its own, and for a GPS satellite that one is larger and has the opposite sign.",
      he: "בהשוואה לשעונים שנחים במערכת ייחוס אינרציאלית. נספרת רק ההשפעה של המהירות. לכבידה יש השפעה משלה, ובלוויין ⁦GPS⁩ היא גדולה יותר והפוכה בסימן.",
    },
    header: [
      { en: "Clock on", he: "השעון נמצא על" },
      { en: "Speed", he: "מהירות" },
      { en: "Lag after one day", he: "הפיגור אחרי יממה" },
    ],
    rows: [
      [{ en: "A walker", he: "אדם הולך" }, "1.4 m/s", "0.94 × 10⁻¹² s"],
      [{ en: "A car", he: "מכונית" }, "30 m/s", "0.43 × 10⁻⁹ s"],
      [{ en: "An airliner", he: "מטוס נוסעים" }, "250 m/s", "30 × 10⁻⁹ s"],
      [{ en: "A GPS satellite", he: "לוויין ⁦GPS⁩" }, "3.87 km/s", "7.2 × 10⁻⁶ s"],
      [{ en: "The Earth on its way round the Sun", he: "כדור הארץ במסלולו סביב השמש" }, "29.8 km/s", "0.43 × 10⁻³ s"],
      [{ en: "Parker Solar Probe near the Sun", he: "הגשושית ⁦Parker Solar Probe⁩ ליד השמש" }, "192 km/s", "18 × 10⁻³ s"],
      [{ en: "A ship at a tenth of the speed of light", he: "חללית בעשירית ממהירות האור" }, "0.1 c", { en: "7 min 15 s", he: "⁦7 min 15 s⁩" }],
      [{ en: "A ship for which γ is 2", he: "חללית שה־γ שלה הוא 2" }, "0.866 c", { en: "1 day", he: "יממה אחת" }],
    ],
  },
  timeline: [
    {
      year: "1687",
      title: { en: "Newton's Scholium", he: "ההערה של ניוטון" },
      text: {
        en: "The *Principia* sets absolute, true and mathematical time apart from the hours and days by which we measure it.",
        he: "ה־*Principia* מפריד בין הזמן המוחלט, האמיתי והמתמטי לבין השעות והימים שבהם אנחנו מודדים אותו.",
      },
    },
    {
      year: { en: "1715 to 1716", he: "1715 עד 1716" },
      title: { en: "Leibniz against Clarke", he: "לייבניץ נגד קלארק" },
      text: {
        en: "In letters exchanged with Newton's supporter Samuel Clarke, [[person:gottfried-wilhelm-leibniz|Leibniz]] argues that time is nothing apart from the order of events.",
        he: "במכתבים שהחליף עם סמואל קלארק, תומכו של ניוטון, טוען [[person:gottfried-wilhelm-leibniz|לייבניץ]] שהזמן אינו דבר נפרד מסדר האירועים.",
      },
    },
    {
      year: "1883",
      title: { en: "Mach's criticism", he: "הביקורת של מאך" },
      text: {
        en: "In his history of mechanics [[person:ernst-mach|Mach]] denies that absolute time has any practical or scientific value.",
        he: "בספרו על תולדות המכניקה שולל [[person:ernst-mach|מאך]] כל ערך מעשי או מדעי מהזמן המוחלט.",
      },
    },
    {
      year: "1898",
      title: { en: "The measure of time", he: "מדידת הזמן" },
      text: {
        en: "[[person:henri-poincare|Poincaré]] asks what it means for two distant events to be simultaneous, and finds only conventions chosen for convenience.",
        he: "[[person:henri-poincare|פואנקרה]] שואל מה פירוש הדבר ששני אירועים רחוקים הם בו־זמניים, ומוצא רק מוסכמות שנבחרו מטעמי נוחות.",
      },
    },
    {
      year: "1905",
      title: { en: "Simultaneity becomes relative", he: "הבו־זמניות נעשית יחסית" },
      text: {
        en: "[[person:albert-einstein|Einstein]] defines how distant clocks are set, and shows that observers in relative motion cannot share one setting.",
        he: "[[person:albert-einstein|איינשטיין]] מגדיר איך מסנכרנים שעונים רחוקים, ומראה שלצופים שנעים זה ביחס לזה לא יכול להיות סנכרון משותף.",
      },
    },
    {
      year: "1971",
      title: { en: "Clocks on airliners", he: "שעונים במטוסי נוסעים" },
      text: {
        en: "Hafele and Keating fly caesium clocks round the world and find that they no longer agree with those at home, by about the predicted amounts.",
        he: "הייפלי וקיטינג מטיסים שעוני צזיום סביב העולם, ומגלים שהם כבר לא מסכימים עם השעונים שבבית, בערך במידה שנחזתה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between absolute and relative time?", he: "מה ההבדל בין זמן מוחלט לזמן יחסי?" },
      answer: {
        en: "For Newton, absolute time flows by itself, and relative time is what our clocks and calendars show of it. In relativity the words mean something else: time is relative because the time between two events depends on the observer.",
        he: "אצל ניוטון, הזמן המוחלט זורם מעצמו, והזמן היחסי הוא מה שהשעונים ולוחות השנה שלנו מראים ממנו. בתורת היחסות המילים אומרות דבר אחר: הזמן יחסי כי הזמן בין שני אירועים תלוי בצופה.",
      },
    },
    {
      question: { en: "Did Einstein prove that absolute time does not exist?", he: "האם איינשטיין הוכיח שאין זמן מוחלט?" },
      answer: {
        en: "He showed that it cannot be combined with two facts: the laws are the same for all observers in steady motion, and the speed of light does not depend on its source. Experiments with fast particles and moving clocks have since confirmed what follows from that.",
        he: "הוא הראה שאי אפשר ליישב אותו עם שתי עובדות: החוקים זהים לכל הצופים שנעים במהירות קבועה, ומהירות האור לא תלויה במקור שלו. ניסויים בחלקיקים מהירים ובשעונים נעים אישרו מאז את מה שנובע מכך.",
      },
    },
    {
      question: { en: "Is there a universal “now”?", he: "האם יש ״עכשיו״ אחד לכל היקום?" },
      answer: {
        en: "No. Each observer can say which distant events happen now, and another in motion will choose different ones. For places on the Earth the disagreement is far too small to notice.",
        he: "לא. כל צופה יכול לומר אילו אירועים רחוקים קורים עכשיו, וצופה אחר, שנע, יבחר באירועים אחרים. במרחקים שעל פני כדור הארץ אי־ההסכמה קטנה מכדי להבחין בה.",
      },
    },
    {
      question: { en: "Is time an illusion, then?", he: "אז הזמן הוא אשליה?" },
      answer: {
        en: "Relativity does not say so. Every clock measures a definite time along its path, and causes come before their effects for all observers. What is gone is a single time that covers the whole universe.",
        he: "תורת היחסות לא אומרת את זה. כל שעון מודד זמן מוגדר לאורך המסלול שלו, וסיבות קודמות לתוצאות אצל כל הצופים. מה שנעלם הוא זמן יחיד שחל על כל היקום.",
      },
    },
    {
      question: { en: "Which clock is really slow when two observers pass each other?", he: "איזה שעון באמת הולך לאט כששני צופים חולפים זה על פני זה?" },
      answer: {
        en: "Each finds the other's clock slow, and neither is wrong, because each compares one moving clock with several of its own. A plain verdict needs two clocks that part and meet again, as in the flights of 1971.",
        he: "כל אחד מוצא שהשעון של האחר הולך לאט, ואף אחד לא טועה, כי כל אחד משווה שעון נע אחד עם כמה שעונים משלו. כדי להכריע צריך שני שעונים שנפרדים ונפגשים שוב, כמו בטיסות של 1971.",
      },
    },
  ],
  related: ["simultaneity-relative", "galilean-transformation", "time-dilation", "lorentz-transformation", "light-clock", "pendulum-clock"],
  links: [
    {
      url: "https://plato.stanford.edu/entries/newton-stm/scholium.html",
      label: { en: "Newton's Scholium on time, space, place and motion, in English", he: "ההערה של ניוטון על זמן, מרחב, מקום ותנועה, באנגלית" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Measure_of_Time",
      label: { en: "Poincaré's “The Measure of Time”, in English", he: "״מדידת הזמן״ של פואנקרה, באנגלית" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905, in English", he: "המאמר של איינשטיין מ־1905, באנגלית" },
      publisher: "Fourmilab",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hafele%E2%80%93Keating_experiment",
      label: { en: "The Hafele–Keating experiment, with predictions and results", he: "הניסוי של הייפלי וקיטינג, עם התחזיות והתוצאות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale",
      label: { en: "Aluminium clocks show relativity at everyday speeds", he: "שעוני אלומיניום מראים את תורת היחסות במהירויות יומיומיות" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pendulum_clock",
      label: { en: "The pendulum clock and its accuracy", he: "שעון המטוטלת והדיוק שלו" },
      publisher: "Wikipedia",
    },
  ],
};
