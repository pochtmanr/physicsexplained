import type { TermArticle } from "./types";

export const vapourCompressionCycle: TermArticle = {
  seo: {
    title: { en: "Vapour-Compression Cycle: Four Steps, Diagram and COP", he: "מחזור דחיסת אדים: ארבעה שלבים, דיאגרמה ומקדם הביצועים" },
    description: { en: "The vapour-compression cycle moves heat by boiling a fluid where it is cold and condensing it where it is warm. Its four steps, with a diagram and numbers.", he: "מחזור דחיסת אדים מעביר חום: זורם רותח במקום קר ומתעבה במקום חם. ארבעת השלבים של המחזור, עם דיאגרמה ומספרים." },
  },
  definition: [
    { en: "The vapour-compression cycle is the loop inside almost every refrigerator, freezer, air conditioner and [[term:heat-pump|heat pump]]. A fluid boils in the cold place and takes in heat there. A compressor squeezes the vapour, the vapour condenses in the warm place and gives the heat out, and a narrow passage lets the liquid back to the cold side.", he: "מחזור דחיסת אדים הוא הלולאה שפועלת כמעט בכל מקרר, מקפיא, מזגן ו[[term:heat-pump|משאבת חום]]. זורם רותח במקום הקר וקולט שם חום. מדחס דוחס את האדים, האדים מתעבים במקום החם ומוסרים את החום, ומעבר צר מחזיר את הנוזל לצד הקר." },
    { en: "The trick is that the boiling point of a liquid depends on its pressure. At 0.58 bar isobutane, the fluid in many kitchen refrigerators, boils at −25 °C, colder than the food. At 5.3 bar it boils, and condenses, at 40 °C, warmer than the kitchen. So one pump, which only changes the pressure, decides where heat goes in and where it comes out.", he: "הרעיון הוא שנקודת הרתיחה של נוזל תלויה בלחץ שלו. ב־⁦0.58 bar⁩ איזובוטאן, הזורם שבהרבה מקררים ביתיים, רותח ב־⁦−25 °C⁩, קר יותר מהאוכל. ב־⁦5.3 bar⁩ הוא רותח, וגם מתעבה, ב־⁦40 °C⁩, חם יותר מהמטבח. כך משאבה אחת, שרק משנה את הלחץ, קובעת איפה החום נכנס ואיפה הוא יוצא." },
    {
      scene: "VapourCompressionScene",
      caption: { en: "The four parts of a refrigerator and what goes round in them. The liquid boils in the cold box and turns back into liquid in the kitchen. Follow the specks through one lap, then change the refrigerant and the two temperatures.", he: "ארבעת החלקים של מקרר ומה שמסתובב בהם. הנוזל רותח בתא הקר וחוזר להיות נוזל במטבח. עקבו אחרי הנקודות לאורך סיבוב אחד, ואחר כך החליפו את חומר הקירור ושנו את שתי הטמפרטורות." },
    },
    { en: "Heat never runs uphill here. It passes from the food to a colder fluid, and later from a hotter fluid to the room. What is lifted from cold to warm is the fluid, and lifting it costs work. That is how the cycle respects the [[term:second-law-of-thermodynamics|second law of thermodynamics]].", he: "החום לא מטפס כאן באף שלב. הוא עובר מהאוכל לזורם קר ממנו, ואחר כך מזורם חם יותר אל החדר. מה שמרימים מהקר אל החם הוא הזורם, וההרמה עולה עבודה. כך המחזור מקיים את [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]." },
  ],
  sections: [
    {
      title: { en: "The four steps", he: "ארבעת השלבים" },
      blocks: [
        { en: "**Evaporator, 4 to 1.** In the coil inside the cold box the liquid boils at low pressure. It takes its [[term:latent-heat|latent heat]] from the box and leaves as cold vapour.", he: "**המאייד, מ־4 ל־1.** בצינור שבתוך התא הקר הנוזל רותח בלחץ נמוך. הוא לוקח מהתא את ה[[term:latent-heat|חום הכמוס]] שלו ויוצא כאדים קרים." },
        { en: "**Compressor, 1 to 2.** A motor squeezes the vapour to the high pressure. This is the only step that needs work. The vapour comes out hot, at about 56 °C in the example of the figure.", he: "**המדחס, מ־1 ל־2.** מנוע דוחס את האדים אל הלחץ הגבוה. זה השלב היחיד שדורש עבודה. האדים יוצאים חמים, בערך ב־⁦56 °C⁩ בדוגמה שבאיור." },
        { en: "**Condenser, 2 to 3.** In the coil at the back the vapour first cools and then condenses. It gives the room the heat from the box and the work of the compressor as well.", he: "**המעבה, מ־2 ל־3.** בצינור שמאחור האדים קודם מתקררים ואחר כך מתעבים. הם מוסרים לחדר את החום מהתא וגם את העבודה של המדחס." },
        { en: "**Throttle, 3 to 4.** The warm liquid is forced through a thin tube or a valve. Its pressure drops, and part of it boils at once. The heat for that comes out of the liquid itself, which falls to −25 °C. No heat and no work are exchanged on the way: it is a [[term:joule-thomson-effect|Joule–Thomson expansion]] in a fluid that boils.", he: "**המצערת, מ־3 ל־4.** הנוזל החמים נדחק דרך צינור דק או שסתום. הלחץ שלו צונח, וחלק ממנו רותח בבת אחת. החום הדרוש לכך בא מהנוזל עצמו, שיורד ל־⁦−25 °C⁩. בדרך לא מוחלפים חום או עבודה: זו [[term:joule-thomson-effect|התפשטות ג׳ול–תומסון]] בזורם שרותח." },
      ],
    },
    {
      title: { en: "Reading the pressure–enthalpy diagram", he: "איך קוראים את הדיאגרמה של לחץ ואנתלפיה" },
      blocks: [
        { en: "Engineers draw the cycle on a graph of pressure against [[term:enthalpy|enthalpy]]. Enthalpy is the energy of the fluid with the work of pushing it along counted in. For a fluid that flows through a device it is the convenient quantity: the heat taken in by a coil, or the work of an insulated compressor, is simply the change of enthalpy.", he: "מהנדסים מציירים את המחזור בגרף של לחץ מול [[term:enthalpy|אנתלפיה]]. אנתלפיה היא האנרגיה של הזורם, כולל העבודה הדרושה כדי לדחוף אותו קדימה. לזורם שעובר דרך מתקן זה הגודל הנוח: החום שצינור קולט, או העבודה של מדחס מבודד, הם פשוט השינוי באנתלפיה." },
        { en: "So every energy in the cycle is a length on the level axis. A kilogram of isobutane takes in 225 kJ in the evaporator and 117 kJ of work in the compressor, and gives out 341 kJ in the condenser. The dome marks where liquid and vapour exist together. The more of the loop lies under it, the more heat is carried by boiling and condensing.", he: "לכן כל אנרגיה במחזור היא אורך על הציר האופקי. קילוגרם של איזובוטאן קולט ⁦225 kJ⁩ במאייד ו־⁦117 kJ⁩ של עבודה במדחס, ומוסר ⁦341 kJ⁩ במעבה. הכיפה מסמנת איפה נוזל ואדים קיימים יחד. ככל שחלק גדול יותר מהלולאה נמצא מתחתיה, יותר חום עובר ברתיחה ובעיבוי." },
        {
          scene: "PressureEnthalpyScene",
          caption: { en: "Every energy of the cycle is a length on this graph. The low stretch is heat taken in, the rising one is work, the high one is heat given out. The upright stretch is the throttle. Move the two temperatures closer together and see how the work shrinks.", he: "כל אנרגיה של המחזור היא אורך בגרף הזה. הקטע הנמוך הוא חום שנקלט, הקטע העולה הוא עבודה, והקטע הגבוה הוא חום שנמסר. הקטע האנכי הוא המצערת. קרבו את שתי הטמפרטורות זו לזו וראו איך העבודה מתכווצת." },
        },
        { en: "The rating of the machine, its [[term:coefficient-of-performance|coefficient of performance]], is the low stretch divided by the reach of the rising one: 225/117, or 1.92. For each joule from the socket the box loses almost two.", he: "הציון של המכונה, [[term:coefficient-of-performance|מקדם הביצועים]] שלה, הוא האורך של הקטע הנמוך חלקי מה שהקטע העולה מתקדם לאורך הציר: 225/117, כלומר 1.92. על כל ג׳אול מהשקע מאבד התא כמעט שניים." },
      ],
    },
    {
      title: { en: "Why boil something at all?", he: "למה בכלל להרתיח משהו?" },
      blocks: [
        { en: "A machine could also pump heat with a gas that never condenses, and airliners cool their cabins that way. But boiling carries far more. A kilogram of isobutane takes in 377 kJ when it boils at −25 °C. Warming its vapour by ten degrees takes about 15 kJ.", he: "מכונה יכולה לשאוב חום גם בעזרת גז שלא מתעבה אף פעם, וכך מקררים את תא הנוסעים במטוסים. אבל רתיחה נושאת הרבה יותר. קילוגרם של איזובוטאן קולט ⁦377 kJ⁩ כשהוא רותח ב־⁦−25 °C⁩. חימום האדים שלו בעשר מעלות דורש בערך ⁦15 kJ⁩." },
        { en: "Boiling and condensing also happen at a fixed temperature, as long as the pressure is fixed. The fluid can stay just a little colder than the box and just a little warmer than the room along most of the coil. That is close to what the [[term:reverse-carnot-cycle|reversed Carnot cycle]] asks for, where heat goes in and out at two fixed temperatures.", he: "רתיחה ועיבוי גם קורים בטמפרטורה קבועה, כל עוד הלחץ קבוע. ברוב אורכו של הצינור הזורם יכול להישאר רק קצת קר יותר מהתא, או רק קצת חם יותר מהחדר. זה קרוב למה שדורש [[term:reverse-carnot-cycle|מחזור קרנו הפוך]], שבו החום נכנס ויוצא בשתי טמפרטורות קבועות." },
      ],
    },
    {
      title: { en: "What is lost on the way", he: "מה הולך לאיבוד בדרך" },
      blocks: [
        { en: "A freezer at −18 °C in a kitchen at 25 °C could have a COP of 5.9, if every step were [[term:reversible-process|reversible]]. The cycle above reaches 1.92, a third of that. The losses have three main places.", he: "למקפיא ב־⁦−18 °C⁩ במטבח ב־⁦25 °C⁩ היה יכול להיות מקדם של 5.9, אילו כל שלב היה [[term:reversible-process|הפיך]]. המחזור שלמעלה מגיע ל־1.92, שליש מזה. ההפסדים קורים בעיקר בשלושה מקומות." },
        { en: "The coils need a difference of temperature, or no heat would flow. Between −25 °C and 40 °C the limit is only 3.8. The throttle lets the pressure go to waste, and 40 % of the liquid boils away in it before it reaches the evaporator. A turbine there would win back a little work, too little to pay for it in a kitchen. And the compressor itself takes more work than an ideal one, here 117 kJ instead of 82.", he: "הצינורות זקוקים להפרש טמפרטורות, אחרת לא יעבור חום. בין ⁦−25 °C⁩ ל־⁦40 °C⁩ הגבול הוא רק 3.8. המצערת מבזבזת את הלחץ, ו־⁦40 %⁩ מהנוזל רותחים בה עוד לפני שהוא מגיע למאייד. טורבינה במקומה הייתה מחזירה מעט עבודה, מעט מכדי להצדיק את המחיר שלה במטבח. וגם המדחס עצמו צורך יותר עבודה ממדחס אידאלי, כאן ⁦117 kJ⁩ במקום 82." },
        { en: "Better coils and a clean condenser are a simple cure, because they bring the two temperatures together. Our topic on [[/thermodynamics/refrigerators-and-heat-pumps|refrigerators and heat pumps]] derives the limits and follows a heat pump through a winter.", he: "צינורות טובים יותר ומעבה נקי הם תרופה פשוטה, כי הם מקרבים את שתי הטמפרטורות זו לזו. העמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]] מוכיח את הגבולות ומלווה משאבת חום לאורך חורף." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q_h = Q_c + W",
      text: { en: "Energy over one lap. The heat Q_h given out at the back is the heat Q_c from the cold box plus the work W.", he: "האנרגיה בסיבוב אחד. החום ⁦Q_h⁩ שנמסר מאחור הוא החום ⁦Q_c⁩ מהתא הקר ועוד העבודה ⁦W⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP} = \\frac{h_1 - h_4}{h_2 - h_1}, \\qquad h_4 = h_3",
      text: { en: "The rating of a refrigerator from the enthalpies h of one kilogram at the four points. The throttle leaves the enthalpy as it was.", he: "המקדם של מקרר מתוך האנתלפיות ⁦h⁩ של קילוגרם אחד בארבע הנקודות. המצערת משאירה את האנתלפיה כפי שהייתה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP} \\le \\frac{T_c}{T_h - T_c}",
      text: { en: "The limit of the second law, with temperatures in kelvin. For 255 K and 298 K it is 5.9. No fluid and no compressor can beat it.", he: "הגבול של החוק השני, כשהטמפרטורות בקלווין. ל־⁦255 K⁩ ו־⁦298 K⁩ הוא 5.9. שום זורם ושום מדחס לא יכולים לעבור אותו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
  ],
  table: {
    title: { en: "One lap with five fluids", he: "סיבוב אחד עם חמישה זורמים" },
    intro: { en: "Boiling at −25 °C, condensing at 40 °C, with a compressor that wastes 30 % of its work. Energies are for one kilogram going round. The ratings hardly differ: a fluid is chosen for its pressure, its safety and its effect on the air more than for its COP.", he: "רתיחה ב־⁦−25 °C⁩, עיבוי ב־⁦40 °C⁩, ומדחס שמבזבז ⁦30 %⁩ מהעבודה שלו. האנרגיות הן לקילוגרם אחד שעושה סיבוב. המקדמים כמעט שווים: זורם נבחר בגלל הלחץ, הבטיחות וההשפעה על האוויר יותר מאשר בגלל המקדם." },
    header: [
      { en: "Fluid", he: "הזורם" },
      { en: "Pressures, bar", he: "לחצים, ⁦bar⁩" },
      { en: "Heat taken in, kJ/kg", he: "חום שנקלט, ⁦kJ/kg⁩" },
      { en: "Work, kJ/kg", he: "עבודה, ⁦kJ/kg⁩" },
      { en: "COP", he: "⁦COP⁩" },
    ],
    rows: [
      [
        { en: "Ammonia", he: "אמוניה" },
        { en: "1.51 and 15.5", he: "1.51 ו־15.5" },
        { en: "1,040", he: "1,040" },
        { en: "512", he: "512" },
        { en: "2.03", he: "2.03" },
      ],
      [
        { en: "R-12, now banned", he: "⁦R-12⁩, אסור היום" },
        { en: "1.23 and 9.59", he: "1.23 ו־9.59" },
        { en: "102", he: "102" },
        { en: "52", he: "52" },
        { en: "1.96", he: "1.96" },
      ],
      [
        { en: "R-134a", he: "⁦R-134a⁩" },
        { en: "1.06 and 10.2", he: "1.06 ו־10.2" },
        { en: "127", he: "127" },
        { en: "67", he: "67" },
        { en: "1.89", he: "1.89" },
      ],
      [
        { en: "Isobutane", he: "איזובוטאן" },
        { en: "0.58 and 5.31", he: "0.58 ו־5.31" },
        { en: "225", he: "225" },
        { en: "117", he: "117" },
        { en: "1.92", he: "1.92" },
      ],
      [
        { en: "Propane", he: "פרופאן" },
        { en: "2.03 and 13.7", he: "2.03 ו־13.7" },
        { en: "239", he: "239" },
        { en: "128", he: "128" },
        { en: "1.86", he: "1.86" },
      ],
    ],
  },
  timeline: [
    {
      year: "1805",
      title: { en: "A design on paper", he: "תכנון על הנייר" },
      text: { en: "Oliver Evans, an American engineer, describes a closed cycle that cools by boiling ether at low pressure. He never builds it.", he: "אוליבר אוונס, מהנדס אמריקני, מתאר מחזור סגור שמקרר באמצעות הרתחה של אתר בלחץ נמוך. הוא לא בונה אותו אף פעם." },
    },
    {
      year: "1834",
      title: { en: "Perkins's patent", he: "הפטנט של פרקינס" },
      text: { en: "[[person:jacob-perkins|Jacob Perkins]], an American in London, patents a machine that condenses its vapour and uses it again “without waste”. One is built and makes ice, but nobody orders a second.", he: "[[person:jacob-perkins|ג׳ייקוב פרקינס]], אמריקני בלונדון, מקבל פטנט על מכונה שמעבה את האדים שלה ומשתמשת בהם שוב ״בלי בזבוז״. מכונה אחת נבנית ומייצרת קרח, אבל איש לא מזמין שנייה." },
    },
    {
      year: "1854",
      title: { en: "Ice for sale", he: "קרח למכירה" },
      text: { en: "James Harrison, a newspaper owner in Geelong, Australia, starts his first commercial ice-making machine, which runs on ether. By 1861 a dozen of his systems are at work.", he: "ג׳יימס הריסון, בעל עיתון בג׳ילונג שבאוסטרליה, מפעיל את המכונה המסחרית הראשונה שלו לייצור קרח, והיא פועלת על אתר. עד 1861 כבר עובדות תריסר מערכות שלו." },
    },
    {
      year: "1876",
      title: { en: "Ammonia", he: "אמוניה" },
      text: { en: "Carl von Linde builds compressors for ammonia. Ice making, brewing and the transport of meat become the main uses of artificial cold.", he: "קרל פון לינדה בונה מדחסים לאמוניה. ייצור קרח, בישול בירה והובלת בשר נעשים השימושים העיקריים של קור מלאכותי." },
    },
    {
      year: "1930",
      title: { en: "A fluid for the kitchen", he: "זורם למטבח" },
      text: { en: "[[person:thomas-midgley|Thomas Midgley]] shows chemists a refrigerant that does not burn and is of little danger to people, later sold as Freon. It makes household refrigerators safer, and damages the ozone layer.", he: "[[person:thomas-midgley|תומס מידג׳לי]] מציג לכימאים חומר קירור שאינו בוער וכמעט אינו מסוכן לאנשים, שנמכר אחר כך בשם פריאון. הוא עושה את המקררים הביתיים בטוחים יותר, ופוגע בשכבת האוזון." },
    },
    {
      year: "1987",
      title: { en: "A new choice of fluid", he: "בחירה חדשה של זורם" },
      text: { en: "The Montreal Protocol starts to end the use of such gases. The cycle stays, the fluid changes.", he: "פרוטוקול מונטריאול מתחיל לשים קץ לשימוש בגזים כאלה. המחזור נשאר, הזורם מתחלף." },
    },
  ],
  questions: [
    {
      question: { en: "What are the four stages of the vapour-compression cycle?", he: "מהם ארבעת השלבים של מחזור דחיסת אדים?" },
      answer: { en: "Evaporation, compression, condensation and expansion. The fluid boils and takes in heat, is squeezed by the compressor, condenses and gives out heat, and is let through a throttle to the low pressure again.", he: "רתיחה, דחיסה, עיבוי והתפשטות. הזורם רותח וקולט חום, נדחס במדחס, מתעבה ומוסר חום, ועובר דרך מצערת בחזרה ללחץ הנמוך." },
    },
    {
      question: { en: "Where does the heat come out of a refrigerator?", he: "מאיפה יוצא החום ממקרר?" },
      answer: { en: "From the condenser, usually a coil at the back or in the side walls. It gives out more heat than was taken from the food, because the work of the compressor is added to it. That is why an open refrigerator warms the kitchen.", he: "מהמעבה, בדרך כלל צינור מפותל בגב המקרר או בתוך הדפנות שלו. הוא מוסר יותר חום ממה שנלקח מהאוכל, כי העבודה של המדחס מתווספת אליו. לכן מקרר פתוח מחמם את המטבח." },
    },
    {
      question: { en: "What is the purpose of the expansion valve?", he: "מה התפקיד של שסתום ההתפשטות?" },
      answer: { en: "It keeps the two pressures apart. Behind it the pressure is low, so the liquid boils at a low temperature. The drop makes part of the liquid boil at once, which cools the rest to that temperature.", he: "הוא מפריד בין שני הלחצים. אחריו הלחץ נמוך, ולכן הנוזל רותח בטמפרטורה נמוכה. צניחת הלחץ גורמת לחלק מהנוזל לרתוח בבת אחת, וזה מקרר את השאר לטמפרטורה הזאת." },
    },
    {
      question: { en: "What is the difference between a refrigerator and a heat pump?", he: "מה ההבדל בין מקרר למשאבת חום?" },
      answer: { en: "None in the cycle. A refrigerator is used for the heat it takes away, a heat pump for the heat it delivers. An air conditioner that can reverse the flow is both in turn.", he: "במחזור עצמו אין הבדל. במקרר משתמשים בגלל החום שהוא מוציא, ובמשאבת חום בגלל החום שהיא מספקת. מזגן שיכול להפוך את כיוון הזרימה הוא פעם זה ופעם זו." },
    },
    {
      question: { en: "Why should no liquid reach the compressor?", he: "למה אסור שנוזל יגיע למדחס?" },
      answer: { en: "A liquid can hardly be squeezed, so a gulp of it can damage the machine. Real refrigerators let the vapour warm a few degrees above its boiling point before the compressor takes it in.", he: "נוזל כמעט אי אפשר לדחוס, ולכן לגימה ממנו יכולה לפגוע במכונה. במקררים אמיתיים נותנים לאדים להתחמם כמה מעלות מעל נקודת הרתיחה לפני שהמדחס שואב אותם." },
    },
  ],
  related: ["refrigerant", "refrigerator", "heat-pump", "coefficient-of-performance", "reverse-carnot-cycle", "joule-thomson-effect", "enthalpy", "latent-heat"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Vapor-compression_refrigeration",
      label: { en: "Vapour-compression refrigeration: the parts and the history", he: "קירור בדחיסת אדים: החלקים וההיסטוריה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration",
      label: { en: "The Perkins cycle, an engineering landmark", he: "המחזור של פרקינס, ציון דרך בהנדסה" },
      publisher: "ASME",
    },
    {
      url: "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=928293",
      label: { en: "From the beginnings of artificial cold to climate-friendly fluids (Domanski)", he: "מראשית הקור המלאכותי ועד זורמים ידידותיים לאקלים (דומנסקי), באנגלית" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/James_Harrison_(engineer)",
      label: { en: "James Harrison and his ice machine", he: "ג׳יימס הריסון ומכונת הקרח שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://coolprop.org/",
      label: { en: "Tables of measured fluid properties", he: "טבלאות של תכונות מדודות של זורמים" },
      publisher: "CoolProp",
    },
  ],
};
