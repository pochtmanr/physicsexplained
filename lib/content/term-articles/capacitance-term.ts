import type { TermArticle } from "./types";

export const capacitanceTerm: TermArticle = {
  seo: {
    title: { en: "Capacitance: Definition, Formula, Unit and Examples", he: "קיבול חשמלי: הגדרה, נוסחה, יחידות ודוגמאות" },
    description: { en: "Capacitance is the charge a conductor takes per volt. See how it follows from size, gap and material, how capacitors add up, and values for real objects.", he: "קיבול הוא כמות המטען שמוליך מקבל לכל וולט. איך הוא תלוי בגודל, במרווח ובחומר, איך מחברים קבלים, וערכים של עצמים אמיתיים." },
  },
  definition: [
    { en: "Capacitance is the amount of electric charge that raises the voltage of a conductor, or between a pair of conductors, by one volt. It is the ratio of charge to voltage, $C = Q/V$, and it is measured in [[term:farad|farads]].", he: "קיבול הוא כמות המטען החשמלי שמעלה בוולט אחד את המתח של מוליך, או את המתח בין שני מוליכים. זהו היחס בין המטען למתח, $C = Q/V$, והוא נמדד [[term:farad|בפאראד]]." },
    { en: "Suppose 9 volts put a charge of 18 microcoulombs on one plate and take the same amount from the other. The capacitance is $18\\ \\mu\\text{C} / 9\\ \\text{V} = 2\\ \\mu\\text{F}$. With 18 volts the charge doubles to 36 microcoulombs, and the ratio is still 2 microfarads.", he: "נניח ש־9 וולט מעבירים מטען של 18 מיקרו־קולון אל לוח אחד ולוקחים אותה כמות מהלוח השני. הקיבול הוא $18\\ \\mu\\text{C} / 9\\ \\text{V} = 2\\ \\mu\\text{F}$. ב־18 וולט המטען גדל פי שניים, ל־36 מיקרו־קולון, והיחס נשאר 2 מיקרו־פאראד." },
    { en: "So capacitance does not say how much charge is there now. It says how much is needed for each volt. It is set by the size and shape of the conductors, the distance between them and the insulator around them. The figure lets you change each of these for three simple shapes.", he: "כלומר, הקיבול לא אומר כמה מטען יש שם עכשיו. הוא אומר כמה מטען נדרש לכל וולט. קובעים אותו הגודל והצורה של המוליכים, המרחק ביניהם והמבודד שסביבם. באיור אפשר לשנות כל אחד מאלה בשלוש צורות פשוטות." },
    {
      scene: "CapacitorShapesScene",
      caption: { en: "Capacitance follows from shape and size. Choose two plates, a single ball or a cable, and change its one free length. The graph shows a different rule for each. Then raise κ and see the insulator multiply the whole curve.", he: "הקיבול נקבע לפי הצורה והגודל. בחרו שני לוחות, כדור בודד או כבל, ושנו את האורך היחיד שאפשר לשנות בהם. לכל צורה יש בגרף כלל משלה. אחר כך הגדילו את κ וראו איך המבודד מכפיל את כל העקומה." },
    },
  ],
  sections: [
    {
      title: { en: "What decides the capacitance", he: "מה קובע את הקיבול" },
      blocks: [
        { en: "Charge on a conductor makes a [[term:electric-field|field]] around it, and the voltage is that field added up along the way from one conductor to the other. Anything that gives a smaller voltage for the same charge raises the capacitance. There are three ways to do this.", he: "מטען על מוליך יוצר סביבו [[term:electric-field|שדה]], והמתח הוא הסכום של השדה הזה לאורך הדרך ממוליך אחד לשני. כל מה שמקטין את המתח באותו מטען מגדיל את הקיבול. יש לכך שלוש דרכים." },
        { en: "**More area.** On large plates the same charge is spread more thinly, so the field between them is weaker. **A smaller gap.** The field stays the same, but there is less distance to add it up over. **An insulator with a high [[term:dielectric-constant|dielectric constant]].** Its molecules turn or stretch in the field and cancel part of it.", he: "**שטח גדול יותר.** על לוחות גדולים אותו מטען מפוזר בצפיפות נמוכה יותר, ולכן השדה ביניהם חלש יותר. **מרווח קטן יותר.** השדה לא משתנה, אבל סוכמים אותו לאורך דרך קצרה יותר. **מבודד עם [[term:dielectric-constant|מקדם דיאלקטרי]] גבוה.** המולקולות שלו מסתובבות או נמתחות בשדה ומבטלות חלק ממנו." },
        { en: "For two flat plates the three combine in one formula, $C = \\kappa\\varepsilon_0 A/d$. Two plates of 10 cm by 10 cm, a millimetre apart in air, have 88.5 picofarads. The [[/electromagnetism/capacitance-and-field-energy|topic on capacitance and field energy]] derives the formula from the field between the plates.", he: "בשני לוחות שטוחים שלושת הגורמים נכנסים לנוסחה אחת, $C = \\kappa\\varepsilon_0 A/d$. לשני לוחות של 10 על 10 סנטימטרים, במרחק מילימטר באוויר, יש 88.5 פיקו־פאראד. [[/electromagnetism/capacitance-and-field-energy|הנושא על קיבול ואנרגיית השדה]] מפתח את הנוסחה מתוך השדה שבין הלוחות." },
      ],
    },
    {
      title: { en: "The capacitance of a single object", he: "הקיבול של עצם בודד" },
      blocks: [
        { en: "A lone conductor has a capacitance too. Its voltage is then counted from a point very far away. For a ball of radius $R$ in empty space it is $C = 4\\pi\\varepsilon_0 R$, about 1.11 picofarads for each centimetre of radius. Twice the radius gives only twice the capacitance, although the surface is then four times as large.", he: "גם למוליך בודד יש קיבול. את המתח שלו מודדים אז ביחס לנקודה רחוקה מאוד. לכדור ברדיוס $R$ בחלל ריק הקיבול הוא $C = 4\\pi\\varepsilon_0 R$, בערך 1.11 פיקו־פאראד לכל סנטימטר של רדיוס. רדיוס כפול נותן רק קיבול כפול, אף ששטח הפנים גדל פי ארבעה." },
        { en: "The formula shows how small such values are. A ball the size of the whole Earth has only about 709 microfarads, which is less than a capacitor you can hold between two fingers. What makes capacitance large is a second conductor very close by, and not size alone.", he: "הנוסחה מראה כמה הערכים האלה קטנים. לכדור בגודל של כדור הארץ כולו יש רק 709 מיקרו־פאראד בערך, פחות מאשר לקבל שאפשר להחזיק בין שתי אצבעות. מה שמגדיל את הקיבול הוא מוליך שני קרוב מאוד, ולא הגודל לבדו." },
        { en: "Your own body has roughly 100 picofarads to the floor and walls around it, the value used in standard tests of electronic parts. Charged to 3000 volts by a walk over a carpet, it carries 0.3 microcoulombs. A touch screen looks for the small extra capacitance that a finger brings near its surface.", he: "לגוף שלכם יש 100 פיקו־פאראד בערך ביחס לרצפה ולקירות שסביבו, וזה הערך שמשמש בבדיקות תקניות של רכיבים אלקטרוניים. אחרי הליכה על שטיח הוא יכול להיטען ל־3000 וולט, ואז יש עליו 0.3 מיקרו־קולון. מסך מגע מחפש את תוספת הקיבול הקטנה שאצבע מביאה כשהיא מתקרבת אליו." },
      ],
    },
    {
      title: { en: "How do capacitors add up?", he: "איך מחברים קיבולים?" },
      blocks: [
        { en: "Side by side, in *parallel*, two capacitors have the same voltage and their charges add. The capacitances simply add as well: $C = C_1 + C_2$. It is as if the plates had been made larger.", he: "כששני קבלים מחוברים זה לצד זה, *במקביל*, יש עליהם אותו מתח, והמטענים שלהם מתחברים. גם הקיבולים פשוט מתחברים: $C = C_1 + C_2$. זה כאילו הגדלנו את הלוחות." },
        { en: "One after another, in *series*, they carry the same charge, because the piece of wire between them is cut off from everything else. What one plate gains, the next one lost. Now the voltages add, so the total is *smaller* than either part: $1/C = 1/C_1 + 1/C_2$. It is as if the gap had been made wider.", he: "כשהם מחוברים זה אחר זה, *בטור*, יש עליהם אותו מטען, כי קטע התיל שביניהם מנותק מכל השאר. מה שלוח אחד קיבל, הלוח הבא איבד. עכשיו המתחים הם שמתחברים, ולכן הקיבול הכולל *קטן* מכל אחד מהשניים: $1/C = 1/C_1 + 1/C_2$. זה כאילו הרחבנו את המרווח." },
        {
          scene: "CapacitorNetworkScene",
          caption: { en: "Two capacitors joined in parallel and in series. The numbers beside each one are its voltage and its charge. In parallel the graph of the total is a straight line that keeps rising. In series it bends over and stays below the smaller capacitance.", he: "שני קבלים שמחוברים במקביל ובטור. המספרים ליד כל קבל הם המתח והמטען שלו. במקביל, הגרף של הקיבול הכולל הוא קו ישר שממשיך לעלות. בטור הוא מתעקם ונשאר מתחת לקיבול הקטן מהשניים." },
        },
        { en: "Note that resistors follow the opposite rule: they add in series. Capacitors are put in series when the voltage is too high for one alone. The smaller of two then takes the larger share of the voltage, so for this use equal ones are chosen.", he: "שימו לב: אצל נגדים הכלל הפוך, וההתנגדויות מתחברות בטור. מחברים קבלים בטור כשהמתח גבוה מדי לקבל אחד. הקטן מהשניים מקבל אז את החלק הגדול של המתח, ולכן בוחרים למטרה הזאת קבלים שווים." },
      ],
    },
    {
      title: { en: "Capacitance nobody asked for", he: "קיבול שאף אחד לא ביקש" },
      blocks: [
        { en: "Any two conductors with an insulator between them have a capacitance, whether or not it was planned. Two wires side by side, the tracks of a circuit board and the turns of a coil all have some. This is called *stray* or *parasitic* capacitance.", he: "לכל שני מוליכים עם מבודד ביניהם יש קיבול, בין שתכננו אותו ובין שלא. יש קיבול בין שני תילים סמוכים, בין המוליכים שעל מעגל מודפס ובין הליפופים של סליל. קוראים לו קיבול *טפילי* או *פרזיטי*." },
        { en: "It matters because it has to be filled and emptied at every change of voltage. A cable with 100 picofarads per metre has 1 nanofarad after 10 metres, and through a source of 1000 ohms that takes about a microsecond. Fast circuits are therefore built small, with short wires.", he: "הוא חשוב כי צריך למלא ולרוקן אותו בכל שינוי של המתח. לכבל עם 100 פיקו־פאראד למטר יש אחרי 10 מטרים ננו־פאראד אחד, ודרך מקור של 1000 אוהם המילוי נמשך מיקרו־שנייה בערך. לכן בונים מעגלים מהירים קטנים, עם חיבורים קצרים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "C = \\frac{Q}{V}",
      text: { en: "The definition. Q is the charge on one of the two conductors, in coulombs, and V the voltage between them. The other conductor carries −Q.", he: "ההגדרה. Q הוא המטען על אחד משני המוליכים, בקולון, ו־V הוא המתח ביניהם. על המוליך השני יש ⁦−Q⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "C = \\frac{\\kappa\\,\\varepsilon_0 A}{d}",
      text: { en: "Two parallel plates of area A with a gap d that is small beside their width. κ is the dielectric constant of the insulator, 1 for empty space.", he: "שני לוחות מקבילים בשטח A, במרווח d שקטן לעומת רוחבם. κ הוא המקדם הדיאלקטרי של המבודד, 1 בחלל ריק." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "C = 4\\pi\\varepsilon_0 R",
      text: { en: "A single ball of radius R in empty space, far from other objects.", he: "כדור בודד ברדיוס R בחלל ריק, רחוק מעצמים אחרים." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "C = \\frac{2\\pi\\kappa\\,\\varepsilon_0 L}{\\ln(b/a)}",
      text: { en: "A coaxial cable of length L, with a wire of radius a inside a shield of inner radius b.", he: "כבל קואקסיאלי באורך L: תיל ברדיוס a בתוך סיכוך שרדיוסו הפנימי b." },
    },
    {
      tex: "C_{\\text{parallel}} = C_1 + C_2, \\qquad \\frac{1}{C_{\\text{series}}} = \\frac{1}{C_1} + \\frac{1}{C_2}",
      text: { en: "Two capacitors side by side, and one after the other.", he: "שני קבלים במקביל, ושני קבלים בטור." },
    },
  ],
  table: {
    title: { en: "The capacitance of real things", he: "הקיבול של דברים אמיתיים" },
    intro: { en: "Values without a named source are calculated from the formulas above. They span fifteen powers of ten.", he: "ערכים בלי מקור מצוין חושבו לפי הנוסחאות שלמעלה. הם משתרעים על פני חמישה־עשר סדרי גודל." },
    header: [{ en: "Object", he: "עצם" }, { en: "Capacitance", he: "קיבול" }, { en: "Note", he: "הערה" }],
    rows: [
      [{ en: "Metal ball of 1 cm radius", he: "כדור מתכת ברדיוס ⁦1 cm⁩" }, "1.11 pF", { en: "Far from everything else", he: "רחוק מכל דבר אחר" }],
      [{ en: "Two plates of 100 cm², 1 mm apart", he: "שני לוחות של ⁦100 cm²⁩, במרחק ⁦1 mm⁩" }, "88.5 pF", { en: "In air", he: "באוויר" }],
      [{ en: "One metre of cable, polyethylene inside", he: "מטר אחד של כבל עם פוליאתילן בפנים" }, "98 pF", { en: "Shield 3.6 times as wide as the wire", he: "הסיכוך רחב פי 3.6 מהתיל" }],
      [{ en: "A human body", he: "גוף האדם" }, { en: "about 100 pF", he: "בערך ⁦100 pF⁩" }, { en: "The model used to test electronic parts", he: "המודל שבו בודקים רכיבים אלקטרוניים" }],
      [{ en: "A pint-sized Leyden jar", he: "צנצנת ליידן בנפח של חצי ליטר בערך" }, { en: "about 1 nF", he: "בערך ⁦1 nF⁩" }, { en: "The oldest kind of capacitor", he: "הסוג העתיק ביותר של קבל" }],
      [{ en: "A square centimetre of cell membrane", he: "סנטימטר רבוע של קרום התא" }, { en: "about 2 µF", he: "בערך ⁦2 µF⁩" }, { en: "The insulating layer is only a few nanometres thick", he: "עובי השכבה המבודדת הוא ננומטרים אחדים בלבד" }],
      [{ en: "The whole Earth", he: "כדור הארץ כולו" }, "709 µF", { en: "Against a point very far away", he: "ביחס לנקודה רחוקה מאוד" }],
      [{ en: "A large supercapacitor cell", he: "תא גדול של סופר־קבל" }, "3000 F", { en: "A can 6 cm wide, for at most 2.7 V", he: "פחית ברוחב ⁦6 cm⁩, למתח של עד ⁦2.7 V⁩" }],
    ],
  },
  timeline: [
    {
      year: { en: "1770s", he: "שנות ה־70 של המאה ה־18" },
      title: { en: "Cavendish compares capacities", he: "קוונדיש משווה קיבולים" },
      text: { en: "[[person:henry-cavendish|Henry Cavendish]] expresses how much charge a body takes by the size of the ball that would take as much. Most of this work stays unknown until [[person:james-clerk-maxwell|Maxwell]] publishes it in 1879.", he: "[[person:henry-cavendish|הנרי קוונדיש]] מתאר כמה מטען גוף מקבל לפי הגודל של כדור שהיה מקבל אותה כמות. רוב העבודה הזאת נשארת לא ידועה עד [[person:james-clerk-maxwell|שמקסוול]] מפרסם אותה ב־1879." },
    },
    {
      year: "1782",
      title: { en: "Tension and capacity", he: "מתח וקיבול" },
      text: { en: "[[person:alessandro-volta|Alessandro Volta]] describes his condenser to the Royal Society. He states that the tension, for a given charge, is in inverse ratio to the capacity. In today's symbols this is $V = Q/C$.", he: "[[person:alessandro-volta|אלסנדרו וולטה]] מתאר לחברה המלכותית את הקונדנסטור שלו. הוא קובע שבמטען נתון המתח עומד ביחס הפוך לקיבול. בסימנים של היום זה $V = Q/C$." },
    },
    {
      year: "1837",
      title: { en: "The insulator counts", he: "גם המבודד קובע" },
      text: { en: "[[person:michael-faraday|Michael Faraday]] compares two equal pairs of metal spheres, one with air between them and one with shellac or glass. The solid insulators raise the capacity. He calls the effect *specific inductive capacity*, today's dielectric constant.", he: "[[person:michael-faraday|מייקל פאראדיי]] משווה שני זוגות זהים של כדורי מתכת, אחד עם אוויר ביניהם ואחד עם שלק או זכוכית. המבודדים המוצקים מגדילים את הקיבול. הוא קורא לתופעה *specific inductive capacity*, מה שאנחנו מכנים היום המקדם הדיאלקטרי." },
    },
    {
      year: "1881",
      title: { en: "A unit for it", he: "יחידה משלו" },
      text: { en: "The electrical congress in Paris makes the farad the unit of capacity: a coulomb in a farad gives one volt.", he: "קונגרס החשמל בפריז קובע את הפאראד כיחידת הקיבול: קולון אחד בפאראד אחד נותן וולט אחד." },
    },
  ],
  questions: [
    {
      question: { en: "What is capacitance in simple words?", he: "מהו קיבול במילים פשוטות?" },
      answer: { en: "It says how much charge an object takes for each volt. Think of a tank: a wide tank needs more water to raise the level by one centimetre. A large capacitance needs more charge to raise the voltage by one volt.", he: "הוא אומר כמה מטען עצם מקבל לכל וולט. חשבו על מכל מים: במכל רחב צריך יותר מים כדי להעלות את המפלס בסנטימטר. בקיבול גדול צריך יותר מטען כדי להעלות את המתח בוולט." },
    },
    {
      question: { en: "Does capacitance depend on voltage or charge?", he: "האם הקיבול תלוי במתח או במטען?" },
      answer: { en: "Not for ordinary conductors with air, glass or plastic between them. Charge and voltage grow together and their ratio stays the same. Some ceramics are an exception: their dielectric constant falls as the voltage rises.", he: "לא, כל עוד מדובר במוליכים רגילים עם אוויר, זכוכית או פלסטיק ביניהם. המטען והמתח גדלים יחד, והיחס ביניהם לא משתנה. יש חומרים קרמיים יוצאי דופן: המקדם הדיאלקטרי שלהם יורד כשהמתח עולה." },
    },
    {
      question: { en: "What is the difference between capacitance and a capacitor?", he: "מה ההבדל בין קיבול לקבל?" },
      answer: { en: "Capacitance is a quantity, measured in farads. A [[term:capacitor|capacitor]] is a part that is made to have a certain capacitance. A cable or your body has capacitance as well, without being a capacitor.", he: "קיבול הוא גודל פיזיקלי שנמדד בפאראד. [[term:capacitor|קבל]] הוא רכיב שנבנה כדי שיהיה לו קיבול מסוים. גם לכבל או לגוף שלכם יש קיבול, אף שאינם קבלים." },
    },
    {
      question: { en: "Why is the total smaller in series?", he: "למה הקיבול הכולל קטן יותר בטור?" },
      answer: { en: "The same charge sits on every capacitor in the chain, and each adds its own voltage. More volts for the same charge means less capacitance.", he: "על כל הקבלים בשרשרת יש אותו מטען, וכל אחד מוסיף את המתח שלו. יותר וולטים לאותו מטען פירושם קיבול קטן יותר." },
    },
    {
      question: { en: "Does moving the plates apart change the charge?", he: "האם המטען משתנה כשמרחיקים את הלוחות?" },
      answer: { en: "It depends on the battery. While it is connected, the voltage is fixed and charge flows back as the capacitance falls. Once it is disconnected, the charge is fixed and the voltage rises instead. You can try both in the [[/play/electric-field-lab|electric field lab]] or in the topic's figures.", he: "זה תלוי בסוללה. כשהיא מחוברת, המתח קבוע, ומטען חוזר אליה ככל שהקיבול יורד. כשהיא מנותקת, המטען קבוע, והמתח הוא שעולה. אפשר לנסות את שני המצבים [[/play/electric-field-lab|במעבדת השדה החשמלי]] או באיורים שבדף הנושא." },
    },
  ],
  related: ["capacitor", "farad", "dielectric-constant", "permittivity", "electric-potential-term", "electric-charge", "leyden-jar", "field-energy-density", "volt"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "Capacitors and capacitance: plates, spheres, cables and the cell membrane", he: "קבלים וקיבול: לוחות, כדורים, כבלים וקרום התא" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel",
      label: { en: "Capacitors in series and in parallel", he: "קבלים בטור ובמקביל" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capacitance",
      label: { en: "Capacitance, with the values for the Earth and for stray capacitance", he: "קיבול, עם הערכים של כדור הארץ ושל קיבול טפילי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Body_capacitance",
      label: { en: "The capacitance of a human body", he: "הקיבול של גוף האדם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Leyden_jar",
      label: { en: "The Leyden jar and its capacitance", he: "צנצנת ליידן והקיבול שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Membrane_potential",
      label: { en: "The membrane of a cell as a capacitor", he: "קרום התא כקבל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://maxwell.com/wp-content/uploads/2021/09/3003279.2_Final-DS_New-2.7V-3000F-Cell_20210406.pdf",
      label: { en: "Data sheet of a 3000 F, 2.7 V cell", he: "דף נתונים של תא של ⁦3000 F⁩ ו־⁦2.7 V⁩" },
      publisher: "Maxwell Technologies",
    },
    {
      url: "https://makingscience.royalsociety.org/items/l-and-p_7_243",
      label: { en: "Volta's paper on the condenser, read in March 1782", he: "המאמר של וולטה על הקונדנסטור, שהוקרא במרץ 1782" },
      publisher: "The Royal Society",
    },
    {
      url: "https://arxiv.org/pdf/1408.5103",
      label: { en: "Ginoux and Rossetto, with Volta's own words on the condenser and on tension and capacity", he: "ז׳ינו ורוסטו, עם דבריו של וולטה עצמו על הקונדנסטור ועל מתח וקיבול" },
      publisher: "arXiv",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: { en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 1252 to 1274)", he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (סעיפים 1252 עד 1274)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular60.pdf",
      label: { en: "Electric Units and Standards, with the resolutions of the congress of 1881", he: "יחידות חשמל ותקנים, עם ההחלטות של קונגרס 1881" },
      publisher: "US National Bureau of Standards",
    },
  ],
};
