import type { TermArticle } from "./types";

export const latentHeat: TermArticle = {
  seo: {
    title: { en: "Latent Heat: Meaning, Formula Q = mL and Values", he: "חום כמוס: משמעות, הנוסחה Q = mL וערכים" },
    description: {
      en: "Latent heat is the heat a substance takes in or gives out while it melts, boils or freezes at a steady temperature. Formula, table of values, examples.",
      he: "חום כמוס הוא החום שחומר קולט או פולט בזמן שהוא ניתך, רותח או קופא בטמפרטורה קבועה. הנוסחה, טבלת ערכים ודוגמאות.",
    },
  },
  definition: [
    {
      en: "Latent heat is the [[term:heat|heat]] a substance takes in or gives out while it changes from one [[term:phase|phase]] to another, with no change of [[term:temperature|temperature]]. Melting a kilogram of ice at 0 °C takes 334 kJ, and boiling a kilogram of water at 100 °C takes 2260 kJ. In both cases the thermometer reads the same at the end as at the start.",
      he: "חום כמוס הוא ה[[term:heat|חום]] שחומר קולט או פולט כשהוא עובר מ[[term:phase|פאזה]] אחת לאחרת, בלי שום שינוי ב[[term:temperature|טמפרטורה]]. התכה של קילוגרם קרח ב־⁦0 °C⁩ דורשת ⁦334 kJ⁩, והרתחה של קילוגרם מים ב־⁦100 °C⁩ דורשת ⁦2260 kJ⁩. בשני המקרים מד־החום מראה בסוף בדיוק מה שהראה בהתחלה.",
    },
    {
      en: "The word comes from the Latin *latens*, hidden. Heat that does raise the temperature was called *sensible* heat, because it can be sensed. The Scottish chemist [[person:joseph-black|Joseph Black]] found the hidden kind about 1761, with two glasses hung in a cold hall: one of water just above freezing, one of ice.",
      he: "השם הלועזי, latent, בא מהמילה הלטינית *latens*, חבוי. חום שכן מעלה את הטמפרטורה נקרא חום *מוחשי*, כי אפשר לחוש בו. הכימאי הסקוטי [[person:joseph-black|ג׳וזף בלק]] מצא את הסוג החבוי בערך ב־1761, בעזרת שתי כוסות שתלה באולם קר: באחת מים מעט מעל נקודת הקיפאון, ובשנייה קרח.",
    },
    {
      scene: "BlackTwoGlobesScene",
      caption: {
        en: "Black's two glasses in a hall at 47 °F. The water glass warms by 7 degrees in half an hour. The ice glass takes in heat just as steadily and stays at 32 °F for ten hours, until its ice has melted. Squares are Black's readings; the curves are a model fitted to them.",
        he: "שתי הכוסות של בלק באולם שהטמפרטורה בו ⁦47 °F⁩. כוס המים מתחממת ב־7 מעלות בחצי שעה. כוס הקרח קולטת חום באותה התמדה, ונשארת ב־⁦32 °F⁩ במשך עשר שעות, עד שכל הקרח ניתך. הריבועים הם הקריאות של בלק; העקומות הן מודל שהותאם להן.",
      },
    },
    {
      en: "Both glasses took in heat from the air at about the same rate. In the ice glass 21 half-hours passed before it reached the 40 °F that the water reached in one. Black counted $21 \\times 7 - 8 = 139$ Fahrenheit degrees of heat that had gone into the ice without showing. In modern units that is 323 kJ for each kilogram, about 3 % below today's value.",
      he: "שתי הכוסות קלטו חום מהאוויר בערך באותו קצב. בכוס הקרח עברו 21 חצאי שעה עד שהגיעה ל־⁦40 °F⁩, שהמים הגיעו אליהן בחצי שעה אחת. בלק ספר $21 \\times 7 - 8 = 139$ מעלות פרנהייט של חום שנכנסו לקרח בלי להיראות. ביחידות של היום אלה ⁦323 kJ⁩ לכל קילוגרם, בערך ⁦3 %⁩ פחות מהערך המקובל כיום.",
    },
  ],
  sections: [
    {
      title: { en: "Where the heat goes", he: "לאן הולך החום" },
      blocks: [
        {
          en: "Temperature measures how hard the molecules of a body jostle. Latent heat does not go into that motion. It goes into pulling the molecules out of the arrangement they had: loosening the lattice of a solid so that it can flow, or separating the molecules of a liquid so that they fly free as a vapour. The energy is held as [[term:potential-energy|potential energy]] of the molecules' attraction for each other, so the thermometer does not move.",
          he: "הטמפרטורה מודדת כמה חזק מתנועעות המולקולות של הגוף. החום הכמוס אינו נכנס לתנועה הזאת. הוא מושקע בהוצאת המולקולות מהסידור שהיה להן: בריפוי הסריג של מוצק כדי שיוכל לזרום, או בהפרדת המולקולות של נוזל כדי שיעופו חופשיות כאדים. האנרגיה נשמרת כ[[term:potential-energy|אנרגיה פוטנציאלית]] של המשיכה בין המולקולות, ולכן מד־החום אינו זז.",
        },
        {
          en: "It is not heat kept inside the substance as heat. A body holds [[term:internal-energy|internal energy]]; heat is the name for energy on its way in or out. The latent heat taken in on melting becomes part of the water's internal energy, and it comes out as heat again, in full, when the water freezes. The same holds for boiling and condensing.",
          he: "זה אינו חום שהחומר שומר בתוכו בתור חום. בגוף יש [[term:internal-energy|אנרגיה פנימית]]; חום הוא השם של אנרגיה בדרכה פנימה או החוצה. החום הכמוס שנקלט בהתכה נעשה חלק מהאנרגיה הפנימית של המים, והוא יוצא שוב כחום, במלואו, כשהמים קופאים. כך גם ברתיחה ובעיבוי.",
        },
        {
          en: "For one molecule the amounts are small but telling. Boiling water at 100 °C costs 40.65 kJ per mole, or 0.42 electron-volts for each molecule, about 13 times the thermal energy $k_BT$ at that temperature. Melting ice costs 6.01 kJ per mole, 0.062 eV a molecule. Melting only loosens the bonds between water molecules; boiling breaks them all.",
          he: "למולקולה אחת הכמויות קטנות, אבל הן מלמדות הרבה. הרתחת מים ב־⁦100 °C⁩ עולה ⁦40.65 kJ⁩ למול, כלומר 0.42 אלקטרון־וולט למולקולה, בערך פי 13 מהאנרגיה התרמית $k_BT$ בטמפרטורה הזאת. התכת קרח עולה ⁦6.01 kJ⁩ למול, ⁦0.062 eV⁩ למולקולה. ההתכה רק מרפה את הקשרים בין מולקולות המים; הרתיחה מנתקת את כולם.",
        },
      ],
    },
    {
      title: { en: "How much: Q = mL", he: "כמה חום: ‏Q = mL" },
      blocks: [
        {
          en: "The heat needed is proportional to the mass that changes phase. The heat for one kilogram is the *specific latent heat* $L$, in joules per kilogram, so $Q = mL$. It is measured by [[term:calorimetry|calorimetry]]: supply a known amount of heat and weigh how much has melted or boiled away.",
          he: "החום הדרוש פרופורציוני למסה שמשנה פאזה. החום לקילוגרם אחד הוא *החום הכמוס הסגולי* $L$, בג׳אול לקילוגרם, ולכן $Q = mL$. מודדים אותו ב[[term:calorimetry|קלורימטריה]]: מספקים כמות ידועה של חום ושוקלים כמה חומר ניתך או רתח.",
        },
        {
          en: "A heating curve shows latent heat beside ordinary warming. Feed heat at a steady rate into ice at −20 °C and plot the temperature against the heat supplied. The line climbs while one phase warms, at a slope set by its [[term:specific-heat-capacity|specific heat capacity]], and runs flat while one phase turns into the next.",
          he: "עקומת חימום מראה את החום הכמוס לצד חימום רגיל. ספקו חום בקצב קבוע לקרח ב־⁦−20 °C⁩ ושרטטו את הטמפרטורה כתלות בחום שסופק. הקו עולה כל עוד פאזה אחת מתחממת, בשיפוע שקובע [[term:specific-heat-capacity|קיבול החום הסגולי]] שלה, ונעשה אופקי כשפאזה אחת הופכת לבאה אחריה.",
        },
        {
          scene: "HeatingCurveScene",
          caption: {
            en: "The heating curve of water at one atmosphere. A heater warms ice from −20 °C to steam at 130 °C. The two flat legs are the latent heats: the temperature waits at 0 °C and at 100 °C while the heat changes the phase. Set the mass and the power of the heater.",
            he: "עקומת החימום של מים בלחץ של אטמוספרה אחת. גוף חימום מחמם קרח מ־⁦−20 °C⁩ עד קיטור ב־⁦130 °C⁩. שני הקטעים האופקיים הם החומים הכמוסים: הטמפרטורה ממתינה ב־⁦0 °C⁩ וב־⁦100 °C⁩ בזמן שהחום משנה את הפאזה. קבעו את המסה ואת הספק החימום.",
          },
        },
        {
          en: "For one kilogram the five legs take 42, 334, 419, 2260 and 60 kJ, or 3115 kJ in all. The two flat legs are 83 % of it. A flat leg is where the most heat goes in, not where nothing happens.",
          he: "בקילוגרם אחד חמשת הקטעים דורשים 42, 334, 419, 2260 ו־⁦60 kJ⁩, ובסך הכול ⁦3115 kJ⁩. שני הקטעים האופקיים הם ⁦83 %⁩ מזה. בקטע אופקי נכנס הכי הרבה חום; אין זה קטע ששום דבר אינו קורה בו.",
        },
      ],
    },
    {
      title: { en: "The kinds of latent heat", he: "הסוגים של חום כמוס" },
      blocks: [
        {
          en: "Each change of phase has its own value. The [[term:latent-heat-of-fusion|latent heat of fusion]] $L_f$ belongs to melting and freezing. The [[term:latent-heat-of-vaporisation|latent heat of vaporisation]] $L_v$ belongs to boiling, evaporation and condensation. A solid that turns straight into vapour takes the latent heat of sublimation, which is close to the sum of the other two: for ice at 0 °C about 2830 kJ/kg, against $334 + 2500$.",
          he: "לכל מעבר פאזה יש ערך משלו. [[term:latent-heat-of-fusion|החום הכמוס של ההתכה]] $L_f$ שייך להתכה ולקיפאון. [[term:latent-heat-of-vaporisation|החום הכמוס של האידוי]] $L_v$ שייך לרתיחה, לאידוי ולעיבוי. מוצק שהופך ישר לאדים קולט את החום הכמוס של ההמראה, שקרוב לסכום של שני האחרים: בקרח ב־⁦0 °C⁩ בערך ⁦2830 kJ/kg⁩, לעומת $334 + 2500$.",
        },
        {
          en: "Chemists give the same quantities per mole and call them the [[term:enthalpy|enthalpy]] of fusion and of vaporisation, because at constant pressure the heat taken in equals the rise in enthalpy. The value depends on the temperature at which the change happens. Water's $L_v$ is 2500 kJ/kg at 0 °C, 2260 at 100 °C, and zero at the [[term:critical-point|critical point]], where liquid and vapour become the same thing.",
          he: "כימאים נותנים את אותם גדלים למול, וקוראים להם [[term:enthalpy|אנתלפיית]] ההתכה ואנתלפיית האידוי, כי בלחץ קבוע החום שנקלט שווה לעלייה באנתלפיה. הערך תלוי בטמפרטורה שהמעבר מתרחש בה. $L_v$ של מים הוא ⁦2500 kJ/kg⁩ ב־⁦0 °C⁩, ‏2260 ב־⁦100 °C⁩, ואפס ב[[term:critical-point|נקודה הקריטית]], שבה הנוזל והאדים נעשים אותו דבר.",
        },
        {
          en: "Not every [[term:phase-transition|phase transition]] has a latent heat. Those that do are called first-order. In a continuous transition, such as iron losing its magnetism at the [[term:curie-temperature|Curie temperature]], one phase turns into the other without any heat being hidden.",
          he: "לא לכל [[term:phase-transition|מעבר פאזה]] יש חום כמוס. מעברים שיש להם נקראים מעברים מסדר ראשון. במעבר רציף, כמו ברזל שמאבד את המגנטיות שלו ב[[term:curie-temperature|טמפרטורת קירי]], פאזה אחת הופכת לאחרת בלי ששום חום נחבא.",
        },
      ],
    },
    {
      title: { en: "Where you meet it", he: "היכן פוגשים אותו" },
      blocks: [
        {
          en: "**Ice in a drink.** A 20 g cube takes 6.7 kJ to melt, enough to cool a 250 g glass of water by 6.4 K. The same 20 g of water at 0 °C would cool it by 1.5 K.",
          he: "**קרח במשקה.** קובייה של ⁦20 g⁩ קולטת ⁦6.7 kJ⁩ כדי להינתך, וזה מספיק לקרר כוס של ⁦250 g⁩ מים ב־⁦6.4 K⁩. אותם ⁦20 g⁩ של מים ב־⁦0 °C⁩ היו מקררים אותה ב־⁦1.5 K⁩.",
        },
        {
          en: "**Sweat.** Each gram that evaporates from the skin carries off about 2.4 kJ. This is [[term:evaporative-cooling|evaporative cooling]], and it works even when the air is hotter than the body.",
          he: "**זיעה.** כל גרם שמתאדה מהעור לוקח איתו בערך ⁦2.4 kJ⁩. זהו [[term:evaporative-cooling|קירור באידוי]], והוא פועל גם כשהאוויר חם מהגוף.",
        },
        {
          en: "**Steam burns.** A gram of steam at 100 °C that condenses on skin gives up 2260 J and then, as hot water, another 270 J in cooling to skin temperature. A gram of boiling water gives up only the 270 J.",
          he: "**כוויות קיטור.** גרם של קיטור ב־⁦100 °C⁩ שמתעבה על העור מוסר ⁦2260 J⁩, ואחר כך, כמים חמים, עוד ⁦270 J⁩ בהתקררות לטמפרטורת העור. גרם של מים רותחים מוסר רק את אותם ⁦270 J⁩.",
        },
        {
          en: "**Refrigerators and heat pumps.** A refrigerator lets a liquid evaporate inside the cold box, where it takes in its latent heat, and squeezes the vapour back to liquid outside, where it gives the heat up. This is the [[term:vapour-compression-cycle|vapour-compression cycle]].",
          he: "**מקררים ומשאבות חום.** במקרר נוזל מתאדה בתוך התא הקר ושם קולט את החום הכמוס שלו. בחוץ דוחסים את האדים בחזרה לנוזל, ושם הם מוסרים את החום. זהו [[term:vapour-compression-cycle|מחזור דחיסת האדים]].",
        },
        {
          en: "**Slow thaws.** Black pointed out that if a little heat were enough to melt ice, every spring thaw would be a sudden flood. Snow lasts for weeks in warm weather because each kilogram must first be given 334 kJ.",
          he: "**הפשרה איטית.** בלק העיר שאילו הספיק מעט חום כדי להתיך קרח, כל הפשרת שלגים באביב הייתה שיטפון פתאומי. שלג נשאר שבועות במזג אוויר חם, כי כל קילוגרם צריך לקבל קודם ⁦334 kJ⁩.",
        },
      ],
    },
    {
      title: { en: "How Black found it", he: "איך בלק מצא אותו" },
      blocks: [
        {
          en: "In Black's time melting was thought to need almost no heat. In his own words, fluidity was \"universally considered as produced by a small addition to the quantity of heat which a body contains\". He began to doubt it about 1757, tested it in Glasgow with the two glasses, and described the result to colleagues at the university in 1762.",
          he: "בימיו של בלק חשבו שהתכה כמעט אינה דורשת חום. בלשונו, הנוזליות ״נחשבה בעיני כול לתוצאה של תוספת קטנה לכמות החום שהגוף מכיל״. הוא התחיל לפקפק בכך בערך ב־1757, בדק זאת בגלזגו בעזרת שתי הכוסות, ותיאר את התוצאה לעמיתיו באוניברסיטה ב־1762.",
        },
        {
          en: "A second experiment agreed with the first. A lump of ice dropped into an equal mass of water at 176 °F melted and left the whole at the freezing point, so melting had used up $176 - 32 = 144$ degrees. Black then did the same for boiling, and found that turning water into steam took about 810 degrees. The modern figure on his scale is about 970. Of the heat that goes into vapour he wrote, \"I gave it the name of latent heat.\"",
          he: "ניסוי שני הסכים עם הראשון. גוש קרח שהוכנס למסה שווה של מים ב־⁦176 °F⁩ ניתך, והכול נשאר בנקודת הקיפאון, כלומר ההתכה צרכה $176 - 32 = 144$ מעלות. אחר כך עשה בלק אותו דבר ברתיחה, ומצא שהפיכת מים לקיטור דורשת בערך 810 מעלות. הערך המודרני בסולם שלו הוא בערך 970. על החום שנכנס לאדים כתב: ״נתתי לו את השם חום כמוס.״",
        },
        {
          en: "Black thought of heat as a substance, as the [[term:caloric-theory|caloric theory]] did, and of latent heat as that substance combined with matter. The measurements outlived the idea. He never printed them; they appeared in his lectures, published in 1803, four years after his death. The full story is on the page about [[/thermodynamics/phase-changes-and-latent-heat|phase changes and latent heat]].",
          he: "בלק חשב על חום כעל חומר, כמו ב[[term:caloric-theory|תאוריית הקלוריק]], ועל חום כמוס כעל החומר הזה כשהוא מחובר לגוף. המדידות האריכו ימים יותר מהרעיון. הוא מעולם לא הדפיס אותן; הן הופיעו בהרצאות שלו, שיצאו לאור ב־1803, ארבע שנים אחרי מותו. הסיפור המלא נמצא בעמוד על [[/thermodynamics/phase-changes-and-latent-heat|מעברי פאזה וחום כמוס]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,L",
      text: {
        en: "Heat Q that changes the phase of a mass m, with no change of temperature. L is the specific latent heat of that change, in J/kg.",
        he: "החום Q שמשנה את הפאזה של מסה m, בלי שינוי בטמפרטורה. L הוא החום הכמוס הסגולי של המעבר הזה, ב־⁦J/kg⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "L = \\frac{Q}{m}",
      text: {
        en: "The same relation turned round: how latent heat is measured. Supply a known heat and weigh what has melted or boiled away.",
        he: "אותו קשר, הפוך: כך מודדים חום כמוס. מספקים חום ידוע ושוקלים כמה חומר ניתך או רתח.",
      },
    },
    {
      tex: "Q = m\\left[c_{\\text{ice}}\\,\\Delta T_{\\text{ice}} + L_f + c_{\\text{water}}\\,\\Delta T_{\\text{water}} + L_v + c_{\\text{steam}}\\,\\Delta T_{\\text{steam}}\\right]",
      text: {
        en: "Total heat to take ice through melting and boiling to steam: three warming legs, each with its own specific heat c, and the two latent heats.",
        he: "כל החום שמעביר קרח דרך התכה ורתיחה עד קיטור: שלושה קטעי חימום, לכל אחד חום סגולי c משלו, ושני החומים הכמוסים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "L_s \\approx L_f + L_v",
      text: {
        en: "Latent heat of sublimation, solid straight to vapour, when all three are taken at the same temperature.",
        he: "החום הכמוס של ההמראה, ממוצק ישר לאדים, כששלושת הערכים נלקחים באותה טמפרטורה.",
      },
    },
    {
      tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
      text: {
        en: "The Clausius–Clapeyron relation. The latent heat L and the change of volume ΔV fix how the melting or boiling temperature T shifts with pressure P.",
        he: "משוואת קלאוזיוס–קלפרון. החום הכמוס L ושינוי הנפח ΔV קובעים איך טמפרטורת ההתכה או הרתיחה T זזה עם הלחץ P.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
  ],
  table: {
    title: { en: "Latent heats of common substances", he: "חום כמוס של חומרים נפוצים" },
    intro: {
      en: "Specific latent heats in kJ/kg at atmospheric pressure, at the melting point and at the boiling point. Carbon dioxide has no liquid at this pressure: it sublimes, taking 570 kJ/kg.",
      he: "חום כמוס סגולי ב־⁦kJ/kg⁩ בלחץ אטמוספרי, בנקודת ההתכה ובנקודת הרתיחה. לפחמן דו־חמצני אין נוזל בלחץ הזה: הוא ממריא, וקולט ⁦570 kJ/kg⁩.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "Melts at", he: "ניתך ב־" },
      { en: "Fusion, kJ/kg", he: "התכה, ⁦kJ/kg⁩" },
      { en: "Boils at", he: "רותח ב־" },
      { en: "Vaporisation, kJ/kg", he: "אידוי, ⁦kJ/kg⁩" },
    ],
    rows: [
      [{ en: "Water", he: "מים" }, "0 °C", "334", "100 °C", "2260"],
      [{ en: "Ammonia", he: "אמוניה" }, "−77.7 °C", "332", "−33.3 °C", "1369"],
      [{ en: "Ethanol", he: "אתנול" }, "−114 °C", "108", "78.3 °C", "855"],
      [{ en: "Methane", he: "מתאן" }, "−182.6 °C", "59", "−161.6 °C", "511"],
      [{ en: "Hydrogen", he: "מימן" }, "−259 °C", "58", "−253 °C", "455"],
      [{ en: "Nitrogen", he: "חנקן" }, "−210 °C", "25.7", "−196 °C", "200"],
      [{ en: "Oxygen", he: "חמצן" }, "−219 °C", "13.9", "−183 °C", "213"],
      [{ en: "Lead", he: "עופרת" }, "327.5 °C", "23.0", "1750 °C", "871"],
      [{ en: "Helium", he: "הליום" }, "—", "—", "−268.9 °C", "21"],
    ],
  },
  timeline: [
    {
      year: "1757",
      title: { en: "Black starts to doubt", he: "בלק מתחיל לפקפק" },
      text: {
        en: "[[person:joseph-black|Joseph Black]], newly a professor at Glasgow, begins to ask whether melting needs more heat than the thermometer shows.",
        he: "[[person:joseph-black|ג׳וזף בלק]], פרופסור חדש בגלזגו, מתחיל לשאול אם התכה דורשת יותר חום ממה שמד־החום מראה.",
      },
    },
    {
      year: { en: "About 1761", he: "בערך 1761" },
      title: { en: "Two glasses in a hall", he: "שתי כוסות באולם" },
      text: {
        en: "Water at 33 °F reaches 40 °F in half an hour; an equal mass of ice needs ten and a half hours. Black counts 139 degrees of hidden heat.",
        he: "מים ב־⁦33 °F⁩ מגיעים ל־⁦40 °F⁩ בחצי שעה; מסה שווה של קרח צריכה עשר שעות וחצי. בלק סופר 139 מעלות של חום חבוי.",
      },
    },
    {
      year: "1762",
      title: { en: "Told in Glasgow", he: "הדיווח בגלזגו" },
      text: {
        en: "Black describes his results to the professors of the university. He goes on to measure the heat hidden in steam, and gets about 810 degrees.",
        he: "בלק מתאר את תוצאותיו לפרופסורים של האוניברסיטה. אחר כך הוא מודד את החום שנחבא בקיטור, ומקבל בערך 810 מעלות.",
      },
    },
    {
      year: "1803",
      title: { en: "The lectures are printed", he: "ההרצאות נדפסות" },
      text: {
        en: "John Robison publishes Black's *Lectures on the Elements of Chemistry* from his manuscripts. Black had died in 1799 without printing the work himself.",
        he: "ג׳ון רוביסון מוציא לאור את *Lectures on the Elements of Chemistry* של בלק מתוך כתבי היד שלו. בלק מת ב־1799 בלי להדפיס את העבודה בעצמו.",
      },
    },
    {
      year: "1869",
      title: { en: "Where latent heat ends", he: "היכן נגמר החום הכמוס" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] names the [[term:critical-point|critical point]], beyond which liquid and gas are one. The latent heat of vaporisation is zero there.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] נותן שם ל[[term:critical-point|נקודה הקריטית]], שמעבר לה נוזל וגז הם אחד. החום הכמוס של האידוי הוא שם אפס.",
      },
    },
    {
      year: "1884",
      title: { en: "Trouton's rule", he: "כלל טרוטון" },
      text: {
        en: "Frederick Trouton notes that for many liquids the latent heat per mole divided by the boiling temperature is nearly the same, about 85 to 88 J/(mol·K). Water, at 109, is well above it.",
        he: "פרדריק טרוטון שם לב שבנוזלים רבים החום הכמוס למול חלקי טמפרטורת הרתיחה הוא כמעט אותו מספר, בערך 85 עד ⁦88 J/(mol·K)⁩. מים, עם 109, נמצאים הרבה מעליו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is latent heat in simple words?", he: "מהו חום כמוס במילים פשוטות?" },
      answer: {
        en: "Heat that changes the state of a substance and not its temperature. Ice at 0 °C takes it in to become water at 0 °C; water at 100 °C takes it in to become steam at 100 °C.",
        he: "חום שמשנה את מצב הצבירה של חומר ולא את הטמפרטורה שלו. קרח ב־⁦0 °C⁩ קולט אותו והופך למים ב־⁦0 °C⁩; מים ב־⁦100 °C⁩ קולטים אותו והופכים לקיטור ב־⁦100 °C⁩.",
      },
    },
    {
      question: { en: "Why does the temperature stay the same during melting and boiling?", he: "למה הטמפרטורה אינה משתנה בזמן התכה ורתיחה?" },
      answer: {
        en: "Because the heat goes into loosening or separating the molecules, not into making them move faster. While both phases are present, extra heat only changes how much there is of each.",
        he: "כי החום מושקע בריפוי הקשרים בין המולקולות או בהפרדתן, ולא בהאצה שלהן. כל עוד שתי הפאזות נמצאות יחד, חום נוסף משנה רק כמה יש מכל אחת.",
      },
    },
    {
      question: { en: "What is the difference between latent heat and specific heat?", he: "מה ההבדל בין חום כמוס לחום סגולי?" },
      answer: {
        en: "[[term:specific-heat-capacity|Specific heat]] is the heat that warms a kilogram by one degree, in J/(kg·K). Latent heat is the heat that changes the phase of a kilogram at a fixed temperature, in J/kg. For water they are 4186 J/(kg·K) and 334 000 J/kg for melting.",
        he: "[[term:specific-heat-capacity|חום סגולי]] הוא החום שמחמם קילוגרם במעלה אחת, ב־⁦J/(kg·K)⁩. חום כמוס הוא החום שמשנה את הפאזה של קילוגרם בטמפרטורה קבועה, ב־⁦J/kg⁩. במים הערכים הם ⁦4186 J/(kg·K)⁩, ו־⁦334 000 J/kg⁩ בהתכה.",
      },
    },
    {
      question: { en: "What is the difference between latent heat and sensible heat?", he: "מה ההבדל בין חום כמוס לחום מוחשי?" },
      answer: {
        en: "Sensible heat shows as a change of temperature. Latent heat shows as a change of phase. Warming water from 0 °C to 100 °C takes 419 kJ/kg of sensible heat; boiling it then takes 2260 kJ/kg of latent heat.",
        he: "חום מוחשי מתגלה כשינוי בטמפרטורה. חום כמוס מתגלה כשינוי בפאזה. חימום מים מ־⁦0 °C⁩ ל־⁦100 °C⁩ דורש ⁦419 kJ/kg⁩ של חום מוחשי; הרתחתם אחר כך דורשת ⁦2260 kJ/kg⁩ של חום כמוס.",
      },
    },
    {
      question: { en: "Is latent heat released when water freezes?", he: "האם חום כמוס משתחרר כשמים קופאים?" },
      answer: {
        en: "Yes: the same 334 kJ/kg that melting takes in. Water cannot freeze until that heat has been carried away, which is why a lake takes so long to freeze over.",
        he: "כן: אותם ⁦334 kJ/kg⁩ שההתכה קולטת. מים אינם יכולים לקפוא עד שהחום הזה סולק מהם, ולכן לאגם נדרש זמן רב כל כך כדי לקפוא.",
      },
    },
  ],
  related: [
    "latent-heat-of-fusion",
    "latent-heat-of-vaporisation",
    "phase-transition",
    "phase",
    "heat",
    "specific-heat-capacity",
    "calorimetry",
    "enthalpy",
    "supercooling",
    "critical-point",
  ],
  links: [
    {
      url: "https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Culture/Original_Writings_of_Joseph_Black_on_the_Melting_of_Ice",
      label: { en: "Black's own account of the two glasses and of ice in hot water", he: "התיאור של בלק עצמו על שתי הכוסות ועל קרח במים חמים" },
      publisher: "Chemistry LibreTexts",
    },
    {
      url: "https://web.lemoyne.edu/GIUNTA/blackheat.html",
      label: { en: "Joseph Black, Lectures on the Elements of Chemistry (1803), excerpts on latent heat", he: "ג׳וזף בלק, Lectures on the Elements of Chemistry (1803), קטעים על חום כמוס" },
      publisher: "Le Moyne College",
    },
    {
      url: "https://en.wikipedia.org/wiki/Latent_heat",
      label: { en: "Latent heat: history, Black's figures and a table of values", he: "חום כמוס: היסטוריה, המספרים של בלק וטבלת ערכים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Black",
      label: { en: "Joseph Black: life and work on heat", he: "ג׳וזף בלק: חייו ועבודתו על חום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy_of_vaporization",
      label: { en: "Enthalpy of vaporisation: molar values and the fall to zero at the critical point", he: "אנתלפיית האידוי: ערכים למול והירידה לאפס בנקודה הקריטית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Trouton%27s_rule",
      label: { en: "Trouton's rule and its exceptions", he: "כלל טרוטון והחריגים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_point_(thermodynamics)",
      label: { en: "The critical point and Andrews's lecture of 1869", he: "הנקודה הקריטית וההרצאה של אנדרוז ב־1869" },
      publisher: "Wikipedia",
    },
  ],
};
