import type { TermArticle } from "./types";

const SPEEDS = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;
const PRESSURE = { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" } as const;

export const rmsSpeed: TermArticle = {
  seo: {
    title: { en: "RMS Speed of Gas Molecules: Meaning, Formula and Values", he: "מהירות rms של מולקולות גז: משמעות, נוסחה וערכים" },
    description: { en: "The rms speed goes with the average energy of gas molecules. How to work it out, why it is not the plain average, and values for ten gases.", he: "מהירות rms הולכת עם האנרגיה הממוצעת של מולקולות הגז. איך מחשבים אותה, למה היא לא הממוצע הפשוט, וערכים לעשרה גזים." },
  },
  definition: [
    { en: "The root-mean-square speed, or rms speed, is an average speed of the molecules in a gas, taken in the way that suits their energy. If every molecule moved at exactly this speed, the gas would hold the same energy of motion as it really does. In nitrogen at 300 K it is 517 m/s.", he: "מהירות rms, שורש ממוצע ריבועי המהירויות, היא מהירות ממוצעת של המולקולות בגז, שמחושבת בדרך שמתאימה לאנרגיה שלהן. אילו נעו כל המולקולות בדיוק במהירות הזאת, הייתה לגז אותה אנרגיית תנועה שיש לו באמת. בחנקן ב־⁦300 K⁩ היא ⁦517 m/s⁩." },
    { en: "The name is a recipe read backwards: *square* the speeds, take their *mean*, take the *root*. Try it with two molecules, one at 300 m/s and one at 500 m/s. The squares are 90,000 and 250,000, their mean is 170,000, and its root is 412 m/s. The ordinary mean is 400 m/s.", he: "השם הוא מתכון שקוראים מהסוף להתחלה: מעלים את המהירויות *בריבוע*, לוקחים את ה*ממוצע*, מוציאים *שורש*. נסו עם שתי מולקולות, אחת ב־⁦300 m/s⁩ ואחת ב־⁦500 m/s⁩. הריבועים הם 90,000 ו־250,000, הממוצע שלהם 170,000, והשורש שלו ⁦412 m/s⁩. הממוצע הרגיל הוא ⁦400 m/s⁩." },
    { en: "The figure does the same for eight nitrogen molecules. The upper bars are their speeds. The lower ones are the squares, and there the fast molecules tower over the slow. That is why the rms speed comes out above the mean.", he: "האיור עושה אותו דבר לשמונה מולקולות חנקן. העמודות העליונות הן המהירויות שלהן. התחתונות הן הריבועים, ושם המולקולות המהירות מתנשאות גבוה מעל האיטיות. לכן מהירות rms יוצאת גבוהה מהממוצע." },
    {
      scene: "RmsRecipeScene",
      caption: { en: "The rms speed: square each speed, average, take the root. The dashed line is the mean speed and the solid line the rms speed of eight nitrogen molecules. Pull the speeds together and the two lines meet. Spread them, and the rms speed rises while the mean stays where it is.", he: "מהירות rms: מעלים כל מהירות בריבוע, ממצעים, מוציאים שורש. הקו המקווקו הוא המהירות הממוצעת, והקו הרציף הוא מהירות rms של שמונה מולקולות חנקן. קרבו את המהירויות זו לזו, ושני הקווים נפגשים. פזרו אותן, ומהירות rms עולה בזמן שהממוצע נשאר במקומו." },
    },
    { en: "So the gap between the two averages measures how unequal the speeds are. In a real gas they are spread out by the [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]], and the rms speed is always 8.5% above the mean.", he: "הפער בין שני הממוצעים מודד אפוא עד כמה המהירויות אינן שוות. בגז אמיתי מפזרת אותן [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]], ומהירות rms גבוהה תמיד ב־8.5% מהממוצעת." },
  ],
  sections: [
    {
      title: { en: "Why square at all?", he: "למה בכלל להעלות בריבוע?" },
      blocks: [
        { en: "The kinetic energy of a molecule is $\\tfrac12 mv^2$. To average the energy, you have to average $v^2$. A molecule twice as fast carries four times the energy, and an average of plain speeds would miss this. The [[term:kinetic-energy|kinetic energy]] of the whole gas is $N\\cdot\\tfrac12 m v_{\\text{rms}}^2$, exactly.", he: "האנרגיה הקינטית של מולקולה היא $\\tfrac12 mv^2$. כדי למצע את האנרגיה צריך למצע את $v^2$. מולקולה מהירה פי שניים נושאת פי ארבעה אנרגיה, וממוצע של המהירויות עצמן היה מחמיץ את זה. [[term:kinetic-energy|האנרגיה הקינטית]] של הגז כולו היא $N\\cdot\\tfrac12 m v_{\\text{rms}}^2$, בדיוק." },
        { en: "The pressure needs the square too. A faster molecule hits the wall harder, and it also comes back sooner. Two factors of speed make $v^2$ again. This is why the [[/thermodynamics/pressure-from-molecular-collisions|derivation of gas pressure]] ends with $v_{\\text{rms}}$ and no other average: $PV = \\tfrac13 N m v_{\\text{rms}}^2$.", he: "גם הלחץ צריך את הריבוע. מולקולה מהירה יותר פוגעת בקיר חזק יותר, וגם חוזרת אליו מוקדם יותר. שני גורמים של מהירות נותנים שוב $v^2$. לכן [[/thermodynamics/pressure-from-molecular-collisions|הפיתוח של לחץ הגז]] מסתיים ב־$v_{\\text{rms}}$ ולא בשום ממוצע אחר: $PV = \\tfrac13 N m v_{\\text{rms}}^2$." },
        { en: "It also gives a way to weigh speeds without seeing a molecule. The gas density is $\\rho = Nm/V$, so $v_{\\text{rms}} = \\sqrt{3P/\\rho}$. A pressure gauge and a balance are enough. This is how the first values were found.", he: "מכאן יש גם דרך למדוד מהירויות בלי לראות אף מולקולה. צפיפות הגז היא $\\rho = Nm/V$, ולכן $v_{\\text{rms}} = \\sqrt{3P/\\rho}$. מד־לחץ ומאזניים מספיקים. כך נמצאו הערכים הראשונים." },
      ],
    },
    {
      title: { en: "Heat it four times, and it goes twice as fast", he: "חם פי ארבעה, מהיר פי שניים" },
      blocks: [
        { en: "[[term:temperature|Temperature]] measures the mean energy of flight, $\\tfrac12 m v_{\\text{rms}}^2 = \\tfrac32 k_BT$. Solve for the speed and you get $v_{\\text{rms}} = \\sqrt{3k_BT/m}$. The square root makes the curve flatten. From 300 to 600 K the speed of nitrogen rises from 517 to 731 m/s, a factor of 1.41.", he: "[[term:temperature|הטמפרטורה]] מודדת את אנרגיית המעוף הממוצעת, $\\tfrac12 m v_{\\text{rms}}^2 = \\tfrac32 k_BT$. מחלצים את המהירות ומקבלים $v_{\\text{rms}} = \\sqrt{3k_BT/m}$. בגלל השורש העקומה הולכת ומשתטחת. בין 300 ל־⁦600 K⁩ המהירות של חנקן עולה מ־517 ל־⁦731 m/s⁩, פי 1.41." },
        { en: "The mass sits under the same root. At one temperature all gases have the same mean energy per molecule, so a light molecule has to be fast. Hydrogen, with a fourteenth of the mass of nitrogen, is 3.7 times as fast.", he: "המסה נמצאת תחת אותו שורש. באותה טמפרטורה יש לכל הגזים אותה אנרגיה ממוצעת למולקולה, ולכן מולקולה קלה חייבת להיות מהירה. המימן, שהמסה שלו היא אחד חלקי ארבעה־עשר מזו של החנקן, מהיר פי 3.7." },
        {
          scene: "RmsGasesScene",
          caption: { en: "The rms speed grows as the square root of the temperature. Each curve is one gas, and the lightest gas has the highest curve. Choose a gas and move the temperature. To double the speed you need four times the temperature, counted in kelvin.", he: "מהירות rms גדלה כמו השורש הריבועי של הטמפרטורה. כל עקומה היא גז אחד, ולגז הקל ביותר העקומה הגבוהה ביותר. בחרו גז והזיזו את הטמפרטורה. כדי להכפיל את המהירות צריך טמפרטורה גבוהה פי ארבעה, בקלווין." },
        },
        { en: "The figure answers a common mistake as well. Going from 20 °C to 40 °C does not double anything. In kelvin that is a step from 293 to 313, and the molecules become only 3.4% faster.", he: "האיור עונה גם על טעות נפוצה. המעבר מ־⁦20 °C⁩ ל־⁦40 °C⁩ לא מכפיל שום דבר. בקלווין זה צעד מ־293 ל־313, והמולקולות נעשות מהירות יותר ב־3.4% בלבד." },
      ],
    },
    {
      title: { en: "Where the rms speed matters", he: "היכן מהירות rms חשובה" },
      blocks: [
        { en: "Sound travels through a gas because its molecules carry the push along, so sound cannot be much faster than they are. In air the speed of sound is 0.68 times the rms speed: 347 against 508 m/s at 300 K. In helium the molecules are 2.7 times as fast, and sound is 2.9 times as fast.", he: "קול עובר בגז כי המולקולות שלו מעבירות את הדחיפה הלאה, ולכן הקול לא יכול להיות מהיר מהן בהרבה. באוויר מהירות הקול היא 0.68 ממהירות rms: ‏347 לעומת ⁦508 m/s⁩ ב־⁦300 K⁩. בהליום המולקולות מהירות פי 2.7, והקול מהיר פי 2.9." },
        { en: "A planet loses a gas whose molecules are too fast for it. The Earth's [[term:escape-velocity|escape speed]] is 11.2 km/s, far above the rms speed of nitrogen or oxygen. For hydrogen in the thin, hot air some hundreds of kilometres up, the margin is small enough for the fastest molecules to leave.", he: "כוכב לכת מאבד גז שהמולקולות שלו מהירות מדי בשבילו. [[term:escape-velocity|מהירות המילוט]] של כדור הארץ היא ⁦11.2 km/s⁩, הרבה מעל מהירות rms של חנקן או חמצן. במימן, באוויר הדליל והחם שבגובה כמה מאות קילומטרים, הפער קטן מספיק כדי שהמולקולות המהירות ביותר ייצאו לדרך." },
        { en: "Uranium was enriched by a difference in speed. The two kinds of uranium hexafluoride have molecules of 349 and 352 mass units. The lighter ones are faster by a factor of 1.0043, and pass a porous wall a little more often. One pass does almost nothing, so plants sent the gas through thousands of stages.", he: "אורניום הועשר בעזרת הבדל במהירות. לשני הסוגים של אורניום הקסאפלואוריד יש מולקולות של 349 ו־352 יחידות מסה. הקלות מהירות פי 1.0043, ועוברות דרך קיר נקבובי לעיתים מעט קרובות יותר. מעבר אחד כמעט לא עושה דבר, ולכן המפעלים העבירו את הגז באלפי שלבים." },
      ],
    },
  ],
  formulas: [
    { tex: "v_{\\text{rms}} = \\sqrt{\\langle v^2\\rangle} = \\sqrt{\\frac{v_1^2 + v_2^2 + \\dots + v_N^2}{N}}", text: { en: "The definition: the root of the mean of the squares. The angle brackets mean an average over all the molecules.", he: "ההגדרה: השורש של ממוצע הריבועים. הסוגריים הזוויתיים פירושם ממוצע על כל המולקולות." }, topic: PRESSURE },
    { tex: "v_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} = \\sqrt{\\frac{3RT}{M}}", text: { en: "For an ideal gas at temperature T in kelvin. Use k_B with the mass m of one molecule, or R with the mass M of a mole, in kilograms.", he: "לגז אידאלי בטמפרטורה T בקלווין. השתמשו ב־⁦k_B⁩ עם המסה m של מולקולה אחת, או ב־R עם המסה M של מול, בקילוגרמים." }, topic: PRESSURE },
    { tex: "v_{\\text{rms}} = \\sqrt{\\frac{3P}{\\rho}}", text: { en: "From two quantities that are easy to measure: the pressure and the density of the gas.", he: "משני גדלים שקל למדוד: הלחץ והצפיפות של הגז." }, topic: PRESSURE },
    { tex: "v_{\\text{mp}} : \\langle v\\rangle : v_{\\text{rms}} = 1 : 1.128 : 1.225", text: { en: "The most probable speed, the mean speed and the rms speed, always in this order and in these proportions.", he: "המהירות הסבירה ביותר, המהירות הממוצעת ומהירות rms, תמיד בסדר הזה וביחסים האלה." }, topic: SPEEDS },
  ],
  table: {
    title: { en: "How fast are the molecules?", he: "כמה מהירות המולקולות?" },
    intro: { en: "Calculated rms speeds in metres per second. A gas at ordinary pressure condenses before it is as cold as 100 K, unless it is hydrogen, helium, neon, nitrogen, oxygen or argon.", he: "מהירויות rms מחושבות, במטרים לשנייה. גז בלחץ רגיל מתעבה לפני שהוא מתקרר עד ⁦100 K⁩, אלא אם הוא מימן, הליום, ניאון, חנקן, חמצן או ארגון." },
    header: [
      { en: "Gas", he: "גז" },
      { en: "Mass of a mole (g)", he: "מסה של מול (⁦g⁩)" },
      { en: "At 100 K", he: "ב־⁦100 K⁩" },
      { en: "At 273 K", he: "ב־⁦273 K⁩" },
      { en: "At 300 K", he: "ב־⁦300 K⁩" },
      { en: "At 1000 K", he: "ב־⁦1000 K⁩" },
    ],
    rows: [
      [{ en: "Hydrogen, H₂", he: "מימן, ⁦H₂⁩" }, "2.016", "1112", "1838", "1927", "3517"],
      [{ en: "Helium, He", he: "הליום, ⁦He⁩" }, "4.003", "789", "1305", "1367", "2496"],
      [{ en: "Water vapour, H₂O", he: "אדי מים, ⁦H₂O⁩" }, "18.02", "–", "615", "644", "1177"],
      [{ en: "Neon, Ne", he: "ניאון, ⁦Ne⁩" }, "20.18", "352", "581", "609", "1112"],
      [{ en: "Nitrogen, N₂", he: "חנקן, ⁦N₂⁩" }, "28.01", "298", "493", "517", "944"],
      [{ en: "Oxygen, O₂", he: "חמצן, ⁦O₂⁩" }, "32.00", "279", "461", "484", "883"],
      [{ en: "Argon, Ar", he: "ארגון, ⁦Ar⁩" }, "39.95", "250", "413", "433", "790"],
      [{ en: "Carbon dioxide, CO₂", he: "פחמן דו־חמצני, ⁦CO₂⁩" }, "44.01", "–", "393", "412", "753"],
      [{ en: "Xenon, Xe", he: "קסנון, ⁦Xe⁩" }, "131.3", "–", "228", "239", "436"],
      [{ en: "Uranium hexafluoride, UF₆", he: "אורניום הקסאפלואוריד, ⁦UF₆⁩" }, "352.0", "–", "139", "146", "266"],
    ],
  },
  timeline: [
    { year: "1856", title: { en: "One speed for all", he: "מהירות אחת לכולן" }, text: { en: "[[person:august-kronig|August Krönig]] explains the pressure of a gas by molecules that all fly at the same constant speed.", he: "[[person:august-kronig|אוגוסט קרניג]] מסביר את הלחץ של גז במולקולות שעפות כולן באותה מהירות קבועה." } },
    { year: "1857", title: { en: "The first numbers", he: "המספרים הראשונים" }, text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] chooses the one speed that gives the same total energy as the real ones. For melting ice he finds 461 m/s for oxygen, 492 for nitrogen and 1844 for hydrogen, and adds that single molecules may differ widely from it. They are today's rms speeds.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] בוחר את המהירות האחת שנותנת אותה אנרגיה כוללת כמו המהירויות האמיתיות. בטמפרטורה של קרח נמס הוא מוצא ⁦461 m/s⁩ לחמצן, 492 לחנקן ו־1844 למימן, ומוסיף שמולקולות יחידות עשויות להיות רחוקות ממנה מאוד. אלה מהירויות rms של היום." } },
    { year: "1860", title: { en: "The mean square from a law", he: "ממוצע הריבועים מתוך חוק" }, text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] prints his law of the spread of speeds. From it he works out the mean and the mean square, and notes that the second is greater than the square of the first, “as it ought to be”.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מדפיס את החוק שלו לפיזור המהירויות. ממנו הוא מחשב את הממוצע ואת ממוצע הריבועים, ומעיר שהשני גדול מהריבוע של הראשון, ״כפי שהוא צריך להיות״." } },
    { year: "1920", title: { en: "Atoms put to the test", he: "האטומים עומדים במבחן" }, text: { en: "[[person:otto-stern|Otto Stern]] measures about 600 m/s for silver atoms. He expects the rms speed in a gas, 534 m/s. Einstein points out that a beam favours fast atoms, which raises the expected value to 617 m/s.", he: "[[person:otto-stern|אוטו שטרן]] מודד בערך ⁦600 m/s⁩ לאטומי כסף. הוא מצפה למהירות rms שבגז, ⁦534 m/s⁩. איינשטיין מצביע על כך שבאלומה יש יתרון לאטומים המהירים, וזה מעלה את הערך הצפוי ל־⁦617 m/s⁩." } },
    { year: "1945", title: { en: "A factor of 1.0043 at work", he: "גורם של 1.0043 בפעולה" }, text: { en: "At Oak Ridge in Tennessee the gaseous diffusion plant K-25 enriches uranium by the slight difference in speed between two molecules.", he: "באוק רידג׳ שבטנסי מפעל הדיפוזיה הגזית ⁦K-25⁩ מעשיר אורניום בעזרת ההבדל הקל במהירות בין שתי מולקולות." } },
  ],
  questions: [
    { question: { en: "What does rms speed mean?", he: "מה פירוש מהירות rms?" }, answer: { en: "Root-mean-square speed: the square root of the average of the squared speeds. It is the one speed that would give all the molecules together the energy they really have.", he: "שורש ממוצע ריבועי המהירויות: מעלים את המהירויות בריבוע, ממצעים ומוציאים שורש ריבועי. זו המהירות האחת שהייתה נותנת לכל המולקולות יחד את האנרגיה שיש להן באמת." } },
    { question: { en: "Why do we use the rms speed and not the average velocity?", he: "למה משתמשים במהירות rms ולא במהירות הממוצעת?" }, answer: { en: "The average [[term:velocity|velocity]] of a gas in a closed box is zero, because as many molecules fly one way as the other. The average *speed* is not zero, but energy and pressure depend on the square of the speed, and the rms speed is made from that.", he: "[[term:velocity|המהירות]] הממוצעת כווקטור, בגז שבתיבה סגורה, היא אפס, כי מספר המולקולות שעפות לכיוון אחד שווה למספר אלה שעפות לכיוון ההפוך. *גודל* המהירות הממוצע אינו אפס, אבל האנרגיה והלחץ תלויים בריבוע המהירות, ומהירות rms בנויה ממנו." } },
    { question: { en: "How do you calculate the rms speed of oxygen at 300 K?", he: "איך מחשבים את מהירות rms של חמצן ב־⁦300 K⁩?" }, answer: { en: "Take $M = 0.0320$ kg/mol and $R = 8.314$ J/(mol·K). Then $\\sqrt{3\\times8.314\\times300/0.0320} = 484$ m/s. The usual mistakes are to leave the mass in grams, which makes the answer 32 times too small, and to use degrees Celsius.", he: "קחו $M = 0.0320$ ⁦kg/mol⁩ ו־$R = 8.314$ ⁦J/(mol·K)⁩. אז $\\sqrt{3\\times8.314\\times300/0.0320} = 484$ ⁦m/s⁩. הטעויות הרגילות הן להשאיר את המסה בגרמים, וזה מקטין את התשובה פי 32, ולהשתמש במעלות צלזיוס." } },
    { question: { en: "Does pressure change the rms speed?", he: "האם הלחץ משנה את מהירות rms?" }, answer: { en: "Not at a fixed temperature. Squeeze a gas and keep it equally warm, and its molecules move as fast as before. They only hit the walls more often. In $\\sqrt{3P/\\rho}$ the pressure and the density grow together.", he: "לא בטמפרטורה קבועה. דחסו גז ושמרו על אותה טמפרטורה, והמולקולות שלו נעות באותה מהירות כמו קודם. הן רק פוגעות בקירות לעיתים קרובות יותר. ב־$\\sqrt{3P/\\rho}$ הלחץ והצפיפות גדלים יחד." } },
    { question: { en: "Is the rms speed how fast a smell crosses a room?", he: "האם במהירות rms חוצה ריח את החדר?" }, answer: { en: "No. A molecule flies at hundreds of metres a second but is knocked off course billions of times in that second, after about [[term:mean-free-path|67 nanometres]] each time. Smells travel mostly with moving air.", he: "לא. מולקולה עפה במאות מטרים בשנייה, אבל באותה שנייה היא מוסטת ממסלולה מיליארדי פעמים, בכל פעם אחרי [[term:mean-free-path|67 ננומטרים]] בערך. ריחות מתפשטים בעיקר עם אוויר שנע." } },
  ],
  related: ["maxwell-boltzmann-distribution", "most-probable-speed", "kinetic-theory", "temperature", "kinetic-energy", "mean-free-path", "escape-velocity"],
  links: [
    { url: "https://web.lemoyne.edu/GIUNTA/CLAUSIUS57.html", label: { en: "Clausius, The Nature of the Motion Which We Call Heat, 1857, in English", he: "קלאוזיוס, על סוג התנועה שאנו קוראים לו חום (1857), באנגלית" }, publisher: "Le Moyne College" },
    { url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Maxwell_1860.pdf", label: { en: "Maxwell, Illustrations of the Dynamical Theory of Gases, 1860", he: "מקסוול, הדגמות של התאוריה הדינמית של הגזים (1860), באנגלית" }, publisher: "University of Pittsburgh" },
    { url: "https://library.oapen.org/bitstream/20.500.12657/50021/1/978-3-030-63963-1.pdf", label: { en: "Gruppe and others, Reproduction of Otto Stern's atomic beam experiment, chapter 9", he: "גרופה ואחרים, שחזור ניסוי האלומה האטומית של אוטו שטרן, פרק 9, באנגלית" }, publisher: "Springer, 2021" },
    { url: "https://en.wikipedia.org/wiki/Gaseous_diffusion", label: { en: "Gaseous diffusion and the factor 1.0043", he: "דיפוזיה גזית והגורם 1.0043, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Speed_of_sound", label: { en: "The speed of sound in gases", he: "מהירות הקול בגזים, באנגלית" }, publisher: "Wikipedia" },
  ],
};
