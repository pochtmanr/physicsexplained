import type { TermArticle } from "./types";

export const simpleHarmonicOscillator: TermArticle = {
  seo: {
    title: {
      en: "Simple Harmonic Oscillator: Definition, Period, Examples",
      he: "מתנד הרמוני פשוט: הגדרה, זמן מחזור ודוגמאות",
    },
    description: {
      en: "What a simple harmonic oscillator is, why its period stays the same for wide and narrow swings, with graphs, formulas and examples from towers to atoms.",
      he: "מהו מתנד הרמוני פשוט, ולמה זמן המחזור שלו זהה בתנודה רחבה ובתנודה צרה. עם גרפים, נוסחאות ודוגמאות ממגדלים ועד אטומים.",
    },
  },
  definition: [
    {
      en: "A simple harmonic oscillator is anything that is pulled back towards its resting place by a force proportional to its distance from it. Left alone, it swings to and fro in a pure sine wave, and the time for one full swing is the same whether the swing is wide or narrow.",
      he: "מתנד הרמוני פשוט הוא כל גוף שנמשך חזרה אל מקום המנוחה שלו בכוח פרופורציוני למרחק ממנו. אם לא מפריעים לו, הוא מתנדנד הלוך ושוב בגל סינוס טהור, והזמן של תנודה שלמה אחת זהה, בין שהתנודה רחבה ובין שהיא צרה.",
    },
    {
      en: "The model example is a mass on a spring. Pull the mass 1 cm from rest and the spring pulls back with a certain force; pull it 2 cm and the force is twice as strong. In symbols $F = -kx$, where $x$ is the distance from rest and $k$ is the stiffness of the spring. The minus sign says that this [[term:restoring-force|restoring force]] always points home. The mass does not stop there, because it arrives with speed. It overshoots, slows down on the other side, and comes back.",
      he: "דוגמת המופת היא מסה על קפיץ. משכו את המסה ס״מ אחד ממקום המנוחה, והקפיץ ימשוך חזרה בכוח מסוים. משכו אותה שני ס״מ, והכוח יהיה חזק פי שניים. בסימנים: $F = -kx$, כש־$x$ הוא המרחק ממקום המנוחה ו־$k$ היא קשיחות הקפיץ. סימן המינוס אומר ש[[term:restoring-force|הכוח המשחזר]] הזה פונה תמיד הביתה. המסה לא נעצרת שם, כי היא מגיעה עם מהירות. היא חולפת על פני האמצע, מאטה בצד השני וחוזרת.",
    },
    {
      en: "The time for one full cycle is the period, $T = 2\\pi\\sqrt{m/k}$. A heavier mass makes it longer and a stiffer spring makes it shorter. The width of the swing, called the *amplitude*, is not in the formula at all. The figure puts that to the test with two equal masses on equal springs, one swinging wider than the other.",
      he: "הזמן של מחזור שלם אחד הוא זמן המחזור, $T = 2\\pi\\sqrt{m/k}$. מסה כבדה יותר מאריכה אותו, וקפיץ קשיח יותר מקצר אותו. רוחב התנודה, שנקרא *משרעת*, לא מופיע בנוסחה כלל. האיור בודק את זה בעזרת שתי מסות שוות על קפיצים שווים, שאחת מהן מתנדנדת רחב יותר מהשנייה.",
    },
    {
      scene: "ShmOscillatorScene",
      caption: {
        en: "Two equal springs, a wide swing and a small one. Both masses are let go at the same moment and share one time axis. The green circles mark where each passes the middle: always together, whatever the width, the mass or the stiffness.",
        he: "שני קפיצים שווים, תנודה רחבה ותנודה קטנה. שתי המסות משתחררות באותו רגע וחולקות ציר זמן אחד. העיגולים הירוקים מסמנים מתי כל אחת חוצה את האמצע: תמיד יחד, יהיו הרוחב, המסה והקשיחות אשר יהיו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why the period does not depend on amplitude", he: "למה זמן המחזור לא תלוי במשרעת" },
      blocks: [
        {
          en: "It seems that a wider swing should take longer, since there is more distance to cover. But the wider swing also starts with a stronger pull. Double the amplitude, and at every matching stage of the swing the mass is twice as far out, the force is twice as large, and so are the acceleration and the speed. Twice the distance at twice the speed takes the same time.",
          he: "נדמה שתנודה רחבה צריכה להימשך יותר, כי יש בה דרך ארוכה יותר לעבור. אבל התנודה הרחבה גם מתחילה במשיכה חזקה יותר. הכפילו את המשרעת, ובכל שלב מקביל של התנודה המסה תהיה רחוקה פי שניים, הכוח יהיה גדול פי שניים, וכך גם התאוצה והמהירות. דרך כפולה במהירות כפולה נמשכת אותו זמן.",
        },
        {
          en: "So the wide swing is an exact copy of the small one, stretched in distance and untouched in time. This works because the force is proportional to $x$ itself. Suppose it grew as $x^3$ instead. Doubling the amplitude would make the pull eight times stronger, and the period would be cut in half. If the force had the same strength at every distance, doubling the amplitude would make the period 1.41 times longer. Between the two, the proportional force is the one where the effects cancel.",
          he: "התנודה הרחבה היא אפוא העתק מדויק של הקטנה, מתוחה במרחק ובלי שינוי בזמן. זה עובד משום שהכוח פרופורציוני ל־$x$ עצמו. נניח שהוא היה גדל כמו $x^3$. הכפלת המשרעת הייתה מחזקת את המשיכה פי שמונה, וזמן המחזור היה מתקצר בחצי. אילו עוצמת הכוח הייתה זהה בכל מרחק, הכפלת המשרעת הייתה מאריכה את זמן המחזור פי 1.41. בין שני המקרים נמצא הכוח הפרופורציוני, ורק אצלו ההשפעות מתקזזות.",
        },
        {
          en: "Equal times for all amplitudes have a name of their own, [[term:isochronism|isochronism]]. Among oscillators that behave the same on both sides of the middle, only the simple harmonic one has it exactly. Some lopsided force laws share the property, but the motion they give is not a sine wave.",
          he: "לזמנים שווים בכל משרעת יש שם משלהם: [[term:isochronism|איזוכרוניות]]. מבין המתנדים שמתנהגים אותו דבר משני צידי האמצע, רק למתנד ההרמוני הפשוט יש אותה במדויק. יש גם חוקי כוח לא סימטריים עם אותה תכונה, אבל התנועה שהם יוצרים איננה גל סינוס.",
        },
      ],
    },
    {
      title: { en: "Position, velocity and acceleration", he: "מקום, מהירות ותאוצה" },
      blocks: [
        {
          en: "Three quantities describe the motion, and all three are sine waves with the same period. They are out of step with one another. At either end of the swing the mass stands still for an instant, yet its acceleration is greatest there, because the spring is pulling hardest. In the middle the speed is greatest and the acceleration is zero.",
          he: "שלושה גדלים מתארים את התנועה, ושלושתם גלי סינוס עם אותו זמן מחזור. אבל הם לא מתואמים זה עם זה. בכל אחד מקצות התנודה המסה עומדת לרגע, ודווקא שם התאוצה שלה הגדולה ביותר, כי הקפיץ מושך הכי חזק. באמצע המהירות היא הגדולה ביותר והתאוצה היא אפס.",
        },
        {
          en: "The velocity reaches each peak a quarter of a period before the position does. The acceleration is exactly opposite to the position: half a period apart, with one at its top when the other is at its bottom. That is the equation $a = -\\omega^2 x$ drawn as a graph, where $\\omega = 2\\pi/T$ is the angular frequency.",
          he: "המהירות מגיעה לכל שיא רבע מחזור לפני המקום. התאוצה הפוכה בדיוק למקום: יש ביניהם חצי מחזור, וכשאחד בשיא השני בשפל. זו המשוואה $a = -\\omega^2 x$ בצורת גרף, כש־$\\omega = 2\\pi/T$ היא התדירות הזוויתית.",
        },
        {
          scene: "ShmPhaseShiftScene",
          caption: {
            en: "Position, velocity and acceleration, a quarter period apart. The upright lines are spaced a quarter of a period. Follow one down: where the position is at a peak, the velocity is zero and the acceleration is at its lowest.",
            he: "מקום, מהירות ותאוצה, במרחק רבע מחזור זה מזה. בין כל שני קווים אנכיים סמוכים יש רבע מחזור. עקבו אחרי קו אחד כלפי מטה: היכן שהמקום בשיא, המהירות היא אפס והתאוצה בשפל.",
          },
        },
        {
          en: "Plot the velocity against the position, instead of each against time, and the motion becomes a closed loop. That picture is the [[term:phase-portrait|phase portrait]]. The size of the loop shows the energy, which passes back and forth between [[term:kinetic-energy|kinetic]] in the middle and [[term:potential-energy|potential]] at the ends. The total is $\\tfrac{1}{2}kA^2$, so twice the amplitude takes four times the energy.",
          he: "שרטטו את המהירות מול המקום, במקום כל אחד מהם מול הזמן, והתנועה תהפוך ללולאה סגורה. התמונה הזאת היא [[term:phase-portrait|דיאגרמת הפאזה]]. גודל הלולאה מראה את האנרגיה, שעוברת הלוך ושוב בין אנרגיה [[term:kinetic-energy|קינטית]] באמצע לאנרגיה [[term:potential-energy|פוטנציאלית]] בקצוות. הסכום הוא $\\tfrac{1}{2}kA^2$, ולכן משרעת כפולה דורשת פי ארבעה אנרגיה.",
        },
      ],
    },
    {
      title: { en: "A circle seen from the side", he: "מעגל במבט מהצד" },
      blocks: [
        {
          en: "There is a simple way to see where the sine wave comes from. Let a point go round a circle at a steady speed, and look at the circle edge-on. The point seems to slide back and forth along a line, fast in the middle and slow at the ends. That is simple harmonic motion, and it is how William Thomson, later [[person:lord-kelvin|Lord Kelvin]], and Peter Guthrie Tait defined it in their textbook of 1867.",
          he: "יש דרך פשוטה לראות מאיפה בא גל הסינוס. תנו לנקודה להקיף מעגל במהירות קבועה, והביטו במעגל מהצד, במישור שלו. נדמה שהנקודה מחליקה הלוך ושוב על קו ישר, מהר באמצע ולאט בקצוות. זו תנועה הרמונית פשוטה, וכך הגדירו אותה ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], ופיטר גאת׳רי טייט בספר הלימוד שלהם מ־1867.",
        },
        {
          en: "Their example was in the sky. The moons of Jupiter move on nearly circular orbits that we see almost edge-on, so through a telescope each one swings from side to side of the planet very nearly as a simple harmonic oscillator would. The circle also explains why $2\\pi$ turns up in the period: one full swing is one full turn. And it explains the name angular frequency for $\\omega$, although nothing in a spring is turning.",
          he: "הדוגמה שלהם הייתה בשמיים. הירחים של צדק נעים במסלולים כמעט מעגליים שאנחנו רואים כמעט מהצד, ולכן בטלסקופ כל ירח מתנדנד מצד לצד של כוכב הלכת כמעט בדיוק כמו מתנד הרמוני פשוט. המעגל מסביר גם למה $2\\pi$ מופיע בזמן המחזור: תנודה שלמה אחת היא סיבוב שלם אחד. והוא מסביר את השם תדירות זוויתית ל־$\\omega$, אף שבקפיץ שום דבר לא מסתובב.",
        },
      ],
    },
    {
      title: { en: "Why it turns up everywhere, and where it fails", he: "למה הוא נמצא בכל מקום, ואיפה הוא נכשל" },
      blocks: [
        {
          en: "Move almost anything a little way from a stable resting place, and the force that brings it back grows in proportion to the distance. Near the resting point almost any smooth force curve looks like a straight line. This is why a [[/classical-mechanics/the-simple-pendulum|pendulum]] at small angles, a tuning fork, a swaying tower and two atoms joined by a bond all behave like a mass on a spring. An electric circuit made of a coil and a capacitor follows the same equation, with charge in place of distance.",
          he: "הזיזו כמעט כל דבר מעט ממקום מנוחה יציב, והכוח שמחזיר אותו יגדל ביחס ישר למרחק. קרוב לנקודת המנוחה כמעט כל עקומת כוח חלקה נראית כמו קו ישר. לכן [[/classical-mechanics/the-simple-pendulum|מטוטלת]] בזוויות קטנות, קולן, מגדל מתנדנד ושני אטומים שמחוברים בקשר מתנהגים כולם כמו מסה על קפיץ. מעגל חשמלי של סליל וקבל מציית לאותה משוואה, עם מטען במקום מרחק.",
        },
        {
          en: "The model has limits. A pendulum let go at a large angle is pulled back less strongly than the rule asks for, and its swings take longer. A spring stretched too far stops obeying $F = -kx$. Friction, too, is missing from the ideal model, so its swings never die out. Real ones do, which is the subject of [[term:damping|damping]]. Push an oscillator in its own rhythm and the swings grow instead, which is [[term:resonance|resonance]].",
          he: "למודל יש גבולות. מטוטלת שמשתחררת מזווית גדולה נמשכת חזרה חלש יותר ממה שהכלל דורש, והתנודות שלה נמשכות יותר זמן. קפיץ שנמתח יותר מדי מפסיק לציית ל־$F = -kx$. גם חיכוך אין במודל האידיאלי, ולכן התנודות שלו לעולם לא גוועות. במציאות הן גוועות, ובזה עוסק [[term:damping|הריסון]]. דחפו מתנד בקצב שלו עצמו, והתנודות דווקא יגדלו: זו [[term:resonance|תהודה]].",
        },
        {
          en: "The oscillator survived the move to quantum physics. There its energy cannot take just any value. The allowed levels are evenly spaced, and the lowest one is not zero: even the quietest oscillator keeps half a step of energy. Vibrating molecules show this in the light they absorb.",
          he: "המתנד שרד גם את המעבר לפיזיקה הקוונטית. שם האנרגיה שלו לא יכולה לקבל כל ערך. הרמות המותרות נמצאות במרחקים שווים, והנמוכה שבהן איננה אפס: גם המתנד השקט ביותר שומר חצי מדרגה של אנרגיה. מולקולות רוטטות מראות זאת באור שהן בולעות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F = -k\\,x \\quad\\Rightarrow\\quad a = -\\frac{k}{m}\\,x",
      text: {
        en: "The definition. The force is proportional to the distance x from rest and points back towards it; k is the stiffness in newtons per metre. Anything that obeys this equation is a simple harmonic oscillator.",
        he: "ההגדרה. הכוח פרופורציוני למרחק x ממקום המנוחה ופונה חזרה אליו. k היא הקשיחות בניוטון למטר. כל מה שמציית למשוואה הזאת הוא מתנד הרמוני פשוט.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad f = \\frac{1}{T}",
      text: {
        en: "The period and the frequency of a mass on a spring. A mass of 0.5 kg on a spring of 10 N/m takes 1.40 s. To double the period, use four times the mass. The amplitude does not appear.",
        he: "זמן המחזור והתדירות של מסה על קפיץ. למסה של ⁦0.5 kg⁩ על קפיץ של ⁦10 N/m⁩ דרושות ⁦1.40 s⁩. כדי להכפיל את זמן המחזור צריך פי ארבעה מסה. המשרעת לא מופיעה.",
      },
    },
    {
      tex: "x = A\\cos\\omega t, \\quad v = -A\\omega\\sin\\omega t, \\quad a = -\\omega^2 x",
      text: {
        en: "Position, velocity and acceleration of an oscillator let go from rest at a distance A, with ω = 2π/T. The top speed is Aω, so it grows in step with the amplitude.",
        he: "המקום, המהירות והתאוצה של מתנד ששוחרר ממנוחה במרחק A, כש־⁦ω = 2π/T⁩. המהירות המרבית היא Aω, ולכן היא גדלה יחד עם המשרעת.",
      },
    },
    {
      tex: "E = \\tfrac{1}{2}\\,m v^2 + \\tfrac{1}{2}\\,k x^2 = \\tfrac{1}{2}\\,k A^2",
      text: {
        en: "The energy is shared between motion and the spring, and the sum stays fixed as long as there is no friction.",
        he: "האנרגיה מתחלקת בין התנועה לקפיץ, והסכום נשאר קבוע כל עוד אין חיכוך.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "F \\propto -x^{\\,n} \\quad\\Rightarrow\\quad T \\propto A^{(1-n)/2}",
      text: {
        en: "How the period would depend on the amplitude A if the force grew as a power n of the distance, the same on both sides. For n = 1 the exponent is zero and the amplitude drops out.",
        he: "איך זמן המחזור היה תלוי במשרעת A אילו הכוח היה גדל כחזקה n של המרחק, באופן זהה משני הצדדים. כאשר ⁦n = 1⁩ המעריך הוא אפס והמשרעת נעלמת.",
      },
    },
  ],
  table: {
    title: {
      en: "Simple harmonic oscillators, from a tower to a molecule",
      he: "מתנדים הרמוניים פשוטים, ממגדל ועד מולקולה",
    },
    intro: {
      en: "Each of these follows the same equation when its swings are small and friction is weak. The values for the pendulum, the spring and the circuit are calculated from the formulas. The one for the molecule holds for very small vibrations.",
      he: "כל אחד מאלה מציית לאותה משוואה כשהתנודות קטנות והחיכוך חלש. הערכים של המטוטלת, הקפיץ והמעגל מחושבים מהנוסחאות. הערך של המולקולה נכון לרטט קטן מאוד.",
    },
    header: [
      { en: "Oscillator", he: "המתנד" },
      { en: "What pulls it back", he: "מה מושך אותו חזרה" },
      { en: "Frequency", he: "תדירות" },
      { en: "Period", he: "זמן מחזור" },
    ],
    rows: [
      [
        { en: "The tower Taipei 101, swaying", he: "המגדל טאיפיי 101, בתנודה" },
        { en: "Stiffness of the building", he: "קשיחות הבניין" },
        "0.15 Hz",
        "6.7 s",
      ],
      [
        { en: "Pendulum 1 m long, small swings", he: "מטוטלת באורך מטר, תנודות קטנות" },
        { en: "Gravity", he: "כבידה" },
        "0.50 Hz",
        "2.01 s",
      ],
      [
        { en: "0.5 kg on a spring of 10 N/m (the figure)", he: "⁦0.5 kg⁩ על קפיץ של ⁦10 N/m⁩ (האיור)" },
        { en: "Spring", he: "קפיץ" },
        "0.71 Hz",
        "1.40 s",
      ],
      [
        { en: "Balance wheel of a watch, 28,800 beats an hour", he: "גלגל איזון של שעון יד, 28,800 פעימות בשעה" },
        { en: "Spiral spring", he: "קפיץ ספירלי" },
        "4 Hz",
        "0.25 s",
      ],
      [
        { en: "Circuit with a 1 mH coil and a 1 µF capacitor", he: "מעגל עם סליל של ⁦1 mH⁩ וקבל של ⁦1 µF⁩" },
        { en: "Charge on the capacitor", he: "המטען על הקבל" },
        "5.03 kHz",
        "0.199 ms",
      ],
      [
        { en: "Quartz crystal in a watch", he: "גביש קוורץ בשעון יד" },
        { en: "Elastic quartz", he: "האלסטיות של הקוורץ" },
        "32,768 Hz",
        "30.5 µs",
      ],
      [
        { en: "Carbon monoxide molecule", he: "מולקולת פחמן חד־חמצני" },
        { en: "Chemical bond", he: "הקשר הכימי" },
        "6.50 × 10¹³ Hz",
        "1.54 × 10⁻¹⁴ s",
      ],
    ],
  },
  timeline: [
    {
      year: "1676",
      title: { en: "Hooke hides the law in an anagram", he: "הוק מסתיר את החוק באנגרמה" },
      text: {
        en: "[[person:robert-hooke|Robert Hooke]] prints a jumble of letters under the title *The True Theory of Elasticity or Springiness*, and leaves his readers to guess.",
        he: "[[person:robert-hooke|רוברט הוק]] מדפיס ערבוביה של אותיות תחת הכותרת *התאוריה האמיתית של האלסטיות או הקפיציות*, ומשאיר לקוראים לנחש.",
      },
    },
    {
      year: "1678",
      title: { en: "*Ut tensio, sic vis*", he: "*Ut tensio, sic vis*" },
      text: {
        en: "Hooke gives the answer in *De potentia restitutiva*: as the extension, so the force. He also argues that such springs vibrate in equal times. The claim is right, though his proof has a flaw.",
        he: "הוק מגלה את הפתרון בספר *De potentia restitutiva*: כמידת המתיחה, כן הכוח. הוא גם טוען שקפיצים כאלה רוטטים בזמנים שווים. הטענה נכונה, אף שבהוכחה שלו יש פגם.",
      },
    },
    {
      year: "1715",
      title: { en: "Taylor and the vibrating string", he: "טיילור והמיתר הרוטט" },
      text: {
        en: "[[person:brook-taylor|Brook Taylor]] studies a stretched string by comparing it with a pendulum that keeps the same time.",
        he: "[[person:brook-taylor|ברוק טיילור]] חוקר מיתר מתוח בעזרת השוואה למטוטלת ששומרת על אותו קצב.",
      },
    },
    {
      year: "1739",
      title: { en: "Euler solves the equation", he: "אוילר פותר את המשוואה" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]], working on the tides, writes down the equation of an oscillator driven by a regular push and finds its general solution. It is printed in 1750 and largely overlooked.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] עוסק בגאות ובשפל, כותב את המשוואה של מתנד שנדחף בקצב קבוע ומוצא את הפתרון הכללי שלה. הוא נדפס ב־1750 וכמעט איש לא שם לב אליו.",
      },
    },
    {
      year: "1867",
      title: { en: "A definition from a circle", he: "הגדרה מתוך מעגל" },
      text: {
        en: "Thomson and Tait define simple harmonic motion in their *Treatise on Natural Philosophy*. They explain the name by the vibrations of sounding bodies such as a tuning fork or a piano wire.",
        he: "תומסון וטייט מגדירים תנועה הרמונית פשוטה בספרם *Treatise on Natural Philosophy*. הם מסבירים את השם ברטט של גופים משמיעי צליל, כמו קולן או מיתר של פסנתר.",
      },
    },
    {
      year: "1925",
      title: { en: "The quantum oscillator", he: "המתנד הקוונטי" },
      text: {
        en: "Werner Heisenberg applies his new mechanics to the oscillator and finds energies of ½, 1½, 2½ steps and so on. The lowest is not zero.",
        he: "ורנר הייזנברג מחיל את המכניקה החדשה שלו על המתנד ומוצא אנרגיות של ½, ‏1½, ‏2½ מדרגות וכן הלאה. הנמוכה ביותר איננה אפס.",
      },
    },
    {
      year: "1927",
      title: { en: "A crystal keeps the time", he: "גביש שומר על הזמן" },
      text: {
        en: "Warren Marrison and J. W. Horton of Bell Telephone Laboratories show a clock run by a quartz crystal that vibrates 50,000 times a second.",
        he: "וורן מריסון וג׳יי ו׳ הורטון ממעבדות בל מציגים שעון שמופעל בידי גביש קוורץ הרוטט 50,000 פעם בשנייה.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is a simple harmonic oscillator in simple terms?",
        he: "מהו מתנד הרמוני פשוט במילים פשוטות?",
      },
      answer: {
        en: "Something that swings around a resting place because it is pulled back harder the farther it goes, in exact proportion. A weight bobbing on a spring is the standard example.",
        he: "משהו שמתנדנד סביב מקום מנוחה, כי ככל שהוא מתרחק הוא נמשך חזרה חזק יותר, ביחס ישר מדויק. הדוגמה הקלאסית היא משקולת שעולה ויורדת על קפיץ.",
      },
    },
    {
      question: { en: "Why does the period not depend on the amplitude?", he: "למה זמן המחזור לא תלוי במשרעת?" },
      answer: {
        en: "Because a wider swing is also a faster one. Twice the distance means twice the force, twice the acceleration and twice the speed at each stage, so the time comes out the same.",
        he: "כי תנודה רחבה יותר היא גם מהירה יותר. מרחק כפול פירושו כוח כפול, תאוצה כפולה ומהירות כפולה בכל שלב, ולכן הזמן יוצא אותו זמן.",
      },
    },
    {
      question: { en: "Is a pendulum a simple harmonic oscillator?", he: "האם מטוטלת היא מתנד הרמוני פשוט?" },
      answer: {
        en: "Only for small swings. The pull on a pendulum follows the sine of the angle, which is close to the angle itself up to about 15°. For wider swings the delay starts to show: at 60° each one takes 7% longer.",
        he: "רק בתנודות קטנות. המשיכה על המטוטלת הולכת לפי הסינוס של הזווית, והוא קרוב לזווית עצמה עד 15° בערך. בתנודות רחבות יותר מתחילים לראות את האיחור: ב־60° כל תנודה נמשכת 7% יותר.",
      },
    },
    {
      question: {
        en: "Does gravity change the period of a mass on a hanging spring?",
        he: "האם הכבידה משנה את זמן המחזור של מסה על קפיץ תלוי?",
      },
      answer: {
        en: "No. Gravity stretches the spring and moves the resting place lower. Around that new place the force is still proportional to the distance, with the same stiffness, so the period is the same as on a level table.",
        he: "לא. הכבידה מותחת את הקפיץ ומורידה את מקום המנוחה. סביב המקום החדש הכוח עדיין פרופורציוני למרחק, עם אותה קשיחות, ולכן זמן המחזור זהה לזה שעל שולחן אופקי.",
      },
    },
    {
      question: {
        en: "What is the difference between simple harmonic motion and other periodic motion?",
        he: "מה ההבדל בין תנועה הרמונית פשוטה לתנועה מחזורית אחרת?",
      },
      answer: {
        en: "Periodic motion is any motion that repeats. It is simple harmonic only when its graph against time is a single sine wave. A bouncing ball that lost no energy would repeat for ever, but its graph would be a row of arches.",
        he: "תנועה מחזורית היא כל תנועה שחוזרת על עצמה. היא הרמונית פשוטה רק כשהגרף שלה מול הזמן הוא גל סינוס יחיד. כדור קופץ שלא מאבד אנרגיה היה חוזר על תנועתו לנצח, אבל הגרף שלו היה שורה של קשתות.",
      },
    },
  ],
  related: [
    "restoring-force",
    "isochronism",
    "phase-portrait",
    "frequency",
    "damping",
    "resonance",
    "potential-energy",
    "pendulum-clock",
  ],
  links: [
    {
      url: "https://archive.org/details/in.ernet.dli.2015.228470",
      label: {
        en: "Thomson and Tait, Treatise on Natural Philosophy (1867), §§ 52–54",
        he: "תומסון וטייט, Treatise on Natural Philosophy ‏(1867), סעיפים 52–54",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.encyclopedia.com/doc/1G2-2830902043.html",
      label: {
        en: "Robert Hooke: springs, watches and equal vibrations",
        he: "רוברט הוק: קפיצים, שעונים ותנודות שוות",
      },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Hooke/quotations/",
      label: { en: "Hooke's anagram and its solution", he: "האנגרמה של הוק והפתרון שלה" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Taylor/",
      label: { en: "Brook Taylor and the vibrating string", he: "ברוק טיילור והמיתר הרוטט" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://arxiv.org/abs/1811.08353",
      label: {
        en: "Mechanical resonance: 300 years from discovery to understanding, with Euler's work of 1739",
        he: "תהודה מכנית: 300 שנה מהגילוי ועד ההבנה, כולל עבודתו של אוילר מ־1739",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/nlin/0003065",
      label: {
        en: "Robnik and Romanovski on force laws with equal periods",
        he: "רובניק ורומנובסקי על חוקי כוח עם זמני מחזור שווים",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1111.4623",
      label: {
        en: "Zero-point energy and Heisenberg's oscillator of 1925",
        he: "אנרגיית נקודת האפס והמתנד של הייזנברג מ־1925",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/754830-first-quartz-clock",
      label: { en: "The first quartz clock", he: "שעון הקוורץ הראשון" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://tf.nist.gov/general/pdf/2276.pdf",
      label: {
        en: "Michael Lombardi, The Accuracy and Stability of Quartz Watches",
        he: "מייקל לומברדי, הדיוק והיציבות של שעוני קוורץ",
      },
      publisher: "NIST",
    },
    {
      url: "https://www.watch-wiki.net/doku.php?id=4_hz",
      label: {
        en: "Watch movements at 28,800 half-swings an hour",
        he: "מנגנוני שעון עם 28,800 חצאי תנודה בשעה",
      },
      publisher: "Watch-Wiki",
    },
    {
      url: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C630080&Units=SI&Mask=1000",
      label: { en: "Vibration of the carbon monoxide molecule", he: "הרטט של מולקולת הפחמן החד־חמצני" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://meetingorganizer.copernicus.org/ESC2016/ESC2016-603.pdf",
      label: {
        en: "How Taipei 101 swayed during Typhoon Soudelor",
        he: "איך טאיפיי 101 התנדנד בזמן טייפון סודלור",
      },
      publisher: "European Seismological Commission",
    },
  ],
};
