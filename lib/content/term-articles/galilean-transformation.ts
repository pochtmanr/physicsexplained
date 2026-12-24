import type { TermArticle } from "./types";

export const galileanTransformation: TermArticle = {
  seo: {
    title: { en: "Galilean Transformation: Equations, Example and Limits", he: "טרנספורמציית גליליי: המשוואות, דוגמה ומגבלות" },
    description: {
      en: "The Galilean transformation x′ = x − vt, t′ = t turns one observer's coordinates into another's. See it on two rulers, with examples and where it fails.",
      he: "טרנספורמציית גליליי, ⁦x′ = x − vt⁩ ו־⁦t′ = t⁩, מעבירה את הקואורדינטות מצופה אחד לאחר. ראו אותה על שני סרגלים, עם דוגמאות, ואיפה היא נכשלת.",
    },
  },
  definition: [
    {
      en: "The Galilean transformation is the rule that turns the place and time of an event, as measured by one observer, into those measured by another who moves past at a constant velocity. For motion along one line it reads $x' = x - vt$ and $t' = t$.",
      he: "טרנספורמציית גליליי היא הכלל שהופך את המקום והזמן של אירוע, כפי שמדד אותם צופה אחד, למקום ולזמן שמודד צופה אחר, שחולף על פניו במהירות קבועה. בתנועה לאורך קו אחד הכלל הוא $x' = x - vt$ ו־$t' = t$.",
    },
    {
      en: "Here x and t belong to the first observer, say on the track, and the primed letters to the second, on a train that moves at v along x. Both start their clocks at the moment when their zero marks are side by side. An event is anything that happens at one place and one moment. In the figure it is the flash of a lamp.",
      he: "כאן x ו־t שייכים לצופה הראשון, למשל על המסילה, והאותיות המתויגות לשני, ברכבת שנעה במהירות v לאורך x. שניהם מפעילים את השעונים ברגע שבו סימני האפס שלהם נמצאים זה מול זה. אירוע הוא כל דבר שקורה במקום אחד וברגע אחד. באיור זהו הבזק של מנורה.",
    },
    {
      scene: "GalileanRulersScene",
      caption: {
        en: "One flash, read on a ruler on the track and on a ruler on the train. The readings differ by the distance the train has gone, vt. In the graph the marks of the moving ruler are slanted lines, and following them down gives x′.",
        he: "הבזק אחד, שתי קריאות: על סרגל במסילה ועל סרגל ברכבת. הקריאות נבדלות במרחק שהרכבת עברה, vt. בגרף, הסימנים של הסרגל הנע הם קווים נטויים, ומי שיורד לאורכם מגיע ל־x′.",
      },
    },
    {
      en: "Suppose the train goes at 20 m/s and the lamp, 90 m along the track, flashes after 2 seconds. By then the zero mark of the train is at 40 m. The flash is 50 m ahead of it, so $x' = 90 - 20 \\cdot 2 = 50$ m. To go back, change the sign of the velocity: $x = x' + vt$.",
      he: "נניח שהרכבת נוסעת ב־⁦20 m/s⁩, ושהמנורה, שעומדת במרחק ⁦90 m⁩ לאורך המסילה, מבזיקה אחרי 2 שניות. עד אז סימן האפס של הרכבת הגיע ל־⁦40 m⁩. ההבזק נמצא ⁦50 m⁩ לפניו, ולכן $x' = 90 - 20 \\cdot 2 = 50$ מטרים. כדי לחזור, הפכו את הסימן של המהירות: $x = x' + vt$.",
    },
  ],
  sections: [
    {
      title: { en: "What follows for velocities", he: "מה נובע מזה למהירויות" },
      blocks: [
        {
          en: "Divide the change in position by the change in time, and the rule for [[term:velocity|velocities]] appears: $u' = u - v$. A car at 30 m/s, seen from another at 20 m/s in the same lane, moves ahead at 10 m/s. If the second car comes the other way, its velocity is −20 m/s, and the difference is 50 m/s.",
          he: "חלקו את שינוי המקום בשינוי הזמן, ותקבלו את הכלל ל[[term:velocity|מהירויות]]: $u' = u - v$. מכונית שנוסעת ב־⁦30 m/s⁩, במבט ממכונית אחרת שנוסעת ב־⁦20 m/s⁩ באותו נתיב, מתקדמת ב־⁦10 m/s⁩. אם המכונית השנייה באה ממול, מהירותה היא ⁦−20 m/s⁩, וההפרש הוא ⁦50 m/s⁩.",
        },
        {
          scene: "RelativeVelocityScene",
          caption: {
            en: "Changing the observer takes the same velocity off everything. Choose who is watching. All the lines in the graph turn by the same amount, and the moment at which the cars meet stays where it was.",
            he: "החלפת הצופה מחסירה מכל דבר אותה מהירות. בחרו מי מסתכל. כל הקווים בגרף משנים את השיפוע שלהם באותה מידה, והרגע שבו המכוניות נפגשות נשאר במקומו.",
          },
        },
        {
          en: "Take the change of velocity once more, and v drops out, since it is constant. [[term:acceleration|Acceleration]] is the same for both observers. This last step is what makes Newton's laws hold for each of them, a fact with a name of its own, [[term:galilean-invariance|Galilean invariance]].",
          he: "חשבו את השינוי פעם נוספת, הפעם של המהירות, ו־v נעלמת, כי היא קבועה. [[term:acceleration|התאוצה]] זהה אצל שני הצופים. הצעד האחרון הזה הוא שמאפשר לחוקי ניוטון להיות נכונים אצל שניהם, ולעובדה הזאת יש שם משלה, [[term:galilean-invariance|אינווריאנטיות גליליי]].",
        },
        {
          en: "In three dimensions nothing new happens. If the train moves along x, the coordinates across its path are not touched: $y' = y$ and $z' = z$. In vector form the rule is $\\mathbf r' = \\mathbf r - \\mathbf v t$.",
          he: "בשלושה ממדים לא קורה שום דבר חדש. אם הרכבת נעה לאורך x, הקואורדינטות שבניצב לדרכה לא משתנות: $y' = y$ ו־$z' = z$. בצורה וקטורית הכלל הוא $\\mathbf r' = \\mathbf r - \\mathbf v t$.",
        },
      ],
    },
    {
      title: { en: "The line that nobody wrote down", he: "השורה שאיש לא כתב" },
      blocks: [
        {
          en: "For more than two hundred years the second equation, $t' = t$, went without saying. It assumes that a clock on the train and a clock on the track, once set together, stay together, and that both observers agree which events happen at the same moment. That is the idea of [[term:absolute-time|absolute time]].",
          he: "במשך יותר ממאתיים שנה הייתה המשוואה השנייה, $t' = t$, מובנת מאליה. היא מניחה ששעון ברכבת ושעון על המסילה, אחרי שכיוונו אותם יחד, יישארו מתואמים, ושני הצופים מסכימים אילו אירועים קורים באותו רגע. זה הרעיון של [[term:absolute-time|זמן מוחלט]].",
        },
        {
          en: "The first equation has a hidden assumption too. It takes a metre on the moving ruler to be as long as a metre on the track. Both assumptions are excellent at the speed of a train, and both turn out to be slightly wrong.",
          he: "גם במשוואה הראשונה מסתתרת הנחה. היא מניחה שמטר על הסרגל הנע ארוך כמו מטר על המסילה. במהירות של רכבת שתי ההנחות מצוינות, ושתיהן מתגלות כלא מדויקות במקצת.",
        },
      ],
    },
    {
      title: { en: "Where it fails", he: "איפה היא נכשלת" },
      blocks: [
        {
          en: "Apply the rule to light, and an observer who runs after a beam at speed v should see it move at c − v. Experiments of the nineteenth century looked for such differences, above all the [[term:michelson-morley-experiment|Michelson–Morley experiment]], and did not find them. The equations of [[person:james-clerk-maxwell|Maxwell]] did not keep their form under the rule either.",
          he: "הפעילו את הכלל על אור, וצופה שרץ אחרי אלומה במהירות v אמור לראות אותה נעה ב־c − v. ניסויים במאה ה־19 חיפשו הבדלים כאלה, ובראשם [[term:michelson-morley-experiment|הניסוי של מייקלסון ומורלי]], ולא מצאו אותם. גם המשוואות של [[person:james-clerk-maxwell|מקסוול]] לא שמרו על צורתן לפי הכלל הזה.",
        },
        {
          en: "The replacement is the [[term:lorentz-transformation|Lorentz transformation]]. Its first line is the Galilean one multiplied by a factor, $x' = \\gamma\\,(x - vt)$, and its second line mixes place into time. When v is small compared with c, and the distances are not enormous, γ is very close to 1 and the Galilean rule comes back. So it was not thrown away. Engineers, sailors and pilots use it every day, and the error is far below anything they could measure.",
          he: "את מקומה תפסה [[term:lorentz-transformation|טרנספורמציית לורנץ]]. השורה הראשונה שלה היא זו של גלילאו, כפולה בגורם, $x' = \\gamma\\,(x - vt)$, ובשורה השנייה שלה המקום מתערב בזמן. כש־v קטנה ביחס ל־c, והמרחקים אינם עצומים, γ קרוב מאוד ל־1 והכלל של גלילאו חוזר. לכן לא זרקו אותו. מהנדסים, ימאים וטייסים משתמשים בו בכל יום, והשגיאה קטנה בהרבה מכל מה שהם יכולים למדוד.",
        },
        {
          en: "How the new rule is found is the subject of the [[/relativity/the-lorentz-transformation|topic on the Lorentz transformation]]. The old one is built up slowly in [[/relativity/galilean-relativity|Galilean relativity]].",
          he: "איך מוצאים את הכלל החדש, על זה מספר [[/relativity/the-lorentz-transformation|הנושא על טרנספורמציית לורנץ]]. את הכלל הישן בונים לאט, צעד אחר צעד, ב[[/relativity/galilean-relativity|יחסות גליליי]].",
        },
      ],
    },
    {
      title: { en: "Why it carries Galileo's name", he: "למה היא נקראת על שם גלילאו" },
      blocks: [
        {
          en: "[[person:galileo-galilei|Galileo]] never wrote these equations. He argued in words, with ships and falling stones. The name came nearly three centuries later, when there was a second transformation to tell it apart from. In 1908 the Viennese physicist Philipp Frank needed a short label in a paper on the principle of relativity. He proposed “Galilean transformations” in memory of Galileo's law of inertia.",
          he: "[[person:galileo-galilei|גלילאו]] מעולם לא כתב את המשוואות האלה. הוא טען את טענותיו במילים, בעזרת ספינות ואבנים נופלות. השם הגיע כמעט שלוש מאות שנה אחר כך, כשכבר הייתה טרנספורמציה שנייה שצריך להבדיל ממנה. ב־1908 היה פיליפ פרנק, פיזיקאי מווינה, זקוק לשם קצר במאמר על עקרון היחסות. הוא הציע ״טרנספורמציות גליליי״, לזכר חוק ההתמדה של גלילאו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "x' = x - vt, \\qquad y' = y, \\qquad z' = z, \\qquad t' = t",
      text: {
        en: "Place and time of one event for an observer who moves at v along x. The origins meet at time zero.",
        he: "המקום והזמן של אירוע אחד אצל צופה שנע במהירות v לאורך x. הראשיות נפגשות בזמן אפס.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "x = x' + vt'",
      text: {
        en: "The way back. For the observer on the train the track moves at −v, so only the sign changes.",
        he: "הדרך חזרה. בעיני הצופה שברכבת המסילה נעה במהירות ⁦−v⁩, ולכן רק הסימן משתנה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "u' = u - v, \\qquad a' = a",
      text: {
        en: "Velocity u of a body and its acceleration. Velocities shift by a constant and accelerations stay as they are.",
        he: "המהירות u של גוף והתאוצה שלו. המהירויות זזות בגודל קבוע, והתאוצות נשארות כפי שהן.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "u = \\dfrac{u' + v}{1 + u'v/c^2}",
      text: {
        en: "The rule that replaces simple addition of velocities. If u′ and v are both small compared with c, the lower line is almost 1 and the Galilean sum remains.",
        he: "הכלל שמחליף את החיבור הפשוט של מהירויות. אם גם u′ וגם v קטנות ביחס ל־c, המכנה הוא כמעט 1 ונשאר הסכום של גלילאו.",
      },
      topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
    },
  ],
  table: {
    title: { en: "Adding two velocities: how good is the simple sum?", he: "חיבור של שתי מהירויות: עד כמה הסכום הפשוט טוב?" },
    intro: {
      en: "One thing moves at u′ relative to another, which moves at v in the same direction. The last column shows by how much the Galilean sum is too large.",
      he: "דבר אחד נע במהירות u′ ביחס לדבר אחר, שנע במהירות v באותו כיוון. העמודה האחרונה מראה בכמה הסכום של גלילאו גדול מדי.",
    },
    header: [
      { en: "Case", he: "מקרה" },
      { en: "Galilean sum", he: "הסכום של גלילאו" },
      { en: "Too large by", he: "בכמה הוא גדול מדי" },
    ],
    rows: [
      [
        { en: "Walking at 1.4 m/s in a train at 300 km/h", he: "הליכה ב־⁦1.4 m/s⁩ ברכבת שנוסעת ב־⁦300 km/h⁩" },
        "84.7 m/s",
        "1.1 × 10⁻¹³ m/s",
      ],
      [
        { en: "Two airliners at 250 m/s, flying towards each other", he: "שני מטוסי נוסעים ב־⁦250 m/s⁩, טסים זה לקראת זה" },
        "500 m/s",
        "3.5 × 10⁻¹⁰ m/s",
      ],
      [
        { en: "0.1 c and 0.1 c", he: "⁦0.1 c⁩ ו־⁦0.1 c⁩" },
        "0.2 c",
        { en: "0.002 c, about 590 km/s", he: "⁦0.002 c⁩, כ־⁦590 km/s⁩" },
      ],
      [{ en: "0.5 c and 0.5 c", he: "⁦0.5 c⁩ ו־⁦0.5 c⁩" }, "1 c", { en: "0.2 c; the true value is 0.8 c", he: "⁦0.2 c⁩; הערך הנכון הוא ⁦0.8 c⁩" }],
      [{ en: "0.9 c and 0.9 c", he: "⁦0.9 c⁩ ו־⁦0.9 c⁩" }, "1.8 c", { en: "0.806 c; the true value is 0.994 c", he: "⁦0.806 c⁩; הערך הנכון הוא ⁦0.994 c⁩" }],
    ],
  },
  timeline: [
    {
      year: "1632",
      title: { en: "Motions that combine", he: "תנועות שמתחברות" },
      text: {
        en: "In his *Dialogue*, [[person:galileo-galilei|Galileo]] explains that a stone dropped on a moving ship keeps the motion of the ship and adds its fall to it.",
        he: "ב*דיאלוג* שלו מסביר [[person:galileo-galilei|גלילאו]] שאבן שמפילים בספינה נעה שומרת על תנועת הספינה ומוסיפה עליה את הנפילה.",
      },
    },
    {
      year: "1687",
      title: { en: "Time that flows equably", he: "זמן שזורם באופן שווה" },
      text: {
        en: "[[person:isaac-newton|Newton]] states outright what the rule needs: one absolute time, the same everywhere and for everyone.",
        he: "[[person:isaac-newton|ניוטון]] אומר במפורש מה הכלל צריך: זמן מוחלט אחד, זהה בכל מקום ולכל אחד.",
      },
    },
    {
      year: { en: "1890s", he: "שנות התשעים של המאה ה־19" },
      title: { en: "Used as a first step", he: "בשימוש כצעד ראשון" },
      text: {
        en: "To treat light in moving bodies, [[person:hendrik-antoon-lorentz|Lorentz]] goes over to x − vt and then adds a *local time* that depends on the place.",
        he: "כדי לטפל באור בגופים נעים, [[person:hendrik-antoon-lorentz|לורנץ]] עובר ל־x − vt, ואחר כך מוסיף *זמן מקומי* שתלוי במקום.",
      },
    },
    {
      year: "1905",
      title: { en: "Replaced", he: "מוחלפת" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives the transformation that belongs to his two postulates. The Galilean one becomes its limit for low speeds.",
        he: "[[person:albert-einstein|איינשטיין]] גוזר את הטרנספורמציה שמתאימה לשתי הנחות היסוד שלו. זו של גלילאו נעשית הגבול שלה במהירויות נמוכות.",
      },
    },
    {
      year: "1908",
      title: { en: "Named", he: "מקבלת שם" },
      text: {
        en: "Philipp Frank calls the old rules the group of Galilean transformations, “in order to have a short name”.",
        he: "פיליפ פרנק קורא לכללים הישנים החבורה של טרנספורמציות גליליי, ״כדי שיהיה שם קצר״.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the Galilean transformation equations?", he: "מהן המשוואות של טרנספורמציית גליליי?" },
      answer: {
        en: "For an observer who moves at a constant v along x: $x' = x - vt$, $y' = y$, $z' = z$ and $t' = t$. Velocities follow $u' = u - v$, and accelerations are equal.",
        he: "לצופה שנע במהירות קבועה v לאורך x: $x' = x - vt$, $y' = y$, $z' = z$ ו־$t' = t$. המהירויות מקיימות $u' = u - v$, והתאוצות שוות.",
      },
    },
    {
      question: { en: "What is an example of the Galilean transformation?", he: "מהי דוגמה לטרנספורמציית גליליי?" },
      answer: {
        en: "You walk forward at 1 m/s in a train at 20 m/s. After 10 seconds you are 10 m from your seat, and 210 m along the track from the place where you started: $x = x' + vt = 10 + 200$.",
        he: "אתם הולכים קדימה ב־⁦1 m/s⁩ ברכבת שנוסעת ב־⁦20 m/s⁩. אחרי 10 שניות אתם במרחק ⁦10 m⁩ מהמושב, ו־⁦210 m⁩ לאורך המסילה מהמקום שבו התחלתם: $x = x' + vt = 10 + 200$.",
      },
    },
    {
      question: { en: "What is the difference between the Galilean and the Lorentz transformation?", he: "מה ההבדל בין טרנספורמציית גליליי לטרנספורמציית לורנץ?" },
      answer: {
        en: "The Galilean one keeps time the same for everybody. The [[term:lorentz-transformation|Lorentz transformation]] keeps the speed of light the same for everybody, and for that both lengths and times have to depend on the observer. At low speeds they agree.",
        he: "בטרנספורמציית גליליי הזמן זהה אצל כולם. ב[[term:lorentz-transformation|טרנספורמציית לורנץ]] מהירות האור היא שזהה אצל כולם, ולשם כך גם האורכים וגם הזמנים חייבים להיות תלויים בצופה. במהירויות נמוכות שתיהן מסכימות.",
      },
    },
    {
      question: { en: "Why does the Galilean transformation fail for light?", he: "למה טרנספורמציית גליליי נכשלת באור?" },
      answer: {
        en: "It says that speeds subtract, so a moving observer should measure a different speed of light. Measurements give the same value whatever the motion of the source or the observer.",
        he: "היא אומרת שמהירויות מתחסרות, ולכן צופה נע אמור למדוד מהירות אור אחרת. המדידות נותנות אותו ערך, לא משנה איך נעים המקור או הצופה.",
      },
    },
    {
      question: { en: "At what speed does it stop being accurate?", he: "באיזו מהירות היא מפסיקה להיות מדויקת?" },
      answer: {
        en: "There is no sharp limit. The error in lengths and times is about half of $(v/c)^2$: one part in 200 at a tenth of the speed of light, and about three parts in 10 trillion at the speed of an airliner. For events very far apart the time error can matter at lower speeds.",
        he: "אין גבול חד. השגיאה באורכים ובזמנים היא בערך חצי מ־$(v/c)^2$: חלק אחד מ־200 בעשירית ממהירות האור, וכשלושה חלקים מ־10 טריליון במהירות של מטוס נוסעים. באירועים שרחוקים מאוד זה מזה, השגיאה בזמן יכולה להיות חשובה גם במהירויות נמוכות יותר.",
      },
    },
  ],
  related: ["galilean-invariance", "absolute-time", "lorentz-transformation", "velocity", "velocity-addition-relativistic", "inertial-frame"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Galilean_transformation",
      label: { en: "Galilean transformation", he: "טרנספורמציית גליליי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://wikisource.org/wiki/Das_Relativit%C3%A4tsprinzip_der_Mechanik",
      label: { en: "Philipp Frank's paper of 1908, where the name appears (in German)", he: "המאמר של פיליפ פרנק מ־1908, שבו מופיע השם (בגרמנית)" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/History_of_Lorentz_transformations",
      label: { en: "History of the Lorentz transformations", he: "ההיסטוריה של טרנספורמציות לורנץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905, in English", he: "המאמר של איינשטיין מ־1905, באנגלית" },
      publisher: "Fourmilab",
    },
  ],
};
