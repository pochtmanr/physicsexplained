import type { TermArticle } from "./types";

export const coexistenceCurve: TermArticle = {
  seo: {
    title: { en: "Coexistence Curve: Where Two Phases Exist Together", he: "עקומת דו־קיום: היכן שתי פאזות מתקיימות יחד" },
    description: { en: "A coexistence curve joins the temperatures and pressures at which two phases, such as water and steam, stay side by side. How to read it and where it ends.", he: "עקומת דו־קיום מחברת את הטמפרטורות והלחצים שבהם שתי פאזות, כמו מים וקיטור, עומדות זו לצד זו. איך קוראים אותה והיכן היא נגמרת." },
  },
  definition: [
    {
      en: "A coexistence curve is the line on a [[term:phase-diagram|phase diagram]] along which two [[term:phase|phases]] of a substance can stand side by side. On one side of it only the first phase is stable, on the other only the second. On the line both are, in any proportion: a glass of ice and water at 0 °C stays a glass of ice and water as long as no heat goes in or out.",
      he: "עקומת דו־קיום היא הקו ב[[term:phase-diagram|דיאגרמת פאזות]] שלאורכו שתי [[term:phase|פאזות]] של חומר יכולות לעמוד זו לצד זו. מעברו האחד יציבה רק הפאזה הראשונה, ומעברו האחר רק השנייה. על הקו שתיהן יציבות, בכל יחס: כוס של קרח ומים ב־⁦0 °C⁩ נשארת כוס של קרח ומים כל עוד שום חום לא נכנס ולא יוצא.",
    },
    {
      en: "Two phases together leave little freedom. Choose the temperature, and the pressure is fixed. A closed vessel with some liquid and some vapour in it therefore moves along the curve by itself when it is heated.",
      he: "שתי פאזות יחד משאירות מעט חופש. בחרו את הטמפרטורה, והלחץ נקבע. לכן כלי סגור שיש בו מעט נוזל ומעט אדים נע מעצמו לאורך העקומה כשמחממים אותו.",
    },
    {
      scene: "SealedVesselScene",
      caption: { en: "Water sealed in a vessel follows the coexistence curve. Heat it and watch the level and the point on the map. How full the vessel was when cold decides what happens in the end: it runs dry, it fills with liquid, or the surface fades away at the critical point.", he: "מים שנאטמו בכלי נעים לאורך עקומת הדו־קיום. חממו אותם, ועקבו אחרי המפלס ואחרי הנקודה במפה. מידת המילוי של הכלי כשהיה קר קובעת מה קורה בסוף: הוא מתייבש, הוא מתמלא בנוזל, או שפני השטח דוהים ונעלמים בנקודה הקריטית." },
    },
    {
      en: "A pure substance has three such curves. The one between liquid and vapour is the [[term:vapour-pressure|vapour-pressure]] curve, the one between solid and liquid the melting curve, and the one between solid and vapour the sublimation curve. They meet at the [[term:triple-point|triple point]], where all three phases exist together.",
      he: "לחומר טהור יש שלוש עקומות כאלה. זו שבין נוזל לאדים היא עקומת [[term:vapour-pressure|לחץ האדים]], זו שבין מוצק לנוזל היא עקומת ההתכה, וזו שבין מוצק לאדים היא עקומת ההמראה. הן נפגשות ב[[term:triple-point|נקודה המשולשת]], שבה שלוש הפאזות מתקיימות יחד.",
    },
  ],
  sections: [
    {
      title: { en: "What keeps two phases in balance", he: "מה שומר על שתי פאזות בשיווי משקל" },
      blocks: [
        {
          en: "Molecules cross the border between two phases all the time. The amounts stay the same when as many cross one way as the other. In the language of thermodynamics, a molecule must have the same [[term:chemical-potential|chemical potential]] in both phases. If it is lower in one, that phase grows and the other shrinks.",
          he: "מולקולות חוצות את הגבול בין שתי פאזות כל הזמן. הכמויות נשארות קבועות כשמספר שווה חוצה בכל כיוון. בשפת התרמודינמיקה, למולקולה חייב להיות אותו [[term:chemical-potential|פוטנציאל כימי]] בשתי הפאזות. אם הוא נמוך יותר באחת מהן, הפאזה הזאת גדלה והאחרת קטנה.",
        },
        {
          en: "Temperature and pressure both change the chemical potential, and each phase answers in its own way. The curve is the set of points where the two agree. Its slope is given by the [[term:clausius-clapeyron-relation|Clausius–Clapeyron relation]], from the [[term:latent-heat|latent heat]] and the change of volume.",
          he: "גם הטמפרטורה וגם הלחץ משנים את הפוטנציאל הכימי, וכל פאזה מגיבה בדרכה. העקומה היא אוסף הנקודות שבהן השתיים מסכימות. את השיפוע שלה נותנת [[term:clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]], מתוך [[term:latent-heat|החום הכמוס]] והשינוי בנפח.",
        },
      ],
    },
    {
      title: { en: "The same curve against density", he: "אותה עקומה מול צפיפות" },
      blocks: [
        {
          en: "Pressure against temperature hides one thing: the two phases have different densities. Draw density along one axis and temperature along the other, and the line opens into a dome. One flank is the liquid, the other the vapour. This picture is also called a coexistence curve, and in studies of critical points it is usually the one that is meant.",
          he: "גרף של לחץ מול טמפרטורה מסתיר דבר אחד: לשתי הפאזות יש צפיפויות שונות. שרטטו את הצפיפות לאורך ציר אחד ואת הטמפרטורה לאורך האחר, והקו נפתח לכיפה. צלע אחת שלה היא הנוזל, והאחרת האדים. גם לתמונה הזאת קוראים עקומת דו־קיום, ובמחקרים על נקודות קריטיות בדרך כלל מתכוונים אליה.",
        },
        {
          scene: "CoexistenceDomeScene",
          caption: { en: "Against density the coexistence curve becomes a dome. Each temperature below the top has two densities, one for the liquid and one for the vapour. A sample whose mean density lies between them splits into the two.", he: "מול הצפיפות עקומת הדו־קיום נעשית כיפה. לכל טמפרטורה מתחת לראש הכיפה יש שתי צפיפויות, אחת לנוזל ואחת לאדים. דגימה שהצפיפות הממוצעת שלה נמצאת ביניהן נפרדת לשתיים." },
        },
        {
          en: "The shares can be read from the dome. A vessel with a mean density of 322 kg/m³ at 100 °C contains liquid of 958 kg/m³ and vapour of 0.60 kg/m³. For the mean to come out right, a third of the volume must be liquid. Physicists call this the lever rule.",
          he: "את החלקים אפשר לקרוא מהכיפה. כלי שהצפיפות הממוצעת בו ⁦322 kg/m³⁩ ב־⁦100 °C⁩ מכיל נוזל של ⁦958 kg/m³⁩ ואדים של ⁦0.60 kg/m³⁩. כדי שהממוצע ייצא נכון, שליש מהנפח חייב להיות נוזל. פיזיקאים קוראים לזה כלל המנוף.",
        },
      ],
    },
    {
      title: { en: "Where the curve ends", he: "היכן העקומה נגמרת" },
      blocks: [
        {
          en: "The curve between liquid and vapour stops at the [[term:critical-point|critical point]], for water at 647.096 K and 22.064 MPa. The liquid has expanded and the vapour has been squeezed until they are the same. The dome closes, the surface between them disappears and the latent heat is zero.",
          he: "העקומה שבין נוזל לאדים נעצרת ב[[term:critical-point|נקודה הקריטית]], במים ב־⁦647.096 K⁩ וב־⁦22.064 MPa⁩. הנוזל התפשט והאדים נדחסו עד שהם נעשו אותו דבר. הכיפה נסגרת, פני השטח שביניהם נעלמים והחום הכמוס הוא אפס.",
        },
        {
          en: "Near the top the dome is flatter than simple theories say. The difference between the two densities shrinks as the distance to the critical temperature raised to the power 0.326. The same number has been found for very different fluids, and for some magnets as well. The reason is the subject of the page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena and universality]].",
          he: "ליד הראש הכיפה שטוחה יותר ממה שתאוריות פשוטות אומרות. ההפרש בין שתי הצפיפויות קטן כמו המרחק מהטמפרטורה הקריטית בחזקת 0.326. אותו מספר נמצא בזורמים שונים מאוד זה מזה, וגם בכמה מגנטים. הסיבה היא הנושא של העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות ואוניברסליות]].",
        },
        {
          en: "No critical point has ever been found on a melting curve. A crystal has a regular pattern and a liquid has none, and there seems to be no gradual way from one to the other.",
          he: "על עקומת התכה מעולם לא נמצאה נקודה קריטית. לגביש יש תבנית סדורה ולנוזל אין, ונראה שאין דרך הדרגתית מאחד לשני.",
        },
      ],
    },
    {
      title: { en: "On the wrong side of the line", he: "בצד הלא נכון של הקו" },
      blocks: [
        {
          en: "Crossing the curve does not always bring the new phase at once. Clean water can stay liquid well below its freezing point, which is called [[term:supercooling|supercooling]], and it can be heated above its boiling point without a bubble. Such states last until a seed of the new phase appears. The curve says which phase is stable, not how soon it forms.",
          he: "חציית העקומה לא תמיד מביאה מיד את הפאזה החדשה. מים נקיים יכולים להישאר נוזליים הרבה מתחת לנקודת הקיפאון שלהם, מה שנקרא [[term:supercooling|קירור יתר]], ואפשר לחמם אותם מעל נקודת הרתיחה שלהם בלי אף בועה. מצבים כאלה נמשכים עד שמופיע גרעין של הפאזה החדשה. העקומה אומרת איזו פאזה יציבה, ולא כמה מהר היא נוצרת.",
        },
        {
          en: "Mixtures have coexistence curves too. Oil and water, or two metals in an alloy, separate into two parts over a range of temperature and composition. The border of that range is often called a binodal.",
          he: "גם לתערובות יש עקומות דו־קיום. שמן ומים, או שתי מתכות בסגסוגת, נפרדים לשני חלקים בתחום מסוים של טמפרטורה והרכב. לגבול של התחום הזה קוראים לעיתים קרובות בינודל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mu_1(T, P) = \\mu_2(T, P)",
      text: { en: "The condition for two phases to exist together. The chemical potential μ, the Gibbs energy per molecule, has the same value in both.", he: "התנאי לקיום משותף של שתי פאזות. לפוטנציאל הכימי μ, אנרגיית גיבס למולקולה, יש אותו ערך בשתיהן." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
      text: { en: "The slope of the curve, from the latent heat L, the temperature T in kelvin and the change of volume ΔV.", he: "השיפוע של העקומה, מתוך החום הכמוס L, הטמפרטורה T בקלווין והשינוי בנפח ΔV." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "x = \\frac{\\bar\\rho - \\rho_{\\text{vapour}}}{\\rho_{\\text{liquid}} - \\rho_{\\text{vapour}}}",
      text: { en: "The lever rule: the share x of the volume that is liquid. The bar marks the mean density of the whole sample.", he: "כלל המנוף: החלק x של הנפח שהוא נוזל. הקו שמעל האות מסמן את הצפיפות הממוצעת של כל הדגימה." },
    },
    {
      tex: "\\rho_{\\text{liquid}} - \\rho_{\\text{vapour}} \\propto (T_c - T)^{0.326}",
      text: { en: "How the two sides of the dome close near the critical temperature.", he: "איך שני צדי הכיפה נסגרים ליד הטמפרטורה הקריטית." },
      topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    },
  ],
  table: {
    title: { en: "Water and steam along the coexistence curve", he: "מים וקיטור לאורך עקומת הדו־קיום" },
    intro: { en: "From the published equations for saturated water. At each temperature liquid and vapour exist together only at the pressure in the second column.", he: "לפי המשוואות שפורסמו למים רוויים. בכל טמפרטורה נוזל ואדים מתקיימים יחד רק בלחץ שבטור השני." },
    header: [{ en: "Temperature", he: "טמפרטורה" }, { en: "Pressure", he: "לחץ" }, { en: "Density of the liquid", he: "צפיפות הנוזל" }, { en: "Density of the vapour", he: "צפיפות האדים" }, { en: "Latent heat", he: "חום כמוס" }],
    rows: [
      [{ en: "0.01 °C (triple point)", he: "⁦0.01 °C⁩ (הנקודה המשולשת)" }, "0.612 kPa", "999.8 kg/m³", "0.00485 kg/m³", "2501 kJ/kg"],
      ["50 °C", "12.4 kPa", "988 kg/m³", "0.083 kg/m³", "2382 kJ/kg"],
      ["100 °C", "101 kPa", "958 kg/m³", "0.60 kg/m³", "2257 kJ/kg"],
      ["200 °C", "1.56 MPa", "865 kg/m³", "7.86 kg/m³", "1940 kJ/kg"],
      ["300 °C", "8.59 MPa", "712 kg/m³", "46.2 kg/m³", "1405 kJ/kg"],
      ["350 °C", "16.5 MPa", "575 kg/m³", "114 kg/m³", "893 kJ/kg"],
      [{ en: "373.9 °C (critical point)", he: "⁦373.9 °C⁩ (הנקודה הקריטית)" }, "22.1 MPa", "322 kg/m³", "322 kg/m³", "0"],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "The surface that disappears", he: "פני השטח שנעלמים" },
      text: { en: "Charles Cagniard de la Tour heats liquids in sealed vessels and finds that above a certain temperature the liquid and its vapour can no longer be told apart.", he: "שארל קניאר דה לה טור מחמם נוזלים בכלים אטומים, ומוצא שמעל טמפרטורה מסוימת כבר אי אפשר להבחין בין הנוזל לאדים שלו." },
    },
    {
      year: "1834",
      title: { en: "The slope", he: "השיפוע" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] finds how the pressure of a vapour in balance with its liquid changes with temperature.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] מוצא איך הלחץ של אדים שנמצאים בשיווי משקל עם הנוזל שלהם משתנה עם הטמפרטורה." },
    },
    {
      year: "1869",
      title: { en: "The critical point", he: "הנקודה הקריטית" },
      text: { en: "[[person:thomas-andrews|Thomas Andrews]] describes the end of the curve for carbon dioxide and calls it the critical point.", he: "[[person:thomas-andrews|תומס אנדרוז]] מתאר את קצה העקומה בפחמן דו־חמצני וקורא לו הנקודה הקריטית." },
    },
    {
      year: "1875",
      title: { en: "Two phases from one equation", he: "שתי פאזות ממשוואה אחת" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] shows how to find the pressure of coexistence from the gas equation of [[person:johannes-van-der-waals|Johannes van der Waals]].", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מראה איך למצוא את לחץ הדו־קיום מתוך משוואת הגז של [[person:johannes-van-der-waals|יוהנס ואן דר ואלס]]." },
    },
    {
      year: "1886",
      title: { en: "The shape of the dome", he: "צורת הכיפה" },
      text: { en: "Louis Cailletet and Émile Mathias measure the densities of liquefied gases and their vapours. The mean of the two densities changes along an almost straight line with temperature.", he: "לואי קאייטה ואמיל מתיאס מודדים את הצפיפויות של גזים שעובו לנוזל ושל האדים שלהם. הממוצע של שתי הצפיפויות משתנה עם הטמפרטורה לאורך קו כמעט ישר." },
    },
  ],
  questions: [
    {
      question: { en: "What does a coexistence curve show?", he: "מה מראה עקומת דו־קיום?" },
      answer: { en: "Every pair of temperature and pressure at which two phases can exist side by side. Away from the curve only one of them is stable.", he: "את כל הזוגות של טמפרטורה ולחץ שבהם שתי פאזות יכולות להתקיים זו לצד זו. מחוץ לעקומה רק אחת מהן יציבה." },
    },
    {
      question: { en: "What is the difference between a coexistence curve and a phase diagram?", he: "מה ההבדל בין עקומת דו־קיום לדיאגרמת פאזות?" },
      answer: { en: "The [[term:phase-diagram|phase diagram]] is the whole map. The coexistence curves are the lines on it that divide one phase from another.", he: "[[term:phase-diagram|דיאגרמת הפאזות]] היא המפה כולה. עקומות הדו־קיום הן הקווים שבה, שמפרידים בין פאזה לפאזה." },
    },
    {
      question: { en: "Where does the coexistence curve of liquid and vapour end?", he: "היכן נגמרת עקומת הדו־קיום של נוזל ואדים?" },
      answer: { en: "At the [[term:critical-point|critical point]], where the two phases become identical. At its other end it starts from the [[term:triple-point|triple point]].", he: "ב[[term:critical-point|נקודה הקריטית]], שבה שתי הפאזות נעשות זהות. בקצה האחר שלה היא מתחילה ב[[term:triple-point|נקודה המשולשת]]." },
    },
    {
      question: { en: "Can liquid and vapour coexist at any temperature?", he: "האם נוזל ואדים יכולים להתקיים יחד בכל טמפרטורה?" },
      answer: { en: "Only between the triple point and the critical point. For water that is from 0.01 °C to 374 °C, and at each temperature at one pressure alone.", he: "רק בין הנקודה המשולשת לנקודה הקריטית. במים זה מ־⁦0.01 °C⁩ עד ⁦374 °C⁩, ובכל טמפרטורה בלחץ אחד בלבד." },
    },
    {
      question: { en: "What is a binodal?", he: "מהו בינודל?" },
      answer: { en: "Another name for a coexistence curve, used mostly for mixtures and for the picture drawn against density or composition.", he: "שם אחר לעקומת דו־קיום, שמשמש בעיקר לתערובות ולתמונה שמשורטטת מול צפיפות או מול הרכב." },
    },
  ],
  related: ["phase-diagram", "vapour-pressure", "clausius-clapeyron-relation", "critical-point", "triple-point", "phase-transition", "chemical-potential", "supercooling", "critical-exponent"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Binodal",
      label: { en: "The binodal or coexistence curve", he: "הבינודל, או עקומת הדו־קיום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation",
      label: { en: "The relation, its history and its use in meteorology", he: "המשוואה, ההיסטוריה שלה והשימוש בה במטאורולוגיה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_point_(thermodynamics)",
      label: { en: "Cagniard de la Tour and Andrews on the critical point", he: "קניאר דה לה טור ואנדרוז על הנקודה הקריטית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Maxwell_construction",
      label: { en: "Maxwell's construction of 1875", he: "הבנייה של מקסוול מ־1875" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.scielo.br/j/qn/a/C88vjGXTFgLwvt4M3V95NmL/?lang=en",
      label: { en: "The history of the rectilinear diameter law of Cailletet and Mathias", he: "תולדות חוק הקוטר הישר של קאייטה ומתיאס" },
      publisher: "Química Nova",
    },
  ],
};
