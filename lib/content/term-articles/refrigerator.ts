import type { TermArticle } from "./types";

export const refrigerator: TermArticle = {
  seo: {
    title: { en: "What Is a Refrigerator? How It Keeps Food Cold", he: "מהו מקרר? איך הוא שומר על האוכל קר" },
    description: { en: "A refrigerator is a machine that uses work to carry heat out of a cold box into a warmer room. See why it hums on and off and what decides its power use.", he: "מקרר הוא מכונה שמשתמשת בעבודה כדי להוציא חום מתא קר אל חדר חם ממנו. למה הוא מזמזם לסירוגין, ומה קובע כמה חשמל הוא צורך." },
  },
  definition: [
    {
      en: "A refrigerator is a machine that takes [[term:heat|heat]] out of a cold space and gives it to a warmer one. Heat never does this by itself, so the machine needs work, usually from an electric motor. It does not make cold. It moves heat that is already there, and the warm coil behind a kitchen refrigerator is where that heat comes out.",
      he: "מקרר הוא מכונה שלוקחת [[term:heat|חום]] מחלל קר ומוסרת אותו לחלל חם ממנו. חום לעולם לא עושה זאת מעצמו, ולכן המכונה צריכה עבודה, בדרך כלל ממנוע חשמלי. היא לא מייצרת קור. היא מעבירה חום שכבר נמצא שם, והצינור החם שבגב המקרר הביתי הוא המקום שבו החום הזה יוצא.",
    },
    {
      en: "In most refrigerators a liquid does the carrying. It boils at low pressure in a pipe inside the box, and boiling takes in heat. A compressor squeezes the vapour, which makes it hotter than the kitchen. In the coil outside it turns back into liquid and gives the heat away. Then it passes a narrow tube, its pressure drops, it turns cold, and the round begins again.",
      he: "ברוב המקררים מי שנושא את החום הוא נוזל. הוא רותח בלחץ נמוך בצינור שבתוך התא, והרתיחה קולטת חום. מדחס דוחס את האדים, וכך הם נעשים חמים מהמטבח. בצינור שבחוץ הם חוזרים להיות נוזל ומוסרים את החום. אחר כך הנוזל עובר בצינור צר, הלחץ שלו צונח, הוא מתקרר, והסיבוב מתחיל מחדש.",
    },
    {
      scene: "VapourCompressionScene",
      caption: { en: "A liquid boils in the cold box and condenses in the kitchen. The compressor does the work between the two. The arrows show the heat taken in, the work, and the heat given out. Lower the temperature in the box and compare the heat with the work.", he: "נוזל רותח בתא הקר ומתעבה במטבח. המדחס עושה את העבודה שביניהם. החצים מראים את החום שנקלט, את העבודה ואת החום שנמסר. הורידו את הטמפרטורה בתא והשוו את החום לעבודה." },
    },
    {
      en: "The room receives the heat from the box and the work as well: $Q_h = Q_c + W$. This is why an open refrigerator cannot cool a kitchen. It takes heat from the air at the front, gives it back behind, and adds the electricity it uses.",
      he: "החדר מקבל גם את החום מהתא וגם את העבודה: $Q_h = Q_c + W$. לכן מקרר פתוח לא יכול לקרר את המטבח. הוא לוקח חום מהאוויר שלפניו, מחזיר אותו מאחור, ומוסיף את החשמל שהוא צורך.",
    },
  ],
  sections: [
    {
      title: { en: "Why it hums on and off", he: "למה הוא מזמזם לסירוגין" },
      blocks: [
        {
          en: "A closed refrigerator has little to do. The food was cooled once. After that the machine only has to remove the heat that leaks in through the walls and the door. New household refrigerators tested in a laboratory leaked between 0.53 and 0.82 W for each kelvin between inside and outside. For a freezer at −18 °C in a kitchen at 25 °C, a leak of 0.8 W/K lets in 34 W.",
          he: "למקרר סגור אין הרבה עבודה. את האוכל קיררו פעם אחת. אחרי זה המכונה צריכה רק להוציא את החום שדולף פנימה דרך הדפנות והדלת. במקררים ביתיים חדשים שנבדקו במעבדה דלפו בין 0.53 ל־⁦0.82 W⁩ על כל קלווין של הפרש בין הפנים לחוץ. במקפיא ב־⁦−18 °C⁩ במטבח ב־⁦25 °C⁩, דליפה של ⁦0.8 W/K⁩ מכניסה ⁦34 W⁩.",
        },
        {
          en: "The compressor can remove much more than that, so a thermostat switches it on and off. The temperature zigzags in a narrow band. In the figure the compressor runs for about 40 % of the time and uses 0.43 kWh a day.",
          he: "המדחס יכול להוציא הרבה יותר מזה, ולכן תרמוסטט מדליק ומכבה אותו. הטמפרטורה מזגזגת ברצועה צרה. באיור המדחס פועל בערך ⁦40 %⁩ מהזמן וצורך ⁦0.43 kWh⁩ ביום.",
        },
        {
          scene: "FreezerThermostatScene",
          caption: { en: "A thermostat holds a freezer near one temperature. While the compressor runs, the temperature falls. While it rests, heat leaks in and the temperature rises. Warm the kitchen, then make the walls leak more, and see how the running time grows.", he: "תרמוסטט שומר על המקפיא קרוב לטמפרטורה אחת. כשהמדחס פועל, הטמפרטורה יורדת. כשהוא נח, חום דולף פנימה והטמפרטורה עולה. חממו את המטבח, אחר כך הגדילו את הדליפה דרך הדפנות, וראו איך זמן הפעולה מתארך." },
        },
        {
          en: "A warm kitchen costs twice. More heat leaks in, and each joule is harder to move, because the [[term:coefficient-of-performance|coefficient of performance]] falls as the difference in temperature grows. Ten degrees more in the kitchen raise the electricity of this freezer by more than 40 %. Insulation ages too: after 14 months the tested refrigerators leaked 4 to 12 % more than when they were new.",
          he: "מטבח חם עולה כפליים. יותר חום דולף פנימה, וגם קשה יותר להעביר כל ג׳אול, כי [[term:coefficient-of-performance|מקדם הביצועים]] יורד כשהפרש הטמפרטורות גדל. עשר מעלות נוספות במטבח מעלות את צריכת החשמל של המקפיא הזה ביותר מ־⁦40 %⁩. גם הבידוד מתיישן: אחרי 14 חודשים דלפו המקררים שנבדקו 4 עד ⁦12 %⁩ יותר מאשר כשהיו חדשים.",
        },
      ],
    },
    {
      title: { en: "Refrigerators without a compressor", he: "מקררים בלי מדחס" },
      blocks: [
        {
          en: "Work can be replaced by heat from something hot. In an absorption refrigerator a flame or an electric heater drives the round: water soaks up ammonia vapour in one place and is heated in another to let it go again. It has no compressor and can run on bottled gas, which is why such refrigerators are found in caravans.",
          he: "אפשר להחליף את העבודה בחום ממשהו חם. במקרר ספיגה להבה או גוף חימום חשמלי מניעים את הסיבוב: מים סופגים אדי אמוניה במקום אחד, ובמקום אחר מחממים אותם כדי שישחררו אותה שוב. אין בו מדחס והוא יכול לפעול על גז מבלון, ולכן מוצאים מקררים כאלה בקרוואנים.",
        },
        {
          en: "[[person:albert-einstein|Albert Einstein]] and [[person:leo-szilard|Leo Szilard]] designed refrigerators without moving parts from 1926 on, one of them with butane, ammonia and water. [[/thermodynamics/refrigerators-and-heat-pumps|Refrigerators and heat pumps]] tells that story and works out what each cycle costs.",
          he: "[[person:albert-einstein|אלברט איינשטיין]] ו[[person:leo-szilard|לאו סילארד]] תכננו החל מ־1926 מקררים בלי חלקים נעים, ואחד מהם פעל עם בוטאן, אמוניה ומים. העמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]] מספר את הסיפור הזה ומחשב כמה עולה כל מחזור.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q_h = Q_c + W",
      text: { en: "Heat given to the room equals the heat taken from the box plus the work. All three count as positive amounts.", he: "החום שנמסר לחדר שווה לחום שנלקח מהתא ועוד העבודה. שלושתם נספרים ככמויות חיוביות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "W \\ge Q_c\\,\\frac{T_h - T_c}{T_c}",
      text: { en: "The least work that removes the heat Q_c. T_c and T_h are the temperatures of box and room in kelvin.", he: "העבודה הקטנה ביותר שמוציאה את החום ⁦Q_c⁩. ⁦T_c⁩ ו־⁦T_h⁩ הן הטמפרטורות של התא ושל החדר בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "P_{\\text{mean}} = \\frac{U\\,(T_h - T_c)}{\\mathrm{COP}_{\\text{fridge}}}",
      text: { en: "Average electric power. U is the heat leak in watts per kelvin. For 0.8 W/K, 43 K and a rating of 1.92 it is 18 W.", he: "ההספק החשמלי הממוצע. U הוא דליפת החום בוואט לקלווין. ל־⁦0.8 W/K⁩, ⁦43 K⁩ ומקדם של 1.92 הוא ⁦18 W⁩." },
    },
  ],
  table: {
    title: { en: "What cold costs", he: "כמה עולה קור" },
    intro: { en: "The least work that removes 1000 J of heat when the surroundings are at 25 °C. Real machines need several times as much.", he: "העבודה הקטנה ביותר שמוציאה ⁦1000 J⁩ של חום כשהסביבה ב־⁦25 °C⁩. מכונות אמיתיות צריכות פי כמה." },
    header: [{ en: "Cold space", he: "החלל הקר" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Least work", he: "העבודה הקטנה ביותר" }],
    rows: [
      [{ en: "Refrigerator", he: "מקרר" }, "5 °C", "72 J"],
      [{ en: "Freezer", he: "מקפיא" }, "−18 °C", "169 J"],
      [{ en: "Laboratory freezer", he: "מקפיא מעבדה" }, "−80 °C", "544 J"],
      [{ en: "Boiling liquid nitrogen", he: "חנקן נוזלי רותח" }, "77.4 K", "2850 J"],
      [{ en: "Boiling liquid helium", he: "הליום נוזלי רותח" }, "4.2 K", "70 000 J"],
    ],
  },
  timeline: [
    {
      year: { en: "about 1750", he: "בסביבות 1750" },
      title: { en: "Ice from a vacuum pump", he: "קרח ממשאבת ריק" },
      text: { en: "William Cullen in Scotland lets ether boil under a vacuum pump. It takes in heat and freezes a little water. The vapour is lost.", he: "ויליאם קאלן בסקוטלנד מרתיח אתר תחת משאבת ריק. האתר קולט חום ומקפיא מעט מים. האדים אובדים." },
    },
    {
      year: "1805",
      title: { en: "A closed circuit on paper", he: "מעגל סגור על הנייר" },
      text: { en: "The American Oliver Evans describes a machine that would use the same ether again and again. He does not build it.", he: "האמריקני אוליבר אוונס מתאר מכונה שתשתמש באותו אתר שוב ושוב. הוא לא בונה אותה." },
    },
    {
      year: "1834",
      title: { en: "The compression machine", he: "מכונת הדחיסה" },
      text: { en: "[[person:jacob-perkins|Jacob Perkins]] patents a closed circuit with a compressor in London, and a machine is built that makes ice.", he: "[[person:jacob-perkins|ג׳ייקוב פרקינס]] רושם בלונדון פטנט על מעגל סגור עם מדחס, ונבנית מכונה שמייצרת קרח." },
    },
    {
      year: "1913",
      title: { en: "A refrigerator for the home", he: "מקרר לבית" },
      text: { en: "Fred Wolf in the United States designs the Domelre, an electric cooling unit that sits on top of an icebox. It has a thermostat and a tray for ice cubes. Several hundred are sold from 1914 on.", he: "פרד וולף בארצות הברית מתכנן את הדומלר (⁦Domelre⁩), יחידת קירור חשמלית שמניחים על ארון קרח. יש בה תרמוסטט ומגש לקוביות קרח. מ־1914 נמכרות כמה מאות." },
    },
    {
      year: "1922",
      title: { en: "Cold from a flame", he: "קור מלהבה" },
      text: { en: "Baltzar von Platen and Carl Munters, students in Stockholm, devise an absorption refrigerator that needs no pump.", he: "בלצר פון פלאטן וקרל מונטרס, סטודנטים בסטוקהולם, ממציאים מקרר ספיגה שאינו צריך משאבה." },
    },
    {
      year: "1927",
      title: { en: "The Monitor Top", he: "ה־⁦Monitor Top⁩" },
      text: { en: "General Electric brings out a refrigerator with its compressor in a round housing on the roof. It is the first to spread widely.", he: "ג׳נרל אלקטריק מוציאה לשוק מקרר שהמדחס שלו נמצא בבית עגול על הגג. הוא הראשון שנעשה נפוץ." },
    },
  ],
  questions: [
    {
      question: { en: "Can I cool a room by leaving the refrigerator open?", he: "אפשר לקרר חדר אם משאירים את המקרר פתוח?" },
      answer: { en: "No. The heat taken from the air comes out again at the back, together with the electricity used. The room gets warmer.", he: "לא. החום שנלקח מהאוויר יוצא שוב מאחור, יחד עם החשמל שנצרך. החדר מתחמם." },
    },
    {
      question: { en: "Does a refrigerator heat the kitchen?", he: "האם מקרר מחמם את המטבח?" },
      answer: { en: "Yes, but only by the electricity it uses. The heat it removes from the closed box had leaked in from the kitchen before. For the freezer in the figure this is 18 W on average.", he: "כן, אבל רק בכמות החשמל שהוא צורך. החום שהוא מוציא מהתא הסגור דלף אליו קודם מהמטבח. במקפיא שבאיור אלה ⁦18 W⁩ בממוצע." },
    },
    {
      question: { en: "Why does a refrigerator turn on and off?", he: "למה מקרר נדלק ונכבה?" },
      answer: { en: "Its compressor is stronger than needed for the heat that leaks in. A thermostat stops it when the box is cold enough and starts it when the box has warmed a little.", he: "המדחס שלו חזק ממה שדרוש לחום שדולף פנימה. תרמוסטט עוצר אותו כשהתא קר מספיק, ומפעיל אותו כשהתא התחמם מעט." },
    },
    {
      question: { en: "Does a refrigerator break the second law of thermodynamics?", he: "האם מקרר מפר את החוק השני של התרמודינמיקה?" },
      answer: { en: "No. The [[term:second-law-of-thermodynamics|second law]] forbids heat to pass from cold to warm if nothing else changes. Here something else does change: work is used up.", he: "לא. [[term:second-law-of-thermodynamics|החוק השני]] אוסר על חום לעבור מקר לחם אם שום דבר אחר לא משתנה. כאן משהו אחר כן משתנה: נצרכת עבודה." },
    },
    {
      question: { en: "Is a freezer the same machine as a refrigerator?", he: "האם מקפיא הוא אותה מכונה כמו מקרר?" },
      answer: { en: "Yes. It works at a lower temperature, so more heat leaks in and each joule needs more work. In a household fridge-freezer one compressor often serves both.", he: "כן. הוא פועל בטמפרטורה נמוכה יותר, ולכן יותר חום דולף פנימה וכל ג׳אול דורש יותר עבודה. במקרר ביתי עם מקפיא, לעיתים קרובות מדחס אחד משרת את שניהם." },
    },
  ],
  related: ["heat-pump", "coefficient-of-performance", "vapour-compression-cycle", "refrigerant", "reverse-carnot-cycle", "clausius-statement", "heat-engine"],
  links: [
    {
      url: "https://doi.org/10.14279/depositonce-10925",
      label: { en: "Determining the heat flow through the cabinet walls of household refrigerating appliances (Paul and others, 2020)", he: "קביעת זרימת החום דרך הדפנות של מכשירי קירור ביתיים (פאול ואחרים, 2020), באנגלית" },
      publisher: "TU Berlin",
    },
    {
      url: "https://en.wikipedia.org/wiki/Refrigerator",
      label: { en: "The refrigerator: history and types", he: "המקרר: היסטוריה וסוגים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/DOMELRE",
      label: { en: "The Domelre of 1913", he: "הדומלר מ־1913" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Absorption_refrigerator",
      label: { en: "The absorption refrigerator", he: "מקרר הספיגה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Einstein_refrigerator",
      label: { en: "The refrigerators of Einstein and Szilard", he: "המקררים של איינשטיין וסילארד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.coolprop.org/",
      label: { en: "CoolProp, the program behind the isobutane figures", he: "⁦CoolProp⁩, התוכנה שממנה באים המספרים של האיזובוטאן" },
      publisher: "CoolProp",
    },
  ],
};
