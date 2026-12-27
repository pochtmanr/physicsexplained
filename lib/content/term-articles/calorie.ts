import type { TermArticle } from "./types";

export const calorie: TermArticle = {
  seo: {
    title: { en: "Calorie: What It Is, in Joules, and cal vs kcal", he: "קלוריה: מה היא, כמה היא בג׳אול, וההבדל בין cal ל־kcal" },
    description: {
      en: "A calorie is the heat that warms 1 g of water by 1 °C, about 4.19 J. The Calorie on food labels is 1000 of them. Why there are several calories.",
      he: "קלוריה היא החום שמחמם ⁦1 g⁩ של מים ב־⁦1 °C⁩, בערך ⁦4.19 J⁩. הקלוריה שעל תוויות המזון היא 1000 כאלה. ולמה יש כמה קלוריות שונות.",
    },
  },
  definition: [
    {
      en: "A calorie is a unit of energy: the [[term:heat|heat]] that warms one gram of water by one degree Celsius. It is equal to about 4.19 [[term:joule|joules]]. The Calorie printed on food labels is a thousand times larger. It is the kilocalorie, the heat that warms a kilogram of water by one degree.",
      he: "קלוריה היא יחידה של אנרגיה: ה[[term:heat|חום]] שמחמם גרם אחד של מים במעלת צלזיוס אחת. היא שווה בערך ל־4.19 [[term:joule|ג׳אול]]. הקלוריה שמודפסת על תוויות המזון גדולה פי אלף. זו הקילו־קלוריה, החום שמחמם קילוגרם של מים במעלה אחת.",
    },
    {
      en: "The unit comes from a time when heat was measured only by what it does to water. That made it easy to use: 300 g of water warmed by 20 degrees has taken in $300 \\times 20 = 6000$ calories, with no further arithmetic. It also built a weakness into the unit, because water is not quite that simple.",
      he: "היחידה באה מתקופה שבה מדדו חום רק לפי מה שהוא עושה למים. לכן היה קל להשתמש בה: ⁦300 g⁩ של מים שהתחממו ב־20 מעלות קיבלו $300 \\times 20 = 6000$ קלוריות, בלי שום חישוב נוסף. אבל כך גם נבנתה חולשה לתוך היחידה, כי המים אינם פשוטים עד כדי כך.",
    },
    {
      en: "The heat needed to warm a gram of water by one degree depends on which degree it is. Near the freezing point it takes 4.22 J, near 35 °C only 4.18 J, and close to boiling almost 4.22 J again. So the old definition gives a slightly different calorie at every temperature, and several of them came into use.",
      he: "החום שדרוש כדי לחמם גרם של מים במעלה אחת תלוי באיזו מעלה מדובר. ליד נקודת הקיפאון נדרשים ⁦4.22 J⁩, ליד ⁦35 °C⁩ רק ⁦4.18 J⁩, וקרוב לרתיחה שוב כמעט ⁦4.22 J⁩. לכן ההגדרה הישנה נותנת קלוריה מעט שונה בכל טמפרטורה, וכמה מהן נכנסו לשימוש.",
    },
    {
      scene: "WaterCalorieCurveScene",
      caption: {
        en: "One gram of water, one degree: the heat depends on the temperature. The curve is the measured heat for a one-degree step anywhere from 0 to 100 °C. The level lines are five units that have all been called a calorie. The vertical scale covers less than 1.5%.",
        he: "גרם אחד של מים, מעלה אחת: החום תלוי בטמפרטורה. העקומה היא החום המדוד לצעד של מעלה אחת, בכל מקום בין 0 ל־⁦100 °C⁩. הקווים האופקיים הם חמש יחידות שכולן נקראו קלוריה. הסולם האנכי מכסה פחות מ־1.5%.",
      },
    },
    {
      en: "The differences are small, under 1% from the top of the curve to the bottom. For food they do not matter. For exact work they do, which is why two calories are now defined as a fixed number of joules, with no reference to water: the *thermochemical* calorie of exactly 4.184 J and the *International Table* calorie of exactly 4.1868 J. The *15 °C calorie*, measured for the step from 14.5 °C to 15.5 °C, is 4.186 J (4.1855 or 4.1858 J, depending on the table). When a number of calories has to be exact, say which calorie is meant.",
      he: "ההבדלים קטנים, פחות מ־1% מראש העקומה ועד תחתיתה. במזון אין להם חשיבות. בעבודה מדויקת יש, ולכן שתי קלוריות מוגדרות היום כמספר קבוע של ג׳אול, בלי קשר למים: הקלוריה ה*תרמוכימית*, ⁦4.184 J⁩ בדיוק, וקלוריית *הטבלה הבין־לאומית*, ⁦4.1868 J⁩ בדיוק. *קלוריית ⁦15 °C⁩*, שנמדדה לצעד מ־⁦14.5 °C⁩ ל־⁦15.5 °C⁩, היא ⁦4.186 J⁩ (4.1855 או ⁦4.1858 J⁩, לפי הטבלה). כשמספר הקלוריות צריך להיות מדויק, ציינו באיזו קלוריה מדובר.",
    },
  ],
  sections: [
    {
      title: { en: "Small calorie, large Calorie", he: "קלוריה קטנה וקלוריה גדולה" },
      blocks: [
        {
          en: "Two units share the name. The *small* or gram calorie (symbol cal) belongs to one gram of water. The *large* or kilogram calorie belongs to one kilogram, and is properly called the kilocalorie (kcal). Some authors write the large one with a capital letter, Calorie, but the habit is not kept reliably.",
          he: "שתי יחידות חולקות את השם. הקלוריה ה*קטנה*, קלוריית הגרם (סימן cal), שייכת לגרם אחד של מים. הקלוריה ה*גדולה*, קלוריית הקילוגרם, שייכת לקילוגרם אחד, ושמה הנכון הוא קילו־קלוריה (kcal). באנגלית יש מחברים שכותבים את הגדולה באות גדולה, Calorie, אבל לא תמיד מקפידים על כך.",
        },
        {
          en: "In nutrition the word always means the large unit. A chocolate bar of 280 Calories holds 280 kcal, which is 280,000 small calories or about 1.2 million joules. In physics and chemistry the word means the small unit. A factor of a thousand lies between the two, so it is worth checking which is meant.",
          he: "בתזונה המילה מציינת תמיד את היחידה הגדולה. בחפיסת שוקולד של 280 קלוריות יש ⁦280 kcal⁩, שהם 280,000 קלוריות קטנות או כ־1.2 מיליון ג׳אול. בפיזיקה ובכימיה המילה מציינת את היחידה הקטנה. בין השתיים יש גורם של אלף, ולכן כדאי לבדוק למי הכוונה.",
        },
      ],
    },
    {
      title: { en: "How large is a calorie?", he: "כמה גדולה קלוריה?" },
      blocks: [
        {
          en: "One small calorie is a modest amount of energy. It would lift a one-kilogram bag of sugar by 43 centimetres. A kilocalorie would lift it 427 metres, more than the height of the Eiffel Tower, and a day's food, about 2000 kcal, would in principle carry it far above the atmosphere. The scale in the next figure shows where the calorie and the kilocalorie stand among other energies.",
          he: "קלוריה קטנה אחת היא כמות צנועה של אנרגיה. היא הייתה מרימה שקית סוכר של קילוגרם אחד ב־43 סנטימטרים. קילו־קלוריה הייתה מרימה אותה ב־427 מטרים, יותר מגובהו של מגדל אייפל, והמזון של יום אחד, בערך ⁦2000 kcal⁩, היה נושא אותה באופן עקרוני הרבה מעל האטמוספרה. הסולם באיור הבא מראה היכן עומדות הקלוריה והקילו־קלוריה בין אנרגיות אחרות.",
        },
        {
          scene: "EnergyLadderScene",
          caption: {
            en: "Energies from one molecule to the Sun, on a scale of tens. Each small tick multiplies the energy by ten. The readouts give the chosen energy in joules, in kilocalories and in kilowatt-hours. The calorie and the food Calorie are three ticks apart.",
            he: "אנרגיות ממולקולה אחת ועד השמש, על סולם של כפולות עשר. כל שנתה קטנה מכפילה את האנרגיה בעשר. התצוגות נותנות את האנרגיה שבחרתם בג׳אול, בקילו־קלוריות ובקילוואט־שעות. בין הקלוריה לקלוריית המזון מפרידות שלוש שנתות.",
          },
        },
        {
          en: "The numbers look large because water takes a great deal of heat to warm and because lifting is cheap. The 280 kcal of a chocolate bar would raise a person of 70 kg by 1700 metres if muscles could turn all of it into work. They turn about a quarter of it into work, and the rest leaves the body as heat.",
          he: "המספרים נראים גדולים כי מים צריכים הרבה מאוד חום כדי להתחמם, וכי הרמה היא זולה. ⁦280 kcal⁩ של חפיסת שוקולד היו מרימים אדם של ⁦70 kg⁩ ב־1700 מטר, אילו יכלו השרירים להפוך את כולם לעבודה. הם הופכים לעבודה בערך רבע, והשאר עוזב את הגוף כחום.",
        },
      ],
    },
    {
      title: { en: "Calories in food", he: "קלוריות במזון" },
      blocks: [
        {
          en: "The energy of food was first found by burning a dried sample in a closed vessel surrounded by water and reading how much the water warmed: the definition of the calorie put to work. The American chemist Wilbur Atwater made such measurements systematic at the end of the 19th century. His rounded figures are still printed on labels: about 4 kcal for a gram of carbohydrate or protein, 9 kcal for a gram of fat and 7 kcal for a gram of alcohol.",
          he: "את האנרגיה של המזון מצאו לראשונה כך: שרפו דגימה מיובשת בכלי סגור מוקף מים, וקראו בכמה התחממו המים. זו הגדרת הקלוריה בפעולה. הכימאי האמריקני וילבור אטווטר עשה מהמדידות האלה שיטה בסוף המאה ה־19. המספרים המעוגלים שלו מודפסים על תוויות עד היום: בערך ⁦4 kcal⁩ לגרם פחמימה או חלבון, ⁦9 kcal⁩ לגרם שומן ו־⁦7 kcal⁩ לגרם אלכוהול.",
        },
        {
          en: "The United States government estimates the daily need of moderately active adults at about 2000 kcal for women and 2600 kcal for men, which is 8400 and 10,900 kJ. Labels in the European Union give the energy in both kilojoules and kilocalories, and labels in China in kilojoules only. To change kilocalories into kilojoules, multiply by 4.184.",
          he: "ממשלת ארצות הברית מעריכה את הצריכה היומית של מבוגרים פעילים במידה בינונית בכ־⁦2000 kcal⁩ לנשים ו־⁦2600 kcal⁩ לגברים, שהם 8400 ו־⁦10,900 kJ⁩. תוויות באיחוד האירופי נותנות את האנרגיה גם בקילו־ג׳אול וגם בקילו־קלוריות, ותוויות בסין רק בקילו־ג׳אול. כדי להפוך קילו־קלוריות לקילו־ג׳אול, הכפילו ב־4.184.",
        },
      ],
    },
    {
      title: { en: "Why science moved to the joule", he: "למה המדע עבר לג׳אול" },
      blocks: [
        {
          en: "The calorie was invented when heat was thought to be a substance in its own right, the fluid of the [[term:caloric-theory|caloric theory]], with nothing in common with mechanical work. In the 1840s [[person:james-prescott-joule|James Joule]] showed that a fixed amount of work always produces the same amount of heat. That ratio, the [[term:mechanical-equivalent-of-heat|mechanical equivalent of heat]], is what the figure 4.186 J for each calorie records.",
          he: "הקלוריה הומצאה כשחשבו שחום הוא חומר בפני עצמו, הנוזל של [[term:caloric-theory|תאוריית הקלוריק]], ואין לו דבר במשותף עם עבודה מכנית. בשנות ה־40 של המאה ה־19 הראה [[person:james-prescott-joule|ג׳יימס ג׳ול]] שכמות קבועה של עבודה יוצרת תמיד אותה כמות של חום. היחס הזה, [[term:mechanical-equivalent-of-heat|השקול המכני של החום]], הוא מה שרשום במספר ⁦4.186 J⁩ לכל קלוריה.",
        },
        {
          en: "Once heat and work are the same kind of quantity, two units are one too many. A unit tied to water can also be no more exact than the measurements on water. Compare the 15 °C line in the first figure with the curve: the modern curve lies 0.06% above the value fixed from older measurements. In 1948 the General Conference on Weights and Measures made the joule the unit of heat and asked that results of [[term:calorimetry|calorimetry]] be given in joules wherever possible. The calorie is not part of the International System of Units.",
          he: "מרגע שחום ועבודה הם גדלים מאותו סוג, שתי יחידות הן אחת יותר מדי. יחידה שקשורה למים גם אינה יכולה להיות מדויקת יותר מהמדידות במים. השוו את הקו של ⁦15 °C⁩ באיור הראשון עם העקומה: העקומה המודרנית עוברת 0.06% מעל הערך שנקבע ממדידות ישנות יותר. ב־1948 קבעה הוועידה הכללית למידות ולמשקלות את הג׳אול כיחידת החום, וביקשה שתוצאות של [[term:calorimetry|קלורימטריה]] יימסרו בג׳אול ככל האפשר. הקלוריה אינה חלק ממערכת היחידות הבין־לאומית.",
        },
      ],
    },
    {
      title: { en: "A French unit with an American career", he: "יחידה צרפתית עם קריירה אמריקנית" },
      blocks: [
        {
          en: "The word comes from the Latin *calor*, heat. The French chemist Nicolas Clément introduced it in his lectures on calorimetry in Paris between 1819 and 1824, and his calorie was the large one, for a kilogram of water. The chemist Pierre Favre and the physicist Jean Silbermann used the name for the gram unit in 1852, and in 1879 Marcellin Berthelot told the two apart and proposed the capital C for the larger.",
          he: "המילה באה מ־*calor*, חום בלטינית. הכימאי הצרפתי ניקולא קלמן הציג אותה בהרצאותיו על קלורימטריה בפריז בין 1819 ל־1824, והקלוריה שלו הייתה הגדולה, לקילוגרם של מים. הכימאי פייר פאבר והפיזיקאי ז׳אן זילברמן השתמשו בשם ליחידה של הגרם ב־1852, וב־1879 הבחין מרסלן ברטלו בין השתיים והציע את האות הגדולה C לגדולה מביניהן.",
        },
        {
          en: "Atwater took up Berthelot's Calorie in 1887 in a widely read article on the energy in food, and through him it entered American kitchens. The name kilocalorie was proposed in 1894 by the physician Joseph Raymond. The small calorie became a unit of the centimetre–gram–second system in 1896. More on how heat is counted is on the topic page [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]].",
          he: "אטווטר אימץ את הקלוריה של ברטלו ב־1887 במאמר נפוץ על האנרגיה שבמזון, ודרכו היא נכנסה למטבחים בארצות הברית. את השם קילו־קלוריה הציע ב־1894 הרופא ג׳וזף ריימונד. הקלוריה הקטנה נעשתה ב־1896 יחידה של מערכת סנטימטר–גרם–שנייה. עוד על הדרך שבה סופרים חום בעמוד הנושא [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{cal} = 4.186\\ \\text{J}",
      text: {
        en: "The 15 °C calorie, the heat that warms a gram of water from 14.5 °C to 15.5 °C. This is the value this site uses with the specific heat of water, 4186 J/(kg·K).",
        he: "קלוריית ⁦15 °C⁩, החום שמחמם גרם של מים מ־⁦14.5 °C⁩ ל־⁦15.5 °C⁩. זה הערך שהאתר משתמש בו יחד עם החום הסגולי של מים, ⁦4186 J/(kg·K)⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "1\\ \\text{cal}_{\\text{th}} = 4.184\\ \\text{J}, \\qquad 1\\ \\text{cal}_{\\text{IT}} = 4.1868\\ \\text{J}",
      text: {
        en: "The thermochemical and the International Table calorie. Both are exact by definition. Chemistry and nutrition use the first.",
        he: "הקלוריה התרמוכימית וקלוריית הטבלה הבין־לאומית. שתיהן מדויקות לפי ההגדרה. הכימיה והתזונה משתמשות בראשונה.",
      },
    },
    {
      tex: "1\\ \\text{kcal} = 1000\\ \\text{cal} = 4.184\\ \\text{kJ}",
      text: {
        en: "The kilocalorie, the Calorie of food labels. To go from kilocalories to kilojoules multiply by 4.184; to go back, divide.",
        he: "הקילו־קלוריה, הקלוריה של תוויות המזון. כדי לעבור מקילו־קלוריות לקילו־ג׳אול הכפילו ב־4.184; כדי לחזור, חלקו.",
      },
    },
    {
      tex: "Q = m\\,c\\,\\Delta T, \\qquad c_{\\text{water}} = 1\\ \\frac{\\text{cal}}{\\text{g}\\cdot{}^{\\circ}\\text{C}}",
      text: {
        en: "Why the unit was convenient. With heat in calories and mass in grams, the specific heat of water is 1 and the heat is mass times rise in temperature.",
        he: "למה היחידה הייתה נוחה. כשהחום בקלוריות והמסה בגרמים, החום הסגולי של מים הוא 1, והחום הוא המסה כפול עליית הטמפרטורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "J = \\frac{W}{Q} = 4.186\\ \\frac{\\text{J}}{\\text{cal}}",
      text: {
        en: "The mechanical equivalent of heat: the work in joules that produces one calorie of heat.",
        he: "השקול המכני של החום: העבודה בג׳אול שיוצרת קלוריה אחת של חום.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
  ],
  table: {
    title: { en: "The calories and related units in joules", he: "הקלוריות ויחידות קרובות בג׳אול" },
    intro: {
      en: "Values from the conversion tables of the United States National Institute of Standards and Technology. The first two are exact by definition; the others were measured on water.",
      he: "ערכים מטבלאות ההמרה של המכון הלאומי לתקנים ולטכנולוגיה של ארצות הברית. שתי הראשונות מדויקות לפי ההגדרה; האחרות נמדדו במים.",
    },
    header: [
      { en: "Unit", he: "יחידה" },
      { en: "In joules", he: "בג׳אול" },
      { en: "What it is", he: "מה היא" },
    ],
    rows: [
      [
        { en: "Thermochemical calorie", he: "קלוריה תרמוכימית" },
        "4.184 J",
        { en: "Exact. Used in chemistry and for food", he: "מדויקת. בשימוש בכימיה ובמזון" },
      ],
      [
        { en: "International Table calorie", he: "קלוריית הטבלה הבין־לאומית" },
        "4.1868 J",
        { en: "Exact. Used in engineering and steam tables", he: "מדויקת. בשימוש בהנדסה ובטבלאות קיטור" },
      ],
      [
        { en: "15 °C calorie", he: "קלוריית ⁦15 °C⁩" },
        "4.1858 J",
        { en: "Warms 1 g of water from 14.5 to 15.5 °C", he: "מחממת ⁦1 g⁩ של מים מ־14.5 ל־⁦15.5 °C⁩" },
      ],
      [
        { en: "20 °C calorie", he: "קלוריית ⁦20 °C⁩" },
        "4.1819 J",
        { en: "Warms 1 g of water from 19.5 to 20.5 °C", he: "מחממת ⁦1 g⁩ של מים מ־19.5 ל־⁦20.5 °C⁩" },
      ],
      [
        { en: "Mean calorie", he: "קלוריה ממוצעת" },
        "4.1900 J",
        { en: "A hundredth of the heat from 0 to 100 °C", he: "מאית מהחום שבין 0 ל־⁦100 °C⁩" },
      ],
      [
        { en: "Kilocalorie (food Calorie)", he: "קילו־קלוריה (קלוריית מזון)" },
        "4184 J",
        { en: "1000 thermochemical calories", he: "1000 קלוריות תרמוכימיות" },
      ],
      [
        { en: "British thermal unit", he: "יחידת חום בריטית (BTU)" },
        "1055.06 J",
        { en: "About the heat that warms 1 lb of water by 1 °F; 252 cal", he: "בערך החום שמחמם ⁦1 lb⁩ של מים ב־⁦1 °F⁩; ‏⁦252 cal⁩" },
      ],
      [
        { en: "Kilowatt-hour", he: "קילוואט־שעה" },
        "3,600,000 J",
        { en: "860 kcal", he: "⁦860 kcal⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1819–1824",
      title: { en: "Clément's calorie", he: "הקלוריה של קלמן" },
      text: {
        en: "Nicolas Clément uses the word in his Paris lectures as a unit of heat, for a kilogram of water.",
        he: "ניקולא קלמן משתמש במילה בהרצאותיו בפריז כיחידה של חום, לקילוגרם של מים.",
      },
    },
    {
      year: "1850",
      title: { en: "A price in work", he: "מחיר בעבודה" },
      text: {
        en: "[[person:james-prescott-joule|Joule]]'s final paddle-wheel experiments give 772 foot-pounds for the heat that warms a pound of water by 1 °F, which is 4.16 J for each calorie.",
        he: "הניסויים האחרונים של [[person:james-prescott-joule|ג׳ול]] בגלגל הכפות נותנים 772 רגל־ליברה לחום שמחמם ליברה של מים ב־⁦1 °F⁩, שהם ⁦4.16 J⁩ לכל קלוריה.",
      },
    },
    {
      year: "1852",
      title: { en: "The gram calorie", he: "קלוריית הגרם" },
      text: {
        en: "Pierre Favre and Jean Silbermann use the name for the heat that warms one gram of water.",
        he: "פייר פאבר וז׳אן זילברמן משתמשים בשם לחום שמחמם גרם אחד של מים.",
      },
    },
    {
      year: "1879",
      title: { en: "calorie and Calorie", he: "calorie ו־Calorie" },
      text: {
        en: "Marcellin Berthelot distinguishes the gram calorie from the kilogram calorie and proposes a capital C for the larger.",
        he: "מרסלן ברטלו מבחין בין קלוריית הגרם לקלוריית הקילוגרם ומציע C גדולה לגדולה מביניהן.",
      },
    },
    {
      year: "1887",
      title: { en: "Into nutrition", he: "אל התזונה" },
      text: {
        en: "Wilbur Atwater, professor at Wesleyan University, adopts the Calorie in an influential article on the energy of food.",
        he: "וילבור אטווטר, פרופסור באוניברסיטת וסליאן, מאמץ את הקלוריה במאמר רב־השפעה על האנרגיה של המזון.",
      },
    },
    {
      year: "1894",
      title: { en: "The word kilocalorie", he: "המילה קילו־קלוריה" },
      text: {
        en: "The physician Joseph Howard Raymond proposes the name kilocalorie for the large unit in a textbook of physiology.",
        he: "הרופא ג׳וזף הווארד ריימונד מציע את השם קילו־קלוריה ליחידה הגדולה בספר לימוד בפיזיולוגיה.",
      },
    },
    {
      year: "1948",
      title: { en: "The joule replaces it", he: "הג׳אול מחליף אותה" },
      text: {
        en: "The ninth General Conference on Weights and Measures adopts the joule as the unit of quantity of heat. The thermochemical calorie is set at exactly 4.184 J.",
        he: "הוועידה הכללית התשיעית למידות ולמשקלות מאמצת את הג׳אול כיחידה של כמות חום. הקלוריה התרמוכימית נקבעת ל־⁦4.184 J⁩ בדיוק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How many joules are in a calorie?", he: "כמה ג׳אול יש בקלוריה?" },
      answer: {
        en: "About 4.19. The thermochemical calorie is exactly 4.184 J, the 15 °C calorie is 4.186 J and the International Table calorie is exactly 4.1868 J.",
        he: "בערך 4.19. הקלוריה התרמוכימית היא ⁦4.184 J⁩ בדיוק, קלוריית ⁦15 °C⁩ היא ⁦4.186 J⁩, וקלוריית הטבלה הבין־לאומית היא ⁦4.1868 J⁩ בדיוק.",
      },
    },
    {
      question: { en: "Is a food Calorie the same as a calorie?", he: "האם קלוריה של מזון היא אותו דבר כמו קלוריה?" },
      answer: {
        en: "No. A food Calorie is a kilocalorie: 1000 small calories, or 4184 J. A label that says 100 Calories means 100 kcal.",
        he: "לא. קלוריה של מזון היא קילו־קלוריה: 1000 קלוריות קטנות, או ⁦4184 J⁩. תווית שכתוב בה 100 קלוריות מתכוונת ל־⁦100 kcal⁩.",
      },
    },
    {
      question: { en: "How do I convert kcal to kJ?", he: "איך ממירים kcal ל־kJ?" },
      answer: {
        en: "Multiply by 4.184. A meal of 500 kcal is 2092 kJ. To go from kilojoules to kilocalories divide by 4.184, or multiply by 0.239.",
        he: "מכפילים ב־4.184. ארוחה של ⁦500 kcal⁩ היא ⁦2092 kJ⁩. כדי לעבור מקילו־ג׳אול לקילו־קלוריות מחלקים ב־4.184, או מכפילים ב־0.239.",
      },
    },
    {
      question: { en: "Why is the calorie still used?", he: "למה עדיין משתמשים בקלוריה?" },
      answer: {
        en: "Out of habit, and because it is handy with water: a gram, a degree, a calorie. Nutrition in the United States and much of chemistry keep it. Physics and the International System of Units use the joule.",
        he: "מתוך הרגל, ומשום שהיא נוחה כשמדובר במים: גרם, מעלה, קלוריה. התזונה בארצות הברית וחלק גדול מהכימיה שומרים עליה. הפיזיקה ומערכת היחידות הבין־לאומית משתמשות בג׳אול.",
      },
    },
    {
      question: { en: "How many calories does it take to boil a litre of water?", he: "כמה קלוריות דרושות כדי להרתיח ליטר מים?" },
      answer: {
        en: "From 20 °C to 100 °C a litre needs about 80 kcal, which is 335 kJ. To turn all of it into steam takes a further 540 kcal.",
        he: "מ־⁦20 °C⁩ ל־⁦100 °C⁩ ליטר צריך בערך ⁦80 kcal⁩, שהם ⁦335 kJ⁩. כדי להפוך את כולו לקיטור דרושים עוד ⁦540 kcal⁩.",
      },
    },
  ],
  related: [
    "joule",
    "heat",
    "mechanical-equivalent-of-heat",
    "specific-heat-capacity",
    "calorimetry",
    "caloric-theory",
    "latent-heat",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Calorie",
      label: {
        en: "Calorie: Clément, Favre and Silbermann, Berthelot, Atwater and Raymond; the definitions; food labels",
        he: "קלוריה: קלמן, פאבר וזילברמן, ברטלו, אטווטר וריימונד; ההגדרות; תוויות מזון",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9",
      label: { en: "Every kind of calorie and British thermal unit in joules (SP 811, Appendix B.9)", he: "כל סוגי הקלוריות ויחידות החום הבריטיות בג׳אול (SP 811, נספח B.9)" },
      publisher: "NIST",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: {
        en: "Specific heat of liquid water from 0 to 100 °C at one atmosphere, used in the first figure",
        he: "החום הסגולי של מים נוזליים מ־0 עד ⁦100 °C⁩ בלחץ של אטמוספרה אחת, שמשמש באיור הראשון",
      },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-3",
      label: { en: "The decision of 1948: the joule as the unit of quantity of heat", he: "ההחלטה מ־1948: הג׳אול כיחידה של כמות חום" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Food_energy",
      label: {
        en: "Food energy: how it is measured, the Atwater figures and daily needs",
        he: "אנרגיה במזון: איך מודדים אותה, המספרים של אטווטר והצריכה היומית",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.jstor.org/stable/108427",
      label: { en: "James Prescott Joule, On the Mechanical Equivalent of Heat (1850)", he: "ג׳יימס פרסקוט ג׳ול, On the Mechanical Equivalent of Heat ‏(1850)" },
      publisher: "Royal Society, via JSTOR",
    },
    {
      url: "https://en.wikipedia.org/wiki/Orders_of_magnitude_(energy)",
      label: { en: "Energies from a molecule to the Sun, used in the second figure", he: "אנרגיות ממולקולה ועד השמש, שמשמשות באיור השני" },
      publisher: "Wikipedia",
    },
  ],
};
