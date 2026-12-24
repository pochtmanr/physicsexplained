import type { TermArticle } from "./types";

export const capacitorCharging: TermArticle = {
  seo: {
    title: { en: "Capacitor Charging and Discharging: Formula, Curve and Time", he: "טעינה ופריקה של קבל: נוסחה, עקומה וזמן" },
    description: { en: "A capacitor charges fast at first and ever more slowly later. See the curve, the formula, how long it takes, and why half of the energy can be lost.", he: "קבל נטען מהר בהתחלה ולאט יותר ויותר בהמשך. ראו את העקומה ואת הנוסחה, כמה זמן זה לוקח, ולמה חצי מהאנרגיה יכול ללכת לאיבוד." },
  },
  definition: [
    { en: "Capacitor charging is the build-up of charge and voltage on a [[term:capacitor|capacitor]] that is joined to a source. Through a resistor it follows a curve that rises quickly at first and then flattens out as the voltage nears that of the source.", he: "טעינת קבל היא הצטברות של מטען ומתח על [[term:capacitor|קבל]] שמחובר למקור. דרך נגד היא עוקבת אחרי עקומה שעולה מהר בהתחלה, ומשתטחת ככל שהמתח מתקרב למתח של המקור." },
    { en: "The pace is set by the product of the resistance and the capacitance, $\\tau = RC$, called the [[term:rc-time-constant|time constant]]. After one time constant the voltage has reached 63% of its final value. After five it is above 99%, and the capacitor counts as full.", he: "הקצב נקבע לפי מכפלת ההתנגדות בקיבול, $\\tau = RC$, שנקראת [[term:rc-time-constant|קבוע הזמן]]. אחרי קבוע זמן אחד המתח מגיע ל־63% מהערך הסופי. אחרי חמישה הוא מעל 99%, והקבל נחשב מלא." },
    { en: "Discharging through the same resistor is the mirror image. The voltage falls quickly at first and then ever more slowly, and after one time constant 37% is left.", he: "פריקה דרך אותו נגד היא תמונת ראי. המתח יורד מהר בהתחלה ולאט יותר ויותר בהמשך, ואחרי קבוע זמן אחד נשארים ממנו 37%." },
    {
      scene: "CapacitorTimerScene",
      caption: { en: "Charging, discharging, and the moment a chosen voltage is reached. Set the resistance and the capacitance, then move the mark. The rising curve crosses it after a time that depends on RC and on the height of the mark, and not on the voltage of the source.", he: "טעינה, פריקה, והרגע שבו מגיעים למתח שבחרתם. קבעו את ההתנגדות ואת הקיבול, ואז הזיזו את הסף. העקומה העולה חוצה אותו אחרי זמן שתלוי ב־⁦RC⁩ ובגובה הסף, ולא במתח של המקור." },
    },
  ],
  sections: [
    {
      title: { en: "Why does the charging slow down?", he: "למה הטעינה מאטה?" },
      blocks: [
        { en: "The current is driven by the voltage that is left over for the resistor: the source minus the capacitor. At the start the capacitor is empty and the whole voltage pushes the current, $V_0/R$. Every bit of charge that arrives raises the voltage of the capacitor and leaves less for the resistor.", he: "את הזרם מניע המתח שנשאר לנגד: מתח המקור פחות מתח הקבל. בהתחלה הקבל ריק, וכל המתח דוחף את הזרם, $V_0/R$. כל מנת מטען שמגיעה מעלה את המתח של הקבל ומשאירה פחות לנגד." },
        { en: "So the closer it gets, the slower it goes. In each time constant the missing part shrinks to 37% of what it was, whether it was 9 volts or 9 millivolts. Halving the resistance doubles the current and makes everything happen twice as fast. The [[/electromagnetism/rc-circuits|topic on RC circuits]] derives the curve from this rule.", he: "לכן ככל שמתקרבים לסוף, הטעינה איטית יותר. בכל קבוע זמן החלק החסר מתכווץ ל־37% ממה שהיה, בין שהיה 9 וולט ובין שהיה 9 מילי־וולט. אם מקטינים את ההתנגדות פי שניים, הזרם גדל פי שניים והכול קורה מהר פי שניים. [[/electromagnetism/rc-circuits|הנושא על מעגלי RC]] מפתח את העקומה מהכלל הזה." },
        { en: "Without a resistor in the circuit, the resistance of the wires and of the source plays the part. The rush of current is then very large and very short. This is why a device with large capacitors can spark at the plug when it is switched on.", he: "כשאין במעגל נגד, ההתנגדות של התילים ושל המקור ממלאת את תפקידו. פרץ הזרם אז גדול מאוד וקצר מאוד. לכן מכשיר עם קבלים גדולים יכול להוציא ניצוץ בתקע כשמחברים אותו." },
      ],
    },
    {
      title: { en: "How long does it take?", he: "כמה זמן זה לוקח?" },
      blocks: [
        { en: "Multiply ohms by farads and you have seconds. A capacitor of 100 µF behind 10 kΩ has a time constant of 1 second and is practically full after 5. The table below gives the share reached at each moment.", he: "כפלו אוהם בפאראד, וקיבלתם שניות. לקבל של ⁦100 µF⁩ שנטען דרך ⁦10 kΩ⁩ יש קבוע זמן של שנייה אחת, והוא כמעט מלא אחרי 5 שניות. הטבלה שלמטה מראה לאיזה חלק הוא הגיע בכל רגע." },
        { en: "To find the time for any other voltage, turn the formula round: $t = -RC\\,\\ln(1 - V/V_0)$. Half the voltage takes 0.69 time constants and 90% takes 2.3.", he: "כדי למצוא את הזמן עד לכל מתח אחר, הופכים את הנוסחה: $t = -RC\\,\\ln(1 - V/V_0)$. לחצי מהמתח מגיעים אחרי 0.69 קבועי זמן, ול־90% אחרי 2.3." },
        { en: "Timers work this way. A capacitor charges until a circuit notices that a set voltage has been reached, and it is then emptied to start again. The interval between two sweeps of a windscreen wiper can be changed by turning a variable resistor. The timer chip 555 watches for one third and two thirds of the supply voltage, so its timing does not depend on how fresh the battery is.", he: "כך פועלים טיימרים. קבל נטען עד שמעגל מזהה שהמתח הגיע לערך שנקבע, ואז מרוקנים אותו ומתחילים מחדש. את ההפסקה בין שתי תנועות של מגב במכונית אפשר לשנות בסיבוב של נגד משתנה. שבב הטיימר 555 משווה את המתח לשליש ולשני שלישים של מתח ההזנה, ולכן התזמון שלו לא תלוי במצב הסוללה." },
      ],
    },
    {
      title: { en: "Where does half of the energy go?", he: "לאן הולך חצי מהאנרגיה?" },
      blocks: [
        { en: "Charge an empty capacitor from a battery and add up the energy. The battery moves the charge $Q = CV_0$ at its full voltage and does the work $QV_0$. The capacitor ends with $\\tfrac12QV_0$. The other half is gone.", he: "טענו קבל ריק מסוללה וסכמו את האנרגיה. הסוללה מעבירה את המטען $Q = CV_0$ במתח המלא שלה ועושה עבודה $QV_0$. בקבל יש בסוף $\\tfrac12QV_0$. החצי השני איננו." },
        {
          scene: "CapacitorChargingScene",
          caption: { en: "The battery's work splits into two equal parts. With the source switched on in one step, the energy stored and the heat grow to the same height for every resistance. A larger resistance only makes it slower. Then choose four voltage steps and see the heat shrink.", he: "העבודה של הסוללה מתחלקת לשני חלקים שווים. כשהמקור מופעל בבת אחת, האנרגיה האגורה והחום עולים לאותו גובה בכל התנגדות. התנגדות גדולה יותר רק מאטה את התהליך. אחר כך בחרו ארבע מדרגות מתח וראו איך החום קטן." },
        },
        { en: "It has become heat in the resistance. Making the resistance small does not help: the current is then larger and lasts a shorter time, and the heat comes out the same. If the resistance is so small that it hardly matters, the charge swings to and fro, and part of the energy leaves as radio waves.", he: "הוא הפך לחום בהתנגדות. להקטין את ההתנגדות לא עוזר: הזרם אז גדול יותר ונמשך פחות זמן, ומתקבל אותו חום. אם ההתנגדות כל כך קטנה שהיא כמעט לא משפיעה, המטען מתנדנד הלוך ושוב, וחלק מהאנרגיה יוצא כגלי רדיו." },
        { en: "The loss is a price for the *way* of charging, not a law of nature. It arises because the source stands at its full voltage while the capacitor is still empty. Raise the source in $N$ equal steps and let the capacitor catch up each time, and the loss falls to one part in $N$ of what it was. A source that keeps just ahead of the capacitor, or a circuit that passes the energy through a coil, can bring it close to zero. Switching power supplies use coils for this reason.", he: "ההפסד הוא המחיר של *דרך* הטעינה, לא חוק טבע. הוא נוצר כי המקור כבר במתח המלא כשהקבל עדיין ריק. העלו את מתח המקור ב־$N$ מדרגות שוות, תנו לקבל להשיג אותו בכל פעם, וההפסד יקטן פי $N$. מקור שרק מקדים מעט את הקבל, או מעגל שמעביר את האנרגיה דרך סליל, יכולים להוריד אותו כמעט לאפס. מהסיבה הזאת יש סלילים בספקי כוח ממותגים." },
      ],
    },
    {
      title: { en: "Two capacitors and a missing half", he: "שני קבלים וחצי חסר" },
      blocks: [
        { en: "A well-known puzzle has the same answer. Join a charged capacitor to an equal empty one. The charge divides, both end at half the voltage, and the energy of the two together is only half of what the first one held.", he: "לחידה מוכרת יש אותה תשובה. חברו קבל טעון לקבל זהה וריק. המטען מתחלק, המתח על שניהם יורד לחצי, ובשניהם יחד יש רק חצי מהאנרגיה שהייתה בראשון." },
        { en: "Nothing is wrong with the conservation of energy. The missing half went into heat in the wires, a spark at the switch or radiation. The puzzle arises only if one insists on wires without any resistance or inductance, which do not exist.", he: "שימור האנרגיה לא נפגע. החצי החסר הפך לחום בתילים, לניצוץ במתג או לקרינה. החידה קיימת רק אם מתעקשים על תילים בלי שום התנגדות או השראות, ותילים כאלה אין." },
      ],
    },
  ],
  formulas: [
    {
      tex: "V(t) = V_0\\left(1 - e^{-t/RC}\\right)",
      text: { en: "The voltage of a capacitor that starts empty and is charged from a source V₀ through the resistance R.", he: "המתח של קבל שמתחיל ריק ונטען ממקור ⁦V₀⁩ דרך ההתנגדות R." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "I(t) = \\frac{V_0}{R}\\,e^{-t/RC}",
      text: { en: "The current while charging. It is largest at the first moment and falls with the same time constant.", he: "הזרם בזמן הטעינה. הוא הגדול ביותר ברגע הראשון, ויורד עם אותו קבוע זמן." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "V(t) = V_0\\,e^{-t/RC}",
      text: { en: "Discharging through R from the voltage V₀.", he: "פריקה דרך R מהמתח ⁦V₀⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "t = -RC\\,\\ln\\!\\left(1 - \\frac{V}{V_0}\\right)",
      text: { en: "The time to reach the voltage V while charging.", he: "הזמן עד שמגיעים למתח V בטעינה." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "\\underbrace{C V_0^2}_{\\text{source}} = \\underbrace{\\tfrac12 C V_0^2}_{\\text{stored}} + \\underbrace{\\tfrac12 C V_0^2}_{\\text{lost}}",
      text: { en: "The energy account for one step from an empty capacitor to a fixed voltage V₀, for any resistance.", he: "מאזן האנרגיה של מדרגה אחת, מקבל ריק למתח קבוע ⁦V₀⁩, בכל התנגדות." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "W_{\\text{lost}} = \\frac{1}{N}\\cdot\\tfrac12 C V_0^2",
      text: { en: "The loss when the source is raised in N equal steps, with time to settle after each.", he: "ההפסד כשמעלים את מתח המקור ב־N מדרגות שוות, עם זמן להתייצב אחרי כל אחת." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
  ],
  table: {
    title: { en: "How far a capacitor has come after each time constant", he: "לאן מגיע קבל אחרי כל קבוע זמן" },
    intro: { en: "The time constant is RC. The last column is the energy as a share of its final value: it lags behind the voltage, because it follows the square.", he: "קבוע הזמן הוא ⁦RC⁩. העמודה האחרונה היא האנרגיה כחלק מהערך הסופי שלה. היא מפגרת אחרי המתח, כי היא תלויה בריבוע שלו." },
    header: [{ en: "Time", he: "זמן" }, { en: "Voltage while charging", he: "מתח בטעינה" }, { en: "Voltage while discharging", he: "מתח בפריקה" }, { en: "Energy while charging", he: "אנרגיה בטעינה" }],
    rows: [
      ["0.5 RC", "39%", "61%", "15%"],
      ["0.69 RC", "50%", "50%", "25%"],
      ["1 RC", "63%", "37%", "40%"],
      ["2 RC", "86%", "14%", "75%"],
      ["3 RC", "95%", "5.0%", "90%"],
      ["4 RC", "98%", "1.8%", "96%"],
      ["5 RC", "99.3%", "0.7%", "98.7%"],
    ],
  },
  timeline: [
    {
      year: { en: "1745 to 1746", he: "1745 עד 1746" },
      title: { en: "Charge kept in glass", he: "מטען שנשמר בזכוכית" },
      text: { en: "The [[term:leyden-jar|Leyden jar]] is discovered. Charging it takes many turns of an electrical machine, and the discharge is over in a flash.", he: "מתגלה [[term:leyden-jar|צנצנת ליידן]]. כדי לטעון אותה צריך סיבובים רבים של מכונת חשמל, והפריקה נגמרת בהבזק." },
    },
    {
      year: "1826",
      title: { en: "A hint of swinging", he: "רמז לתנודה" },
      text: { en: "Félix Savary magnetises needles with the discharge of a jar. They come out magnetised sometimes one way and sometimes the other, and he suspects that the current reverses.", he: "פליקס סאווארי ממגנט מחטים בפריקה של צנצנת. לפעמים הן יוצאות ממוגנטות בכיוון אחד ולפעמים בכיוון ההפוך, והוא חושד שהזרם מתהפך." },
    },
    {
      year: "1853",
      title: { en: "The discharge calculated", he: "חישוב של הפריקה" },
      text: { en: "[[person:lord-kelvin|William Thomson]] works out the discharge of a Leyden jar through a circuit with inductance. It can swing back and forth.", he: "[[person:lord-kelvin|וויליאם תומסון]] מחשב את הפריקה של צנצנת ליידן דרך מעגל עם השראות. היא יכולה להתנדנד הלוך ושוב." },
    },
    {
      year: "1857",
      title: { en: "The swing made visible", he: "רואים את התנודה" },
      text: { en: "Berend Wilhelm Feddersen photographs the discharge in a rotating mirror and sees separate flashes.", he: "ברנד וילהלם פדרסן מצלם את הפריקה במראה מסתובבת ורואה הבזקים נפרדים." },
    },
    {
      year: "1971",
      title: { en: "The timer chip", he: "שבב הטיימר" },
      text: { en: "Hans Camenzind designs the 555, which turns the charging of a capacitor into exact time intervals. It goes on sale in 1972.", he: "הנס קמנצינד מתכנן את ה־555, שהופך טעינה של קבל לפרקי זמן מדויקים. הוא יוצא לשוק ב־1972." },
    },
  ],
  questions: [
    {
      question: { en: "How long does a capacitor take to charge fully?", he: "כמה זמן לוקח לקבל להיטען עד הסוף?" },
      answer: { en: "In theory it never quite does. In practice one waits five time constants, 5RC, when it has reached 99.3%. With 1 kΩ and 1000 µF that is 5 seconds.", he: "בתאוריה הוא אף פעם לא נטען לגמרי. במעשה מחכים חמישה קבועי זמן, ⁦5RC⁩, ואז הוא מגיע ל־99.3%. עם ⁦1 kΩ⁩ ו־⁦1000 µF⁩ אלה 5 שניות." },
    },
    {
      question: { en: "Does a higher voltage charge a capacitor faster?", he: "האם מתח גבוה יותר טוען קבל מהר יותר?" },
      answer: { en: "It charges it to a higher voltage in the same time. The time constant contains only R and C. A *fixed* voltage, say 5 V, is reached sooner from a 12 V source than from a 6 V one.", he: "הוא טוען אותו למתח גבוה יותר באותו זמן. בקבוע הזמן יש רק R ו־C. למתח *קבוע מראש*, למשל ⁦5 V⁩, מגיעים מהר יותר ממקור של ⁦12 V⁩ מאשר ממקור של ⁦6 V⁩." },
    },
    {
      question: { en: "Why does the current stop when the capacitor is full?", he: "למה הזרם נפסק כשהקבל מלא?" },
      answer: { en: "Its voltage then equals that of the source. Nothing is left over to drive a current through the resistor.", he: "המתח שלו שווה אז למתח של המקור. לא נשאר מתח שיניע זרם דרך הנגד." },
    },
    {
      question: { en: "Is half of the energy always lost?", he: "האם חצי מהאנרגיה תמיד הולך לאיבוד?" },
      answer: { en: "No. It is lost when an empty capacitor is joined in one step to a source of fixed voltage. Charging in small steps, with a source that rises slowly or through a coil wastes less.", he: "לא. זה קורה כשמחברים קבל ריק בבת אחת למקור במתח קבוע. בטעינה במדרגות קטנות, ממקור שעולה לאט או דרך סליל, מבזבזים פחות." },
    },
    {
      question: { en: "Why does a capacitor discharge so fast when shorted?", he: "למה קבל נפרק כל כך מהר בקצר?" },
      answer: { en: "The resistance is then only that of the metal, perhaps a hundredth of an ohm. With 1000 µF the time constant is about ten millionths of a second, and at 12 V the current can pass a thousand amperes. With a larger capacitor or a higher voltage this melts contacts and can injure people, which is why capacitors are emptied through a resistor.", he: "ההתנגדות אז היא רק זו של המתכת, אולי מאית האוהם. עם ⁦1000 µF⁩ קבוע הזמן הוא בערך עשר מיליוניות השנייה, וב־⁦12 V⁩ הזרם יכול לעבור אלף אמפר. בקבל גדול יותר או במתח גבוה יותר הזרם הזה מתיך מגעים ועלול לפצוע אנשים, ולכן מרוקנים קבלים דרך נגד." },
    },
  ],
  related: ["rc-time-constant", "capacitor", "capacitance-term", "resistor", "farad", "field-energy-density", "conservation-of-energy", "ohms-law-term", "leyden-jar"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
      label: { en: "Charging and discharging through a resistor, and timers", he: "טעינה ופריקה דרך נגד, וטיימרים" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor",
      label: { en: "Energy stored in a capacitor, with the defibrillator", he: "האנרגיה שאגורה בקבל, עם הדפיברילטור" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/RC_time_constant",
      label: { en: "The time constant of an RC circuit", he: "קבוע הזמן של מעגל ⁦RC⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Two_capacitor_paradox",
      label: { en: "The puzzle of the two capacitors", he: "חידת שני הקבלים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/pdf/1912.12698",
      label: { en: "The heat lost when a capacitor is charged in N steps", he: "החום שהולך לאיבוד כשטוענים קבל ב־N מדרגות" },
      publisher: "arXiv",
    },
    {
      url: "https://staff.najah.edu/media/published_research/2020/10/12/2020_-_Theoretical_and_Experimental_Analysis_of_Energy_in_Charging_a_Capacitor_by_Step-Wise_Potential.pdf",
      label: { en: "Charging in steps, theory and experiment (2020)", he: "טעינה במדרגות, תאוריה וניסוי (2020)" },
      publisher: "An-Najah National University",
    },
    {
      url: "https://en.wikipedia.org/wiki/LC_circuit",
      label: { en: "Savary, Thomson and Feddersen on the discharge that swings", he: "סאווארי, תומסון ופדרסן על הפריקה שמתנדנדת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/555_timer_IC",
      label: { en: "The 555 timer", he: "הטיימר 555" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Buck_converter",
      label: { en: "A switching supply that passes energy through a coil", he: "ספק ממותג שמעביר אנרגיה דרך סליל" },
      publisher: "Wikipedia",
    },
  ],
};
