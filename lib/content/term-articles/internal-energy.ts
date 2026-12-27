import type { TermArticle } from "./types";

export const internalEnergy: TermArticle = {
  seo: {
    title: { en: "Internal Energy: Definition, Symbol U, Formula, Examples", he: "אנרגיה פנימית: הגדרה, הסימן U, נוסחה ודוגמאות" },
    description: {
      en: "Internal energy is the energy of a body's own molecules: their motion and the forces between them. What it includes, how to calculate ΔU, and examples.",
      he: "אנרגיה פנימית היא האנרגיה של המולקולות של הגוף עצמו: התנועה שלהן והכוחות ביניהן. מה נכלל בה, איך מחשבים את ΔU, ודוגמאות.",
    },
  },
  definition: [
    {
      en: "Internal energy is the energy a body has in its own molecules: the energy of their flight, tumbling and vibration, and the energy of the forces between them. Its symbol is $U$ and its unit the [[term:joule|joule]]. The movement of the body as a whole does not count, and neither does its height above the ground.",
      he: "אנרגיה פנימית היא האנרגיה שיש לגוף במולקולות שלו עצמו: האנרגיה של המעוף, הסיבוב והרטט שלהן, והאנרגיה של הכוחות ביניהן. מסמנים אותה ב־$U$ והיחידה שלה היא [[term:joule|ג׳אול]]. התנועה של הגוף כולו לא נספרת, וגם לא הגובה שלו מעל הקרקע.",
    },
    {
      en: "The amounts are large. The molecules in one mole of nitrogen, 28 grams, carry 6.2 kJ at 300 K. To have the same energy as one lump, those 28 grams would need to fly at 670 m/s. We do not notice it because the molecules move in all directions at once, and the lump goes nowhere.",
      he: "הכמויות גדולות. המולקולות במול אחד של חנקן, 28 גרם, נושאות ⁦6.2 kJ⁩ ב־⁦300 K⁩. כדי שתהיה להן אותה אנרגיה כגוש אחד, 28 הגרמים האלה היו צריכים לעוף במהירות ⁦670 m/s⁩. אנחנו לא מבחינים בכך כי המולקולות נעות לכל הכיוונים בבת אחת, והגוש לא מגיע לשום מקום.",
    },
    {
      en: "Internal energy can rise in two ways as long as no matter goes in or out. [[term:heat|Heat]] can flow in, or [[term:work-thermodynamic|work]] can be done on the body. Afterwards nothing shows which it was.",
      he: "כל עוד חומר לא נכנס ולא יוצא, אנרגיה פנימית יכולה לעלות בשתי דרכים. [[term:heat|חום]] יכול לזרום פנימה, או שאפשר לעשות [[term:work-thermodynamic|עבודה]] על הגוף. בסוף שום דבר לא מגלה איזו מהשתיים זו הייתה.",
    },
    {
      scene: "TwoRoutesSameEnergyScene",
      caption: {
        en: "Three routes to the same internal energy. One mole of gas in a rigid box is warmed by a hot plate, by a stirrer, or by a mix of both. The arrows show what crosses the wall as heat and as work; the first and the last level are the same for all three. Change the share that is stirred in.",
        he: "שלושה מסלולים אל אותה אנרגיה פנימית. מול אחד של גז בתיבה קשיחה מתחמם בעזרת פלטה חמה, בעזרת בוחש או בתערובת של השניים. החצים מראים מה חוצה את הדופן כחום וכעבודה; המפלס הראשון והאחרון זהים בשלושתם. שנו את החלק שנכנס בבחישה.",
      },
    },
    {
      en: "Warming that gas by 100 K raises $U$ by 2079 J on every route. For this reason it makes sense to say how much internal energy a body has gained, and no sense to ask how much heat is in it. Heat and work are ways in and out; internal energy is what is inside.",
      he: "חימום של הגז הזה ב־⁦100 K⁩ מעלה את $U$ ב־⁦2079 J⁩ בכל מסלול. לכן יש טעם לומר כמה אנרגיה פנימית גוף קיבל, ואין טעם לשאול כמה חום יש בו. חום ועבודה הם דרכים להיכנס ולצאת; אנרגיה פנימית היא מה שנמצא בפנים.",
    },
  ],
  sections: [
    {
      title: { en: "What is counted in it", he: "מה נכלל בה" },
      blocks: [
        {
          en: "In a dilute gas the molecules are far apart and hardly pull on each other. Their energy is then all their own: flight from place to place, rotation, and vibration of the atoms within each molecule. The figure stacks the three.",
          he: "בגז דליל המולקולות רחוקות זו מזו וכמעט לא מושכות זו את זו. במקרה כזה כל האנרגיה היא שלהן: מעוף ממקום למקום, סיבוב, ורטט של האטומים בתוך כל מולקולה. האיור עורם את השלושה זה על זה.",
        },
        {
          scene: "GasEnergySharesScene",
          caption: {
            en: "Where the energy of a gas sits, from 0 to 2000 K. The bands show the share of flight, rotation and vibration in one mole. Helium only flies, nitrogen also tumbles, and carbon dioxide vibrates strongly once it is warm. The slope of the upper curve is the heat capacity.",
            he: "איפה נמצאת האנרגיה של גז, מ־0 עד ⁦2000 K⁩. הרצועות מראות את החלק של המעוף, הסיבוב והרטט במול אחד. הליום רק עף, חנקן גם מסתובב, ופחמן דו־חמצני רוטט חזק כשהוא חם. השיפוע של העקומה העליונה הוא קיבול החום.",
          },
        },
        {
          en: "At 300 K nitrogen has 3.74 kJ in flight, 2.49 kJ in rotation and almost nothing in vibration. A vibration takes energy only in steps, and at room temperature the steps are too large for most collisions. This is why the curve bends upwards: at higher [[term:temperature|temperature]] there is one more place to put energy.",
          he: "ב־⁦300 K⁩ יש לחנקן ⁦3.74 kJ⁩ במעוף, ⁦2.49 kJ⁩ בסיבוב וכמעט כלום ברטט. רטט קולט אנרגיה רק במדרגות, ובטמפרטורת החדר המדרגות גדולות מדי לרוב ההתנגשויות. לכן העקומה מתעקלת כלפי מעלה: ב[[term:temperature|טמפרטורה]] גבוהה יותר יש עוד מקום אחד לשים בו אנרגיה.",
        },
        {
          en: "In a liquid or a solid the forces between the molecules matter as well. Boiling shows how much. Turning one mole of water into steam at 100 °C raises its internal energy by 37.5 kJ, while the temperature does not move at all. The whole of it goes into pulling molecules apart. So a body can gain internal energy without getting warmer.",
          he: "בנוזל או במוצק חשובים גם הכוחות שבין המולקולות. הרתיחה מראה כמה. הפיכת מול אחד של מים לקיטור ב־⁦100 °C⁩ מעלה את האנרגיה הפנימית שלו ב־⁦37.5 kJ⁩, והטמפרטורה לא זזה בכלל. כל האנרגיה הזאת הולכת להפרדת המולקולות זו מזו. גוף יכול אפוא לקבל אנרגיה פנימית בלי להתחמם.",
        },
      ],
    },
    {
      title: { en: "How to calculate a change", he: "איך מחשבים שינוי" },
      blocks: [
        {
          en: "For any closed system, add up what crossed the boundary: $\\Delta U = Q - W$, where $Q$ is the heat that came in and $W$ the work the system did on its surroundings. That is the [[term:first-law-of-thermodynamics|first law of thermodynamics]]. A gas that takes in 1000 J and does 600 J of work has gained 400 J.",
          he: "בכל מערכת סגורה מחברים את מה שחצה את הגבול: $\\Delta U = Q - W$, כש־$Q$ הוא החום שנכנס ו־$W$ היא העבודה שהמערכת עשתה על הסביבה. זהו [[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]]. גז שקולט ⁦1000 J⁩ ועושה ⁦600 J⁩ של עבודה הרוויח ⁦400 J⁩.",
        },
        {
          en: "For an ideal gas there is a short cut. Its molecules do not attract each other, so spreading them out costs nothing, and $U$ depends on the temperature alone. Then $\\Delta U = nC_V\\Delta T$, with $C_V$ the [[term:molar-heat-capacity|molar heat capacity]] at constant volume. The formula holds even if the volume changed on the way, because only the two temperatures count.",
          he: "בגז אידאלי יש קיצור דרך. המולקולות שלו לא מושכות זו את זו, ולכן לפזר אותן לא עולה דבר, ו־$U$ תלויה בטמפרטורה בלבד. אז $\\Delta U = nC_V\\Delta T$, כש־$C_V$ הוא [[term:molar-heat-capacity|קיבול החום המולרי]] בנפח קבוע. הנוסחה נכונה גם אם הנפח השתנה בדרך, כי רק שתי הטמפרטורות נחשבות.",
        },
        {
          en: "For a solid or liquid that warms without melting or boiling, $\\Delta U \\approx mc\\,\\Delta T$. It is only approximate because the body swells a little and pushes the air back, but that work is tiny. For water it is far below a thousandth of the heat.",
          he: "במוצק או בנוזל שמתחממים בלי להתיך או לרתוח, $\\Delta U \\approx mc\\,\\Delta T$. זה רק קירוב, כי הגוף תופח מעט ודוחף את האוויר לאחור, אבל העבודה הזאת זעירה. במים היא הרבה פחות מאלפית מהחום.",
        },
      ],
    },
    {
      title: { en: "Only changes can be measured", he: "אפשר למדוד רק שינויים" },
      blocks: [
        {
          en: "No instrument reads $U$. Experiments give the difference between two states, and the zero is a matter of choice. For a gas one usually counts from molecules at rest. For water and steam engineers use tables that start from liquid water near its [[term:triple-point|triple point]].",
          he: "שום מכשיר לא קורא את $U$. ניסויים נותנים את ההפרש בין שני מצבים, והאפס הוא עניין של בחירה. בגז סופרים בדרך כלל ממולקולות במנוחה. במים ובקיטור מהנדסים משתמשים בטבלאות שמתחילות ממים נוזליים ליד [[term:triple-point|הנקודה המשולשת]] שלהם.",
        },
        {
          en: "A full count would have no natural end. It would include the energy of chemical bonds, and beneath it the energy of the nuclei and the mass of the particles themselves. In a process where these do not change, they cancel in the difference and can be left out. In a flame the bonds do change, and then they must be counted.",
          he: "לספירה מלאה לא היה סוף טבעי. היא הייתה כוללת את האנרגיה של הקשרים הכימיים, ומתחתיה את האנרגיה של הגרעינים ואת המסה של החלקיקים עצמם. בתהליך שבו אלה לא משתנים, הם מתבטלים בהפרש ואפשר להשמיט אותם. בלהבה הקשרים כן משתנים, ואז חייבים לספור אותם.",
        },
        {
          en: "The energy even has weight. A kilogram of water heated from 0 °C to 100 °C gains 419 kJ, and by $E = mc^2$ its mass grows by $4.7 \\times 10^{-12}$ kg. No balance can show it.",
          he: "לאנרגיה יש אפילו משקל. קילוגרם מים שמחממים מ־⁦0 °C⁩ ל־⁦100 °C⁩ מקבל ⁦419 kJ⁩, ולפי $E = mc^2$ המסה שלו גדלה ב־$4.7 \\times 10^{-12}$ ק״ג. אף מאזניים לא יראו זאת.",
        },
      ],
    },
    {
      title: { en: "Not the same as heat, temperature or enthalpy", he: "לא אותו דבר כמו חום, טמפרטורה או אנתלפיה" },
      blocks: [
        {
          en: "**Heat** is energy on its way across a boundary because of a difference in temperature. A body does not contain heat, any more than a lake contains rain.",
          he: "**חום** הוא אנרגיה שעוברת דרך גבול בגלל הבדל בטמפרטורה. גוף לא מכיל חום, כמו שאגם לא מכיל גשם.",
        },
        {
          en: "**Temperature** tells which way heat will flow. A bathtub of lukewarm water has far more internal energy than a cup of boiling water, but touch them together and heat flows from the cup to the tub.",
          he: "**טמפרטורה** אומרת לאיזה כיוון יזרום חום. באמבטיה של מים פושרים יש הרבה יותר אנרגיה פנימית מאשר בכוס של מים רותחים, אבל הצמידו אותן זו לזו, והחום יזרום מהכוס לאמבטיה.",
        },
        {
          en: "**[[term:enthalpy|Enthalpy]]**, $H = U + PV$, is the internal energy plus the work of making room for the body against the surrounding pressure. It is the handy quantity when things are heated in the open.",
          he: "**[[term:enthalpy|אנתלפיה]]**, $H = U + PV$, היא האנרגיה הפנימית ועוד העבודה הדרושה כדי לפנות לגוף מקום כנגד לחץ הסביבה. זה הגודל הנוח כשמחממים דברים באוויר הפתוח.",
        },
        {
          en: "Internal energy is a [[term:state-function|state function]]: it is fixed by the present state of the body and says nothing about the past. How the law was built on this idea, and who found it, is told on the page about [[/thermodynamics/internal-energy-and-the-first-law|internal energy and the first law]]. To watch $U$ change as a gas is squeezed and heated, try the [[/play/gas-lab|Gas Lab]].",
          he: "אנרגיה פנימית היא [[term:state-function|פונקציית מצב]]: המצב הנוכחי של הגוף קובע אותה, והיא לא אומרת דבר על העבר. איך נבנה החוק על הרעיון הזה, ומי מצא אותו, מסופר בעמוד על [[/thermodynamics/internal-energy-and-the-first-law|אנרגיה פנימית והחוק הראשון]]. כדי לראות את $U$ משתנה כשדוחסים ומחממים גז, נסו את [[/play/gas-lab|מעבדת הגז]].",
        },
      ],
    },
    {
      title: { en: "How it got its name", he: "איך היא קיבלה את שמה" },
      blocks: [
        {
          en: "[[person:rudolf-clausius|Rudolf Clausius]] introduced the quantity in 1850 and gave it only a letter. For him $U$ was a sum: the heat really present in a body, which he took to be the motion of its particles, plus the heat used up in work against the forces inside it. He could not say how large each part was, so he kept them together.",
          he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] הכניס את הגודל הזה ב־1850 ונתן לו רק אות. מבחינתו $U$ היה סכום: החום שנמצא באמת בגוף, שלדעתו היה התנועה של חלקיקיו, ועוד החום שהתבזבז על עבודה כנגד הכוחות שבתוכו. הוא לא ידע לומר כמה גדול כל חלק, ולכן השאיר אותם יחד.",
        },
        {
          en: "Others looked for a word. [[person:lord-kelvin|William Thomson]] wrote in 1851 of the mechanical energy of a body in a given state. Gustav Zeuner called it the interior heat in 1860 and the internal work in 1866. Clausius found the first too narrow on one side and the second on the other, and settled for Thomson's word: the energy of the body.",
          he: "אחרים חיפשו מילה. [[person:lord-kelvin|ויליאם תומסון]] כתב ב־1851 על האנרגיה המכנית של גוף במצב נתון. גוסטב צוינר קרא לגודל החום הפנימי ב־1860 והעבודה הפנימית ב־1866. בעיני קלאוזיוס השם הראשון היה צר מדי מצד אחד והשני מצד אחר, והוא בחר במילה של תומסון: האנרגיה של הגוף.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "Change of internal energy of a closed system. Q is the heat that enters, W the work the system does on its surroundings.",
        he: "השינוי באנרגיה הפנימית של מערכת סגורה. Q הוא החום שנכנס, W היא העבודה שהמערכת עושה על הסביבה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "U = \\tfrac32\\,nRT",
      text: {
        en: "Internal energy of n moles of a gas of single atoms, such as helium or argon, counted from atoms at rest. T is in kelvin and R = 8.314 J/(mol·K).",
        he: "האנרגיה הפנימית של n מולים של גז מאטומים בודדים, כמו הליום או ארגון, כשסופרים מאטומים במנוחה. T נמדדת בקלווין ו־⁦R = 8.314 J/(mol·K)⁩.",
      },
    },
    {
      tex: "\\Delta U = n\\,C_V\\,\\Delta T",
      text: {
        en: "Change of internal energy of an ideal gas, whatever happened to its volume. C_V is the molar heat capacity at constant volume.",
        he: "השינוי באנרגיה הפנימית של גז אידאלי, ולא משנה מה קרה לנפח שלו. C_V הוא קיבול החום המולרי בנפח קבוע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "U = \\sum_i E_i^{\\text{kin}} + \\sum_{i<j} E_{ij}^{\\text{pot}}",
      text: {
        en: "What the symbol stands for: the energy of motion of all the molecules and the energy of the forces between each pair.",
        he: "מה שהסימן מייצג: אנרגיית התנועה של כל המולקולות והאנרגיה של הכוחות בין כל זוג.",
      },
    },
    {
      tex: "\\Delta H = \\Delta U + P\\,\\Delta V",
      text: {
        en: "At constant pressure the enthalpy changes by more than the internal energy: it includes the work of making room.",
        he: "בלחץ קבוע האנתלפיה משתנה יותר מהאנרגיה הפנימית: היא כוללת את העבודה של פינוי המקום.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
  ],
  table: {
    title: { en: "How much internal energy changes", he: "בכמה האנרגיה הפנימית משתנה" },
    intro: {
      en: "The rise in internal energy for some common changes, at atmospheric pressure unless a closed box is named. In the last two rows part of the heat goes into pushing back the air.",
      he: "העלייה באנרגיה הפנימית בכמה שינויים נפוצים, בלחץ אטמוספרי אלא אם נאמר שהתיבה סגורה. בשתי השורות האחרונות חלק מהחום הולך לדחיפת האוויר לאחור.",
    },
    header: [
      { en: "Change", he: "השינוי" },
      { en: "Rise in U", he: "העלייה ב־U" },
      { en: "Heat needed", he: "החום הדרוש" },
    ],
    rows: [
      [{ en: "One mole of helium warmed by 100 K in a closed box", he: "מול אחד של הליום מתחמם ב־⁦100 K⁩ בתיבה סגורה" }, "1247 J", "1247 J"],
      [{ en: "One mole of nitrogen warmed by 100 K in a closed box", he: "מול אחד של חנקן מתחמם ב־⁦100 K⁩ בתיבה סגורה" }, "2079 J", "2079 J"],
      [{ en: "One kilogram of iron warmed by 1 K", he: "קילוגרם אחד של ברזל מתחמם ב־⁦1 K⁩" }, "449 J", "449 J"],
      [{ en: "One kilogram of water warmed by 1 K", he: "קילוגרם אחד של מים מתחמם ב־⁦1 K⁩" }, "4186 J", "4186 J"],
      [{ en: "One kilogram of ice melted at 0 °C", he: "קילוגרם אחד של קרח ניתך ב־⁦0 °C⁩" }, "334 kJ", "334 kJ"],
      [{ en: "One mole of nitrogen warmed by 100 K in the open", he: "מול אחד של חנקן מתחמם ב־⁦100 K⁩ באוויר הפתוח" }, "2079 J", "2910 J"],
      [{ en: "One mole of water boiled at 100 °C", he: "מול אחד של מים רותח ב־⁦100 °C⁩" }, "37.5 kJ", "40.65 kJ"],
    ],
  },
  timeline: [
    {
      year: "1845",
      title: { en: "Joule stirs water", he: "ג׳ול בוחש מים" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] shows his first paddle wheel. Work alone warms the water. No heat has gone in, so the energy must be held in the water itself.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] מציג את גלגל הכפות הראשון שלו. עבודה לבדה מחממת את המים. שום חום לא נכנס, ולכן האנרגיה חייבת להימצא במים עצמם.",
      },
    },
    {
      year: "1850",
      title: { en: "Clausius writes U", he: "קלאוזיוס כותב U" },
      text: {
        en: "Rudolf Clausius puts the heat present in a body and the work done inside it into one function, $U$, and shows that it depends only on the state.",
        he: "רודולף קלאוזיוס מכניס את החום שנמצא בגוף ואת העבודה שנעשתה בתוכו לפונקציה אחת, $U$, ומראה שהיא תלויה רק במצב.",
      },
    },
    {
      year: "1851",
      title: { en: "A word for it", he: "מילה בשבילה" },
      text: {
        en: "William Thomson calls the same quantity the mechanical energy of a body in a given state.",
        he: "ויליאם תומסון קורא לאותו גודל האנרגיה המכנית של גוף במצב נתון.",
      },
    },
    {
      year: "1865",
      title: { en: "Two sentences", he: "שני משפטים" },
      text: {
        en: "Clausius ends his paper on [[term:entropy|entropy]] with a summary of the two laws. The first reads: “The energy of the universe is constant.”",
        he: "קלאוזיוס מסיים את מאמרו על [[term:entropy|אנטרופיה]] בסיכום של שני החוקים. הראשון אומר: ״האנרגיה של היקום קבועה.״",
      },
    },
    {
      year: "1875–1878",
      title: { en: "Gibbs builds on it", he: "גיבס בונה עליה" },
      text: {
        en: "In *On the Equilibrium of Heterogeneous Substances* [[person:josiah-willard-gibbs|Willard Gibbs]] derives the balance of phases and mixtures from the energy as a function of entropy and volume.",
        he: "ב־*On the Equilibrium of Heterogeneous Substances* גוזר [[person:josiah-willard-gibbs|וילארד גיבס]] את שיווי המשקל של פאזות ותערובות מתוך האנרגיה כפונקציה של אנטרופיה ונפח.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is internal energy in simple words?", he: "מהי אנרגיה פנימית במילים פשוטות?" },
      answer: {
        en: "The energy a thing has in its own molecules, from their motion and from the forces between them. It rises when you heat the thing, stir it or squeeze it.",
        he: "האנרגיה שיש לדבר במולקולות שלו עצמו, מהתנועה שלהן ומהכוחות ביניהן. היא עולה כשמחממים את הדבר, בוחשים אותו או דוחסים אותו.",
      },
    },
    {
      question: { en: "Is internal energy the same as heat?", he: "האם אנרגיה פנימית היא אותו דבר כמו חום?" },
      answer: {
        en: "No. Internal energy is in the body; heat is energy that crosses its surface because of a difference in temperature. Work can raise internal energy as well as heat can.",
        he: "לא. אנרגיה פנימית נמצאת בגוף; חום הוא אנרגיה שחוצה את פני הגוף בגלל הבדל בטמפרטורה. גם עבודה יכולה להעלות אנרגיה פנימית, לא רק חום.",
      },
    },
    {
      question: { en: "Does internal energy depend only on temperature?", he: "האם אנרגיה פנימית תלויה רק בטמפרטורה?" },
      answer: {
        en: "For an ideal gas, yes. For other substances it also depends on the volume and on the [[term:phase|phase]]: steam at 100 °C has far more internal energy than the same mass of water at 100 °C.",
        he: "בגז אידאלי, כן. בחומרים אחרים היא תלויה גם בנפח וב[[term:phase|פאזה]]: לקיטור ב־⁦100 °C⁩ יש הרבה יותר אנרגיה פנימית מאשר לאותה מסה של מים ב־⁦100 °C⁩.",
      },
    },
    {
      question: { en: "Can internal energy be negative?", he: "האם אנרגיה פנימית יכולה להיות שלילית?" },
      answer: {
        en: "Its value can, because the zero is chosen by us. Only the difference between two states has a meaning. A negative $\\Delta U$ says that the body has lost energy.",
        he: "הערך שלה יכול, כי אנחנו בוחרים את האפס. רק להפרש בין שני מצבים יש משמעות. $\\Delta U$ שלילי אומר שהגוף איבד אנרגיה.",
      },
    },
    {
      question: { en: "What happens to internal energy in a cycle?", he: "מה קורה לאנרגיה הפנימית במחזור?" },
      answer: {
        en: "It comes back to its first value, because the system is back in its first state. The net heat taken in then equals the net work done.",
        he: "היא חוזרת לערך הראשון שלה, כי המערכת חזרה למצבה הראשון. החום נטו שנקלט שווה אז לעבודה נטו שנעשתה.",
      },
    },
  ],
  related: [
    "first-law-of-thermodynamics",
    "state-function",
    "heat",
    "work-thermodynamic",
    "enthalpy",
    "temperature",
    "molar-heat-capacity",
    "free-expansion",
    "thermodynamic-system",
    "degrees-of-freedom",
  ],
  links: [
    {
      url: "https://archive.org/details/mechanicaltheory00clau_0",
      label: {
        en: "Rudolf Clausius, The Mechanical Theory of Heat (1879, translated by W. R. Browne): chapter I on the energy U, its names and its dependence on the state alone",
        he: "רודולף קלאוזיוס, התאוריה המכנית של החום (1879, בתרגום ו״ר בראון): פרק I על האנרגיה U, שמותיה והתלות שלה במצב בלבד",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Thomson%20Phil%20Mag%201852.pdf",
      label: {
        en: "William Thomson, On the Dynamical Theory of Heat (1851, reprinted 1852): Joule's proposition",
        he: "ויליאם תומסון, על התאוריה הדינמית של החום (1851, נדפס שוב ב־1852): הטענה של ג׳ול",
      },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://archive.org/details/scientificpaper00gibbgoog",
      label: {
        en: "J. Willard Gibbs, Scientific Papers: On the Equilibrium of Heterogeneous Substances, the heat function for constant pressure",
        he: "ג׳ וילארד גיבס, כתבים מדעיים: על שיווי המשקל של חומרים הטרוגניים, פונקציית החום ללחץ קבוע",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rudolf_Clausius",
      label: { en: "Rudolf Clausius: the paper of 1865 and its closing summary", he: "רודולף קלאוזיוס: המאמר של 1865 והסיכום שבסופו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Internal_energy",
      label: {
        en: "Internal energy: what it includes, reference states and history",
        he: "אנרגיה פנימית: מה היא כוללת, מצבי ייחוס והיסטוריה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy_of_vaporization",
      label: {
        en: "Enthalpy of vaporisation: values for water and other substances",
        he: "מים: אנתלפיית האידוי ונתונים אחרים",
      },
      publisher: "Wikipedia",
    },
  ],
};
