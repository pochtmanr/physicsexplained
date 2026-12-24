import type { TermArticle } from "./types";

export const dragCoefficient: TermArticle = {
  seo: {
    title: { en: "Drag Coefficient: Meaning, Formula and Typical Values", he: "מקדם הגרר: משמעות, נוסחה וערכים אופייניים" },
    description: {
      en: "The drag coefficient says how much drag a shape has for its size. Formula, values for cars, spheres and people, and the curve against Reynolds number.",
      he: "מקדם הגרר אומר כמה גרר יש לצורה ביחס לגודלה. נוסחה, ערכים למכוניות, לכדורים ולבני אדם, והעקומה מול מספר ריינולדס.",
    },
  },
  definition: [
    {
      en: "The drag coefficient $C_d$ is a number without units that says how strongly a shape resists being moved through a fluid. To find it, measure the [[term:drag|drag]] $F_d$ and divide it by $\\tfrac12\\rho A v^2$, where $\\rho$ is the density of the fluid, $A$ the area of the body seen from the front, and $v$ the speed.",
      he: "מקדם הגרר $C_d$ הוא מספר בלי יחידות, שאומר עד כמה צורה מתנגדת לתנועה דרך זורם, כלומר נוזל או גז. כדי למצוא אותו, מדדו את [[term:drag|הגרר]] $F_d$ וחלקו אותו ב־$\\tfrac12\\rho A v^2$, כאשר $\\rho$ היא צפיפות הזורם, $A$ שטח הגוף במבט מלפנים ו־$v$ המהירות.",
    },
    {
      en: "The point of dividing is that size, speed and density drop out. What remains belongs to the shape: about 1.1 for a flat disc facing the stream, 0.45 for a sphere, 0.04 for a well streamlined body. A model in a wind tunnel therefore tells you about the full-sized car.",
      he: "מחלקים כדי שהגודל, המהירות והצפיפות ייעלמו. מה שנשאר שייך לצורה: בערך 1.1 לדיסקה שטוחה שפונה אל הזרימה, 0.45 לכדור, 0.04 לגוף אווירודינמי טוב. לכן דגם במנהרת רוח מספר לכם על המכונית בגודל מלא.",
    },
    {
      en: "But not without a condition. The coefficient also depends on the [[term:reynolds-number|Reynolds number]], which compares the inertia of the fluid with its [[term:viscosity|viscosity]]. For a smooth sphere the dependence has been measured over eight powers of ten.",
      he: "אבל יש תנאי. המקדם תלוי גם ב[[term:reynolds-number|מספר ריינולדס]], שמשווה בין האינרציה של הזורם ל[[term:viscosity|צמיגות]] שלו. בכדור חלק התלות הזאת נמדדה על פני שמונה סדרי גודל.",
    },
    {
      scene: "SphereDragScene",
      caption: {
        en: "One curve holds for every smooth sphere, of any size, in any fluid. At the slow end it follows Stokes' law, the dashed line. Then it levels off, and near a Reynolds number of 300,000 it falls sharply. Pick a ball or slide along the curve.",
        he: "עקומה אחת תקפה לכל כדור חלק, בכל גודל ובכל זורם. בקצה האיטי היא הולכת לפי חוק סטוקס, הקו המקווקו. אחר כך היא מתיישרת, וליד מספר ריינולדס של 300,000 היא צונחת. בחרו כדור או החליקו לאורך העקומה.",
      },
    },
    {
      en: "The level stretch is what makes the coefficient so useful. From about 1,000 to 300,000 it stays between 0.39 and 0.50, and in that range drag simply grows with the square of the speed. Most balls in sport and most falling hailstones live there.",
      he: "הקטע הישר הוא מה שעושה את המקדם שימושי כל כך. מ־1,000 בערך ועד 300,000 הוא נשאר בין 0.39 ל־0.50, ובתחום הזה הגרר פשוט גדל עם ריבוע המהירות. שם נמצאים רוב הכדורים בספורט ורוב אבני הברד הנופלות.",
    },
  ],
  sections: [
    {
      title: { en: "Three parts of the curve", he: "שלושה חלקים בעקומה" },
      blocks: [
        {
          en: "Below a Reynolds number of about 1 the drag is purely viscous. [[term:stokes-law|Stokes' law]] holds and gives $C_d = 24/\\mathrm{Re}$. The coefficient of a cloud droplet is around 1,500. That does not mean a large force. It means that $\\tfrac12\\rho A v^2$ is a poor yardstick for this kind of flow.",
          he: "מתחת למספר ריינולדס של 1 בערך הגרר צמיגי לגמרי. [[term:stokes-law|חוק סטוקס]] תקף ונותן $C_d = 24/\\mathrm{Re}$. המקדם של טיפת ענן הוא בסביבות 1,500. אין פירוש הדבר כוח גדול. פירוש הדבר ש־$\\tfrac12\\rho A v^2$ הוא אמת מידה גרועה לזרימה מהסוג הזה.",
        },
        {
          en: "Between 1 and 1,000 viscosity and inertia both count, and neither simple law is right. At 100 the coefficient is 1.1, more than four times what Stokes' law gives and more than twice the value on the level stretch.",
          he: "בין 1 ל־1,000 גם הצמיגות וגם האינרציה חשובות, ואף אחד מהחוקים הפשוטים לא נכון. ב־100 המקדם הוא 1.1, יותר מפי ארבעה ממה שנותן חוק סטוקס ויותר מפי שניים מהערך בקטע הישר.",
        },
        {
          en: "Then, near 300,000, comes the *drag crisis*. The coefficient drops about fivefold within a narrow range of speeds. In numbers: a smooth ball of 22 cm feels about 5.1 N at 24 m/s, and only 1.4 N at 29 m/s. Going faster, it is held back less.",
          he: "ואז, ליד 300,000, מגיע *משבר הגרר*. המקדם יורד בערך פי חמישה בתחום צר של מהירויות. במספרים: על כדור חלק של ⁦22 cm⁩ פועלים כ־⁦5.1 N⁩ ב־⁦24 m/s⁩, ורק ⁦1.4 N⁩ ב־⁦29 m/s⁩. הכדור מהיר יותר, והאוויר מעכב אותו פחות.",
        },
      ],
    },
    {
      title: { en: "The crisis, and why golf balls have dimples", he: "המשבר, ולמה יש גומות בכדורי גולף" },
      blocks: [
        {
          en: "Close to the ball there is a thin layer of slowed air. As long as it flows smoothly, it breaks away near the widest part of the ball and leaves a broad wake. Once the layer turns turbulent, faster air mixes into it, it clings to the surface further round the back, and the wake becomes narrow. Gustave Eiffel met the effect in his wind tunnel in 1912, and Ludwig Prandtl explained it in 1914.",
          he: "צמוד לכדור יש שכבה דקה של אוויר שהואט. כל עוד היא זורמת חלק, היא ניתקת ליד המקום הרחב ביותר של הכדור ומשאירה שובל רחב. כשהשכבה נעשית מערבולתית, אוויר מהיר יותר מתערבב לתוכה, היא נצמדת לכדור גם בהמשך הדרך אל הגב, והשובל נעשה צר. גוסטב אייפל נתקל בתופעה במנהרת הרוח שלו ב־1912, ולודוויג פרנדטל הסביר אותה ב־1914.",
        },
        {
          en: "Roughness brings the crisis on at a lower speed. A golf ball of 42.7 mm flying at 60 m/s has a Reynolds number of about 170,000. A smooth ball of that size would still be on the high side of the drop. Its dimples make the layer turbulent early and put it on the low side, so it flies further than a smooth one would.",
          he: "חספוס מקדים את המשבר למהירות נמוכה יותר. לכדור גולף של ⁦42.7 mm⁩ שעף ב־⁦60 m/s⁩ יש מספר ריינולדס של כ־170,000. כדור חלק באותו גודל עדיין היה בצד הגבוה של הצניחה. הגומות הופכות את השכבה למערבולתית מוקדם ומעבירות את הכדור לצד הנמוך, ולכן הוא עף רחוק יותר מכדור חלק.",
        },
        {
          en: "Measured values in the crisis scatter widely, because the smallest roughness and any unsteadiness of the stream move it.",
          he: "הערכים שנמדדים במשבר מפוזרים מאוד, כי החספוס הקטן ביותר וכל אי־יציבות בזרימה מזיזים אותו.",
        },
      ],
    },
    {
      title: { en: "Shape is mostly about the rear", he: "הצורה היא בעיקר עניין של הגב" },
      blocks: [
        {
          en: "People expect a sharp nose to matter most. In air at ordinary speeds the back matters more, because that is where the flow breaks away.",
          he: "אנשים מצפים שהכי חשוב יהיה אף חד. באוויר, במהירויות רגילות, הגב חשוב יותר, כי שם הזרימה ניתקת.",
        },
        {
          scene: "DragShapesScene",
          caption: {
            en: "Five bodies of the same width, and more than thirtyfold between them. The bars show the force of the same wind on each. The small disc drawn in front of the chosen body has the same drag as the body itself.",
            he: "חמישה גופים באותו רוחב, והבדל של יותר מפי שלושים ביניהם. העמודות מראות את הכוח שאותה רוח מפעילה על כל אחד. לדיסקה הקטנה שמצוירת לפני הגוף הנבחר יש אותו גרר כמו לגוף עצמו.",
          },
        },
        {
          en: "A dome facing the wind has almost the coefficient of a full sphere. A long tail in place of the sphere's back half cuts the drag by a factor of ten. A thin wire is worse than it looks for the same reason: it is round, and has no tail.",
          he: "לכיפה שפונה אל הרוח יש כמעט אותו מקדם כמו לכדור שלם. זנב ארוך במקום החצי האחורי של הכדור מקטין את הגרר פי עשרה. תיל דק גרוע ממה שהוא נראה מאותה סיבה: הוא עגול, ואין לו זנב.",
        },
      ],
    },
    {
      title: { en: "Reading a published value", he: "איך קוראים ערך שפורסם" },
      blocks: [
        {
          en: "Always ask which area was used. For cars, balls and people it is the frontal area. For wings it is the area of the wing seen from above, which is much larger, so the coefficient looks tiny. Two coefficients can be compared only if the areas are defined in the same way.",
          he: "תמיד שאלו באיזה שטח השתמשו. במכוניות, בכדורים ובבני אדם זה שטח החזית. בכנפיים זה שטח הכנף במבט מלמעלה, שהוא גדול הרבה יותר, ולכן המקדם נראה זעיר. אפשר להשוות בין שני מקדמים רק אם השטחים מוגדרים באותה דרך.",
        },
        {
          en: "What counts in the end is the product $C_d A$, the drag area. A tall van and a low sports car can have the same coefficient, and the van still needs more power, because it is bigger. For cyclists only the product is usually given, since the frontal area of a person is hard to measure.",
          he: "מה שקובע בסופו של דבר הוא המכפלה $C_d A$, שטח הגרר. לרכב מסחרי גבוה ולמכונית ספורט נמוכה יכול להיות אותו מקדם, ובכל זאת הרכב המסחרי צריך יותר הספק, כי הוא גדול יותר. לרוכבי אופניים נותנים בדרך כלל רק את המכפלה, כי קשה למדוד את שטח החזית של אדם.",
        },
        {
          en: "The topic page [[/classical-mechanics/friction-and-drag|friction and drag]] uses the coefficient to find how fast things fall.",
          he: "דף הנושא [[/classical-mechanics/friction-and-drag|חיכוך וגרר]] משתמש במקדם כדי למצוא באיזו מהירות גופים נופלים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "C_d = \\dfrac{2F_d}{\\rho A v^2}",
      text: {
        en: "The definition: measured drag over half the density times area times speed squared.",
        he: "ההגדרה: הגרר שנמדד, חלקי חצי הצפיפות כפול השטח כפול ריבוע המהירות.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "F_d = \\tfrac12\\,\\rho\\,C_d A\\,v^2",
      text: { en: "The same relation used the other way, to predict the drag.", he: "אותו קשר בכיוון ההפוך, כדי לחזות את הגרר." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "C_d = \\dfrac{24}{\\mathrm{Re}}",
      text: { en: "A sphere at small Reynolds number, which is Stokes' law.", he: "כדור במספר ריינולדס קטן, כלומר חוק סטוקס." },
    },
    {
      tex: "\\mathrm{Re} = \\dfrac{\\rho v L}{\\eta}",
      text: { en: "The Reynolds number; for a sphere the length $L$ is the diameter.", he: "מספר ריינולדס; לכדור האורך $L$ הוא הקוטר." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
  ],
  table: {
    title: { en: "Typical drag coefficients", he: "מקדמי גרר אופייניים" },
    intro: {
      en: "On frontal area, for flow fast enough for the value to be steady. From the Engineering ToolBox and Wikipedia; the sphere past its crisis from the curve above.",
      he: "לפי שטח החזית, בזרימה מהירה מספיק כדי שהערך יהיה יציב. מתוך Engineering ToolBox וויקיפדיה; הכדור שאחרי המשבר לפי העקומה שלמעלה.",
    },
    header: [
      { en: "Body", he: "הגוף" },
      { en: "Drag coefficient", he: "מקדם הגרר" },
    ],
    rows: [
      [
        { en: "Streamlined body", he: "גוף אווירודינמי" },
        "0.04",
      ],
      [
        { en: "Smooth sphere, past the drag crisis", he: "כדור חלק, אחרי משבר הגרר" },
        "0.07–0.11",
      ],
      [
        { en: "Modern car", he: "מכונית מודרנית" },
        "0.25–0.3",
      ],
      [
        { en: "Sphere", he: "כדור" },
        "0.45",
      ],
      [
        { en: "Cube, face to the wind", he: "קובייה, פאה מול הרוח" },
        "0.8",
      ],
      [
        { en: "Racing cyclist", he: "רוכב אופניים במרוץ" },
        "0.88",
      ],
      [
        { en: "Articulated lorry", he: "משאית סמיטריילר" },
        "0.96",
      ],
      [
        { en: "Person standing", he: "אדם עומד" },
        "1.0–1.3",
      ],
      [
        { en: "Flat disc, face to the wind", he: "דיסקה שטוחה, מול הרוח" },
        "1.1",
      ],
      [
        { en: "Open cup facing the wind", he: "גביע פתוח מול הרוח" },
        "1.42",
      ],
      [
        { en: "Eiffel Tower", he: "מגדל אייפל" },
        "1.8–2.0",
      ],
    ],
  },
  timeline: [
    {
      year: "1710",
      title: { en: "Glass globes in St Paul's", he: "כדורי זכוכית בסנט פול" },
      text: {
        en: "[[person:isaac-newton|Newton]] has globes dropped inside the cathedral and compares their fall with his law of resistance, which grows with area, density and the square of the speed.",
        he: "[[person:isaac-newton|ניוטון]] מורה להפיל כדורים בתוך הקתדרלה, ומשווה את הנפילה שלהם לחוק ההתנגדות שלו, שגדלה עם השטח, עם הצפיפות ועם ריבוע המהירות.",
      },
    },
    {
      year: "1850",
      title: { en: "The slow end of the curve", he: "הקצה האיטי של העקומה" },
      text: {
        en: "[[person:george-gabriel-stokes|George Gabriel Stokes]] calculates the drag of a sphere in slow, viscous flow.",
        he: "[[person:george-gabriel-stokes|ג׳ורג׳ גבריאל סטוקס]] מחשב את הגרר על כדור בזרימה איטית וצמיגית.",
      },
    },
    {
      year: "1883",
      title: { en: "The Reynolds number", he: "מספר ריינולדס" },
      text: {
        en: "[[person:osborne-reynolds|Osborne Reynolds]] shows that density, speed, size and viscosity act on a flow through one combination.",
        he: "[[person:osborne-reynolds|אוסבורן ריינולדס]] מראה שהצפיפות, המהירות, הגודל והצמיגות משפיעים על הזרימה דרך צירוף אחד.",
      },
    },
    {
      year: "1912",
      title: { en: "Eiffel's puzzle", he: "החידה של אייפל" },
      text: {
        en: "In the wind tunnel he built after his retirement, Gustave Eiffel finds that the drag of a sphere can drop as the wind gets stronger.",
        he: "במנהרת הרוח שבנה אחרי שפרש, מגלה גוסטב אייפל שהגרר על כדור יכול לרדת כשהרוח מתחזקת.",
      },
    },
    {
      year: "1914",
      title: { en: "Prandtl's answer", he: "התשובה של פרנדטל" },
      text: {
        en: "Ludwig Prandtl traces the drop to the thin layer next to the surface, which turns turbulent and lets go later.",
        he: "לודוויג פרנדטל מוצא את סיבת הירידה בשכבה הדקה שצמודה למשטח הכדור: היא נעשית מערבולתית ומרפה מאוחר יותר.",
      },
    },
    {
      year: "1978",
      title: { en: "The standard curve", he: "העקומה המקובלת" },
      text: {
        en: "Roland Clift, John Grace and Martin Weber publish the set of formulas for a sphere that the figure here uses.",
        he: "רולנד קליפט, ג׳ון גרייס ומרטין ובר מפרסמים את מערכת הנוסחאות לכדור שבה משתמש האיור כאן.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a good drag coefficient?", he: "מהו מקדם גרר טוב?" },
      answer: {
        en: "The lower the better, if you want speed. A modern car has 0.25 to 0.3, a streamlined body about 0.04. A parachute needs a high one, above 1.",
        he: "ככל שהוא נמוך יותר, כך טוב יותר, אם רוצים מהירות. למכונית מודרנית יש 0.25 עד 0.3, לגוף אווירודינמי בערך 0.04. מצנח צריך מקדם גבוה, מעל 1.",
      },
    },
    {
      question: { en: "Does the drag coefficient have units?", he: "האם למקדם הגרר יש יחידות?" },
      answer: {
        en: "No. It is a force divided by a force: the drag over the pressure of the oncoming air times the area.",
        he: "לא. הוא כוח חלקי כוח: הגרר חלקי הלחץ של האוויר הבא מולו כפול השטח.",
      },
    },
    {
      question: { en: "Can the drag coefficient be greater than 1?", he: "האם מקדם הגרר יכול להיות גדול מ־1?" },
      answer: {
        en: "Yes. A flat disc has 1.1 and an open cup 1.42. The air is pushed aside over a wider path than the body itself, and the low pressure behind it pulls as well.",
        he: "כן. לדיסקה שטוחה יש 1.1 ולגביע פתוח 1.42. האוויר נדחק הצידה במסלול רחב יותר מהגוף עצמו, והלחץ הנמוך שמאחוריו גם מושך.",
      },
    },
    {
      question: { en: "Does the drag coefficient change with speed?", he: "האם מקדם הגרר משתנה עם המהירות?" },
      answer: {
        en: "Yes, through the Reynolds number. For blunt bodies with sharp edges it hardly changes over a wide range. For smooth round ones it falls sharply at the drag crisis.",
        he: "כן, דרך מספר ריינולדס. בגופים קהים עם קצוות חדים הוא כמעט לא משתנה בתחום רחב. בגופים חלקים ועגולים הוא צונח במשבר הגרר.",
      },
    },
  ],
  related: ["drag", "reynolds-number", "terminal-velocity", "stokes-law", "turbulence", "viscosity"],
  links: [
    {
      url: "https://www.engineeringtoolbox.com/drag-coefficient-d_627.html",
      label: { en: "Drag coefficients of common bodies", he: "מקדמי גרר של גופים נפוצים" },
      publisher: "Engineering ToolBox",
    },
    {
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/shape-effects-on-drag/",
      label: { en: "Shape effects on drag", he: "השפעת הצורה על הגרר" },
      publisher: "NASA Glenn Research Center",
    },
    {
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/",
      label: { en: "Drag of a sphere, with the dimples of the golf ball", he: "הגרר על כדור, עם הגומות של כדור הגולף" },
      publisher: "NASA Glenn Research Center",
    },
    {
      url: "https://fluids.readthedocs.io/_modules/fluids/drag.html",
      label: { en: "Formulas for the drag of a sphere, with those of Clift, Grace and Weber", he: "נוסחאות לגרר על כדור, ובהן אלה של קליפט, גרייס וובר" },
      publisher: "fluids documentation",
    },
    {
      url: "https://en.wikipedia.org/wiki/Drag_crisis",
      label: { en: "Drag crisis: Eiffel's measurements and Prandtl's explanation", he: "משבר הגרר: המדידות של אייפל וההסבר של פרנדטל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ntrs.nasa.gov/api/citations/19930091250/downloads/19930091250.pdf",
      label: { en: "The resistance of spheres in wind tunnels and in air (1924)", he: "ההתנגדות לכדורים במנהרות רוח ובאוויר (1924)" },
      publisher: "NACA, Report 185",
    },
    {
      url: "https://en.wikipedia.org/wiki/Drag_coefficient",
      label: { en: "Drag coefficient, with tables and reference areas", he: "מקדם הגרר, עם טבלאות ושטחי ייחוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Automobile_drag_coefficient",
      label: { en: "Drag coefficients of cars", he: "מקדמי גרר של מכוניות" },
      publisher: "Wikipedia",
    },
  ],
};
