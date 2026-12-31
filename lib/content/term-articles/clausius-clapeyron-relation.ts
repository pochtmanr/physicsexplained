import type { TermArticle } from "./types";

export const clausiusClapeyronRelation: TermArticle = {
  seo: {
    title: { en: "Clausius–Clapeyron Relation: Meaning, Formula, Examples", he: "משוואת קלאוזיוס–קלפרון: משמעות, נוסחה ודוגמאות" },
    description: { en: "The Clausius–Clapeyron relation gives the slope of a boiling or melting line from the latent heat and the change of volume. Formula, numbers and uses.", he: "משוואת קלאוזיוס–קלפרון נותנת את השיפוע של קו רתיחה או התכה מתוך החום הכמוס והשינוי בנפח. הנוסחה, מספרים ושימושים." },
  },
  definition: [
    {
      en: "The Clausius–Clapeyron relation tells how the boiling point or the melting point of a substance moves when the [[term:pressure|pressure]] changes. It says that two measurements are enough to know it: the [[term:latent-heat|latent heat]] of the change and the change of volume.",
      he: "משוואת קלאוזיוס–קלפרון אומרת איך נקודת הרתיחה או נקודת ההתכה של חומר זזה כשה[[term:pressure|לחץ]] משתנה. לפי המשוואה די בשתי מדידות כדי לדעת זאת: ה[[term:latent-heat|חום הכמוס]] של המעבר והשינוי בנפח.",
    },
    {
      en: "On a [[term:phase-diagram|phase diagram]] the boiling points at all pressures form a line, and so do the melting points. The relation gives the slope of such a line at each of its points: how many pascals of extra pressure go with one more kelvin.",
      he: "ב[[term:phase-diagram|דיאגרמת פאזות]] נקודות הרתיחה בכל הלחצים יוצרות קו, וכך גם נקודות ההתכה. המשוואה נותנת את השיפוע של קו כזה בכל אחת מנקודותיו: כמה פסקלים של לחץ נוסף באים עם כל קלווין נוסף.",
    },
    {
      scene: "ClausiusClapeyronScene",
      caption: { en: "The slope of a phase line from two measured numbers. Choose water or carbon dioxide, and boiling or melting. The close-up compares the measured line with a straight one drawn from the latent heat and the change of volume alone.", he: "שני מספרים מדודים נותנים את השיפוע של קו פאזה. בחרו מים או פחמן דו־חמצני, ורתיחה או התכה. התקריב משווה את הקו המדוד לקו ישר שמצויר לפי החום הכמוס והשינוי בנפח בלבד." },
    },
    {
      en: "A large latent heat makes a line steep, and a large change of volume makes it flat. Water boiling at 100 °C grows about 1600 times in volume, so its boiling line rises by only 3.6 kPa for each kelvin. Ice melting changes its volume by a twelfth, and its line is almost four thousand times as steep.",
      he: "חום כמוס גדול עושה את הקו תלול, ושינוי גדול בנפח עושה אותו מתון. מים שרותחים ב־⁦100 °C⁩ גדלים בנפחם בערך פי 1600, ולכן קו הרתיחה שלהם עולה רק ב־⁦3.6 kPa⁩ לכל קלווין. קרח שנמס משנה את נפחו בחלק השנים־עשר, והקו שלו תלול כמעט פי ארבעת אלפים.",
    },
  ],
  sections: [
    {
      title: { en: "The formula in words", he: "הנוסחה במילים" },
      blocks: [
        {
          en: "The relation reads $dP/dT = L/(T\\,\\Delta V)$. Here $dP/dT$ is the slope of the line, $L$ the latent heat taken in, $T$ the temperature in kelvin and $\\Delta V$ the volume after the change minus the volume before. $L$ and $\\Delta V$ must be for the same amount of substance, such as one kilogram or one [[term:mole|mole]].",
          he: "המשוואה היא $dP/dT = L/(T\\,\\Delta V)$. כאן $dP/dT$ הוא השיפוע של הקו, $L$ החום הכמוס שנקלט, $T$ הטמפרטורה בקלווין ו־$\\Delta V$ הנפח אחרי המעבר פחות הנפח לפניו. $L$ ו־$\\Delta V$ חייבים להתייחס לאותה כמות של חומר, למשל קילוגרם אחד או [[term:mole|מול]] אחד.",
        },
        {
          en: "The latent heat divided by the temperature is the change of [[term:entropy|entropy]]. So the slope is also a ratio of two jumps, entropy over volume. Two phases can stand side by side only where one mole of each has the same [[term:gibbs-free-energy|Gibbs free energy]], and the slope follows from keeping those two values equal. No approximation is needed.",
          he: "החום הכמוס חלקי הטמפרטורה הוא השינוי ב[[term:entropy|אנטרופיה]]. לכן השיפוע הוא גם יחס של שתי קפיצות, אנטרופיה חלקי נפח. שתי פאזות יכולות לעמוד זו לצד זו רק במקום שבו למול אחד של כל אחת מהן יש אותה [[term:gibbs-free-energy|אנרגיה חופשית של גיבס]], והשיפוע נובע מהדרישה ששני הערכים האלה יישארו שווים. אין צורך בשום קירוב.",
        },
        {
          en: "The sign comes from the volume alone, because melting and boiling take heat in. (Solid helium near absolute zero is the one exception.) Nearly every substance grows on melting, and pressure raises its melting point. Ice shrinks, so pressure lowers its melting point, by 1 K for every 13.5 MPa. That is 133 atmospheres for a single degree.",
          he: "את הסימן קובע הנפח לבדו, כי בהתכה וברתיחה נקלט חום. (הליום מוצק קרוב לאפס המוחלט הוא היוצא מן הכלל היחיד.) כמעט כל חומר גדל כשהוא נמס, ולחץ מעלה את נקודת ההתכה שלו. קרח מתכווץ, ולכן לחץ מוריד את נקודת ההתכה שלו, ב־⁦1 K⁩ לכל ⁦13.5 MPa⁩. אלה 133 אטמוספרות בשביל מעלה אחת.",
        },
      ],
    },
    {
      title: { en: "A straight line that measures heat", he: "קו ישר שמודד חום" },
      blocks: [
        {
          en: "For boiling there is a simpler form. The vapour takes up so much more room than the liquid that the liquid can be left out, and the vapour behaves nearly as an [[term:ideal-gas-law|ideal gas]]. If the latent heat is also taken as constant, the logarithm of the [[term:vapour-pressure|vapour pressure]] falls in a straight line when it is plotted against $1/T$.",
          he: "לרתיחה יש צורה פשוטה יותר. האדים תופסים מקום רב כל כך לעומת הנוזל, שאפשר להזניח את הנוזל, והם מתנהגים כמעט כמו [[term:ideal-gas-law|גז אידאלי]]. אם מתייחסים גם לחום הכמוס כאל קבוע, הלוגריתם של [[term:vapour-pressure|לחץ האדים]] יורד בקו ישר כשמשרטטים אותו מול $1/T$.",
        },
        {
          scene: "LatentHeatLineScene",
          caption: { en: "Vapour pressure gives the latent heat without a calorimeter. Four liquids are plotted on a logarithmic scale against 1/T, and each gives a nearly straight line. Pick a liquid and two temperatures: the steepness between the points is the latent heat divided by the gas constant.", he: "לחץ האדים נותן את החום הכמוס בלי קלורימטר. ארבעה נוזלים משורטטים בסולם לוגריתמי מול ⁦1/T⁩, וכל אחד מהם נותן קו כמעט ישר. בחרו נוזל ושתי טמפרטורות: התלילות בין הנקודות היא החום הכמוס חלקי קבוע הגזים." },
        },
        {
          en: "This turns a pressure gauge and a thermometer into an instrument for heat. Water has a vapour pressure of 4.25 kPa at 30 °C and 70.2 kPa at 90 °C. From those two readings the formula gives 42.8 kJ/mol. Measured directly at 100 °C, the latent heat is 40.65 kJ/mol. Most of the difference is real: the latent heat falls as water warms, and the formula gives a mean over the range.",
          he: "כך מד לחץ ומד־חום נעשים מכשיר למדידת חום. לחץ האדים של מים הוא ⁦4.25 kPa⁩ ב־⁦30 °C⁩ ו־⁦70.2 kPa⁩ ב־⁦90 °C⁩. משתי הקריאות האלה הנוסחה נותנת ⁦42.8 kJ/mol⁩. במדידה ישירה ב־⁦100 °C⁩ החום הכמוס הוא ⁦40.65 kJ/mol⁩. רוב ההפרש אמיתי: החום הכמוס קטן כשהמים מתחממים, והנוסחה נותנת ממוצע על פני התחום.",
        },
      ],
    },
    {
      title: { en: "Kitchens, clouds and glaciers", he: "מטבחים, עננים וקרחונים" },
      blocks: [
        {
          en: "A liquid boils when its vapour pressure equals the pressure on it. The relation therefore gives the boiling point at any height. In the thin air on the summit of Everest water boils near 70 °C, and in a pressure cooker at two atmospheres near 120 °C.",
          he: "נוזל רותח כשלחץ האדים שלו שווה ללחץ שמופעל עליו. לכן המשוואה נותנת את נקודת הרתיחה בכל גובה. באוויר הדליל של פסגת האוורסט מים רותחים ליד ⁦70 °C⁩, ובסיר לחץ בשתי אטמוספרות ליד ⁦120 °C⁩.",
        },
        {
          en: "It also rules the water in the air. At ordinary temperatures the pressure of saturated water vapour rises by 6 to 7% for each degree. Warmer air can therefore carry more water before clouds form, which is one reason why heavy rain is expected to become heavier in a warming climate.",
          he: "היא שולטת גם במים שבאוויר. בטמפרטורות רגילות לחץ אדי המים הרוויים עולה ב־6 עד 7% לכל מעלה. לכן אוויר חם יותר יכול לשאת יותר מים לפני שנוצרים עננים, וזו אחת הסיבות לתחזית שגשמים כבדים יהיו כבדים עוד יותר באקלים מתחמם.",
        },
        {
          en: "Under a glacier the pressure of the ice lowers its melting point. Beneath 3750 m of ice in Antarctica, in the south of Lake Vostok, it is about −2.7 °C. A skater presses far less: 34 atmospheres lower the melting point by 0.25 K, which is not enough to explain why ice is slippery. That is a story about [[term:premelting|premelting]] and friction.",
          he: "מתחת לקרחון הלחץ של הקרח מוריד את נקודת ההתכה. מתחת ל־⁦3750 m⁩ של קרח באנטארקטיקה, בדרום אגם ווסטוק, היא בערך ⁦−2.7 °C⁩. מחליק על קרח לוחץ הרבה פחות: 34 אטמוספרות מורידות את נקודת ההתכה ב־⁦0.25 K⁩, וזה לא מספיק כדי להסביר למה קרח חלקלק. ההסבר הזה שייך ל[[term:premelting|קדם־התכה]] ולחיכוך.",
        },
      ],
    },
    {
      title: { en: "Where it does not apply", he: "היכן היא לא חלה" },
      blocks: [
        {
          en: "The formula needs a jump. At the [[term:critical-point|critical point]] the liquid and the vapour become the same, and both $L$ and $\\Delta V$ are zero. The same is true of a magnet that loses its magnetism on heating: that change has no latent heat, and the relation says nothing about it.",
          he: "הנוסחה זקוקה לקפיצה. ב[[term:critical-point|נקודה הקריטית]] הנוזל והאדים נעשים אותו דבר, וגם $L$ וגם $\\Delta V$ הם אפס. כך גם במגנט שמאבד את המגנטיות שלו כשמחממים אותו: למעבר הזה אין חום כמוס, והמשוואה לא אומרת עליו דבר.",
        },
        {
          en: "The simple form with the logarithm has its own limits. It fails close to the critical point, where the vapour is dense and the latent heat falls quickly. It cannot be used for melting, since neither phase is a gas.",
          he: "לצורה הפשוטה עם הלוגריתם יש גבולות משלה. היא נכשלת קרוב לנקודה הקריטית, שבה האדים צפופים והחום הכמוס קטן במהירות. אי אפשר להשתמש בה להתכה, כי אף אחת משתי הפאזות אינה גז.",
        },
        {
          en: "The derivation from an ideal engine, and the test that James Thomson and his brother made with it, are told on the page about [[/thermodynamics/the-clausius-clapeyron-relation|the Clausius–Clapeyron relation]].",
          he: "הגזירה מתוך מנוע אידאלי, והמבחן שערכו לה ג׳יימס תומסון ואחיו, מסופרים בעמוד על [[/thermodynamics/the-clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
      text: { en: "The exact relation. L is the latent heat, T the temperature in kelvin and ΔV the change of volume, all at the same point of the line.", he: "המשוואה המדויקת. L הוא החום הכמוס, T הטמפרטורה בקלווין ו־ΔV השינוי בנפח, כולם באותה נקודה של הקו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "\\frac{dP}{dT} = \\frac{\\Delta S}{\\Delta V}",
      text: { en: "The same relation with entropy. ΔS = L/T is the entropy gained in crossing the line.", he: "אותה משוואה עם אנטרופיה. ⁦ΔS = L/T⁩ היא האנטרופיה שנוספת בחציית הקו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "\\ln\\frac{P_2}{P_1} = \\frac{L}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)",
      text: { en: "The approximate form for boiling. L is the latent heat per mole and R = 8.314 J/(mol·K). It assumes an ideal vapour and a constant L.", he: "הצורה המקורבת לרתיחה. L הוא החום הכמוס למול ו־⁦R = 8.314 J/(mol·K)⁩. היא מניחה אדים אידאליים ו־L קבוע." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
  ],
  table: {
    title: { en: "Slope of the boiling line of water", he: "השיפוע של קו הרתיחה של מים" },
    intro: { en: "From the published equation for the vapour pressure of water. The last column is the growth of the pressure for one degree of warming. The latent heat follows from the exact relation.", he: "לפי המשוואה שפורסמה ללחץ האדים של מים. הטור האחרון הוא הגידול של הלחץ בהתחממות של מעלה אחת. החום הכמוס מחושב מהמשוואה המדויקת." },
    header: [{ en: "Temperature", he: "טמפרטורה" }, { en: "Vapour pressure", he: "לחץ אדים" }, { en: "Slope", he: "שיפוע" }, { en: "Latent heat", he: "חום כמוס" }, { en: "Rise per kelvin", he: "עלייה לכל קלווין" }],
    rows: [
      ["0.01 °C", "0.612 kPa", "0.044 kPa/K", "2501 kJ/kg", "7.3%"],
      ["20 °C", "2.34 kPa", "0.145 kPa/K", "2454 kJ/kg", "6.2%"],
      ["50 °C", "12.4 kPa", "0.613 kPa/K", "2382 kJ/kg", "5.0%"],
      ["100 °C", "101 kPa", "3.62 kPa/K", "2257 kJ/kg", "3.6%"],
      ["200 °C", "1555 kPa", "32.5 kPa/K", "1940 kJ/kg", "2.1%"],
      ["300 °C", "8588 kPa", "121 kPa/K", "1405 kJ/kg", "1.4%"],
    ],
  },
  timeline: [
    {
      year: "1834",
      title: { en: "Clapeyron's formula", he: "הנוסחה של קלפרון" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] finds the relation for vapours in a paper on the motive power of heat. In place of the temperature it has a function that he cannot calculate.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] מוצא את הקשר לאדים במאמר על הכוח המניע של החום. במקום הטמפרטורה יש בו פונקציה שהוא לא יודע לחשב." },
    },
    {
      year: "1849",
      title: { en: "A prediction about ice", he: "תחזית על קרח" },
      text: { en: "James Thomson works out that pressure must lower the melting point of ice, by 0.0075 °C for each atmosphere.", he: "ג׳יימס תומסון מחשב שלחץ חייב להוריד את נקודת ההתכה של קרח, ב־⁦0.0075 °C⁩ לכל אטמוספרה." },
    },
    {
      year: "1850",
      title: { en: "The test", he: "המבחן" },
      text: { en: "His brother William, later [[person:lord-kelvin|Lord Kelvin]], squeezes ice and water to 16.8 atmospheres. The temperature falls by 0.232 °F, where the theory gives 0.227 °F.", he: "אחיו ויליאם, לימים [[person:lord-kelvin|לורד קלווין]], לוחץ קרח ומים עד 16.8 אטמוספרות. הטמפרטורה יורדת ב־⁦0.232 °F⁩, והתאוריה נותנת ⁦0.227 °F⁩." },
    },
    {
      year: "1850",
      title: { en: "Clausius's foundation", he: "היסוד של קלאוזיוס" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] rebuilds the theory of heat on the conservation of energy. The unknown function turns out to be the absolute temperature.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] בונה מחדש את תורת החום על שימור האנרגיה. מתברר שהפונקציה הלא ידועה היא הטמפרטורה המוחלטת." },
    },
  ],
  questions: [
    {
      question: { en: "What does the Clausius–Clapeyron relation tell you?", he: "מה אומרת משוואת קלאוזיוס–קלפרון?" },
      answer: { en: "How the boiling or melting temperature of a substance changes with pressure. The slope of the line is the [[term:latent-heat|latent heat]] divided by the temperature and by the change of volume.", he: "איך טמפרטורת הרתיחה או ההתכה של חומר משתנה עם הלחץ. השיפוע של הקו הוא [[term:latent-heat|החום הכמוס]] חלקי הטמפרטורה וחלקי השינוי בנפח." },
    },
    {
      question: { en: "What is the difference between the Clapeyron and the Clausius–Clapeyron equation?", he: "מה ההבדל בין משוואת קלפרון למשוואת קלאוזיוס–קלפרון?" },
      answer: { en: "Many textbooks call the exact form $dP/dT = L/(T\\,\\Delta V)$ the Clapeyron equation. They keep the double name for the approximate form for vapours, with the logarithm of the pressure. Others use the double name for both, as this page does.", he: "ספרי לימוד רבים קוראים לצורה המדויקת $dP/dT = L/(T\\,\\Delta V)$ משוואת קלפרון. את השם הכפול הם שומרים לצורה המקורבת לאדים, עם הלוגריתם של הלחץ. אחרים משתמשים בשם הכפול לשתיהן, וכך גם העמוד הזה." },
    },
    {
      question: { en: "Why does pressure lower the melting point of ice?", he: "למה לחץ מוריד את נקודת ההתכה של קרח?" },
      answer: { en: "Ice takes up more room than the water it melts into. Pressure favours the smaller volume, so the ice melts at a lower temperature, by 0.0075 K for each atmosphere.", he: "קרח תופס יותר מקום מהמים שהוא נמס אליהם. לחץ מעדיף את הנפח הקטן יותר, ולכן הקרח נמס בטמפרטורה נמוכה יותר, ב־⁦0.0075 K⁩ לכל אטמוספרה." },
    },
    {
      question: { en: "How do you find a latent heat from vapour pressures?", he: "איך מוצאים חום כמוס מתוך לחצי אדים?" },
      answer: { en: "Measure the vapour pressure at two temperatures and use $L = R\\,\\ln(P_2/P_1)/(1/T_1 - 1/T_2)$, with the temperatures in kelvin.", he: "מודדים את לחץ האדים בשתי טמפרטורות ומשתמשים ב־$L = R\\,\\ln(P_2/P_1)/(1/T_1 - 1/T_2)$, כשהטמפרטורות בקלווין." },
    },
    {
      question: { en: "Why can warm air carry more water vapour?", he: "למה אוויר חם יכול לשאת יותר אדי מים?" },
      answer: { en: "The pressure at which water vapour starts to condense rises by 6 to 7% per degree near room temperature. The air itself has little to do with it: the same is true of vapour in an empty vessel.", he: "הלחץ שבו אדי מים מתחילים להתעבות עולה ב־6 עד 7% לכל מעלה ליד טמפרטורת החדר. לאוויר עצמו יש בזה חלק קטן: כך זה גם באדים שבכלי ריק." },
    },
  ],
  related: ["coexistence-curve", "vapour-pressure", "latent-heat", "phase-diagram", "triple-point", "critical-point", "gibbs-free-energy", "premelting"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation",
      label: { en: "The relation, its history and its use in meteorology", he: "המשוואה, ההיסטוריה שלה והשימוש בה במטאורולוגיה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://webbook.nist.gov/chemistry/",
      label: { en: "Vapour pressures and heats of vaporisation of ethanol, acetone, ether and mercury", he: "לחצי אדים וחום אידוי של אתנול, אצטון, אתר וכספית" },
      publisher: "NIST",
    },
    {
      url: "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=50348",
      label: { en: "The vapour pressure and the boiling point of mercury (Huber, Laesecke and Friend, 2006)", he: "לחץ האדים ונקודת הרתיחה של כספית (הובר, לזקה ופרנד, 2006)" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/%C3%89mile_Clapeyron",
      label: { en: "Clapeyron and his paper of 1834", he: "קלפרון והמאמר שלו מ־1834" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.quantamagazine.org/why-is-ice-slippery-a-new-hypothesis-slides-into-the-chat-20251208/",
      label: { en: "Why ice is slippery: pressure, premelting, friction and what is still open", he: "למה קרח חלקלק: לחץ, קדם־התכה, חיכוך ומה שעוד פתוח" },
      publisher: "Quanta Magazine",
    },
  ],
};
