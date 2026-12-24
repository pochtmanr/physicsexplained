import type { TermArticle } from "./types";

export const galileanInvariance: TermArticle = {
  seo: {
    title: { en: "What Is Galilean Invariance? Meaning and Examples", he: "מהי אינווריאנטיות גליליי? משמעות ודוגמאות" },
    description: {
      en: "Galilean invariance: the laws of motion are the same at rest and at any steady speed. See one collision in two frames, what changes and what does not.",
      he: "אינווריאנטיות גליליי: חוקי התנועה זהים במנוחה ובכל מהירות קבועה. ראו התנגשות אחת בשתי מערכות ייחוס, מה משתנה בה ומה לא.",
    },
  },
  definition: [
    {
      en: "Galilean invariance is the statement that the laws of motion are the same in every [[term:inertial-frame|inertial frame]]. An experiment in mechanics done on a train that runs smoothly at a constant velocity follows the same rules as one done on the ground, so it cannot tell you how fast the train is going.",
      he: "אינווריאנטיות גליליי היא הטענה שחוקי התנועה זהים בכל [[term:inertial-frame|מערכת ייחוס אינרציאלית]]. ניסוי במכניקה שעורכים ברכבת שנוסעת חלק ובמהירות קבועה מציית לאותם כללים כמו ניסוי על הקרקע, ולכן הוא לא יכול לגלות לכם באיזו מהירות הרכבת נוסעת.",
    },
    {
      en: "The numbers may differ. A cart that rolls at 2 m/s for somebody on the platform may be standing still for a passenger. What does not differ is the law that connects the numbers. The figure shows this with one collision, watched by two people.",
      he: "המספרים יכולים להיות שונים. עגלה שמתגלגלת ב־⁦2 m/s⁩ בעיני מי שעומד על הרציף יכולה לעמוד במקום בעיני נוסע ברכבת. מה שלא משתנה הוא החוק שקושר בין המספרים. האיור מראה זאת בהתנגשות אחת, ששני אנשים צופים בה.",
    },
    {
      scene: "CollisionTwoFramesScene",
      caption: {
        en: "One collision, watched from the track and from a passing train. The two observers disagree about the speeds and about the energy of the carts. They agree that momentum is kept, and on how much energy is lost: the bar in the graph never changes its length.",
        he: "התנגשות אחת, במבט מהמסילה ומרכבת חולפת. שני הצופים לא מסכימים על המהירויות ועל האנרגיה של העגלות. הם מסכימים שהתנע נשמר, וגם על כמות האנרגיה שאבדה: העמודה בגרף אף פעם לא משנה את אורכה.",
      },
    },
    {
      en: "Take a train at 1 m/s. On the track, a cart that moves at 2 m/s hits an equal one at rest, and the two roll on together at 1 m/s. From the train they come from both sides at 1 m/s each and stop dead. Both accounts are complete, and both obey the same laws.",
      he: "קחו רכבת במהירות ⁦1 m/s⁩. במבט מהמסילה, עגלה שנעה ב־⁦2 m/s⁩ פוגעת בעגלה זהה שנמצאת במנוחה, והשתיים ממשיכות יחד ב־⁦1 m/s⁩. במבט מהרכבת הן באות משני הצדדים, כל אחת ב־⁦1 m/s⁩, ונעצרות במקום. שני התיאורים שלמים, ושניהם מצייתים לאותם חוקים.",
    },
  ],
  sections: [
    {
      title: { en: "What changes and what does not", he: "מה משתנה ומה לא" },
      blocks: [
        {
          en: "Position, [[term:velocity|velocity]], [[term:momentum|momentum]] and [[term:kinetic-energy|kinetic energy]] depend on who measures them. [[term:acceleration|Acceleration]], mass and [[term:force|force]] do not, and neither does the distance between two things at one moment. Newton's second law contains only the second group, $F = ma$, and that is why it survives the change of observer.",
          he: "מיקום, [[term:velocity|מהירות]], [[term:momentum|תנע]] ו[[term:kinetic-energy|אנרגיה קינטית]] תלויים במי שמודד אותם. [[term:acceleration|תאוצה]], מסה ו[[term:force|כוח]] לא תלויים בו, וגם לא המרחק בין שני דברים באותו רגע. בחוק השני של ניוטון, $F = ma$, מופיעים רק גדלים מהקבוצה השנייה, ולכן הוא נשאר נכון כשמחליפים צופה.",
        },
        {
          en: "Conservation laws survive as well, though the conserved amounts are different. If total momentum is the same before and after a collision for one observer, it is the same before and after for every other one in steady motion. The heat produced has to be equal for all of them. A thermometer stuck to a cart shows one number, and everybody can read it.",
          he: "גם חוקי השימור נשארים נכונים, אף שהכמויות הנשמרות שונות. אם התנע הכולל זהה לפני ההתנגשות ואחריה בעיני צופה אחד, הוא זהה לפניה ואחריה בעיני כל צופה אחר שנע במהירות קבועה. החום שנוצר חייב להיות שווה אצל כולם. מדחום שמודבק לעגלה מראה מספר אחד, וכל אחד יכול לקרוא אותו.",
        },
        {
          en: "This does not mean that motion is an illusion or that everything is relative. Velocity is relative. Acceleration is not: a passenger with closed eyes knows at once that the train is braking.",
          he: "אין פירוש הדבר שתנועה היא אשליה או שהכול יחסי. מהירות היא יחסית. תאוצה לא: גם נוסע בעיניים עצומות יודע מיד שהרכבת בולמת.",
        },
        {
          scene: "FreeBallFramesScene",
          caption: {
            en: "Steady speed cannot be noticed from inside; a change of speed can. Change the speed of the train and the ball's line in the carriage stays where it is. Give the train an acceleration, and the line bends.",
            he: "במהירות קבועה אי אפשר להבחין מבפנים; בשינוי מהירות אפשר. שנו את מהירות הרכבת, והקו של הכדור בקרון נשאר במקומו. תנו לרכבת תאוצה, והקו מתעקם.",
          },
        },
      ],
    },
    {
      title: { en: "How Huygens used it", he: "איך הויגנס השתמש בעיקרון" },
      blocks: [
        {
          en: "The principle is a tool as well as a statement. In the 1650s [[person:christiaan-huygens|Christiaan Huygens]] wanted the rules for hard balls that collide. One case is obvious by symmetry: two equal balls that meet at equal speeds bounce back with those speeds. He then imagined this collision taking place on a boat that glides past the bank, and asked what a man on the bank would see.",
          he: "העיקרון הוא לא רק טענה אלא גם כלי. בשנות החמישים של המאה ה־17 חיפש [[person:christiaan-huygens|כריסטיאן הויגנס]] את הכללים להתנגשות של כדורים קשים. מקרה אחד ברור מטעמי סימטריה: שני כדורים זהים שנפגשים במהירויות שוות ניתזים לאחור באותן מהירויות. הוא דמיין שההתנגשות הזאת מתרחשת על סירה שגולשת לאורך הגדה, ושאל מה יראה אדם שעומד על הגדה.",
        },
        {
          en: "If the boat moves as fast as one of the balls, that ball stands still for the man on the bank. He sees a moving ball hit a resting one, stop, and send the other off at its own speed. No new experiment was needed. The change of observer turned the one case that was clear into all the others. You can repeat it in the first figure: choose carts that bounce, and move the train's speed from 1 m/s to 0.",
          he: "אם הסירה נעה באותה מהירות כמו אחד הכדורים, הכדור הזה עומד במקום בעיני האדם שעל הגדה. הוא רואה כדור נע פוגע בכדור נח, נעצר, ושולח את האחר לדרכו במהירות שלו עצמו. לא היה צורך בניסוי חדש. החלפת הצופה הפכה את המקרה הברור היחיד לכל שאר המקרים. תוכלו לחזור על זה באיור הראשון: בחרו עגלות שניתזות זו מזו, והעבירו את מהירות הרכבת מ־⁦1 m/s⁩ ל־0.",
        },
        {
          en: "Physicists still do this. They work out a collision in the frame where the total momentum is zero, because it is simplest there, and then translate the answer to the laboratory. The rule used for the translation has its own article, the [[term:galilean-transformation|Galilean transformation]].",
          he: "פיזיקאים עושים זאת עד היום. הם פותרים את ההתנגשות במערכת שבה התנע הכולל הוא אפס, כי שם היא הכי פשוטה, ואחר כך מעבירים את התשובה למערכת המעבדה. לכלל שמשמש למעבר הזה יש ערך משלו, [[term:galilean-transformation|טרנספורמציית גליליי]].",
        },
      ],
    },
    {
      title: { en: "Was it really Galileo's?", he: "האם העיקרון באמת של גלילאו?" },
      blocks: [
        {
          en: "In 1632 [[person:galileo-galilei|Galileo]] described the closed cabin of a ship with butterflies, fish and a dripping bottle, and claimed that nothing in it would show whether the ship was moving or standing still. The claim is his, and so is the use he made of it: if we cannot feel a ship move, we need not feel the Earth move either.",
          he: "ב־1632 תיאר [[person:galileo-galilei|גלילאו]] תא סגור בספינה, ובו פרפרים, דגים ובקבוק מטפטף, וטען ששום דבר בתא לא יגלה אם הספינה נעה או עומדת. הטענה היא שלו, וגם השימוש שעשה בה: אם אנחנו לא מרגישים שספינה נעה, אין סיבה שנרגיש שכדור הארץ נע.",
        },
        {
          en: "It was not yet the modern principle. Galileo thought that a steady motion round the Earth would go unnoticed too, while today's principle covers straight lines only. Historians give the first exact wording to Huygens in 1656. [[person:isaac-newton|Newton]] made it a consequence of his laws in 1687, as Corollary V: the motions of bodies in a given space are the same among themselves, whether that space is at rest or moves uniformly forwards in a straight line.",
          he: "זה עוד לא היה העיקרון המודרני. גלילאו חשב שגם תנועה קבועה סביב כדור הארץ לא תורגש, והעיקרון של היום חל רק על תנועה בקו ישר. היסטוריונים מייחסים את הניסוח המדויק הראשון להויגנס, ב־1656. ב־1687 גזר אותו [[person:isaac-newton|ניוטון]] מחוקיו, במסקנה החמישית: התנועות של גופים במרחב נתון זהות בינם לבין עצמם, בין שהמרחב הזה נח ובין שהוא נע קדימה באופן אחיד בקו ישר.",
        },
      ],
    },
    {
      title: { en: "How far it holds", he: "עד כמה הוא נכון" },
      blocks: [
        {
          en: "The equations of electricity and light did not fit. They contain a fixed speed, and if velocities simply subtract, a speed can be the same for one observer only. For a time it seemed that this observer was the one at rest in the [[term:aether-luminiferous|aether]], and that experiments with light would reveal a steady motion after all. They did not.",
          he: "המשוואות של החשמל ושל האור לא הסתדרו עם זה. יש בהן מהירות קבועה, ואם מהירויות פשוט מתחסרות, מהירות יכולה להיות זהה רק אצל צופה אחד. במשך זמן מה נראה שהצופה הזה הוא מי שנח ב[[term:aether-luminiferous|אתר]], ושניסויים באור בכל זאת יגלו תנועה במהירות קבועה. הם לא גילו.",
        },
        {
          en: "In 1905 [[person:albert-einstein|Einstein]] kept the principle and gave it to all of physics, as the first of his [[term:two-postulates|two postulates]]. What he changed was the rule for passing between observers. So the idea that steady motion cannot be noticed is still believed, and tested. Only its old, Galilean form is an approximation, and a very good one for anything much slower than light.",
          he: "ב־1905 שמר [[person:albert-einstein|איינשטיין]] על העיקרון והחיל אותו על הפיזיקה כולה, כראשונה מ[[term:two-postulates|שתי הנחות היסוד]] שלו. מה ששינה הוא הכלל למעבר בין צופים. לכן הרעיון שאי אפשר להבחין בתנועה במהירות קבועה מקובל גם היום, וממשיכים לבחון אותו. רק הצורה הישנה שלו, זו של גלילאו, היא קירוב, וקירוב טוב מאוד לכל מה שאיטי בהרבה מהאור.",
        },
        {
          en: "The [[/relativity/galilean-relativity|topic on Galilean relativity]] works through the argument step by step, and in the [[/play/relativity-lab|relativity lab]] you can change observers yourself.",
          he: "[[/relativity/galilean-relativity|הנושא על יחסות גליליי]] עובר על הטיעון צעד אחר צעד, וב[[/play/relativity-lab|מעבדת היחסות]] תוכלו להחליף צופים בעצמכם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "u' = u - V \\;\\Rightarrow\\; a' = a \\;\\Rightarrow\\; F' = ma' = ma = F",
      text: {
        en: "The second observer moves at the constant velocity V. A constant drops out of any change, so both find the same acceleration, and with the same mass the same force.",
        he: "הצופה השני נע במהירות קבועה V. קבוע נעלם מכל שינוי, ולכן שני הצופים מוצאים אותה תאוצה, ועם אותה מסה גם אותו כוח.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "p' = p - MV",
      text: {
        en: "Total momentum of bodies with total mass M. The same MV is taken off before and after a collision. So if p is conserved, p′ is too, as long as no mass is lost.",
        he: "התנע הכולל של גופים שמסתם הכוללת M. אותו MV מוחסר לפני ההתנגשות ואחריה. לכן אם p נשמר, גם p′ נשמר, כל עוד לא אובדת מסה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    },
    {
      tex: "K_{\\text{lost}} = \\tfrac{1}{2}\\,\\dfrac{m_1 m_2}{m_1 + m_2}\\,(1 - e^2)\\,(u_1 - u_2)^2",
      text: {
        en: "Kinetic energy lost in a head-on collision, with e the coefficient of restitution: 0 if the bodies stick, 1 if nothing is lost. Only the difference of the two velocities appears, and all observers agree on that.",
        he: "האנרגיה הקינטית שאובדת בהתנגשות חזיתית. e הוא מקדם התקומה: 0 אם הגופים נצמדים, 1 אם שום דבר לא אובד. מופיע כאן רק ההפרש בין שתי המהירויות, ועליו כל הצופים מסכימים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    },
  ],
  table: {
    title: { en: "One collision, three observers", he: "התנגשות אחת, שלושה צופים" },
    intro: {
      en: "A cart of 1 kg rolls at 2 m/s into an equal cart at rest, and they stick together. The same hit is measured from the track and from two trains that move the same way as the cart.",
      he: "עגלה של ⁦1 kg⁩ מתגלגלת ב־⁦2 m/s⁩ אל עגלה זהה שנמצאת במנוחה, והן נצמדות. אותה פגיעה נמדדת מהמסילה ומשתי רכבות שנעות באותו כיוון כמו העגלה.",
    },
    header: [
      { en: "Quantity", he: "גודל" },
      { en: "On the track", he: "מהמסילה" },
      { en: "From a train at 1 m/s", he: "מרכבת ב־⁦1 m/s⁩" },
      { en: "From a train at 3 m/s", he: "מרכבת ב־⁦3 m/s⁩" },
    ],
    rows: [
      [{ en: "Velocities before (m/s)", he: "המהירויות לפני (⁦m/s⁩)" }, "2, 0", "1, −1", "−1, −3"],
      [{ en: "Velocity after (m/s)", he: "המהירות אחרי (⁦m/s⁩)" }, "1", "0", "−2"],
      [{ en: "Momentum before and after (kg·m/s)", he: "התנע לפני ואחרי (⁦kg·m/s⁩)" }, "2", "0", "−4"],
      [{ en: "Kinetic energy before (J)", he: "האנרגיה הקינטית לפני (J)" }, "2", "1", "5"],
      [{ en: "Kinetic energy after (J)", he: "האנרגיה הקינטית אחרי (J)" }, "1", "0", "4"],
      [{ en: "Energy lost (J)", he: "האנרגיה שאבדה (J)" }, "1", "1", "1"],
      [{ en: "Change in the first cart's velocity (m/s)", he: "השינוי במהירות העגלה הראשונה (⁦m/s⁩)" }, "−1", "−1", "−1"],
    ],
  },
  timeline: [
    {
      year: "1624",
      title: { en: "A reply to Ingoli", he: "תשובה לאינגולי" },
      text: {
        en: "In a long letter to Francesco Ingoli, [[person:galileo-galilei|Galileo]] writes about stones dropped from the mast of a ship and about what can be noticed on board.",
        he: "במכתב ארוך לפרנצ׳סקו אינגולי כותב [[person:galileo-galilei|גלילאו]] על אבנים שמפילים מתורן של ספינה, ועל מה שאפשר להבחין בו על הסיפון.",
      },
    },
    {
      year: "1632",
      title: { en: "The cabin below decks", he: "התא שמתחת לסיפון" },
      text: {
        en: "The *Dialogue Concerning the Two Chief World Systems* describes the closed cabin in which no effect betrays the steady motion of the ship.",
        he: "*הדיאלוג על שתי מערכות העולם הראשיות* מתאר את התא הסגור, שבו שום תופעה לא מסגירה את התנועה הקבועה של הספינה.",
      },
    },
    {
      year: "1656",
      title: { en: "The first exact wording", he: "הניסוח המדויק הראשון" },
      text: {
        en: "[[person:christiaan-huygens|Huygens]] puts the principle among the assumptions of his work on collisions, and derives the rules of impact with an imagined boat.",
        he: "[[person:christiaan-huygens|הויגנס]] מציב את העיקרון בין ההנחות של חיבורו על התנגשויות, וגוזר את כללי ההתנגשות בעזרת סירה דמיונית.",
      },
    },
    {
      year: "1687",
      title: { en: "A theorem in the *Principia*", he: "משפט ב־*Principia*" },
      text: {
        en: "[[person:isaac-newton|Newton]] derives it from his laws as Corollary V. In a draft of 1684 it had still been one of the laws themselves.",
        he: "[[person:isaac-newton|ניוטון]] גוזר אותו מחוקיו, כמסקנה החמישית. בטיוטה מ־1684 הוא עדיין היה אחד החוקים עצמם.",
      },
    },
    {
      year: "1905",
      title: { en: "Extended to all of physics", he: "מורחב לכל הפיזיקה" },
      text: {
        en: "[[person:albert-einstein|Einstein]] makes the principle hold for electricity and light as well as for mechanics, and gives up the Galilean rule for changing observers.",
        he: "[[person:albert-einstein|איינשטיין]] מחיל את העיקרון גם על חשמל ואור, לא רק על מכניקה, ומוותר על הכלל של גלילאו להחלפת צופה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is Galilean invariance in simple terms?", he: "מהי אינווריאנטיות גליליי במילים פשוטות?" },
      answer: {
        en: "Things behave in the same way in a smoothly moving train as in a house. You can pour tea, throw a ball or play billiards without correcting for the speed of the train, as long as it does not brake, speed up or turn.",
        he: "ברכבת שנוסעת חלק הדברים מתנהגים כמו בבית. אפשר למזוג תה, לזרוק כדור או לשחק ביליארד בלי להתחשב במהירות הרכבת, כל עוד היא לא בולמת, לא מאיצה ולא פונה.",
      },
    },
    {
      question: { en: "Which quantities are Galilean invariant?", he: "אילו גדלים אינווריאנטיים לפי גליליי?" },
      answer: {
        en: "In Newton's mechanics: mass, acceleration, force, the time between two events, the distance between two things at the same moment, the velocity of one body relative to another, and the heat produced in a collision. Velocity, momentum, kinetic energy and work are not.",
        he: "במכניקה של ניוטון: מסה, תאוצה, כוח, הזמן בין שני אירועים, המרחק בין שני דברים באותו רגע, המהירות של גוף אחד ביחס לאחר, והחום שנוצר בהתנגשות. מהירות, תנע, אנרגיה קינטית ועבודה אינם כאלה.",
      },
    },
    {
      question: { en: "Is kinetic energy Galilean invariant?", he: "האם אנרגיה קינטית היא אינווריאנטית לפי גליליי?" },
      answer: {
        en: "No. A suitcase in a train has no kinetic energy for the passenger beside it and a good deal for somebody on the platform. Energy is conserved for both, but the amounts are different, and so is the work done by a given force.",
        he: "לא. למזוודה ברכבת אין אנרגיה קינטית בעיני הנוסע שלידה, ויש לה לא מעט בעיני מי שעומד על הרציף. האנרגיה נשמרת אצל שניהם, אבל הכמויות שונות, וכך גם העבודה שעושה כוח נתון.",
      },
    },
    {
      question: { en: "Are Maxwell's equations Galilean invariant?", he: "האם משוואות מקסוול אינווריאנטיות לפי גליליי?" },
      answer: {
        en: "No. They keep their form under the [[term:lorentz-transformation|Lorentz transformation]] instead. At speeds far below that of light the two rules give nearly the same positions and times.",
        he: "לא. הן שומרות על צורתן תחת [[term:lorentz-transformation|טרנספורמציית לורנץ]]. במהירויות קטנות בהרבה ממהירות האור שני הכללים נותנים כמעט אותם מקומות וזמנים.",
      },
    },
    {
      question: { en: "What is the difference between Galilean invariance and the Galilean transformation?", he: "מה ההבדל בין אינווריאנטיות גליליי לטרנספורמציית גליליי?" },
      answer: {
        en: "The invariance is a claim about nature: the laws are the same for all observers in steady motion. The [[term:galilean-transformation|transformation]] is the recipe that turns the positions, times and velocities of one observer into those of another.",
        he: "האינווריאנטיות היא טענה על הטבע: החוקים זהים לכל הצופים שנעים במהירות קבועה. [[term:galilean-transformation|הטרנספורמציה]] היא הכלל שהופך את המקומות, הזמנים והמהירויות של צופה אחד לאלה של צופה אחר.",
      },
    },
  ],
  related: ["galilean-transformation", "inertial-frame", "two-postulates", "momentum", "elastic-collision", "absolute-time"],
  links: [
    {
      url: "https://plato.stanford.edu/entries/spacetime-iframes/",
      label: { en: "Space and time: inertial frames, with Galileo, Huygens and Newton on relativity", he: "מרחב וזמן: מערכות אינרציאליות, עם גלילאו, הויגנס וניוטון על היחסות" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's laws of motion with Corollary V, in English", he: "חוקי התנועה של ניוטון עם המסקנה החמישית, באנגלית" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Galileo%27s_ship",
      label: { en: "Galileo's ship, with the text of the cabin experiment", he: "הספינה של גלילאו, עם הטקסט של ניסוי התא" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Galilean_invariance",
      label: { en: "Galilean invariance", he: "אינווריאנטיות גליליי" },
      publisher: "Wikipedia",
    },
  ],
};
