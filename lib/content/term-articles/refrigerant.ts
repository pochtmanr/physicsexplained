import type { TermArticle } from "./types";

export const refrigerant: TermArticle = {
  seo: {
    title: { en: "What Is a Refrigerant? Types, R-Numbers and Climate", he: "מהו חומר קירור? סוגים, מספרי R והשפעה על האקלים" },
    description: { en: "A refrigerant is the fluid that boils and condenses in a refrigerator or heat pump. How one is chosen, what R-600a means, and how a leak warms the climate.", he: "חומר קירור הוא הזורם שרותח ומתעבה במקרר או במשאבת חום. איך בוחרים אותו, מה פירוש ⁦R-600a⁩, וכמה דליפה מחממת את האקלים." },
  },
  definition: [
    { en: "A refrigerant is the fluid that goes round in a [[term:refrigerator|refrigerator]], air conditioner or [[term:heat-pump|heat pump]] and carries the heat. It boils where it is cold and takes heat in. It condenses where it is warm and gives the heat out.", he: "חומר קירור הוא הזורם שמסתובב ב[[term:refrigerator|מקרר]], במזגן או ב[[term:heat-pump|משאבת חום]] ונושא את החום. הוא רותח במקום קר וקולט חום. הוא מתעבה במקום חם ומוסר את החום." },
    { en: "Many liquids would do in principle. What matters is at which pressure they boil at the temperatures we want. That is read from the [[term:vapour-pressure|vapour-pressure]] curve. A good refrigerant boils in the cold box at about the pressure of the air and condenses in a warm room at a pressure that ordinary pipes can hold.", he: "באופן עקרוני הרבה נוזלים היו מתאימים. מה שחשוב הוא באיזה לחץ הם רותחים בטמפרטורות הרצויות לנו. את זה קוראים מהעקומה של [[term:vapour-pressure|לחץ האדים]]. חומר קירור טוב רותח בתא הקר בערך בלחץ של האוויר, ומתעבה בחדר חם בלחץ שצינורות רגילים עומדים בו." },
    {
      scene: "BoilingPressuresScene",
      caption: { en: "Six fluids and the pressures at which they boil. The upright lines are the temperatures of the cold coil and of the warm one. Where they cross the chosen curve, you read the two pressures of the machine. Try carbon dioxide, then water.", he: "שישה זורמים והלחצים שבהם הם רותחים. הקווים האנכיים הם הטמפרטורות של הצינור הקר ושל הצינור החם. במקום שבו הם חוצים את העקומה שנבחרה קוראים את שני הלחצים של המכונה. נסו פחמן דו־חמצני, ואחר כך מים." },
    },
    { en: "The rest of the list is about people and the planet. The fluid must not attack the pipes. It should not poison or burn. And since machines can leak, it should not harm the air. No fluid is best in every respect, and the history of refrigerants is a history of changing one fault for another.", he: "שאר הדרישות נוגעות לאנשים ולכדור הארץ. הזורם לא צריך לתקוף את הצינורות. רצוי שלא ירעיל ולא יבער. ומכיוון שמכונות עלולות לדלוף, רצוי שלא יזיק לאוויר. שום זורם אינו הטוב ביותר מכל הבחינות, וההיסטוריה של חומרי הקירור היא היסטוריה של החלפת חיסרון אחד באחר." },
  ],
  sections: [
    {
      title: { en: "What makes a good one", he: "מה עושה חומר קירור לטוב" },
      blocks: [
        { en: "**Pressure.** If the pressure in the cold coil is below that of the air, a leak draws air and moisture in. If the pressure in the warm coil is very high, everything must be thick and heavy. Carbon dioxide needs about 64 bar at 25 °C. Above 31 °C, its [[term:critical-temperature|critical temperature]], it cannot condense at all, and the machine has to cool it as a dense gas.", he: "**לחץ.** אם הלחץ בצינור הקר נמוך מלחץ האוויר, דליפה שואבת פנימה אוויר ולחות. אם הלחץ בצינור החם גבוה מאוד, הכול צריך להיות עבה וכבד. פחמן דו־חמצני צריך בערך ⁦64 bar⁩ ב־⁦25 °C⁩. מעל ⁦31 °C⁩, [[term:critical-temperature|הטמפרטורה הקריטית]] שלו, הוא לא יכול להתעבות בכלל, והמכונה צריכה לקרר אותו כגז צפוף." },
        { en: "**Volume.** The compressor swallows vapour, and the less room that takes for each joule, the smaller the compressor can be. At −25 °C a kilojoule boils off 0.57 L of ammonia vapour or 1.57 L of isobutane vapour. With water, even at 5 °C, it would be 59 L.", he: "**נפח.** המדחס בולע אדים, וככל שהם תופסים פחות מקום לכל ג׳אול, המדחס יכול להיות קטן יותר. ב־⁦−25 °C⁩ קילו־ג׳אול אחד מרתיח ⁦0.57 L⁩ של אדי אמוניה או ⁦1.57 L⁩ של אדי איזובוטאן. במים, אפילו ב־⁦5 °C⁩, זה היה ⁦59 L⁩." },
        { en: "**Heat of boiling.** A large [[term:latent-heat|latent heat]] means that less fluid has to go round. Ammonia stands out among the common ones, with 1,345 kJ/kg at −25 °C against 377 for isobutane.", he: "**חום הרתיחה.** [[term:latent-heat|חום כמוס]] גדול פירושו שפחות זורם צריך להסתובב. האמוניה בולטת בין הזורמים הנפוצים, עם ⁦1,345 kJ/kg⁩ ב־⁦−25 °C⁩ לעומת 377 באיזובוטאן." },
        { en: "**Safety.** The standard classes combine a letter and a number. A means less poisonous and B more so. The number 1 means that no flame spreads, 2L that it burns weakly, 3 that it burns well. R-134a is A1, ammonia B2L, isobutane and propane A3.", he: "**בטיחות.** דרגות הבטיחות התקניות מצרפות אות ומספר. ⁦A⁩ פירושה פחות רעיל ו־⁦B⁩ יותר רעיל. המספר 1 פירושו שלהבה לא מתפשטת, ⁦2L⁩ שהבעירה חלשה, 3 שהיא חזקה. ⁦R-134a⁩ הוא ⁦A1⁩, אמוניה ⁦B2L⁩, איזובוטאן ופרופאן ⁦A3⁩." },
      ],
    },
    {
      title: { en: "What the R-number says", he: "מה אומר מספר ה־⁦R⁩" },
      blocks: [
        { en: "The names look like a code, and they are one. For the simple carbon compounds the digits give the molecule. Read from the end: the last digit is the number of fluorine atoms, the one before it is the number of hydrogen atoms plus 1, and the one before that is the number of carbon atoms minus 1, left out when it is zero. Places that remain are filled with chlorine.", he: "השמות נראים כמו צופן, והם באמת צופן. בתרכובות הפחמן הפשוטות הספרות מתארות את המולקולה. קראו מהסוף: הספרה האחרונה היא מספר אטומי הפלואור, זו שלפניה היא מספר אטומי המימן ועוד 1, וזו שלפניה היא מספר אטומי הפחמן פחות 1, ומשמיטים אותה כשהיא אפס. את המקומות שנשארים ממלא כלור." },
        { en: "Take R-12: two fluorine atoms, no hydrogen, one carbon. Carbon has four places, so two chlorine atoms are left over: $\\mathrm{CCl_2F_2}$. R-134a gives four fluorine atoms, two of hydrogen and two of carbon, $\\mathrm{C_2H_2F_4}$, and the letter tells apart two ways to arrange them. R-290 is propane, $\\mathrm{C_3H_8}$.", he: "קחו את ⁦R-12⁩: שני אטומי פלואור, בלי מימן, פחמן אחד. לפחמן יש ארבעה מקומות, ולכן נשארים שני אטומי כלור: $\\mathrm{CCl_2F_2}$. מ־⁦R-134a⁩ מתקבלים ארבעה אטומי פלואור, שניים של מימן ושניים של פחמן, $\\mathrm{C_2H_2F_4}$, והאות מבדילה בין שתי דרכים לסדר אותם. ⁦R-290⁩ הוא פרופאן, $\\mathrm{C_3H_8}$." },
        { en: "Other fluids get numbers by family. In those of the 700s, which are inorganic, the last digits are the molar mass: R-717 is ammonia with 17 g/mol, R-744 carbon dioxide with 44, R-718 water with 18. Isobutane, R-600a, stands in a list of its own.", he: "זורמים אחרים מקבלים מספרים לפי משפחות. בסדרת ה־700, של החומרים האי־אורגניים, הספרות האחרונות הן המסה המולרית: ⁦R-717⁩ הוא אמוניה עם ⁦17 g/mol⁩, ⁦R-744⁩ פחמן דו־חמצני עם 44, ⁦R-718⁩ מים עם 18. איזובוטאן, ⁦R-600a⁩, נמצא ברשימה נפרדת." },
      ],
    },
    {
      title: { en: "When it leaks", he: "כשהוא דולף" },
      blocks: [
        { en: "What a leak does depends on how long the molecule survives. The chlorine compounds of the twentieth century are so stable that almost nothing near the ground breaks them. R-12 lasts about 102 years on average. In that time it reaches the stratosphere, where ultraviolet light sets its chlorine free, and one chlorine atom can destroy some 100,000 molecules of ozone. [[person:mario-molina|Mario Molina]] and [[person:sherwood-rowland|Sherwood Rowland]] warned of this in 1974.", he: "מה שדליפה גורמת תלוי בזמן שהמולקולה שורדת. תרכובות הכלור של המאה העשרים יציבות כל כך, שליד הקרקע כמעט שום דבר לא מפרק אותן. ⁦R-12⁩ שורד בממוצע כ־102 שנים. בזמן הזה הוא מגיע לסטרטוספרה, ושם אור על־סגול משחרר את הכלור שלו, ואטום כלור אחד יכול להרוס כ־100,000 מולקולות אוזון. [[person:mario-molina|מריו מולינה]] ו[[person:sherwood-rowland|שרווד רולנד]] הזהירו מפני זה ב־1974." },
        { en: "The same gases hold back heat radiation. Per kilogram, R-12 warms the climate over a century 12,500 times as much as carbon dioxide does. Its successor R-134a has no chlorine and spares the ozone, but still counts 1,530 times. Propane and isobutane are gone within weeks and count for less than carbon dioxide.", he: "אותם גזים גם לוכדים קרינת חום. קילוגרם של ⁦R-12⁩ מחמם את האקלים במשך מאה שנה פי 12,500 מקילוגרם של פחמן דו־חמצני. ביורש שלו, ⁦R-134a⁩, אין כלור והוא לא פוגע באוזון, אבל הוא עדיין נחשב פי 1,530. פרופאן ואיזובוטאן נעלמים בתוך שבועות ונחשבים פחות מפחמן דו־חמצני." },
        {
          scene: "LeakedKilogramScene",
          caption: { en: "How long a leaked refrigerant stays in the air. The curves show the share that is left after some years. The numbers below turn the leak into the mass of carbon dioxide that would warm as much over a century.", he: "כמה זמן נשאר באוויר חומר קירור שדלף. העקומות מראות איזה חלק נשאר אחרי כמה שנים. המספרים שמתחת מתרגמים את הדליפה למסה של פחמן דו־חמצני שהייתה מחממת באותה מידה במשך מאה שנה." },
        },
        { en: "Seen this way the gas in one old refrigerator is no small thing: 100 g of R-12 count as 1,250 kg of carbon dioxide. That is why the gas should be drawn off before an old machine is scrapped.", he: "כשמסתכלים כך, הגז שבמקרר ישן אחד אינו עניין קטן: ⁦100 g⁩ של ⁦R-12⁩ נחשבים כמו ⁦1,250 kg⁩ של פחמן דו־חמצני. לכן צריך לשאוב את הגז לפני שמפרקים מכונה ישנה." },
      ],
    },
    {
      title: { en: "The choice today", he: "הבחירה היום" },
      blocks: [
        { en: "Many kitchen refrigerators now hold isobutane. It burns, but the amount is small, mostly less than 150 g. Large cold stores often use ammonia, whose smell gives a leak away at once. Carbon dioxide serves in some shops and heat pumps. Many new cars have R-1234yf, which lasts only about 12 days in the air and burns weakly.", he: "בהרבה מקררים ביתיים יש היום איזובוטאן. הוא בוער, אבל הכמות קטנה, בדרך כלל פחות מ־⁦150 g⁩. מחסני קירור גדולים משתמשים לעיתים קרובות באמוניה, שהריח שלה מסגיר דליפה מיד. פחמן דו־חמצני משמש בכמה חנויות ומשאבות חום. בהרבה מכוניות חדשות יש ⁦R-1234yf⁩, ששורד באוויר רק כ־12 ימים והבעירה שלו חלשה." },
        { en: "Chemistry sets a limit here. Atoms of fluorine and chlorine keep a molecule from burning, and they also keep it alive in the air. Replace them with hydrogen and it breaks up sooner, but it burns. Researchers in the United States searched a list of some sixty million substances. For ordinary air conditioners they found no fluid that is mild on the climate, does not burn and works with a small compressor as well.", he: "הכימיה מציבה כאן גבול. אטומים של פלואור וכלור מונעים ממולקולה לבעור, והם גם מאריכים את חייה באוויר. החליפו אותם במימן, והיא תתפרק מהר יותר, אבל תבער. חוקרים בארצות הברית סרקו רשימה של כשישים מיליון חומרים. למזגנים רגילים הם לא מצאו אף זורם שמזיק מעט לאקלים, אינו בוער וגם פועל עם מדחס קטן." },
        { en: "How the machine itself works is told under [[term:vapour-compression-cycle|vapour-compression cycle]]. The story of Freon and of the ozone hole is in our topic on [[/thermodynamics/refrigerators-and-heat-pumps|refrigerators and heat pumps]].", he: "איך פועלת המכונה עצמה מוסבר בערך [[term:vapour-compression-cycle|מחזור דחיסת אדים]]. הסיפור של הפריאון ושל החור באוזון נמצא בעמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q_c = m\\,(h_1 - h_4)",
      text: { en: "The heat that a mass m of refrigerant takes from the cold side. It is the change of its enthalpy h in the evaporator, less than its full latent heat, because part of the liquid has already boiled in the throttle.", he: "החום שמסה ⁦m⁩ של חומר קירור לוקחת מהצד הקר. הוא השינוי באנתלפיה ⁦h⁩ שלה במאייד, והוא קטן מהחום הכמוס המלא, כי חלק מהנוזל כבר רתח במצערת." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\frac{V}{Q} = \\frac{1}{\\rho_{\\text{vap}}\\,L_v}",
      text: { en: "Volume of vapour for each joule of heat of boiling, from the density of the vapour and the latent heat. It sets the size of the compressor.", he: "נפח האדים לכל ג׳אול של חום רתיחה, לפי צפיפות האדים והחום הכמוס. הוא קובע את הגודל של המדחס." },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "m_{\\mathrm{CO_2}} = m \\cdot \\mathrm{GWP}",
      text: { en: "A leak of mass m, expressed as the mass of carbon dioxide with the same warming over 100 years. GWP is the global warming potential, 1 for carbon dioxide itself.", he: "דליפה של מסה ⁦m⁩, מבוטאת כמסה של פחמן דו־חמצני שמחממת באותה מידה במשך 100 שנה. ⁦GWP⁩ הוא פוטנציאל ההתחממות הגלובלית, 1 לפחמן דו־חמצני עצמו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
  ],
  table: {
    title: { en: "Refrigerants in use, and one that is banned", he: "חומרי קירור בשימוש, ואחד שנאסר" },
    intro: { en: "Boiling points at one atmosphere. Warming is per kilogram over 100 years, against carbon dioxide, from the IPCC's report of 2021.", he: "נקודות הרתיחה הן באטמוספרה אחת. החימום הוא לקילוגרם במשך 100 שנה, בהשוואה לפחמן דו־חמצני, לפי הדוח של ה־⁦IPCC⁩ מ־2021." },
    header: [
      { en: "Refrigerant", he: "חומר הקירור" },
      { en: "Boils at", he: "רותח ב־" },
      { en: "Safety class", he: "דרגת בטיחות" },
      { en: "Warming", he: "חימום האקלים" },
    ],
    rows: [
      [
        { en: "R-12 (dichlorodifluoromethane), banned", he: "⁦R-12⁩ (דיכלורודיפלואורומתאן), אסור" },
        { en: "−29.8 °C", he: "⁦−29.8 °C⁩" },
        { en: "A1", he: "⁦A1⁩" },
        { en: "12,500", he: "12,500" },
      ],
      [
        { en: "R-134a (tetrafluoroethane)", he: "⁦R-134a⁩ (טטרהפלואורואתאן)" },
        { en: "−26.1 °C", he: "⁦−26.1 °C⁩" },
        { en: "A1", he: "⁦A1⁩" },
        { en: "1,530", he: "1,530" },
      ],
      [
        { en: "R-32 (difluoromethane)", he: "⁦R-32⁩ (דיפלואורומתאן)" },
        { en: "−51.7 °C", he: "⁦−51.7 °C⁩" },
        { en: "A2L", he: "⁦A2L⁩" },
        { en: "771", he: "771" },
      ],
      [
        { en: "R-1234yf (tetrafluoropropene)", he: "⁦R-1234yf⁩ (טטרהפלואורופרופן)" },
        { en: "−29.5 °C", he: "⁦−29.5 °C⁩" },
        { en: "A2L", he: "⁦A2L⁩" },
        { en: "0.5", he: "0.5" },
      ],
      [
        { en: "R-600a (isobutane)", he: "⁦R-600a⁩ (איזובוטאן)" },
        { en: "−11.7 °C", he: "⁦−11.7 °C⁩" },
        { en: "A3", he: "⁦A3⁩" },
        { en: "below 1", he: "פחות מ־1" },
      ],
      [
        { en: "R-290 (propane)", he: "⁦R-290⁩ (פרופאן)" },
        { en: "−42.1 °C", he: "⁦−42.1 °C⁩" },
        { en: "A3", he: "⁦A3⁩" },
        { en: "below 1", he: "פחות מ־1" },
      ],
      [
        { en: "R-717 (ammonia)", he: "⁦R-717⁩ (אמוניה)" },
        { en: "−33.3 °C", he: "⁦−33.3 °C⁩" },
        { en: "B2L", he: "⁦B2L⁩" },
        { en: "0", he: "0" },
      ],
      [
        { en: "R-744 (carbon dioxide)", he: "⁦R-744⁩ (פחמן דו־חמצני)" },
        { en: "solid turns to gas at −78.4 °C", he: "מוצק נעשה גז ב־⁦−78.4 °C⁩" },
        { en: "A1", he: "⁦A1⁩" },
        { en: "1", he: "1" },
      ],
    ],
  },
  timeline: [
    {
      year: "1834",
      title: { en: "Ether", he: "אתר" },
      text: { en: "[[person:jacob-perkins|Jacob Perkins]] patents the first machine that uses its fluid again and again. Early machines run on ether, which burns easily.", he: "[[person:jacob-perkins|ג׳ייקוב פרקינס]] מקבל פטנט על המכונה הראשונה שמשתמשת בזורם שלה שוב ושוב. המכונות הראשונות פועלות על אתר, שבוער בקלות." },
    },
    {
      year: "1876",
      title: { en: "Ammonia", he: "אמוניה" },
      text: { en: "Carl von Linde builds ammonia compressors. Sulphur dioxide, carbon dioxide and methyl chloride are used as well.", he: "קרל פון לינדה בונה מדחסים לאמוניה. משתמשים גם בגפרית דו־חמצנית, בפחמן דו־חמצני ובמתיל כלוריד." },
    },
    {
      year: { en: "End of the 1920s", he: "סוף שנות ה־20 של המאה ה־20" },
      title: { en: "The search for a safer one", he: "מחפשים חומר בטוח יותר" },
      text: { en: "[[person:thomas-midgley|Thomas Midgley]] and his colleagues at General Motors look through the periodic table for a fluid that neither burns nor poisons, and turn to compounds of fluorine.", he: "[[person:thomas-midgley|תומס מידג׳לי]] ועמיתיו בג׳נרל מוטורס מחפשים בטבלה המחזורית זורם שאינו בוער ואינו מרעיל, ופונים לתרכובות של פלואור." },
    },
    {
      year: "1930",
      title: { en: "Freon", he: "פריאון" },
      text: { en: "Midgley breathes in a lungful of the new gas before the American Chemical Society and blows out a candle with it.", he: "בפני האגודה האמריקנית לכימיה מידג׳לי ממלא את ריאותיו בגז החדש ומכבה בו נר." },
    },
    {
      year: "1974",
      title: { en: "A warning", he: "אזהרה" },
      text: { en: "[[person:mario-molina|Molina]] and [[person:sherwood-rowland|Rowland]] show that such gases break up in the stratosphere and that their chlorine destroys ozone.", he: "[[person:mario-molina|מולינה]] ו[[person:sherwood-rowland|רולנד]] מראים שגזים כאלה מתפרקים בסטרטוספרה, ושהכלור שלהם הורס אוזון." },
    },
    {
      year: "1987",
      title: { en: "Montreal", he: "מונטריאול" },
      text: { en: "States agree to give up the gases that harm the ozone layer. The protocol is later ratified by every member of the United Nations.", he: "מדינות מסכימות לוותר על הגזים שפוגעים בשכבת האוזון. בהמשך מאשררות את הפרוטוקול כל החברות באומות המאוחדות." },
    },
    {
      year: "2016",
      title: { en: "Kigali", he: "קיגאלי" },
      text: { en: "An addition to the protocol is to cut the chlorine-free successors by more than 80 % over about thirty years, because they warm the climate.", he: "תוספת לפרוטוקול אמורה לצמצם את היורשים נטולי הכלור ביותר מ־⁦80 %⁩ בתוך כשלושים שנה, כי הם מחממים את האקלים." },
    },
  ],
  questions: [
    {
      question: { en: "What is a refrigerant in simple terms?", he: "מהו חומר קירור במילים פשוטות?" },
      answer: { en: "The working fluid of a refrigerator, air conditioner or heat pump. It boils in the cold part and takes heat in, and condenses in the warm part and gives it out. It goes round in a closed loop and is not used up.", he: "הזורם שעובד במקרר, במזגן או במשאבת חום. הוא רותח בחלק הקר וקולט חום, ומתעבה בחלק החם ומוסר אותו. הוא מסתובב בלולאה סגורה ואינו מתכלה." },
    },
    {
      question: { en: "What refrigerant is in my refrigerator?", he: "איזה חומר קירור יש במקרר שלי?" },
      answer: { en: "Look at the plate on the back or inside the door. Many newer household machines say R-600a, isobutane. Older ones may hold R-134a, and very old ones R-12.", he: "חפשו את התווית שמאחור או בצד הפנימי של הדלת. בהרבה מכשירים ביתיים חדשים כתוב ⁦R-600a⁩, איזובוטאן. בישנים יותר יכול להיות ⁦R-134a⁩, ובישנים מאוד ⁦R-12⁩." },
    },
    {
      question: { en: "Does a refrigerant wear out or need topping up?", he: "האם חומר קירור מתבלה, או שצריך להוסיף ממנו?" },
      answer: { en: "No. In a sound machine the same fluid goes round for its whole life. If some is missing, there is a leak, and the leak should be mended before more is filled in.", he: "לא. במכונה תקינה אותו זורם מסתובב לאורך כל חייה. אם חסר ממנו, יש דליפה, וצריך לתקן אותה לפני שממלאים עוד." },
    },
    {
      question: { en: "Is water a refrigerant?", he: "האם מים הם חומר קירור?" },
      answer: { en: "Yes, its number is R-718. But at 5 °C it boils only below a hundredth of the pressure of the air, and its vapour is so thin that a compressor for it must be huge. Below 0 °C it freezes.", he: "כן, המספר שלהם הוא ⁦R-718⁩. אבל ב־⁦5 °C⁩ הם רותחים רק מתחת למאית מלחץ האוויר, והאדים שלהם דלילים כל כך שהמדחס צריך להיות ענק. מתחת ל־⁦0 °C⁩ הם קופאים." },
    },
    {
      question: { en: "Why were CFCs banned?", he: "למה נאסרו גזי ה־⁦CFC⁩?" },
      answer: { en: "Because their chlorine destroys ozone in the stratosphere. They are also strong greenhouse gases, so the ban helps the climate too.", he: "כי הכלור שלהם הורס אוזון בסטרטוספרה. הם גם גזי חממה חזקים, ולכן האיסור עוזר גם לאקלים." },
    },
  ],
  related: ["vapour-compression-cycle", "refrigerator", "heat-pump", "vapour-pressure", "latent-heat", "critical-temperature", "coefficient-of-performance"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Refrigerant",
      label: { en: "Refrigerant: requirements, numbering and history", he: "חומר קירור: דרישות, מספור והיסטוריה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/List_of_refrigerants",
      label: { en: "List of refrigerants with safety classes", he: "רשימה של חומרי קירור עם דרגות בטיחות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=928293",
      label: { en: "Evolution of refrigerants and the search for new ones (Domanski)", he: "התפתחות חומרי הקירור והחיפוש אחרי חדשים (דומנסקי), באנגלית" },
      publisher: "NIST",
    },
    {
      url: "https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values%20%28August%202024%29.pdf",
      label: { en: "Global warming potentials from the IPCC reports", he: "פוטנציאלי ההתחממות הגלובלית מדוחות ה־⁦IPCC⁩, באנגלית" },
      publisher: "Greenhouse Gas Protocol",
    },
    {
      url: "https://www.inventionandtech.com/content/freon",
      label: { en: "How Freon was found", he: "איך נמצא הפריאון" },
      publisher: "Invention & Technology",
    },
    {
      url: "https://en.wikipedia.org/wiki/Montreal_Protocol",
      label: { en: "The Montreal Protocol and the Kigali Amendment", he: "פרוטוקול מונטריאול ותיקון קיגאלי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://coolprop.org/",
      label: { en: "Tables of measured fluid properties", he: "טבלאות של תכונות מדודות של זורמים" },
      publisher: "CoolProp",
    },
  ],
};
