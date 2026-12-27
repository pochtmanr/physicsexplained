import type { TermArticle } from "./types";

export const thermalExpansion: TermArticle = {
  seo: {
    title: {
      en: "Thermal Expansion: Why Things Grow When Heated, with Table",
      he: "התפשטות תרמית: למה דברים גדלים בחימום, עם טבלה",
    },
    description: {
      en: "Thermal expansion is the growth of a body when its temperature rises. The formulas ΔL = αLΔT and ΔV = βVΔT, coefficients, and why water is the exception.",
      he: "התפשטות תרמית היא הגדילה של גוף כשהטמפרטורה שלו עולה. הנוסחאות ⁦ΔL = αLΔT⁩ ו־⁦ΔV = βVΔT⁩, מקדמים, ולמה המים יוצאים מן הכלל.",
    },
  },
  definition: [
    {
      en: "Thermal expansion is the growth of a body when its [[term:temperature|temperature]] rises. Almost every solid, liquid and gas takes up more room when it is warmed and less when it is cooled. For solids and liquids the change is small, a few parts in a hundred thousand for each kelvin, but it is steady enough to build a [[term:thermometer|thermometer]] on and strong enough to buckle a railway track.",
      he: "התפשטות תרמית היא הגדילה של גוף כשה[[term:temperature|טמפרטורה]] שלו עולה. כמעט כל מוצק, נוזל וגז תופס יותר מקום כשמחממים אותו ופחות כשמקררים אותו. במוצקים ובנוזלים השינוי קטן, כמה חלקים ממאה אלף לכל קלווין, אבל הוא סדיר מספיק כדי לבנות עליו [[term:thermometer|מד־חום]] וחזק מספיק כדי לעקם מסילת רכבת.",
    },
    {
      en: "A steel rail 25 m long grows by 0.3 mm for every kelvin. From a winter night at −10 °C to a summer afternoon at 40 °C that is 15 mm. A litre of mercury grows by 0.18 millilitres per kelvin, which looks like nothing until the extra liquid is forced into a hair-thin tube.",
      he: "פס פלדה באורך ⁦25 m⁩ גדל ב־⁦0.3 mm⁩ לכל קלווין. מליל חורף ב־⁦−10 °C⁩ עד אחר צהריים של קיץ ב־⁦40 °C⁩ אלה ⁦15 mm⁩. ליטר כספית גדל ב־0.18 מיליליטר לכל קלווין, וזה נראה כמו כלום עד שדוחקים את הנוזל העודף לתוך צינור דק כשערה.",
    },
    {
      scene: "LiquidThermometerScene",
      caption: {
        en: "A liquid thermometer turns a tiny expansion into a visible movement. The liquid in the bulb swells a little more than the glass around it, and the surplus has nowhere to go but up the fine bore. Choose the liquid, the size of the bulb and the width of the bore.",
        he: "מד־חום נוזלי הופך התפשטות זעירה לתנועה שרואים. הנוזל שבגולה תופח מעט יותר מהזכוכית שסביבו, ולעודף אין לאן ללכת אלא במעלה הנים הדק. בחרו את הנוזל, את גודל הגולה ואת רוחב הנים.",
      },
    },
    {
      en: "With a bulb of 200 mm³ and a bore 0.2 mm wide, the mercury thread moves 0.99 mm for each kelvin. Ethanol expands six times as much as mercury and moves the thread about seven times as far. The glass expands too, and what the thermometer shows is the difference between liquid and glass.",
      he: "עם גולה של ⁦200 mm³⁩ ונים ברוחב ⁦0.2 mm⁩, חוט הכספית זז ⁦0.99 mm⁩ לכל קלווין. אתנול מתפשט פי שישה מכספית ומזיז את החוט בערך פי שבעה. גם הזכוכית מתפשטת, ומה שמד־החום מראה הוא ההפרש בין הנוזל לזכוכית.",
    },
  ],
  sections: [
    {
      title: { en: "How much: the two coefficients", he: "בכמה: שני המקדמים" },
      blocks: [
        {
          en: "For a rod, the growth in length is proportional to the length it started with and to the change in temperature: $\\Delta L = \\alpha L\\,\\Delta T$. The number $\\alpha$ is the coefficient of linear expansion of the material, the fraction by which any length grows per kelvin. For steel it is about $12 \\times 10^{-6}$ per kelvin, for aluminium $23 \\times 10^{-6}$, for ordinary glass $8.5 \\times 10^{-6}$.",
          he: "במוט, הגדילה באורך פרופורציונית לאורך ההתחלתי ולשינוי בטמפרטורה: $\\Delta L = \\alpha L\\,\\Delta T$. המספר $\\alpha$ הוא מקדם ההתפשטות האורכית של החומר, החלק שבו גדל כל אורך לכל קלווין. בפלדה הוא בערך $12 \\times 10^{-6}$ לקלווין, באלומיניום $23 \\times 10^{-6}$, בזכוכית רגילה $8.5 \\times 10^{-6}$.",
        },
        {
          en: "A liquid has no length of its own, so its expansion is given by volume: $\\Delta V = \\beta V\\,\\Delta T$, with $\\beta$ the coefficient of volume expansion. A solid has both, and they are related. A cube whose every edge grows by the fraction $\\alpha\\,\\Delta T$ grows in volume by three times that fraction, as long as the fraction is small, so $\\beta = 3\\alpha$. Liquids expand more than solids: mercury has $\\beta = 181 \\times 10^{-6}$ per kelvin, five times that of steel.",
          he: "לנוזל אין אורך משלו, ולכן את ההתפשטות שלו נותנים לפי הנפח: $\\Delta V = \\beta V\\,\\Delta T$, כאשר $\\beta$ הוא מקדם ההתפשטות הנפחית. למוצק יש שניהם, והם קשורים. קובייה שכל צלע שלה גדלה בחלק $\\alpha\\,\\Delta T$ גדלה בנפח פי שלושה מהחלק הזה, כל עוד החלק קטן, ולכן $\\beta = 3\\alpha$. נוזלים מתפשטים יותר ממוצקים: בכספית $\\beta = 181 \\times 10^{-6}$ לקלווין, פי חמישה מבפלדה.",
        },
        {
          en: "A solid expands like a photograph being enlarged. Every distance in it grows by the same fraction, including the distances across a hole. A hole in a steel plate therefore gets larger when the plate is heated, exactly as the disc of steel that was cut out of it would. This is how a metal ring is fitted on a shaft: it is made slightly too small, heated until it slips over, and it grips as it cools.",
          he: "מוצק מתפשט כמו תצלום שמגדילים. כל מרחק בו גדל באותו חלק, גם המרחק מצד לצד של חור. לכן חור בלוח פלדה גדל כשמחממים את הלוח, בדיוק כמו עיגול הפלדה שנחתך ממנו. כך מרכיבים טבעת מתכת על ציר: עושים אותה מעט קטנה מדי, מחממים עד שהיא מחליקה על הציר, והיא נאחזת בו כשהיא מתקררת.",
        },
        {
          en: "Gases expand far more. At constant pressure the volume of an ideal gas is proportional to its temperature in kelvin, so $\\beta = 1/T$: about $3400 \\times 10^{-6}$ per kelvin at room temperature, the same for every gas. That is the subject of the [[term:ideal-gas-law|ideal gas law]].",
          he: "גזים מתפשטים הרבה יותר. בלחץ קבוע הנפח של גז אידאלי פרופורציוני לטמפרטורה שלו בקלווין, ולכן $\\beta = 1/T$: בערך $3400 \\times 10^{-6}$ לקלווין בטמפרטורת החדר, אותו ערך בכל גז. זה הנושא של [[term:ideal-gas-law|משוואת הגז האידאלי]].",
        },
      ],
    },
    {
      title: { en: "Why things expand", he: "למה דברים מתפשטים" },
      blocks: [
        {
          en: "The atoms of a solid sit at a distance from their neighbours where attraction and repulsion balance, and they vibrate about that distance. The balance is lopsided. Pushing two atoms closer together meets a resistance that rises steeply; pulling them apart meets one that rises gently. When the solid is warmed the atoms vibrate more widely, and because of the lopsidedness they swing further out than in. Their average distance grows, and with it the whole body.",
          he: "האטומים של מוצק יושבים במרחק משכניהם שבו המשיכה והדחייה מתאזנות, ומתנודדים סביב המרחק הזה. האיזון אינו סימטרי. כשדוחפים שני אטומים זה אל זה פוגשים התנגדות שעולה בתלילות; כשמרחיקים אותם פוגשים התנגדות שעולה במתינות. כשהמוצק מתחמם האטומים מתנודדים בתנופה רחבה יותר, ובגלל חוסר הסימטריה הם נעים החוצה יותר מאשר פנימה. המרחק הממוצע שלהם גדל, ואיתו הגוף כולו.",
        },
        {
          en: "If the forces were perfectly symmetrical, like an ideal spring, the vibration would grow with temperature and the average distance would not move: there would be no thermal expansion. Materials with strong bonds, such as diamond and tungsten, expand little, and materials with weak bonds, such as lead and plastics, expand a lot.",
          he: "אילו היו הכוחות סימטריים לגמרי, כמו קפיץ אידאלי, התנודה הייתה גדלה עם הטמפרטורה והמרחק הממוצע לא היה זז: לא הייתה התפשטות תרמית. חומרים שהקשרים בהם חזקים, כמו יהלום וטונגסטן, מתפשטים מעט, וחומרים שהקשרים בהם חלשים, כמו עופרת ופלסטיק, מתפשטים הרבה.",
        },
      ],
    },
    {
      title: { en: "Water, the exception", he: "המים, היוצא מן הכלל" },
      blocks: [
        {
          en: "Water between 0 °C and 4 °C does the opposite: it shrinks when it is warmed. It is densest at 3.98 °C, and from there it expands whichever way the temperature goes. In ice each molecule is held by hydrogen bonds in an open framework with a lot of empty space. Some of that open structure survives in cold liquid water, and as it breaks down with rising temperature the molecules pack closer. Above 4 °C the ordinary expansion wins.",
          he: "מים בין ⁦0 °C⁩ ל־⁦4 °C⁩ עושים את ההפך: הם מתכווצים כשמחממים אותם. הצפיפות שלהם היא הגדולה ביותר ב־⁦3.98 °C⁩, ומשם הם מתפשטים לכל כיוון שהטמפרטורה תלך. בקרח כל מולקולה מוחזקת בקשרי מימן בתוך שלד פתוח שיש בו הרבה מקום ריק. חלק מהמבנה הפתוח הזה שורד במים נוזליים קרים, וכשהוא מתפרק עם עליית הטמפרטורה המולקולות נארזות קרוב יותר. מעל ⁦4 °C⁩ ההתפשטות הרגילה גוברת.",
        },
        {
          scene: "WaterDensityScene",
          caption: {
            en: "The density of water has a maximum at 3.98 °C. In the tinted band below it, warming makes water denser, so it shrinks. Above it water expands like any other liquid, slowly at first. The second view shows the whole range from 0 °C to 40 °C.",
            he: "לצפיפות המים יש מקסימום ב־⁦3.98 °C⁩. ברצועה המוצללת שמתחת לטמפרטורה הזאת החימום עושה את המים צפופים יותר, כלומר הם מתכווצים. מעליה המים מתפשטים כמו כל נוזל אחר, בתחילה לאט. התצוגה השנייה מראה את כל הטווח מ־⁦0 °C⁩ עד ⁦40 °C⁩.",
          },
        },
        {
          en: "The effect is small, three parts in ten thousand over the first ten degrees, but it shapes every lake in a cold climate. In autumn the surface water cools, becomes denser and sinks, until the whole lake is at 4 °C. Water that cools further is lighter and stays on top, and the ice forms there. The deep water of a lake that is deep enough stays near 4 °C all winter. Sea water behaves differently: the salt moves the density maximum to a lower temperature, and cold sea water goes on sinking.",
          he: "האפקט קטן, שלושה חלקים מעשרת אלפים בעשר המעלות הראשונות, אבל הוא מעצב כל אגם באקלים קר. בסתיו המים שעל פני האגם מתקררים, נעשים צפופים יותר ושוקעים, עד שכל האגם ב־⁦4 °C⁩. מים שמתקררים עוד קלים יותר ונשארים למעלה, ושם נוצר הקרח. המים העמוקים של אגם עמוק מספיק נשארים קרוב ל־⁦4 °C⁩ כל החורף. מי ים מתנהגים אחרת: המלח מזיז את מקסימום הצפיפות לטמפרטורה נמוכה יותר, ומי ים קרים ממשיכים לשקוע.",
        },
        {
          en: "Freezing is a separate matter and a much larger one. Ice at 0 °C has a density of 917 kg/m³, so water expands by 9% when it freezes. That is why ice floats and why a frozen pipe bursts.",
          he: "הקיפאון הוא עניין נפרד, וגדול הרבה יותר. לקרח ב־⁦0 °C⁩ יש צפיפות של ⁦917 kg/m³⁩, ולכן מים מתפשטים ב־9% כשהם קופאים. בגלל זה קרח צף, ובגלל זה צינור קפוא מתפוצץ.",
        },
        {
          en: "Water is not the only exception. Zirconium tungstate shrinks steadily when warmed all the way from 0.3 K to 1050 K, and some alloys and glass-ceramics are made to have almost no expansion at all.",
          he: "המים אינם היוצא מן הכלל היחיד. צירקוניום טונגסטט מתכווץ בהתמדה כשמחממים אותו כל הדרך מ־⁦0.3 K⁩ עד ⁦1050 K⁩, ויש סגסוגות וקרמיקות זכוכית שמייצרים כך שכמעט לא יתפשטו כלל.",
        },
      ],
    },
    {
      title: { en: "Living with it, and using it", he: "לחיות איתה ולהשתמש בה" },
      blocks: [
        { heading: { en: "Leaving room", he: "להשאיר מקום" } },
        {
          en: "A body that is prevented from expanding pushes against whatever holds it, and the forces are large: a steel rail held at fixed length is compressed by about 2.4 megapascals for every kelvin of warming, which makes 120 megapascals for 50 K. Bridges are therefore built with expansion joints, long pipes with loops, and overhead power lines with slack, which is why they hang low on a hot day. Long welded rails have no gaps, and in extreme heat they can buckle sideways and derail a train.",
          he: "גוף שמונעים ממנו להתפשט לוחץ על מה שמחזיק אותו, והכוחות גדולים: פס פלדה שמוחזק באורך קבוע נדחס בכ־2.4 מגה־פסקל לכל קלווין של חימום, ואלה 120 מגה־פסקל ל־⁦50 K⁩. לכן בונים גשרים עם תפרי התפשטות, צינורות ארוכים עם לולאות, וקווי מתח עיליים עם רפיון, ולכן הם תלויים נמוך ביום חם. במסילות ארוכות מרותכות אין רווחים, ובחום קיצוני הן יכולות להתעקם הצידה ולהוריד רכבת מהפסים.",
        },
        {
          en: "Uneven heating does the same inside a single object. Pour boiling water into a thick glass and the inside expands before the outside has warmed, and the glass may crack. Laboratory glass is borosilicate, which expands less than half as much as ordinary glass.",
          he: "חימום לא אחיד עושה אותו דבר בתוך עצם יחיד. מזגו מים רותחים לכוס עבה, והצד הפנימי מתפשט לפני שהחיצוני התחמם, והכוס עלולה להיסדק. זכוכית מעבדה היא בורוסיליקט, שמתפשטת פחות מחצי מזכוכית רגילה.",
        },
        { heading: { en: "Two metals, one strip", he: "שתי מתכות, רצועה אחת" } },
        {
          en: "Join a strip of brass to a strip of steel along their length and warm the pair. Brass expands more, so the strip has to bend, with the brass on the outside of the curve. Such a *bimetallic strip* turns a temperature change into a movement, and it is the working part of many thermostats and dial thermometers. Its invention is generally credited to the English clockmaker John Harrison, who made one for his third sea clock, finished in 1759, so that the clock would keep its rate as the temperature changed.",
          he: "חברו רצועת פליז לרצועת פלדה לכל אורכן וחממו את הזוג. הפליז מתפשט יותר, ולכן הרצועה חייבת להתכופף, כשהפליז בצד החיצוני של העיקול. *רצועה דו־מתכתית* כזאת הופכת שינוי טמפרטורה לתנועה, והיא החלק הפועל בתרמוסטטים רבים ובמדי־חום עם מחוג. את ההמצאה מייחסים בדרך כלל לשען האנגלי ג׳ון הריסון, שעשה רצועה כזאת לשעון הימי השלישי שלו, שהושלם ב־1759, כדי שהשעון ישמור על הקצב שלו כשהטמפרטורה משתנה.",
        },
        { heading: { en: "Cancelling it", he: "לבטל אותה" } },
        {
          en: "A pendulum clock runs slow in summer because its rod grows longer. Around 1726 Harrison built a pendulum of alternating steel and brass rods, arranged so that the brass rods lift the bob by as much as the steel rods lower it. In 1895 the Swiss physicist Charles Édouard Guillaume found a better answer: an alloy of iron with 36% nickel whose coefficient is about $1.2 \\times 10^{-6}$ per kelvin, a tenth of that of steel. He called it Invar, for invariable, and received the Nobel Prize in Physics for it in 1920.",
          he: "שעון מטוטלת מפגר בקיץ כי המוט שלו מתארך. בסביבות 1726 בנה הריסון מטוטלת ממוטות פלדה ופליז לסירוגין, שמסודרים כך שמוטות הפליז מרימים את המשקולת בדיוק כפי שמוטות הפלדה מורידים אותה. ב־1895 מצא הפיזיקאי השווייצרי שארל אדואר גיום תשובה טובה יותר: סגסוגת של ברזל עם 36% ניקל, שהמקדם שלה הוא בערך $1.2 \\times 10^{-6}$ לקלווין, עשירית מזה של פלדה. הוא קרא לה אינוואר, מהמילה invariable, ״בלתי משתנה״, וקיבל עליה את פרס נובל בפיזיקה ב־1920.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta L = \\alpha\\,L\\,\\Delta T",
      text: {
        en: "Change of length of a solid. α is the coefficient of linear expansion, in 1/K. A 25 m steel rail warmed by 50 K grows by 12 × 10⁻⁶ × 25 × 50 = 0.015 m.",
        he: "השינוי באורך של מוצק. α הוא מקדם ההתפשטות האורכית, ב־⁦1/K⁩. פס פלדה של ⁦25 m⁩ שמתחמם ב־⁦50 K⁩ גדל ב־⁦12 × 10⁻⁶ × 25 × 50 = 0.015 m⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\Delta V = \\beta\\,V\\,\\Delta T, \\qquad \\beta = 3\\alpha",
      text: {
        en: "Change of volume. β is the coefficient of volume expansion. For a solid that expands alike in all directions it is three times α; for a liquid it is the only coefficient there is.",
        he: "השינוי בנפח. β הוא מקדם ההתפשטות הנפחית. במוצק שמתפשט באופן שווה בכל הכיוונים הוא פי שלושה מ־α; בנוזל הוא המקדם היחיד שיש.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\frac{\\Delta h}{\\Delta T} = \\frac{V\\,(\\beta_{\\text{liquid}} - \\beta_{\\text{glass}})}{A}",
      text: {
        en: "How far the thread of a liquid thermometer moves per kelvin: bulb volume V times the difference between the coefficients of liquid and glass, divided by the cross-section A of the bore.",
        he: "כמה זז החוט של מד־חום נוזלי לכל קלווין: נפח הגולה V כפול ההפרש בין המקדמים של הנוזל ושל הזכוכית, חלקי שטח החתך A של הנים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\beta = \\frac{1}{T}",
      text: {
        en: "An ideal gas at constant pressure, with T in kelvin: at 293 K every gas expands by 1/293 of its volume per kelvin.",
        he: "גז אידאלי בלחץ קבוע, כאשר T בקלווין: ב־⁦293 K⁩ כל גז מתפשט ב־⁦1/293⁩ מהנפח שלו לכל קלווין.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\sigma = E\\,\\alpha\\,\\Delta T",
      text: {
        en: "Stress in a rod that is held at fixed length while its temperature changes by ΔT. E is the stiffness of the material (Young's modulus), about 200 GPa for steel.",
        he: "המאמץ במוט שמוחזק באורך קבוע כשהטמפרטורה שלו משתנה ב־ΔT. ‏E היא הקשיחות של החומר (מודול יאנג), בערך ⁦200 GPa⁩ בפלדה.",
      },
    },
    {
      tex: "\\beta = -\\frac{1}{\\rho}\\,\\frac{d\\rho}{dT}",
      text: {
        en: "The volume coefficient read from a curve of density ρ against temperature. Where the density rises with temperature, as for water below 3.98 °C, β is negative.",
        he: "המקדם הנפחי, כפי שקוראים אותו מעקומה של צפיפות ρ לעומת הטמפרטורה. היכן שהצפיפות עולה עם הטמפרטורה, כמו במים מתחת ל־⁦3.98 °C⁩, ‏β שלילי.",
      },
    },
  ],
  table: {
    title: {
      en: "Coefficients of thermal expansion near 20 °C",
      he: "מקדמי התפשטות תרמית קרוב ל־⁦20 °C⁩",
    },
    intro: {
      en: "In millionths per kelvin. The values are typical: alloys, glasses and concrete vary with composition. The last column is the growth of a 10 m length, or of one litre, for a rise of 10 K.",
      he: "במיליוניות לקלווין. הערכים אופייניים: סגסוגות, סוגי זכוכית ובטון משתנים לפי ההרכב. העמודה האחרונה היא הגדילה של אורך של ⁦10 m⁩, או של ליטר אחד, בעלייה של ⁦10 K⁩.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Linear α, 10⁻⁶/K", he: "אורכי α, ‏⁦10⁻⁶/K⁩" },
      { en: "Volume β, 10⁻⁶/K", he: "נפחי β, ‏⁦10⁻⁶/K⁩" },
      { en: "Growth for 10 K", he: "גדילה ל־⁦10 K⁩" },
    ],
    rows: [
      [{ en: "Fused quartz", he: "קוורץ מותך" }, "0.59", "1.8", { en: "0.06 mm in 10 m", he: "⁦0.06 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Diamond", he: "יהלום" }, "1", "3", { en: "0.1 mm in 10 m", he: "⁦0.1 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Invar", he: "אינוואר" }, "1.2", "3.6", { en: "0.12 mm in 10 m", he: "⁦0.12 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Borosilicate glass", he: "זכוכית בורוסיליקט" }, "3.3", "9.9", { en: "0.33 mm in 10 m", he: "⁦0.33 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Tungsten", he: "טונגסטן" }, "4.5", "13.5", { en: "0.45 mm in 10 m", he: "⁦0.45 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Ordinary glass", he: "זכוכית רגילה" }, "8.5", "25.5", { en: "0.85 mm in 10 m", he: "⁦0.85 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Iron", he: "ברזל" }, "11.8", "35.4", { en: "1.2 mm in 10 m", he: "⁦1.2 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Steel", he: "פלדה" }, "12", "36", { en: "1.2 mm in 10 m", he: "⁦1.2 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Concrete", he: "בטון" }, "12", "36", { en: "1.2 mm in 10 m", he: "⁦1.2 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Gold", he: "זהב" }, "14", "42", { en: "1.4 mm in 10 m", he: "⁦1.4 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Copper", he: "נחושת" }, "17", "51", { en: "1.7 mm in 10 m", he: "⁦1.7 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Brass", he: "פליז" }, "19", "57", { en: "1.9 mm in 10 m", he: "⁦1.9 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Aluminium", he: "אלומיניום" }, "23.1", "69", { en: "2.3 mm in 10 m", he: "⁦2.3 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Lead", he: "עופרת" }, "29", "87", { en: "2.9 mm in 10 m", he: "⁦2.9 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Ice", he: "קרח" }, "51", "–", { en: "5.1 mm in 10 m", he: "⁦5.1 mm⁩ ב־⁦10 m⁩" }],
      [{ en: "Mercury", he: "כספית" }, "–", "181", { en: "1.8 mL in a litre", he: "⁦1.8 mL⁩ בליטר" }],
      [{ en: "Water at 20 °C", he: "מים ב־⁦20 °C⁩" }, "–", "207", { en: "2.1 mL in a litre", he: "⁦2.1 mL⁩ בליטר" }],
      [{ en: "Petrol", he: "בנזין" }, "–", "950", { en: "9.5 mL in a litre", he: "⁦9.5 mL⁩ בליטר" }],
      [{ en: "Ethanol", he: "אתנול" }, "–", "1090", { en: "10.9 mL in a litre", he: "⁦10.9 mL⁩ בליטר" }],
      [{ en: "Any ideal gas, at constant pressure", he: "כל גז אידאלי, בלחץ קבוע" }, "–", "3410", { en: "34 mL in a litre", he: "⁦34 mL⁩ בליטר" }],
    ],
  },
  timeline: [
    {
      year: { en: "About 1726", he: "בסביבות 1726" },
      title: { en: "A pendulum that keeps its length", he: "מטוטלת ששומרת על אורכה" },
      text: {
        en: "The English clockmaker John Harrison builds the gridiron pendulum, in which rods of brass and steel cancel each other's expansion.",
        he: "השען האנגלי ג׳ון הריסון בונה את מטוטלת הסורג, שבה מוטות פליז ופלדה מבטלים זה את ההתפשטות של זה.",
      },
    },
    {
      year: "1759",
      title: { en: "The bimetallic strip", he: "הרצועה הדו־מתכתית" },
      text: {
        en: "Harrison's third sea clock, H3, contains a strip of brass and steel joined together that bends with temperature. It is the earliest one that survives.",
        he: "בשעון הימי השלישי של הריסון, H3, יש רצועה של פליז ופלדה מחוברים יחד, שמתכופפת עם הטמפרטורה. זו הקדומה ביותר ששרדה.",
      },
    },
    {
      year: "1802",
      title: { en: "All gases expand alike", he: "כל הגזים מתפשטים במידה שווה" },
      text: {
        en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] in Paris, and John Dalton in Manchester shortly before him, show that different gases expand by the same fraction for the same rise in temperature. Gay-Lussac credits unpublished work by [[person:jacques-charles|Jacques Charles]] from fifteen years before.",
        he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] בפריז, וזמן קצר לפניו ג׳ון דלטון במנצ׳סטר, מראים שגזים שונים מתפשטים באותו חלק באותה עליית טמפרטורה. גה־ליסאק מזכיר עבודה שלא פורסמה של [[person:jacques-charles|ז׳אק שארל]] מחמש־עשרה שנים קודם לכן.",
      },
    },
    {
      year: "1895",
      title: { en: "Invar", he: "אינוואר" },
      text: {
        en: "Charles Édouard Guillaume discovers that an alloy of iron with 36% nickel hardly expands at all.",
        he: "שארל אדואר גיום מגלה שסגסוגת של ברזל עם 36% ניקל כמעט אינה מתפשטת כלל.",
      },
    },
    {
      year: "1920",
      title: { en: "A Nobel Prize for an alloy", he: "פרס נובל על סגסוגת" },
      text: {
        en: "Guillaume receives the Nobel Prize in Physics for the discovery, which had made more precise instruments possible.",
        he: "גיום מקבל את פרס נובל בפיזיקה על התגלית, שאפשרה מכשירים מדויקים יותר.",
      },
    },
    {
      year: "2001",
      title: { en: "The density of water, to six digits", he: "צפיפות המים, בשש ספרות" },
      text: {
        en: "M. Tanaka and four colleagues publish the recommended table of the density of water in *Metrologia*: the maximum is 999.975 kg/m³ at 3.983 °C.",
        he: "מ׳ טנקה וארבעה עמיתים מפרסמים ב־*Metrologia* את הטבלה המומלצת של צפיפות המים: המקסימום הוא ⁦999.975 kg/m³⁩ ב־⁦3.983 °C⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is thermal expansion in simple terms?", he: "מהי התפשטות תרמית במילים פשוטות?" },
      answer: {
        en: "Things get slightly bigger when they get warmer and slightly smaller when they get colder. A metre of steel grows by about a hundredth of a millimetre for each degree.",
        he: "דברים נעשים מעט גדולים יותר כשהם מתחממים ומעט קטנים יותר כשהם מתקררים. מטר של פלדה גדל בערך במאית המילימטר לכל מעלה.",
      },
    },
    {
      question: { en: "Why do solids expand when heated?", he: "למה מוצקים מתפשטים כשמחממים אותם?" },
      answer: {
        en: "Their atoms vibrate more widely, and the forces between atoms resist squeezing more strongly than stretching. So the atoms swing further apart than together, and their average distance grows.",
        he: "האטומים שלהם מתנודדים בתנופה רחבה יותר, והכוחות בין אטומים מתנגדים לדחיסה חזק יותר מאשר למתיחה. לכן האטומים מתרחקים זה מזה יותר משהם מתקרבים, והמרחק הממוצע ביניהם גדל.",
      },
    },
    {
      question: { en: "Does a hole get bigger or smaller when the metal around it is heated?", he: "האם חור גדל או קטן כשמחממים את המתכת שסביבו?" },
      answer: {
        en: "Bigger. Every distance in the metal grows by the same fraction, the width of the hole included. The hole expands exactly as a plug of the same metal would.",
        he: "גדל. כל מרחק במתכת גדל באותו חלק, וגם רוחב החור. החור מתפשט בדיוק כמו פקק מאותה מתכת.",
      },
    },
    {
      question: { en: "Why does water expand when it cools below 4 °C?", he: "למה מים מתפשטים כשהם מתקררים מתחת ל־⁦4 °C⁩?" },
      answer: {
        en: "Cold water keeps part of the open, ice-like arrangement of its molecules, which takes up extra room. Cooling builds up more of that arrangement, and below 3.98 °C this outweighs the ordinary shrinking.",
        he: "מים קרים שומרים חלק מהסידור הפתוח של המולקולות, שדומה לקרח ותופס מקום נוסף. הקירור בונה עוד מהסידור הזה, ומתחת ל־⁦3.98 °C⁩ זה גובר על ההתכווצות הרגילה.",
      },
    },
    {
      question: { en: "What is the difference between linear and volume expansion?", he: "מה ההבדל בין התפשטות אורכית לנפחית?" },
      answer: {
        en: "Linear expansion is the growth of a length, with coefficient $\\alpha$; volume expansion is the growth of a volume, with coefficient $\\beta$. For a solid that expands alike in all directions, $\\beta = 3\\alpha$.",
        he: "התפשטות אורכית היא הגדילה של אורך, עם מקדם $\\alpha$; התפשטות נפחית היא הגדילה של נפח, עם מקדם $\\beta$. במוצק שמתפשט באופן שווה בכל הכיוונים, $\\beta = 3\\alpha$.",
      },
    },
  ],
  related: [
    "temperature",
    "thermometer",
    "ideal-gas-law",
    "thermal-equilibrium",
    "kelvin-scale",
    "convection",
    "phase-transition",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermal_expansion",
      label: {
        en: "Thermal expansion: coefficients at 20 °C, examples and applications",
        he: "התפשטות תרמית: מקדמים ב־⁦20 °C⁩, דוגמאות ושימושים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Properties_of_water",
      label: {
        en: "Properties of water: the density maximum, lakes in winter, sea water and ice",
        he: "תכונות המים: מקסימום הצפיפות, אגמים בחורף, מי ים וקרח",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://pythonhosted.org/chempy/_modules/chempy/water_density_tanaka_2001.html",
      label: {
        en: "The density formula of Tanaka and others (Metrologia 38, 301, 2001), as used in the figure",
        he: "נוסחת הצפיפות של טנקה ואחרים (Metrologia 38, 301, 2001), כפי שהיא משמשת באיור",
      },
      publisher: "ChemPy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bimetallic_strip",
      label: { en: "The bimetallic strip and John Harrison's H3", he: "הרצועה הדו־מתכתית והשעון H3 של ג׳ון הריסון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gridiron_pendulum",
      label: { en: "The gridiron pendulum", he: "מטוטלת הסורג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Invar",
      label: { en: "Invar and Charles Édouard Guillaume", he: "אינוואר ושארל אדואר גיום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Negative_thermal_expansion",
      label: {
        en: "Materials that shrink when warmed, zirconium tungstate among them",
        he: "חומרים שמתכווצים בחימום, ובהם צירקוניום טונגסטט",
      },
      publisher: "Wikipedia",
    },
  ],
};
