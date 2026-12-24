import type { TermArticle } from "./types";

export const gaussianSurface: TermArticle = {
  seo: {
    title: { en: "Gaussian Surface: Definition, Shapes and Examples", he: "משטח גאוס: הגדרה, צורות ודוגמאות" },
    description: {
      en: "A Gaussian surface is an imaginary closed surface used with Gauss's law. How to choose a sphere, cylinder or pillbox, and what it can and cannot tell you.",
      he: "משטח גאוס הוא משטח סגור דמיוני שמשמש בחוק גאוס. איך בוחרים כדור, גליל או קופסה שטוחה, ומה המשטח יכול לגלות ומה לא.",
    },
  },
  definition: [
    {
      en: "A Gaussian surface is an imaginary closed surface that you draw in space in order to use Gauss's law. The law compares two things: the [[term:flux|flux]] of the [[term:electric-field|electric field]] out through the surface, and the charge inside it.",
      he: "משטח גאוס הוא משטח סגור דמיוני שמציירים במרחב כדי להשתמש בחוק גאוס. החוק משווה בין שני דברים: [[term:flux|השטף]] של [[term:electric-field|השדה החשמלי]] שיוצא דרך המשטח, והמטען שבתוכו.",
    },
    {
      en: "*Closed* means that it has an inside and an outside, like a sphere, a box or a can with both lids. Nothing is really there. The surface does not touch the field, block it or carry charge, and you may give it any shape and size and put it anywhere.",
      he: "*סגור* פירושו שיש לו פנים וחוץ, כמו לכדור, לתיבה או לפחית עם שני מכסים. שום דבר לא באמת נמצא שם. המשטח לא נוגע בשדה, לא חוסם אותו ולא נושא מטען, ואפשר לתת לו כל צורה וכל גודל ולהציב אותו בכל מקום.",
    },
    {
      en: "The law holds for every such surface. The flux out equals the charge inside divided by $\\varepsilon_0$, the [[term:permittivity|permittivity]] of empty space. For a charge of 1 nC that is always 112.9 N·m²/C, whether the surface is a sphere, a box or a star, and wherever the charge sits in it.",
      he: "החוק נכון לכל משטח כזה. השטף היוצא שווה למטען שבפנים חלקי $\\varepsilon_0$, [[term:permittivity|הפרמיטיביות]] של הריק. למטען של ⁦1 nC⁩ הוא תמיד ⁦112.9 N·m²/C⁩, בין שהמשטח הוא כדור, תיבה או כוכב, ובכל מקום שבו המטען נמצא בתוכו.",
    },
    {
      scene: "GaussianSurfacesScene",
      caption: {
        en: "Any shape around the charge gives the same total flux. The charge here is a long line seen end on, with 1 nC on each metre. Move the charge or change the surface. The flux through each part changes, and the sum stays the same until the charge crosses to the outside.",
        he: "כל צורה סביב המטען נותנת אותו שטף כולל. המטען כאן הוא קו ארוך במבט מהקצה, עם ⁦1 nC⁩ על כל מטר. הזיזו את המטען או החליפו את המשטח. השטף דרך כל חלק משתנה, והסכום נשאר זהה עד שהמטען יוצא החוצה.",
      },
    },
    {
      en: "Charges outside the surface do affect the field on it. What they cannot change is the total: whatever field they send in through one part goes out again through another.",
      he: "מטענים שמחוץ למשטח כן משפיעים על השדה שעליו. מה שהם לא יכולים לשנות הוא הסכום: כל שדה שהם מכניסים דרך חלק אחד יוצא דרך חלק אחר.",
    },
  ],
  sections: [
    {
      title: { en: "Why the choice of surface matters", he: "למה חשוב איזה משטח בוחרים" },
      blocks: [
        {
          en: "Gauss's law gives one number, a sum over the whole surface. A sum does not say how it was shared out. If you know that ten people have 100 coins between them, you know what one of them has only if all have the same number.",
          he: "חוק גאוס נותן מספר אחד, סכום על המשטח כולו. סכום לא מספר איך הוא התחלק. אם ידוע שלעשרה אנשים יש יחד 100 מטבעות, אפשר לדעת כמה יש לאחד מהם רק אם לכולם יש אותו מספר.",
        },
        {
          en: "So the law tells you the field itself only when the field has the same strength over the surface and crosses it straight. Then the sum becomes a product, field times area, and the field is the flux divided by the area. Finding such a surface is the whole art, and it takes [[term:symmetry|symmetry]] in the arrangement of the charge.",
          he: "לכן החוק מגלה את השדה עצמו רק כשעוצמת השדה זהה בכל המשטח והוא חוצה אותו בניצב. אז הסכום הופך למכפלה, שדה כפול שטח, והשדה הוא השטף חלקי השטח. למצוא משטח כזה, זו כל האומנות, ולשם כך צריך [[term:symmetry|סימטריה]] בסידור המטען.",
        },
        {
          en: "The figure shows what happens without it. A sphere of radius 1 m has a charge of 1 nC inside. With the charge at the centre, the field is 8.99 N/C all over the sphere. With the charge 0.6 m off the centre, it runs from 3.5 to 56.2 N/C. The mean over the area is still 8.99 N/C, because the flux has not changed, but the mean is no longer the field at any place you care to name.",
          he: "האיור מראה מה קורה בלעדיה. בתוך כדור ברדיוס ⁦1 m⁩ יש מטען של ⁦1 nC⁩. כשהמטען במרכז, השדה הוא ⁦8.99 N/C⁩ בכל מקום על הכדור. כשהמטען במרחק ⁦0.6 m⁩ מהמרכז, השדה נע בין 3.5 ל־⁦56.2 N/C⁩. הממוצע על פני השטח הוא עדיין ⁦8.99 N/C⁩, כי השטף לא השתנה, אבל הוא כבר לא מספר לכם מה השדה בנקודה שתבחרו.",
        },
        {
          scene: "SphereFluxScene",
          caption: {
            en: "The field on the sphere varies, but its mean over the area does not. Each percent of the graph is an equal piece of the sphere. Put the charge outside and the part below zero cancels the part above.",
            he: "השדה על הכדור משתנה, אבל הממוצע שלו על פני השטח קבוע. כל אחוז בגרף הוא חלק שווה מהכדור. הוציאו את המטען החוצה, והחלק שמתחת לאפס יבטל את החלק שמעליו.",
          },
        },
        {
          en: "With the charge outside, the field enters through the near part of the sphere and leaves through the rest. The two shaded areas are equal and the flux is zero. Zero flux does not mean zero field: at the point nearest to a charge 2 m from the centre, the field is as strong as 9 N/C.",
          he: "כשהמטען בחוץ, השדה נכנס דרך החלק הקרוב של הכדור ויוצא דרך כל השאר. שני השטחים המוצללים שווים, והשטף הוא אפס. שטף אפס אינו שדה אפס: בנקודה הקרובה ביותר למטען שנמצא ⁦2 m⁩ מהמרכז, עוצמת השדה היא ⁦9 N/C⁩.",
        },
      ],
    },
    {
      title: { en: "Three shapes that do the work", he: "שלוש צורות שעושות את העבודה" },
      blocks: [
        {
          en: "**A sphere** suits a point charge, a ball or a shell whose charge depends only on the distance from its centre. The surface shares that centre. Its area is $4\\pi r^2$, and dividing the flux by it gives the [[term:inverse-square-law|inverse-square law]].",
          he: "**כדור** מתאים למטען נקודתי, ולכדור או קליפה שהמטען שלהם תלוי רק במרחק מהמרכז. למשטח יש אותו מרכז. השטח שלו הוא $4\\pi r^2$, וכשמחלקים בו את השטף מקבלים את [[term:inverse-square-law|חוק הריבוע ההפוך]].",
        },
        {
          en: "**A cylinder** suits a long straight wire. Its axis is the wire. The field leaves through the curved side and only slides along the two flat ends, so the ends add nothing. The side has the area $2\\pi s L$, and the field falls as $1/s$. The length $L$ cancels, as it must, because it was our choice.",
          he: "**גליל** מתאים לתיל ישר וארוך. הציר שלו הוא התיל. השדה יוצא דרך הדופן המעוקלת, ורק מחליק לאורך שני הבסיסים השטוחים, ולכן הבסיסים לא תורמים דבר. שטח הדופן הוא $2\\pi s L$, והשדה יורד כמו $1/s$. האורך $L$ מצטמצם, וכך צריך להיות, כי אנחנו בחרנו אותו.",
        },
        {
          en: "**A pillbox**, a flat round tin, suits a wide charged sheet. It is pushed halfway through the sheet, and the field leaves through its two faces. Their area does not grow when the box is made taller, so the field does not weaken with distance. At the surface of a [[term:electrical-conductor|conductor]] one face lies in the metal, where the field is zero. All the flux then leaves through the other face, and the field is twice as large, $\\sigma/\\varepsilon_0$.",
          he: "**קופסה שטוחה**, כמו קופסת פח נמוכה ועגולה, מתאימה ליריעה טעונה ורחבה. מעבירים אותה דרך היריעה עד חציה, והשדה יוצא דרך שני הבסיסים שלה. השטח שלהם לא גדל כשהקופסה גבוהה יותר, ולכן השדה לא נחלש עם המרחק. על פני [[term:electrical-conductor|מוליך]] בסיס אחד נמצא בתוך המתכת, שם השדה הוא אפס. כל השטף יוצא אז דרך הבסיס האחר, והשדה גדול פי שניים, $\\sigma/\\varepsilon_0$.",
        },
        {
          en: "The [[/electromagnetism/gauss-law|topic on Gauss's law]] works through all three step by step. In the [[/play/electric-field-lab|electric field lab]] you can place charges and look at the field that such a surface would have to deal with.",
          he: "[[/electromagnetism/gauss-law|הנושא על חוק גאוס]] עובר על שלושתן צעד אחר צעד. [[/play/electric-field-lab|במעבדת השדה החשמלי]] אפשר להציב מטענים ולראות עם איזה שדה משטח כזה היה צריך להתמודד.",
        },
      ],
    },
    {
      title: { en: "What it can tell without any symmetry", he: "מה אפשר לדעת בלי שום סימטריה" },
      blocks: [
        {
          en: "The law can also be read backwards. If the field on a closed surface is known, the flux gives the charge inside, however it is arranged and without looking in.",
          he: "אפשר לקרוא את החוק גם בכיוון ההפוך. אם השדה על משטח סגור ידוע, השטף נותן את המטען שבפנים, איך שלא יהיה מסודר ובלי להציץ פנימה.",
        },
        {
          en: "This settles where the charge of a piece of metal sits. In metal at rest the field is zero, because any field would push the free electrons until it was gone. Draw a Gaussian surface inside the metal, as close under the skin as you like. The field on it is zero, so the flux is zero, and so is the charge inside. All the extra charge must be on the surface.",
          he: "כך מתברר היכן יושב המטען של גוש מתכת. במתכת במנוחה השדה הוא אפס, כי כל שדה היה דוחף את האלקטרונים החופשיים עד שהיה נעלם. ציירו משטח גאוס בתוך המתכת, קרוב לפני השטח כרצונכם. השדה עליו הוא אפס, ולכן השטף הוא אפס, וכך גם המטען שבפנים. כל המטען העודף חייב להיות על פני השטח.",
        },
        {
          en: "The same argument works for a hollow in the metal. If a charge hangs in the hollow, a surface drawn through the metal around it has no flux, so the wall of the hollow must carry an equal and opposite charge. [[person:michael-faraday|Michael Faraday]] showed this in 1843 with a pewter ice pail. He lowered a charged brass ball into it on a silk thread, and the electroscope wired to the outside of the pail rose. Once the ball was well inside, its reading did not depend on where the ball was.",
          he: "אותו טיעון עובד גם לחלל בתוך המתכת. אם מטען תלוי בחלל, למשטח שעובר במתכת סביבו אין שטף, ולכן על דופן החלל חייב להיות מטען שווה והפוך. [[person:michael-faraday|מייקל פאראדיי]] הראה זאת ב־1843 עם דלי קרח מסגסוגת בדיל. הוא הוריד לתוכו כדור פליז טעון על חוט משי, והאלקטרוסקופ שחובר לצד החיצוני של הדלי הגיב. מרגע שהכדור היה עמוק בפנים, הקריאה לא הייתה תלויה במקום שלו.",
        },
      ],
    },
    {
      title: { en: "A surface that was tested", he: "משטח שעמד במבחן" },
      blocks: [
        {
          en: "Gauss's law for a sphere is as good as the inverse-square law. If the force fell a little faster or slower than $1/r^2$, the flux would depend on the size of the surface, and a charged metal shell would have a field inside. That can be looked for with great care, because zero is easy to recognise.",
          he: "חוק גאוס לכדור מדויק באותה מידה כמו חוק הריבוע ההפוך. אילו הכוח היה יורד קצת מהר יותר או לאט יותר מ־$1/r^2$, השטף היה תלוי בגודל המשטח, ובתוך קליפת מתכת טעונה היה שדה. אפשר לחפש אותו בדיוק רב, כי קל לזהות אפס.",
        },
        {
          en: "[[person:henry-cavendish|Henry Cavendish]] made a test of this kind in the early 1770s and did not publish it. In 1971 Edwin Williams, James Faller and Henry Hill did it with closed metal shells and a rapidly changing voltage. They wrote the force as $1/r^{2+q}$ and found $q = (2.7 \\pm 3.1)\\times 10^{-16}$, which is zero within the uncertainty.",
          he: "[[person:henry-cavendish|הנרי קוונדיש]] ערך מבחן מהסוג הזה בתחילת שנות השבעים של המאה ה־18, ולא פרסם אותו. ב־1971 עשו זאת אדווין ויליאמס, ג׳יימס פולר והנרי היל, עם קליפות מתכת סגורות ומתח שמשתנה במהירות. הם כתבו את הכוח כ־$1/r^{2+q}$ ומצאו $q = (2.7 \\pm 3.1)\\times 10^{-16}$, כלומר אפס בגבולות אי־הוודאות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\oint_S \\mathbf E\\cdot d\\mathbf A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
      text: {
        en: "Gauss's law. The circle on the integral sign says that the surface is closed. The small area vector points outwards, so field that leaves counts as positive.",
        he: "חוק גאוס. העיגול על סימן האינטגרל אומר שהמשטח סגור. וקטור השטח הקטן פונה החוצה, ולכן שדה שיוצא נחשב חיובי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "E\\cdot 4\\pi r^2 = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
      text: {
        en: "The law on a sphere centred on a round charge. The field is the same everywhere on it, so the integral is a product.",
        he: "החוק על כדור שמרכזו במרכז של מטען בצורת כדור. השדה זהה בכל מקום עליו, ולכן האינטגרל הוא מכפלה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "E\\cdot 2\\pi s L = \\frac{\\lambda L}{\\varepsilon_0} \\;\\Rightarrow\\; E = \\frac{\\lambda}{2\\pi\\varepsilon_0 s}",
      text: {
        en: "A cylinder around a long wire with the charge λ on each metre. Only the curved side catches flux.",
        he: "גליל סביב תיל ארוך עם מטען λ על כל מטר. רק הדופן המעוקלת קולטת שטף.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "E\\cdot 2A = \\frac{\\sigma A}{\\varepsilon_0} \\;\\Rightarrow\\; E = \\frac{\\sigma}{2\\varepsilon_0}",
      text: {
        en: "A pillbox through a wide sheet with the charge σ on each square metre. The area of the box cancels.",
        he: "קופסה שטוחה שעוברת דרך יריעה רחבה עם מטען σ על כל מטר רבוע. שטח הקופסה מצטמצם.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "E = \\frac{\\sigma}{\\varepsilon_0}",
      text: {
        en: "A pillbox at the surface of a conductor, with one face inside the metal, where the field is zero.",
        he: "קופסה שטוחה על פני מוליך, כשבסיס אחד בתוך המתכת, שם השדה הוא אפס.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
  ],
  table: {
    title: { en: "Which surface to choose", he: "איזה משטח לבחור" },
    intro: {
      en: "The numbers are for 1 nC, 1 nC on each metre or 1 nC on each square metre, 0.5 m away unless the row says otherwise.",
      he: "המספרים הם ל־⁦1 nC⁩, ל־⁦1 nC⁩ על כל מטר או ל־⁦1 nC⁩ על כל מטר רבוע, במרחק ⁦0.5 m⁩, אלא אם כתוב אחרת בשורה.",
    },
    header: [{ en: "Charge", he: "מטען" }, { en: "Gaussian surface", he: "משטח גאוס" }, { en: "Area that catches flux", he: "השטח שקולט שטף" }, { en: "Field", he: "שדה" }],
    rows: [
      [{ en: "Point charge", he: "מטען נקודתי" }, { en: "Sphere around it", he: "כדור סביבו" }, "4πr²", "36.0 N/C"],
      [{ en: "Ball charged evenly, seen from outside", he: "כדור טעון באופן אחיד, מבחוץ" }, { en: "Sphere with the same centre", he: "כדור עם אותו מרכז" }, "4πr²", "36.0 N/C"],
      [{ en: "Thin charged shell, inside it", he: "קליפה דקה טעונה, בתוכה" }, { en: "Sphere with the same centre", he: "כדור עם אותו מרכז" }, "4πr²", "0"],
      [{ en: "Long straight wire", he: "תיל ישר וארוך" }, { en: "Cylinder around the wire", he: "גליל סביב התיל" }, "2πsL", "36.0 N/C"],
      [{ en: "Wide flat sheet", he: "יריעה שטוחה ורחבה" }, { en: "Pillbox through the sheet", he: "קופסה שטוחה שעוברת דרך היריעה" }, "2A", { en: "56.5 N/C, at any distance", he: "⁦56.5 N/C⁩, בכל מרחק" }],
      [{ en: "Surface of a conductor", he: "פני מוליך" }, { en: "Pillbox with one face in the metal", he: "קופסה שטוחה שבסיס אחד שלה במתכת" }, "A", { en: "112.9 N/C, just outside", he: "⁦112.9 N/C⁩, ממש מחוץ למוליך" }],
      [{ en: "Finite rod, cube, two charges", he: "מוט סופי, קובייה, שני מטענים" }, { en: "None: the law holds but does not give the field", he: "אין: החוק נכון, אבל לא נותן את השדה" }, "—", { en: "Add up the charges instead", he: "מחברים את התרומות של המטענים" }],
    ],
  },
  timeline: [
    {
      year: "1773",
      title: { en: "Space cut into cones", he: "המרחב נחתך לחרוטים" },
      text: {
        en: "[[person:joseph-louis-lagrange|Joseph-Louis Lagrange]] studies the gravity of ellipsoids by cutting space into thin cones that meet at one point. The proof of the law uses the same cut.",
        he: "[[person:joseph-louis-lagrange|ז׳וזף־לואי לגראנז׳]] חוקר את הכבידה של אליפסואידים, ולשם כך חותך את המרחב לחרוטים דקים שנפגשים בנקודה אחת. ההוכחה של החוק משתמשת באותו חיתוך.",
      },
    },
    {
      year: "1813",
      title: { en: "A lemma", he: "משפט עזר" },
      text: {
        en: "[[person:carl-friedrich-gauss|Carl Friedrich Gauss]] uses such cones and an integral over a closed surface in a paper on the attraction of ellipsoids.",
        he: "[[person:carl-friedrich-gauss|קרל פרידריך גאוס]] משתמש בחרוטים כאלה ובאינטגרל על משטח סגור במאמר על המשיכה של אליפסואידים.",
      },
    },
    {
      year: "1840",
      title: { en: "The general theorem", he: "המשפט הכללי" },
      text: {
        en: "On 9 March Gauss hands a memoir on forces that follow the inverse square to the Royal Society of Sciences in Göttingen. It contains the theorem for any closed surface, proved with the lemma of 1813.",
        he: "ב־9 במרץ גאוס מגיש לחברה המלכותית למדעים בגטינגן חיבור על כוחות שמצייתים לחוק הריבוע ההפוך. יש בו המשפט לכל משטח סגור, והוא מוכח בעזרת משפט העזר מ־1813.",
      },
    },
    {
      year: "1843",
      title: { en: "The ice pail", he: "דלי הקרח" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] lowers a charged ball into a metal pail. The charge that appears on the outside does not depend on where the ball hangs.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] מוריד כדור טעון לתוך דלי מתכת. המטען שמופיע בחוץ לא תלוי במקום שבו הכדור תלוי.",
      },
    },
    {
      year: "1873",
      title: { en: "Maxwell's statement", he: "הניסוח של מקסוול" },
      text: {
        en: "In his *Treatise* [[person:james-clerk-maxwell|James Clerk Maxwell]] proves the rule for a closed surface of any form by drawing lines out from the charge and counting how often each one leaves and enters.",
        he: "ב*חיבור על חשמל ומגנטיות* מוכיח [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] את הכלל למשטח סגור בכל צורה. הוא מעביר קווים מהמטען החוצה, וסופר כמה פעמים כל אחד מהם יוצא ונכנס.",
      },
    },
    {
      year: "1971",
      title: { en: "A test to sixteen places", he: "מבחן עד המקום השישה־עשר" },
      text: {
        en: "Williams, Faller and Hill find no departure from the inverse square between closed metal shells.",
        he: "ויליאמס, פולר והיל לא מוצאים שום סטייה מחוק הריבוע ההפוך בין קליפות מתכת סגורות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is a Gaussian surface real?", he: "האם משטח גאוס הוא דבר אמיתי?" },
      answer: {
        en: "No. It is a drawing in the mind, and it changes nothing. It may pass through metal, through air or through other charges. It may also be laid along a real surface, for example just outside a charged ball.",
        he: "לא. הוא ציור בדמיון, והוא לא משנה דבר. הוא יכול לעבור דרך מתכת, דרך אוויר או דרך מטענים אחרים. אפשר גם להניח אותו לאורך משטח אמיתי, למשל ממש מחוץ לכדור טעון.",
      },
    },
    {
      question: { en: "Does the surface have to be a sphere?", he: "האם המשטח חייב להיות כדור?" },
      answer: {
        en: "No. Gauss's law holds for any closed surface. Spheres, cylinders and boxes are used because the field on them can be constant, and then the sum over the surface is easy.",
        he: "לא. חוק גאוס נכון לכל משטח סגור. בוחרים כדורים, גלילים וקופסאות כי השדה עליהם יכול להיות קבוע, ואז קל לחשב את הסכום על המשטח.",
      },
    },
    {
      question: { en: "If the flux is zero, is the field zero?", he: "אם השטף הוא אפס, האם השדה הוא אפס?" },
      answer: {
        en: "Not in general. Zero flux says that no net charge is inside. A closed surface next to a charge has field all over it, and as much enters as leaves.",
        he: "בדרך כלל לא. שטף אפס אומר שהמטען הכולל בפנים הוא אפס. על משטח סגור שעומד ליד מטען יש שדה בכל מקום, וכמה שנכנס גם יוצא.",
      },
    },
    {
      question: { en: "Do charges outside the surface matter?", he: "האם מטענים שמחוץ למשטח חשובים?" },
      answer: {
        en: "They matter for the field at each point of the surface, but not for the total flux. The *Q* in Gauss's law counts only the charge inside, while the *E* comes from all the charges there are.",
        he: "הם חשובים לשדה בכל נקודה על המשטח, אבל לא לשטף הכולל. ה־*Q* בחוק גאוס סופר רק את המטען שבפנים, וה־*E* בא מכל המטענים שיש.",
      },
    },
    {
      question: { en: "What if a charge lies exactly on the surface?", he: "ומה אם מטען נמצא בדיוק על המשטח?" },
      answer: {
        en: "For a point charge the question has no good answer, because the field there has no limit. Shift the surface a little. A sheet of charge that passes through the surface is no problem: count the part that is inside.",
        he: "למטען נקודתי אין לשאלה תשובה טובה, כי השדה שם גדל בלי גבול. הזיזו מעט את המשטח. יריעת מטען שחוצה את המשטח אינה בעיה: סופרים את החלק שבפנים.",
      },
    },
  ],
  related: ["flux", "divergence", "electric-field", "symmetry", "electrical-conductor", "permittivity", "charge-density", "inverse-square-law"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/6-3-applying-gausss-law",
      label: { en: "Choosing a surface for each kind of symmetry", he: "בחירת משטח לכל סוג של סימטריה" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/6-2-explaining-gausss-law",
      label: { en: "Gauss's law explained", he: "הסבר לחוק גאוס" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Part_I/Chapter_II",
      label: { en: "Maxwell's proof for a closed surface, articles 76 and 77", he: "ההוכחה של מקסוול למשטח סגור, סעיפים 76 ו־77" },
      publisher: "A Treatise on Electricity and Magnetism, 1873, via Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Faraday%27s_ice_pail_experiment",
      label: { en: "The ice-pail experiment, with Faraday's own description", he: "ניסוי דלי הקרח, עם התיאור של פאראדיי עצמו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.26.721",
      label: { en: "The test of the inverse square of 1971", he: "מבחן הריבוע ההפוך מ־1971" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://en.wikipedia.org/wiki/Coulomb%27s_law",
      label: { en: "Cavendish's unpublished work on the inverse square", he: "העבודה של קוונדיש על הריבוע ההפוך, שלא פורסמה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Divergence_theorem",
      label: { en: "Gauss and integrals over a closed surface", he: "גאוס ואינטגרלים על משטח סגור" },
      publisher: "Wikipedia",
    },
  ],
};
