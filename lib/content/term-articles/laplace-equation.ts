import type { TermArticle } from "./types";

export const laplaceEquation: TermArticle = {
  seo: {
    title: { en: "Laplace's Equation: Meaning, Solutions and Examples", he: "משוואת לפלס: משמעות, פתרונות ודוגמאות" },
    description: {
      en: "Laplace's equation says that in empty space the potential at a point is the mean of the potential around it. See a grid settle, and what follows from it.",
      he: "משוואת לפלס אומרת שבריק הפוטנציאל בנקודה הוא הממוצע של הפוטנציאל שסביבה. ראו איך רשת של ערכים מתייצבת, ומה נובע מהכלל הזה.",
    },
  },
  definition: [
    {
      en: "Laplace's equation is the rule that the [[term:electric-potential-term|electric potential]] obeys where there is no charge. It says that the potential at any point is the mean of the potential around it.",
      he: "משוואת לפלס היא הכלל ש[[term:electric-potential-term|הפוטנציאל החשמלי]] מציית לו במקום שאין בו מטען. היא אומרת שהפוטנציאל בכל נקודה הוא הממוצע של הפוטנציאל שסביבה.",
    },
    {
      en: "That is enough to fill in a whole region from its edge. Hold the metal walls of a box at chosen voltages. Inside, no point may be higher than all its neighbours or lower than all of them. The potential stretches between the walls as evenly as it can.",
      he: "זה מספיק כדי למלא אזור שלם מהשפה פנימה. החזיקו את דפנות המתכת של תיבה במתחים שתבחרו. בפנים, אף נקודה לא יכולה להיות גבוהה מכל שכנותיה או נמוכה מכולן. הפוטנציאל נמתח בין הדפנות באופן האחיד ביותר שאפשר.",
    },
    {
      en: "The rule can be used as it stands, with nothing but adding and dividing by four. Mark points on a grid and hold the ones on the walls. Give every other point any value at all, say 0. Then go over the grid and replace each value by the mean of its four neighbours. Do it again, and again. The changes get smaller, and what the grid settles on is the solution.",
      he: "אפשר להשתמש בכלל כמו שהוא, רק בחיבור ובחילוק בארבע. סמנו נקודות על רשת, וקבעו את הערכים של הנקודות שעל הדפנות. לכל נקודה אחרת תנו ערך כלשהו, למשל 0. עכשיו עברו על הרשת, והחליפו כל ערך בממוצע של ארבעת שכניו. עשו זאת שוב, ושוב. השינויים הולכים וקטנים, ומה שהרשת מתייצבת עליו הוא הפתרון.",
    },
    {
      scene: "RelaxationGridScene",
      caption: {
        en: "Each square becomes the mean of its four neighbours, over and over. The framed square and the four around it show the rule at work. The graph follows the framed square as it settles.",
        he: "כל משבצת הופכת לממוצע של ארבע שכנותיה, שוב ושוב. המשבצת הממוסגרת וארבע המשבצות סביבה מראות את הכלל בפעולה. הגרף עוקב אחר המשבצת הממוסגרת עד שהיא מתייצבת.",
      },
    },
    {
      en: "The value in the middle of the square box can be checked without any grid. With one side at 100 V and three at 0 V it is 25 V. Turn the box so that each side in turn is the hot one, and add the four cases. Every side is now at 100 V, so the inside is at 100 V too. The four cases are alike in the middle, so each gives a quarter.",
      he: "את הערך באמצע התיבה הריבועית אפשר לבדוק בלי שום רשת. כשצלע אחת ב־⁦100 V⁩ ושלוש ב־⁦0 V⁩, הוא ⁦25 V⁩. סובבו את התיבה כך שכל צלע בתורה תהיה זו שב־⁦100 V⁩, וחברו את ארבעת המקרים. עכשיו כל הצלעות ב־⁦100 V⁩, ולכן גם הפנים כולו ב־⁦100 V⁩. באמצע ארבעת המקרים זהים, ולכן כל אחד מהם תורם רבע.",
    },
  ],
  sections: [
    {
      title: { en: "Where the equation comes from", he: "מאיפה באה המשוואה" },
      blocks: [
        {
          en: "It joins two facts. The [[term:electric-field|electric field]] is the downhill slope of the potential, $\\mathbf E = -\\nabla V$. And in empty space the field has no source, so its [[term:divergence|divergence]] is zero. Put the first into the second and the result is $\\nabla^2 V = 0$.",
          he: "היא מחברת שתי עובדות. [[term:electric-field|השדה החשמלי]] הוא שיפוע הפוטנציאל בכיוון הירידה, $\\mathbf E = -\\nabla V$. ובריק אין לשדה מקור, ולכן [[term:divergence|הדיברגנץ]] שלו הוא אפס. הציבו את הראשונה בשנייה, והתוצאה היא $\\nabla^2 V = 0$.",
        },
        {
          en: "The sign $\\nabla^2$, read “del squared” and called the *Laplacian*, adds up how the slope of $V$ changes along each of the three directions. If the potential curves upwards along one direction, like a valley, it must curve downwards along another, like a ridge. In one dimension there is no other direction, so there can be no bend at all: between two wide parallel plates the potential is a straight line.",
          he: "הסימן $\\nabla^2$, שקוראים לו ״דל בריבוע״ או *לפלסיאן*, מסכם איך השיפוע של $V$ משתנה לאורך כל אחד משלושת הכיוונים. אם הפוטנציאל מתעקל כלפי מעלה בכיוון אחד, כמו עמק, הוא חייב להתעקל כלפי מטה בכיוון אחר, כמו רכס. בממד אחד אין כיוון אחר, ולכן לא יכולה להיות שום עקמומיות: בין שני לוחות מקבילים רחבים הפוטנציאל הוא קו ישר.",
        },
        {
          en: "Where there is charge the balance is broken, and the right side is no longer zero: $\\nabla^2 V = -\\rho/\\varepsilon_0$. This is *Poisson's equation*. A place with positive charge lies higher than the mean of its surroundings, and a place with negative charge lower.",
          he: "היכן שיש מטען האיזון מופר, והאגף השני כבר אינו אפס: $\\nabla^2 V = -\\rho/\\varepsilon_0$. זו *משוואת פואסון*. מקום עם מטען חיובי גבוה מהממוצע של סביבתו, ומקום עם מטען שלילי נמוך ממנו.",
        },
      ],
    },
    {
      title: { en: "The mean over a circle or a sphere", he: "הממוצע על מעגל או על כדור" },
      blocks: [
        {
          en: "On a grid the rule with four neighbours is only nearly right. Its exact form uses a sphere: the potential at the centre equals the mean over the surface of the sphere, whatever its size, as long as there is no charge inside. For long wires seen end on, a circle does the same.",
          he: "על רשת, הכלל של ארבעת השכנים נכון רק בקירוב. הצורה המדויקת שלו משתמשת בכדור: הפוטנציאל במרכז שווה לממוצע על פני הכדור, בכל גודל, כל עוד אין מטען בפנים. בתילים ארוכים במבט מהקצה, מעגל עושה אותו דבר.",
        },
        {
          scene: "CircleMeanScene",
          caption: {
            en: "Round a circle the potential rises and falls, but its mean is the centre. That holds for a circle of any size in empty space. Drag the circle over one of the wires and the two lines of the graph separate.",
            he: "לאורך המעגל הפוטנציאל עולה ויורד, אבל הממוצע שלו הוא הערך במרכז. זה נכון בריק למעגל בכל גודל. גררו את המעגל אל אחד התילים, ושני הקווים בגרף ייפרדו.",
          },
        },
        {
          en: "It follows that the potential has no peak and no pit in empty space. A peak would be higher than everything around it, and so higher than the mean. The highest and lowest potentials are always at the edges, on the metal or at the charges.",
          he: "מכאן שבריק אין לפוטנציאל לא פסגה ולא שקע. פסגה הייתה גבוהה מכל מה שסביבה, ולכן גבוהה מהממוצע. הפוטנציאל הגבוה ביותר והנמוך ביותר נמצאים תמיד בשפה, על המתכת או במקום המטענים.",
        },
      ],
    },
    {
      title: { en: "What follows from it", he: "מה נובע ממנה" },
      blocks: [
        {
          en: "**A charge cannot be trapped by charges at rest.** To hold a positive charge in place you would need a pit in the potential, and there is none. The best you can find is a saddle, stable one way and unstable another. Samuel Earnshaw showed this in a paper printed in 1842.",
          he: "**אי אפשר ללכוד מטען בעזרת מטענים במנוחה.** כדי להחזיק מטען חיובי במקומו היה צריך שקע בפוטנציאל, ואין כזה. הטוב ביותר שאפשר למצוא הוא אוכף, יציב בכיוון אחד ולא יציב באחר. סמואל ארנשו הראה זאת במאמר שנדפס ב־1842.",
        },
        {
          en: "**There is only one answer.** If two solutions had the same values on all the walls, their difference would be zero on the walls and would also obey the equation. Its highest and lowest values would lie on the walls, so it would be zero everywhere. That is why a guess that fits the edges is not one possible answer but the only one. The [[/electromagnetism/method-of-images|method of images]] lives on this: it finds a few [[term:image-charge|imagined charges]] that give the right potential on a metal surface, and the problem is solved.",
          he: "**יש רק תשובה אחת.** אילו היו שני פתרונות עם אותם ערכים על כל הדפנות, ההפרש ביניהם היה אפס על הדפנות, וגם הוא היה מקיים את המשוואה. הערך הגבוה ביותר והנמוך ביותר שלו היו על הדפנות, ולכן הוא היה אפס בכל מקום. לכן ניחוש שמתאים לשפה אינו עוד תשובה אפשרית אלא התשובה היחידה. מזה חיה [[/electromagnetism/method-of-images|שיטת הדמויות]]: היא מוצאת כמה [[term:image-charge|מטענים דמיוניים]] שנותנים את הפוטנציאל הנכון על משטח מתכת, והבעיה פתורה.",
        },
        {
          en: "**An empty metal box is quiet inside.** If the whole wall is at one voltage, then that same voltage everywhere inside obeys the equation and fits the wall. It is the only answer, so there is no slope and no field. This is the principle of the [[term:faraday-cage|Faraday cage]].",
          he: "**תיבת מתכת ריקה שקטה מבפנים.** אם כל הדופן במתח אחד, אותו מתח בכל נקודה בפנים מקיים את המשוואה ומתאים לדופן. זו התשובה היחידה, ולכן אין שיפוע ואין שדה. זה העיקרון של [[term:faraday-cage|כלוב פאראדיי]].",
        },
      ],
    },
    {
      title: { en: "The same equation elsewhere", he: "אותה משוואה במקומות אחרים" },
      blocks: [
        {
          en: "Nothing in the rule says that $V$ must be electric. The gravitational potential in empty space obeys it. So does the temperature inside a solid once it no longer changes with time and nothing in it gives off heat, and the flow of a fluid without swirl that keeps its volume. A solution found in one field serves in the others, with the names changed.",
          he: "הכלל לא דורש ש־$V$ יהיה חשמלי. גם פוטנציאל הכבידה בריק מציית לו. כך גם הטמפרטורה בתוך מוצק, מרגע שהיא כבר לא משתנה עם הזמן ושום דבר בו לא פולט חום, וכך גם זרימה בלי ערבול של זורם ששומר על נפחו. פתרון שנמצא בתחום אחד משמש גם באחרים, רק עם שמות אחרים.",
        },
        {
          en: "Exact formulas exist for simple shapes such as plates, cylinders and spheres. For the rest the work is done on a grid. In a letter of 1823 [[person:carl-friedrich-gauss|Carl Friedrich Gauss]] recommended improving a set of numbers one at a time, a method that “can be done while half asleep”. In the 1930s Richard Southwell and his helpers solved engineering problems by hand in this way and called it *relaxation*. Computers do the same with millions of points.",
          he: "לצורות פשוטות כמו לוחות, גלילים וכדורים יש נוסחאות מדויקות. בכל השאר עובדים על רשת. במכתב מ־1823 המליץ [[person:carl-friedrich-gauss|קרל פרידריך גאוס]] לשפר קבוצה של מספרים אחד אחד, שיטה ש״אפשר לבצע כשחצי ישנים״. בשנות השלושים של המאה העשרים פתרו כך ריצ׳רד סאות׳וול ועוזריו בעיות הנדסיות ביד, וקראו לשיטה *רלקסציה*. מחשבים עושים אותו דבר עם מיליוני נקודות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0",
      text: {
        en: "Laplace's equation, in a region without charge.",
        he: "משוואת לפלס, באזור בלי מטען.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
    {
      tex: "\\nabla^2 V = -\\frac{\\rho}{\\varepsilon_0}",
      text: {
        en: "Poisson's equation, where the charge density is ρ. With ρ = 0 it becomes Laplace's.",
        he: "משוואת פואסון, היכן שצפיפות המטען היא ρ. כש־⁦ρ = 0⁩ היא הופכת למשוואת לפלס.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "V_0 \\approx \\tfrac14\\left(V_1 + V_2 + V_3 + V_4\\right)",
      text: {
        en: "The rule on a flat square grid: a point and its four neighbours. The finer the grid, the better it holds.",
        he: "הכלל על רשת ריבועית שטוחה: נקודה וארבעת שכניה. ככל שהרשת צפופה יותר, הוא מדויק יותר.",
      },
    },
    {
      tex: "V = V_0\\,\\frac{x}{d}",
      text: {
        en: "The solution between two wide parallel plates, one at zero and one at V₀, a distance d apart.",
        he: "הפתרון בין שני לוחות מקבילים רחבים, אחד באפס ואחד ב־V₀, במרחק d זה מזה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "V = V_0\\,\\frac{\\ln(b/r)}{\\ln(b/a)}",
      text: {
        en: "The solution between a rod of radius a at V₀ and a tube of radius b at zero.",
        he: "הפתרון בין מוט ברדיוס a שנמצא ב־V₀ לבין צינור ברדיוס b שנמצא באפס.",
      },
    },
  ],
  table: {
    title: { en: "Potentials that Laplace's equation gives", he: "פוטנציאלים שמשוואת לפלס נותנת" },
    intro: {
      en: "One piece of metal is at 100 V and the others are at 0 V. In the last three rows, thin gaps keep the pieces apart.",
      he: "חלק מתכת אחד נמצא ב־⁦100 V⁩, והאחרים ב־⁦0 V⁩. בשלוש השורות האחרונות מרווחים דקים מפרידים בין החלקים.",
    },
    header: [{ en: "Shape", he: "צורה" }, { en: "Place", he: "מקום" }, { en: "Potential", he: "פוטנציאל" }],
    rows: [
      [{ en: "Two wide parallel plates", he: "שני לוחות מקבילים רחבים" }, { en: "Halfway", he: "באמצע הדרך" }, "50 V"],
      [{ en: "Rod of radius 1 mm in a tube of radius 10 mm", he: "מוט ברדיוס ⁦1 mm⁩ בתוך צינור ברדיוס ⁦10 mm⁩" }, { en: "Halfway across the gap", he: "באמצע המרווח" }, "26 V"],
      [{ en: "Ball of radius 1 cm in a shell of radius 10 cm", he: "כדור ברדיוס ⁦1 cm⁩ בתוך קליפה ברדיוס ⁦10 cm⁩" }, { en: "Halfway across the gap", he: "באמצע המרווח" }, "9.1 V"],
      [{ en: "Long square box, one side at 100 V", he: "תיבה ריבועית ארוכה, צלע אחת ב־⁦100 V⁩" }, { en: "Middle", he: "במרכז" }, "25 V"],
      [{ en: "Cube, one face at 100 V", he: "קובייה, פאה אחת ב־⁦100 V⁩" }, { en: "Middle", he: "במרכז" }, "16.7 V"],
      [{ en: "Sphere, one half at 100 V", he: "כדור, חצי אחד ב־⁦100 V⁩" }, { en: "Middle", he: "במרכז" }, "50 V"],
    ],
  },
  timeline: [
    {
      year: "1761",
      title: { en: "First in water", he: "קודם כול, במים" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] meets the equation in a paper on the motion of fluids and lists solutions made of powers of the coordinates.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] פוגש את המשוואה במאמר על תנועת זורמים, ומונה פתרונות שבנויים מחזקות של הקואורדינטות.",
      },
    },
    {
      year: "1785",
      title: { en: "Laplace and gravity", he: "לפלס והכבידה" },
      text: {
        en: "[[person:pierre-simon-laplace|Pierre-Simon Laplace]] uses it in a memoir on the attraction of spheroids and the shape of the planets, printed in the Paris volume for 1782. His work makes the equation widely known.",
        he: "[[person:pierre-simon-laplace|פייר־סימון לפלס]] משתמש בה בחיבור על המשיכה של ספרואידים ועל צורת כוכבי הלכת, שנדפס בכרך של האקדמיה בפריז לשנת 1782. בזכות עבודתו המשוואה מתפרסמת.",
      },
    },
    {
      year: "1813",
      title: { en: "Inside matter", he: "בתוך החומר" },
      text: {
        en: "[[person:simeon-denis-poisson|Siméon-Denis Poisson]] studies the potential inside an attracting body, where Laplace's equation does not hold. The equation that does is named after him.",
        he: "[[person:simeon-denis-poisson|סימאון דני פואסון]] חוקר את הפוטנציאל בתוך גוף מושך, שם משוואת לפלס אינה מתקיימת. המשוואה שכן מתקיימת שם נקראת על שמו.",
      },
    },
    {
      year: "1840",
      title: { en: "Mean and maximum", he: "ממוצע ומקסימום" },
      text: {
        en: "In a paper on forces that follow the inverse square, [[person:carl-friedrich-gauss|Carl Friedrich Gauss]] proves the rule of the mean and the rule that there is no highest point in empty space.",
        he: "במאמר על כוחות שמצייתים לחוק הריבוע ההפוך מוכיח [[person:carl-friedrich-gauss|קרל פרידריך גאוס]] את כלל הממוצע, ואת הכלל שבריק אין נקודה גבוהה ביותר.",
      },
    },
    {
      year: "1842",
      title: { en: "No resting place", he: "אין מקום מנוחה" },
      text: {
        en: "Samuel Earnshaw's paper is printed. It shows that a charge cannot rest in stable balance under the forces of other charges at rest.",
        he: "המאמר של סמואל ארנשו נדפס. הוא מראה שמטען לא יכול לנוח בשיווי משקל יציב תחת הכוחות של מטענים אחרים במנוחה.",
      },
    },
    {
      year: "1910",
      title: { en: "On a grid", he: "על רשת" },
      text: {
        en: "[[person:lewis-fry-richardson|Lewis Fry Richardson]] publishes a method of solving such equations by arithmetic on a grid and applies it to the stresses in a masonry dam. In 1918 Heinrich Liebmann uses the newest values within each sweep, which is quicker.",
        he: "[[person:lewis-fry-richardson|לואיס פריי ריצ׳רדסון]] מפרסם שיטה לפתור משוואות כאלה בפעולות חשבון על רשת, ומיישם אותה על המאמצים בסכר אבן. ב־1918 היינריך ליבמן משתמש כבר באותו סבב בערכים החדשים ביותר, וזה מהיר יותר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does Laplace's equation mean in simple words?", he: "מה אומרת משוואת לפלס במילים פשוטות?" },
      answer: {
        en: "A point in empty space has the average potential of its surroundings. There are no bumps or dents of its own there. All the shape comes from the edges.",
        he: "לנקודה בריק יש הפוטנציאל הממוצע של סביבתה. אין שם בליטות או שקעים משלה. כל הצורה באה מהשפה.",
      },
    },
    {
      question: { en: "What is the difference between Laplace's and Poisson's equations?", he: "מה ההבדל בין משוואת לפלס למשוואת פואסון?" },
      answer: {
        en: "Laplace's equation holds where there is no charge, Poisson's where there is some. Poisson's has the charge density on the right side, and Laplace's has zero.",
        he: "משוואת לפלס נכונה היכן שאין מטען, ומשוואת פואסון היכן שיש. באגף השני של משוואת פואסון נמצאת צפיפות המטען, ובמשוואת לפלס נמצא שם אפס.",
      },
    },
    {
      question: { en: "Does Laplace's equation say that the potential is zero?", he: "האם משוואת לפלס אומרת שהפוטנציאל הוא אפס?" },
      answer: {
        en: "No. It says that the potential has no peaks or pits in the region. Its value may be thousands of volts, and there may be a strong field.",
        he: "לא. היא אומרת שאין לפוטנציאל פסגות או שקעים באזור. הערך שלו יכול להיות אלפי וולטים, ויכול להיות שם שדה חזק.",
      },
    },
    {
      question: { en: "What is a harmonic function?", he: "מהי פונקציה הרמונית?" },
      answer: {
        en: "It is the mathematicians' name for any solution of Laplace's equation. A straight slope is harmonic, and so is the potential of a point charge everywhere except at the charge.",
        he: "זה השם שמתמטיקאים נותנים לכל פתרון של משוואת לפלס. מדרון ישר הוא פונקציה הרמונית, וכך גם הפוטנציאל של מטען נקודתי בכל מקום חוץ מהמטען עצמו.",
      },
    },
    {
      question: { en: "Why does averaging neighbours solve the equation?", he: "למה מיצוע של שכנים פותר את המשוואה?" },
      answer: {
        en: "The equation says that the bends of the potential along the different directions add up to zero. On a square grid the sum of the bends is proportional to the mean of the four neighbours minus the value in the middle. Make that difference zero at every point, and the equation holds as well as the grid allows.",
        he: "המשוואה אומרת שהעקמומיות של הפוטנציאל בכיוונים השונים מסתכמות באפס. על רשת ריבועית הסכום שלהן פרופורציוני לממוצע של ארבעת השכנים פחות הערך שבאמצע. אפסו את ההפרש הזה בכל נקודה, והמשוואה מתקיימת עד כמה שהרשת מאפשרת.",
      },
    },
  ],
  related: ["electric-potential-term", "divergence", "gradient", "image-charge", "electrical-conductor", "faraday-cage", "equipotential", "charge-density"],
  links: [
    {
      url: "https://encyclopediaofmath.org/wiki/Laplace_equation",
      label: { en: "Laplace's equation, its problems and its history", he: "משוואת לפלס, הבעיות שלה וההיסטוריה שלה" },
      publisher: "Encyclopedia of Mathematics",
    },
    {
      url: "https://arxiv.org/abs/0804.4802",
      label: { en: "Euler's Principles of the motion of fluids in English, with notes", he: "״עקרונות תנועת הזורמים״ של אוילר באנגלית, עם הערות" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Laplace,_Pierre_Simon",
      label: { en: "Laplace's memoir on the attraction of spheroids", he: "החיבור של לפלס על המשיכה של ספרואידים" },
      publisher: "Encyclopædia Britannica, 1911, via Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/",
      label: { en: "Poisson's work on attraction and electricity", he: "עבודתו של פואסון על משיכה ועל חשמל" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://hal.science/hal-00022885/document",
      label: { en: "Gauss's paper on potential theory: the mean value and the maximum", he: "המאמר של גאוס על תורת הפוטנציאל: הערך הממוצע והמקסימום" },
      publisher: "HAL, open archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Earnshaw%27s_theorem",
      label: { en: "Earnshaw's theorem", he: "משפט ארנשו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1908.01083",
      label: { en: "A history of iterative methods, from Gauss's letter to Southwell", he: "היסטוריה של שיטות איטרטיביות, מהמכתב של גאוס עד סאות׳וול" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Harmonic_function",
      label: { en: "Properties of harmonic functions", he: "תכונות של פונקציות הרמוניות" },
      publisher: "Wikipedia",
    },
  ],
};
