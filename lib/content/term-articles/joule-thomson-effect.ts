import type { TermArticle } from "./types";

export const jouleThomsonEffect: TermArticle = {
  seo: {
    title: { en: "Joule–Thomson Effect: Why a Gas Cools Through a Valve", he: "אפקט ג׳ול–תומסון: למה גז מתקרר בשסתום" },
    description: { en: "A real gas changes temperature when it is pressed through a valve or porous plug. Why nitrogen cools and helium warms, inversion temperatures, real values.", he: "גז אמיתי משנה את הטמפרטורה שלו כשהוא נדחק דרך שסתום או פקק נקבובי. למה חנקן מתקרר והליום מתחמם, מהי טמפרטורת ההיפוך, וערכים אמיתיים." },
  },
  definition: [
    { en: "The Joule–Thomson effect is the change of temperature of a gas that is pressed through a narrow valve or a porous plug, from high to low pressure, without exchanging heat. Most gases come out colder. At room temperature hydrogen, helium and neon come out warmer.", he: "אפקט ג׳ול–תומסון הוא השינוי בטמפרטורה של גז שנדחק דרך שסתום צר או פקק נקבובי, מלחץ גבוה ללחץ נמוך, בלי להחליף חום. רוב הגזים יוצאים קרים יותר. בטמפרטורת החדר מימן, הליום וניאון יוצאים חמים יותר." },
    { en: "Air that falls from 40 bar to 1 bar in this way cools from 300 K to about 292 K. Carbon dioxide falls by 54 K. Nothing outside the pipe takes heat from the gas. The cooling comes from inside: the molecules attract each other, and as they move apart they pay for it with their speed.", he: "אוויר שיורד כך מ־⁦40 bar⁩ ל־⁦1 bar⁩ מתקרר מ־⁦300 K⁩ לכ־⁦292 K⁩. פחמן דו־חמצני יורד ב־⁦54 K⁩. שום דבר מחוץ לצינור לא לוקח חום מהגז. הקירור בא מבפנים: המולקולות מושכות זו את זו, וכשהן מתרחקות הן משלמות על כך במהירות שלהן." },
    {
      scene: "PorousPlugScene",
      caption: { en: "A gas is pressed through a plug, and its temperature changes. One piston pushes the dense gas in, the thin gas behind the plug pushes the other one out. The thermometer shows the change. Compare nitrogen with carbon dioxide, then try helium.", he: "גז נדחק דרך פקק, והטמפרטורה שלו משתנה. בוכנה אחת דוחפת פנימה את הגז הצפוף, והגז הדליל שאחרי הפקק דוחף החוצה את הבוכנה השנייה. מד־החום מראה את השינוי. השוו חנקן לפחמן דו־חמצני, ואחר כך נסו הליום." },
    },
    { en: "In an ideal gas, whose molecules neither attract each other nor take up room, there is no effect at all. The effect is also a main tool of [[term:cryogenics|cryogenics]]: a valve has no moving part in the cold, and with it air, hydrogen and helium were made liquid.", he: "בגז אידאלי, שהמולקולות שלו לא מושכות זו את זו ולא תופסות מקום, אין אפקט בכלל. האפקט הוא גם כלי מרכזי ב[[term:cryogenics|קריוגניקה]]: לשסתום אין חלק נע באזור הקר, ובעזרתו הפכו לנוזל אוויר, מימן והליום." },
  ],
  sections: [
    {
      title: { en: "What stays the same", he: "מה נשאר קבוע" },
      blocks: [
        { en: "Follow one portion of gas. The gas behind it pushes it into the plug and does the work $P_1V_1$. On the far side it pushes other gas away and does the work $P_2V_2$. No heat passes the walls, so its [[term:internal-energy|internal energy]] changes by the difference of the two.", he: "עקבו אחרי מנה אחת של גז. הגז שמאחוריה דוחף אותה אל תוך הפקק ועושה את העבודה $P_1V_1$. בצד האחר היא דוחפת מלפניה גז אחר ועושה את העבודה $P_2V_2$. שום חום לא עובר דרך הדפנות, ולכן [[term:internal-energy|האנרגיה הפנימית]] שלה משתנה בהפרש בין השתיים." },
        { en: "Sort this by before and after, and one quantity comes out equal on both sides, $U + PV$. It is the [[term:enthalpy|enthalpy]]. Passing through a valve leaves the enthalpy of a gas as it was, however rough the way.", he: "סדרו את זה לפי ״לפני״ ו״אחרי״, וגודל אחד יוצא שווה בשני הצדדים, $U + PV$. זו ה[[term:enthalpy|אנתלפיה]]. מעבר בשסתום משאיר את האנתלפיה של הגז כפי שהייתה, גם אם הדרך סוערת." },
        { en: "The internal energy may even rise. Nitrogen from 40 bar gains 57 J per mole from the two pushes and still comes out 7.9 K colder. Pulling its molecules apart costs more than that, and the rest comes out of their motion.", he: "האנרגיה הפנימית יכולה אפילו לעלות. חנקן מ־⁦40 bar⁩ מרוויח משתי הדחיפות ⁦57 J⁩ למול, ובכל זאת יוצא קר יותר ב־⁦7.9 K⁩. להרחיק את המולקולות שלו זו מזו עולה יותר מזה, והשאר בא מהתנועה שלהן." },
      ],
    },
    {
      title: { en: "Cooling or warming: a contest", he: "קירור או חימום: תחרות" },
      blocks: [
        { en: "Two properties of molecules pull in opposite directions. Their attraction cools a gas that expands. The room they take up does the reverse. It makes the dense gas press harder than an ideal one, so more work is done on the gas at the entrance than it gives back at the exit.", he: "שתי תכונות של מולקולות מושכות לכיוונים מנוגדים. המשיכה ביניהן מקררת גז שמתפשט. המקום שהן תופסות עושה את ההפך. בגללו הגז הצפוף לוחץ חזק יותר מגז אידאלי, ולכן העבודה שנעשית על הגז בכניסה גדולה מזו שהוא מחזיר ביציאה." },
        { en: "Which one wins depends on the temperature. In a cold gas the molecules are slow and the attraction counts for much. In a hot gas they fly past each other and their size matters more. In between lies the *inversion temperature*, where the two cancel. Below it a gas cools in a valve, above it the gas warms.", he: "מי מנצחת, זה תלוי בטמפרטורה. בגז קר המולקולות איטיות, והמשיכה חשובה מאוד. בגז חם הן חולפות זו על פני זו במהירות, והגודל שלהן חשוב יותר. באמצע נמצאת *טמפרטורת ההיפוך*, שבה השתיים מתקזזות. מתחתיה גז מתקרר בשסתום, ומעליה הוא מתחמם." },
        {
          scene: "JouleThomsonInversionScene",
          caption: { en: "Below its inversion temperature a gas cools in a valve. Each curve shows how far a gas cools for one bar of pressure drop, by the van der Waals formula. In the tinted band it warms. The ring marks where the change of sign was measured. Start hydrogen at room temperature, then cool it.", he: "מתחת לטמפרטורת ההיפוך שלו גז מתקרר בשסתום. כל עקומה מראה בכמה מתקרר גז על כל בר של ירידת לחץ, לפי נוסחת ואן דר ואלס. ברצועה הצבועה הוא מתחמם. הטבעת מסמנת איפה נמדד היפוך הסימן. התחילו במימן בטמפרטורת החדר, ואז קררו אותו." },
        },
        { en: "At low pressure the turning point is 607 K for nitrogen, 204 K for hydrogen and 43 K for helium. The [[term:van-der-waals-equation|van der Waals equation]] gives 852, 224 and 35 K: the right order, and a rough guess. At higher pressure the turning point lies lower.", he: "בלחץ נמוך נקודת המפנה היא ⁦607 K⁩ לחנקן, ⁦204 K⁩ למימן ו־⁦43 K⁩ להליום. [[term:van-der-waals-equation|משוואת ואן דר ואלס]] נותנת 852, 224 ו־⁦35 K⁩: הסדר נכון, והניחוש גס. בלחץ גבוה יותר נקודת המפנה נמוכה יותר." },
      ],
    },
    {
      title: { en: "How a small effect makes liquid air", he: "איך אפקט קטן מייצר אוויר נוזלי" },
      blocks: [
        { en: "A quarter of a degree for each bar does not look like much. Even from 200 bar, air at room temperature falls by only about 34 K, and it would have to lose more than 200 to become liquid. In 1895 William Hampson in England and Carl von Linde in Germany found the same way out. They led the cooled gas back along the pipe with the gas still to come.", he: "רבע מעלה לכל בר לא נראית הרבה. אפילו מ־⁦200 bar⁩ אוויר בטמפרטורת החדר יורד רק בכ־⁦34 K⁩, והוא צריך לאבד יותר מ־200 כדי להיעשות נוזל. ב־1895 מצאו ויליאם המפסון באנגליה וקרל פון לינדה בגרמניה את אותו מוצא. הם החזירו את הגז שהתקרר לאורך הצינור של הגז שעוד לא הגיע לשסתום." },
        { en: "So the next portion reaches the valve already colder and leaves it colder still. Step by step the cold gathers at the valve, until part of the gas drips out as a liquid. It helps that the effect grows as the gas gets colder.", he: "כך המנה הבאה מגיעה לשסתום כבר קרה יותר, ויוצאת ממנו קרה עוד יותר. צעד אחר צעד הקור נאסף ליד השסתום, עד שחלק מהגז מטפטף החוצה כנוזל. עוזר גם שהאפקט גדל ככל שהגז קר יותר." },
        { en: "For hydrogen and helium the valve would do harm at room temperature. They have to be brought below their inversion temperature first, hydrogen with liquid air and helium with liquid hydrogen. That is how [[person:james-dewar|James Dewar]] made liquid hydrogen in 1898 and [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] liquid helium in 1908. The instrument for the longest waves on the Webb space telescope is cooled the same way: helium, cooled beforehand, is let through a throttle and keeps the detectors below 7 K.", he: "במימן ובהליום השסתום היה מזיק בטמפרטורת החדר. קודם צריך להביא אותם אל מתחת לטמפרטורת ההיפוך שלהם, את המימן באוויר נוזלי ואת ההליום במימן נוזלי. כך הפיק [[person:james-dewar|ג׳יימס דיואר]] מימן נוזלי ב־1898, ו[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] הליום נוזלי ב־1908. המכשיר של טלסקופ החלל ג׳יימס ווב לגלים הארוכים ביותר מקורר באותה דרך: הליום שקורר מראש עובר דרך מצערת, ושומר את הגלאים מתחת ל־⁦7 K⁩." },
      ],
    },
    {
      title: { en: "What it is not", he: "מה הוא לא" },
      blocks: [
        { en: "It is not the cooling of a gas that pushes a piston. There the gas does work on something outside and usually cools far more, in an ideal gas too. It is not [[term:free-expansion|free expansion]] into an empty vessel either. There no work is done at all and the internal energy stays the same, while in a valve the enthalpy does.", he: "זה לא הקירור של גז שדוחף בוכנה. שם הגז עושה עבודה על משהו בחוץ, ובדרך כלל מתקרר הרבה יותר, גם אם הוא אידאלי. זו גם לא [[term:free-expansion|התפשטות חופשית]] אל כלי ריק. שם לא נעשית עבודה בכלל והאנרגיה הפנימית נשארת קבועה, ואילו בשסתום נשארת קבועה האנתלפיה." },
        { en: "And a spray can that gets cold in the hand is mostly something else. It holds a liquid under pressure, which boils as you spray and takes its [[term:latent-heat|latent heat]] from the can. In the throttle of a [[term:vapour-compression-cycle|refrigerator]] both things happen at once: the enthalpy stays the same, and the cold comes from liquid that boils on the way.", he: "וכשמכל תרסיס מתקרר ביד, זה בעיקר משהו אחר. יש בו נוזל בלחץ, שרותח בזמן הריסוס ולוקח מהמכל את ה[[term:latent-heat|חום הכמוס]] שלו. במצערת של [[term:vapour-compression-cycle|מקרר]] שני הדברים קורים יחד: האנתלפיה נשארת קבועה, והקור בא מנוזל שרותח בדרך." },
        { en: "The formula for the effect is derived in our topic on [[/thermodynamics/the-approach-to-absolute-zero|the approach to absolute zero]].", he: "הנוסחה של האפקט מוכחת בעמוד [[/thermodynamics/the-approach-to-absolute-zero|הדרך אל האפס המוחלט]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "H_1 = H_2, \\qquad H = U + PV",
      text: { en: "What a valve keeps the same: the enthalpy H, if no heat enters or leaves and the speed of the flow can be neglected.", he: "מה ששסתום משאיר קבוע: האנתלפיה ⁦H⁩, אם חום לא נכנס ולא יוצא ואפשר להזניח את מהירות הזרימה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    },
    {
      tex: "\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H",
      text: { en: "The Joule–Thomson coefficient: the change of temperature for each unit of pressure at constant enthalpy. Pressure falls in a valve, so a positive value means cooling.", he: "מקדם ג׳ול–תומסון: השינוי בטמפרטורה לכל יחידת לחץ, באנתלפיה קבועה. בשסתום הלחץ יורד, ולכן ערך חיובי פירושו קירור." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    },
    {
      tex: "\\mu_{JT} \\approx \\frac{1}{C_P}\\left(\\frac{2a}{RT} - b\\right)",
      text: { en: "For a thin van der Waals gas. The number a stands for the attraction of the molecules, b for their size, and C_P is the heat capacity of a mole at constant pressure.", he: "לגז ואן דר ואלס דליל. המספר ⁦a⁩ מייצג את המשיכה בין המולקולות, ⁦b⁩ את הגודל שלהן, ו־⁦C_P⁩ הוא קיבול החום של מול בלחץ קבוע." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    },
    {
      tex: "T_{\\text{inv}} = \\frac{2a}{Rb}",
      text: { en: "The temperature at which the two terms cancel. It comes out too high for nitrogen and too low for helium, because the van der Waals gas is only a model.", he: "הטמפרטורה שבה שני האיברים מתקזזים. היא יוצאת גבוהה מדי לחנקן ונמוכה מדי להליום, כי גז ואן דר ואלס הוא רק מודל." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    },
  ],
  table: {
    title: { en: "Real gases through a valve", he: "גזים אמיתיים בשסתום" },
    intro: { en: "All start at 300 K. The first column of numbers is for a small step near ordinary pressure, the second for a fall from 40 bar to 1 bar. Calculated from tables of measured properties.", he: "כולם מתחילים ב־⁦300 K⁩. טור המספרים הראשון הוא לצעד קטן קרוב ללחץ רגיל, והשני לירידה מ־⁦40 bar⁩ ל־⁦1 bar⁩. חושב מטבלאות של תכונות מדודות." },
    header: [
      { en: "Gas", he: "הגז" },
      { en: "Change for 1 bar", he: "שינוי לכל ⁦1 bar⁩" },
      { en: "From 40 bar it comes out at", he: "מ־⁦40 bar⁩ הוא יוצא ב־" },
    ],
    rows: [
      [
        { en: "Carbon dioxide", he: "פחמן דו־חמצני" },
        { en: "1.08 K colder", he: "קר יותר ב־⁦1.08 K⁩" },
        { en: "246.1 K", he: "⁦246.1 K⁩" },
      ],
      [
        { en: "Methane", he: "מתאן" },
        { en: "0.43 K colder", he: "קר יותר ב־⁦0.43 K⁩" },
        { en: "282.6 K", he: "⁦282.6 K⁩" },
      ],
      [
        { en: "Argon", he: "ארגון" },
        { en: "0.36 K colder", he: "קר יותר ב־⁦0.36 K⁩" },
        { en: "286.0 K", he: "⁦286.0 K⁩" },
      ],
      [
        { en: "Air", he: "אוויר" },
        { en: "0.23 K colder", he: "קר יותר ב־⁦0.23 K⁩" },
        { en: "291.6 K", he: "⁦291.6 K⁩" },
      ],
      [
        { en: "Nitrogen", he: "חנקן" },
        { en: "0.21 K colder", he: "קר יותר ב־⁦0.21 K⁩" },
        { en: "292.1 K", he: "⁦292.1 K⁩" },
      ],
      [
        { en: "Hydrogen", he: "מימן" },
        { en: "0.03 K warmer", he: "חם יותר ב־⁦0.03 K⁩" },
        { en: "301.2 K", he: "⁦301.2 K⁩" },
      ],
      [
        { en: "Helium", he: "הליום" },
        { en: "0.06 K warmer", he: "חם יותר ב־⁦0.06 K⁩" },
        { en: "302.4 K", he: "⁦302.4 K⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1845",
      title: { en: "Joule's first try", he: "הניסיון הראשון של ג׳ול" },
      text: { en: "[[person:james-prescott-joule|James Joule]] lets compressed air rush into an empty vessel under water and finds no change of temperature. His water bath is far too large to show a small one.", he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] נותן לאוויר דחוס לפרוץ אל כלי ריק בתוך מים, ולא מוצא שינוי בטמפרטורה. אמבט המים שלו גדול מכדי להראות שינוי קטן." },
    },
    {
      year: "1852",
      title: { en: "The porous plug", he: "הפקק הנקבובי" },
      text: { en: "Joule and William Thomson, later [[person:lord-kelvin|Lord Kelvin]], press air through a plug instead, in a steady flow, and find that it comes out colder.", he: "ג׳ול וויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], דוחקים אוויר דרך פקק בזרם קבוע, ומגלים שהוא יוצא קר יותר." },
    },
    {
      year: "1895",
      title: { en: "Liquid air", he: "אוויר נוזלי" },
      text: { en: "William Hampson applies for a patent on 23 May and Carl von Linde on 5 June: the cooled gas is led back to cool the gas that follows.", he: "ויליאם המפסון מגיש בקשה לפטנט ב־23 במאי וקרל פון לינדה ב־5 ביוני: הגז שהתקרר מוחזר כדי לקרר את הגז שבא אחריו." },
    },
    {
      year: "1898",
      title: { en: "Liquid hydrogen", he: "מימן נוזלי" },
      text: { en: "[[person:james-dewar|James Dewar]] cools compressed hydrogen beforehand, lets it through a valve and collects the liquid at 20 K.", he: "[[person:james-dewar|ג׳יימס דיואר]] מקרר מראש מימן דחוס, מעביר אותו בשסתום ואוסף את הנוזל ב־⁦20 K⁩." },
    },
    {
      year: "1908",
      title: { en: "Liquid helium", he: "הליום נוזלי" },
      text: { en: "In Leiden [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] does the same with helium, cooled first with liquid hydrogen, and reaches 4 K.", he: "בליידן עושה [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] אותו דבר בהליום, שקורר קודם במימן נוזלי, ומגיע ל־⁦4 K⁩." },
    },
    {
      year: "2021",
      title: { en: "A valve in space", he: "שסתום בחלל" },
      text: { en: "The Webb space telescope is launched with a helium cooler that ends in a Joule–Thomson stage.", he: "טלסקופ החלל ג׳יימס ווב משוגר עם מקרר הליום שמסתיים בשלב ג׳ול–תומסון." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Joule–Thomson effect in simple words?", he: "מהו אפקט ג׳ול–תומסון במילים פשוטות?" },
      answer: { en: "A gas changes temperature when it squeezes through a narrow opening to a lower pressure. Most gases get colder, because their molecules attract each other and slow down as they move apart.", he: "גז משנה את הטמפרטורה שלו כשהוא נדחק דרך פתח צר אל לחץ נמוך יותר. רוב הגזים מתקררים, כי המולקולות שלהם מושכות זו את זו ומאיטות כשהן מתרחקות." },
    },
    {
      question: { en: "Why do hydrogen and helium warm up?", he: "למה מימן והליום מתחממים?" },
      answer: { en: "Their molecules attract each other so weakly that at room temperature their size matters more. The gas is above its inversion temperature, 204 K for hydrogen and 43 K for helium. Cooled below that, they too get colder in a valve.", he: "המולקולות שלהם מושכות זו את זו חלש כל כך, שבטמפרטורת החדר הגודל שלהן חשוב יותר. הגז נמצא מעל טמפרטורת ההיפוך שלו, ⁦204 K⁩ במימן ו־⁦43 K⁩ בהליום. אם מקררים אותם אל מתחת לזה, גם הם מתקררים בשסתום." },
    },
    {
      question: { en: "Does an ideal gas show the effect?", he: "האם האפקט קיים בגז אידאלי?" },
      answer: { en: "No. The enthalpy of an ideal gas depends on its temperature alone. A valve leaves the enthalpy unchanged, so the temperature stays too.", he: "לא. האנתלפיה של גז אידאלי תלויה רק בטמפרטורה שלו. שסתום לא משנה את האנתלפיה, ולכן גם הטמפרטורה נשארת." },
    },
    {
      question: { en: "What is the inversion temperature?", he: "מהי טמפרטורת ההיפוך?" },
      answer: { en: "The temperature at which a gas neither cools nor warms in a valve. Below it the gas cools, above it the gas warms. It falls as the pressure rises, so tables give the highest value, at low pressure.", he: "הטמפרטורה שבה גז לא מתקרר ולא מתחמם בשסתום. מתחתיה הגז מתקרר, ומעליה הוא מתחמם. היא יורדת כשהלחץ עולה, ולכן בטבלאות מופיע הערך הגבוה ביותר, זה של לחץ נמוך." },
    },
    {
      question: { en: "Is a Joule–Thomson expansion reversible?", he: "האם התפשטות ג׳ול–תומסון היא הפיכה?" },
      answer: { en: "No. The gas is pressed through friction from high to low pressure and will not go back by itself. Its [[term:entropy|entropy]] grows, although no heat comes in.", he: "לא. הגז נדחק תוך כדי חיכוך מלחץ גבוה לנמוך, ולא יחזור מעצמו. ה[[term:entropy|אנטרופיה]] שלו גדלה, אף ששום חום לא נכנס." },
    },
  ],
  related: ["enthalpy", "van-der-waals-equation", "free-expansion", "cryogenics", "vapour-compression-cycle", "dewar-flask", "internal-energy", "critical-temperature"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Joule%E2%80%93Thomson_effect",
      label: { en: "Joule–Thomson effect", he: "אפקט ג׳ול–תומסון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://cold-facts.org/2011/09/26/joule-thomson_effect/",
      label: { en: "The Joule–Thomson effect in cryogenics", he: "אפקט ג׳ול–תומסון בקריוגניקה" },
      publisher: "Cold Facts",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hampson%E2%80%93Linde_cycle",
      label: { en: "The patents of Hampson and Linde", he: "הפטנטים של המפסון ושל לינדה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Liquid_Gases",
      label: { en: "Liquid gases, 1911", he: "גזים נוזליים, 1911" },
      publisher: "Encyclopædia Britannica",
    },
    {
      url: "https://science.nasa.gov/mission/webb/cryocooler/",
      label: { en: "The cooler of the Webb telescope", he: "המקרר של טלסקופ ג׳יימס ווב" },
      publisher: "NASA",
    },
    {
      url: "https://coolprop.org/",
      label: { en: "Tables of measured fluid properties", he: "טבלאות של תכונות מדודות של זורמים" },
      publisher: "CoolProp",
    },
  ],
};
