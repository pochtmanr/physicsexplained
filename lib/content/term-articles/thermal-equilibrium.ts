import type { TermArticle } from "./types";

export const thermalEquilibrium: TermArticle = {
  seo: {
    title: {
      en: "Thermal Equilibrium: Definition, Examples and Formula",
      he: "שיווי משקל תרמי: הגדרה, דוגמאות ונוסחה",
    },
    description: {
      en: "Two bodies are in thermal equilibrium when no heat flows between them: they are at the same temperature. Where they meet, how fast, and worked examples.",
      he: "שני גופים נמצאים בשיווי משקל תרמי כשלא זורם ביניהם חום: הם באותה טמפרטורה. היכן הם נפגשים, באיזו מהירות, ודוגמאות מחושבות.",
    },
  },
  definition: [
    {
      en: "Two bodies are in thermal equilibrium when no [[term:heat|heat]] flows between them although nothing stops it. That happens when, and only when, they are at the same [[term:temperature|temperature]]. A cup of tea left on a table ends in thermal equilibrium with the room.",
      he: "שני גופים נמצאים בשיווי משקל תרמי כשלא זורם ביניהם [[term:heat|חום]] אף ששום דבר אינו מונע ממנו לזרום. זה קורה כשהם באותה [[term:temperature|טמפרטורה]], ורק אז. כוס תה שהשאירו על השולחן מסיימת בשיווי משקל תרמי עם החדר.",
    },
    {
      en: "Bodies get there by themselves. Put a hot body against a cold one and heat passes from the hot to the cold. The hot one cools, the cold one warms, the difference shrinks, and the flow dies away with it. When the temperatures are equal nothing more changes, however long one waits.",
      he: "גופים מגיעים לשם בעצמם. הצמידו גוף חם לגוף קר, וחום עובר מהחם אל הקר. החם מתקרר, הקר מתחמם, ההפרש קטן, והזרימה גוועת יחד איתו. כשהטמפרטורות שוות שום דבר אינו משתנה עוד, ולא משנה כמה מחכים.",
    },
    {
      scene: "ThermalEquilibriumScene",
      caption: {
        en: "Two blocks reach thermal equilibrium. Heat flows from the hotter block to the colder until their temperatures agree. Without insulation both then drift to the temperature of the room. Time runs twenty times faster than real.",
        he: "שני גושים מגיעים לשיווי משקל תרמי. חום זורם מהגוש החם אל הקר עד שהטמפרטורות שלהם משתוות. בלי בידוד שניהם נסחפים אחר כך אל טמפרטורת החדר. הזמן רץ פי עשרים מהר יותר מבמציאות.",
      },
    },
    {
      en: "In the figure two equal blocks at 80 °C and 20 °C meet at 50 °C, halfway. Give block B four times the heat capacity and they meet at 32 °C, much nearer to where B began. Take the insulation away and the blocks first agree with each other and then, more slowly, with the room: equilibrium spreads to everything that can exchange heat.",
      he: "באיור שני גושים שווים ב־⁦80 °C⁩ וב־⁦20 °C⁩ נפגשים ב־⁦50 °C⁩, באמצע הדרך. תנו לגוש B קיבול חום גדול פי ארבעה, והם נפגשים ב־⁦32 °C⁩, קרוב הרבה יותר למקום שבו התחיל B. הסירו את הבידוד, והגושים משתווים תחילה זה לזה ואחר כך, לאט יותר, גם לחדר: שיווי המשקל מתפשט לכל מה שיכול להחליף חום.",
    },
  ],
  sections: [
    {
      title: { en: "Where two bodies meet", he: "היכן שני גופים נפגשים" },
      blocks: [
        {
          en: "The meeting point follows from the conservation of energy: what the hot body loses, the cold one gains. Pour 50 g of milk at 5 °C into 200 g of coffee at 80 °C. Both are nearly water, so each gram counts alike, and the mixture ends at (200 × 80 + 50 × 5) ÷ 250 = 65 °C. The larger amount pulls the result towards itself.",
          he: "נקודת המפגש נובעת משימור האנרגיה: מה שהגוף החם מאבד, הקר מקבל. מזגו ⁦50 g⁩ חלב ב־⁦5 °C⁩ לתוך ⁦200 g⁩ קפה ב־⁦80 °C⁩. שניהם כמעט מים, ולכן כל גרם נחשב באותה מידה, והתערובת מסיימת ב־⁦(200 × 80 + 50 × 5) ÷ 250 = 65 °C⁩. הכמות הגדולה יותר מושכת את התוצאה אליה.",
        },
        {
          en: "Different materials do not count alike gram for gram. A body's *heat capacity* is the energy it takes to warm it by one degree: its mass times its [[term:specific-heat-capacity|specific heat capacity]]. Drop 100 g of iron at 100 °C into 200 g of water at 20 °C. The iron has a heat capacity of 45 joules per degree, the water 837. The water barely notices: the two meet at 24 °C. The final temperature is the average of the starting ones, each weighted by its heat capacity. Measuring heat this way is [[term:calorimetry|calorimetry]], taught on the page [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]].",
          he: "גרם של חומר אחד אינו נחשב כמו גרם של חומר אחר. *קיבול החום* של גוף הוא האנרגיה שדרושה כדי לחמם אותו במעלה אחת: המסה שלו כפול [[term:specific-heat-capacity|החום הסגולי]] שלו. הטילו ⁦100 g⁩ ברזל ב־⁦100 °C⁩ לתוך ⁦200 g⁩ מים ב־⁦20 °C⁩. קיבול החום של הברזל הוא 45 ג׳אול למעלה, ושל המים 837. המים כמעט אינם מרגישים: השניים נפגשים ב־⁦24 °C⁩. הטמפרטורה הסופית היא ממוצע של הטמפרטורות ההתחלתיות, כשכל אחת משוקללת לפי קיבול החום. מדידת חום בדרך הזאת נקראת [[term:calorimetry|קלורימטריה]], והיא נלמדת בעמוד [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]].",
        },
        { heading: { en: "How long it takes", he: "כמה זמן זה לוקח" } },
        {
          en: "The rate of flow is in proportion to the temperature difference, so the approach slows as it goes. The gap between the bodies shrinks by the same fraction in every equal stretch of time. In the figure above it falls to 37% of its size every 25 seconds: from 60 degrees to 22, then to 8, then to 3. Strictly it never reaches zero. In practice, after five such stretches less than 1% of the gap is left, and soon no instrument can find it.",
          he: "קצב הזרימה פרופורציוני להפרש הטמפרטורות, ולכן ההתקרבות מאטה בדרך. הפער בין הגופים קטן באותו חלק בכל פרק זמן שווה. באיור שלמעלה הוא יורד ל־37% מגודלו בכל 25 שניות: מ־60 מעלות ל־22, אחר כך ל־8, אחר כך ל־3. במובן המדויק הוא לא מגיע לאפס לעולם. בפועל, אחרי חמישה פרקי זמן כאלה נשאר פחות מ־1% מהפער, ומהר מאוד שום מכשיר אינו יכול למצוא אותו.",
        },
        {
          en: "How long one stretch lasts depends on the contact and on the bodies. Heat can cross by [[term:thermal-conduction|conduction]], by [[term:convection|convection]] or by [[term:thermal-radiation|radiation]]. A metal bridge makes it quick, a layer of foam slow, and a vacuum flask slower still. Large heat capacities take longer to fill or drain.",
          he: "אורכו של פרק זמן כזה תלוי במגע ובגופים. חום יכול לעבור ב[[term:thermal-conduction|הולכה]], ב[[term:convection|הסעה]] או ב[[term:thermal-radiation|קרינה]]. גשר ממתכת מקצר אותו, שכבת קצף מאריכה אותו, ובקבוק ואקום מאריך עוד יותר. קיבולי חום גדולים מתמלאים ומתרוקנים לאט יותר.",
        },
      ],
    },
    {
      title: { en: "Why a thermometer can be trusted", he: "למה אפשר לסמוך על מד־חום" },
      blocks: [
        {
          en: "A [[term:thermometer|thermometer]] shows its own temperature. It tells us about something else only because it has come to thermal equilibrium with it. And it lets us compare two bodies that never meet, by a rule known as the [[term:zeroth-law-of-thermodynamics|zeroth law of thermodynamics]]: two bodies that are each in equilibrium with a third are in equilibrium with each other. The next figure puts the rule to the test. A thermometer C rests on body A, then on body B, with a wall between A and B. Then the wall comes out.",
          he: "[[term:thermometer|מד־חום]] מראה את הטמפרטורה של עצמו. הוא מספר לנו על משהו אחר רק מפני שהגיע איתו לשיווי משקל תרמי. והוא מאפשר להשוות בין שני גופים שאינם נפגשים לעולם, לפי כלל שנקרא [[term:zeroth-law-of-thermodynamics|החוק האפס של התרמודינמיקה]]: שני גופים שכל אחד מהם נמצא בשיווי משקל עם גוף שלישי נמצאים בשיווי משקל זה עם זה. האיור הבא מעמיד את הכלל במבחן. מד־חום C נח על גוף A ואחר כך על גוף B, ומחיצה מפרידה בין A ל־B. אז מוציאים את המחיצה.",
        },
        {
          scene: "ZerothLawScene",
          caption: {
            en: "A thermometer predicts whether heat will flow. C comes to equilibrium with A, then with B, while a wall keeps A and B apart. When the wall is removed, heat flows only if the two readings differed. Time runs twenty times faster than real.",
            he: "מד־חום מנבא אם יזרום חום. C מגיע לשיווי משקל עם A ואחר כך עם B, בזמן שמחיצה מפרידה בין A ל־B. כשמסירים אותה חום זורם רק אם שתי הקריאות היו שונות. הזמן רץ פי עשרים מהר יותר מבמציאות.",
          },
        },
        {
          en: "With both bodies at 60 °C the thermometer reads 59.9 °C on A and 60.0 °C on B, and when the wall is out almost nothing flows. The small difference is the thermometer's own doing: it started at 20 °C and took a little energy from A to warm up. Set A to 70 °C and B to 30 °C and the readings foretell a flow of more than 300 watts from A to B before the two have touched.",
          he: "כששני הגופים ב־⁦60 °C⁩, מד־החום קורא ⁦59.9 °C⁩ על A ו־⁦60.0 °C⁩ על B, וכשמוציאים את המחיצה כמעט שום דבר אינו זורם. ההפרש הקטן הוא מעשה ידיו של מד־החום עצמו: הוא התחיל ב־⁦20 °C⁩ ולקח מ־A מעט אנרגיה כדי להתחמם. קבעו את A ל־⁦70 °C⁩ ואת B ל־⁦30 °C⁩, והקריאות מנבאות זרימה של יותר מ־300 ואט מ־A ל־B עוד לפני שהשניים נגעו זה בזה.",
        },
      ],
    },
    {
      title: { en: "What thermal equilibrium is not", he: "מה שיווי משקל תרמי איננו" },
      blocks: [
        { heading: { en: "It is not rest", he: "הוא אינו מנוחה" } },
        {
          en: "In equilibrium the molecules of both bodies go on moving and go on trading energy across the contact. What has stopped is the *net* flow: as much passes one way as the other. Pierre Prévost made the point for radiation in 1791. A body does not stop radiating when it reaches the temperature of its surroundings. It emits as much as it absorbs.",
          he: "בשיווי משקל המולקולות של שני הגופים ממשיכות לנוע וממשיכות להחליף אנרגיה דרך המגע. מה שנפסק הוא הזרימה *נטו*: מה שעובר בכיוון אחד שווה למה שעובר בכיוון האחר. פייר פרבו הצביע על כך לגבי קרינה ב־1791. גוף אינו מפסיק לקרון כשהוא מגיע לטמפרטורה של סביבתו. הוא פולט כמה שהוא בולע.",
        },
        { heading: { en: "It is not a steady state", he: "הוא אינו מצב יציב" } },
        {
          en: "Hold one end of a metal rod in a flame and the other in ice. After a while the temperature at each point of the rod stops changing, but heat is pouring through it, and the two ends are hundreds of degrees apart. That is a steady state. Equilibrium means no flow, not a constant one. The Earth is in the same position: it receives sunlight and radiates to space at a nearly steady rate, in equilibrium neither with the Sun, at 5772 K, nor with the sky.",
          he: "החזיקו קצה אחד של מוט מתכת בלהבה ואת האחר בקרח. אחרי זמן מה הטמפרטורה בכל נקודה במוט מפסיקה להשתנות, אבל חום שוטף דרכו, ובין שני הקצוות יש הפרש של מאות מעלות. זהו מצב יציב. שיווי משקל פירושו שאין זרימה, ולא שהיא קבועה. כדור הארץ נמצא באותו מצב: הוא מקבל אור מהשמש וקורן אל החלל בקצב כמעט קבוע, ואינו נמצא בשיווי משקל לא עם השמש, שנמצאת ב־⁦5772 K⁩, ולא עם השמיים.",
        },
        { heading: { en: "It is not the whole of equilibrium", he: "הוא אינו כל שיווי המשקל" } },
        {
          en: "Thermal equilibrium concerns heat alone. Two gases at one temperature but different pressures, joined by a movable piston, are in thermal equilibrium and still not at rest: the piston will move. Full *thermodynamic* equilibrium needs equal pressures as well, and no chemical reaction left to run. Window glass is at the temperature of the room and has been for years, yet it is not the arrangement of atoms that would be stable; it is merely stuck.",
          he: "שיווי משקל תרמי עוסק בחום בלבד. שני גזים באותה טמפרטורה אבל בלחצים שונים, שבוכנה נעה מפרידה ביניהם, נמצאים בשיווי משקל תרמי ובכל זאת אינם במנוחה: הבוכנה תזוז. שיווי משקל *תרמודינמי* מלא דורש גם לחצים שווים, ושלא תישאר שום תגובה כימית שעוד יכולה להתרחש. זכוכית של חלון נמצאת בטמפרטורת החדר כבר שנים, ובכל זאת הסידור של האטומים בה אינו הסידור היציב; הוא פשוט תקוע.",
        },
        { heading: { en: "Equilibrium in small pieces", he: "שיווי משקל בחתיכות קטנות" } },
        {
          en: "Almost nothing in nature is in equilibrium as a whole. The air is warmer near the ground, a star hotter at its centre. Physics copes by taking pieces small enough to have settled and large enough to hold very many molecules. Each piece has a temperature, and the temperature varies from piece to piece. The oldest light in the sky, the [[term:cosmic-microwave-background|cosmic microwave background]], has the spectrum of matter and radiation in thermal equilibrium at 2.725 K. It is a record of a time when the young Universe was, to high accuracy, at one temperature throughout.",
          he: "כמעט שום דבר בטבע אינו נמצא כולו בשיווי משקל. האוויר חם יותר ליד הקרקע, וכוכב חם יותר במרכזו. הפיזיקה מתמודדת עם זה בעזרת חתיכות קטנות מספיק כדי שיתייצבו, וגדולות מספיק כדי שיהיו בהן המון מולקולות. לכל חתיכה יש טמפרטורה, והטמפרטורה משתנה מחתיכה לחתיכה. לאור העתיק ביותר בשמיים, [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], יש ספקטרום של חומר וקרינה בשיווי משקל תרמי ב־⁦2.725 K⁩. זהו תיעוד של תקופה שבה היקום הצעיר היה, בדיוק רב, בטמפרטורה אחת בכל מקום.",
        },
        {
          en: "Why heat flows towards equal temperatures and never away from them is the subject of the [[term:second-law-of-thermodynamics|second law of thermodynamics]]: the flow raises the total [[term:entropy|entropy]], and equilibrium is the state in which it can rise no further. The topic page [[/thermodynamics/what-is-temperature|What is temperature?]] derives the formulas used here.",
          he: "השאלה מדוע חום זורם אל טמפרטורות שוות ולעולם לא מתרחק מהן היא הנושא של [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]: הזרימה מעלה את ה[[term:entropy|אנטרופיה]] הכוללת, ושיווי משקל הוא המצב שבו היא אינה יכולה לעלות עוד. עמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]] גוזר את הנוסחאות שמופיעות כאן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_f = \\frac{C_A\\,T_A + C_B\\,T_B}{C_A + C_B}",
      text: {
        en: "The common temperature two bodies reach when they exchange heat only with each other. C is the heat capacity of each body, its mass times its specific heat capacity. With equal heat capacities it is the plain average.",
        he: "הטמפרטורה המשותפת ששני גופים מגיעים אליה כשהם מחליפים חום רק זה עם זה. C הוא קיבול החום של כל גוף, המסה שלו כפול החום הסגולי שלו. כשקיבולי החום שווים זהו הממוצע הפשוט.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "m_A\\,c_A\\,(T_A - T_f) = m_B\\,c_B\\,(T_f - T_B)",
      text: {
        en: "The same statement as a balance: the heat lost by the hot body equals the heat gained by the cold one. It holds when nothing melts, boils or leaks away.",
        he: "אותה טענה בצורת מאזן: החום שהגוף החם מאבד שווה לחום שהגוף הקר מקבל. היא נכונה כששום דבר אינו נמס, רותח או דולף.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\dot{Q} = G\\,(T_A - T_B)",
      text: {
        en: "Heat flowing each second from A to B through a contact of conductance G, in watts per kelvin. It is zero when the temperatures are equal, which is the definition of thermal equilibrium.",
        he: "החום שזורם בכל שנייה מ־A ל־B דרך מגע שמוליכותו G, בוואט לקלווין. הוא אפס כשהטמפרטורות שוות, וזו ההגדרה של שיווי משקל תרמי.",
      },
    },
    {
      tex: "T_A - T_B = (T_A - T_B)_0\\; e^{-t/\\tau}, \\qquad \\frac{1}{\\tau} = G\\left(\\frac{1}{C_A} + \\frac{1}{C_B}\\right)",
      text: {
        en: "How the gap closes. In every time τ it falls to 37% of what it was. A better contact (larger G) or smaller bodies shorten τ.",
        he: "איך הפער נסגר. בכל זמן τ הוא יורד ל־37% ממה שהיה. מגע טוב יותר (G גדול יותר) או גופים קטנים יותר מקצרים את τ.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\Delta S = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right) \\ge 0",
      text: {
        en: "Entropy made when heat Q passes from a body at T_h to a colder one at T_c, with temperatures in kelvin. It is positive whenever the temperatures differ and zero when they are equal, so equilibrium is where the entropy can grow no more. For 1000 J passing from 600 K to 300 K it is 1.67 J/K.",
        he: "האנטרופיה שנוצרת כשחום Q עובר מגוף ב־T_h לגוף קר יותר ב־T_c, בטמפרטורות בקלווין. היא חיובית בכל פעם שהטמפרטורות שונות, ואפס כשהן שוות, ולכן בשיווי משקל האנטרופיה אינה יכולה לגדול עוד. כש־⁦1000 J⁩ עוברים מ־⁦600 K⁩ ל־⁦300 K⁩ היא ⁦1.67 J/K⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "How close to equilibrium after a given time", he: "כמה קרובים לשיווי משקל אחרי זמן נתון" },
    intro: {
      en: "Time is counted in units of τ, the time in which the temperature gap falls to 37% of its value. The last column starts from a gap of 60 degrees, as in the first figure, where τ is 25 seconds.",
      he: "הזמן נספר ביחידות של τ, הזמן שבו פער הטמפרטורות יורד ל־37% מערכו. העמודה האחרונה מתחילה מפער של 60 מעלות, כמו באיור הראשון, שבו τ הוא 25 שניות.",
    },
    header: [
      { en: "Time", he: "זמן" },
      { en: "Share of the gap left", he: "החלק שנשאר מהפער" },
      { en: "From a gap of 60 degrees", he: "מפער של 60 מעלות" },
    ],
    rows: [
      ["0", "100%", { en: "60 degrees", he: "60 מעלות" }],
      ["1 τ", "36.8%", { en: "22.1 degrees", he: "22.1 מעלות" }],
      ["2 τ", "13.5%", { en: "8.1 degrees", he: "8.1 מעלות" }],
      ["3 τ", "5.0%", { en: "3.0 degrees", he: "3.0 מעלות" }],
      ["5 τ", "0.67%", { en: "0.40 of a degree", he: "0.40 מעלה" }],
      ["7 τ", "0.091%", { en: "0.055 of a degree", he: "0.055 מעלה" }],
      ["10 τ", "0.0045%", { en: "0.0027 of a degree", he: "0.0027 מעלה" }],
    ],
  },
  timeline: [
    {
      year: "1701",
      title: { en: "A law for cooling", he: "חוק להתקררות" },
      text: {
        en: "[[person:isaac-newton|Isaac Newton]] publishes, without his name, a paper on a scale of heat. It takes the rate at which a hot body cools to be in proportion to its excess of temperature over the air.",
        he: "[[person:isaac-newton|אייזק ניוטון]] מפרסם, בלי לציין את שמו, מאמר על סולם של חום. הוא מניח בו שהקצב שבו גוף חם מתקרר פרופורציוני להפרש בין הטמפרטורה שלו לזו של האוויר.",
      },
    },
    {
      year: "1791",
      title: { en: "Equilibrium as exchange", he: "שיווי משקל כחילופין" },
      text: {
        en: "Pierre Prévost, in a memoir on the \"equilibrium of fire\", argues that bodies radiate at all times and that equilibrium is the state in which each receives as much as it sends.",
        he: "פייר פרבו טוען, במאמר על ״שיווי המשקל של האש״, שגופים קורנים כל הזמן, ושיווי משקל הוא המצב שבו כל אחד מקבל כמה שהוא שולח.",
      },
    },
    {
      year: "1807–1822",
      title: { en: "The mathematics of the approach", he: "המתמטיקה של ההתקרבות" },
      text: {
        en: "[[person:joseph-fourier|Joseph Fourier]] presents his theory of how heat spreads in solids in 1807 and publishes it in full in 1822. It describes how any uneven temperature evens out.",
        he: "[[person:joseph-fourier|ז׳וזף פורייה]] מציג ב־1807 את התאוריה שלו על התפשטות החום במוצקים, ומפרסם אותה במלואה ב־1822. היא מתארת איך כל טמפרטורה לא אחידה מתיישרת.",
      },
    },
    {
      year: "1871",
      title: { en: "One kind of heat", he: "סוג אחד של חום" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]]'s *Theory of Heat* discusses at length what it means for bodies to have equal temperatures, and sums the matter up as \"All heat is of the same kind\".",
        he: "*Theory of Heat* של [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] דן באריכות במה שפירושו שלגופים יש טמפרטורות שוות, ומסכם את העניין במילים ״כל חום הוא מאותו סוג״.",
      },
    },
    {
      year: "1909",
      title: { en: "An axiom", he: "אקסיומה" },
      text: {
        en: "Constantin Carathéodory's reworking of thermodynamics states as a postulate that two systems in equilibrium with a third are in equilibrium with each other.",
        he: "קונסטנטין קרתאודורי בונה מחדש את התרמודינמיקה, ומציב כהנחת יסוד ששתי מערכות בשיווי משקל עם שלישית נמצאות בשיווי משקל זו עם זו.",
      },
    },
    {
      year: "1939",
      title: { en: "The zeroth law", he: "החוק האפס" },
      text: {
        en: "Ralph Fowler and Edward Guggenheim give that postulate the name it has kept.",
        he: "ראלף פאולר ואדוארד גוגנהיים נותנים להנחה הזאת את השם שנשאר לה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is thermal equilibrium in simple words?", he: "מהו שיווי משקל תרמי במילים פשוטות?" },
      answer: {
        en: "The state in which things that can exchange heat have stopped doing so, because they are all at the same temperature. A drink left out reaches thermal equilibrium with the room.",
        he: "המצב שבו דברים שיכולים להחליף חום הפסיקו לעשות זאת, מפני שכולם באותה טמפרטורה. משקה שהשאירו בחוץ מגיע לשיווי משקל תרמי עם החדר.",
      },
    },
    {
      question: { en: "What is an example of thermal equilibrium?", he: "מהי דוגמה לשיווי משקל תרמי?" },
      answer: {
        en: "A fever thermometer that has been under the tongue long enough: it and the mouth are at one temperature, and the reading no longer moves. Ice and water stirred together in a flask, both at 0 °C, are another.",
        he: "מד־חום רפואי שהיה מתחת ללשון מספיק זמן: הוא והפה באותה טמפרטורה, והקריאה כבר אינה זזה. דוגמה נוספת היא קרח ומים שבחשו יחד בבקבוק מבודד, שניהם ב־⁦0 °C⁩.",
      },
    },
    {
      question: { en: "Do two bodies in thermal equilibrium have the same energy?", he: "האם לשני גופים בשיווי משקל תרמי יש אותה אנרגיה?" },
      answer: {
        en: "No, the same temperature. A lake and a cup of water taken from it are in thermal equilibrium, and the lake holds vastly more [[term:internal-energy|internal energy]].",
        he: "לא, יש להם אותה טמפרטורה. אגם וכוס מים שמילאו ממנו נמצאים בשיווי משקל תרמי, ובאגם יש הרבה יותר [[term:internal-energy|אנרגיה פנימית]].",
      },
    },
    {
      question: { en: "How do you calculate the equilibrium temperature of a mixture?", he: "איך מחשבים את טמפרטורת שיווי המשקל של תערובת?" },
      answer: {
        en: "Multiply each starting temperature by the heat capacity of its body (mass times specific heat capacity), add the products and divide by the sum of the heat capacities. For 200 g of water at 80 °C and 50 g at 5 °C this gives 65 °C.",
        he: "כפלו כל טמפרטורה התחלתית בקיבול החום של הגוף שלה (מסה כפול חום סגולי), חברו את המכפלות וחלקו בסכום של קיבולי החום. ל־⁦200 g⁩ מים ב־⁦80 °C⁩ ול־⁦50 g⁩ ב־⁦5 °C⁩ מתקבלים ⁦65 °C⁩.",
      },
    },
    {
      question: { en: "Is thermal equilibrium the same as thermodynamic equilibrium?", he: "האם שיווי משקל תרמי הוא אותו דבר כמו שיווי משקל תרמודינמי?" },
      answer: {
        en: "It is one part of it. Thermodynamic equilibrium also needs balanced pressures and no chemical change in progress.",
        he: "הוא חלק אחד ממנו. שיווי משקל תרמודינמי דורש גם לחצים מאוזנים ושלא יתרחש שום שינוי כימי.",
      },
    },
  ],
  related: [
    "temperature",
    "zeroth-law-of-thermodynamics",
    "thermometer",
    "heat",
    "specific-heat-capacity",
    "calorimetry",
    "thermal-conduction",
    "second-law-of-thermodynamics",
    "entropy",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermal_equilibrium",
      label: { en: "Thermal equilibrium, with Prévost's memoir of 1791 and the case of glass", he: "שיווי משקל תרמי, עם המאמר של פרבו מ־1791 והמקרה של הזכוכית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermodynamic_equilibrium",
      label: { en: "Thermodynamic equilibrium: thermal, mechanical and chemical", he: "שיווי משקל תרמודינמי: תרמי, מכני וכימי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Zeroth_law_of_thermodynamics",
      label: { en: "The zeroth law: Maxwell, Carathéodory, Fowler and Guggenheim", he: "החוק האפס: מקסוול, קרתאודורי, פאולר וגוגנהיים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling",
      label: { en: "Newton's law of cooling and the paper of 1701", he: "חוק הקירור של ניוטון והמאמר מ־1701" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Fourier",
      label: { en: "Joseph Fourier and the theory of heat, 1807 and 1822", he: "ז׳וזף פורייה ותאוריית החום, 1807 ו־1822" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cosmic_microwave_background",
      label: { en: "The cosmic microwave background and its thermal spectrum", he: "קרינת הרקע הקוסמית והספקטרום התרמי שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sun",
      label: { en: "The Sun: temperature of the surface", he: "השמש: הטמפרטורה של פני השטח" },
      publisher: "Wikipedia",
    },
  ],
};
