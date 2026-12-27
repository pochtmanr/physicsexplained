import type { TermArticle } from "./types";

export const pvDiagram: TermArticle = {
  seo: {
    title: { en: "What Is a PV Diagram? How to Read Points, Lines and Loops", he: "מהי דיאגרמת PV? איך קוראים נקודות, קווים ולולאות" },
    description: {
      en: "A PV diagram plots the pressure of a gas against its volume. A point is a state, a line a process, an area the work, a loop an engine. Learn to read one.",
      he: "דיאגרמת PV מציגה את הלחץ של גז מול הנפח שלו. נקודה היא מצב, קו הוא תהליך, שטח הוא עבודה ולולאה היא מנוע. למדו לקרוא אותה.",
    },
  },
  definition: [
    {
      en: "A PV diagram is a graph of the pressure of a gas against its volume. Each point stands for one state of the gas, a line shows how it goes from one state to another, and the area under the line is the [[term:work-thermodynamic|work]] the gas does on the way.",
      he: "דיאגרמת PV היא גרף של הלחץ של גז מול הנפח שלו. כל נקודה מייצגת מצב אחד של הגז, קו מראה איך הוא עובר ממצב למצב, והשטח שמתחת לקו הוא [[term:work-thermodynamic|העבודה]] שהגז עושה בדרך.",
    },
    {
      en: "Volume runs along the horizontal axis and pressure up the vertical one. For a fixed amount of an [[term:ideal-gas-law|ideal gas]] the point also gives the temperature, since $T = PV/nR$. States far from both axes are hot, and states near an axis are cold. Choose a process below, move its end point, and read off all four quantities.",
      he: "הנפח נמצא על הציר האופקי והלחץ על הציר האנכי. בכמות קבועה של [[term:ideal-gas-law|גז אידאלי]] הנקודה נותנת גם את הטמפרטורה, כי $T = PV/nR$. מצבים שרחוקים משני הצירים חמים, ומצבים שקרובים לאחד הצירים קרים. בחרו תהליך, הזיזו את נקודת הסיום שלו וקראו את כל ארבעת הגדלים.",
    },
    {
      scene: "PvDiagramScene",
      caption: {
        en: "Four lines from one point, each with its own area. One mole of gas starts at 300 K and 10 litres. Pick what is kept constant and drag the end point. The dashed curve joins all states at 300 K.",
        he: "ארבעה קווים מנקודה אחת, ולכל אחד שטח משלו. מול אחד של גז מתחיל ב־⁦300 K⁩ וב־10 ליטר. בחרו מה נשאר קבוע וגררו את נקודת הסיום. העקומה המקווקוות מחברת את כל המצבים שב־⁦300 K⁩.",
      },
    },
    {
      en: "The same drawing goes by the names P–V diagram, pressure–volume diagram and, when a machine draws it from a working cylinder, indicator diagram.",
      he: "לאותו ציור קוראים גם דיאגרמת P–V, דיאגרמת לחץ–נפח, וכשמכונה מציירת אותו מתוך גליל פועל, דיאגרמת אינדיקטור.",
    },
  ],
  sections: [
    {
      title: { en: "Four shapes to know", he: "ארבע צורות שכדאי להכיר" },
      blocks: [
        {
          en: "A horizontal line is an [[term:isobaric-process|isobaric process]]: the pressure stays the same. A vertical line is an [[term:isochoric-process|isochoric]] one: the volume stays the same, and as there is no area under a vertical line, no work is done. The other two lines are curves that fall as the volume grows.",
          he: "קו אופקי הוא [[term:isobaric-process|תהליך איזובארי]]: הלחץ לא משתנה. קו אנכי הוא תהליך [[term:isochoric-process|איזוכורי]]: הנפח לא משתנה, ומכיוון שאין שטח מתחת לקו אנכי, לא נעשית עבודה. שני הקווים האחרים הם עקומות שיורדות כשהנפח גדל.",
        },
        {
          en: "The gentler curve is an [[term:isothermal-process|isotherm]], with the temperature fixed, and its shape is a hyperbola, $PV = \\text{const}$. The steeper one is an [[term:adiabatic-process|adiabat]], where no heat gets in and the gas cools as it expands. Where the two cross, the adiabat is steeper by the factor [[term:adiabatic-exponent|γ]]. At 249 kPa and 10 litres the isotherm drops by 25 kPa per litre, and the adiabat of a monatomic gas, with $\\gamma = 5/3$, by 42.",
          he: "העקומה המתונה יותר היא [[term:isothermal-process|איזותרמה]], שבה הטמפרטורה קבועה, וצורתה היפרבולה, $PV = \\text{const}$. התלולה יותר היא [[term:adiabatic-process|אדיאבטה]], שבה חום לא נכנס והגז מתקרר כשהוא מתפשט. בנקודת החיתוך שלהן האדיאבטה תלולה יותר פי [[term:adiabatic-exponent|γ]]. ב־⁦249 kPa⁩ וב־10 ליטר האיזותרמה יורדת ב־⁦25 kPa⁩ לכל ליטר, והאדיאבטה של גז חד־אטומי, עם $\\gamma = 5/3$, ב־42.",
        },
        {
          en: "Two isotherms never meet, because one state cannot have two temperatures. The isotherm further from the axes is the hotter one.",
          he: "שתי איזותרמות לא נפגשות לעולם, כי למצב אחד לא יכולות להיות שתי טמפרטורות. האיזותרמה שרחוקה יותר מהצירים היא החמה יותר.",
        },
      ],
    },
    {
      title: { en: "Reading an area", he: "איך קוראים שטח" },
      blocks: [
        {
          en: "To find the work, look at the region between the line and the volume axis, all the way down to zero pressure. If the pressure axis on your graph does not begin at zero, the area you see is too small. Kilopascals times litres are joules.",
          he: "כדי למצוא את העבודה, הסתכלו על האזור שבין הקו לציר הנפח, עד למטה, ללחץ אפס. אם ציר הלחץ בגרף שלכם לא מתחיל באפס, השטח שאתם רואים קטן מדי. קילו־פסקל כפול ליטר הם ג׳אול.",
        },
        {
          en: "Direction matters. Towards larger volume the gas does work and the area counts as positive. Towards smaller volume work is done on the gas and it counts as negative. The [[term:heat|heat]] is not an area on this diagram. It follows from the first law, once the work and the change of [[term:internal-energy|internal energy]] are known.",
          he: "הכיוון חשוב. לעבר נפח גדול יותר הגז עושה עבודה, והשטח נחשב חיובי. לעבר נפח קטן יותר נעשית עבודה על הגז, והשטח נחשב שלילי. [[term:heat|החום]] אינו שטח בדיאגרמה הזאת. הוא מתקבל מהחוק הראשון, אחרי שיודעים את העבודה ואת השינוי ב[[term:internal-energy|אנרגיה הפנימית]].",
        },
      ],
    },
    {
      title: { en: "Loops: engines and refrigerators", he: "לולאות: מנועים ומקררים" },
      blocks: [
        {
          en: "A line that comes back to its starting point is a cycle. The work on the way out and the work on the way back partly cancel, and what is left is the area inside the loop.",
          he: "קו שחוזר לנקודת ההתחלה שלו הוא מחזור. העבודה בדרך הלוך והעבודה בדרך חזור מבטלות זו את זו בחלקן, ומה שנשאר הוא השטח שבתוך הלולאה.",
        },
        {
          scene: "CycleWorkScene",
          caption: {
            en: "Walk round a loop once, and the area inside is the net work. Heat enters on two sides and leaves on the other two. Turn the direction round and the loop takes in work instead of giving it.",
            he: "הקיפו את הלולאה פעם אחת, והשטח שבתוכה הוא העבודה נטו. חום נכנס בשתי צלעות ויוצא בשתי האחרות. הפכו את הכיוון, והלולאה תקלוט עבודה במקום לתת אותה.",
          },
        },
        {
          en: "Clockwise, the gas expands at high pressure and is pushed back at low pressure, so it delivers work. That is a [[term:heat-engine|heat engine]]. The loop shown gives 2245 J from 11 599 J of heat. Anticlockwise, work goes in and heat is carried from cold to hot, as in a [[term:refrigerator|refrigerator]].",
          he: "עם כיוון השעון, הגז מתפשט בלחץ גבוה ונדחף חזרה בלחץ נמוך, ולכן הוא מספק עבודה. זהו [[term:heat-engine|מנוע חום]]. הלולאה שבאיור נותנת ⁦2245 J⁩ מתוך ⁦11,599 J⁩ של חום. נגד כיוון השעון, עבודה נכנסת וחום מועבר מהקר אל החם, כמו ב[[term:refrigerator|מקרר]].",
        },
        {
          en: "The heart draws a loop too. If you plot the pressure in the left ventricle against its volume, each beat runs anticlockwise, because it is the muscle that does work on the blood. The width of the loop is the volume pumped, about 70 mL at rest.",
          he: "גם הלב מצייר לולאה. אם משרטטים את הלחץ בחדר השמאלי של הלב מול הנפח שלו, כל פעימה מתקדמת נגד כיוון השעון, כי השריר הוא שעושה עבודה על הדם. רוחב הלולאה הוא הנפח שנשאב, בערך ⁦70 mL⁩ במנוחה.",
        },
      ],
    },
    {
      title: { en: "What it cannot show", he: "מה היא לא יכולה להראות" },
      blocks: [
        {
          en: "A point needs one pressure for the whole gas. In an explosion, or when a tap is opened to a vacuum, the pressure differs from place to place and there is no point to draw. Only the beginning and the end can be marked. A solid line on the diagram is therefore a claim that the change was [[term:quasi-static-process|quasi-static]].",
          he: "נקודה דורשת לחץ אחד לכל הגז. בפיצוץ, או כשפותחים ברז אל ריק, הלחץ שונה ממקום למקום ואין נקודה שאפשר לצייר. אפשר לסמן רק את ההתחלה ואת הסוף. לכן קו רציף בדיאגרמה הוא טענה שהשינוי היה [[term:quasi-static-process|קוואזי־סטטי]].",
        },
        {
          en: "The diagram also hides the time. The same line may take a second or a day. And for a vapour that condenses, the isotherm is not a hyperbola: it has a flat stretch, along which the volume shrinks at constant pressure while gas turns into liquid.",
          he: "הדיאגרמה מסתירה גם את הזמן. אותו קו יכול להימשך שנייה או יום. ובאדים שמתעבים האיזותרמה אינה היפרבולה: יש בה קטע אופקי, שלאורכו הנפח קטן בלחץ קבוע בזמן שהגז נעשה נוזל.",
        },
        {
          en: "To draw loops yourself with a box of moving molecules beside the graph, open the [[/play/gas-lab|Gas Lab]]. For the reasoning behind the areas, read [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]].",
          he: "כדי לצייר לולאות בעצמכם, עם תיבה של מולקולות נעות לצד הגרף, פתחו את [[/play/gas-lab|מעבדת הגז]]. את ההסבר שמאחורי השטחים תמצאו בעמוד על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "W = \\int_{V_1}^{V_2} P\\,dV",
      text: {
        en: "Area under a line: the work done by the gas. Negative when the line runs towards smaller volume.",
        he: "השטח שמתחת לקו: העבודה שהגז עושה. היא שלילית כשהקו מתקדם לעבר נפח קטן יותר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "W_{\\text{net}} = \\oint P\\,dV = Q_{\\text{net}}",
      text: { en: "Area inside a loop: the net work of one cycle, equal to the net heat taken in.", he: "השטח שבתוך לולאה: העבודה נטו במחזור אחד, ששווה לחום נטו שנקלט." },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "T = \\frac{PV}{nR}",
      text: {
        en: "Temperature at any point, for n moles of ideal gas. One mole at 200 kPa and 20 L is at 481 K.",
        he: "הטמפרטורה בכל נקודה, עבור n מולים של גז אידאלי. מול אחד ב־⁦200 kPa⁩ וב־⁦20 L⁩ נמצא ב־⁦481 K⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "\\left(\\frac{dP}{dV}\\right)_{\\text{adiabat}} = -\\gamma\\,\\frac{P}{V} = \\gamma\\left(\\frac{dP}{dV}\\right)_{\\text{isotherm}}",
      text: { en: "Slopes of the two curves through one point. The adiabat is steeper by the factor γ.", he: "השיפועים של שתי העקומות דרך נקודה אחת. האדיאבטה תלולה יותר פי γ." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
  ],
  table: {
    title: { en: "The shapes and what they mean", he: "הצורות ומה הן אומרות" },
    intro: {
      en: "The numbers are for one mole of a monatomic ideal gas that starts at 300 K, 10 L and 249 kPa. The first three rows end at 25 L, the fourth at 100 kPa.",
      he: "המספרים הם למול אחד של גז אידאלי חד־אטומי שמתחיל ב־⁦300 K⁩, ⁦10 L⁩ ו־⁦249 kPa⁩. שלוש השורות הראשונות מסתיימות ב־⁦25 L⁩, והרביעית ב־⁦100 kPa⁩.",
    },
    header: [
      { en: "Line on the diagram", he: "הקו בדיאגרמה" },
      { en: "What is constant", he: "מה קבוע" },
      { en: "Work of the gas", he: "העבודה של הגז" },
      { en: "Heat taken in", he: "החום שנקלט" },
    ],
    rows: [
      [
        { en: "Horizontal", he: "אופקי" },
        { en: "pressure (isobaric)", he: "הלחץ (איזובארי)" },
        { en: "3742 J", he: "⁦3742 J⁩" },
        { en: "9354 J", he: "⁦9354 J⁩" },
      ],
      [
        { en: "Hyperbola", he: "היפרבולה" },
        { en: "temperature (isothermal)", he: "הטמפרטורה (איזותרמי)" },
        { en: "2286 J", he: "⁦2286 J⁩" },
        { en: "2286 J", he: "⁦2286 J⁩" },
      ],
      [
        { en: "Steeper curve", he: "עקומה תלולה יותר" },
        { en: "no heat (adiabatic)", he: "אין חום (אדיאבטי)" },
        { en: "1710 J", he: "⁦1710 J⁩" },
        { en: "0", he: "0" },
      ],
      [
        { en: "Vertical", he: "אנכי" },
        { en: "volume (isochoric)", he: "הנפח (איזוכורי)" },
        { en: "0", he: "0" },
        { en: "−2242 J", he: "⁦−2242 J⁩" },
      ],
      [
        { en: "Loop, clockwise", he: "לולאה, עם כיוון השעון" },
        { en: "returns to the start: an engine", he: "חוזרת להתחלה: מנוע" },
        { en: "positive, the area inside", he: "חיובית, השטח שבפנים" },
        { en: "net heat in, equal to the work", he: "חום נטו נכנס, שווה לעבודה" },
      ],
      [
        { en: "Loop, anticlockwise", he: "לולאה, נגד כיוון השעון" },
        { en: "returns to the start: a refrigerator", he: "חוזרת להתחלה: מקרר" },
        { en: "negative, the area inside", he: "שלילית, השטח שבפנים" },
        { en: "net heat out, equal to the work put in", he: "חום נטו יוצא, שווה לעבודה שהושקעה" },
      ],
    ],
  },
  timeline: [
    {
      year: "1796",
      title: { en: "A pencil on an engine", he: "עיפרון על מנוע" },
      text: {
        en: "At Boulton & Watt, [[person:james-watt|James Watt]]'s assistant John Southern makes a steam engine draw its own pressure against the position of its piston. The firm keeps the instrument secret.",
        he: "בחברת בולטון וואט, ג׳ון סאות׳רן, העוזר של [[person:james-watt|ג׳יימס ואט]], גורם למנוע קיטור לצייר את הלחץ של עצמו מול מיקום הבוכנה. החברה שומרת את המכשיר בסוד.",
      },
    },
    {
      year: "1822",
      title: { en: "The secret is out", he: "הסוד נחשף" },
      text: { en: "A letter in the *Quarterly Journal of Science* describes the indicator to the public.", he: "מכתב ב־*Quarterly Journal of Science* מתאר לציבור את האינדיקטור." },
    },
    {
      year: "1834",
      title: { en: "Into physics", he: "אל הפיזיקה" },
      text: {
        en: "[[person:benoit-clapeyron|Benoît Clapeyron]] uses pressure and volume axes to explain [[person:sadi-carnot|Sadi Carnot]]'s ideal engine, which Carnot had described in words. Others meet the theory through his drawing.",
        he: "[[person:benoit-clapeyron|בנואה קלפרון]] משתמש בצירים של לחץ ונפח כדי להסביר את המנוע האידאלי של [[person:sadi-carnot|סאדי קרנו]], שקרנו תיאר במילים. אחרים מכירים את התאוריה דרך הציור שלו.",
      },
    },
    {
      year: "1869",
      title: { en: "A gas that turns liquid", he: "גז שנעשה נוזל" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] publishes curves for carbon dioxide at several temperatures, with the axes the other way round from today. Above about 31 °C the flat stretch of condensation is gone.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] מפרסם עקומות של פחמן דו־חמצני בכמה טמפרטורות, עם צירים הפוכים ממה שמקובל היום. מעל ⁦31 °C⁩ בערך הקטע האופקי של העיבוי נעלם.",
      },
    },
    {
      year: "1873",
      title: { en: "Other axes", he: "צירים אחרים" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] opens his first paper by noting that such diagrams are in general use, and shows what is gained by plotting temperature against entropy instead.",
        he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] פותח את מאמרו הראשון בהערה שדיאגרמות כאלה נמצאות בשימוש נרחב, ומראה מה מרוויחים כשמשרטטים במקום זה טמפרטורה מול אנטרופיה.",
      },
    },
    {
      year: "1899",
      title: { en: "The heart", he: "הלב" },
      text: {
        en: "The physiologist Otto Frank gives the pressure–volume loop of the heart a mathematical description.",
        he: "הפיזיולוג אוטו פרנק נותן ללולאת הלחץ–נפח של הלב תיאור מתמטי.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does a PV diagram show?", he: "מה מראה דיאגרמת PV?" },
      answer: {
        en: "The pressure and volume of a gas at each stage of a change. From it you can also read the temperature of an ideal gas, the work done, and, for a cycle, whether the machine is an engine or a refrigerator.",
        he: "את הלחץ והנפח של גז בכל שלב של שינוי. אפשר לקרוא ממנה גם את הטמפרטורה של גז אידאלי, את העבודה שנעשתה, ובמחזור גם אם המכונה היא מנוע או מקרר.",
      },
    },
    {
      question: { en: "How do you find work from a PV diagram?", he: "איך מוצאים עבודה מדיאגרמת PV?" },
      answer: {
        en: "Measure the area between the line and the volume axis, down to zero pressure. For a horizontal line it is a rectangle. For a straight sloping line it is the average pressure times the change of volume. For a closed loop take the area inside.",
        he: "מודדים את השטח שבין הקו לציר הנפח, עד ללחץ אפס. בקו אופקי זה מלבן. בקו ישר משופע זה הלחץ הממוצע כפול השינוי בנפח. בלולאה סגורה לוקחים את השטח שבפנים.",
      },
    },
    {
      question: { en: "Why is an adiabatic curve steeper than an isothermal one?", he: "למה עקומה אדיאבטית תלולה יותר מאיזותרמית?" },
      answer: {
        en: "Along the isotherm the pressure falls only because the gas spreads out. Along the adiabat it also cools, because no heat comes in to replace the energy it spends on work. Both effects lower the pressure.",
        he: "לאורך האיזותרמה הלחץ יורד רק כי הגז מתפרס על נפח גדול יותר. לאורך האדיאבטה הוא גם מתקרר, כי לא נכנס חום שיחליף את האנרגיה שהוא מוציא על עבודה. שתי ההשפעות מורידות את הלחץ.",
      },
    },
    {
      question: { en: "Does clockwise mean an engine or a refrigerator?", he: "עם כיוון השעון זה מנוע או מקרר?" },
      answer: {
        en: "Clockwise is an engine, with pressure on the vertical axis and volume on the horizontal one. The gas expands at high pressure and is compressed at low pressure, so it gives more work than it takes.",
        he: "עם כיוון השעון זה מנוע, כשהלחץ על הציר האנכי והנפח על האופקי. הגז מתפשט בלחץ גבוה ונדחס בלחץ נמוך, ולכן הוא נותן יותר עבודה ממה שהוא מקבל.",
      },
    },
    {
      question: { en: "Is an indicator diagram the same as a PV diagram?", he: "האם דיאגרמת אינדיקטור היא אותו דבר כמו דיאגרמת PV?" },
      answer: {
        en: "The axes are the same. An indicator diagram is recorded from a real cylinder, whose gas is drawn in and blown out on each cycle. A textbook PV diagram follows one fixed amount of gas through ideal steps.",
        he: "הצירים זהים. דיאגרמת אינדיקטור נרשמת מגליל אמיתי, שהגז נשאב לתוכו ונפלט ממנו בכל מחזור. דיאגרמת PV בספר לימוד עוקבת אחרי כמות קבועה אחת של גז בשלבים אידאליים.",
      },
    },
  ],
  related: [
    "work-thermodynamic",
    "isothermal-process",
    "adiabatic-process",
    "isobaric-process",
    "isochoric-process",
    "heat-engine",
    "carnot-cycle",
    "quasi-static-process",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Pressure%E2%80%93volume_diagram",
      label: { en: "Pressure–volume diagram, with the loop of the heart", he: "דיאגרמת לחץ–נפח, עם הלולאה של הלב" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Indicator_diagram",
      label: { en: "Indicator diagram: Watt, Southern and Clapeyron", he: "דיאגרמת אינדיקטור: ואט, סאות׳רן וקלפרון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://collection.sciencemuseumgroup.org.uk/objects/co51439/watts-steam-engine-indicator-indicator",
      label: { en: "Watt's steam engine indicator", he: "האינדיקטור של ואט למנוע קיטור" },
      publisher: "Science Museum",
    },
    {
      url: "https://en.wikisource.org/wiki/Scientific_Papers_of_Josiah_Willard_Gibbs,_Volume_1/Chapter_I",
      label: { en: "Gibbs, Graphical methods in the thermodynamics of fluids", he: "גיבס, שיטות גרפיות בתרמודינמיקה של זורמים" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thomas_Andrews_(scientist)",
      label: { en: "Andrews and the curves of carbon dioxide", he: "אנדרוז והעקומות של פחמן דו־חמצני" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy",
      label: { en: "Work as an area on the diagram", he: "עבודה כשטח בדיאגרמה" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology",
      label: { en: "Volume of blood pumped by one heartbeat", he: "נפח הדם שהלב שואב בפעימה אחת" },
      publisher: "OpenStax",
    },
  ],
};
