import type { TermArticle } from "./types";

export const joule: TermArticle = {
  seo: {
    title: { en: "Joule (J): The Unit of Energy, and How Big It Is", he: "ג׳אול (J): יחידת האנרגיה, וכמה היא גדולה" },
    description: {
      en: "A joule is the energy that lifts a 102 g apple one metre: one newton through one metre. Conversions to calories, kWh and eV, and everyday examples.",
      he: "ג׳אול הוא האנרגיה שמרימה תפוח של ⁦102 g⁩ במטר אחד: ניוטון אחד לאורך מטר אחד. המרות לקלוריות, לקילוואט־שעה ול־eV, ודוגמאות מהיומיום.",
    },
  },
  definition: [
    {
      en: "The joule (symbol J) is the unit of energy in the International System of Units. One joule is the [[term:work|work]] done when a [[term:force|force]] of one newton moves something one metre in the direction of the force. Heat, work and every other form of energy are measured in it.",
      he: "הג׳אול (סימן J) הוא יחידת האנרגיה במערכת היחידות הבין־לאומית. ג׳אול אחד הוא ה[[term:work|עבודה]] שנעשית כש[[term:force|כוח]] של ניוטון אחד מזיז משהו מטר אחד בכיוון הכוח. חום, עבודה וכל צורה אחרת של אנרגיה נמדדים בו.",
    },
    {
      en: "A newton is about the weight of a small apple, 102 grams. So one joule is what it takes to lift that apple by one metre, from the floor to a table top. Lift it two metres and you have spent two joules. Lift a one-kilogram bag of sugar one metre and you have spent 9.8 J, because the bag weighs 9.8 newtons.",
      he: "ניוטון הוא בערך המשקל של תפוח קטן, 102 גרם. לכן ג׳אול אחד הוא מה שנדרש כדי להרים את התפוח הזה במטר אחד, מהרצפה אל השולחן. הרימו אותו שני מטרים, והשקעתם שני ג׳אול. הרימו שקית סוכר של קילוגרם אחד במטר אחד, והשקעתם ⁦9.8 J⁩, כי השקית שוקלת 9.8 ניוטון.",
    },
    {
      en: "The figure shows the lift. The force is the weight of the mass, the distance is the height, and the work is one multiplied by the other.",
      he: "האיור מראה את ההרמה. הכוח הוא משקל המסה, המרחק הוא הגובה, והעבודה היא המכפלה של השניים.",
    },
    {
      scene: "OneJouleLiftScene",
      caption: {
        en: "One newton through one metre is one joule. A weight is raised slowly beside a ruler; the graph shows the work done on it against the height. The level line marks one joule. With 102 g the sloping line reaches it at exactly one metre.",
        he: "ניוטון אחד לאורך מטר אחד הוא ג׳אול אחד. משקולת מורמת לאט ליד סרגל; הגרף מראה את העבודה שנעשתה עליה לעומת הגובה. הקו האופקי מסמן ג׳אול אחד. עם ⁦102 g⁩ הקו המשופע מגיע אליו בדיוק בגובה של מטר אחד.",
      },
    },
    {
      en: "The work rises in a straight line with the height, and the steepness of the line is the weight. Nothing in the definition is special to lifting. One joule is also the energy of motion of a two-kilogram mass moving at one metre a second, and the energy a one-watt lamp uses in one second.",
      he: "העבודה עולה בקו ישר עם הגובה, ושיפוע הקו הוא המשקל. אין בהגדרה שום דבר שמיוחד להרמה. ג׳אול אחד הוא גם אנרגיית התנועה של מסה של שני קילוגרמים שנעה במטר אחד לשנייה, והאנרגיה שנורה של ואט אחד צורכת בשנייה אחת.",
    },
  ],
  sections: [
    {
      title: { en: "How big is a joule?", he: "כמה גדול ג׳אול?" },
      blocks: [
        {
          en: "Small, on the scale of daily life. A tennis ball of 56 g moving at 6 m/s, a gentle toss, carries one joule. A person at rest gives off about one joule of heat every sixtieth of a second. To warm a gram of water by one degree takes about four joules, and to bring a cup of water to the boil about 84,000. That is why energy bills and food labels count in thousands and millions of joules.",
          he: "קטן, בקנה המידה של חיי היומיום. כדור טניס של ⁦56 g⁩ שנע ב־⁦6 m/s⁩, זריקה עדינה, נושא ג׳אול אחד. אדם במנוחה פולט בערך ג׳אול אחד של חום בכל חלק שישים של שנייה. כדי לחמם גרם של מים במעלה אחת דרושים בערך ארבעה ג׳אול, וכדי להביא כוס מים לרתיחה בערך 84,000. לכן חשבונות חשמל ותוויות מזון סופרים באלפים ובמיליונים של ג׳אול.",
        },
        {
          scene: "EnergyLadderScene",
          caption: {
            en: "Energies from one molecule to the Sun, on a scale of tens. Each small tick multiplies the energy by ten. One joule sits near the middle. The readouts give the chosen energy in joules, in kilocalories and in kilowatt-hours.",
            he: "אנרגיות ממולקולה אחת ועד השמש, על סולם של כפולות עשר. כל שנתה קטנה מכפילה את האנרגיה בעשר. ג׳אול אחד נמצא קרוב לאמצע. התצוגות נותנות את האנרגיה שבחרתם בג׳אול, בקילו־קלוריות ובקילוואט־שעות.",
          },
        },
        {
          en: "The scale covers 48 powers of ten, and the joule serves at every step, with a prefix. The thermal energy of one molecule at room temperature is about 4 zeptojoules, $4 \\times 10^{-21}$ J. A day's food is about 8 megajoules. The Sun gives off $3.8 \\times 10^{26}$ J every second. Atomic physics prefers the [[term:electron-volt|electronvolt]], $1.6 \\times 10^{-19}$ J, because a joule is far too large for one atom.",
          he: "הסולם מכסה 48 חזקות של עשר, והג׳אול מתאים בכל שלב, עם קידומת. האנרגיה התרמית של מולקולה אחת בטמפרטורת החדר היא בערך 4 זפטו־ג׳אול, $4 \\times 10^{-21}$ ג׳אול. המזון של יום אחד הוא בערך 8 מגה־ג׳אול. השמש פולטת $3.8 \\times 10^{26}$ ג׳אול בכל שנייה. הפיזיקה האטומית מעדיפה את [[term:electron-volt|האלקטרון־וולט]], $1.6 \\times 10^{-19}$ ג׳אול, כי ג׳אול גדול מדי בהרבה בשביל אטום אחד.",
        },
      ],
    },
    {
      title: { en: "Joules, watts and kilowatt-hours", he: "ג׳אול, ואט וקילוואט־שעה" },
      blocks: [
        {
          en: "The joule measures an amount of energy. The watt measures how fast energy is used or delivered: one watt is one joule each second. A 10 W lamp uses 10 J every second and 36,000 J in an hour. The two are confused as often as distance and speed. See [[term:power|power]].",
          he: "הג׳אול מודד כמות של אנרגיה. הוואט מודד באיזו מהירות האנרגיה נצרכת או מסופקת: ואט אחד הוא ג׳אול אחד בכל שנייה. נורה של ⁦10 W⁩ צורכת ⁦10 J⁩ בכל שנייה ו־⁦36,000 J⁩ בשעה. מבלבלים בין השניים באותה קלות שבה מבלבלים בין מרחק למהירות. ראו [[term:power|הספק]].",
        },
        {
          en: "The kilowatt-hour of an electricity bill is a unit of energy, in spite of the watt in its name. It is the energy delivered by one kilowatt in one hour: 1000 joules a second for 3600 seconds, which is 3.6 million joules. A kettle rated at 2 kW that runs for three minutes uses 0.1 kWh, or 360,000 J.",
          he: "הקילוואט־שעה שבחשבון החשמל הוא יחידה של אנרגיה, למרות הוואט שבשמו. זו האנרגיה שמספק קילוואט אחד בשעה אחת: 1000 ג׳אול בשנייה במשך 3600 שניות, שהם 3.6 מיליון ג׳אול. קומקום של ⁦2 kW⁩ שפועל שלוש דקות צורך ⁦0.1 kWh⁩, או ⁦360,000 J⁩.",
        },
      ],
    },
    {
      title: { en: "One unit for every kind of energy", he: "יחידה אחת לכל סוגי האנרגיה" },
      blocks: [
        {
          en: "The same joule turns up in every part of physics. In mechanics it is a newton times a metre. In electricity it is the energy that one coulomb of charge gains in passing through one volt, and the heat produced when a current of one ampere flows through a resistance of one ohm for one second. In terms of the base units it is one kilogram times a metre squared divided by a second squared.",
          he: "אותו ג׳אול מופיע בכל תחום של הפיזיקה. במכניקה הוא ניוטון כפול מטר. בחשמל הוא האנרגיה שמטען של קולון אחד מקבל כשהוא עובר מתח של וולט אחד, והחום שנוצר כשזרם של אמפר אחד עובר דרך התנגדות של אוהם אחד במשך שנייה אחת. ביחידות הבסיס הוא קילוגרם אחד כפול מטר בריבוע חלקי שנייה בריבוע.",
        },
        {
          en: "This was not always so. Until the middle of the 19th century heat had units of its own, such as the [[term:calorie|calorie]], defined by the warming of water, and nobody knew how many units of work one unit of heat was worth. [[person:james-prescott-joule|James Prescott Joule]] measured it. He let falling weights stir water with a paddle wheel and found in 1850 that the same amount of work always gave the same amount of heat. The ratio is the [[term:mechanical-equivalent-of-heat|mechanical equivalent of heat]]: 4.186 J for each calorie. Once it was known, [[term:heat|heat]] needed no unit of its own. The topic page [[/thermodynamics/heat-and-the-caloric-theory|heat and the caloric theory]] tells how he did it.",
          he: "זה לא היה כך תמיד. עד אמצע המאה ה־19 היו לחום יחידות משלו, כמו [[term:calorie|הקלוריה]], שהוגדרה לפי ההתחממות של מים, ואיש לא ידע כמה יחידות עבודה שווה יחידה אחת של חום. [[person:james-prescott-joule|ג׳יימס פרסקוט ג׳ול]] מדד זאת. הוא נתן למשקולות נופלות לבחוש מים בגלגל כפות, ומצא ב־1850 שאותה כמות של עבודה נותנת תמיד אותה כמות של חום. היחס הוא [[term:mechanical-equivalent-of-heat|השקול המכני של החום]]: ⁦4.186 J⁩ לכל קלוריה. מרגע שהיחס היה ידוע, [[term:heat|חום]] לא היה זקוק עוד ליחידה משלו. עמוד הנושא [[/thermodynamics/heat-and-the-caloric-theory|חום ותאוריית הקלוריק]] מספר איך הוא עשה זאת.",
        },
      ],
    },
    {
      title: { en: "Joule or newton-metre?", he: "ג׳אול או ניוטון־מטר?" },
      blocks: [
        {
          en: "A joule is a newton times a metre, and so is the unit of [[term:torque|torque]], the turning effect of a force. The two are kept apart by name. Energy is given in joules; torque is given in newton-metres and never in joules. The difference is real: for work the force points along the distance moved, and for torque it points across the arm it acts on. A torque of one newton-metre does one joule of work only when it turns something through one radian.",
          he: "ג׳אול הוא ניוטון כפול מטר, וכך גם היחידה של [[term:torque|מומנט כוח]], הסיבוב שכוח גורם. מבדילים בין השניים בשם. אנרגיה נותנים בג׳אול; מומנט נותנים בניוטון־מטר ולעולם לא בג׳אול. ההבדל אמיתי: בעבודה הכוח פועל לאורך הדרך, ובמומנט הוא פועל בניצב לזרוע שעליה הוא לוחץ. מומנט של ניוטון־מטר אחד עושה ג׳אול אחד של עבודה רק כשהוא מסובב משהו ברדיאן אחד.",
        },
      ],
    },
    {
      title: { en: "How the unit got its name", he: "איך קיבלה היחידה את שמה" },
      blocks: [
        {
          en: "The name was proposed while Joule was alive. On 23 August 1882 the engineer William Siemens, opening the meeting of the British Association for the Advancement of Science as its president, suggested a unit of heat based on the electrical units, the heat produced by one ampere in one ohm in one second. \"Such a heat unit, if found acceptable,\" he said, \"might with great propriety, I think, be called the Joule, after the man who has done so much to develop the dynamical theory of heat.\" Joule was 63 and retired.",
          he: "השם הוצע עוד בחייו של ג׳ול. ב־23 באוגוסט 1882 פתח המהנדס ויליאם סימנס, כנשיא האגודה הבריטית לקידום המדע, את הכינוס שלה. הוא הציע יחידת חום שמבוססת על היחידות החשמליות: החום שיוצר אמפר אחד באוהם אחד בשנייה אחת. ״יחידת חום כזאת, אם תימצא מקובלת״, אמר, ״ראוי בהחלט, אני חושב, שתיקרא ג׳ול, על שם האיש שעשה כל כך הרבה לפיתוח התאוריה הדינמית של החום״. ג׳ול היה בן 63 וכבר פרש.",
        },
        {
          en: "The second International Electrical Congress adopted the joule on 31 August 1889, together with the watt. Joule died six weeks later, on 11 October. The unit was at first defined through electrical standards. In 1946 the International Committee for Weights and Measures defined it mechanically, as the work of one unit of force through one metre, and in 1948 the General Conference on Weights and Measures added that it was to be the unit of heat as well. It entered the International System with that definition in 1960.",
          he: "הקונגרס הבין־לאומי השני לחשמל אימץ את הג׳אול ב־31 באוגוסט 1889, יחד עם הוואט. ג׳ול מת כעבור שישה שבועות, ב־11 באוקטובר. בתחילה הוגדרה היחידה בעזרת תקנים חשמליים. ב־1946 הגדיר אותה הוועד הבין־לאומי למידות ולמשקלות באופן מכני, כעבודה של יחידת כוח אחת לאורך מטר אחד, וב־1948 הוסיפה הוועידה הכללית למידות ולמשקלות שהיא תהיה גם יחידת החום. בהגדרה הזאת היא נכנסה למערכת הבין־לאומית ב־1960.",
        },
        {
          en: "The unit is written with a small letter, joule, and its symbol with a capital, J, as for every unit named after a person. It is usually pronounced to rhyme with *cool*.",
          he: "באנגלית כותבים את היחידה באות קטנה, joule, ואת הסימן שלה באות גדולה, J, כמו בכל יחידה שקרויה על שם אדם. בדרך כלל הוגים אותה בחרוז עם *cool*.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{J} = 1\\ \\text{N}\\cdot\\text{m} = 1\\ \\frac{\\text{kg}\\cdot\\text{m}^2}{\\text{s}^2}",
      text: {
        en: "The definition: a force of one newton acting through one metre, and the same in base units.",
        he: "ההגדרה: כוח של ניוטון אחד שפועל לאורך מטר אחד, ואותו דבר ביחידות הבסיס.",
      },
    },
    {
      tex: "W = F\\,d",
      text: {
        en: "Work in joules is force in newtons times the distance in metres moved along the force. Lifting a mass m through a height h takes m·g·h.",
        he: "העבודה בג׳אול היא הכוח בניוטון כפול המרחק במטרים לאורך כיוון הכוח. כדי להרים מסה m לגובה h דרושה עבודה m·g·h.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "1\\ \\text{J} = 1\\ \\text{W}\\cdot\\text{s} = 1\\ \\text{V}\\cdot\\text{C}",
      text: {
        en: "One watt for one second, and one coulomb through one volt. A kilowatt-hour is 3.6 million joules.",
        he: "ואט אחד במשך שנייה אחת, וקולון אחד דרך וולט אחד. קילוואט־שעה הוא 3.6 מיליון ג׳אול.",
      },
    },
    {
      tex: "E_k = \\tfrac{1}{2}\\,m\\,v^2",
      text: {
        en: "Energy of motion in joules, with the mass in kilograms and the speed in metres a second. Two kilograms at 1 m/s carry one joule.",
        he: "אנרגיית התנועה בג׳אול, כשהמסה בקילוגרמים והמהירות במטרים לשנייה. שני קילוגרמים ב־⁦1 m/s⁩ נושאים ג׳אול אחד.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "1\\ \\text{cal} = 4.186\\ \\text{J}",
      text: {
        en: "The 15 °C calorie in joules, the modern form of Joule's own measurement. One joule warms a gram of water by 0.24 °C.",
        he: "קלוריית ⁦15 °C⁩ בג׳אול, הצורה המודרנית של המדידה של ג׳ול עצמו. ג׳אול אחד מחמם גרם של מים ב־⁦0.24 °C⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
  ],
  table: {
    title: { en: "The joule and other units of energy", he: "הג׳אול ויחידות אנרגיה אחרות" },
    intro: {
      en: "Conversion factors from the United States National Institute of Standards and Technology. The electronvolt is exact since 2019.",
      he: "מקדמי המרה של המכון הלאומי לתקנים ולטכנולוגיה של ארצות הברית. האלקטרון־וולט מדויק מאז 2019.",
    },
    header: [
      { en: "Unit", he: "יחידה" },
      { en: "In joules", he: "בג׳אול" },
      { en: "One joule is", he: "ג׳אול אחד הוא" },
    ],
    rows: [
      [{ en: "Erg", he: "ארג" }, "10⁻⁷ J", { en: "10 million erg", he: "10 מיליון ארג" }],
      [{ en: "Electronvolt", he: "אלקטרון־וולט" }, "1.602 × 10⁻¹⁹ J", "6.242 × 10¹⁸ eV"],
      [{ en: "Foot-pound", he: "רגל־ליברה" }, "1.3558 J", "0.7376 ft·lb"],
      [{ en: "Calorie (thermochemical)", he: "קלוריה (תרמוכימית)" }, "4.184 J", "0.2390 cal"],
      [{ en: "British thermal unit", he: "יחידת חום בריטית (BTU)" }, "1055.06 J", "0.000948 Btu"],
      [{ en: "Watt-hour", he: "ואט־שעה" }, "3600 J", "0.000278 W·h"],
      [{ en: "Kilocalorie (food Calorie)", he: "קילו־קלוריה (קלוריית מזון)" }, "4184 J", "0.000239 kcal"],
      [{ en: "Kilowatt-hour", he: "קילוואט־שעה" }, "3.6 × 10⁶ J", "2.78 × 10⁻⁷ kW·h"],
      [{ en: "Tonne of TNT", he: "טונה של TNT" }, "4.184 × 10⁹ J", { en: "0.24 mg of TNT", he: "⁦0.24 mg⁩ של TNT" }],
    ],
  },
  timeline: [
    {
      year: "1850",
      title: { en: "Work and heat on one scale", he: "עבודה וחום על סולם אחד" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] publishes his final value for the mechanical equivalent of heat: 772 foot-pounds for the heat that warms a pound of water by 1 °F.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] מפרסם את הערך הסופי שלו לשקול המכני של החום: 772 רגל־ליברה לחום שמחמם ליברה של מים ב־⁦1 °F⁩.",
      },
    },
    {
      year: "1882",
      title: { en: "Siemens proposes the name", he: "סימנס מציע את השם" },
      text: {
        en: "On 23 August William Siemens suggests to the British Association that a unit of heat derived from the ampere and the ohm be called the joule.",
        he: "ב־23 באוגוסט מציע ויליאם סימנס לאגודה הבריטית שיחידת חום שנגזרת מהאמפר ומהאוהם תיקרא ג׳ול.",
      },
    },
    {
      year: "1889",
      title: { en: "Adopted", he: "אומצה" },
      text: {
        en: "On 31 August the second International Electrical Congress adopts the joule and the watt. Joule dies on 11 October.",
        he: "ב־31 באוגוסט מאמץ הקונגרס הבין־לאומי השני לחשמל את הג׳אול ואת הוואט. ג׳ול מת ב־11 באוקטובר.",
      },
    },
    {
      year: "1946",
      title: { en: "A mechanical definition", he: "הגדרה מכנית" },
      text: {
        en: "The International Committee for Weights and Measures defines the joule as the work done by one unit of force through one metre. The unit of force is not yet called the newton.",
        he: "הוועד הבין־לאומי למידות ולמשקלות מגדיר את הג׳אול כעבודה שעושה יחידת כוח אחת לאורך מטר אחד. יחידת הכוח עוד אינה נקראת ניוטון.",
      },
    },
    {
      year: "1948",
      title: { en: "The unit of heat too", he: "גם יחידת החום" },
      text: {
        en: "The ninth General Conference on Weights and Measures makes the joule the unit of quantity of heat, in place of the [[term:calorie|calorie]].",
        he: "הוועידה הכללית התשיעית למידות ולמשקלות קובעת את הג׳אול כיחידה של כמות חום, במקום [[term:calorie|הקלוריה]].",
      },
    },
    {
      year: "1960",
      title: { en: "Part of the SI", he: "חלק מה־SI" },
      text: {
        en: "The International System of Units is established with the joule as its unit of energy.",
        he: "מערכת היחידות הבין־לאומית נוסדת, והג׳אול הוא יחידת האנרגיה שלה.",
      },
    },
    {
      year: "2019",
      title: { en: "The kilogram is redefined", he: "הגדרה חדשה לקילוגרם" },
      text: {
        en: "The kilogram is fixed by the Planck constant. The definition of the joule in words does not change, but it now rests on constants of nature alone.",
        he: "הקילוגרם נקבע לפי קבוע פלאנק. הגדרת הג׳אול במילים אינה משתנה, אבל עכשיו היא נשענת על קבועי טבע בלבד.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a joule in simple terms?", he: "מהו ג׳אול במילים פשוטות?" },
      answer: {
        en: "A small amount of energy: what you spend to lift an apple of about 100 g by one metre, or what a one-watt lamp uses in a second.",
        he: "כמות קטנה של אנרגיה: מה שמשקיעים כדי להרים תפוח של כ־⁦100 g⁩ במטר אחד, או מה שנורה של ואט אחד צורכת בשנייה.",
      },
    },
    {
      question: { en: "How many joules are in a calorie and in a kilowatt-hour?", he: "כמה ג׳אול יש בקלוריה ובקילוואט־שעה?" },
      answer: {
        en: "A [[term:calorie|calorie]] is 4.184 J, a food Calorie (kilocalorie) 4184 J, and a kilowatt-hour 3.6 million J.",
        he: "[[term:calorie|קלוריה]] היא ⁦4.184 J⁩, קלוריה של מזון (קילו־קלוריה) היא ⁦4184 J⁩, וקילוואט־שעה הוא 3.6 מיליון ג׳אול.",
      },
    },
    {
      question: { en: "What is the difference between a joule and a watt?", he: "מה ההבדל בין ג׳אול לוואט?" },
      answer: {
        en: "A joule is an amount of energy. A watt is a rate: one joule each second. A 60 W device uses 60 J every second for as long as it runs.",
        he: "ג׳אול הוא כמות של אנרגיה. ואט הוא קצב: ג׳אול אחד בכל שנייה. מכשיר של ⁦60 W⁩ צורך ⁦60 J⁩ בכל שנייה, כל עוד הוא פועל.",
      },
    },
    {
      question: { en: "Is a joule the same as a newton-metre?", he: "האם ג׳אול זהה לניוטון־מטר?" },
      answer: {
        en: "As a unit of energy, yes: one joule is one newton times one metre. But torque, which is also measured in newton-metres, is never given in joules.",
        he: "כיחידה של אנרגיה, כן: ג׳אול אחד הוא ניוטון אחד כפול מטר אחד. אבל מומנט כוח, שגם אותו מודדים בניוטון־מטר, אינו ניתן לעולם בג׳אול.",
      },
    },
    {
      question: { en: "Who is the joule named after?", he: "על שם מי קרוי הג׳אול?" },
      answer: {
        en: "[[person:james-prescott-joule|James Prescott Joule]] (1818–1889), the English brewer and physicist who measured how much work makes a given amount of heat.",
        he: "[[person:james-prescott-joule|ג׳יימס פרסקוט ג׳ול]] ‏(1818–1889), בעל מבשלת בירה ופיזיקאי אנגלי שמדד כמה עבודה יוצרת כמות נתונה של חום.",
      },
    },
  ],
  related: [
    "work",
    "calorie",
    "heat",
    "mechanical-equivalent-of-heat",
    "power",
    "kinetic-energy",
    "potential-energy",
    "electron-volt",
    "conservation-of-energy",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Joule",
      label: {
        en: "Joule: definition, Siemens's proposal of 1882, the congress of 1889, later definitions and everyday examples",
        he: "ג׳אול: הגדרה, ההצעה של סימנס מ־1882, הקונגרס של 1889, הגדרות מאוחרות יותר ודוגמאות מהיומיום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9",
      label: { en: "Conversion factors for units of energy (SP 811, Appendix B.9)", he: "מקדמי המרה ליחידות אנרגיה (SP 811, נספח B.9)" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-3",
      label: { en: "The decision of 1948: the joule as the unit of quantity of heat", he: "ההחלטה מ־1948: הג׳אול כיחידה של כמות חום" },
      publisher: "BIPM",
    },
    {
      url: "https://www.jstor.org/stable/108427",
      label: { en: "James Prescott Joule, On the Mechanical Equivalent of Heat (1850)", he: "ג׳יימס פרסקוט ג׳ול, On the Mechanical Equivalent of Heat ‏(1850)" },
      publisher: "Royal Society, via JSTOR",
    },
    {
      url: "https://en.wikipedia.org/wiki/Orders_of_magnitude_(energy)",
      label: { en: "Energies from a molecule to the Sun, used in the second figure", he: "אנרגיות ממולקולה ועד השמש, שמשמשות באיור השני" },
      publisher: "Wikipedia",
    },
  ],
};
