import type { TermArticle } from "./types";

export const heatPump: TermArticle = {
  seo: {
    title: { en: "What Is a Heat Pump? Heat from Cold Air, Explained", he: "מהי משאבת חום? איך מוציאים חום מאוויר קר" },
    description: { en: "A heat pump warms a house with heat taken from outdoor air, soil or water. It delivers about three units of heat for each unit of electricity. Here is why.", he: "משאבת חום מחממת בית בחום שנלקח מאוויר החוץ, מהקרקע או ממים. היא מספקת בערך שלוש יחידות חום על כל יחידת חשמל. הנה ההסבר." },
  },
  definition: [
    {
      en: "A heat pump is a machine that takes [[term:heat|heat]] from a cold place and delivers it to a warm one, for the sake of the warm one. It heats a house with heat from the outdoor air, the soil or a river. It is built like a [[term:refrigerator|refrigerator]], whose cold side is put outdoors and whose warm side is in the house.",
      he: "משאבת חום היא מכונה שלוקחת [[term:heat|חום]] ממקום קר ומוסרת אותו למקום חם, למען המקום החם. היא מחממת בית בחום מאוויר החוץ, מהקרקע או מנהר. היא בנויה כמו [[term:refrigerator|מקרר]] שהצד הקר שלו נמצא בחוץ והצד החם שלו בתוך הבית.",
    },
    {
      en: "Air at 0 °C is cold to us, but it is far from having no energy to give. A fluid in the outdoor part is colder still, so heat flows from the air into it, and it boils. A compressor squeezes the vapour until it is warmer than the water in the radiators, and there it gives up its heat. The electricity pays for the squeezing only.",
      he: "אוויר ב־⁦0 °C⁩ קר בשבילנו, אבל עדיין יש בו הרבה אנרגיה שאפשר לקחת. הזורם שבחלק החיצוני קר עוד יותר, ולכן חום זורם אליו מהאוויר, והוא רותח. מדחס דוחס את האדים עד שהם חמים מהמים שברדיאטורים, ושם הם מוסרים את החום שלהם. החשמל משלם רק על הדחיסה.",
    },
    {
      scene: "HeatPumpSeasonScene",
      caption: { en: "A heat pump through one winter. The upper line is the limit set by nature, the lower one comes from tested machines, and the dotted one is an electric heater. The bars show how much of a winter's heat is needed at each outdoor temperature. Make the heating water hotter and watch the lines fall.", he: "משאבת חום לאורך חורף אחד. הקו העליון הוא הגבול שהטבע מציב, התחתון בא ממכונות שנבדקו, והמנוקד הוא תנור חשמלי. העמודות מראות כמה מהחום של החורף דרוש בכל טמפרטורת חוץ. חממו יותר את מי החימום וראו איך הקווים יורדים." },
    },
    {
      en: "What arrives is the heat from outdoors plus the work: $Q_h = Q_c + W$. An electric heater turns one unit of electricity into one unit of heat. A tested heat pump with outdoor air at 0 °C and water at 35 °C delivers 3.5 units, and 2.5 of them come from the air.",
      he: "מה שמגיע הוא החום מבחוץ ועוד העבודה: $Q_h = Q_c + W$. תנור חשמלי הופך יחידת חשמל אחת ליחידת חום אחת. משאבת חום שנבדקה, עם אוויר חוץ ב־⁦0 °C⁩ ומים ב־⁦35 °C⁩, מספקת 3.5 יחידות, ו־2.5 מהן באות מהאוויר.",
    },
  ],
  sections: [
    {
      title: { en: "What makes one good", he: "מה הופך משאבת חום לטובה" },
      blocks: [
        {
          en: "The number of units delivered for each unit of electricity is the [[term:coefficient-of-performance|coefficient of performance]]. It depends above all on how far the heat has to be lifted. A warm source helps, and so does heating water that need not be hot. Large radiators or pipes under the floor warm a room with water at 35 °C. Small radiators need 55 °C, and the same heat pump then gives 2.6 units instead of 3.5.",
          he: "מספר יחידות החום על כל יחידת חשמל הוא [[term:coefficient-of-performance|מקדם הביצועים]]. הוא תלוי יותר מכול בגובה שאליו צריך להרים את החום. מקור חם עוזר, וגם מי חימום שלא חייבים להיות חמים מאוד. רדיאטורים גדולים או צינורות מתחת לרצפה מחממים חדר במים ב־⁦35 °C⁩. רדיאטורים קטנים צריכים ⁦55 °C⁩, ואז אותה משאבת חום נותנת 2.6 יחידות במקום 3.5.",
        },
        {
          en: "In hard frost a heat pump on outdoor air is at its weakest just when the house needs most. Such hours are few in many climates, so the average over a season says more than the worst day. Soil a few metres down stays near 10 °C all year and avoids the problem, at the price of drilling or digging.",
          he: "בכפור קשה משאבת חום שפועלת על אוויר החוץ חלשה ביותר בדיוק כשהבית צריך הכי הרבה. באקלימים רבים שעות כאלה מעטות, ולכן הממוצע של עונה שלמה אומר יותר מהיום הגרוע ביותר. בעומק של כמה מטרים הקרקע נשארת כל השנה קרוב ל־⁦10 °C⁩, והבעיה נחסכת, במחיר של קידוח או חפירה.",
        },
      ],
    },
    {
      title: { en: "Heat pump, gas boiler or electric heater", he: "משאבת חום, דוד גז או תנור חשמלי" },
      blocks: [
        {
          en: "Is it cleaner to burn gas at home, or to burn fuel in a power station and drive a heat pump? A boiler that uses 90 % of its fuel releases 201 g of $\\mathrm{CO_2}$ for each kilowatt-hour of heat. For the heat pump the answer is the $\\mathrm{CO_2}$ of the electricity divided by its average rating. The two are equal when a kilowatt-hour of electricity causes 201 g times that rating.",
          he: "מה נקי יותר, לשרוף גז בבית או לשרוף דלק בתחנת כוח ולהפעיל משאבת חום? דוד שמנצל ⁦90 %⁩ מהדלק שלו פולט ⁦201 g⁩ של $\\mathrm{CO_2}$ על כל קילוואט־שעה של חום. במשאבת חום התשובה היא ה־$\\mathrm{CO_2}$ של החשמל חלקי המקדם הממוצע שלה. השתיים שוות כשקילוואט־שעה של חשמל גורם לפליטה של ⁦201 g⁩ כפול המקדם הזה.",
        },
        {
          scene: "HeatingEmissionsScene",
          caption: { en: "Carbon dioxide for one kilowatt-hour of warmth. The level line is a gas boiler, the steep one an electric heater, the flat one a heat pump. Move along the graph to change how clean the electricity is, then make the heat pump better or worse.", he: "פחמן דו־חמצני על קילוואט־שעה אחד של חום. הקו האופקי הוא דוד גז, התלול הוא תנור חשמלי והמתון הוא משאבת חום. נועו לאורך הגרף כדי לשנות את מידת הניקיון של החשמל, ואחר כך שפרו את משאבת החום או הרעו אותה." },
        },
        {
          en: "With an average rating of 3.7 the crossing lies at 744 g. The world's electricity caused 458 g per kilowatt-hour in 2025, that of the European Union 210 g and that of India 670 g. All three lie below the crossing. For a plain electric heater the crossing is at 201 g, and none of the three gets there. The comparison leaves out leaks: gas lost from pipes counts against the boiler, and lost [[term:refrigerant|refrigerant]] against the heat pump.",
          he: "במקדם ממוצע של 3.7 נקודת החיתוך נמצאת ב־⁦744 g⁩. החשמל בעולם גרם ב־2025 לפליטה של ⁦458 g⁩ לקילוואט־שעה, זה של האיחוד האירופי ל־⁦210 g⁩ וזה של הודו ל־⁦670 g⁩. שלושתם נמצאים מתחת לנקודת החיתוך. בתנור חשמלי פשוט נקודת החיתוך היא ב־⁦201 g⁩, ואף אחד מהשלושה לא מגיע לשם. ההשוואה אינה כוללת דליפות: גז שאובד מצינורות נזקף לחובת הדוד, ו[[term:refrigerant|חומר קירור]] שאובד נזקף לחובת משאבת החום.",
        },
        {
          en: "[[/thermodynamics/refrigerators-and-heat-pumps|Refrigerators and heat pumps]] derives the limit and follows a machine through a whole season.",
          he: "העמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]] מוצא את הגבול ועוקב אחרי מכונה לאורך עונה שלמה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathrm{COP}_{\\text{pump}} = \\frac{Q_h}{W}",
      text: { en: "Heat delivered for each unit of work.", he: "החום שנמסר על כל יחידת עבודה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP}_{\\text{pump}} \\le \\frac{T_h}{T_h - T_c}",
      text: { en: "The limit. T_h is the temperature of the heating water, T_c that of the source, both in kelvin. From 0 °C to 35 °C it is 8.8.", he: "הגבול. ⁦T_h⁩ היא הטמפרטורה של מי החימום, ו־⁦T_c⁩ היא זו של המקור, שתיהן בקלווין. מ־⁦0 °C⁩ ל־⁦35 °C⁩ הוא 8.8." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\frac{Q_c}{Q_h} = 1 - \\frac{1}{\\mathrm{COP}_{\\text{pump}}}",
      text: { en: "Share of the heat that comes from outdoors. At a rating of 3.5 it is 71 %.", he: "החלק מהחום שבא מבחוץ. במקדם של 3.5 הוא ⁦71 %⁩." },
    },
  ],
  table: {
    title: { en: "Ratings of tested heat pumps", he: "המקדמים של משאבות חום שנבדקו" },
    intro: { en: "Heat delivered for each unit of electricity, from a fit to manufacturers' test data. The authors of the fit take 15 % off for real houses.", he: "החום שנמסר על כל יחידת חשמל, לפי התאמה לנתוני בדיקה של יצרנים. מחברי ההתאמה מורידים ⁦15 %⁩ בשביל בתים אמיתיים." },
    header: [{ en: "Source", he: "המקור" }, { en: "Water at 35 °C", he: "מים ב־⁦35 °C⁩" }, { en: "Water at 45 °C", he: "מים ב־⁦45 °C⁩" }, { en: "Water at 55 °C", he: "מים ב־⁦55 °C⁩" }],
    rows: [
      [{ en: "Air at −10 °C", he: "אוויר ב־⁦−10 °C⁩" }, "3.0", "2.6", "2.3"],
      [{ en: "Air at 0 °C", he: "אוויר ב־⁦0 °C⁩" }, "3.5", "3.0", "2.6"],
      [{ en: "Air at 10 °C", he: "אוויר ב־⁦10 °C⁩" }, "4.1", "3.5", "3.0"],
      [{ en: "Soil at 10 °C", he: "קרקע ב־⁦10 °C⁩" }, "5.1", "3.8", "2.8"],
      [{ en: "Electric heater", he: "תנור חשמלי" }, "1", "1", "1"],
    ],
  },
  timeline: [
    {
      year: "1852",
      title: { en: "Thomson's proposal", he: "ההצעה של תומסון" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], shows that a heat engine run backwards could warm buildings with less fuel than a fire.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מראה שמנוע חום שפועל לאחור יכול לחמם בניינים בפחות דלק מאש." },
    },
    {
      year: "1857",
      title: { en: "Salt from a pump", he: "מלח ממשאבה" },
      text: { en: "Peter von Rittinger in Austria starts a machine of 14 kW at the salt works of Ebensee. It is the first known attempt to use the idea for heating, and it remains an experiment.", he: "פטר פון ריטינגר באוסטריה מפעיל מכונה של ⁦14 kW⁩ במפעל המלח של אבנזה. זה הניסיון הראשון הידוע להשתמש ברעיון לחימום, והוא נשאר בגדר ניסוי." },
    },
    {
      year: "1912",
      title: { en: "Heat from the ground", he: "חום מהאדמה" },
      text: { en: "The Swiss engineer Heinrich Zoelly patents an electric heat pump that takes its heat from the soil. The technology is not ready for it.", he: "המהנדס השווייצרי היינריך צלי רושם פטנט על משאבת חום חשמלית שלוקחת את החום שלה מהקרקע. הטכנולוגיה עוד לא בשלה לכך." },
    },
    {
      year: { en: "1927 to 1928", he: "1927 עד 1928" },
      title: { en: "One man's house", he: "הבית של אדם אחד" },
      text: { en: "Graeme Haldane installs a heat pump for his home in Scotland and his office in London.", he: "גריים הולדיין מתקין משאבת חום בביתו בסקוטלנד ובמשרדו בלונדון." },
    },
    {
      year: "1938",
      title: { en: "Zürich town hall", he: "בית העירייה של ציריך" },
      text: { en: "A heat pump takes heat from the river Limmat and replaces wood stoves. Over the first winter it delivers 2.16 units of heat for each unit of electricity. It runs for 63 years.", he: "משאבת חום לוקחת חום מנהר הלימאט ומחליפה תנורי עצים. בחורף הראשון היא מספקת 2.16 יחידות חום על כל יחידת חשמל. היא פועלת 63 שנה." },
    },
    {
      year: "2021",
      title: { en: "A tenth of the world's heating", he: "עשירית מהחימום בעולם" },
      text: { en: "Heat pumps meet about 10 % of the need for space heating worldwide, by the estimate of the International Energy Agency.", he: "משאבות חום מספקות בערך ⁦10 %⁩ מהצורך בחימום מבנים בעולם, לפי אומדן של סוכנות האנרגיה הבין־לאומית." },
    },
  ],
  questions: [
    {
      question: { en: "How can a heat pump take heat from cold air?", he: "איך משאבת חום יכולה לקחת חום מאוויר קר?" },
      answer: { en: "Its fluid is colder than the air. Heat flows from the air at 0 °C into a fluid at, for example, −8 °C, the natural way. The compressor then makes the fluid warmer than the house.", he: "הזורם שבתוכה קר מהאוויר. חום זורם מהאוויר שב־⁦0 °C⁩ אל זורם שב־⁦−8 °C⁩, למשל, בכיוון הטבעי. אחר כך המדחס מחמם את הזורם עד שהוא חם מהבית." },
    },
    {
      question: { en: "Does a heat pump create energy?", he: "האם משאבת חום יוצרת אנרגיה?" },
      answer: { en: "No. For 3.5 units of heat, one comes from the electricity and 2.5 were taken from the outdoor air, which is left a little colder.", he: "לא. מתוך 3.5 יחידות חום, אחת באה מהחשמל ו־2.5 נלקחו מאוויר החוץ, שנשאר קר במעט." },
    },
    {
      question: { en: "Does a heat pump work below freezing?", he: "האם משאבת חום פועלת מתחת לאפס?" },
      answer: { en: "Yes, with a lower rating. The tested machines still deliver about 3 units of heat for each unit of electricity at −10 °C, if the heating water is at 35 °C.", he: "כן, במקדם נמוך יותר. המכונות שנבדקו עדיין מספקות בערך 3 יחידות חום על כל יחידת חשמל ב־⁦−10 °C⁩, אם מי החימום ב־⁦35 °C⁩." },
    },
    {
      question: { en: "What is the difference between a heat pump and an air conditioner?", he: "מה ההבדל בין משאבת חום למזגן?" },
      answer: { en: "An air conditioner puts the cold side in the room and the warm side outdoors. Many machines have a valve that swaps the two, so they cool in summer and heat in winter.", he: "במזגן הצד הקר נמצא בחדר והצד החם בחוץ. במכונות רבות יש שסתום שמחליף ביניהם, ולכן הן מקררות בקיץ ומחממות בחורף." },
    },
    {
      question: { en: "Is a heat pump better for the climate than a gas boiler?", he: "האם משאבת חום טובה לאקלים יותר מדוד גז?" },
      answer: { en: "With the average electricity of most large countries, yes. The balance tips only if a kilowatt-hour of electricity causes more $\\mathrm{CO_2}$ than about 200 g times the rating of the heat pump.", he: "עם החשמל הממוצע של רוב המדינות הגדולות, כן. המאזן מתהפך רק אם קילוואט־שעה של חשמל גורם ליותר $\\mathrm{CO_2}$ מאשר בערך ⁦200 g⁩ כפול המקדם של משאבת החום." },
    },
  ],
  related: ["refrigerator", "coefficient-of-performance", "reverse-carnot-cycle", "vapour-compression-cycle", "refrigerant", "heat-engine", "efficiency"],
  links: [
    {
      url: "https://www.zogg-engineering.ch/publi/historyhp.pdf",
      label: { en: "History of heat pumps: Swiss contributions and international milestones (Zogg, 2008)", he: "ההיסטוריה של משאבות החום: תרומות שווייצריות ואבני דרך בעולם (צוג, 2008), באנגלית" },
      publisher: "Swiss Federal Office of Energy",
    },
    {
      url: "https://doi.org/10.1038/s41597-019-0199-y",
      label: { en: "Time series of heat demand and heat pump efficiency: fits to test data (Ruhnau, Hirth and Praktiknjo, 2019)", he: "סדרות זמן של הצורך בחום ושל יעילות משאבות חום: התאמות לנתוני בדיקה (רוהנאו, הירט ופרקטיקניו, 2019), באנגלית" },
      publisher: "Scientific Data",
    },
    {
      url: "https://www.iea.org/reports/the-future-of-heat-pumps/executive-summary",
      label: { en: "The Future of Heat Pumps, executive summary (2022)", he: "העתיד של משאבות החום, תקציר מנהלים (2022), באנגלית" },
      publisher: "International Energy Agency",
    },
    {
      url: "https://ember-energy.org/app/uploads/2026/04/Global-Electricity-Review-2026.pdf",
      label: { en: "Global Electricity Review 2026: emissions of a kilowatt-hour", he: "סקירת החשמל העולמית 2026: הפליטות של קילוואט־שעה, באנגלית" },
      publisher: "Ember",
    },
    {
      url: "https://www.law.cornell.edu/cfr/text/40/appendix-Table_C-1_to_subpart_C_of_part_98",
      label: { en: "Carbon dioxide from burning natural gas, 40 CFR 98, Table C-1", he: "פחמן דו־חמצני משרפת גז טבעי, ⁦40 CFR 98⁩, טבלה ⁦C-1⁩, באנגלית" },
      publisher: "Legal Information Institute",
    },
    {
      url: "https://en.wikipedia.org/wiki/Condensing_boiler",
      label: { en: "Efficiency of condensing boilers", he: "הנצילות של דודי עיבוי" },
      publisher: "Wikipedia",
    },
  ],
};
