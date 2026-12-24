import type { TermArticle } from "./types";

export const coulombUnit: TermArticle = {
  seo: {
    title: { en: "What Is a Coulomb? The Unit of Charge in Electrons", he: "מהו קולון? יחידת המטען, בספירת אלקטרונים" },
    description: {
      en: "One coulomb is about 6.24 × 10¹⁸ electrons, or one ampere for one second. See why it is huge as static charge and ordinary as charge that flows.",
      he: "קולון אחד הוא בערך ⁦6.24 × 10¹⁸⁩ אלקטרונים, או אמפר אחד במשך שנייה. ראו למה הוא עצום כמטען סטטי ורגיל לגמרי כמטען שזורם.",
    },
  },
  definition: [
    {
      en: "The coulomb, symbol C, is the unit of [[term:electric-charge|electric charge]]. One coulomb is the charge that passes a point in one second when the current is one [[term:ampere-unit|ampere]].",
      he: "הקולון, שסימנו C, הוא היחידה של [[term:electric-charge|מטען חשמלי]]. קולון אחד הוא המטען שעובר בנקודה מסוימת בשנייה אחת כשהזרם הוא [[term:ampere-unit|אמפר]] אחד.",
    },
    {
      en: "Counted in particles, it is about $6.24 \\times 10^{18}$ [[term:elementary-charge|elementary charges]]. Since 2019 this is how the unit is fixed: the charge of one proton is exactly $1.602176634 \\times 10^{-19}$ C, and a coulomb is one divided by that number.",
      he: "בספירת חלקיקים הוא בערך $6.24 \\times 10^{18}$ [[term:elementary-charge|מטענים יסודיים]]. מאז 2019 כך גם קובעים את היחידה: המטען של פרוטון אחד הוא בדיוק $1.602176634 \\times 10^{-19}$ C, וקולון הוא אחד חלקי המספר הזה.",
    },
    {
      en: "Whether a coulomb is large depends on what the charge does. As a *net* charge on a body it is gigantic. The figure places it among charges that occur and shows the force between two such charges a metre apart.",
      he: "האם קולון הוא הרבה? תלוי מה המטען עושה. כמטען *עודף* על גוף הוא ענקי. האיור מציב אותו בין מטענים שקיימים במציאות, ומראה את הכוח בין שני מטענים כאלה במרחק של מטר.",
    },
    {
      scene: "ChargeScaleScene",
      caption: {
        en: "From one electron to a car battery, on one scale. Move the marker to choose a charge. The line below gives the force between two of them one metre apart, which grows a hundredfold for every tenfold charge.",
        he: "מאלקטרון אחד ועד מצבר של מכונית, על סקלה אחת. הזיזו את הסמן כדי לבחור מטען. הקו שלמטה נותן את הכוח בין שני מטענים כאלה במרחק מטר אחד, והוא גדל פי מאה בכל פעם שהמטענים גדלים פי עשרה.",
      },
    },
    {
      en: "Two charges of one coulomb each, a metre apart, would push each other with nine billion newtons, the weight of more than 900,000 tonnes. No one can set this up. Air breaks down at a field of about 3 million volts per metre, and a metal ball that held one coulomb without sparking would need a radius of about 55 metres.",
      he: "שני מטענים של קולון אחד כל אחד, במרחק מטר, היו דוחפים זה את זה בכוח של תשעה מיליארד ניוטון, המשקל של יותר מ־900,000 טונות. איש לא יכול לבנות את זה. האוויר נפרץ בשדה של כ־3 מיליון וולט למטר, וכדור מתכת שיחזיק קולון אחד בלי ניצוצות צריך רדיוס של כ־55 מטר.",
    },
  ],
  sections: [
    {
      title: { en: "Why a phone handles thousands of coulombs", he: "למה בטלפון עוברים אלפי קולונים" },
      blocks: [
        {
          en: "A charge that flows is another matter. In a wire the moving electrons are surrounded by the positive ions of the metal, and the wire stays neutral. So the huge forces between separate charges never appear, and coulombs go by without anyone noticing.",
          he: "מטען שזורם הוא עניין אחר. בתיל האלקטרונים הנעים מוקפים ביונים החיוביים של המתכת, והתיל נשאר ניטרלי. לכן הכוחות העצומים שבין מטענים נפרדים לא מופיעים כלל, וקולונים חולפים בלי שאיש ירגיש.",
        },
        {
          en: "The charge is then found from the current. For a steady current it is current times time, $Q = I\\,t$. When the current changes, it is the area under the curve of current against time.",
          he: "את המטען מוצאים אז מהזרם. כשהזרם קבוע, המטען הוא זרם כפול זמן, $Q = I\\,t$. כשהזרם משתנה, הוא השטח שמתחת לעקומת הזרם לפי הזמן.",
        },
        {
          scene: "BatteryChargeScene",
          caption: {
            en: "The area under the current is the charge that has flowed. A battery takes a steady current at first and a fading one at the end. The lower graph counts the coulombs.",
            he: "השטח שמתחת לזרם הוא המטען שזרם. סוללה מקבלת בהתחלה זרם קבוע, ובסוף זרם שדועך. הגרף התחתון סופר את הקולונים.",
          },
        },
        {
          en: "Battery capacity is therefore a charge, although it is printed in other units. One ampere-hour is one ampere for 3600 seconds, or 3600 C, and one milliampere-hour is 3.6 C. A phone battery of 3692 mAh delivers 13,291 C. The battery is never *charged* in the electrostatic sense: what goes in at one end comes out at the other.",
          he: "הקיבולת של סוללה היא אם כן מטען, אף שמדפיסים אותה ביחידות אחרות. אמפר־שעה אחד הוא אמפר אחד במשך 3600 שניות, כלומר ⁦3600 C⁩, ומיליאמפר־שעה אחד הוא ⁦3.6 C⁩. סוללת טלפון של ⁦3692 mAh⁩ מספקת ⁦13,291 C⁩. במובן האלקטרוסטטי הסוללה אף פעם לא *טעונה*: מה שנכנס בקצה אחד יוצא בקצה השני.",
        },
      ],
    },
    {
      title: { en: "Smaller units for static charge", he: "יחידות קטנות יותר למטען סטטי" },
      blocks: [
        {
          en: "Electrostatics is done in small fractions of a coulomb: the microcoulomb (µC, $10^{-6}$ C), the nanocoulomb (nC, $10^{-9}$ C) and the picocoulomb (pC, $10^{-12}$ C). A person who gets a shock from a door handle carried a few tenths of a microcoulomb. In [[/electromagnetism/coulombs-law|problems on Coulomb's law]] the charges are nearly always microcoulombs, and forgetting the factor of a million is the commonest mistake.",
          he: "באלקטרוסטטיקה עובדים עם שברים קטנים של קולון: המיקרו־קולון (⁦µC⁩, $10^{-6}$ C), הננו־קולון (⁦nC⁩, $10^{-9}$ C) והפיקו־קולון (⁦pC⁩, $10^{-12}$ C). מי שחטף מכה קטנה מידית הדלת נשא כמה עשיריות של מיקרו־קולון. ב[[/electromagnetism/coulombs-law|בעיות על חוק קולון]] המטענים הם כמעט תמיד במיקרו־קולונים, והטעות הנפוצה ביותר היא לשכוח את הגורם של מיליון.",
        },
      ],
    },
    {
      title: { en: "How the definition changed", he: "איך השתנתה ההגדרה" },
      blocks: [
        {
          en: "The unit is named after [[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]], who measured the force between charges in 1785. It was adopted at the International Electrical Congress in Paris in 1881, as part of a system with the volt, the ohm, the ampere and the farad.",
          he: "היחידה נקראת על שם [[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]], שמדד ב־1785 את הכוח בין מטענים. היא אומצה בקונגרס הבינלאומי לחשמל בפריז ב־1881, כחלק ממערכת אחת עם הוולט, האוהם, האמפר והפאראד.",
        },
        {
          en: "In that system, and in every one until 2019, the coulomb came from the ampere: first define a current, then multiply by a second. In 2019 the order was reversed. The elementary charge got an exact value, so the coulomb is now a fixed number of charges, and the ampere is a coulomb per second. That number is not whole, so no collection of electrons has a charge of exactly one coulomb, but the nearest whole number misses by less than one electron.",
          he: "במערכת ההיא, ובכל מערכת עד 2019, הקולון נגזר מהאמפר: קודם מגדירים זרם, ואז כופלים בשנייה. ב־2019 התהפך הסדר. המטען היסודי קיבל ערך מדויק, ולכן הקולון הוא היום מספר קבוע של מטענים, והאמפר הוא קולון בשנייה. המספר הזה אינו שלם, ולכן לשום אוסף של אלקטרונים אין מטען של קולון אחד בדיוק, אבל המספר השלם הקרוב ביותר מחטיא בפחות מאלקטרון אחד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{C} = 1\\ \\text{A} \\cdot 1\\ \\text{s}",
      text: {
        en: "The coulomb in base units: one ampere for one second.",
        he: "הקולון ביחידות בסיס: אמפר אחד במשך שנייה אחת.",
      },
    },
    {
      tex: "1\\ \\text{C} = \\frac{e}{1.602176634 \\times 10^{-19}} \\approx 6.24 \\times 10^{18}\\ e",
      text: {
        en: "The coulomb in elementary charges, as fixed since 2019.",
        he: "הקולון במטענים יסודיים, כפי שהוא קבוע מאז 2019.",
      },
    },
    {
      tex: "Q = I\\,t",
      text: {
        en: "The charge that passes in a time t when the current I is steady. For a changing current it is the area under the graph of I against t.",
        he: "המטען שעובר בזמן t כשהזרם I קבוע. בזרם משתנה זה השטח שמתחת לגרף של I לפי t.",
      },
    },
    {
      tex: "1\\ \\text{mAh} = 3.6\\ \\text{C}",
      text: {
        en: "Battery capacity in coulombs. An ampere-hour is 3600 C.",
        he: "קיבולת של סוללה בקולונים. אמפר־שעה הוא ⁦3600 C⁩.",
      },
    },
    {
      tex: "C = \\frac{Q}{V}",
      text: {
        en: "The farad is a coulomb per volt. The symbol C in italics is capacitance, the upright C is the unit coulomb.",
        he: "הפאראד הוא קולון לוולט. ‏C באות נטויה הוא הקיבול, ו־C באות זקופה הוא היחידה קולון.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
  ],
  table: {
    title: { en: "How many coulombs?", he: "כמה קולונים?" },
    intro: {
      en: "The first two rows are net charges on a body. The others are charges that flow through or come down, with the numbers of electrons to match.",
      he: "שתי השורות הראשונות הן מטען עודף על גוף. האחרות הן מטענים שזורמים דרך משהו או יורדים לקרקע, עם מספר האלקטרונים המתאים.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Charge", he: "מטען" },
      { en: "Elementary charges", he: "מטענים יסודיים" },
    ],
    rows: [
      [{ en: "One electron", he: "אלקטרון אחד" }, "1.6 × 10⁻¹⁹ C", "1"],
      [{ en: "Person before a static shock, 100 pF at 5000 V", he: "אדם לפני מכה מחשמל סטטי, ⁦100 pF⁩ ב־⁦5000 V⁩" }, "0.5 µC", "3.1 × 10¹²"],
      [{ en: "A typical lightning flash, all its strokes together", he: "הבזק ברק אופייני, כל הפריקות שבו יחד" }, { en: "about 20 C", he: "בערך ⁦20 C⁩" }, "1.2 × 10²⁰"],
      [{ en: "A severe flash, about one in a hundred", he: "הבזק חזק, בערך אחד ממאה" }, "200 C", "1.2 × 10²¹"],
      [{ en: "A steady current of 10 A for 3 minutes", he: "זרם קבוע של ⁦10 A⁩ במשך 3 דקות" }, "1800 C", "1.1 × 10²²"],
      [{ en: "A phone battery of 3692 mAh", he: "סוללת טלפון של ⁦3692 mAh⁩" }, "13,291 C", "8.3 × 10²²"],
      [{ en: "One mole of electrons", he: "מול אחד של אלקטרונים" }, "96,485 C", "6.02 × 10²³"],
      [{ en: "A car battery of 60 Ah", he: "מצבר של מכונית, ⁦60 Ah⁩" }, "216,000 C", "1.35 × 10²⁴"],
    ],
  },
  timeline: [
    {
      year: "1785",
      title: { en: "Charge becomes measurable", he: "המטען נעשה מדיד" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Coulomb]] finds the law of force between charges. With such a law a charge can be stated as a number.",
        he: "[[person:charles-augustin-de-coulomb|קולון]] מוצא את חוק הכוח בין מטענים. עם חוק כזה אפשר לתת למטען מספר.",
      },
    },
    {
      year: "1881",
      title: { en: "The unit gets its name", he: "היחידה מקבלת את שמה" },
      text: {
        en: "The International Electrical Congress in Paris, from 15 September to 5 October, adopts the ampere, the coulomb and the farad next to the ohm and the volt.",
        he: "הקונגרס הבינלאומי לחשמל בפריז, מ־15 בספטמבר עד 5 באוקטובר, מאמץ את האמפר, הקולון והפאראד לצד האוהם והוולט.",
      },
    },
    {
      year: "1946",
      title: { en: "From a force between wires", he: "מתוך כוח בין תילים" },
      text: {
        en: "The international committee for weights and measures defines the ampere by the force between two wires. The coulomb is the electricity carried in one second by one ampere.",
        he: "הוועדה הבינלאומית למשקלות ולמידות מגדירה את האמפר לפי הכוח בין שני תילים. הקולון הוא החשמל שאמפר אחד מעביר בשנייה אחת.",
      },
    },
    {
      year: "2019",
      title: { en: "A count of charges", he: "ספירה של מטענים" },
      text: {
        en: "From 20 May the elementary charge has an exact value, and the coulomb follows from it.",
        he: "מ־20 במאי יש למטען היסודי ערך מדויק, והקולון נובע ממנו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How many electrons are in one coulomb?", he: "כמה אלקטרונים יש בקולון אחד?" },
      answer: {
        en: "About 6.24 × 10¹⁸, a little over six billion billion.",
        he: "בערך ⁦6.24 × 10¹⁸⁩, קצת יותר משישה מיליארד מיליארדים.",
      },
    },
    {
      question: { en: "Is one coulomb a lot of charge?", he: "האם קולון אחד הוא הרבה מטען?" },
      answer: {
        en: "As charge that flows, no: a phone charger moves one or two coulombs every second. As a net charge on something you could hold, it is impossibly large, because the air would break down long before.",
        he: "כמטען שזורם, לא: כשטוענים טלפון עוברים קולון או שניים בכל שנייה. כמטען עודף על משהו שאפשר להחזיק ביד, הוא גדול עד כדי בלתי אפשרי, כי האוויר היה נפרץ הרבה קודם.",
      },
    },
    {
      question: { en: "What is the difference between a coulomb and an ampere?", he: "מה ההבדל בין קולון לאמפר?" },
      answer: {
        en: "A coulomb is an amount of charge and an ampere is a rate of flow. One ampere is one coulomb each second, as a litre per second is a rate and a litre an amount.",
        he: "קולון הוא כמות של מטען, ואמפר הוא קצב של זרימה. אמפר אחד הוא קולון אחד בכל שנייה, כמו שליטר בשנייה הוא קצב וליטר הוא כמות.",
      },
    },
    {
      question: { en: "How do I convert mAh to coulombs?", he: "איך ממירים mAh לקולונים?" },
      answer: {
        en: "Multiply by 3.6. A battery of 5000 mAh holds 18,000 C of charge to deliver.",
        he: "כופלים ב־3.6. סוללה של ⁦5000 mAh⁩ יכולה לספק מטען של ⁦18,000 C⁩.",
      },
    },
    {
      question: { en: "Is the coulomb a base unit?", he: "האם הקולון הוא יחידת בסיס?" },
      answer: {
        en: "No. The base unit of electricity is the ampere, and the coulomb is an ampere-second. Since 2019 both follow from the fixed value of the elementary charge.",
        he: "לא. יחידת הבסיס של החשמל היא האמפר, והקולון הוא אמפר־שנייה. מאז 2019 שניהם נובעים מהערך הקבוע של המטען היסודי.",
      },
    },
  ],
  related: ["electric-charge", "elementary-charge", "ampere-unit", "farad", "dielectric-breakdown", "torsion-balance", "inverse-square-law"],
  links: [
    {
      url: "https://www.bipm.org/en/si-base-units/ampere",
      label: { en: "The ampere and the coulomb in the SI", he: "האמפר והקולון במערכת היחידות הבינלאומית" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/ci/cipm/41-1946/resolution-2",
      label: { en: "The definitions of 1946", he: "ההגדרות של 1946" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Electrical_Congress",
      label: { en: "The congress of 1881 and its units", he: "הקונגרס של 1881 והיחידות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.osti.gov/servlets/purl/1124903",
      label: { en: "Charge carried by lightning flashes (Uman, Rakov and others, 2010)", he: "המטען שנושאים הבזקי ברק (אומן, ראקוב ואחרים, 2010)" },
      publisher: "Lawrence Livermore National Laboratory",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "The field at which air breaks down", he: "השדה שבו האוויר נפרץ" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Human-body_model",
      label: { en: "A charged person as a 100 pF capacitor", he: "אדם טעון כקבל של ⁦100 pF⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.macrumors.com/2025/09/09/iphone-17-and-17-pro-battery-capacities/",
      label: { en: "Capacity of a phone battery, 3692 mAh", he: "הקיבולת של סוללת טלפון, ⁦3692 mAh⁩" },
      publisher: "MacRumors",
    },
  ],
};
