import type { TermArticle } from "./types";

export const latentHeatOfVaporisation: TermArticle = {
  seo: {
    title: { en: "Latent Heat of Vaporisation: Definition, Water, Table", he: "החום הכמוס של האידוי: הגדרה, הערך למים וטבלה" },
    description: {
      en: "The latent heat of vaporisation is the heat that turns a kilogram of liquid into vapour: 2260 kJ/kg for water at 100 °C. Why it is large, how it changes.",
      he: "החום הכמוס של האידוי הוא החום שהופך קילוגרם נוזל לאדים: ⁦2260 kJ/kg⁩ במים ב־⁦100 °C⁩. למה הוא גדול ואיך הוא משתנה.",
    },
  },
  definition: [
    {
      en: "The latent heat of vaporisation, $L_v$, is the [[term:heat|heat]] needed to turn one kilogram of a liquid into vapour without changing its [[term:temperature|temperature]]. For water boiling at 100 °C it is 2260 kJ/kg, which is 540 calories per gram or 40.65 kJ per mole. The vapour gives the same heat back when it condenses.",
      he: "החום הכמוס של האידוי, $L_v$, הוא ה[[term:heat|חום]] הדרוש כדי להפוך קילוגרם אחד של נוזל לאדים בלי לשנות את ה[[term:temperature|טמפרטורה]] שלו. במים שרותחים ב־⁦100 °C⁩ הוא ⁦2260 kJ/kg⁩, שהם 540 קלוריות לגרם או ⁦40.65 kJ⁩ למול. האדים מחזירים את אותו חום כשהם מתעבים.",
    },
    {
      en: "It is the largest item in the heat budget of water. Boiling a kilogram away takes more than five times the 419 kJ that brought it from 0 °C to 100 °C, and nearly seven times the 334 kJ that melted it, the [[term:latent-heat-of-fusion|latent heat of fusion]].",
      he: "זה הסעיף הגדול ביותר בתקציב החום של המים. להרתיח קילוגרם מים עד שלא נשאר נוזל דורש יותר מפי חמישה מ־⁦419 kJ⁩ שהביאו אותו מ־⁦0 °C⁩ ל־⁦100 °C⁩, וכמעט פי שבעה מ־⁦334 kJ⁩ שהתיכו אותו, [[term:latent-heat-of-fusion|החום הכמוס של ההתכה]].",
    },
    {
      en: "The heat does two jobs. Most of it pulls the molecules of the liquid away from each other. The rest is work: a kilogram of water becomes 1.67 m³ of steam at atmospheric pressure, and the steam has to push the air back to make that room. The figure shows both parts, at any temperature at which water can boil.",
      he: "החום עושה שתי עבודות. רובו מרחיק את מולקולות הנוזל זו מזו. השאר הוא עבודה במובן הפיזיקלי: קילוגרם מים הופך ל־⁦1.67 m³⁩ של קיטור בלחץ אטמוספרי, והקיטור צריך לדחוף את האוויר כדי לפנות לעצמו מקום. האיור מראה את שני החלקים, בכל טמפרטורה שמים יכולים לרתוח בה.",
    },
    {
      scene: "VaporisationHeatScene",
      caption: {
        en: "Water's latent heat of vaporisation, from 0 °C to the critical point. The upper curve is the whole latent heat. The band under it is the work of pushing the surroundings back; the rest separates the molecules. Move the temperature and read both parts.",
        he: "החום הכמוס של האידוי במים, מ־⁦0 °C⁩ עד הנקודה הקריטית. העקומה העליונה היא החום הכמוס כולו. הרצועה שמתחתיה היא העבודה של דחיפת הסביבה; השאר מפריד את המולקולות. הזיזו את הטמפרטורה וקראו את שני החלקים.",
      },
    },
    {
      en: "At 100 °C the work is $P\\,\\Delta V = 101\\,325\\ \\text{Pa} \\times 1.67\\ \\text{m}^3 \\approx 170$ kJ, or 7.5 % of the 2260 kJ. The other 2090 kJ stays in the steam as [[term:internal-energy|internal energy]], held as the [[term:potential-energy|potential energy]] of molecules that no longer touch.",
      he: "ב־⁦100 °C⁩ העבודה היא $P\\,\\Delta V = 101\\,325\\ \\text{Pa} \\times 1.67\\ \\text{m}^3 \\approx 170$ קילו־ג׳אול, או ⁦7.5 %⁩ מתוך ⁦2260 kJ⁩. שאר ⁦2090 kJ⁩ נשארים בקיטור כ[[term:internal-energy|אנרגיה פנימית]], בצורת [[term:potential-energy|אנרגיה פוטנציאלית]] של מולקולות שכבר אינן נוגעות זו בזו.",
    },
  ],
  sections: [
    {
      title: { en: "It depends on the temperature", he: "הוא תלוי בטמפרטורה" },
      blocks: [
        {
          en: "The value 2260 kJ/kg belongs to 100 °C. Water turns to vapour at any temperature, and the cooler it is, the more each kilogram costs: about 2500 kJ at 0 °C and 2420 kJ at 35 °C, the temperature of skin. Hotter water, kept liquid under pressure, costs less: 1940 kJ at 200 °C and 1400 kJ at 300 °C.",
          he: "הערך ⁦2260 kJ/kg⁩ שייך ל־⁦100 °C⁩. מים הופכים לאדים בכל טמפרטורה, וככל שהם קרים יותר, כל קילוגרם עולה יותר: בערך ⁦2500 kJ⁩ ב־⁦0 °C⁩ ו־⁦2420 kJ⁩ ב־⁦35 °C⁩, הטמפרטורה של העור. מים חמים יותר, שנשארים נוזל תחת לחץ, עולים פחות: ⁦1940 kJ⁩ ב־⁦200 °C⁩ ו־⁦1400 kJ⁩ ב־⁦300 °C⁩.",
        },
        {
          en: "The reason is that the two [[term:phase|phases]] grow more alike. Heated liquid expands and its molecules sit farther apart; the vapour above it, at the higher [[term:vapour-pressure|vapour pressure]], is denser. Less separates them, so less heat is needed to cross from one to the other. At the [[term:critical-point|critical point]], 374 °C and 22.06 MPa for water, the two have the same density, and the latent heat is zero.",
          he: "הסיבה היא ששתי ה[[term:phase|פאזות]] נעשות דומות יותר זו לזו. נוזל מחומם מתפשט והמולקולות שלו מתרחקות; האדים שמעליו, ב[[term:vapour-pressure|לחץ אדים]] גבוה יותר, צפופים יותר. ההבדל ביניהם קטן, ולכן דרוש פחות חום כדי לעבור מאחת לאחרת. ב[[term:critical-point|נקודה הקריטית]], ⁦374 °C⁩ ו־⁦22.06 MPa⁩ במים, לשתיהן אותה צפיפות, והחום הכמוס הוא אפס.",
        },
        {
          en: "Evaporation and boiling take the same latent heat at the same temperature. They differ only in where the vapour forms: at the surface in evaporation, in bubbles all through the liquid in boiling.",
          he: "אידוי ורתיחה קולטים אותו חום כמוס באותה טמפרטורה. הם נבדלים רק במקום שהאדים נוצרים בו: באידוי על פני השטח, וברתיחה בבועות בכל נפח הנוזל.",
        },
      ],
    },
    {
      title: { en: "On the heating curve", he: "על עקומת החימום" },
      blocks: [
        {
          en: "Supply heat at a steady rate to ice and follow the temperature until everything is steam. The boiling shows as a long flat stretch at 100 °C. All the heat that arrives there goes into changing liquid to vapour, and none into warming.",
          he: "ספקו חום בקצב קבוע לקרח, ועקבו אחרי הטמפרטורה עד שהכול קיטור. הרתיחה מופיעה כקטע אופקי ארוך ב־⁦100 °C⁩. כל החום שמגיע שם הופך נוזל לאדים, ושום חלק ממנו אינו מחמם.",
        },
        {
          scene: "HeatingCurveScene",
          caption: {
            en: "The heating curve of water at one atmosphere. The long flat leg at 100 °C is the latent heat of vaporisation. It is nearly three quarters of all the heat needed to take ice at −20 °C to steam at 130 °C. Set the mass and the power of the heater.",
            he: "עקומת החימום של מים בלחץ של אטמוספרה אחת. הקטע האופקי הארוך ב־⁦100 °C⁩ הוא החום הכמוס של האידוי. הוא כמעט שלושה רבעים מכל החום הדרוש כדי להביא קרח מ־⁦−20 °C⁩ לקיטור ב־⁦130 °C⁩. קבעו את המסה ואת הספק החימום.",
          },
        },
        {
          en: "A 2 kW kettle element brings a kilogram of water from 0 °C to the boil in three and a half minutes. To boil it all away the element would need another nineteen. This is why a pan of water takes so long to boil dry, and why its temperature cannot pass 100 °C while any water is left.",
          he: "גוף חימום של ⁦2 kW⁩ בקומקום מביא קילוגרם מים מ־⁦0 °C⁩ לרתיחה בשלוש דקות וחצי. כדי להרתיח את כולו עד הסוף יידרשו לו עוד תשע־עשרה דקות. לכן לסיר מים נדרש זמן רב כל כך להתייבש, ולכן הטמפרטורה שלו אינה יכולה לעבור ⁦100 °C⁩ כל עוד נשארו בו מים.",
        },
      ],
    },
    {
      title: { en: "Where you meet it", he: "היכן פוגשים אותו" },
      blocks: [
        {
          en: "**Sweating.** Each gram of sweat that evaporates takes about 2.4 kJ from the skin. A hundred grams evaporated in an hour carry off 240 kJ, an average of 67 W. Sweat that drips off without evaporating removes almost nothing. This is [[term:evaporative-cooling|evaporative cooling]].",
          he: "**הזעה.** כל גרם זיעה שמתאדה לוקח מהעור בערך ⁦2.4 kJ⁩. מאה גרם שמתאדים בשעה מוציאים ⁦240 kJ⁩, הספק ממוצע של ⁦67 W⁩. זיעה שמטפטפת בלי להתאדות כמעט אינה מוציאה חום. זהו [[term:evaporative-cooling|קירור באידוי]].",
        },
        {
          en: "**Steam burns.** A gram of steam at 100 °C that condenses on skin at 35 °C gives up 2260 J and then another 270 J as the hot water cools. A gram of boiling water gives up only the 270 J.",
          he: "**כוויות קיטור.** גרם של קיטור ב־⁦100 °C⁩ שמתעבה על עור ב־⁦35 °C⁩ מוסר ⁦2260 J⁩, ואחר כך עוד ⁦270 J⁩ כשהמים החמים מתקררים. גרם של מים רותחים מוסר רק את אותם ⁦270 J⁩.",
        },
        {
          en: "**Refrigeration.** A refrigerator makes a liquid evaporate where it is cold and condense where it is warm, so the latent heat is carried from one to the other. Ammonia, one of the liquids used for this, has 1369 kJ/kg at its boiling point of −33 °C. See the [[term:vapour-compression-cycle|vapour-compression cycle]].",
          he: "**קירור.** מקרר גורם לנוזל להתאדות במקום קר ולהתעבות במקום חם, וכך החום הכמוס עובר מהאחד לאחר. לאמוניה, אחד הנוזלים שמשתמשים בהם לכך, יש ⁦1369 kJ/kg⁩ בנקודת הרתיחה שלה, ⁦−33 °C⁩. ראו [[term:vapour-compression-cycle|מחזור דחיסת האדים]].",
        },
      ],
    },
    {
      title: { en: "Other liquids and Trouton's rule", he: "נוזלים אחרים וכלל טרוטון" },
      blocks: [
        {
          en: "Per kilogram, water is far ahead of most liquids: ethanol has about 850 kJ/kg, liquid nitrogen 200 kJ/kg, liquid helium 21 kJ/kg. Part of this is only the weight of the molecules. Per mole the comparison is fairer, and in 1884 Frederick Trouton noticed a pattern: for many liquids the molar latent heat divided by the boiling temperature in kelvin is nearly the same, about 85 to 88 J/(mol·K).",
          he: "לקילוגרם, המים מקדימים בהרבה את רוב הנוזלים: לאתנול יש בערך ⁦850 kJ/kg⁩, לחנקן נוזלי ⁦200 kJ/kg⁩, להליום נוזלי ⁦21 kJ/kg⁩. חלק מזה נובע רק ממשקל המולקולות. ההשוואה למול הוגנת יותר, וב־1884 שם לב פרדריק טרוטון לדפוס: בנוזלים רבים החום הכמוס המולרי חלקי טמפרטורת הרתיחה בקלווין הוא כמעט אותו מספר, בערך 85 עד ⁦88 J/(mol·K)⁩.",
        },
        {
          en: "Water breaks the rule from above. Its 40.65 kJ/mol at 373 K gives 109 J/(mol·K). The extra is the price of the hydrogen bonds that tie water molecules to each other in the liquid; ethanol, which has them too, is also above the rule. Helium is at the other end. Its atoms attract each other so weakly that 0.0845 kJ/mol is enough to boil it.",
          he: "המים חורגים מהכלל כלפי מעלה. ⁦40.65 kJ/mol⁩ שלהם ב־⁦373 K⁩ נותנים ⁦109 J/(mol·K)⁩. התוספת היא המחיר של קשרי המימן שקושרים את מולקולות המים זו לזו בנוזל; גם אתנול, שיש בו קשרים כאלה, נמצא מעל הכלל. הליום נמצא בקצה השני. האטומים שלו נמשכים זה לזה בחולשה כזאת, ש־⁦0.0845 kJ/mol⁩ מספיקים כדי להרתיח אותו.",
        },
      ],
    },
    {
      title: { en: "Black, Watt and the steam engine", he: "בלק, ואט ומנוע הקיטור" },
      blocks: [
        {
          en: "[[person:joseph-black|Joseph Black]] measured the latent heat of steam in Glasgow in the early 1760s, after he had found the latent heat of melting ice. He counted in Fahrenheit degrees of an equal mass of water and got about 810. The modern figure on that scale is about 970, so he was about 17 % low. Of the heat that goes into vapour he wrote, \"I gave it the name of latent heat.\"",
          he: "[[person:joseph-black|ג׳וזף בלק]] מדד את החום הכמוס של הקיטור בגלזגו בתחילת שנות ה־60 של המאה ה־18, אחרי שמצא את החום הכמוס של קרח נמס. הוא ספר במעלות פרנהייט של מסה שווה של מים, וקיבל בערך 810. הערך המודרני בסולם הזה הוא בערך 970, כלומר התוצאה שלו נמוכה בערך ב־⁦17 %⁩. על החום שנכנס לאדים כתב: ״נתתי לו את השם חום כמוס.״",
        },
        {
          en: "In the same town [[person:james-watt|James Watt]] was repairing a model of Newcomen's steam engine. In 1763 he found that about three quarters of the heat in its steam was wasted on warming the cylinder, which was cooled again at every stroke. He came to see for himself how much heat steam hides, not knowing that his friend Black had found it years before. In May 1765 he had the idea of condensing the steam in a separate vessel, and patented it in 1769.",
          he: "באותה עיר תיקן [[person:james-watt|ג׳יימס ואט]] דגם של מנוע הקיטור של ניוקומן. ב־1763 מצא שבערך שלושה רבעים מהחום שבקיטור מתבזבזים על חימום הצילינדר, שהתקרר מחדש בכל מהלך. הוא גילה בעצמו כמה חום הקיטור מסתיר, ולא ידע שחברו בלק מצא זאת שנים קודם. במאי 1765 עלה בדעתו לעבות את הקיטור בכלי נפרד, וב־1769 רשם על כך פטנט.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,L_v",
      text: {
        en: "Heat Q that turns a mass m of liquid into vapour at a fixed temperature. The same Q is given out on condensing. For water at 100 °C, L_v = 2260 kJ/kg.",
        he: "החום Q שהופך מסה m של נוזל לאדים בטמפרטורה קבועה. אותו Q נפלט בעיבוי. במים ב־⁦100 °C⁩, ‏⁦L_v = 2260 kJ/kg⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "L_v = \\Delta u + P\\,\\Delta v",
      text: {
        en: "Where it goes, for one kilogram: the rise Δu in internal energy, plus the work of expanding by Δv against the pressure P. For water at 100 °C: 2090 + 170 kJ.",
        he: "לאן הוא הולך, לקילוגרם אחד: העלייה Δu באנרגיה הפנימית, ועוד העבודה של התפשטות ב־Δv כנגד הלחץ P. במים ב־⁦100 °C⁩: ‏⁦2090 + 170 kJ⁩.",
      },
    },
    {
      tex: "L_v = T\\,\\Delta v\\,\\frac{dP}{dT}",
      text: {
        en: "The Clausius–Clapeyron relation solved for the latent heat. T is the temperature in kelvin, Δv the change of volume per kilogram and dP/dT the slope of the vapour-pressure line.",
        he: "משוואת קלאוזיוס–קלפרון, פתורה בשביל החום הכמוס. T היא הטמפרטורה בקלווין, Δv שינוי הנפח לקילוגרם ו־dP/dT השיפוע של קו לחץ האדים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "\\frac{L_{\\text{mol}}}{T_b} \\approx 10.5\\,R \\approx 85\\text{–}88\\ \\text{J/(mol·K)}",
      text: {
        en: "Trouton's rule: the molar latent heat over the boiling temperature T_b is roughly the same for many liquids. R is the gas constant. Water gives 109.",
        he: "כלל טרוטון: החום הכמוס המולרי חלקי טמפרטורת הרתיחה T_b הוא בערך אותו מספר בנוזלים רבים. R הוא קבוע הגזים. במים מתקבל 109.",
      },
    },
  ],
  table: {
    title: { en: "Latent heat of vaporisation of some liquids", he: "החום הכמוס של האידוי בכמה נוזלים" },
    intro: {
      en: "At the boiling point under atmospheric pressure. Where sources differ by a per cent or two, as for ethanol and hydrogen, one value is given.",
      he: "בנקודת הרתיחה בלחץ אטמוספרי. כשהמקורות נבדלים באחוז או שניים, כמו באתנול ובמימן, ניתן ערך אחד.",
    },
    header: [
      { en: "Liquid", he: "נוזל" },
      { en: "Boils at", he: "רותח ב־" },
      { en: "L_v, kJ/kg", he: "⁦L_v, kJ/kg⁩" },
      { en: "kJ/mol", he: "⁦kJ/mol⁩" },
    ],
    rows: [
      [{ en: "Water", he: "מים" }, "100 °C", "2260", "40.65"],
      [{ en: "Ammonia", he: "אמוניה" }, "−33.3 °C", "1369", "23.35"],
      [{ en: "Ethanol", he: "אתנול" }, "78.3 °C", "855", "38.6"],
      [{ en: "Lead", he: "עופרת" }, "1750 °C", "871", "179"],
      [{ en: "Methane", he: "מתאן" }, "−161.6 °C", "511", "—"],
      [{ en: "Hydrogen", he: "מימן" }, "−253 °C", "455", "0.90"],
      [{ en: "Oxygen", he: "חמצן" }, "−183 °C", "213", "6.82"],
      [{ en: "Nitrogen", he: "חנקן" }, "−196 °C", "200", "5.57"],
      [{ en: "Helium", he: "הליום" }, "−268.9 °C", "21", "0.0845"],
    ],
  },
  timeline: [
    {
      year: { en: "Early 1760s", he: "תחילת שנות ה־1760" },
      title: { en: "The heat hidden in steam", he: "החום שנחבא בקיטור" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] finds that boiling water away takes about 810 Fahrenheit degrees of heat, counted on an equal mass of water. The modern value is about 970.",
        he: "[[person:joseph-black|ג׳וזף בלק]] מוצא שהרתחת מים עד סופם דורשת בערך 810 מעלות פרנהייט של חום, במניין של מסה שווה של מים. הערך המודרני הוא בערך 970.",
      },
    },
    {
      year: "1765",
      title: { en: "The separate condenser", he: "המעבה הנפרד" },
      text: {
        en: "[[person:james-watt|James Watt]], who had measured how much heat an engine's steam wastes, thinks of condensing it in a separate vessel. The patent follows in 1769.",
        he: "[[person:james-watt|ג׳יימס ואט]], שמדד כמה חום מבזבז הקיטור במנוע, חושב לעבות אותו בכלי נפרד. הפטנט בא אחריו ב־1769.",
      },
    },
    {
      year: "1803",
      title: { en: "Black's lectures", he: "ההרצאות של בלק" },
      text: {
        en: "Black's account of latent heat is printed from his manuscripts, four years after his death.",
        he: "התיאור של בלק על החום הכמוס נדפס מתוך כתבי היד שלו, ארבע שנים אחרי מותו.",
      },
    },
    {
      year: "1869",
      title: { en: "The critical point", he: "הנקודה הקריטית" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] names the point at which liquid and gas become one. There the latent heat of vaporisation falls to zero.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] נותן שם לנקודה שבה נוזל וגז נעשים אחד. שם החום הכמוס של האידוי יורד לאפס.",
      },
    },
    {
      year: "1884",
      title: { en: "Trouton's rule", he: "כלל טרוטון" },
      text: {
        en: "Frederick Trouton publishes *On Molecular Latent Heat* in the Philosophical Magazine, relating a liquid's latent heat to its boiling temperature.",
        he: "פרדריק טרוטון מפרסם את *On Molecular Latent Heat* בכתב העת Philosophical Magazine, וקושר בין החום הכמוס של נוזל לטמפרטורת הרתיחה שלו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the latent heat of vaporisation of water?", he: "מהו החום הכמוס של האידוי של מים?" },
      answer: {
        en: "2260 kJ/kg at 100 °C and atmospheric pressure (2257 to four figures), or 40.65 kJ/mol. At 25 °C it is about 2440 kJ/kg.",
        he: "⁦2260 kJ/kg⁩ ב־⁦100 °C⁩ ובלחץ אטמוספרי (2257 בארבע ספרות), או ⁦40.65 kJ/mol⁩. ב־⁦25 °C⁩ הוא בערך ⁦2440 kJ/kg⁩.",
      },
    },
    {
      question: { en: "Why is it so much larger than the latent heat of fusion?", he: "למה הוא גדול כל כך לעומת החום הכמוס של ההתכה?" },
      answer: {
        en: "Melting only loosens the bonds between molecules, which stay in contact. Vaporising separates the molecules completely, and the vapour must also push the air aside to make room for itself.",
        he: "ההתכה רק מרפה את הקשרים בין המולקולות, והן נשארות במגע. האידוי מפריד את המולקולות לגמרי, והאדים צריכים גם לדחוף את האוויר הצידה כדי לפנות לעצמם מקום.",
      },
    },
    {
      question: { en: "Does the latent heat of vaporisation change with temperature?", he: "האם החום הכמוס של האידוי משתנה עם הטמפרטורה?" },
      answer: {
        en: "Yes. It falls as the temperature rises: for water from about 2500 kJ/kg at 0 °C to 2260 at 100 °C, and to zero at the [[term:critical-point|critical point]], 374 °C.",
        he: "כן. הוא יורד ככל שהטמפרטורה עולה: במים מ־⁦2500 kJ/kg⁩ בערך ב־⁦0 °C⁩ ל־2260 ב־⁦100 °C⁩, ולאפס ב[[term:critical-point|נקודה הקריטית]], ⁦374 °C⁩.",
      },
    },
    {
      question: { en: "Why does sweating cool you?", he: "למה הזעה מקררת?" },
      answer: {
        en: "Sweat needs about 2.4 kJ per gram to evaporate, and it takes that heat from the skin. On a humid day sweat evaporates slowly, so it cools less.",
        he: "זיעה צריכה בערך ⁦2.4 kJ⁩ לגרם כדי להתאדות, והיא לוקחת את החום הזה מהעור. ביום לח הזיעה מתאדה לאט, ולכן היא מקררת פחות.",
      },
    },
    {
      question: { en: "Is the heat of condensation the same thing?", he: "האם חום העיבוי הוא אותו דבר?" },
      answer: {
        en: "It is the same amount with the direction reversed. Steam that condenses gives out 2260 kJ/kg, which is why steam heats so well and burns so badly.",
        he: "זו אותה כמות בכיוון ההפוך. קיטור שמתעבה פולט ⁦2260 kJ/kg⁩, ולכן קיטור מחמם כל כך טוב וגורם לכוויות קשות כל כך.",
      },
    },
  ],
  related: [
    "latent-heat",
    "latent-heat-of-fusion",
    "vapour-pressure",
    "critical-point",
    "phase-transition",
    "evaporative-cooling",
    "clausius-clapeyron-relation",
    "enthalpy",
    "vapour-compression-cycle",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy_of_vaporization",
      label: { en: "Enthalpy of vaporisation: values per mole, water and helium, the critical point", he: "אנתלפיית האידוי: ערכים למול, מים והליום, הנקודה הקריטית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Latent_heat",
      label: { en: "Latent heat: history, values per kilogram, change with temperature", he: "חום כמוס: היסטוריה, ערכים לקילוגרם, השינוי עם הטמפרטורה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://archive.org/details/b22014366_0003",
      label: { en: "Black's Lectures (1803), pages 157 to 158: the three experiments with steam and the average of 810 degrees", he: "ההרצאות של בלק (1803), עמודים 157 עד 158: שלושת הניסויים בקיטור והממוצע של 810 מעלות" },
      publisher: "Wellcome Collection, via the Internet Archive",
    },
    {
      url: "https://web.lemoyne.edu/GIUNTA/blackheat.html",
      label: { en: "Joseph Black, Lectures on the Elements of Chemistry (1803): boiling and the name latent heat", he: "ג׳וזף בלק, Lectures on the Elements of Chemistry (1803): רתיחה והשם חום כמוס" },
      publisher: "Le Moyne College",
    },
    {
      url: "https://en.wikipedia.org/wiki/Trouton%27s_rule",
      label: { en: "Trouton's rule", he: "כלל טרוטון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/James_Watt",
      label: { en: "James Watt: the model engine, latent heat and the separate condenser", he: "ג׳יימס ואט: דגם המנוע, החום הכמוס והמעבה הנפרד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_point_(thermodynamics)",
      label: { en: "The critical point, where the heat of vaporisation is zero", he: "הנקודה הקריטית, שבה חום האידוי הוא אפס" },
      publisher: "Wikipedia",
    },
  ],
};
