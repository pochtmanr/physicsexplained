import type { TermArticle } from "./types";

export const equipartitionTheorem: TermArticle = {
  seo: {
    title: { en: "Equipartition Theorem: ½kT for Every Way to Hold Energy", he: "משפט החלוקה השווה: ½kT לכל דרך להחזיק אנרגיה" },
    description: { en: "The equipartition theorem says heat gives every quadratic term in the energy the same average, ½kT. What it means, what it predicts and where it fails.", he: "לפי משפט החלוקה השווה החום נותן לכל איבר ריבועי באנרגיה אותו ממוצע, ⁦½kT⁩. מה זה אומר, מה המשפט מנבא והיכן הוא נכשל." },
  },
  definition: [
    { en: "The equipartition theorem says that heat shares its energy out evenly. In a body at temperature $T$, every independent way of holding energy that grows as a square, such as $\\tfrac12 mv^2$ for a speed or $\\tfrac12 kx^2$ for a stretched spring, holds the same average energy: $\\tfrac12 k_BT$, where $k_B$ is the [[term:boltzmann-constant|Boltzmann constant]]. At 300 K that is 2.07 × 10⁻²¹ J.", he: "משפט החלוקה השווה אומר שהחום מחלק את האנרגיה שלו שווה בשווה. בגוף בטמפרטורה $T$, כל דרך בלתי תלויה להחזיק אנרגיה שגדלה כמו ריבוע, למשל $\\tfrac12 mv^2$ של מהירות או $\\tfrac12 kx^2$ של קפיץ מתוח, מחזיקה אותה אנרגיה ממוצעת: $\\tfrac12 k_BT$, כאשר $k_B$ הוא [[term:boltzmann-constant|קבוע בולצמן]]. ב־⁦300 K⁩ זה ⁦2.07 × 10⁻²¹ J⁩." },
    { en: "The remarkable part is what does not matter. A light molecule and a heavy one, a stiff bond and a soft one all get the same. The mass and the stiffness change how fast things move and how far they stretch, but not how much energy they hold. The theorem belongs to classical physics. It fails where energy comes in steps larger than $k_BT$.", he: "הדבר המפתיע הוא מה שלא משנה. מולקולה קלה וכבדה, קשר קשיח ורך, כולם מקבלים אותו דבר. המסה והקשיחות משנות כמה מהר דברים נעים וכמה הם נמתחים, אבל לא כמה אנרגיה הם מחזיקים. המשפט שייך לפיזיקה הקלאסית. הוא נכשל היכן שהאנרגיה באה במדרגות גדולות מ־$k_BT$." },
    {
      scene: "EqualSquaresScene",
      caption: { en: "One square of energy, and its average. The upper curve is the energy ½ax² that goes with each value of x. The lower one shows how often each x occurs. Raise the constant a and the usual x shrinks, while the average energy, the dashed line, stays exactly where it was.", he: "ריבוע אחד של אנרגיה, והממוצע שלו. העקומה העליונה היא האנרגיה ⁦½ax²⁩ ששייכת לכל ערך של x. התחתונה מראה כל כמה זמן מופיע כל x. הגדילו את הקבוע a וה־x הרגיל מתכווץ, אבל האנרגיה הממוצעת, הקו המקווקו, נשארת בדיוק במקומה." },
    },
  ],
  sections: [
    {
      title: { en: "Why the shares are equal", he: "למה החלקים שווים" },
      blocks: [
        { en: "At temperature $T$ a state of high energy is rarer than one of low energy, by the [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. Take a stiff spring. A given stretch costs it much energy, so large stretches are rare and the spring stays close to its rest length. A soft spring stretches cheaply and wanders far. The two effects cancel exactly: the soft spring stretches more by just as much as each stretch costs less.", he: "בטמפרטורה $T$ מצב של אנרגיה גבוהה נדיר ממצב של אנרגיה נמוכה, לפי [[term:boltzmann-factor|גורם בולצמן]] $e^{-E/k_BT}$. קחו קפיץ קשיח. כל מתיחה עולה לו באנרגיה רבה, ולכן מתיחות גדולות נדירות והקפיץ נשאר קרוב לאורך המנוחה שלו. קפיץ רך נמתח בזול ומתרחק הרבה. שתי ההשפעות מתקזזות בדיוק: הקפיץ הרך נמתח יותר בדיוק במידה שכל מתיחה עולה לו פחות." },
        { en: "The cancellation needs a square. In the figure the energy can also be made to grow as $x^4$, and then the average is $\\tfrac14 k_BT$. Squares are special because nature is full of them: every kinetic energy is a square, and so, to a good approximation, is the energy of anything pushed a little way from rest. The proof is on the page about [[/thermodynamics/equipartition-and-degrees-of-freedom|equipartition]].", he: "הקיזוז צריך ריבוע. באיור אפשר לתת לאנרגיה לגדול גם כמו $x^4$, ואז הממוצע הוא $\\tfrac14 k_BT$. ריבועים מיוחדים כי הטבע מלא בהם: כל אנרגיה קינטית היא ריבוע, וכך, בקירוב טוב, גם האנרגיה של כל דבר שדחפו אותו מעט ממצב המנוחה. ההוכחה נמצאת בעמוד על [[/thermodynamics/equipartition-and-degrees-of-freedom|החלוקה השווה]]." },
        { en: "Collisions do the sharing. When a heavy molecule and a light one meet, energy passes from one to the other either way, but on average from the one that has more. After many collisions they hold the same.", he: "את החלוקה עושות ההתנגשויות. כשמולקולה כבדה ומולקולה קלה נפגשות, אנרגיה יכולה לעבור לכל אחד משני הכיוונים, אבל בממוצע היא עוברת מזו שיש לה יותר. אחרי התנגשויות רבות שתיהן מחזיקות אותו דבר." },
      ],
    },
    {
      title: { en: "What it predicts", he: "מה המשפט מנבא" },
      blocks: [
        { en: "**Speeds.** A molecule has three directions of flight and so an average energy of $\\tfrac32 k_BT$ of flight, whatever its mass. At 300 K nitrogen flies at 517 m/s and hydrogen at 1927 m/s, by the [[term:rms-speed|root mean square]]. The law reaches up to things we can see. A grain of dust one micrometre across, with the density of water, gets the same energy and moves at about 5 mm/s. In water that motion is broken off and started afresh all the time, and what a microscope shows is the jitter called [[term:brownian-motion|Brownian motion]].", he: "**מהירויות.** למולקולה יש שלושה כיוונים של מעוף, ולכן אנרגיית מעוף ממוצעת של $\\tfrac32 k_BT$, תהיה המסה שלה אשר תהיה. ב־⁦300 K⁩ חנקן עף ב־⁦517 m/s⁩ ומימן ב־⁦1927 m/s⁩, לפי [[term:rms-speed|שורש ממוצע הריבועים]]. החוק מגיע עד לדברים שאפשר לראות. גרגיר אבק שרוחבו מיקרומטר אחד, בצפיפות של מים, מקבל אותה אנרגיה ונע בערך ב־⁦5 mm/s⁩. במים התנועה הזאת נקטעת ומתחילה מחדש כל הזמן, ומה שרואים במיקרוסקופ הוא הריצוד שנקרא [[term:brownian-motion|תנועה בראונית]]." },
        { en: "**Heat capacities.** To warm a body by one kelvin, every square must be given another $\\tfrac12 k_B$, which makes $\\tfrac12 R = 4.16$ J/(mol·K) per mole. So the heat capacity counts the squares. A single atom of gas has three, giving 12.5 J/(mol·K), and that is what helium has. An atom in a solid has six, three of motion and three of the springs that hold it, giving $3R = 24.9$ J/(mol·K): the [[term:dulong-petit-law|law of Dulong and Petit]].", he: "**קיבולי חום.** כדי לחמם גוף בקלווין אחד צריך לתת לכל ריבוע עוד $\\tfrac12 k_B$, וזה $\\tfrac12 R = 4.16$ ⁦J/(mol·K)⁩ למול. קיבול החום סופר אפוא את הריבועים. לאטום בודד של גז יש שלושה, וזה נותן ⁦12.5 J/(mol·K)⁩, בדיוק מה שיש להליום. לאטום במוצק יש שישה, שלושה של תנועה ושלושה של הקפיצים שמחזיקים אותו, וזה נותן $3R = 24.9$ ⁦J/(mol·K)⁩: [[term:dulong-petit-law|חוק דולון–פטי]]." },
        { en: "**A vibration gets two shares.** It has energy of motion and energy of stretch, so it holds $k_BT$ and not half of it. The same is true of a swinging pendulum, of an electric circuit that oscillates and of a standing wave of light in a box.", he: "**רטט מקבל שני חלקים.** יש לו אנרגיית תנועה ואנרגיית מתיחה, ולכן הוא מחזיק $k_BT$ ולא חצי מזה. כך גם במטוטלת מתנדנדת, במעגל חשמלי שמתנודד ובגל עומד של אור בתיבה." },
      ],
    },
    {
      title: { en: "Where it fails", he: "היכן הוא נכשל" },
      blocks: [
        { en: "A nitrogen molecule has seven squares: three of flight, two of turning, two of vibration. Its heat capacity is that of five. Diamond at room temperature has a quarter of $3R$, and every solid loses its heat capacity in the cold. Hydrogen gas, cooled to 50 K, takes up heat as if its molecules could not turn.", he: "למולקולת חנקן יש שבעה ריבועים: שלושה של מעוף, שניים של סיבוב, שניים של רטט. קיבול החום שלה הוא של חמישה. ליהלום בטמפרטורת החדר יש רבע מ־$3R$, וכל מוצק מאבד את קיבול החום שלו בקור. גז מימן שקורר ל־⁦50 K⁩ קולט חום כאילו המולקולות שלו לא יכולות להסתובב." },
        {
          scene: "EquipartitionFailureScene",
          caption: { en: "The heat capacity of hydrogen gas, from 20 K to 6000 K. The line at 7/2 is the equipartition theorem with all seven squares counted. The real gas climbs towards it in steps, as turning and then vibration wake up. Move the temperature and read what each of them adds.", he: "קיבול החום של גז מימן, מ־⁦20 K⁩ עד ⁦6000 K⁩. הקו ב־⁦7/2⁩ הוא משפט החלוקה השווה כשסופרים את כל שבעת הריבועים. הגז האמיתי מטפס לקראתו במדרגות, כשהסיבוב ואחריו הרטט מתעוררים. הזיזו את הטמפרטורה וקראו כמה מוסיף כל אחד מהם." },
        },
        { en: "The reason is that the proof lets $x$ take every value, however small the energy. In [[term:energy-level|quantum physics]] the energy of a turning or vibrating molecule climbs in steps. If the first step is much larger than $k_BT$, collisions cannot supply it and the motion takes no part in the sharing. If the steps are much smaller than $k_BT$, they do not matter and the theorem holds. It is the limit of quantum physics for high temperature.", he: "הסיבה היא שההוכחה מניחה ש־$x$ יכול לקבל כל ערך, קטנה האנרגיה ככל שתהיה. ב[[term:energy-level|פיזיקה הקוונטית]] האנרגיה של מולקולה מסתובבת או רוטטת עולה במדרגות. אם המדרגה הראשונה גדולה בהרבה מ־$k_BT$, ההתנגשויות לא יכולות לספק אותה והתנועה לא משתתפת בחלוקה. אם המדרגות קטנות בהרבה מ־$k_BT$, הן לא חשובות והמשפט מתקיים. הוא הגבול של הפיזיקה הקוונטית בטמפרטורה גבוהה." },
        { en: "The worst failure concerned light. A hot box contains standing waves of every short wavelength, without end, and each of them should hold $k_BT$. The total would be infinite. This absurdity is the [[term:ultraviolet-catastrophe|ultraviolet catastrophe]].", he: "הכישלון הגרוע ביותר היה באור. בתיבה חמה יש גלים עומדים בכל אורך גל קצר, בלי סוף, וכל אחד מהם אמור להחזיק $k_BT$. הסכום היה יוצא אינסופי. האבסורד הזה הוא [[term:ultraviolet-catastrophe|הקטסטרופה העל־סגולה]]." },
      ],
    },
    {
      title: { en: "When you can trust it", he: "מתי אפשר לסמוך עליו" },
      blocks: [
        { en: "Compare the step of energy with $k_BT$, which is 0.0259 eV at 300 K. Flight in any ordinary container: always safe. Turning: safe for all common gases at room temperature. Vibration of light, stiffly bound atoms: not safe below a thousand kelvin or more. Atoms in a solid: safe well above the solid's [[term:debye-temperature|Debye temperature]].", he: "השוו את מדרגת האנרגיה ל־$k_BT$, שהוא ⁦0.0259 eV⁩ ב־⁦300 K⁩. מעוף בכל כלי רגיל: תמיד בטוח. סיבוב: בטוח בכל הגזים הנפוצים בטמפרטורת החדר. רטט של אטומים קלים בקשר קשיח: לא בטוח מתחת לאלף קלווין ויותר. אטומים במוצק: בטוח הרבה מעל [[term:debye-temperature|טמפרטורת דביי]] של המוצק." },
        { en: "Two more conditions apply. The body must be in equilibrium, with time enough for the energy to be shared. And at speeds close to that of light the kinetic energy is no longer a square: a gas of such particles holds $3k_BT$ for each particle and not $\\tfrac32 k_BT$.", he: "יש עוד שני תנאים. הגוף חייב להיות בשיווי משקל, ואחרי די זמן כדי שהאנרגיה תתחלק. ובמהירויות קרובות למהירות האור האנרגיה הקינטית כבר אינה ריבוע: גז של חלקיקים כאלה מחזיק $3k_BT$ לכל חלקיק ולא $\\tfrac32 k_BT$." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\left\\langle \\tfrac12 a x^2 \\right\\rangle = \\tfrac12 k_B T",
      text: { en: "The theorem for one square. x may be a velocity, a rate of turning or a stretch; a is the mass, the moment of inertia or the stiffness. It does not appear in the result.", he: "המשפט לריבוע אחד. x יכול להיות מהירות, קצב סיבוב או מתיחה; a הוא המסה, מומנט ההתמד או הקשיחות. הוא לא מופיע בתוצאה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\langle E \\rangle = \\frac{f}{2}\\,N k_B T",
      text: { en: "Total energy of N molecules with f squares each.", he: "האנרגיה הכוללת של N מולקולות עם f ריבועים לכל אחת." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "C_V = \\frac{f}{2}\\,R",
      text: { en: "Molar heat capacity at constant volume: 12.5 J/(mol·K) for f = 3, 20.8 for f = 5, 24.9 for f = 6 and 29.1 for f = 7.", he: "קיבול החום המולרי בנפח קבוע: ⁦12.5 J/(mol·K)⁩ כאשר ⁦f = 3⁩, ‏20.8 כאשר ⁦f = 5⁩, ‏24.9 כאשר ⁦f = 6⁩ ו־29.1 כאשר ⁦f = 7⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\tfrac12 m\\langle v^2 \\rangle = \\tfrac32 k_B T",
      text: { en: "Average energy of flight, from three squares. It gives the root-mean-square speed of any particle from its mass m and the temperature.", he: "אנרגיית המעוף הממוצעת, משלושה ריבועים. היא נותנת את שורש ממוצע ריבועי המהירויות של כל חלקיק מתוך המסה שלו m והטמפרטורה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\left\\langle \\tfrac12 mv^2 \\right\\rangle + \\left\\langle \\tfrac12 kx^2 \\right\\rangle = k_B T",
      text: { en: "A vibration in one direction has two squares and holds k_BT, half in motion and half in stretch.", he: "לרטט בכיוון אחד יש שני ריבועים והוא מחזיק ⁦k_BT⁩, חצי בתנועה וחצי במתיחה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
  ],
  table: {
    title: { en: "The classical count against measurement", he: "הספירה הקלאסית מול המדידה" },
    intro: { en: "Molar heat capacity in J/(mol·K). The third column is what the theorem gives when every square is counted. Gases are at constant volume. The solids are measured at constant pressure, which adds a little.", he: "קיבול חום מולרי ב־⁦J/(mol·K)⁩. העמודה השלישית היא מה שהמשפט נותן כשסופרים את כל הריבועים. הגזים הם בנפח קבוע. המוצקים נמדדו בלחץ קבוע, וזה מוסיף מעט." },
    header: [{ en: "Substance", he: "חומר" }, { en: "Squares", he: "ריבועים" }, { en: "Equipartition", he: "חלוקה שווה" }, { en: "Measured", he: "מדוד" }],
    rows: [
      [{ en: "Helium, 300 K", he: "הליום, ⁦300 K⁩" }, "3", "12.5", "12.5"],
      [{ en: "Nitrogen, 300 K", he: "חנקן, ⁦300 K⁩" }, "7", "29.1", "20.8"],
      [{ en: "Hydrogen, 300 K", he: "מימן, ⁦300 K⁩" }, "7", "29.1", "20.5"],
      [{ en: "Hydrogen, 50 K", he: "מימן, ⁦50 K⁩" }, "7", "29.1", "12.5"],
      [{ en: "Chlorine, 1000 K", he: "כלור, ⁦1000 K⁩" }, "7", "29.1", "29.1"],
      [{ en: "Lead, 300 K", he: "עופרת, ⁦300 K⁩" }, "6", "24.9", "26.9"],
      [{ en: "Copper, 300 K", he: "נחושת, ⁦300 K⁩" }, "6", "24.9", "24.5"],
      [{ en: "Copper, 50 K", he: "נחושת, ⁦50 K⁩" }, "6", "24.9", "6.3"],
      [{ en: "Diamond, 300 K", he: "יהלום, ⁦300 K⁩" }, "6", "24.9", "6.2"],
    ],
  },
  timeline: [
    {
      year: "1845",
      title: { en: "A paper laid aside", he: "מאמר שהונח בצד" },
      text: { en: "John James Waterston sends the Royal Society in London a paper saying that light and heavy molecules in a mixed gas have the same average energy. It is judged unfit to print and stays in the archive until 1892.", he: "ג׳ון ג׳יימס ווטרסטון שולח לחברה המלכותית בלונדון מאמר שלפיו למולקולות קלות וכבדות בגז מעורב יש אותה אנרגיה ממוצעת. נקבע שהוא לא ראוי לדפוס, והוא נשאר בארכיון עד 1892." },
    },
    {
      year: "1860",
      title: { en: "Flying and turning", he: "מעוף וסיבוב" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] publishes a proof that colliding bodies share their energy equally between flight and rotation. He notes at once that the result disagrees with the heat capacities of gases.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מפרסם הוכחה שגופים מתנגשים מחלקים את האנרגיה שלהם שווה בשווה בין מעוף לסיבוב. הוא מציין מיד שהתוצאה לא מסכימה עם קיבולי החום של גזים." },
    },
    {
      year: "1868–1871",
      title: { en: "The general law", he: "החוק הכללי" },
      text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] extends the law to molecules made of many atoms, with forces acting between them.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מרחיב את החוק למולקולות של אטומים רבים, שפועלים ביניהם כוחות." },
    },
    {
      year: "1875",
      title: { en: "The greatest difficulty", he: "הקושי הגדול ביותר" },
      text: { en: "Maxwell tells the Chemical Society in London that the heat capacities of gases are “the greatest difficulty which the molecular theory has yet encountered”.", he: "מקסוול אומר לאגודה לכימיה בלונדון שקיבולי החום של גזים הם ״הקושי הגדול ביותר שהתאוריה המולקולרית נתקלה בו עד כה״." },
    },
    {
      year: "1900",
      title: { en: "A cloud over physics", he: "ענן מעל הפיזיקה" },
      text: { en: "[[person:lord-kelvin|Lord Kelvin]], speaking in London, calls the doctrine of equal sharing one of two clouds over the physics of heat and light, and believes it to be false.", he: "[[person:lord-kelvin|לורד קלווין]], בהרצאה בלונדון, קורא לדוקטרינה של החלוקה השווה אחד משני עננים מעל הפיזיקה של החום והאור, וסבור שהיא שגויה." },
    },
    {
      year: "1907",
      title: { en: "Steps of energy", he: "מדרגות של אנרגיה" },
      text: { en: "[[person:albert-einstein|Albert Einstein]] gives the vibrations of a solid energy in quanta and explains why diamond falls short of the theorem and why heat capacities vanish in the cold.", he: "[[person:albert-einstein|אלברט איינשטיין]] נותן לתנודות של מוצק אנרגיה בקוונטים, ומסביר למה היהלום לא מגיע למה שהמשפט מנבא ולמה קיבולי החום נעלמים בקור." },
    },
  ],
  questions: [
    {
      question: { en: "What does the equipartition theorem state?", he: "מה אומר משפט החלוקה השווה?" },
      answer: { en: "That in thermal equilibrium, in classical physics, each independent term in the energy that is a square of a coordinate or a velocity has the average energy $\\tfrac12 k_BT$.", he: "שבשיווי משקל תרמי, בפיזיקה הקלאסית, לכל איבר בלתי תלוי באנרגיה שהוא ריבוע של קואורדינטה או של מהירות יש אנרגיה ממוצעת $\\tfrac12 k_BT$." },
    },
    {
      question: { en: "Does each degree of freedom get ½kT or kT?", he: "האם כל דרגת חופש מקבלת ⁦½kT⁩ או ⁦kT⁩?" },
      answer: { en: "Each *square* gets $\\tfrac12 k_BT$. A direction of flight or an axis of turning is one square. A vibration is two, so it gets $k_BT$. The word [[term:degrees-of-freedom|degree of freedom]] is used for both, which causes much confusion.", he: "כל *ריבוע* מקבל $\\tfrac12 k_BT$. כיוון של מעוף או ציר של סיבוב הוא ריבוע אחד. רטט הוא שניים, ולכן הוא מקבל $k_BT$. המונח [[term:degrees-of-freedom|דרגת חופש]] משמש לשניהם, וזה גורם להרבה בלבול." },
    },
    {
      question: { en: "Why does the equipartition theorem fail at low temperature?", he: "למה משפט החלוקה השווה נכשל בטמפרטורה נמוכה?" },
      answer: { en: "Because energy comes in steps. When $k_BT$ is much smaller than the first step of a motion, collisions cannot start that motion, and it holds almost none of its share. The motion is said to be frozen out.", he: "כי האנרגיה באה במדרגות. כש־$k_BT$ קטן בהרבה מהמדרגה הראשונה של תנועה, ההתנגשויות לא יכולות להתחיל אותה, והיא כמעט לא מחזיקה דבר מחלקה. אומרים שהתנועה קפואה." },
    },
    {
      question: { en: "Do heavy and light molecules have the same energy?", he: "האם למולקולות כבדות וקלות יש אותה אנרגיה?" },
      answer: { en: "At the same temperature they have the same average energy of flight, $\\tfrac32 k_BT$. The heavy ones are slower. Oxygen, 16 times as heavy as hydrogen, flies at a quarter of its speed.", he: "באותה טמפרטורה יש להן אותה אנרגיית מעוף ממוצעת, $\\tfrac32 k_BT$. הכבדות איטיות יותר. החמצן, שכבד מהמימן פי 16, עף ברבע מהמהירות שלו." },
    },
    {
      question: { en: "Does the theorem hold for liquids?", he: "האם המשפט מתקיים בנוזלים?" },
      answer: { en: "For the energy of motion, yes: it does not depend on the forces between molecules, provided quantum steps are small. The energy stored in those forces is not a sum of squares in a liquid, so the theorem does not give its heat capacity.", he: "לאנרגיית התנועה, כן: היא לא תלויה בכוחות שבין המולקולות, בתנאי שהמדרגות הקוונטיות קטנות. האנרגיה שאגורה בכוחות האלה אינה סכום של ריבועים בנוזל, ולכן המשפט לא נותן את קיבול החום שלו." },
    },
  ],
  related: [
    "degrees-of-freedom",
    "dulong-petit-law",
    "molar-heat-capacity",
    "boltzmann-constant",
    "boltzmann-factor",
    "ultraviolet-catastrophe",
    "rms-speed",
    "adiabatic-exponent",
  ],
  links: [
    {
      url: "https://www.scielo.br/j/rbef/a/sqbKjfQ4KtLVHYvdNsRzBkB/?lang=en",
      label: { en: "M. J. de Oliveira, Equipartition of energy, Avogadro law and ratio of specific heats: who proved what, from Waterston to Boltzmann", he: "מ׳ ז׳ דה אוליביירה, חלוקה שווה של האנרגיה, חוק אבוגדרו והיחס בין החומים הסגוליים: מי הוכיח מה, מווטרסטון עד בולצמן" },
      publisher: "Revista Brasileira de Ensino de Física",
    },
    {
      url: "https://en.wikipedia.org/wiki/Equipartition_theorem",
      label: { en: "Equipartition theorem: proof, uses, history and failures", he: "משפט החלוקה השווה: הוכחה, שימושים, היסטוריה וכישלונות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://janaf.nist.gov/tables/Cl-073.html",
      label: { en: "Heat capacity of chlorine against temperature, one of the tables used here", he: "קיבול החום של כלור לעומת הטמפרטורה, אחת הטבלאות ששימשו כאן" },
      publisher: "NIST-JANAF",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph21.pdf",
      label: { en: "Corruccini and Gniewek, Specific heats of technical solids at low temperatures (1960), for copper, lead and diamond", he: "קורוצ׳יני וגנייבק, חום סגולי של מוצקים טכניים בטמפרטורות נמוכות (1960), לנחושת, לעופרת וליהלום" },
      publisher: "National Bureau of Standards",
    },
  ],
};
