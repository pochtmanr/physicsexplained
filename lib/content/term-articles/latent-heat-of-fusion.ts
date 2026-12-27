import type { TermArticle } from "./types";

export const latentHeatOfFusion: TermArticle = {
  seo: {
    title: { en: "Latent Heat of Fusion: Definition, Ice Value, Table", he: "החום הכמוס של ההתכה: הגדרה, הערך לקרח וטבלה" },
    description: {
      en: "The latent heat of fusion is the heat that melts one kilogram of a solid at its melting point: 334 kJ/kg for ice. Meaning, formula, values and examples.",
      he: "החום הכמוס של ההתכה הוא החום שמתיך קילוגרם אחד של מוצק בנקודת ההתכה שלו: ⁦334 kJ/kg⁩ בקרח. משמעות, נוסחה, ערכים ודוגמאות.",
    },
  },
  definition: [
    {
      en: "The latent heat of fusion, $L_f$, is the [[term:heat|heat]] needed to melt one kilogram of a solid at its melting point, without making it any warmer. For ice it is 334 kJ/kg, which is 80 calories per gram or 6.01 kJ per mole. The same heat comes out again when the liquid freezes.",
      he: "החום הכמוס של ההתכה, $L_f$, הוא ה[[term:heat|חום]] הדרוש כדי להתיך קילוגרם אחד של מוצק בנקודת ההתכה שלו, בלי לחמם אותו כלל. בקרח הוא ⁦334 kJ/kg⁩, שהם 80 קלוריות לגרם או ⁦6.01 kJ⁩ למול. אותו חום יוצא בחזרה כשהנוזל קופא.",
    },
    {
      en: "For water this is a large amount. The 334 kJ that melt a kilogram of ice at 0 °C would warm that kilogram, once melted, from 0 °C to 80 °C. Fusion here is the old word for melting, from the Latin for pouring.",
      he: "במים זו כמות גדולה. ⁦334 kJ⁩ שמתיכים קילוגרם קרח ב־⁦0 °C⁩ היו מחממים את אותו קילוגרם, אחרי שניתך, מ־⁦0 °C⁩ ל־⁦80 °C⁩. השם האנגלי, fusion, הוא מילה ישנה להתכה, מהמילה הלטינית ליציקה.",
    },
    {
      en: "A drink with ice shows how much the melting counts for. The ice does two things: it melts, taking in its latent heat at 0 °C, and its meltwater then warms up to the temperature of the drink. The figure draws both as a balance of heat.",
      he: "משקה עם קרח מראה כמה ההתכה חשובה. הקרח עושה שני דברים: הוא ניתך, וקולט את החום הכמוס שלו ב־⁦0 °C⁩, ואחר כך המים שנוצרו ממנו מתחממים עד הטמפרטורה של המשקה. האיור מציג את שניהם כמאזן חום.",
    },
    {
      scene: "MeltingIceDrinkScene",
      caption: {
        en: "Ice at 0 °C in a 250 g drink, as a balance of heat. The drink's line falls as it gives up heat. The ice's line stays flat while the ice melts and rises once it is meltwater. Where they cross is the final temperature. The dashed line is water at 0 °C used in place of the ice.",
        he: "קרח ב־⁦0 °C⁩ במשקה של ⁦250 g⁩, כמאזן חום. הקו של המשקה יורד ככל שהוא מוסר חום. הקו של הקרח אופקי כל עוד הקרח ניתך, ועולה כשהוא כבר מים. במקום שהקווים נחתכים נמצאת הטמפרטורה הסופית. הקו המקווקו הוא מים ב־⁦0 °C⁩ במקום הקרח.",
      },
    },
    {
      en: "A 20 g cube in a drink at 20 °C cools it to 12.6 °C. Of that fall, 6.4 K comes from the melting and 1.0 K from the cold meltwater. Pour in 20 g of water at 0 °C instead and the drink ends at 18.5 °C. Ice cools mainly by melting, not by being cold.",
      he: "קובייה של ⁦20 g⁩ במשקה ב־⁦20 °C⁩ מקררת אותו ל־⁦12.6 °C⁩. מהירידה הזאת, ⁦6.4 K⁩ באים מההתכה ו־⁦1.0 K⁩ מהמים הקרים שנוצרו. אם תמזגו במקומה ⁦20 g⁩ של מים ב־⁦0 °C⁩, המשקה יגיע ל־⁦18.5 °C⁩. קרח מקרר בעיקר בכך שהוא ניתך, ולא בכך שהוא קר.",
    },
  ],
  sections: [
    {
      title: { en: "Why melting takes heat", he: "למה התכה דורשת חום" },
      blocks: [
        {
          en: "In a solid the molecules sit at fixed places in a [[term:crystal-lattice|crystal lattice]] and can only tremble about them. In the liquid they still touch, but they slide past each other. To get from one to the other the bonds that hold the lattice in shape must be loosened, and that takes energy. It goes into the [[term:potential-energy|potential energy]] of the molecules, not into their motion, so the [[term:temperature|temperature]] stays at the melting point until the last crystal is gone.",
          he: "במוצק המולקולות יושבות במקומות קבועים ב[[term:crystal-lattice|סריג גבישי]] ויכולות רק לרטוט סביבם. בנוזל הן עדיין נוגעות זו בזו, אבל מחליקות זו על פני זו. כדי לעבור ממצב אחד לאחר צריך לרפות את הקשרים שמחזיקים את צורת הסריג, וזה דורש אנרגיה. היא נכנסת ל[[term:potential-energy|אנרגיה הפוטנציאלית]] של המולקולות ולא לתנועה שלהן, ולכן ה[[term:temperature|טמפרטורה]] נשארת בנקודת ההתכה עד שנעלם הגביש האחרון.",
        },
        {
          en: "Melting does not pull the molecules apart; boiling does. That is why the latent heat of fusion of water is only about a seventh of its [[term:latent-heat-of-vaporisation|latent heat of vaporisation]], 334 against 2260 kJ/kg. Turning ice straight into vapour at 0 °C takes about 2830 kJ/kg, and melting accounts for 12 % of it.",
          he: "ההתכה אינה מפרידה את המולקולות זו מזו; הרתיחה כן. לכן החום הכמוס של ההתכה במים הוא רק בערך שביעית מ[[term:latent-heat-of-vaporisation|החום הכמוס של האידוי]], 334 לעומת ⁦2260 kJ/kg⁩. הפיכת קרח ישר לאדים ב־⁦0 °C⁩ דורשת בערך ⁦2830 kJ/kg⁩, וההתכה אחראית ל־⁦12 %⁩ מהם.",
        },
      ],
    },
    {
      title: { en: "Freezing gives it back", he: "הקיפאון מחזיר אותו" },
      blocks: [
        {
          en: "Water at 0 °C cannot turn to ice until 334 kJ has been taken out of each kilogram. That is why a freezer takes far longer to freeze water than to chill it: cooling a kilogram from 20 °C to 0 °C removes 84 kJ, and freezing it removes four times as much. Black used the same argument for spring: if a little heat were enough, he said, the melting of snow would cause violent floods every year.",
          he: "מים ב־⁦0 °C⁩ אינם יכולים להפוך לקרח עד שמוציאים ⁦334 kJ⁩ מכל קילוגרם. לכן למקפיא נדרש הרבה יותר זמן להקפיא מים מאשר לקרר אותם: קירור של קילוגרם מ־⁦20 °C⁩ ל־⁦0 °C⁩ מוציא ⁦84 kJ⁩, והקפאה שלו מוציאה פי ארבעה. בלק השתמש באותו נימוק על האביב: אילו הספיק מעט חום, אמר, הפשרת השלג הייתה גורמת שיטפונות עזים בכל שנה.",
        },
        {
          en: "The heat released on freezing can be seen directly in [[term:supercooling|supercooled]] water. Clean water can be cooled several degrees below 0 °C and stay liquid. Drop in a crystal of ice and needles of ice shoot through it, while the temperature jumps up to 0 °C. The freezing itself has warmed the water.",
          he: "את החום שמשתחרר בקיפאון אפשר לראות ישירות במים ב[[term:supercooling|קירור יתר]]. מים נקיים אפשר לקרר כמה מעלות מתחת ל־⁦0 °C⁩ והם יישארו נוזל. הכניסו גביש קרח, ומחטי קרח מתפשטות בהם במהירות, והטמפרטורה קופצת ל־⁦0 °C⁩. הקיפאון עצמו חימם את המים.",
        },
        {
          scene: "SupercoolingScene",
          caption: {
            en: "Supercooled water, seeded with a crystal of ice. Ice spreads and the temperature rises to 0 °C, where the freezing stops. Only part of the water has frozen: the latent heat it gave out is what warmed the rest. Set how cold the water starts.",
            he: "מים בקירור יתר שהוכנס אליהם גביש קרח. הקרח מתפשט והטמפרטורה עולה ל־⁦0 °C⁩, ושם הקיפאון נעצר. רק חלק מהמים קפא: החום הכמוס שהוא פלט חימם את השאר. קבעו כמה קרים המים בהתחלה.",
          },
        },
        {
          en: "The fraction that freezes follows from a balance. The heat given out by the part that freezes, $f\\,m\\,L_f$, warms the whole mass by the $\\Delta T$ it was below zero, so $f = c\\,\\Delta T / L_f$. For water at −8 °C this is $4186 \\times 8 / 334\\,000 = 0.10$. One tenth freezes; the rest is water at 0 °C.",
          he: "החלק שקופא נובע ממאזן. החום שפולט החלק שקופא, $f\\,m\\,L_f$, מחמם את כל המסה ב־$\\Delta T$ שבו הייתה מתחת לאפס, ולכן $f = c\\,\\Delta T / L_f$. במים ב־⁦−8 °C⁩ מקבלים $4186 \\times 8 / 334\\,000 = 0.10$. עשירית קופאת; השאר הוא מים ב־⁦0 °C⁩.",
        },
      ],
    },
    {
      title: { en: "How it was first measured", he: "איך מדדו אותו לראשונה" },
      blocks: [
        {
          en: "[[person:joseph-black|Joseph Black]] measured it twice, about 1761, in the units of his day: Fahrenheit degrees of an equal mass of water. In the first experiment he hung a glass of ice and a glass of water in a hall at 47 °F and compared how long each took to reach 40 °F. The ice needed 21 times as long, which gave him 139 degrees. In the second he put a lump of ice into an equal mass of water at 176 °F. When the ice had melted, the whole was at the freezing point: $176 - 32 = 144$ degrees.",
          he: "[[person:joseph-black|ג׳וזף בלק]] מדד אותו פעמיים, בערך ב־1761, ביחידות של זמנו: מעלות פרנהייט של מסה שווה של מים. בניסוי הראשון תלה כוס של קרח וכוס של מים באולם ב־⁦47 °F⁩, והשווה כמה זמן נדרש לכל אחת כדי להגיע ל־⁦40 °F⁩. לקרח נדרש זמן ארוך פי 21, ומזה קיבל 139 מעלות. בניסוי השני הכניס גוש קרח למסה שווה של מים ב־⁦176 °F⁩. כשהקרח ניתך, הכול היה בנקודת הקיפאון: $176 - 32 = 144$ מעלות.",
        },
        {
          en: "A Fahrenheit degree is five ninths of a kelvin, so his two results are 77 and 80 calories per gram, or 323 and 335 kJ/kg. The value used today, 333.55 kJ/kg, lies between them. The second method, mixing and reading a final temperature, is still how the measurement is made in a school laboratory: it is [[term:calorimetry|calorimetry]] by the method of mixtures.",
          he: "מעלת פרנהייט היא חמש תשיעיות של קלווין, ולכן שתי התוצאות שלו הן 77 ו־80 קלוריות לגרם, או 323 ו־⁦335 kJ/kg⁩. הערך המקובל היום, ⁦333.55 kJ/kg⁩, נמצא ביניהן. השיטה השנייה, לערבב ולקרוא טמפרטורה סופית, היא עדיין הדרך שבה עושים את המדידה במעבדה בבית הספר: זוהי [[term:calorimetry|קלורימטריה]] בשיטת התערובות.",
        },
      ],
    },
    {
      title: { en: "Other substances", he: "חומרים אחרים" },
      blocks: [
        {
          en: "Per kilogram, water has one of the larger latent heats of fusion among everyday materials. Lead takes 23 kJ/kg and mercury 11 kJ/kg, partly because their atoms are heavy: a kilogram holds few of them. Per mole the spread is smaller: 6.01 kJ for water, 4.77 kJ for lead, 2.29 kJ for mercury. Silicon is far above them all, at 50.2 kJ per mole or 1790 kJ/kg.",
          he: "לקילוגרם, למים יש אחד מערכי החום הכמוס של ההתכה הגדולים בין החומרים היומיומיים. עופרת קולטת ⁦23 kJ/kg⁩ וכספית ⁦11 kJ/kg⁩, בין השאר מפני שהאטומים שלהן כבדים: בקילוגרם יש מעט מהם. למול הפיזור קטן יותר: ⁦6.01 kJ⁩ במים, ⁦4.77 kJ⁩ בעופרת, ⁦2.29 kJ⁩ בכספית. הצורן נמצא הרבה מעל כולם, עם ⁦50.2 kJ⁩ למול או ⁦1790 kJ/kg⁩.",
        },
        {
          en: "Materials with a large $L_f$ and a convenient melting point are used to store heat. Paraffin wax melts between 46 and 68 °C and takes 200 to 220 kJ/kg; sodium acetate trihydrate melts at 58 °C and takes 264 to 289 kJ/kg. A block of such a material soaks up heat as it melts and gives it back at the same temperature as it sets.",
          he: "בחומרים שיש להם $L_f$ גדול ונקודת התכה נוחה משתמשים לאגירת חום. שעוות פרפין ניתכת בין 46 ל־⁦68 °C⁩ וקולטת 200 עד ⁦220 kJ/kg⁩; נתרן אצטט טרי־הידרט ניתך ב־⁦58 °C⁩ וקולט 264 עד ⁦289 kJ/kg⁩. גוש של חומר כזה קולט חום כשהוא ניתך, ומחזיר אותו באותה טמפרטורה כשהוא מתמצק.",
        },
        {
          en: "The latent heat of fusion is almost always positive: melting takes heat in. Helium is the one known exception. Below 0.3 K, helium-3 under pressure gives out heat as it melts, so warming the liquid makes it freeze.",
          he: "החום הכמוס של ההתכה הוא כמעט תמיד חיובי: ההתכה קולטת חום. הליום הוא החריג היחיד הידוע. מתחת ל־⁦0.3 K⁩, הליום־3 תחת לחץ פולט חום כשהוא ניתך, ולכן חימום של הנוזל גורם לו לקפוא.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,L_f",
      text: {
        en: "Heat Q that melts a mass m of solid at its melting point. The same Q is given out when the mass freezes. For ice L_f = 334 kJ/kg.",
        he: "החום Q שמתיך מסה m של מוצק בנקודת ההתכה שלו. אותו Q נפלט כשהמסה קופאת. בקרח ⁦L_f = 334 kJ/kg⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "m_d\\,c\\,(T_0 - T) = m_i\\,L_f + m_i\\,c\\,T",
      text: {
        en: "Ice of mass m_i at 0 °C in a drink of mass m_d at T₀ degrees Celsius: the heat the drink loses melts the ice and warms the meltwater to the final temperature T. It holds when all the ice melts.",
        he: "קרח במסה m_i ב־⁦0 °C⁩ במשקה במסה m_d שהטמפרטורה שלו T₀ מעלות צלזיוס: החום שהמשקה מאבד מתיך את הקרח ומחמם את המים שנוצרו עד הטמפרטורה הסופית T. הנוסחה נכונה כשכל הקרח ניתך.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "f = \\frac{c\\,\\Delta T}{L_f}",
      text: {
        en: "Fraction of supercooled water that freezes when it is seeded, if it started ΔT below the freezing point. About 1.25 % for each degree.",
        he: "החלק של מים בקירור יתר שקופא כשמכניסים אליהם גביש, אם התחילו ΔT מתחת לנקודת הקיפאון. בערך ⁦1.25 %⁩ לכל מעלה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "L_f = 334\\ \\text{kJ/kg} = 79.8\\ \\text{cal/g} = 6.01\\ \\text{kJ/mol}",
      text: {
        en: "The value for ice in three units. The calorie here is the 15 °C calorie, 4.186 J; a mole of water is 18.015 g.",
        he: "הערך של קרח בשלוש יחידות. הקלוריה כאן היא הקלוריה של ⁦15 °C⁩, ‏⁦4.186 J⁩; מול של מים הוא ⁦18.015 g⁩.",
      },
    },
  ],
  table: {
    title: { en: "Latent heat of fusion of some substances", he: "החום הכמוס של ההתכה בכמה חומרים" },
    intro: {
      en: "In kJ/kg, which is the same number as J/g, at the melting point under atmospheric pressure. Ranges are for materials whose make-up varies.",
      he: "ב־⁦kJ/kg⁩, שהוא אותו מספר כמו ב־⁦J/g⁩, בנקודת ההתכה בלחץ אטמוספרי. טווחים ניתנים לחומרים שהרכבם משתנה.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "Melting point", he: "נקודת התכה" },
      { en: "L_f, kJ/kg", he: "⁦L_f, kJ/kg⁩" },
    ],
    rows: [
      [{ en: "Silicon", he: "צורן" }, "1414 °C", "1790"],
      [{ en: "Water (ice)", he: "מים (קרח)" }, "0 °C", "334"],
      [{ en: "Ammonia", he: "אמוניה" }, "−77.7 °C", "332"],
      [{ en: "Sodium acetate trihydrate", he: "נתרן אצטט טרי־הידרט" }, "58 °C", "264–289"],
      [{ en: "Paraffin wax", he: "שעוות פרפין" }, "46–68 °C", "200–220"],
      [{ en: "Benzene", he: "בנזן" }, "5.5 °C", "127"],
      [{ en: "Ethanol", he: "אתנול" }, "−114 °C", "108"],
      [{ en: "Gallium", he: "גליום" }, "29.8 °C", "80.4"],
      [{ en: "Methane", he: "מתאן" }, "−182.5 °C", "59"],
      [{ en: "Nitrogen", he: "חנקן" }, "−210 °C", "25.7"],
      [{ en: "Lead", he: "עופרת" }, "327.5 °C", "23.0"],
      [{ en: "Oxygen", he: "חמצן" }, "−219 °C", "13.9"],
      [{ en: "Mercury", he: "כספית" }, "−38.8 °C", "11.4"],
    ],
  },
  timeline: [
    {
      year: "1724",
      title: { en: "Water below freezing", he: "מים מתחת לנקודת הקיפאון" },
      text: {
        en: "[[person:daniel-fahrenheit|Daniel Fahrenheit]] reports water that stayed liquid several degrees below its freezing point, and warmed to that point when it suddenly began to freeze.",
        he: "[[person:daniel-fahrenheit|דניאל פרנהייט]] מדווח על מים שנשארו נוזל כמה מעלות מתחת לנקודת הקיפאון שלהם, והתחממו אליה כשהתחילו פתאום לקפוא.",
      },
    },
    {
      year: { en: "About 1761", he: "בערך 1761" },
      title: { en: "139 degrees", he: "139 מעלות" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] compares a glass of ice and a glass of water warming in the same hall, and finds that melting hides enough heat to warm the water by 139 °F.",
        he: "[[person:joseph-black|ג׳וזף בלק]] משווה כוס של קרח וכוס של מים שמתחממות באותו אולם, ומוצא שההתכה מסתירה חום שדי בו כדי לחמם את המים ב־⁦139 °F⁩.",
      },
    },
    {
      year: "1762",
      title: { en: "Told in Glasgow", he: "הדיווח בגלזגו" },
      text: {
        en: "Black describes his work to colleagues at the University of Glasgow. A second method, ice melted in an equal mass of hot water, had given him 144 °F; the modern value is 143.6.",
        he: "בלק מתאר את עבודתו לעמיתים באוניברסיטת גלזגו. שיטה שנייה, קרח שניתך במסה שווה של מים חמים, נתנה לו ⁦144 °F⁩; הערך המודרני הוא 143.6.",
      },
    },
    {
      year: "1803",
      title: { en: "In print at last", he: "סוף סוף בדפוס" },
      text: {
        en: "The measurements appear in Black's *Lectures on the Elements of Chemistry*, edited by John Robison four years after Black's death.",
        he: "המדידות מופיעות ב־*Lectures on the Elements of Chemistry* של בלק, בעריכת ג׳ון רוביסון, ארבע שנים אחרי מותו של בלק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the latent heat of fusion of ice?", he: "מהו החום הכמוס של ההתכה של קרח?" },
      answer: {
        en: "334 kJ/kg, to three figures. That is 334 J for each gram, about 80 cal/g, or 6.01 kJ/mol.",
        he: "⁦334 kJ/kg⁩, בשלוש ספרות. אלה ⁦334 J⁩ לכל גרם, בערך ⁦80 cal/g⁩, או ⁦6.01 kJ/mol⁩.",
      },
    },
    {
      question: { en: "Is the latent heat of fusion the same as the heat of freezing?", he: "האם החום הכמוס של ההתכה זהה לחום הקיפאון?" },
      answer: {
        en: "Yes, with the direction reversed. A kilogram of water gives out 334 kJ as it freezes, exactly what the ice took in to melt.",
        he: "כן, בכיוון ההפוך. קילוגרם מים פולט ⁦334 kJ⁩ כשהוא קופא, בדיוק מה שהקרח קלט כדי להינתך.",
      },
    },
    {
      question: { en: "Why does ice at 0 °C cool a drink better than water at 0 °C?", he: "למה קרח ב־⁦0 °C⁩ מקרר משקה טוב יותר ממים ב־⁦0 °C⁩?" },
      answer: {
        en: "Because the ice must first melt, and melting 1 g takes 334 J. Warming the meltwater by 10 degrees afterwards takes only 42 J more.",
        he: "כי הקרח צריך קודם להינתך, והתכה של ⁦1 g⁩ דורשת ⁦334 J⁩. חימום המים שנוצרו ב־10 מעלות אחר כך דורש רק עוד ⁦42 J⁩.",
      },
    },
    {
      question: { en: "Does the temperature of ice rise while it melts?", he: "האם הטמפרטורה של קרח עולה בזמן שהוא ניתך?" },
      answer: {
        en: "No. A mixture of ice and water stays at 0 °C until all the ice has melted, however fast it is heated, provided it is stirred. Only then does the water begin to warm.",
        he: "לא. תערובת של קרח ומים נשארת ב־⁦0 °C⁩ עד שכל הקרח ניתך, גם אם מחממים אותה מהר, בתנאי שמערבבים אותה. רק אז המים מתחילים להתחמם.",
      },
    },
  ],
  related: [
    "latent-heat",
    "latent-heat-of-vaporisation",
    "phase-transition",
    "supercooling",
    "specific-heat-capacity",
    "calorimetry",
    "calorie",
    "phase",
    "triple-point",
  ],
  links: [
    {
      url: "https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Culture/Original_Writings_of_Joseph_Black_on_the_Melting_of_Ice",
      label: { en: "Black's two experiments on the melting of ice, in his own words", he: "שני הניסויים של בלק על התכת קרח, במילים שלו" },
      publisher: "Chemistry LibreTexts",
    },
    {
      url: "https://web.lemoyne.edu/GIUNTA/blackheat.html",
      label: { en: "Joseph Black, Lectures on the Elements of Chemistry (1803): melting, snow and Fahrenheit's supercooled water", he: "ג׳וזף בלק, Lectures on the Elements of Chemistry (1803): התכה, שלג והמים בקירור יתר של פרנהייט" },
      publisher: "Le Moyne College",
    },
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy_of_fusion",
      label: { en: "Enthalpy of fusion: table of values, heat storage and the exception of helium", he: "אנתלפיית ההתכה: טבלת ערכים, אגירת חום והחריג של הליום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heats_of_fusion_of_the_elements_(data_page)",
      label: { en: "Heats of fusion of the elements, per mole", he: "חום ההתכה של היסודות, למול" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Latent_heat",
      label: { en: "Latent heat: Black's figures and specific values per kilogram", he: "חום כמוס: המספרים של בלק וערכים סגוליים לקילוגרם" },
      publisher: "Wikipedia",
    },
  ],
};
