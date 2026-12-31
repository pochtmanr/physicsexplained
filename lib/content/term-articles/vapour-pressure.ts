import type { TermArticle } from "./types";

export const vapourPressure: TermArticle = {
  seo: {
    title: { en: "Vapour Pressure: What It Is and Why Liquids Boil", he: "לחץ אדים: מה זה ולמה נוזלים רותחים" },
    description: { en: "Vapour pressure is the pressure at which a vapour is in balance with its liquid. It depends on temperature alone and decides when a liquid boils.", he: "לחץ אדים הוא הלחץ שבו אדים נמצאים בשיווי משקל עם הנוזל שלהם. הוא תלוי בטמפרטורה בלבד, וקובע מתי נוזל רותח." },
  },
  definition: [
    {
      en: "Vapour pressure is the [[term:pressure|pressure]] of a vapour that is in balance with its own liquid. Put water in a closed vessel and some of it evaporates. The pressure of the vapour rises until it reaches a fixed value, and then it stays there. For water at 20 °C that value is 2.34 kPa, about a fortieth of the pressure of the air.",
      he: "לחץ אדים הוא ה[[term:pressure|לחץ]] של אדים שנמצאים בשיווי משקל עם הנוזל שלהם. שימו מים בכלי סגור, וחלק מהם יתאדה. לחץ האדים בכלי עולה עד שהוא מגיע לערך קבוע, ושם הוא נשאר. במים ב־⁦20 °C⁩ הערך הזה הוא ⁦2.34 kPa⁩, בערך אחד חלקי ארבעים מלחץ האוויר.",
    },
    {
      en: "Nothing has stopped at that point. Molecules still leave the liquid all the time, and just as many return. Evaporation goes on at a steady rate set by the temperature. Condensation grows with the amount of vapour, and the balance is reached when it has caught up.",
      he: "שום דבר לא נעצר שם. מולקולות ממשיכות לעזוב את הנוזל כל הזמן, ומספר שווה של מולקולות חוזר. האידוי נמשך בקצב קבוע שהטמפרטורה קובעת. העיבוי גדל עם כמות האדים, ושיווי המשקל מושג כשהוא משיג את האידוי.",
    },
    {
      scene: "VapourBalanceScene",
      caption: { en: "Evaporation and condensation settle at the vapour pressure. The space above the water starts empty. One arrow shows how fast water evaporates, the other how fast vapour condenses. Change the temperature and the limit moves. Change the space above and only the time changes.", he: "האידוי והעיבוי מתאזנים בלחץ האדים. החלל שמעל המים ריק בהתחלה. חץ אחד מראה כמה מהר מים מתאדים, והאחר כמה מהר אדים מתעבים. שנו את הטמפרטורה, והגבול יזוז. שנו את החלל שמעל המים, ורק הזמן ישתנה." },
    },
    {
      en: "So the vapour pressure depends on the liquid and on its temperature. It does not depend on how much liquid there is, how large the vessel is or whether there is air in it, as long as some liquid is left. A solid has a vapour pressure too: over ice at −10 °C it is 260 Pa, enough for frozen washing to dry.",
      he: "לחץ האדים תלוי אפוא בנוזל ובטמפרטורה שלו. הוא לא תלוי בכמות הנוזל, בגודל הכלי או בשאלה אם יש בו אוויר, כל עוד נשאר מעט נוזל. גם למוצק יש לחץ אדים: מעל קרח ב־⁦−10 °C⁩ הוא ⁦260 Pa⁩, וזה מספיק כדי שכביסה קפואה תתייבש.",
    },
  ],
  sections: [
    {
      title: { en: "Why it rises so steeply", he: "למה הוא עולה בתלילות כזאת" },
      blocks: [
        {
          en: "To leave the liquid, a molecule needs enough energy to break away from its neighbours. Only the fastest have it. Warming raises the mean energy a little, but it raises the number of very fast molecules a great deal. The vapour pressure of water doubles from 20 °C to about 32 °C, and at 100 °C it is 43 times its value at 20 °C.",
          he: "כדי לעזוב את הנוזל, מולקולה צריכה מספיק אנרגיה כדי להתנתק משכנותיה. רק למהירות ביותר יש אותה. חימום מעלה את האנרגיה הממוצעת מעט, אבל את מספר המולקולות המהירות מאוד הוא מעלה הרבה מאוד. לחץ האדים של מים מוכפל מ־⁦20 °C⁩ עד ⁦32 °C⁩ בערך, וב־⁦100 °C⁩ הוא פי 43 מערכו ב־⁦20 °C⁩.",
        },
        {
          en: "The steepness is set by the [[term:latent-heat-of-vaporisation|latent heat of vaporisation]], through the [[term:clausius-clapeyron-relation|Clausius–Clapeyron relation]]. Liquids whose molecules hold one another weakly, such as ether, have a high vapour pressure and are called volatile. Mercury, whose atoms hold together strongly, has only 0.17 Pa at 20 °C. That is still enough for spilled mercury to be a danger in a closed room.",
          he: "את התלילות קובע [[term:latent-heat-of-vaporisation|החום הכמוס של האידוי]], דרך [[term:clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]]. לנוזלים שהמולקולות שלהם מחזיקות זו בזו בחולשה, כמו אתר, יש לחץ אדים גבוה, והם נקראים נדיפים. בכספית, שהאטומים שלה מחזיקים זה בזה בחוזקה, הוא רק ⁦0.17 Pa⁩ ב־⁦20 °C⁩. גם זה מספיק כדי שכספית שנשפכה תהיה סכנה בחדר סגור.",
        },
      ],
    },
    {
      title: { en: "When a liquid boils", he: "מתי נוזל רותח" },
      blocks: [
        {
          en: "A puddle dries at any temperature, because molecules escape from its surface. Boiling is something else: bubbles of vapour form inside the liquid. A bubble can hold itself open only if the vapour in it pushes as hard as the liquid around it. A liquid therefore boils at the temperature at which its vapour pressure reaches the pressure outside.",
          he: "שלולית מתייבשת בכל טמפרטורה, כי מולקולות בורחות מפני השטח שלה. רתיחה היא דבר אחר: בועות של אדים נוצרות בתוך הנוזל. בועה יכולה להחזיק את עצמה פתוחה רק אם האדים שבה דוחפים חזק כמו הנוזל שסביבה. לכן נוזל רותח בטמפרטורה שבה לחץ האדים שלו מגיע ללחץ שבחוץ.",
        },
        {
          scene: "VapourCurvesScene",
          caption: { en: "Where vapour pressure meets the pressure outside, a liquid boils. The curves are measured, for ether, ethanol and water. The level line is the pressure outside. Lower it and all three boiling points fall.", he: "נוזל רותח היכן שלחץ האדים שלו פוגש את הלחץ שבחוץ. העקומות מדודות, לאתר, לאתנול ולמים. הקו האופקי הוא הלחץ שבחוץ. הנמיכו אותו, ושלוש נקודות הרתיחה יורדות." },
        },
        {
          en: "The boiling point printed in tables is the one at one atmosphere, 101.325 kPa. At 30 kPa, close to the pressure on the summit of Everest, water boils at 69 °C. In a good vacuum it boils at room temperature, and it cools as it does so.",
          he: "נקודת הרתיחה שמודפסת בטבלאות היא זו שבאטמוספרה אחת, ⁦101.325 kPa⁩. ב־⁦30 kPa⁩, קרוב ללחץ בפסגת האוורסט, מים רותחים ב־⁦69 °C⁩. בריק טוב הם רותחים בטמפרטורת החדר, ומתקררים תוך כדי כך.",
        },
        {
          en: "Real boiling often starts slightly above this temperature. A new bubble is tiny, and the surface of the liquid squeezes it. Scratches and trapped air help bubbles to begin.",
          he: "רתיחה אמיתית מתחילה לעיתים קרובות מעט מעל הטמפרטורה הזאת. בועה חדשה היא זעירה, ופני השטח של הנוזל לוחצים אותה. שריטות ואוויר לכוד עוזרים לבועות להתחיל.",
        },
      ],
    },
    {
      title: { en: "Vapour pressure and the weather", he: "לחץ אדים ומזג האוויר" },
      blocks: [
        {
          en: "Relative humidity compares the water vapour in the air with the vapour pressure at that temperature. At 100% the vapour is in balance with liquid water, and washing does not dry at all. Cool the air and the vapour pressure falls, until the vapour already there is too much. Then dew, fog or cloud forms.",
          he: "לחות יחסית משווה את אדי המים שבאוויר ללחץ האדים בטמפרטורה הזאת. ב־100% האדים נמצאים בשיווי משקל עם מים נוזליים, וכביסה לא מתייבשת כלל. קררו את האוויר, ולחץ האדים יורד עד שהאדים שכבר נמצאים שם הם יותר מדי. אז נוצרים טל, ערפל או ענן.",
        },
        {
          en: "People say that warm air *holds* more water. The numbers are right, but the air does not do the holding. The limit belongs to the water, and it is nearly the same in a space with no air. It is 1.23 kPa at 10 °C and 4.25 kPa at 30 °C.",
          he: "נהוג לומר שאוויר חם *מחזיק* יותר מים. המספרים נכונים, אבל לא האוויר הוא שמחזיק. הגבול שייך למים, והוא כמעט זהה בחלל שאין בו אוויר. הוא ⁦1.23 kPa⁩ ב־⁦10 °C⁩ ו־⁦4.25 kPa⁩ ב־⁦30 °C⁩.",
        },
      ],
    },
    {
      title: { en: "What changes it", he: "מה משנה אותו" },
      blocks: [
        {
          en: "Something dissolved in the liquid lowers its vapour pressure, since fewer of the molecules at the surface are free to leave. For a weak solution the drop follows the share of dissolved particles, a rule named after François-Marie Raoult. That is why salt water boils a little above 100 °C.",
          he: "חומר שמומס בנוזל מוריד את לחץ האדים שלו, כי פחות מהמולקולות שבפני השטח חופשיות לעזוב. בתמיסה חלשה הירידה מתאימה לחלקם של החלקיקים המומסים, כלל שנקרא על שם פרנסואה־מארי ראול. לכן מי מלח רותחים מעט מעל ⁦100 °C⁩.",
        },
        {
          en: "The shape of the surface matters when it is very small. A tiny drop has a higher vapour pressure than a flat pool, so a drop in a cloud must start on a speck of dust or salt or it evaporates again.",
          he: "גם לצורה של פני השטח יש חשיבות כשהם קטנים מאוד. לטיפה זעירה יש לחץ אדים גבוה יותר מאשר לשלולית שטוחה, ולכן טיפה בענן חייבת להתחיל על גרגר של אבק או מלח, אחרת היא מתאדה שוב.",
        },
        {
          en: "Follow the curve to high temperature and it stops. For water that is at 374 °C and 22.06 MPa, the [[term:critical-point|critical point]], where vapour and liquid become one fluid. The curve and its slope are derived on the page about [[/thermodynamics/the-clausius-clapeyron-relation|the Clausius–Clapeyron relation]].",
          he: "עקבו אחרי העקומה לטמפרטורה גבוהה, והיא נעצרת. במים זה קורה ב־⁦374 °C⁩ וב־⁦22.06 MPa⁩, ב[[term:critical-point|נקודה הקריטית]], שבה האדים והנוזל נעשים זורם אחד. העקומה והשיפוע שלה נגזרים בעמוד על [[/thermodynamics/the-clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P_{\\text{vap}}(T_b) = P_{\\text{outside}}",
      text: { en: "The condition for boiling. The boiling point is the temperature at which the vapour pressure equals the pressure on the liquid.", he: "התנאי לרתיחה. נקודת הרתיחה היא הטמפרטורה שבה לחץ האדים שווה ללחץ שמופעל על הנוזל." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "\\ln\\frac{P_2}{P_1} = \\frac{L}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)",
      text: { en: "How the vapour pressure changes between two temperatures in kelvin. L is the latent heat per mole and R the gas constant. An approximation, good to a few percent.", he: "איך לחץ האדים משתנה בין שתי טמפרטורות בקלווין. L הוא החום הכמוס למול ו־R קבוע הגזים. זה קירוב, מדויק עד כמה אחוזים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    },
    {
      tex: "\\text{RH} = \\frac{P_{\\text{water vapour}}}{P_{\\text{vap}}(T)}",
      text: { en: "Relative humidity: the pressure of the water vapour in the air divided by the vapour pressure of water at the same temperature.", he: "לחות יחסית: הלחץ של אדי המים שבאוויר חלקי לחץ האדים של מים באותה טמפרטורה." },
    },
  ],
  table: {
    title: { en: "Vapour pressures of common liquids", he: "לחצי אדים של נוזלים נפוצים" },
    intro: { en: "At 20 °C, from fits to measurements listed by NIST, with the boiling point at one atmosphere and the latent heat measured there.", he: "ב־⁦20 °C⁩, מהתאמות למדידות שמופיעות אצל ⁦NIST⁩, עם נקודת הרתיחה באטמוספרה אחת והחום הכמוס שנמדד בה." },
    header: [{ en: "Liquid", he: "נוזל" }, { en: "Vapour pressure at 20 °C", he: "לחץ אדים ב־⁦20 °C⁩" }, { en: "Boiling point", he: "נקודת רתיחה" }, { en: "Latent heat", he: "חום כמוס" }],
    rows: [
      [{ en: "Diethyl ether", he: "די־אתיל אתר" }, "58.8 kPa", "34.5 °C", "26.5 kJ/mol"],
      [{ en: "Acetone", he: "אצטון" }, "24.6 kPa", "56.2 °C", "29.1 kJ/mol"],
      [{ en: "Ethanol", he: "אתנול" }, "5.87 kPa", "78.3 °C", "38.6 kJ/mol"],
      [{ en: "Water", he: "מים" }, "2.34 kPa", "100.0 °C", "40.7 kJ/mol"],
      [{ en: "Mercury", he: "כספית" }, "0.17 Pa", "356.6 °C", "59.1 kJ/mol"],
    ],
  },
  timeline: [
    {
      year: "1801",
      title: { en: "Dalton's essays", he: "המאמרים של דלטון" },
      text: { en: "John Dalton reports measurements of the pressure of steam and other vapours at different temperatures, in empty space and in air. The essays are printed in 1802.", he: "ג׳ון דלטון מדווח על מדידות של הלחץ של קיטור ושל אדים אחרים בטמפרטורות שונות, בחלל ריק ובאוויר. המאמרים נדפסים ב־1802." },
    },
    {
      year: "1834",
      title: { en: "A formula for the slope", he: "נוסחה לשיפוע" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] ties the rise of the vapour pressure to the latent heat and the change of volume.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] קושר את העלייה של לחץ האדים לחום הכמוס ולשינוי בנפח." },
    },
    {
      year: "1844",
      title: { en: "Regnault's measurements", he: "המדידות של רניו" },
      text: { en: "Henri Victor Regnault presents his measurements of the vapour pressure of water to the Academy of Sciences in Paris. A commission on steam engines had asked for the work.", he: "אנרי ויקטור רניו מציג לאקדמיה למדעים בפריז את המדידות שלו של לחץ האדים של מים. ועדה שעסקה במנועי קיטור ביקשה את העבודה." },
    },
    {
      year: "1850",
      title: { en: "The temperature found", he: "הטמפרטורה נמצאת" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] gives Clapeyron's formula its modern foundation.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] נותן לנוסחה של קלפרון את היסוד המודרני שלה." },
    },
    {
      year: "1993",
      title: { en: "The equation in use", he: "המשוואה שבשימוש" },
      text: { en: "Wolfgang Wagner and Andreas Pruss publish the equations for saturated water that the figures on this page use.", he: "וולפגנג וגנר ואנדריאס פרוס מפרסמים את המשוואות למים רוויים שהאיורים בעמוד הזה משתמשים בהן." },
    },
  ],
  questions: [
    {
      question: { en: "What is vapour pressure in simple words?", he: "מהו לחץ אדים במילים פשוטות?" },
      answer: { en: "The pressure a vapour builds up over its own liquid in a closed vessel, once as many molecules return to the liquid as leave it.", he: "הלחץ שאדים יוצרים מעל הנוזל שלהם בכלי סגור, אחרי שמספר המולקולות שחוזרות לנוזל נעשה שווה למספר שעוזבות אותו." },
    },
    {
      question: { en: "Does vapour pressure depend on the amount of liquid?", he: "האם לחץ האדים תלוי בכמות הנוזל?" },
      answer: { en: "No. It depends on the substance and the temperature. More liquid or a smaller vessel only changes how soon the balance is reached.", he: "לא. הוא תלוי בחומר ובטמפרטורה. יותר נוזל או כלי קטן יותר משנים רק את הזמן עד שיווי המשקל." },
    },
    {
      question: { en: "What happens when the vapour pressure equals the atmospheric pressure?", he: "מה קורה כשלחץ האדים שווה ללחץ האטמוספרי?" },
      answer: { en: "The liquid boils. Bubbles of vapour inside it can now push the liquid aside. For water at one atmosphere this happens at 100 °C.", he: "הנוזל רותח. בועות של אדים בתוכו יכולות עכשיו לדחוף את הנוזל הצידה. במים באטמוספרה אחת זה קורה ב־⁦100 °C⁩." },
    },
    {
      question: { en: "Why does alcohol evaporate faster than water?", he: "למה אלכוהול מתאדה מהר יותר ממים?" },
      answer: { en: "Its molecules hold one another less strongly, so more of them escape. At 20 °C its vapour pressure is 5.87 kPa, two and a half times that of water.", he: "המולקולות שלו מחזיקות זו בזו פחות חזק, ולכן יותר מהן בורחות. ב־⁦20 °C⁩ לחץ האדים שלו הוא ⁦5.87 kPa⁩, פי שניים וחצי מזה של מים." },
    },
    {
      question: { en: "Is vapour pressure the same as the pressure of the air?", he: "האם לחץ אדים הוא אותו דבר כמו לחץ האוויר?" },
      answer: { en: "No. In open air the vapour adds its own share to the total. Near water at 20 °C that share is at most 2.34 kPa out of about 101 kPa.", he: "לא. באוויר הפתוח האדים מוסיפים את חלקם ללחץ הכולל. ליד מים ב־⁦20 °C⁩ החלק הזה הוא לכל היותר ⁦2.34 kPa⁩ מתוך ⁦101 kPa⁩ בערך." },
    },
  ],
  related: ["coexistence-curve", "clausius-clapeyron-relation", "latent-heat-of-vaporisation", "phase-diagram", "atmospheric-pressure", "critical-point", "triple-point"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Vapor_pressure",
      label: { en: "Vapour pressure: definition, boiling, mixtures and use in meteorology", he: "לחץ אדים: הגדרה, רתיחה, תערובות ושימוש במטאורולוגיה" },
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
      url: "https://en.wikipedia.org/wiki/John_Dalton",
      label: { en: "Dalton's essays of 1801 on vapours", he: "המאמרים של דלטון על אדים מ־1801" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.scienceonthenet.eu/content/article/marco-taddia/regnault-patient-physicist-pursuit-objectivity/january-2011",
      label: { en: "Regnault and his measurements for steam engines", he: "רניו והמדידות שלו למנועי קיטור" },
      publisher: "Science in the net",
    },
    {
      url: "https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation",
      label: { en: "The relation, its history and its use in meteorology", he: "המשוואה, ההיסטוריה שלה והשימוש בה במטאורולוגיה" },
      publisher: "Wikipedia",
    },
  ],
};
