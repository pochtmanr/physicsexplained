import type { TermArticle } from "./types";

export const force: TermArticle = {
  seo: {
    title: { en: "What Is a Force? Definition, Types, Newton Unit", he: "מהו כוח? הגדרה, סוגים והיחידה ניוטון" },
    description: {
      en: "A force is a push or pull that one body exerts on another. See how forces add up, what each kind depends on, and how large real forces are.",
      he: "כוח הוא דחיפה או משיכה שגוף אחד מפעיל על גוף אחר. איך כוחות מתחברים, במה תלוי כל סוג, וכמה גדולים כוחות אמיתיים.",
    },
  },
  definition: [
    {
      en: "A force is a push or a pull that one body exerts on another. It has a size and a direction, and it is measured in newtons (N). A force that is not balanced by others changes the velocity of the body: it speeds it up, slows it down or turns it.",
      he: "כוח הוא דחיפה או משיכה שגוף אחד מפעיל על גוף אחר. יש לו גודל וכיוון, והוא נמדד בניוטונים (N). כוח שכוחות אחרים לא מאזנים אותו משנה את מהירות הגוף: מגביר אותה, מקטין אותה או משנה את הכיוון שלה.",
    },
    {
      en: "One newton gives a mass of one kilogram an acceleration of $1\\ \\text{m/s}^2$. An apple of about 100 grams weighs roughly that much. In general the *net* force on a body, the vector sum of all the forces on it, equals its [[term:mass|mass]] times its [[term:acceleration|acceleration]]: $\\sum\\mathbf F = m\\,\\mathbf a$.",
      he: "ניוטון אחד נותן למסה של קילוגרם אחד תאוצה של $1\\ \\text{m/s}^2$. תפוח של כ־100 גרם שוקל בערך ניוטון אחד. באופן כללי, הכוח *השקול* על גוף, כלומר הסכום הווקטורי של כל הכוחות שפועלים עליו, שווה ל[[term:mass|מסה]] שלו כפול [[term:acceleration|התאוצה]] שלו: $\\sum\\mathbf F = m\\,\\mathbf a$.",
    },
    {
      en: "A force is always something that happens between two bodies. If you cannot name the body that pushes or pulls, there is no force. A thrown ball carries no “force of motion” with it. After it leaves the hand, only gravity and the air act on it.",
      he: "כוח הוא תמיד משהו שקורה בין שני גופים. אם אתם לא יכולים לומר איזה גוף דוחף או מושך, אין שם כוח. כדור שנזרק לא נושא איתו ״כוח תנועה״. אחרי שעזב את היד, רק הכבידה והאוויר פועלים עליו.",
    },
    {
      scene: "ForceLawsScene",
      caption: {
        en: "Four forces, and what the size of each one depends on. Gravity depends on distance, a spring's pull on its stretch, drag on speed, and friction on what is pushing. Choose a force, move the slider and follow the point on the graph.",
        he: "ארבעה כוחות, ובמה תלוי הגודל של כל אחד מהם. הכבידה תלויה במרחק, המשיכה של קפיץ בהתארכות שלו, הגרר במהירות, והחיכוך במה שדוחף. בחרו כוח, הזיזו את המחוון ועקבו אחרי הנקודה בגרף.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Which forces there are", he: "אילו כוחות יש" },
      blocks: [
        {
          en: "Physics knows four fundamental forces: gravity, the electromagnetic force, and the strong and weak forces that act inside atomic nuclei. The last two reach no further than about the size of a nucleus, so everything you can feel comes from the first two.",
          he: "הפיזיקה מכירה ארבעה כוחות יסודיים: הכבידה, הכוח האלקטרומגנטי, והכוחות החזק והחלש, שפועלים בתוך גרעיני האטומים. השניים האחרונים לא מגיעים רחוק יותר מגודלו של גרעין בערך, ולכן כל מה שאתם יכולים להרגיש בא מהשניים הראשונים.",
        },
        {
          en: "[[term:weight|Weight]] is gravity. Almost every other everyday force is the electromagnetic force between atoms in one form or another. The push of a floor, the pull of a rope, [[term:friction|friction]], air [[term:drag|drag]] and the force of a muscle all come from it. They get names of their own because each follows a simple rule of its own on the large scale.",
          he: "[[term:weight|המשקל]] הוא כבידה. כמעט כל כוח אחר בחיי היומיום הוא הכוח האלקטרומגנטי בין אטומים, בצורה זו או אחרת. הדחיפה של הרצפה, המשיכה של חבל, [[term:friction|החיכוך]], [[term:drag|הגרר]] של האוויר וכוח השרירים, כולם באים ממנו. יש להם שמות משלהם כי כל אחד מהם מציית בקנה מידה גדול לכלל פשוט משלו.",
        },
        {
          en: "[[term:newtons-laws-of-motion|Newton's laws]] do not say which forces exist. They say what a force does. How strong a force is has to come from a separate law, found by experiment, and the graphs above show four of them. Gravity acts across empty space; the forces of springs, floors and air need contact.",
          he: "[[term:newtons-laws-of-motion|חוקי ניוטון]] לא אומרים אילו כוחות קיימים. הם אומרים מה כוח עושה. את עוצמת הכוח נותן חוק נפרד, שנמצא בניסוי, והגרפים שלמעלה מראים ארבעה חוקים כאלה. הכבידה פועלת דרך מרחב ריק; הכוחות של קפיצים, רצפות ואוויר דורשים מגע.",
        },
      ],
    },
    {
      title: { en: "How forces add up", he: "איך כוחות מתחברים" },
      blocks: [
        {
          en: "Forces are [[term:vector|vectors]]. Two forces of 3 N and 4 N along the same line give 7 N, or 1 N if they are opposed. At right angles they give 5 N. To find the net force, draw the arrows one after another, each starting at the tip of the last one. The arrow from the first tail to the last tip is the sum.",
          he: "כוחות הם [[term:vector|וקטורים]]. שני כוחות של ⁦3 N⁩ ו־⁦4 N⁩ לאורך אותו קו נותנים ⁦7 N⁩, או ⁦1 N⁩ אם הם מנוגדים. בזווית ישרה הם נותנים ⁦5 N⁩. כדי למצוא את הכוח השקול, ציירו את החצים בזה אחר זה, כשכל אחד מתחיל בקצה של הקודם. החץ מהזנב הראשון אל הקצה האחרון הוא הסכום.",
        },
        {
          scene: "FreeBodyDiagramScene",
          caption: {
            en: "All the forces on one body, added tip to tail. A block on a slope, a person in a lift and a block on a rope. The arrow that closes the chain is the net force, and it alone gives the acceleration.",
            he: "כל הכוחות על גוף אחד, מחוברים ראש לזנב. גוש על מישור משופע, אדם במעלית וגוש על חבל. החץ שסוגר את השרשרת הוא הכוח השקול, והוא לבדו קובע את התאוצה.",
          },
        },
        {
          en: "If the chain of arrows closes on itself, the net force is zero. The body then stays at rest or keeps moving at a constant velocity. A parachutist who falls at a steady speed has two large forces on them, weight and drag, and no net force.",
          he: "אם שרשרת החצים נסגרת על עצמה, הכוח השקול הוא אפס. אז הגוף נשאר במנוחה או ממשיך לנוע במהירות קבועה. על צנחן שיורד בקצב קבוע פועלים שני כוחות גדולים, משקל וגרר, והכוח השקול עליו הוא אפס.",
        },
        {
          en: "Only forces *on* the body belong in the sum. By the third law each of them has a partner of equal size and opposite direction, but the partner acts on the other body. The Earth pulls on you, and you pull on the Earth just as hard.",
          he: "רק כוחות שפועלים *על* הגוף נכנסים לסכום. לפי החוק השלישי, לכל אחד מהם יש בן זוג שווה בגודלו ומנוגד בכיוונו, אבל הוא פועל על הגוף האחר. כדור הארץ מושך אתכם, ואתם מושכים את כדור הארץ באותה עוצמה בדיוק.",
        },
      ],
    },
    {
      title: { en: "How a force is measured", he: "איך מודדים כוח" },
      blocks: [
        {
          en: "There are two ways. One is to watch what a force does to a known mass: measure the acceleration and multiply. The other is to balance it against a known force, usually a spring. [[person:robert-hooke|Robert Hooke]] stated the rule in 1678: the pull of a spring is in proportion to its stretch, $F = kx$. A spring scale marked in newtons uses it, and a bathroom scale measures the force of your feet by the slight bending of a metal part.",
          he: "יש שתי דרכים. האחת היא לראות מה הכוח עושה למסה ידועה: מודדים את התאוצה ומכפילים. האחרת היא לאזן אותו בכוח ידוע, בדרך כלל של קפיץ. [[person:robert-hooke|רוברט הוק]] ניסח את הכלל ב־1678: המשיכה של קפיץ פרופורציונית להתארכות שלו, $F = kx$. מד כוח קפיצי שמסומן בניוטונים משתמש בכלל הזה, ומאזני אמבטיה מודדים את הכוח של כפות הרגליים לפי הכיפוף הזעיר של חלק מתכת.",
        },
        {
          en: "In everyday speech force is mixed up with energy, power and pressure. They are different quantities. A force along a distance does [[term:work|work]] and so transfers energy, [[term:power|power]] is energy per second, and [[term:pressure|pressure]] is force per area. A thumb pushes a drawing pin with the same force at both ends, but the point has the smaller area and therefore the larger pressure.",
          he: "בדיבור היומיומי מערבבים בין כוח לבין אנרגיה, הספק ולחץ. אלה גדלים שונים. כוח שפועל לאורך מרחק עושה [[term:work|עבודה]] וכך מעביר אנרגיה, [[term:power|הספק]] הוא אנרגיה לשנייה, ו[[term:pressure|לחץ]] הוא כוח ליחידת שטח. כשהאגודל דוחף נעץ, הכוח שווה בשני הקצוות, אבל לחוד יש שטח קטן יותר, ולכן הלחץ שם גדול יותר.",
        },
      ],
    },
    {
      title: { en: "Where the idea reaches its limits", he: "היכן הרעיון מגיע לגבולותיו" },
      blocks: [
        {
          en: "In a car that turns or on a spinning platform, things seem to be pushed although nothing pushes them. Such [[term:fictitious-force|fictitious forces]] appear when motion is described from an accelerating frame. They have no body behind them and no partner under the third law.",
          he: "במכונית שפונה או על במה מסתובבת נראה שדברים נדחפים, אף ששום דבר לא דוחף אותם. [[term:fictitious-force|כוחות מדומים]] כאלה מופיעים כשמתארים את התנועה ממערכת ייחוס מואצת. אין מאחוריהם גוף, ואין להם בן זוג לפי החוק השלישי.",
        },
        {
          en: "General relativity goes further and treats gravity itself in this way: a falling body is not pulled, it follows the straightest path in a curved spacetime. In quantum physics the electromagnetic, strong and weak forces are described as an exchange of particles. For bridges, cars and planets the push or pull of Newton's mechanics remains the working tool.",
          he: "היחסות הכללית הולכת רחוק יותר ומתייחסת כך לכבידה עצמה: גוף נופל לא נמשך, הוא הולך בדרך הישרה ביותר במרחב־זמן עקום. בפיזיקה הקוונטית מתארים את הכוחות האלקטרומגנטי, החזק והחלש כחילוף של חלקיקים. לגשרים, למכוניות ולכוכבי לכת, הדחיפה או המשיכה של המכניקה של ניוטון נשארת כלי העבודה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sum \\mathbf F = m\\,\\mathbf a",
      text: {
        en: "The net force on a body of constant mass m, in newtons, gives it the acceleration a. The two point the same way.",
        he: "הכוח השקול על גוף שמסתו הקבועה היא m, בניוטונים, נותן לו את התאוצה a. שניהם פונים לאותו כיוון.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "\\sum \\mathbf F = \\frac{d\\mathbf p}{dt}",
      text: {
        en: "The same law written with the momentum p. It holds for a system that no matter enters or leaves.",
        he: "אותו חוק, כתוב בעזרת התנע p. הוא נכון למערכת ששום חומר לא נכנס אליה ולא יוצא ממנה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2",
      text: {
        en: "The newton in base units. A mass of 1 kg weighs about 9.8 N on the Earth.",
        he: "הניוטון ביחידות יסוד. מסה של ⁦1 kg⁩ שוקלת כ־⁦9.8 N⁩ על כדור הארץ.",
      },
    },
    {
      tex: "F = \\frac{G M m}{r^2}",
      text: {
        en: "Newton's law of gravitation, an example of a law that gives the size of one force: the pull between masses M and m whose centres are a distance r apart.",
        he: "חוק הכבידה של ניוטון, דוגמה לחוק שנותן את הגודל של כוח אחד: המשיכה בין המסות M ו־m כשהמרחק בין המרכזים שלהן הוא r.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
  ],
  table: {
    title: { en: "How large real forces are", he: "כמה גדולים כוחות אמיתיים" },
    intro: {
      en: "From a single molecule to the solar system. Values without a named measurement are calculated from the masses, charges and distances.",
      he: "ממולקולה אחת ועד מערכת השמש. ערכים שלא צוינה לצדם מדידה חושבו מהמסות, מהמטענים ומהמרחקים.",
    },
    header: [
      { en: "Force", he: "כוח" },
      { en: "Size", he: "גודל" },
      { en: "Note", he: "הערה" },
    ],
    rows: [
      [{ en: "Largest load one kinesin molecule can haul", he: "העומס הגדול ביותר שמולקולת קינזין אחת מסוגלת לגרור" }, "5–6 × 10⁻¹² N", { en: "A motor protein, measured outside the cell with a light trap, 1994", he: "חלבון מנוע, נמדד מחוץ לתא במלכודת אור, 1994" }],
      [{ en: "Electron and proton in a hydrogen atom", he: "אלקטרון ופרוטון באטום מימן" }, "8.2 × 10⁻⁸ N", { en: "Electric attraction at one Bohr radius", he: "משיכה חשמלית במרחק של רדיוס בור אחד" }],
      [{ en: "Weight of a 100 g apple", he: "המשקל של תפוח של ⁦100 g⁩" }, "0.98 N", { en: "About one newton", he: "בערך ניוטון אחד" }],
      [{ en: "Drag on a baseball at 40 m/s", he: "הגרר על כדור בייסבול ב־⁦40 m/s⁩" }, "1.4 N", { en: "About the ball's own weight", he: "בערך כמו המשקל של הכדור עצמו" }],
      [{ en: "Weight of a 70 kg person", he: "המשקל של אדם שמסתו ⁦70 kg⁩" }, "687 N", { en: "Mass times 9.81 m/s²", he: "המסה כפול ⁦9.81 m/s²⁩" }],
      [{ en: "Grip of a 1500 kg car in a full skid", he: "האחיזה של מכונית של ⁦1500 kg⁩ בהחלקה מלאה" }, { en: "about 10,000 N", he: "כ־⁦10,000 N⁩" }, { en: "Rubber on dry road, coefficient 0.7", he: "גומי על כביש יבש, מקדם 0.7" }],
      [{ en: "Saturn V at launch", he: "⁦Saturn V⁩ בשיגור" }, "3.45 × 10⁷ N", { en: "Thrust, NASA", he: "דחף, לפי נאס״א" }],
      [{ en: "Earth on the Moon", he: "כדור הארץ על הירח" }, "2.0 × 10²⁰ N", { en: "At the mean distance; the Moon pulls back equally", he: "במרחק הממוצע; הירח מושך בחזרה באותה עוצמה" }],
      [{ en: "Sun on the Earth", he: "השמש על כדור הארץ" }, "3.5 × 10²² N", { en: "Bends the Earth's path into its orbit", he: "מכופף את הדרך של כדור הארץ למסלול שלו" }],
    ],
  },
  timeline: [
    {
      year: "1586",
      title: { en: "Forces in a triangle", he: "כוחות במשולש" },
      text: {
        en: "[[person:simon-stevin|Simon Stevin]] publishes a book on weighing that contains the triangle of forces, the rule for three forces in balance.",
        he: "[[person:simon-stevin|סימון סטווין]] מפרסם ספר על שקילה, ובו משולש הכוחות, הכלל לשלושה כוחות בשיווי משקל.",
      },
    },
    {
      year: "1678",
      title: { en: "The law of the spring", he: "חוק הקפיץ" },
      text: {
        en: "[[person:robert-hooke|Robert Hooke]] publishes his rule that the pull of a spring grows in proportion to its stretch.",
        he: "[[person:robert-hooke|רוברט הוק]] מפרסם את הכלל שלו: המשיכה של קפיץ גדלה ביחס ישר להתארכות שלו.",
      },
    },
    {
      year: "1687",
      title: { en: "Force as the cause of change", he: "הכוח כסיבה לשינוי" },
      text: {
        en: "[[person:isaac-newton|Isaac Newton]] defines an impressed force in the *Principia* as an action on a body that changes its state of rest or uniform motion. It “remains no longer in the body, when the action is over”.",
        he: "[[person:isaac-newton|אייזק ניוטון]] מגדיר ב*פרינקיפיה* כוח שמופעל כפעולה על גוף שמשנה את מצב המנוחה או את התנועה האחידה שלו. הכוח הזה ״אינו נשאר עוד בגוף כשהפעולה מסתיימת״.",
      },
    },
    {
      year: "1750",
      title: { en: "An equation for every body", he: "משוואה לכל גוף" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] writes a paper that makes force equal to mass times acceleration, along three axes, the general principle of mechanics. It is printed in 1752. The formula does not appear in the *Principia*.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] כותב מאמר שהופך את השוויון בין כוח למסה כפול תאוצה, לאורך שלושה צירים, לעיקרון הכללי של המכניקה. הוא נדפס ב־1752. הנוסחה לא מופיעה ב*פרינקיפיה*.",
      },
    },
    {
      year: { en: "1946 to 1948", he: "1946 עד 1948" },
      title: { en: "The newton", he: "הניוטון" },
      text: {
        en: "The international committee for weights and measures defines the unit of force by its effect on one kilogram in 1946. In 1948 the General Conference lists the name *newton* and the symbol N.",
        he: "הוועד הבינלאומי למידות ולמשקלות מגדיר ב־1946 את יחידת הכוח לפי ההשפעה שלה על קילוגרם אחד. ב־1948 כוללת הוועידה הכללית ברשימה שלה את השם *ניוטון* ואת הסימן N.",
      },
    },
    {
      year: "1994",
      title: { en: "The pull of one molecule", he: "המשיכה של מולקולה אחת" },
      text: {
        en: "Karel Svoboda and Steven Block hold a single kinesin molecule back with a trap made of light. It keeps moving against loads of up to 5 to 6 piconewtons.",
        he: "קרל סבובודה וסטיבן בלוק מעכבים מולקולת קינזין אחת במלכודת שעשויה מאור. היא ממשיכה לנוע נגד עומסים שמגיעים ל־5 עד 6 פיקוניוטון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is force needed to keep something moving?", he: "האם צריך כוח כדי שמשהו ימשיך לנוע?" },
      answer: {
        en: "No. A force is needed to *change* a motion. A cart on the road stops because friction and drag push against it. Your push only makes up for them. Without them the cart would keep its velocity, which is what [[term:inertia|inertia]] means.",
        he: "לא. כוח דרוש כדי *לשנות* תנועה. עגלה על הכביש נעצרת כי חיכוך וגרר דוחפים נגדה. הדחיפה שלכם רק מפצה עליהם. בלעדיהם העגלה הייתה שומרת על המהירות שלה, וזה פירושה של [[term:inertia|אינרציה]].",
      },
    },
    {
      question: { en: "What is the difference between force and energy?", he: "מה ההבדל בין כוח לאנרגיה?" },
      answer: {
        en: "A force is a push or pull at a moment. Energy is what is transferred when a force acts along a distance. A table holds a book up with a steady force and transfers no energy to it, because the book does not move.",
        he: "כוח הוא דחיפה או משיכה ברגע נתון. אנרגיה היא מה שעובר כשכוח פועל לאורך מרחק. שולחן מחזיק ספר בכוח קבוע ולא מעביר לו שום אנרגיה, כי הספר לא זז.",
      },
    },
    {
      question: { en: "How many newtons are in a kilogram?", he: "כמה ניוטונים יש בקילוגרם?" },
      answer: {
        en: "None, because a newton measures force and a kilogram measures [[term:mass|mass]]. A mass of one kilogram does *weigh* about 9.8 N on the Earth and 1.6 N on the Moon.",
        he: "אפס, כי ניוטון מודד כוח וקילוגרם מודד [[term:mass|מסה]]. אבל מסה של קילוגרם אחד *שוקלת* כ־⁦9.8 N⁩ על כדור הארץ ו־⁦1.6 N⁩ על הירח.",
      },
    },
    {
      question: { en: "Is force a vector?", he: "האם כוח הוא וקטור?" },
      answer: {
        en: "Yes. A force has a direction as well as a size, and where it acts can matter too: a push at the handle opens a door, and the same push at the hinge does not.",
        he: "כן. לכוח יש כיוון ולא רק גודל, וגם המקום שבו הוא פועל יכול להיות חשוב: דחיפה ליד הידית פותחת דלת, ואותה דחיפה ליד הציר לא.",
      },
    },
  ],
  related: ["newtons-laws-of-motion", "mass", "acceleration", "weight", "normal-force", "friction", "drag", "vector", "momentum"],
  links: [
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Definitions",
      label: { en: "Newton's Principia, the definitions, in Motte's translation", he: "״פרינקיפיה״ של ניוטון, ההגדרות, בתרגומו של מוט" },
      publisher: "Wikisource",
    },
    {
      url: "https://plato.stanford.edu/entries/newton/",
      label: { en: "Isaac Newton, and Euler's part in Newtonian mechanics", he: "אייזק ניוטון, וחלקו של אוילר במכניקה הניוטונית" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://www.bipm.org/en/committees/ci/cipm/41-1946/resolution-2",
      label: { en: "The unit of force: resolution of 1946", he: "יחידת הכוח: ההחלטה מ־1946" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-7",
      label: { en: "Names and symbols of units: resolution of 1948", he: "שמות וסימנים של יחידות: ההחלטה מ־1948" },
      publisher: "BIPM",
    },
    {
      url: "https://home.cern/science/physics/standard-model",
      label: { en: "The four fundamental forces", he: "ארבעת הכוחות היסודיים" },
      publisher: "CERN",
    },
    {
      url: "https://europepmc.org/article/MED/8205624",
      label: { en: "Force and velocity measured for single kinesin molecules (1994)", he: "כוח ומהירות שנמדדו במולקולות קינזין יחידות (1994)" },
      publisher: "Europe PMC",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Hooke/",
      label: { en: "Robert Hooke, a biography", he: "רוברט הוק, ביוגרפיה" },
      publisher: "MacTutor",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/",
      label: { en: "Simon Stevin, a biography", he: "סימון סטווין, ביוגרפיה" },
      publisher: "MacTutor",
    },
    {
      url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-was-the-saturn-v-grades-5-8/",
      label: { en: "What was the Saturn V?", he: "מה היה ⁦Saturn V⁩?" },
      publisher: "NASA",
    },
  ],
};
