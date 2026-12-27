import type { TermArticle } from "./types";

export const isothermalProcess: TermArticle = {
  seo: {
    title: { en: "Isothermal Process: What It Means, Work and Heat, Examples", he: "תהליך איזותרמי: הסבר, עבודה וחום, דוגמאות" },
    description: {
      en: "An isothermal process happens at constant temperature: heat flows in or out exactly as fast as work is done. The work of a gas, a figure, and examples.",
      he: "תהליך איזותרמי מתרחש בטמפרטורה קבועה: חום נכנס או יוצא בדיוק בקצב שבו נעשית עבודה. העבודה של גז, איור ודוגמאות.",
    },
  },
  definition: [
    {
      en: "An isothermal process is a change during which the [[term:temperature|temperature]] stays the same. That does not mean that no heat flows. Usually heat has to flow all the time, in or out, to keep the temperature from changing.",
      he: "תהליך איזותרמי הוא שינוי שבמהלכו [[term:temperature|הטמפרטורה]] נשארת קבועה. אין פירוש הדבר שחום אינו זורם. בדרך כלל חום צריך לזרום כל הזמן, פנימה או החוצה, כדי שהטמפרטורה לא תשתנה.",
    },
    {
      en: "Think of a gas in a metal cylinder that stands in a large tub of water. Let it push the piston out, and it does [[term:work-thermodynamic|work]] and begins to cool. As soon as it is a trace colder than the water, heat flows in and makes up the loss. If the piston moves slowly enough, the gas never gets noticeably colder. The tub plays the part of a [[term:heat-reservoir|heat reservoir]]: something so large that it can give or take heat without changing its own temperature.",
      he: "חשבו על גז בגליל מתכת שעומד בגיגית גדולה של מים. תנו לו לדחוף את הבוכנה החוצה, והוא עושה [[term:work-thermodynamic|עבודה]] ומתחיל להתקרר. ברגע שהוא קר אפילו במקצת מהמים, חום זורם פנימה ומשלים את החסר. אם הבוכנה נעה לאט מספיק, הגז לעולם אינו מתקרר באופן ניכר. הגיגית ממלאת את התפקיד של [[term:heat-reservoir|מאגר חום]]: משהו גדול כל כך שהוא יכול לתת או לקלוט חום בלי לשנות את הטמפרטורה שלו.",
    },
    {
      scene: "IsothermDoublingsScene",
      caption: {
        en: "A gas expands at constant temperature. The path is a hyperbola: twice the volume, half the pressure. The area under it is the work, cut here at every doubling of the volume. Every complete strip has the same area, so every doubling yields the same work.",
        he: "גז מתפשט בטמפרטורה קבועה. המסלול הוא היפרבולה: פי שניים נפח, חצי מהלחץ. השטח שמתחתיו הוא העבודה, וכאן הוא נחתך בכל הכפלה של הנפח. לכל הרצועות השלמות אותו שטח, ולכן כל הכפלה נותנת אותה עבודה.",
      },
    },
    {
      en: "For an ideal gas the energy account is as simple as it can be. Its [[term:internal-energy|internal energy]] depends on temperature alone, so here it does not change, and the heat that comes in equals the work that goes out. One mole at 300 K that expands from 10 to 25 litres takes in 2286 J of heat and does 2286 J of work.",
      he: "בגז אידאלי חשבון האנרגיה פשוט ככל האפשר. [[term:internal-energy|האנרגיה הפנימית]] שלו תלויה בטמפרטורה בלבד, ולכן כאן היא אינה משתנה, והחום שנכנס שווה לעבודה שיוצאת. מול אחד ב־⁦300 K⁩ שמתפשט מ־10 ל־25 ליטר קולט ⁦2286 J⁩ של חום ועושה ⁦2286 J⁩ של עבודה.",
    },
    {
      en: "The word is made of the Greek *isos*, equal, and *thermē*, heat. A curve of constant temperature on a diagram is called an isotherm, like the line that joins places of equal temperature on a weather map.",
      he: "המילה מורכבת מהמילים היווניות *isos*, שווה, ו־*thermē*, חום. עקומה של טמפרטורה קבועה בדיאגרמה נקראת איזותרמה, כמו הקו שמחבר מקומות בעלי אותה טמפרטורה במפת מזג האוויר.",
    },
  ],
  sections: [
    {
      title: { en: "Pressure, volume and work", he: "לחץ, נפח ועבודה" },
      blocks: [
        {
          en: "In the [[term:ideal-gas-law|ideal gas law]] $PV = nRT$ everything on one side is now constant, so the product $PV$ is constant. Halve the volume and the pressure doubles. This is [[term:boyles-law|Boyle's law]], and an isothermal process is the condition under which it holds. [[person:robert-boyle|Robert Boyle]] trapped air in a bent glass tube and squeezed it by pouring in mercury. Glass and mercury kept the air at the temperature of the room.",
          he: "ב[[term:ideal-gas-law|חוק הגז האידאלי]] $PV = nRT$ כל מה שבאגף אחד קבוע עכשיו, ולכן המכפלה $PV$ קבועה. הקטינו את הנפח לחצי, והלחץ מוכפל. זה [[term:boyles-law|חוק בויל]], ותהליך איזותרמי הוא התנאי שבו הוא מתקיים. [[person:robert-boyle|רוברט בויל]] כלא אוויר בצינור זכוכית כפוף ודחס אותו במזיגת כספית. הזכוכית והכספית שמרו על האוויר בטמפרטורת החדר.",
        },
        {
          en: "The pressure falls as the gas expands, so the work is not a rectangle. It is the area under the curve, and it follows an unusual rule: only the *ratio* of the volumes matters. Going from 10 to 20 litres gives 1729 J per mole at 300 K. Going from 20 to 40 litres gives 1729 J again. The second step is twice as wide, and the gas pushes half as hard. The function that grows by equal amounts when its argument is multiplied by equal factors is the logarithm, and that is why the work contains one: $W = nRT\\ln(V_2/V_1)$. The page on [[/thermodynamics/isothermal-and-adiabatic-processes|isothermal and adiabatic processes]] derives it.",
          he: "הלחץ יורד ככל שהגז מתפשט, ולכן העבודה אינה מלבן. היא השטח שמתחת לעקומה, ויש לה כלל לא שגרתי: רק *היחס* בין הנפחים קובע. מעבר מ־10 ל־20 ליטר נותן ⁦1729 J⁩ למול ב־⁦300 K⁩. מעבר מ־20 ל־40 ליטר נותן שוב ⁦1729 J⁩. הצעד השני רחב פי שניים, והגז דוחף בחצי מהעוצמה. הפונקציה שגדלה בכמויות שוות כשכופלים את המשתנה שלה בגורמים שווים היא הלוגריתם, ולכן הוא מופיע בעבודה: $W = nRT\\ln(V_2/V_1)$. העמוד על [[/thermodynamics/isothermal-and-adiabatic-processes|תהליכים איזותרמיים ואדיאבטיים]] גוזר אותה.",
        },
        {
          en: "In the other direction the same amounts change sign. To squeeze the gas back you put in 1729 J per halving, and the same amount flows out as heat. This is why slowly filled gas bottles do not get very hot, although a good deal of work goes into them.",
          he: "בכיוון ההפוך אותן כמויות מחליפות סימן. כדי לדחוס את הגז בחזרה משקיעים ⁦1729 J⁩ על כל הקטנה לחצי, ואותה כמות זורמת החוצה כחום. לכן מכלי גז שממלאים לאט אינם מתחממים מאוד, אף שמושקעת בהם לא מעט עבודה.",
        },
      ],
    },
    {
      title: { en: "Isothermal or adiabatic: a question of time", he: "איזותרמי או אדיאבטי: שאלה של זמן" },
      blocks: [
        {
          en: "The opposite limit is the [[term:adiabatic-process|adiabatic process]], in which no heat crosses the walls and the temperature takes the whole effect of the work. Which of the two a real change resembles depends on how fast it is. Heat needs time to pass through a wall. Squeeze faster than it can leave and the gas heats up; squeeze more slowly and it stays at the temperature of its surroundings.",
          he: "הגבול ההפוך הוא [[term:adiabatic-process|התהליך האדיאבטי]], שבו שום חום אינו חוצה את הדפנות, והטמפרטורה סופגת את מלוא ההשפעה של העבודה. לאיזה מהשניים דומה שינוי אמיתי, זה תלוי במהירות שלו. חום צריך זמן כדי לעבור דרך דופן. דחסו מהר יותר משהוא מספיק לצאת, והגז מתחמם; דחסו לאט יותר, והוא נשאר בטמפרטורה של סביבתו.",
        },
        {
          scene: "IsothermalVsAdiabaticScene",
          caption: {
            en: "Two ways to squeeze the same gas to the same volume. On the isothermal path all the work leaves as heat. On the adiabatic path it stays, so the gas is hotter, the pressure is higher and the squeeze costs more work, which is the area under the curve.",
            he: "שתי דרכים לדחוס אותו גז לאותו נפח. במסלול האיזותרמי כל העבודה יוצאת כחום. במסלול האדיאבטי היא נשארת, ולכן הגז חם יותר, הלחץ גבוה יותר והדחיסה עולה יותר עבודה, שהיא השטח שמתחת לעקומה.",
          },
        },
        {
          en: "The isothermal way is the cheapest way to compress a gas from a given temperature with the surroundings at that temperature. To press air to a tenth of its volume costs 5743 J per mole if the heat is let out as it forms, and 9428 J if it is kept in. Large compressors come closer to the cheap curve by working in stages and cooling the air between them.",
          he: "הדרך האיזותרמית היא הזולה ביותר לדחוס גז מטמפרטורה נתונה, כשהסביבה באותה טמפרטורה. דחיסת אוויר לעשירית מנפחו עולה ⁦5743 J⁩ למול אם נותנים לחום לצאת בזמן שהוא נוצר, ו־⁦9428 J⁩ אם הוא נשאר בפנים. מדחסים גדולים מתקרבים לעקומה הזולה בכך שהם עובדים בשלבים ומקררים את האוויר ביניהם.",
        },
      ],
    },
    {
      title: { en: "All the heat becomes work: is that allowed?", he: "כל החום נעשה עבודה: זה מותר?" },
      blocks: [
        {
          en: "In an isothermal expansion of an ideal gas every joule of heat turns into a joule of work. This looks like a breach of the [[term:second-law-of-thermodynamics|second law]], which says that no engine can turn all its heat into work. There is no conflict, because this is not an engine. The gas ends up expanded, and to do the same again it must first be brought back. If it is squeezed back at the same temperature, that costs all the work it gave.",
          he: "בהתפשטות איזותרמית של גז אידאלי כל ג׳אול של חום הופך לג׳אול של עבודה. זה נראה כמו הפרה של [[term:second-law-of-thermodynamics|החוק השני]], שאומר ששום מנוע אינו יכול להפוך את כל החום שלו לעבודה. אין כאן סתירה, כי זה אינו מנוע. הגז מסיים כשהוא מפושט, וכדי לעשות זאת שוב צריך קודם להחזיר אותו. אם דוחסים אותו בחזרה באותה טמפרטורה, זה עולה את כל העבודה שנתן.",
        },
        {
          en: "The way out is to squeeze it at a lower temperature, where the pressure is lower. This is the idea of the [[term:carnot-cycle|Carnot cycle]]: an isothermal expansion while hot, an isothermal compression while cold, and two adiabatic steps in between. The cost is that some heat must be handed to the cold reservoir. [[person:sadi-carnot|Sadi Carnot]] described it in 1824, and [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]] works it out.",
          he: "המוצא הוא לדחוס אותו בטמפרטורה נמוכה יותר, שבה הלחץ נמוך יותר. זה הרעיון של [[term:carnot-cycle|מחזור קרנו]]: התפשטות איזותרמית בחום, דחיסה איזותרמית בקור, ושני שלבים אדיאבטיים ביניהן. המחיר הוא שחלק מהחום חייב לעבור למאגר הקר. [[person:sadi-carnot|סאדי קרנו]] תיאר אותו ב־1824, והעמוד על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]] מחשב אותו.",
        },
      ],
    },
    {
      title: { en: "Not only gases", he: "לא רק גזים" },
      blocks: [
        {
          en: "Ice that melts in a glass and water that boils in a pan are isothermal too, at constant pressure. Heat goes in and the temperature stands still, but for another reason: the heat goes into the change of [[term:phase|phase]] and the internal energy rises. So the rule $\\Delta U = 0$ belongs to ideal gases and not to isothermal processes in general.",
          he: "גם קרח שנמס בכוס ומים שרותחים בסיר הם איזותרמיים, בלחץ קבוע. חום נכנס והטמפרטורה עומדת במקומה, אבל מסיבה אחרת: החום הולך למעבר ה[[term:phase|פאזה]], והאנרגיה הפנימית עולה. לכן הכלל $\\Delta U = 0$ שייך לגזים אידאליים ולא לתהליכים איזותרמיים בכלל.",
        },
        {
          en: "Real gases show both kinds of behaviour. In the 1860s [[person:thomas-andrews|Thomas Andrews]] in Belfast measured isotherms of carbon dioxide. When he compressed it at a low enough temperature the curve became flat at some pressure, while the gas turned into liquid, and then very steep. Above 31 °C the flat part was gone, and no pressure made the gas separate into two phases. That temperature marks the [[term:critical-point|critical point]].",
          he: "גזים אמיתיים מראים את שתי ההתנהגויות. בשנות ה־60 של המאה ה־19 מדד [[person:thomas-andrews|תומס אנדרוז]] בבלפסט איזותרמות של פחמן דו־חמצני. כשדחס אותו בטמפרטורה נמוכה מספיק העקומה נעשתה אופקית בלחץ מסוים, בזמן שהגז הפך לנוזל, ואחר כך תלולה מאוד. מעל ⁦31 °C⁩ הקטע האופקי נעלם, ושום לחץ לא גרם לגז להיפרד לשתי פאזות. הטמפרטורה הזאת מסמנת את [[term:critical-point|הנקודה הקריטית]].",
        },
        {
          en: "No real process is perfectly isothermal. For heat to flow there must be some difference of temperature, however small, and a smaller difference means a slower flow. The exact process is a limit, approached by going slowly. In the [[/play/gas-lab|Gas Lab]] you can hold the temperature of a gas fixed and move the piston yourself.",
          he: "שום תהליך אמיתי אינו איזותרמי באופן מושלם. כדי שחום יזרום חייב להיות הפרש טמפרטורות כלשהו, קטן ככל שיהיה, והפרש קטן יותר פירושו זרימה איטית יותר. התהליך המדויק הוא גבול שמתקרבים אליו כשהולכים לאט. ב[[/play/gas-lab|מעבדת הגז]] אפשר להחזיק את טמפרטורת הגז קבועה ולהזיז את הבוכנה בעצמכם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T = \\text{const} \\;\\Longrightarrow\\; P_1V_1 = P_2V_2",
      text: {
        en: "Boyle's law for a fixed amount of an ideal gas. Half the volume, twice the pressure.",
        he: "חוק בויל לכמות קבועה של גז אידאלי. חצי מהנפח, פי שניים לחץ.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "W = nRT\\,\\ln\\frac{V_2}{V_1} = nRT\\,\\ln\\frac{P_1}{P_2}",
      text: {
        en: "Work done by n moles of an ideal gas in a slow isothermal change. Positive for an expansion. Only the ratio counts, so the volumes may be in any unit; T must be in kelvin.",
        he: "העבודה שעושים n מולים של גז אידאלי בשינוי איזותרמי איטי. חיובית בהתפשטות. רק היחס קובע, ולכן הנפחים יכולים להיות בכל יחידה; T חייבת להיות בקלווין.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "\\Delta U = 0 \\;\\Longrightarrow\\; Q = W",
      text: {
        en: "The first law for an ideal gas at constant temperature. The heat that enters equals the work done. For a substance that melts, boils or is far from ideal, ΔU is not zero.",
        he: "החוק הראשון לגז אידאלי בטמפרטורה קבועה. החום שנכנס שווה לעבודה שנעשית. בחומר שניתך, רותח או רחוק מאידאלי, ΔU אינו אפס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\Delta S = \\frac{Q}{T} = nR\\,\\ln\\frac{V_2}{V_1}",
      text: {
        en: "Change of entropy of an ideal gas at constant temperature. One mole that doubles its volume gains 5.76 J/K. The reservoir loses the same amount if the process is reversible.",
        he: "שינוי האנטרופיה של גז אידאלי בטמפרטורה קבועה. מול אחד שמכפיל את נפחו מקבל ⁦5.76 J/K⁩. המאגר מאבד אותה כמות אם התהליך הפיך.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "What it costs to squeeze one mole of air at 300 K", he: "כמה עולה לדחוס מול אחד של אוויר ב־⁦300 K⁩" },
    intro: {
      en: "Worked out for an ideal gas with γ = 1.4 that starts at 300 K, or 27 °C. In the isothermal case the heat is let out as it forms. In the adiabatic case none gets out.",
      he: "מחושב לגז אידאלי עם ⁦γ = 1.4⁩ שמתחיל ב־⁦300 K⁩, שהם ⁦27 °C⁩. במקרה האיזותרמי נותנים לחום לצאת בזמן שהוא נוצר. במקרה האדיאבטי שום חום אינו יוצא.",
    },
    header: [
      { en: "Volume divided by", he: "הנפח מחולק ב־" },
      { en: "Work, isothermal", he: "עבודה, איזותרמי" },
      { en: "Work, adiabatic", he: "עבודה, אדיאבטי" },
      { en: "End temperature, adiabatic", he: "הטמפרטורה בסוף, אדיאבטי" },
    ],
    rows: [
      ["1.1", "238 J", "242 J", "312 K"],
      ["1.5", "1011 J", "1098 J", "353 K"],
      ["2", "1729 J", "1992 J", "396 K"],
      ["4", "3458 J", "4621 J", "522 K"],
      ["5", "4014 J", "5635 J", "571 K"],
      ["10", "5743 J", "9428 J", "754 K"],
    ],
  },
  timeline: [
    {
      year: "1662",
      title: { en: "Pressure times volume", he: "לחץ כפול נפח" },
      text: {
        en: "[[person:robert-boyle|Robert Boyle]] publishes measurements on trapped air that confirm a relation noticed by Richard Towneley and Henry Power: twice the pressure, half the volume.",
        he: "[[person:robert-boyle|רוברט בויל]] מפרסם מדידות של אוויר כלוא שמאשרות קשר שריצ׳רד טאונלי והנרי פאוור הבחינו בו: פי שניים לחץ, חצי מהנפח.",
      },
    },
    {
      year: "1679",
      title: { en: "Mariotte notices the temperature", he: "מריוט שם לב לטמפרטורה" },
      text: {
        en: "Edme Mariotte finds the same law independently in France. He also finds that the volume of air changes with temperature, so the law can hold only while the temperature stays put. In France it carries his name.",
        he: "אדם מריוט מוצא את אותו חוק בצרפת, באופן בלתי תלוי. הוא גם מגלה שנפח האוויר משתנה עם הטמפרטורה, ולכן החוק יכול להתקיים רק כל עוד הטמפרטורה אינה זזה. בצרפת החוק נושא את שמו.",
      },
    },
    {
      year: "1817",
      title: { en: "Isotherms on a map", he: "איזותרמות על מפה" },
      text: {
        en: "Alexander von Humboldt publishes a chart with lines that join places of equal average temperature and calls them isothermal lines. The word later passes to the curves of a gas.",
        he: "אלכסנדר פון הומבולדט מפרסם מפה עם קווים שמחברים מקומות בעלי אותה טמפרטורה ממוצעת, וקורא להם קווים איזותרמיים. מאוחר יותר המילה עוברת לעקומות של גז.",
      },
    },
    {
      year: "1824",
      title: { en: "Two isothermal steps", he: "שני שלבים איזותרמיים" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] builds his ideal engine from two steps at constant temperature and two without exchange of heat.",
        he: "[[person:sadi-carnot|סאדי קרנו]] בונה את המנוע האידאלי שלו משני שלבים בטמפרטורה קבועה ומשניים בלי חילופי חום.",
      },
    },
    {
      year: "1834",
      title: { en: "The hyperbola", he: "ההיפרבולה" },
      text: {
        en: "[[person:benoit-clapeyron|Benoît Clapeyron]] draws Carnot's engine as a closed figure of pressure against volume, with isotherms for two of its four sides.",
        he: "[[person:benoit-clapeyron|בנואה קלפרון]] משרטט את המנוע של קרנו כצורה סגורה של לחץ מול נפח, ששתיים מארבע צלעותיה הן איזותרמות.",
      },
    },
    {
      year: "1845",
      title: { en: "No change of energy", he: "בלי שינוי באנרגיה" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] lets compressed air burst into an empty vessel and finds no change of temperature. For a thin gas this means that the internal energy does not depend on the volume, which is why heat and work are equal along an isotherm.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] נותן לאוויר דחוס לפרוץ אל כלי ריק ואינו מוצא שינוי בטמפרטורה. בגז דליל פירוש הדבר שהאנרגיה הפנימית אינה תלויה בנפח, ולכן חום ועבודה שווים לאורך איזותרמה.",
      },
    },
    {
      year: "1869",
      title: { en: "Isotherms of a real gas", he: "איזותרמות של גז אמיתי" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] presents his measurements on carbon dioxide to the Royal Society and introduces the name critical point.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] מציג בפני החברה המלכותית את המדידות שלו בפחמן דו־חמצני, ומכניס לשימוש את השם נקודה קריטית.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an isothermal process in simple terms?", he: "מהו תהליך איזותרמי במילים פשוטות?" },
      answer: {
        en: "A change at constant temperature. A gas that expands slowly in contact with something large and warm stays at the same temperature, because heat flows in as fast as it does work.",
        he: "שינוי בטמפרטורה קבועה. גז שמתפשט לאט במגע עם משהו גדול וחמים נשאר באותה טמפרטורה, כי חום זורם פנימה באותו קצב שבו הוא עושה עבודה.",
      },
    },
    {
      question: { en: "Is heat zero in an isothermal process?", he: "האם החום הוא אפס בתהליך איזותרמי?" },
      answer: {
        en: "No. The temperature is constant, not the heat. An expanding gas must take in heat to keep its temperature, and a compressed one must give heat out. The process with zero heat is the [[term:adiabatic-process|adiabatic]] one.",
        he: "לא. הטמפרטורה קבועה, לא החום. גז שמתפשט חייב לקלוט חום כדי לשמור על הטמפרטורה שלו, וגז שנדחס חייב לפלוט חום. התהליך שבו החום הוא אפס הוא [[term:adiabatic-process|התהליך האדיאבטי]].",
      },
    },
    {
      question: { en: "Why is ΔU = 0 in an isothermal process?", he: "למה ⁦ΔU = 0⁩ בתהליך איזותרמי?" },
      answer: {
        en: "Because the internal energy of an ideal gas depends on its temperature only. That holds well for real gases at ordinary pressures. It does not hold for melting or boiling, where the internal energy rises at constant temperature.",
        he: "כי האנרגיה הפנימית של גז אידאלי תלויה רק בטמפרטורה שלו. זה נכון היטב גם לגזים אמיתיים בלחצים רגילים. זה אינו נכון להתכה או לרתיחה, שבהן האנרגיה הפנימית עולה בטמפרטורה קבועה.",
      },
    },
    {
      question: { en: "What is an example of an isothermal process?", he: "מהי דוגמה לתהליך איזותרמי?" },
      answer: {
        en: "A gas compressed slowly in a metal cylinder that stands in water, ice melting at 0 °C, or water boiling at constant pressure. In the ideal Carnot engine two of the four steps are isothermal.",
        he: "גז שנדחס לאט בגליל מתכת שעומד במים, קרח שנמס ב־⁦0 °C⁩, או מים שרותחים בלחץ קבוע. במנוע קרנו האידאלי שניים מארבעת השלבים הם איזותרמיים.",
      },
    },
    {
      question: { en: "Is a free expansion isothermal?", he: "האם התפשטות חופשית היא איזותרמית?" },
      answer: {
        en: "An ideal gas that bursts into an empty vessel has the same temperature before and after. It is not usually called an isothermal process, because the gas is not in balance on the way, takes in no heat and does no work. A slow isothermal expansion between the same two states does both.",
        he: "לגז אידאלי שפורץ אל כלי ריק יש אותה טמפרטורה לפני ואחרי. בדרך כלל לא קוראים לזה תהליך איזותרמי, כי בדרך הגז אינו בשיווי משקל, אינו קולט חום ואינו עושה עבודה. התפשטות איזותרמית איטית בין אותם שני מצבים עושה את שני הדברים.",
      },
    },
  ],
  related: [
    "adiabatic-process",
    "isobaric-process",
    "isochoric-process",
    "boyles-law",
    "heat-reservoir",
    "carnot-cycle",
    "pv-diagram",
    "free-expansion",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes",
      label: { en: "Thermodynamic processes: isobaric, isochoric, isothermal", he: "תהליכים תרמודינמיים: איזובארי, איזוכורי, איזותרמי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Isothermal_process",
      label: { en: "Isothermal process: the work of a gas, examples and the word", he: "תהליך איזותרמי: העבודה של גז, דוגמאות והמילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Boyle%27s_law",
      label: { en: "Boyle's law: Towneley, Power, Boyle and Mariotte", he: "חוק בויל: טאונלי, פאוור, בויל ומריוט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://static-prod.lib.princeton.edu/visual_materials/maps/websites/thematic-maps/quantitative/meteorology/meteorology.html",
      label: { en: "Humboldt's chart of isothermal lines, 1817", he: "מפת הקווים האיזותרמיים של הומבולדט, 1817" },
      publisher: "Princeton University Library",
    },
    {
      url: "https://en.wikipedia.org/wiki/Carnot_cycle",
      label: { en: "The Carnot cycle and its two isothermal steps", he: "מחזור קרנו ושני השלבים האיזותרמיים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thomas_Andrews_(scientist)",
      label: { en: "Thomas Andrews and carbon dioxide", he: "תומס אנדרוז ופחמן דו־חמצני" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Intercooler",
      label: { en: "Cooling between the stages of a compressor", he: "קירור בין השלבים של מדחס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule_expansion",
      label: { en: "Joule's expansion of 1845", he: "ההתפשטות של ג׳ול מ־1845" },
      publisher: "Wikipedia",
    },
  ],
};
