import type { TermArticle } from "./types";

export const phaseDiagram: TermArticle = {
  seo: {
    title: { en: "Phase Diagram: How to Read the Map of Solid, Liquid, Gas", he: "דיאגרמת פאזות: איך קוראים את המפה של מוצק, נוזל וגז" },
    description: {
      en: "A phase diagram is a map of pressure against temperature showing where a substance is solid, liquid or gas. Its lines, triple point and critical point.",
      he: "דיאגרמת פאזות היא מפה של לחץ מול טמפרטורה שמראה היכן חומר הוא מוצק, נוזל או גז. הקווים שלה, הנקודה המשולשת והנקודה הקריטית.",
    },
  },
  definition: [
    {
      en: "A phase diagram is a map that shows which [[term:phase|phase]] of a substance is stable at each [[term:temperature|temperature]] and [[term:pressure|pressure]]. In its most common form temperature runs along one axis and pressure along the other. Three lines divide the map into solid, liquid and vapour.",
      he: "דיאגרמת פאזות היא מפה שמראה איזו [[term:phase|פאזה]] של חומר יציבה בכל [[term:temperature|טמפרטורה]] ובכל [[term:pressure|לחץ]]. בצורה הנפוצה שלה הטמפרטורה נמדדת לאורך ציר אחד והלחץ לאורך השני. שלושה קווים מחלקים את המפה למוצק, לנוזל ולאדים.",
    },
    {
      en: "Reading it takes two steps. Find the point for the temperature and pressure you have: the region it lies in is the phase. Then move the point. Wherever it crosses a line, the substance goes through a [[term:phase-transition|phase transition]], and on the line itself the two phases on either side exist together.",
      he: "קוראים אותה בשני צעדים. מצאו את הנקודה של הטמפרטורה והלחץ שלכם: האזור שהיא נמצאת בו הוא הפאזה. אחר כך הזיזו את הנקודה. בכל מקום שהיא חוצה קו החומר עובר [[term:phase-transition|מעבר פאזה]], ועל הקו עצמו שתי הפאזות שמשני צדדיו קיימות יחד.",
    },
    {
      scene: "PhaseDiagramScene",
      caption: {
        en: "The phase diagram of water and of carbon dioxide. Move the point with the two sliders and read which phase is stable there, and where melting and boiling happen at that pressure. A second view enlarges the melting line. The lines are published fits to measurements.",
        he: "דיאגרמת הפאזות של מים ושל פחמן דו־חמצני. הזיזו את הנקודה בשני המחוונים וקראו איזו פאזה יציבה שם, והיכן קורות ההתכה והרתיחה בלחץ הזה. תצוגה שנייה מגדילה את קו ההתכה. הקווים הם התאמות שפורסמו למדידות.",
      },
    },
    {
      en: "On the whole map the pressure axis is logarithmic, each gridline ten times the one below, because the interesting pressures run from a few pascals to hundreds of millions. One atmosphere is a line across the middle. Follow it for water and you meet the melting line at 0 °C and the boiling line at 100 °C.",
      he: "במפה השלמה ציר הלחץ לוגריתמי, וכל קו רשת הוא פי עשרה מהקו שמתחתיו, כי הלחצים המעניינים נעים מפסקלים אחדים עד מאות מיליונים. אטמוספרה אחת היא קו שחוצה את האמצע. עקבו אחריו במים ותפגשו את קו ההתכה ב־⁦0 °C⁩ ואת קו הרתיחה ב־⁦100 °C⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Three lines and two special points", he: "שלושה קווים ושתי נקודות מיוחדות" },
      blocks: [
        {
          en: "The line between liquid and vapour is the [[term:vapour-pressure|vapour-pressure]] curve. It says at what temperature the liquid boils under each pressure: 69 °C at 30 kPa, 100 °C at one atmosphere, 120 °C at 200 kPa, inside a pressure cooker. The line between solid and vapour is the sublimation curve. The line between solid and liquid is the melting curve, and it is nearly vertical: pressure moves a melting point very little.",
          he: "הקו שבין הנוזל לאדים הוא עקומת [[term:vapour-pressure|לחץ האדים]]. היא אומרת באיזו טמפרטורה הנוזל רותח בכל לחץ: ⁦69 °C⁩ ב־⁦30 kPa⁩, ‏⁦100 °C⁩ באטמוספרה אחת, ⁦120 °C⁩ ב־⁦200 kPa⁩, בתוך סיר לחץ. הקו שבין המוצק לאדים הוא עקומת ההמראה. הקו שבין המוצק לנוזל הוא עקומת ההתכה, והוא כמעט אנכי: הלחץ מזיז את נקודת ההתכה מעט מאוד.",
        },
        {
          en: "The three lines meet at the [[term:triple-point|triple point]], the one temperature and pressure at which all three phases exist together. For water it is 273.16 K (0.01 °C) and 611.657 Pa. Below that pressure there is no liquid water at any temperature, and ice turns straight into vapour.",
          he: "שלושת הקווים נפגשים ב[[term:triple-point|נקודה המשולשת]], הטמפרטורה והלחץ היחידים ששלוש הפאזות קיימות בהם יחד. במים היא ⁦273.16 K⁩ (⁦0.01 °C⁩) ו־⁦611.657 Pa⁩. מתחת ללחץ הזה אין מים נוזליים בשום טמפרטורה, וקרח הופך ישר לאדים.",
        },
        {
          en: "The vapour-pressure curve does not go on for ever. It ends at the [[term:critical-point|critical point]], for water 647.1 K (374 °C) and 22.06 MPa. Beyond it liquid and vapour are one *supercritical fluid*, and nothing boils. Because the line has an end, a path can lead round it, from liquid to gas, without ever crossing a transition.",
          he: "עקומת לחץ האדים אינה נמשכת לנצח. היא מסתיימת ב[[term:critical-point|נקודה הקריטית]], במים ⁦647.1 K⁩ (⁦374 °C⁩) ו־⁦22.06 MPa⁩. מעבר לה הנוזל והאדים הם *זורם על־קריטי* אחד, ושום דבר אינו רותח. מכיוון שלקו יש סוף, אפשר לעקוף אותו ולעבור מנוזל לגז בלי לחצות אף מעבר.",
        },
      ],
    },
    {
      title: { en: "A journey across the map", he: "מסע על פני המפה" },
      blocks: [
        {
          en: "Heating a substance at constant pressure moves its point straight across the map, in the direction of rising temperature. For water at one atmosphere the journey starts in the solid region, crosses the melting line, runs through the liquid and crosses the boiling line into vapour. Plotted against the heat supplied, the same journey is the heating curve. The point waits at each line while the [[term:latent-heat|latent heat]] is paid.",
          he: "חימום של חומר בלחץ קבוע מזיז את הנקודה שלו בקו ישר על פני המפה, בכיוון שבו הטמפרטורה עולה. במים באטמוספרה אחת המסע מתחיל באזור המוצק, חוצה את קו ההתכה, עובר דרך הנוזל וחוצה את קו הרתיחה אל האדים. אם משרטטים אותו מסע מול החום שסופק, מתקבלת עקומת החימום. הנקודה ממתינה בכל קו בזמן שהמים קולטים את ה[[term:latent-heat|חום הכמוס]].",
        },
        {
          scene: "HeatingCurveScene",
          caption: {
            en: "A journey across the map at one atmosphere, for water. A heater takes ice at −20 °C to steam at 130 °C. Each flat leg is the point standing on a line of the phase diagram, at 0 °C and at 100 °C, while one phase turns into the other.",
            he: "מסע על פני המפה באטמוספרה אחת, במים. גוף חימום מביא קרח מ־⁦−20 °C⁩ לקיטור ב־⁦130 °C⁩. בכל קטע אופקי הנקודה עומדת על קו של דיאגרמת הפאזות, ב־⁦0 °C⁩ וב־⁦100 °C⁩, בזמן שפאזה אחת הופכת לאחרת.",
          },
        },
        {
          en: "At another pressure the journey is different. Carbon dioxide has its triple point at 5.185 bar, above atmospheric pressure. At one atmosphere its journey never enters the liquid region: solid carbon dioxide, dry ice, crosses the sublimation curve at −78.5 °C and becomes gas. A block of it in a room shrinks without ever leaving a puddle.",
          he: "בלחץ אחר המסע שונה. הנקודה המשולשת של פחמן דו־חמצני נמצאת ב־⁦5.185 bar⁩, מעל הלחץ האטמוספרי. באטמוספרה אחת המסע שלו אינו נכנס כלל לאזור הנוזל: פחמן דו־חמצני מוצק, קרח יבש, חוצה את עקומת ההמראה ב־⁦−78.5 °C⁩ והופך לגז. גוש שלו בחדר הולך וקטן בלי להשאיר שום שלולית.",
        },
        {
          en: "Water does the same wherever the pressure is below 611.657 Pa. The surface of Mars is close to that border. The mean pressure there is 636 Pa, and it ranges from about 400 to 870 Pa with the season, so liquid water is at best barely possible there.",
          he: "גם מים מתנהגים כך בכל מקום שהלחץ נמוך מ־⁦611.657 Pa⁩. פני השטח של מאדים קרובים לגבול הזה. הלחץ הממוצע שם הוא ⁦636 Pa⁩, והוא נע בערך בין 400 ל־⁦870 Pa⁩ לפי העונה, ולכן מים נוזליים אפשריים שם בקושי, אם בכלל.",
        },
      ],
    },
    {
      title: { en: "Why water's melting line leans backwards", he: "למה קו ההתכה של מים נוטה לאחור" },
      blocks: [
        {
          en: "For carbon dioxide, as for almost every substance, the melting curve leans towards higher temperature: squeeze the liquid and it freezes. For water it leans the other way. Near 0 °C it takes 13.5 MPa to lower the melting point by one kelvin, and under 200 MPa ice melts at −21 °C.",
          he: "בפחמן דו־חמצני, כמו כמעט בכל חומר, עקומת ההתכה נוטה אל טמפרטורה גבוהה יותר: דחסו את הנוזל והוא קופא. במים היא נוטה לכיוון ההפוך. ליד ⁦0 °C⁩ דרושים ⁦13.5 MPa⁩ כדי להוריד את נקודת ההתכה בקלווין אחד, ותחת ⁦200 MPa⁩ קרח ניתך ב־⁦−21 °C⁩.",
        },
        {
          en: "The slope of any line on the map is fixed by the [[term:clausius-clapeyron-relation|Clausius–Clapeyron relation]], $dP/dT = L/(T\\,\\Delta V)$. Here $L$ is the latent heat and $\\Delta V$ the change of volume in crossing the line. Ice is less dense than water, so melting makes the volume smaller, $\\Delta V$ is negative, and so is the slope. Our [[/thermodynamics/the-clausius-clapeyron-relation|topic on the relation]] derives it.",
          he: "את השיפוע של כל קו במפה קובעת [[term:clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]], $dP/dT = L/(T\\,\\Delta V)$. כאן $L$ הוא החום הכמוס ו־$\\Delta V$ הוא שינוי הנפח בחציית הקו. קרח צפוף פחות ממים, ולכן ההתכה מקטינה את הנפח, $\\Delta V$ שלילי, וכך גם השיפוע. [[/thermodynamics/the-clausius-clapeyron-relation|העמוד על המשוואה]] גוזר אותה.",
        },
        {
          en: "This lean is often given as the reason ice is slippery. It is not. Ice is slippery because its surface carries a thin liquid-like layer well below 0 °C, an effect called [[term:premelting|premelting]], and because friction warms it. How much each contributes is still being studied.",
          he: "לעיתים קרובות אומרים שהנטייה הזאת היא הסיבה לכך שקרח חלקלק. זה לא נכון. קרח חלקלק מפני שעל פני השטח שלו יש שכבה דקה דמוית נוזל גם הרבה מתחת ל־⁦0 °C⁩, אפקט שנקרא [[term:premelting|קדם־התכה]], ומפני שהחיכוך מחמם אותו. כמה תורם כל אחד מהם עדיין נחקר.",
        },
      ],
    },
    {
      title: { en: "How many phases at once", he: "כמה פאזות בבת אחת" },
      blocks: [
        {
          en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] gave the rule behind the shape of the map. For a pure substance with $P$ phases present, the number of quantities still free to choose is $F = 3 - P$. One phase leaves two, temperature and pressure: a region. Two phases leave one: a line, where choosing the temperature fixes the pressure. Three phases leave none: a single point.",
          he: "[[person:josiah-willard-gibbs|ג׳וזיה וילארד גיבס]] נתן את הכלל שמאחורי צורת המפה. בחומר טהור שיש בו $P$ פאזות, מספר הגדלים שעוד אפשר לבחור בחופשיות הוא $F = 3 - P$. פאזה אחת משאירה שניים, טמפרטורה ולחץ: אזור. שתי פאזות משאירות אחד: קו, שבו בחירת הטמפרטורה קובעת את הלחץ. שלוש פאזות אינן משאירות אף אחד: נקודה יחידה.",
        },
        {
          en: "Four phases would leave fewer than none, so four phases of one pure substance are never found together in balance. A substance can have several triple points, though, each with a different trio.",
          he: "ארבע פאזות היו משאירות פחות מאפס, ולכן ארבע פאזות של חומר טהור אחד לעולם אינן נמצאות יחד בשיווי משקל. אבל לחומר יכולות להיות כמה נקודות משולשות, ולכל אחת שלישייה אחרת.",
        },
      ],
    },
    {
      title: { en: "Beyond the simple map", he: "מעבר למפה הפשוטה" },
      blocks: [
        {
          en: "The diagram in the figure stops at 200 MPa because above that water has other kinds of ice. Ordinary ice, ice III and liquid water meet at a triple point of their own, at 209 MPa and 251 K. More than twenty crystal forms of ice have been reported, and at 2500 MPa water is a solid, ice VII, at room temperature.",
          he: "הדיאגרמה שבאיור נעצרת ב־⁦200 MPa⁩, כי מעל הלחץ הזה יש למים סוגים אחרים של קרח. קרח רגיל, קרח III ומים נוזליים נפגשים בנקודה משולשת משלהם, ב־⁦209 MPa⁩ ו־⁦251 K⁩. דווח על יותר מעשרים צורות גביש של קרח, וב־⁦2500 MPa⁩ מים הם מוצק, קרח VII, בטמפרטורת החדר.",
        },
        {
          en: "Helium has a map with no ordinary triple point. Its liquid never freezes at atmospheric pressure, however cold; it has to be squeezed with about 25 atmospheres. So the solid and the gas never share a line.",
          he: "להליום יש מפה בלי נקודה משולשת רגילה. הנוזל שלו אינו קופא לעולם בלחץ אטמוספרי, קר ככל שיהיה; צריך לדחוס אותו ב־25 אטמוספרות בערך. לכן למוצק ולגז אין אף פעם קו משותף.",
        },
        {
          en: "A phase diagram shows only stable phases. [[term:supercooling|Supercooled]] water, liquid below its freezing point, is not on it. Other axes give other maps of the same kind: pressure against volume, where the region in which liquid and vapour exist together shows as an area and not a line, and temperature against composition for alloys and mixtures, such as iron with carbon.",
          he: "דיאגרמת פאזות מראה רק פאזות יציבות. מים ב[[term:supercooling|קירור יתר]], נוזל מתחת לנקודת הקיפאון שלו, אינם מופיעים בה. צירים אחרים נותנים מפות אחרות מאותו סוג: לחץ מול נפח, שבה האזור שנוזל ואדים קיימים בו יחד נראה כשטח ולא כקו, וטמפרטורה מול הרכב לסגסוגות ולתערובות, כמו ברזל עם פחמן.",
        },
        {
          en: "How the map of water was measured and what its lines cost in heat is told on the page about [[/thermodynamics/phase-changes-and-latent-heat|phase changes and latent heat]].",
          he: "איך מדדו את המפה של המים וכמה חום עולה לחצות את הקווים שלה, מסופר בעמוד על [[/thermodynamics/phase-changes-and-latent-heat|מעברי פאזה וחום כמוס]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
      text: {
        en: "The slope of a line on the map. L is the latent heat of the transition, T the temperature in kelvin and ΔV the change of volume. For melting ice ΔV is negative, so the line leans backwards.",
        he: "השיפוע של קו במפה. L הוא החום הכמוס של המעבר, T הטמפרטורה בקלווין ו־ΔV שינוי הנפח. בהתכה של קרח ΔV שלילי, ולכן הקו נוטה לאחור.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "F = C - P + 2",
      text: {
        en: "Gibbs's phase rule. With C separate substances and P phases present, F quantities such as temperature and pressure can still be chosen freely.",
        he: "כלל הפאזות של גיבס. כשיש C חומרים נפרדים ו־P פאזות, עדיין אפשר לבחור בחופשיות F גדלים, כמו טמפרטורה ולחץ.",
      },
    },
    {
      tex: "F = 3 - P",
      text: {
        en: "The rule for one pure substance. One phase: a region of the map. Two phases: a line. Three phases: a point.",
        he: "הכלל לחומר טהור אחד. פאזה אחת: אזור במפה. שתי פאזות: קו. שלוש פאזות: נקודה.",
      },
    },
  ],
  table: {
    title: { en: "Melting and boiling points of water at different pressures", he: "נקודות ההתכה והרתיחה של מים בלחצים שונים" },
    intro: {
      en: "Read from the lines of the diagram, for pure water and ordinary ice. Above the critical pressure there is no boiling.",
      he: "הערכים נקראו מקווי הדיאגרמה, למים טהורים ולקרח רגיל. מעל הלחץ הקריטי אין רתיחה.",
    },
    header: [
      { en: "Pressure", he: "לחץ" },
      { en: "Ice melts at", he: "קרח ניתך ב־" },
      { en: "Water boils at", he: "מים רותחים ב־" },
    ],
    rows: [
      [{ en: "611.657 Pa (triple point)", he: "⁦611.657 Pa⁩ (הנקודה המשולשת)" }, "0.01 °C", "0.01 °C"],
      ["10 kPa", "0.01 °C", "45.8 °C"],
      ["30 kPa", "0.01 °C", "69.1 °C"],
      ["70 kPa", "0.00 °C", "89.9 °C"],
      [{ en: "101.325 kPa (1 atm)", he: "⁦101.325 kPa (1 atm)⁩" }, "0.00 °C", "100.0 °C"],
      ["200 kPa", "0.00 °C", "120.2 °C"],
      ["1 MPa", "−0.06 °C", "179.9 °C"],
      ["10 MPa", "−0.75 °C", "311.0 °C"],
      [{ en: "22.064 MPa (critical pressure)", he: "⁦22.064 MPa⁩ (הלחץ הקריטי)" }, "−1.7 °C", "373.9 °C"],
      ["100 MPa", "−8.9 °C", "—"],
      ["200 MPa", "−20.8 °C", "—"],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "The line has an end", he: "לקו יש סוף" },
      text: {
        en: "Charles Cagniard de la Tour discovers that above a certain temperature a liquid and its vapour cannot be told apart.",
        he: "שארל קאניאר דה לה טור מגלה שמעל טמפרטורה מסוימת אי אפשר להבדיל בין נוזל לאדים שלו.",
      },
    },
    {
      year: "1869",
      title: { en: "The critical point", he: "הנקודה הקריטית" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] gives the end of the liquid–vapour line its name in a lecture on the continuity of the gaseous and liquid states.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] נותן שם לקצה של הקו שבין הנוזל לאדים, בהרצאה על הרציפות בין המצב הגזי למצב הנוזלי.",
      },
    },
    {
      year: "1871",
      title: { en: "The triple point", he: "הנקודה המשולשת" },
      text: {
        en: "James Thomson, brother of [[person:lord-kelvin|Lord Kelvin]], calls the meeting place of the three curves *the triple point*.",
        he: "ג׳יימס תומסון, אחיו של [[person:lord-kelvin|לורד קלווין]], קורא למקום המפגש של שלוש העקומות *הנקודה המשולשת*.",
      },
    },
    {
      year: "1875–1878",
      title: { en: "The phase rule", he: "כלל הפאזות" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] derives the rule that fixes how many phases can exist together, in *On the Equilibrium of Heterogeneous Substances*.",
        he: "[[person:josiah-willard-gibbs|ג׳וזיה וילארד גיבס]] מפתח את הכלל שקובע כמה פאזות יכולות להתקיים יחד, ב־*On the Equilibrium of Heterogeneous Substances*.",
      },
    },
    {
      year: "1900",
      title: { en: "New kinds of ice", he: "סוגים חדשים של קרח" },
      text: {
        en: "Gustav Tammann describes ice II and ice III, crystal forms that exist only under high pressure. The map of water gains new regions.",
        he: "גוסטב טמן מתאר את קרח II ואת קרח III, צורות גביש שקיימות רק בלחץ גבוה. במפה של המים נוספים אזורים חדשים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you read a phase diagram?", he: "איך קוראים דיאגרמת פאזות?" },
      answer: {
        en: "Find the point for your temperature and pressure. The region it is in gives the phase. A point on a line means two phases together; the point where three lines meet is the [[term:triple-point|triple point]].",
        he: "מצאו את הנקודה של הטמפרטורה והלחץ שלכם. האזור שהיא נמצאת בו נותן את הפאזה. נקודה על קו פירושה שתי פאזות יחד; הנקודה ששלושה קווים נפגשים בה היא [[term:triple-point|הנקודה המשולשת]].",
      },
    },
    {
      question: { en: "What do the lines on a phase diagram mean?", he: "מה המשמעות של הקווים בדיאגרמת פאזות?" },
      answer: {
        en: "Each line is a set of temperatures and pressures at which two phases are in balance: the melting curve, the vapour-pressure curve and the sublimation curve. Crossing one is a [[term:phase-transition|phase transition]].",
        he: "כל קו הוא אוסף של טמפרטורות ולחצים ששתי פאזות נמצאות בהם בשיווי משקל: עקומת ההתכה, עקומת לחץ האדים ועקומת ההמראה. חצייה של קו היא [[term:phase-transition|מעבר פאזה]].",
      },
    },
    {
      question: { en: "Why is the phase diagram of water unusual?", he: "למה דיאגרמת הפאזות של מים יוצאת דופן?" },
      answer: {
        en: "Its melting line leans towards lower temperature, because ice is less dense than water. Pressing on ice lowers its melting point, by 1 K for every 13.5 MPa near 0 °C.",
        he: "קו ההתכה שלה נוטה אל טמפרטורה נמוכה יותר, כי קרח צפוף פחות ממים. לחץ על קרח מוריד את נקודת ההתכה שלו, ב־⁦1 K⁩ לכל ⁦13.5 MPa⁩ ליד ⁦0 °C⁩.",
      },
    },
    {
      question: { en: "Why does dry ice not melt?", he: "למה קרח יבש אינו נעשה נוזל?" },
      answer: {
        en: "Liquid carbon dioxide exists only above 5.185 bar, the pressure of its triple point. At one atmosphere the solid passes directly to gas at −78.5 °C.",
        he: "פחמן דו־חמצני נוזלי קיים רק מעל ⁦5.185 bar⁩, הלחץ של הנקודה המשולשת שלו. באטמוספרה אחת המוצק עובר ישר לגז ב־⁦−78.5 °C⁩.",
      },
    },
    {
      question: { en: "What is beyond the critical point?", he: "מה יש מעבר לנקודה הקריטית?" },
      answer: {
        en: "A supercritical fluid: one phase that is neither liquid nor gas. No surface forms and nothing boils, whatever the pressure.",
        he: "זורם על־קריטי: פאזה אחת שאינה נוזל ואינה גז. לא נוצר בו גבול בין נוזל לגז, ושום דבר אינו רותח, בכל לחץ שהוא.",
      },
    },
  ],
  related: [
    "phase",
    "phase-transition",
    "triple-point",
    "critical-point",
    "vapour-pressure",
    "clausius-clapeyron-relation",
    "latent-heat",
    "supercooling",
    "premelting",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Phase_diagram",
      label: { en: "Phase diagram: lines, special points, the lean of the melting curve, other kinds of diagram", he: "דיאגרמת פאזות: קווים, נקודות מיוחדות, הנטייה של עקומת ההתכה, סוגים אחרים של דיאגרמות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Triple_point",
      label: { en: "Triple points of water and other substances, and James Thomson's name for them", he: "הנקודות המשולשות של מים ושל חומרים אחרים, והשם שנתן להן ג׳יימס תומסון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Phase_rule",
      label: { en: "Gibbs's phase rule", he: "כלל הפאזות של גיבס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_point_(thermodynamics)",
      label: { en: "The critical point: Cagniard de la Tour and Andrews", he: "הנקודה הקריטית: קאניאר דה לה טור ואנדרוז" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Phases_of_ice",
      label: { en: "The crystal forms of ice and Tammann's work of 1900", he: "צורות הגביש של קרח ועבודתו של טמן מ־1900" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
      label: { en: "Mars fact sheet: surface pressure", he: "דף נתונים על מאדים: הלחץ על פני השטח" },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy_of_fusion",
      label: { en: "The pressure at which helium freezes", he: "הלחץ שבו הליום קופא" },
      publisher: "Wikipedia",
    },
  ],
};
