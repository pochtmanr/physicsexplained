import type { TermArticle } from "./types";

const AMPERES_LAW = { branchSlug: "electromagnetism", topicSlug: "amperes-law" } as const;
const DISPLACEMENT = { branchSlug: "electromagnetism", topicSlug: "displacement-current" } as const;

export const amperesLaw: TermArticle = {
  seo: {
    title: {
      en: "What Is Ampère's Law? Formula, Meaning and Field Graph",
      he: "מהו חוק אמפר? הנוסחה, המשמעות וגרף של השדה",
    },
    description: {
      en: "Ampère's law: add up the magnetic field around any closed loop and you get μ₀ times the current through it. Walk a loop and see when it works.",
      he: "חוק אמפר: סכמו את השדה המגנטי סביב לולאה סגורה, ותקבלו μ₀ כפול הזרם שעובר דרכה. לכו לאורך לולאה וראו מתי החוק עוזר.",
    },
  },
  definition: [
    {
      en: "Ampère's law says that if you go once around any closed loop and add up the magnetic field along the way, the total equals a constant times the electric current that passes through the loop. In symbols, $\\oint \\mathbf{B}\\cdot d\\boldsymbol{\\ell} = \\mu_0 I$.",
      he: "חוק אמפר אומר שאם הולכים פעם אחת סביב לולאה סגורה כלשהי וסוכמים את השדה המגנטי לאורך הדרך, הסכום שווה לקבוע כפול הזרם החשמלי שעובר דרך הלולאה. בסימנים: $\\oint \\mathbf{B}\\cdot d\\boldsymbol{\\ell} = \\mu_0 I$.",
    },
    {
      en: "The loop is not a wire. It is a line you choose, through air, metal or empty space. At every step only the part of the [[term:magnetic-field|field]] that points along the line counts, multiplied by the length of the step. The total is called the *circulation* of the field, and it is a [[term:line-integral|line integral]].",
      he: "הלולאה איננה תיל. זה קו שאתם בוחרים, באוויר, במתכת או בחלל ריק. בכל צעד נחשב רק החלק של [[term:magnetic-field|השדה]] שפונה לאורך הקו, כפול אורך הצעד. הסכום נקרא *הסירקולציה* של השדה, והוא [[term:line-integral|אינטגרל קווי]].",
    },
    {
      en: "Walk a loop below. A straight wire is seen end on, and its field runs in circles around it. The thick bar at the walker is the part of the field that counts. The graph keeps the running total.",
      he: "לכו לאורך לולאה באיור שלמטה. תיל ישר נראה מהקצה, והשדה שלו מקיף אותו במעגלים. הפס העבה אצל ההולך הוא החלק של השדה שנחשב. הגרף שומר את הסכום המצטבר.",
    },
    {
      scene: "AmpereLoopWireScene",
      caption: {
        en: "Go around a loop and add up the magnetic field. Around the wire the sum always ends at μ₀ times the current, whatever the shape of the loop. With the wire outside it rises and falls on the way and ends at zero.",
        he: "הקיפו לולאה וסכמו את השדה המגנטי. סביב התיל הסכום תמיד מסתיים ב־μ₀ כפול הזרם, בכל צורה של לולאה. כשהתיל בחוץ הסכום עולה ויורד בדרך ומסתיים באפס.",
      },
    },
    {
      en: "Two things make the law remarkable. The shape and size of the loop do not matter, because farther from the wire the field is weaker in just the proportion in which the path is longer. And a current outside the loop adds nothing. Its field is there at every step, but what it gives on one side it takes back on the other.",
      he: "שני דברים מיוחדים בחוק הזה. הצורה והגודל של הלולאה לא משנים, כי רחוק יותר מהתיל השדה חלש יותר בדיוק ביחס שבו הדרך ארוכה יותר. וזרם שמחוץ ללולאה לא תורם דבר. השדה שלו נמצא שם בכל צעד, אבל מה שהוא נותן בצד אחד הוא לוקח בחזרה בצד השני.",
    },
  ],
  sections: [
    {
      title: { en: "When it gives the field easily", he: "מתי הוא נותן את השדה בקלות" },
      blocks: [
        {
          en: "The law gives a total, and one total cannot tell you the field at every point. It gives the field only when symmetry does the rest. You need a loop on which the field has the same strength everywhere and runs along the path, or is zero, or crosses the path at a right angle. Then the sum is simply the field times a length.",
          he: "החוק נותן סכום, וסכום אחד לא יכול לומר מה השדה בכל נקודה. הוא נותן את השדה רק כשהסימטריה משלימה את השאר. צריך לולאה שלאורכה עוצמת השדה זהה בכל מקום והוא פונה לאורך המסלול, או שהוא אפס, או שהוא חוצה את המסלול בזווית ישרה. אז הסכום הוא פשוט השדה כפול אורך.",
        },
        {
          en: "Anything long, straight and round qualifies. Draw a circle around the axis, count the current inside it, and divide by the circumference. The figure does this for three conductors.",
          he: "כל דבר ארוך, ישר ועגול מתאים. מציירים מעגל סביב הציר, סופרים את הזרם שבתוכו ומחלקים בהיקף. האיור עושה זאת לשלושה מוליכים.",
        },
        {
          scene: "RoundConductorFieldScene",
          caption: {
            en: "Only the current inside the circle makes the field on it. In a solid wire the field grows from zero on the axis to a peak at the surface, then falls as 1/r. Inside a hollow tube, and outside a coaxial cable, there is none.",
            he: "רק הזרם שבתוך המעגל יוצר את השדה שעליו. בתיל מלא השדה גדל מאפס על הציר עד לשיא על פני התיל, ואז יורד כמו 1/r. בתוך צינור חלול ומחוץ לכבל קואקסיאלי אין שדה.",
          },
        },
        {
          en: "The coaxial cable shows why this is useful. The core carries the current out and the shield brings it back. A circle around the whole cable holds two equal and opposite currents, so the field outside is zero, and the cable does not disturb what lies next to it.",
          he: "הכבל הקואקסיאלי מראה למה זה שימושי. הליבה מובילה את הזרם הלוך, והסיכוך מחזיר אותו. מעגל סביב הכבל כולו מכיל שני זרמים שווים והפוכים, ולכן השדה בחוץ הוא אפס, והכבל לא מפריע למה שנמצא לידו.",
        },
        {
          en: "The same reasoning gives the field of a long [[term:solenoid|solenoid]], a [[term:toroid|toroid]] and a wide flat sheet of current. The [[/electromagnetism/amperes-law|topic page on Ampère's law]] works through the first two. For a short piece of wire, a square coil or a single ring, the law is still true but there is no such loop. There you add up the field piece by piece with the [[term:biot-savart-law-term|Biot–Savart law]].",
          he: "אותו שיקול נותן את השדה של [[term:solenoid|סליל]] ארוך, של [[term:toroid|טורואיד]] ושל משטח זרם רחב ושטוח. [[/electromagnetism/amperes-law|עמוד הנושא על חוק אמפר]] מפתח את שני הראשונים. בקטע קצר של תיל, בסליל מרובע או בטבעת בודדת החוק עדיין נכון, אבל אין לולאה כזאת. שם סוכמים את השדה קטע אחר קטע בעזרת [[term:biot-savart-law-term|חוק ביו־סבאר]].",
        },
      ],
    },
    {
      title: { en: "What Maxwell added", he: "מה מקסוול הוסיף" },
      blocks: [
        {
          en: "“The current through the loop” sounds clear, but it hides a choice. The loop is only an edge. The current is counted through a surface stretched across it, like a soap film on a ring, and the film may bulge. With a steady current every film gives the same answer, because charge that goes in must come out.",
          he: "״הזרם שעובר דרך הלולאה״ נשמע ברור, אבל מסתתרת בו בחירה. הלולאה היא רק שפה. את הזרם סופרים דרך משטח שמתוח עליה, כמו קרום סבון על טבעת, והקרום יכול להתנפח. כשהזרם קבוע כל קרום נותן אותה תשובה, כי מטען שנכנס חייב גם לצאת.",
        },
        {
          en: "Now charge a capacitor. A current of 1 A flows in the wires, and nothing crosses the gap between the plates. Draw the loop around the wire. A flat film is cut by the wire and counts 1 A. A film that bulges through the gap counts zero. One loop cannot have two circulations, so something is missing.",
          he: "עכשיו טענו קבל. זרם של ⁦1 A⁩ זורם בתילים, ושום דבר לא חוצה את הרווח שבין הלוחות. ציירו את הלולאה סביב התיל. התיל חותך קרום שטוח, והספירה היא ⁦1 A⁩. קרום שמתנפח דרך הרווח נותן אפס. ללולאה אחת לא יכולות להיות שתי סירקולציות, ולכן משהו חסר.",
        },
        {
          en: "[[person:james-clerk-maxwell|Maxwell]] found the missing piece. In the gap the electric field is growing, and a changing electric field makes a magnetic field just as a current does. He called its share the [[term:displacement-current|displacement current]]. In the gap it is exactly 1 A, and both films agree again. The full equation, the Ampère–Maxwell law, is one of the four [[term:maxwell-equations-term|Maxwell equations]]. With its new term it allows electric and magnetic fields to keep each other going through empty space, as light.",
          he: "[[person:james-clerk-maxwell|מקסוול]] מצא את החלק החסר. ברווח השדה החשמלי גדל, ושדה חשמלי משתנה יוצר שדה מגנטי בדיוק כמו זרם. את התרומה הזאת הוא כינה [[term:displacement-current|זרם ההעתקה]]. ברווח הוא שווה בדיוק ⁦1 A⁩, ושני הקרומים שוב מסכימים. המשוואה המלאה, חוק אמפר־מקסוול, היא אחת מארבע [[term:maxwell-equations-term|משוואות מקסוול]]. האיבר החדש מאפשר לשדה חשמלי ולשדה מגנטי לקיים זה את זה בחלל ריק, כאור.",
        },
      ],
    },
    {
      title: { en: "What the law does not say", he: "מה החוק לא אומר" },
      blocks: [
        {
          en: "A zero total does not mean a zero field. The loop beside the wire in the first figure lies in a field at every point. The law only says that the pushes along the path cancel.",
          he: "סכום אפס לא אומר שדה אפס. הלולאה שליד התיל באיור הראשון נמצאת בתוך שדה בכל נקודה שלה. החוק אומר רק שהתרומות לאורך המסלול מבטלות זו את זו.",
        },
        {
          en: "It is also not the law of the force between two wires, which Ampère did discover and which is often called *Ampère's force law*. That one once defined the unit of current, and its story is told under [[term:ampere-unit|ampere]].",
          he: "זה גם לא החוק של הכוח בין שני תילים, שאותו אמפר אכן גילה, ושמכונה לעיתים קרובות *חוק הכוח של אמפר*. החוק ההוא הגדיר פעם את יחידת הזרם, והסיפור שלו נמצא בערך [[term:ampere-unit|אמפר]].",
        },
        {
          en: "Inside iron and other magnetic materials, the current through the loop must include the tiny currents of the atoms. To avoid counting them, engineers write the same law with the [[term:h-field|H field]], and then only the current in the wires counts.",
          he: "בתוך ברזל וחומרים מגנטיים אחרים, הזרם דרך הלולאה חייב לכלול גם את הזרמים הזעירים של האטומים. כדי לא לספור אותם, מהנדסים כותבים את אותו חוק עם [[term:h-field|השדה H]], ואז נחשב רק הזרם שבתילים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\oint_C \\mathbf{B}\\cdot d\\boldsymbol{\\ell} = \\mu_0\\,I_{\\text{enc}}",
      text: {
        en: "The law for steady currents. C is the closed loop, I_enc the current through it. Curl the fingers of your right hand the way you walk: current along the thumb counts as positive.",
        he: "החוק לזרמים קבועים. C היא הלולאה הסגורה, ו־⁦I_enc⁩ הוא הזרם שעובר דרכה. כופפו את אצבעות יד ימין בכיוון ההליכה: זרם בכיוון האגודל נחשב חיובי.",
      },
      topic: AMPERES_LAW,
    },
    {
      tex: "B = \\frac{\\mu_0\\,I_{\\text{enc}}}{2\\pi r}",
      text: {
        en: "The field at distance r from the axis of anything long, straight and round. Only the current closer to the axis than r counts.",
        he: "השדה במרחק r מהציר של כל דבר ארוך, ישר ועגול. נחשב רק הזרם שקרוב לציר יותר מ־r.",
      },
      topic: AMPERES_LAW,
    },
    {
      tex: "\\oint_C \\mathbf{B}\\cdot d\\boldsymbol{\\ell} = \\mu_0\\left(I_{\\text{enc}} + \\varepsilon_0\\,\\frac{d\\Phi_E}{dt}\\right)",
      text: {
        en: "The Ampère–Maxwell law, true for changing currents too. Φ_E is the flux of the electric field through the same surface, and ε₀ dΦ_E/dt is the displacement current.",
        he: "חוק אמפר־מקסוול, שנכון גם לזרמים משתנים. ‏⁦Φ_E⁩ הוא השטף של השדה החשמלי דרך אותו משטח, ו־⁦ε₀ dΦ_E/dt⁩ הוא זרם ההעתקה.",
      },
      topic: DISPLACEMENT,
    },
    {
      tex: "\\nabla\\times\\mathbf{B} = \\mu_0\\,\\mathbf{J}",
      text: {
        en: "The same law at a single point, for steady currents: the curl of the field equals μ₀ times the current density J.",
        he: "אותו חוק בנקודה אחת, לזרמים קבועים: הרוטור של השדה שווה ל־μ₀ כפול צפיפות הזרם J.",
      },
      topic: AMPERES_LAW,
    },
  ],
  table: {
    title: { en: "Fields that follow from Ampère's law", he: "שדות שנובעים מחוק אמפר" },
    intro: {
      en: "Each result comes from one well-chosen loop. For comparison, the Earth's field is between 0.025 and 0.065 mT.",
      he: "כל תוצאה באה מלולאה אחת שנבחרה היטב. לשם השוואה, השדה של כדור הארץ הוא בין ⁦0.025⁩ ל־⁦0.065 mT⁩.",
    },
    header: [
      { en: "Current", he: "הזרם" },
      { en: "Loop", he: "הלולאה" },
      { en: "Field", he: "השדה" },
      { en: "Example", he: "דוגמה" },
    ],
    rows: [
      [
        { en: "Long straight wire", he: "תיל ישר וארוך" },
        { en: "Circle around the wire", he: "מעגל סביב התיל" },
        "B = μ₀I / 2πr",
        { en: "10 A, 1 cm away: 0.2 mT", he: "⁦10 A⁩ במרחק ⁦1 cm⁩: ⁦0.2 mT⁩" },
      ],
      [
        { en: "Inside a solid wire of radius a", he: "בתוך תיל מלא ברדיוס a" },
        { en: "Circle inside the metal", he: "מעגל בתוך המתכת" },
        "B = μ₀Ir / 2πa²",
        {
          en: "10 A, a = 4 mm, r = 2 mm: 0.25 mT",
          he: "⁦10 A⁩, ⁦a = 4 mm⁩, ⁦r = 2 mm⁩: ⁦0.25 mT⁩",
        },
      ],
      [
        { en: "Coaxial cable, outside", he: "כבל קואקסיאלי, מבחוץ" },
        { en: "Circle around the whole cable", he: "מעגל סביב הכבל כולו" },
        "B = 0",
        { en: "Any current", he: "כל זרם" },
      ],
      [
        { en: "Wide flat sheet", he: "משטח רחב ושטוח" },
        { en: "Rectangle through the sheet", he: "מלבן שחוצה את המשטח" },
        "B = μ₀K / 2",
        { en: "K = 1 A in each cm of width: 0.063 mT", he: "⁦K = 1 A⁩ בכל ⁦cm⁩ של רוחב: ⁦0.063 mT⁩" },
      ],
      [
        { en: "Long solenoid, inside", he: "סליל ארוך, מבפנים" },
        { en: "Rectangle through the winding", he: "מלבן שחוצה את הליפופים" },
        "B = μ₀nI",
        { en: "1000 turns per metre, 1 A: 1.26 mT", he: "1000 ליפופים למטר, ⁦1 A⁩: ⁦1.26 mT⁩" },
      ],
      [
        { en: "Toroid, inside", he: "טורואיד, מבפנים" },
        { en: "Circle inside the ring", he: "מעגל בתוך הטבעת" },
        "B = μ₀NI / 2πr",
        {
          en: "500 turns, 2 A, r = 5 cm: 4 mT",
          he: "500 ליפופים, ⁦2 A⁩, ⁦r = 5 cm⁩: ⁦4 mT⁩",
        },
      ],
      [
        { en: "The ITER fusion reactor", he: "כור ההיתוך ITER" },
        { en: "Circle of 6.2 m along the plasma", he: "מעגל של ⁦6.2 m⁩ לאורך הפלזמה" },
        "NI = 2πrB / μ₀",
        {
          en: "5.3 T takes 164 million amperes through the hole of the ring",
          he: "⁦5.3 T⁩ דורשים 164 מיליון אמפר דרך החור של הטבעת",
        },
      ],
    ],
  },
  timeline: [
    {
      year: "1820",
      title: { en: "A needle moves", he: "מחט זזה" },
      text: {
        en: "[[person:hans-christian-orsted|Ørsted]] publishes his discovery that a compass needle turns near an electric current. The field goes around the wire.",
        he: "[[person:hans-christian-orsted|ארסטד]] מפרסם את התגלית שמחט של מצפן מסתובבת ליד זרם חשמלי. השדה מקיף את התיל.",
      },
    },
    {
      year: { en: "September 1820", he: "ספטמבר 1820" },
      title: { en: "Ampère begins", he: "אמפר מתחיל" },
      text: {
        en: "[[person:andre-marie-ampere|Ampère]] sees the experiment shown at the Academy in Paris and starts on a theory. He finds that parallel wires attract or repel each other.",
        he: "[[person:andre-marie-ampere|אמפר]] רואה את הניסוי באקדמיה בפריז ומתחיל לבנות תאוריה. הוא מגלה שתילים מקבילים מושכים או דוחים זה את זה.",
      },
    },
    {
      year: "1826",
      title: { en: "Ampère's great memoir", he: "החיבור הגדול של אמפר" },
      text: {
        en: "He publishes a mathematical theory “uniquely deduced from experience”. Its law is about forces between pieces of current, not about a field around a loop.",
        he: "הוא מפרסם תאוריה מתמטית ״שנגזרה מן הניסיון בלבד״. החוק שבה עוסק בכוחות בין קטעי זרם, ולא בשדה סביב לולאה.",
      },
    },
    {
      year: "1855",
      title: { en: "The loop law in words", he: "חוק הלולאה במילים" },
      text: {
        en: "Maxwell reads *On Faraday's Lines of Force* in Cambridge. His Law III: “The entire magnetic intensity round the boundary of any surface measures the quantity of electric current which passes through that surface.”",
        he: "מקסוול קורא בקיימברידג׳ את ⁦*On Faraday's Lines of Force*⁩. חוק ⁦III⁩ שלו: העוצמה המגנטית הכוללת סביב השפה של משטח כלשהו מודדת את כמות הזרם החשמלי שעובר דרך המשטח.",
      },
    },
    {
      year: { en: "1861–1862", he: "⁦1861–1862⁩" },
      title: { en: "The missing term", he: "האיבר החסר" },
      text: {
        en: "In *On Physical Lines of Force* Maxwell corrects the equations of electric currents: a changing electric displacement must be added to the current.",
        he: "ב־⁦*On Physical Lines of Force*⁩ מקסוול מתקן את משוואות הזרם החשמלי: יש להוסיף לזרם את השינוי בהעתקה החשמלית.",
      },
    },
    {
      year: "1865",
      title: { en: "Light", he: "אור" },
      text: {
        en: "*A Dynamical Theory of the Electromagnetic Field* uses the completed law. Its waves travel at nearly the measured speed of light, and Maxwell concludes that light is an electromagnetic disturbance.",
        he: "⁦*A Dynamical Theory of the Electromagnetic Field*⁩ משתמש בחוק השלם. הגלים שלו נעים כמעט במהירות האור שנמדדה, ומקסוול מסיק שהאור הוא הפרעה אלקטרומגנטית.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is Ampère's law in simple words?", he: "מהו חוק אמפר במילים פשוטות?" },
      answer: {
        en: "Electric current makes a magnetic field that circles around it. Go around the current on any closed path, add up the field along the way, and the total tells you how much current you went around.",
        he: "זרם חשמלי יוצר שדה מגנטי שמקיף אותו. הקיפו את הזרם במסלול סגור כלשהו, סכמו את השדה לאורך הדרך, והסכום יגיד לכם כמה זרם הקפתם.",
      },
    },
    {
      question: {
        en: "What is the difference between Ampère's law and the Biot–Savart law?",
        he: "מה ההבדל בין חוק אמפר לחוק ביו־סבאר?",
      },
      answer: {
        en: "Biot–Savart gives the field at a point by adding the contribution of every piece of wire, and it works for any shape. Ampère's law relates the field along a whole loop to the current inside. For steady currents the two agree. Use Ampère's law when there is symmetry and Biot–Savart when there is not.",
        he: "חוק ביו־סבאר נותן את השדה בנקודה על ידי סכימת התרומה של כל קטע תיל, והוא עובד לכל צורה. חוק אמפר קושר את השדה לאורך לולאה שלמה לזרם שבתוכה. לזרמים קבועים שניהם מסכימים. השתמשו בחוק אמפר כשיש סימטריה, ובביו־סבאר כשאין.",
      },
    },
    {
      question: { en: "Is Ampère's law always true?", he: "האם חוק אמפר תמיד נכון?" },
      answer: {
        en: "In its first form only for steady currents. When currents or electric fields change, Maxwell's extra term is needed, and with it the law holds always. In an ordinary circuit away from capacitors the extra term is usually too small to notice.",
        he: "בצורתו הראשונה רק לזרמים קבועים. כשזרמים או שדות חשמליים משתנים צריך את האיבר של מקסוול, ואיתו החוק נכון תמיד. במעגל חשמלי רגיל, הרחק מקבלים, האיבר הנוסף בדרך כלל קטן מכדי להבחין בו.",
      },
    },
    {
      question: { en: "Did Ampère discover Ampère's law?", he: "האם אמפר גילה את חוק אמפר?" },
      answer: {
        en: "Accounts differ. Some credit him with it, but the law he published is about the force between currents. The statement about a closed loop appears in Maxwell's paper of 1855, built on the work of Ampère and Faraday.",
        he: "הדעות חלוקות. יש מי שמייחסים לו אותו, אבל החוק שאמפר פרסם עוסק בכוח בין זרמים. הניסוח על לולאה סגורה מופיע במאמר של מקסוול מ־1855, שנבנה על עבודתם של אמפר ושל פאראדיי.",
      },
    },
    {
      question: { en: "What is μ₀ in Ampère's law?", he: "מה זה μ₀ בחוק אמפר?" },
      answer: {
        en: "The magnetic constant, also called the permeability of the vacuum. It says how much field a current makes: 1.25663706127 × 10⁻⁶ N/A², very nearly 4π × 10⁻⁷. Until 2019 it was exactly 4π × 10⁻⁷ by definition. Now it is measured.",
        he: "הקבוע המגנטי, שנקרא גם הפרמאביליות של הריק. הוא אומר כמה שדה יוצר זרם: ⁦1.25663706127 × 10⁻⁶ N/A²⁩, קרוב מאוד ל־⁦4π × 10⁻⁷⁩. עד 2019 הוא היה בדיוק ⁦4π × 10⁻⁷⁩ לפי ההגדרה. היום מודדים אותו.",
      },
    },
  ],
  related: [
    "biot-savart-law-term",
    "magnetic-field",
    "displacement-current",
    "solenoid",
    "toroid",
    "ampere-unit",
    "curl",
    "line-integral",
    "maxwell-equations-term",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/12-5-amperes-law",
      label: { en: "Ampère's law, with thin and thick wires", he: "חוק אמפר, עם תיל דק ותיל עבה" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves",
      label: { en: "Maxwell's correction and the charging capacitor", he: "התיקון של מקסוול והקבל הנטען" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikisource.org/wiki/On_Faraday%27s_Lines_of_Force",
      label: { en: "Maxwell, On Faraday's Lines of Force, 1855", he: "מקסוול, על קווי הכוח של פאראדיי, 1855" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/On_Physical_Lines_of_Force",
      label: { en: "Maxwell, On Physical Lines of Force, 1861–1862", he: "מקסוול, על קווי כוח פיזיקליים, ⁦1861–1862⁩" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field/Part_VI",
      label: {
        en: "Maxwell, A Dynamical Theory of the Electromagnetic Field, part VI",
        he: "מקסוול, תאוריה דינמית של השדה האלקטרומגנטי, חלק ⁦VI⁩",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4360095/",
      label: { en: "Longair on Maxwell's paper of 1865", he: "לונגייר על המאמר של מקסוול מ־1865" },
      publisher: "Philosophical Transactions A",
    },
    {
      url: "https://en.wikipedia.org/wiki/Amp%C3%A8re%27s_circuital_law",
      label: { en: "Ampère's circuital law: forms and history", he: "חוק אמפר: צורות והיסטוריה" },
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
      url: "https://www.ngdc.noaa.gov/geomag/faqgeom.shtml",
      label: { en: "The strength of the Earth's magnetic field", he: "עוצמת השדה המגנטי של כדור הארץ" },
      publisher: "NOAA",
    },
    {
      url: "https://en.wikipedia.org/wiki/ITER",
      label: { en: "ITER: size and magnetic field", he: "⁦ITER⁩: הגודל והשדה המגנטי" },
      publisher: "Wikipedia",
    },
  ],
};
