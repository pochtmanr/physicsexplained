import type { TermArticle } from "./types";

export const ampereUnit: TermArticle = {
  seo: {
    title: {
      en: "What Is an Ampere? The 2019 Definition and Everyday Currents",
      he: "מהו אמפר? ההגדרה מ־2019, ההגדרה הישנה וזרמים מחיי היום־יום",
    },
    description: {
      en: "One ampere is 6.24 × 10¹⁸ electrons passing each second. See an electron pump count them, the old force between two wires, and a table of currents.",
      he: "אמפר אחד הוא ⁦6.24 × 10¹⁸⁩ אלקטרונים שעוברים בכל שנייה. ראו משאבה שסופרת אותם, את הכוח הישן בין שני תילים וטבלה של זרמים.",
    },
  },
  definition: [
    {
      en: "The ampere, symbol A and often called an *amp*, is the unit of electric current: how much electric charge passes a point each second. One ampere is one [[term:coulomb-unit|coulomb]] per second, which is about 6.24 × 10¹⁸ electrons per second.",
      he: "האמפר, שסימנו A, הוא היחידה של זרם חשמלי: כמה מטען חשמלי עובר בנקודה מסוימת בכל שנייה. אמפר אחד הוא [[term:coulomb-unit|קולון]] אחד בשנייה, שהם בערך ⁦6.24 × 10¹⁸⁩ אלקטרונים בשנייה.",
    },
    {
      en: "Since 20 May 2019 the ampere has been defined by counting. The charge of a single electron or proton, the elementary charge e, is fixed at exactly 1.602176634 × 10⁻¹⁹ coulomb. A coulomb is then a definite number of electrons, the second is counted by atomic clocks, and an ampere is one divided by the other.",
      he: "מ־20 במאי 2019 האמפר מוגדר על ידי ספירה. המטען של אלקטרון או פרוטון יחיד, המטען היסודי e, קבוע בדיוק על ⁦1.602176634 × 10⁻¹⁹⁩ קולון. לכן קולון הוא מספר מוגדר של אלקטרונים, את השנייה סופרים שעונים אטומיים, והאמפר הוא האחד חלקי השני.",
    },
    {
      en: "The definition can almost be acted out. A single-electron pump carries electrons through a tiny channel one at a time, a fixed number in every cycle. Its current is simply that number times e times the cycles per second.",
      he: "את ההגדרה אפשר כמעט להמחיז. משאבת אלקטרונים מעבירה אלקטרונים דרך תעלה זעירה אחד אחד, מספר קבוע בכל מחזור. הזרם שלה הוא פשוט המספר הזה כפול e כפול מספר המחזורים בשנייה.",
    },
    {
      scene: "ElectronPumpScene",
      caption: {
        en: "Count electrons and you have measured a current. Each cycle lifts one electron over a barrier and adds one step to the staircase. The current is the slope of the staircase, and an ampere would need billions of such pumps.",
        he: "ספרו אלקטרונים, ומדדתם זרם. כל מחזור מרים אלקטרון אחד מעל מחסום ומוסיף מדרגה לגרף. הזרם הוא השיפוע של המדרגות, ולאמפר שלם היה צריך מיליארדי משאבות כאלה.",
      },
    },
    {
      en: "In a wire nobody notices the steps. At one ampere they come 6 billion billion times a second, and the flow looks perfectly smooth.",
      he: "בתיל אף אחד לא מבחין במדרגות. באמפר אחד הן מגיעות 6 מיליארד מיליארדי פעמים בשנייה, והזרימה נראית חלקה לגמרי.",
    },
  ],
  sections: [
    {
      title: { en: "The old definition: two wires", he: "ההגדרה הישנה: שני תילים" },
      blocks: [
        {
          en: "From 1948 until 2019 the ampere was defined by a force. Two parallel wires with currents in them pull on each other or push each other away, because each lies in the [[term:magnetic-field|magnetic field]] of the other. The ampere was the steady current that, in two endless thin wires one metre apart in a vacuum, gives a force of exactly 2 × 10⁻⁷ [[term:force|newton]] on every metre.",
          he: "מ־1948 עד 2019 האמפר הוגדר בעזרת כוח. שני תילים מקבילים שזורם בהם זרם מושכים או דוחים זה את זה, כי כל אחד נמצא [[term:magnetic-field|בשדה המגנטי]] של האחר. האמפר היה הזרם הקבוע שבשני תילים דקים ואינסופיים, במרחק מטר אחד בריק, יוצר [[term:force|כוח]] של ⁦2 × 10⁻⁷⁩ ניוטון בדיוק על כל מטר.",
        },
        {
          scene: "ParallelWiresScene",
          caption: {
            en: "Parallel currents attract, opposite currents repel. The ring on the graph is the old ampere: one ampere in each wire, one metre apart. The force there is tiny, and it grows with both currents and with closeness.",
            he: "זרמים באותו כיוון נמשכים, זרמים הפוכים נדחים. הטבעת שבגרף היא האמפר הישן: אמפר אחד בכל תיל, מרחק של מטר אחד. הכוח שם זעיר, והוא גדל עם שני הזרמים ועם הקרבה.",
          },
        },
        {
          en: "That force is the weight of a fiftieth of a milligram. No one has endless wires, so laboratories measured the force between coils instead, and the result was hard to improve. The definition also fixed a constant of nature. It made the [[term:magnetic-permeability|magnetic constant]] μ₀ exactly 4π × 10⁻⁷ N/A². Today e is exact and μ₀ is measured. It still agrees with the old value to within about a billionth.",
          he: "הכוח הזה הוא המשקל של חלק החמישים של מיליגרם. לאיש אין תילים אינסופיים, ולכן במעבדות מדדו את הכוח בין סלילים, והיה קשה לשפר את התוצאה. ההגדרה גם קיבעה קבוע טבע: לפיה [[term:magnetic-permeability|הקבוע המגנטי]] μ₀ היה בדיוק ⁦4π × 10⁻⁷ N/A²⁩. היום e מדויק ואת μ₀ מודדים. הוא עדיין מסכים עם הערך הישן עד כדי מיליארדית בערך.",
        },
      ],
    },
    {
      title: { en: "How an ampere is made in a laboratory", he: "איך יוצרים אמפר במעבדה" },
      blocks: [
        {
          en: "A definition does not say how to build the thing. The guide of the international measurement committee lists three ways. The usual one is [[term:ohms-law-term|Ohm's law]]: make an exact voltage and an exact resistance, and divide. Both can be made from quantum effects. A superconducting *Josephson junction* turns a microwave frequency into a voltage, and the *quantum Hall effect* gives a resistance of 25,812.807 Ω or a simple fraction of it. Their values depend only on e and on [[term:planck-constant|Planck's constant]].",
          he: "הגדרה לא אומרת איך לבנות את הדבר. המדריך של ועדת המדידות הבינלאומית מונה שלוש דרכים. הרגילה היא [[term:ohms-law-term|חוק אוהם]]: יוצרים מתח מדויק והתנגדות מדויקת, ומחלקים. את שניהם אפשר ליצור מתופעות קוונטיות. *צומת ג׳וזפסון* על־מוליך הופך תדר של גלי מיקרו למתח, ו*אפקט הול הקוונטי* נותן התנגדות של ⁦25,812.807 Ω⁩ או שבר פשוט שלה. הערכים שלהם תלויים רק ב־e וב[[term:planck-constant|קבוע פלאנק]].",
        },
        {
          en: "The second way is the electron pump. It is the most direct, and still too weak and too delicate for everyday use. The third charges a known capacitor at a steady rate.",
          he: "הדרך השנייה היא משאבת האלקטרונים. היא הישירה ביותר, ועדיין חלשה ועדינה מדי לשימוש יומיומי. השלישית היא לטעון קבל ידוע בקצב קבוע.",
        },
        {
          en: "The same quantum standards serve the *Kibble balance*, the machine that realises the kilogram. It holds up a weight with the force on a coil that carries a current, and it finds that current and the voltage by comparison with the Josephson and Hall values. It does not define the ampere and is not needed to make one. It is a descendant of the older ampere balance, which worked the other way around and used a weight to measure a current.",
          he: "אותם תקנים קוונטיים משרתים את *מאזני קיבל*, המכונה שמממשת את הקילוגרם. הם מחזיקים משקולת בעזרת הכוח על סליל שזורם בו זרם, ומוצאים את הזרם הזה ואת המתח בהשוואה לערכים של ג׳וזפסון ושל הול. הם לא מגדירים את האמפר, ולא צריך אותם כדי ליצור אמפר. הם צאצא של מאזני האמפר הישנים, שפעלו הפוך: בעזרת משקל הם מדדו זרם.",
        },
        {
          picture: 0,
          size: [1200, 1668],
          focus: "50% 28%",
          caption: {
            en: "The NIST-4 Kibble balance in Gaithersburg, Maryland, with its cover off. It weighs a mass against the force on a current-carrying coil, and so realises the kilogram. The current and voltage are measured with quantum standards. Photo: Jennifer Lauren Lee, NIST, public domain.",
            he: "מאזני קיבל ⁦NIST-4⁩ בגייתרסברג, מרילנד, בלי המכסה. הם שוקלים מסה מול הכוח שפועל על סליל עם זרם, וכך מממשים את הקילוגרם. את הזרם ואת המתח מודדים בעזרת תקנים קוונטיים. צילום: ג׳ניפר לורן לי, ⁦NIST⁩, נחלת הכלל.",
          },
        },
        {
          en: "For everyone else the change of 2019 was invisible. The electrical units moved by about one part in ten million, far less than any household meter can show.",
          he: "כל האחרים לא הרגישו בשינוי של 2019. יחידות החשמל זזו בערך בחלק אחד מעשרה מיליון, הרבה פחות ממה שמד ביתי יכול להראות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{A} = 1\\ \\frac{\\text{C}}{\\text{s}} = \\frac{1}{1.602176634\\times 10^{-19}}\\ \\frac{\\text{electrons}}{\\text{second}}",
      text: {
        en: "The definition since 2019, written as a count: 6.241509 × 10¹⁸ elementary charges per second.",
        he: "ההגדרה מאז 2019, כתובה כספירה: ⁦6.241509 × 10¹⁸⁩ מטענים יסודיים בשנייה.",
      },
    },
    {
      tex: "I = \\frac{Q}{t} = n\\,e\\,f",
      text: {
        en: "Current is charge divided by time. In an electron pump the charge per cycle is n electrons, and f is the number of cycles per second.",
        he: "זרם הוא מטען חלקי זמן. במשאבת אלקטרונים המטען בכל מחזור הוא n אלקטרונים, ו־f הוא מספר המחזורים בשנייה.",
      },
    },
    {
      tex: "\\frac{F}{L} = \\frac{\\mu_0\\,I_1 I_2}{2\\pi d}",
      text: {
        en: "The force F on a length L of two long parallel wires a distance d apart. With 1 A in each and d = 1 m it is 2 × 10⁻⁷ N on each metre, the definition used until 2019.",
        he: "הכוח F על קטע באורך L של שני תילים ארוכים ומקבילים במרחק d. עם ⁦1 A⁩ בכל אחד ו־⁦d = 1 m⁩ הוא ⁦2 × 10⁻⁷ N⁩ על כל מטר, ההגדרה שהייתה בתוקף עד 2019.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
    },
    {
      tex: "I = \\frac{V}{R},\\qquad K_J = \\frac{2e}{h},\\qquad R_K = \\frac{h}{e^2}",
      text: {
        en: "How laboratories make an ampere: a voltage set by the Josephson constant K_J, divided by a resistance set by the von Klitzing constant R_K. Both are exact, because e and h are.",
        he: "כך יוצרים אמפר במעבדה: מתח שנקבע על ידי קבוע ג׳וזפסון ⁦K_J⁩, חלקי התנגדות שנקבעת על ידי קבוע פון קליצינג ⁦R_K⁩. שניהם מדויקים, כי e ו־h מדויקים.",
      },
    },
  ],
  table: {
    title: { en: "How big is an ampere? Currents compared", he: "כמה זה אמפר? השוואה בין זרמים" },
    intro: {
      en: "Typical values. The last column is the current divided by the elementary charge.",
      he: "ערכים אופייניים. העמודה האחרונה היא הזרם חלקי המטען היסודי.",
    },
    header: [
      { en: "Where", he: "איפה" },
      { en: "Current", he: "הזרם" },
      { en: "Electrons per second", he: "אלקטרונים בשנייה" },
    ],
    rows: [
      [{ en: "One open ion channel where nerve meets muscle", he: "תעלת יונים פתוחה אחת, במפגש של עצב ושריר" }, "3–5 pA", "2.5 × 10⁷"],
      [{ en: "Single-electron pump, 2015", he: "משאבת אלקטרונים, 2015" }, "87 pA", "5.5 × 10⁸"],
      [{ en: "Test current of a hearing-aid battery", he: "זרם הבדיקה של סוללה למכשיר שמיעה" }, "1.2 mA", "7.5 × 10¹⁵"],
      [{ en: "Small red LED", he: "לד אדום קטן" }, "20 mA", "1.2 × 10¹⁷"],
      [{ en: "USB-C charging at 3 A", he: "טעינה ב־⁦USB-C⁩ בזרם של ⁦3 A⁩" }, "3 A", "1.9 × 10¹⁹"],
      [{ en: "Two-slice toaster, 120 V", he: "מצנם לשתי פרוסות, ⁦120 V⁩" }, "7.5 A", "4.7 × 10¹⁹"],
      [{ en: "Household circuit in the USA", he: "מעגל ביתי בארצות הברית" }, "15 A", "9.4 × 10¹⁹"],
      [{ en: "Superconducting magnet of an MRI scanner", he: "המגנט העל־מוליך של סורק ⁦MRI⁩" }, "500 A", "3.1 × 10²¹"],
      [{ en: "Main magnets of the Large Hadron Collider", he: "המגנטים הראשיים של מאיץ ההדרונים הגדול" }, "11,080 A", "6.9 × 10²²"],
      [{ en: "Lightning flash", he: "הבזק ברק" }, "30,000 A", "1.9 × 10²³"],
      [
        { en: "Cell that makes aluminium", he: "תא לייצור אלומיניום" },
        "100,000–300,000 A",
        { en: "0.6 to 1.9 × 10²⁴", he: "⁦0.6⁩ עד ⁦1.9 × 10²⁴⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1820",
      title: { en: "Two wires", he: "שני תילים" },
      text: {
        en: "[[person:andre-marie-ampere|André-Marie Ampère]] shows that parallel wires attract when their currents run the same way and repel when they run in opposite ways.",
        he: "[[person:andre-marie-ampere|אנדרה־מארי אמפר]] מראה שתילים מקבילים נמשכים כשהזרמים זורמים באותו כיוון, ונדחים כשהם זורמים בכיוונים הפוכים.",
      },
    },
    {
      year: "1881",
      title: { en: "A name for the unit", he: "שם ליחידה" },
      text: {
        en: "The first International Electrical Congress, in Paris, names the unit of current after Ampère, together with the coulomb and the farad.",
        he: "הקונגרס הבינלאומי הראשון לחשמל, בפריז, קורא ליחידת הזרם על שם אמפר, יחד עם הקולון והפאראד.",
      },
    },
    {
      year: { en: "1893 and 1908", he: "1893 ו־1908" },
      title: { en: "Measured in silver", he: "נמדד בכסף" },
      text: {
        en: "Congresses in Chicago and London settle on an “international ampere”: the current that deposits 0.001118 grams of silver each second from a solution of silver nitrate.",
        he: "כינוסים בשיקגו ובלונדון קובעים את ״האמפר הבינלאומי״: הזרם שמשקע ⁦0.001118⁩ גרם כסף בכל שנייה מתמיסה של כסף חנקתי.",
      },
    },
    {
      year: { en: "1946–1948", he: "⁦1946–1948⁩" },
      title: { en: "Defined by a force", he: "מוגדר בעזרת כוח" },
      text: {
        en: "The international committee adopts the definition by two parallel wires in 1946. It takes effect on 1 January 1948 and is approved by the General Conference that October.",
        he: "הוועדה הבינלאומית מאמצת ב־1946 את ההגדרה בעזרת שני תילים מקבילים. היא נכנסת לתוקף ב־1 בינואר 1948, והוועידה הכללית מאשרת אותה באוקטובר.",
      },
    },
    {
      year: "1990",
      title: { en: "Quantum standards", he: "תקנים קוונטיים" },
      text: {
        en: "Laboratories start to use agreed values for the Josephson and quantum Hall effects. Measurements of voltage and resistance become more consistent than the ampere's own definition allows.",
        he: "מעבדות מתחילות להשתמש בערכים מוסכמים לאפקט ג׳וזפסון ולאפקט הול הקוונטי. מדידות של מתח והתנגדות נעשות אחידות יותר ממה שההגדרה של האמפר עצמה מאפשרת.",
      },
    },
    {
      year: "2015",
      title: { en: "Counting works", he: "הספירה עובדת" },
      text: {
        en: "At PTB in Germany a pump that moves one electron per cycle, 545 million times a second, gives the current ef to within 0.2 parts per million.",
        he: "במכון ⁦PTB⁩ בגרמניה משאבה שמעבירה אלקטרון אחד במחזור, 545 מיליון פעמים בשנייה, נותנת את הזרם ef בדיוק של 0.2 חלקים למיליון.",
      },
    },
    {
      year: { en: "2018–2019", he: "⁦2018–2019⁩" },
      title: { en: "Defined by a number", he: "מוגדר בעזרת מספר" },
      text: {
        en: "In November 2018 the General Conference on Weights and Measures fixes the value of e, along with constants for the kilogram, the kelvin and the mole. The new units apply from 20 May 2019.",
        he: "בנובמבר 2018 הוועידה הכללית למשקלות ולמידות קובעת את הערך של e, יחד עם קבועים לקילוגרם, לקלווין ולמול. היחידות החדשות בתוקף מ־20 במאי 2019.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is 1 ampere in simple words?", he: "מה זה אמפר אחד במילים פשוטות?" },
      answer: {
        en: "It is a rate of flow. If about 6 billion billion electrons pass through a wire each second, the current is one ampere. A phone on a fast charger takes a few amperes, and a small LED about a fiftieth of one.",
        he: "זה קצב של זרימה. אם בערך 6 מיליארד מיליארדי אלקטרונים עוברים בתיל בכל שנייה, הזרם הוא אמפר אחד. טלפון במטען מהיר צורך כמה אמפרים, ולד קטן צורך בערך חלק החמישים של אמפר.",
      },
    },
    {
      question: { en: "Why was the ampere redefined in 2019?", he: "למה הגדירו את האמפר מחדש ב־2019?" },
      answer: {
        en: "The old definition was hard to put into practice. Laboratories had long been using quantum standards that rest on e and h, and these had drifted slightly away from the official unit. Fixing e and h brought the two together and opened the way to counting electrons directly.",
        he: "את ההגדרה הישנה היה קשה ליישם. מעבדות השתמשו זה זמן רב בתקנים קוונטיים שנשענים על e ועל h, ונוצר פער קטן בינם לבין היחידה הרשמית. קביעת הערכים של e ושל h איחדה בין השניים ופתחה דרך לספירה ישירה של אלקטרונים.",
      },
    },
    {
      question: { en: "What is the difference between an ampere and a coulomb?", he: "מה ההבדל בין אמפר לקולון?" },
      answer: {
        en: "A coulomb is an amount of charge, and an ampere is how fast charge flows. It is like litres and litres per second. A current of 2 A for 10 seconds carries 20 coulombs.",
        he: "קולון הוא כמות של מטען, ואמפר הוא הקצב שבו המטען זורם. זה כמו ליטרים וליטרים בשנייה. זרם של ⁦2 A⁩ במשך 10 שניות מעביר 20 קולון.",
      },
    },
    {
      question: { en: "What is an ampere-hour?", he: "מה זה אמפר־שעה?" },
      answer: {
        en: "An amount of charge, not a current: what one ampere carries in an hour, or 3600 coulombs. A battery marked 5000 mAh holds 5 Ah. It could give 1 A for about five hours, or 5 A for about one.",
        he: "כמות של מטען, ולא זרם: מה שאמפר אחד מעביר בשעה, כלומר 3600 קולון. סוללה שכתוב עליה ⁦5000 mAh⁩ מכילה ⁦5 Ah⁩. היא יכולה לתת ⁦1 A⁩ במשך חמש שעות בערך, או ⁦5 A⁩ במשך שעה בערך.",
      },
    },
    {
      question: { en: "How many amps does an appliance draw?", he: "כמה אמפר צורך מכשיר חשמלי?" },
      answer: {
        en: "Divide its power by the voltage. A 2000 W kettle takes 2000 ÷ 230 = 8.7 A on a 230 V supply. The same power on 120 V would take 16.7 A. The rule is exact for things that heat; motors can draw more.",
        he: "מחלקים את ההספק במתח. קומקום של ⁦2000 W⁩ צורך ⁦2000 ÷ 230 = 8.7 A⁩ ברשת של ⁦230 V⁩. אותו הספק ב־⁦120 V⁩ היה דורש ⁦16.7 A⁩. הכלל מדויק למכשירי חימום; מנועים יכולים לצרוך יותר.",
      },
    },
  ],
  related: [
    "coulomb-unit",
    "electric-charge",
    "ohms-law-term",
    "volt",
    "amperes-law-term",
    "current-density",
    "tesla-unit",
    "planck-constant",
    "magnetic-permeability",
  ],
  links: [
    {
      url: "https://www.bipm.org/en/si-base-units/ampere",
      label: { en: "The ampere: the definition in force", he: "האמפר: ההגדרה שבתוקף" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/history-si/ampere",
      label: { en: "The ampere: a historical perspective", he: "האמפר: מבט היסטורי" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/utils/en/pdf/si-mep/SI-App2-ampere.pdf",
      label: { en: "How to realise the ampere and other electric units", he: "איך מממשים את האמפר ויחידות חשמל אחרות" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/ci/cipm/41-1946/resolution-2",
      label: { en: "The definition by two parallel wires, 1946", he: "ההגדרה בעזרת שני תילים מקבילים, 1946" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1",
      label: { en: "The revision of the SI, 2018", he: "העדכון של ⁦SI⁩, 2018" },
      publisher: "BIPM",
    },
    {
      url: "https://www.nist.gov/si-redefinition/ampere/ampere-history",
      label: { en: "Ampere: history", he: "האמפר: היסטוריה" },
      publisher: "NIST",
    },
    {
      url: "https://www.nist.gov/si-redefinition/kilogram/kilogram-kibble-balance",
      label: { en: "The Kibble balance", he: "מאזני קיבל" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kibble_balance",
      label: { en: "Kibble balance and ampere balance", he: "מאזני קיבל ומאזני אמפר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Conventional_electrical_unit",
      label: { en: "The agreed electrical values of 1990", he: "ערכי החשמל המוסכמים מ־1990" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1506.05965",
      label: { en: "A single-electron pump tested to 0.2 parts per million", he: "משאבת אלקטרונים שנבדקה בדיוק של 0.2 חלקים למיליון" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Electrical_Congress",
      label: { en: "The electrical congresses of 1881, 1893 and 1908", he: "כינוסי החשמל של 1881, 1893 ו־1908" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Andr%C3%A9-Marie_Amp%C3%A8re",
      label: { en: "André-Marie Ampère", he: "אנדרה־מארי אמפר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?mu0",
      label: { en: "The magnetic constant, CODATA 2022", he: "הקבוע המגנטי, ⁦CODATA 2022⁩" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Orders_of_magnitude_(current)",
      label: { en: "Currents from the smallest to the largest", he: "זרמים מהקטן ביותר ועד הגדול ביותר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/USB-C",
      label: { en: "Charging currents of USB-C", he: "זרמי הטעינה של ⁦USB-C⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://home.cern/science/engineering/pulling-together-superconducting-electromagnets",
      label: { en: "The current in the LHC magnets", he: "הזרם במגנטים של ⁦LHC⁩" },
      publisher: "CERN",
    },
    {
      url: "https://www.weather.gov/safety/lightning-power",
      label: { en: "How powerful is lightning?", he: "כמה חזק ברק?" },
      publisher: "National Weather Service",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process",
      label: { en: "The current that makes aluminium", he: "הזרם שמייצר אלומיניום" },
      publisher: "Wikipedia",
    },
  ],
};
