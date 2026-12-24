import type { TermArticle } from "./types";

export const capacitor: TermArticle = {
  seo: {
    title: { en: "What Is a Capacitor? How It Works, Types and Uses", he: "מהו קבל? איך הוא עובד, סוגים ושימושים" },
    description: { en: "A capacitor stores separated charge on two conductors with an insulator between them. See how it works, which types exist and what each is used for.", he: "קבל אוגר מטענים מנוגדים על שני מוליכים שביניהם מבודד. איך הוא עובד, אילו סוגים יש, ולמה משמש כל אחד מהם." },
  },
  definition: [
    { en: "A capacitor is a part of an electric circuit that stores energy by holding equal and opposite charges on two conductors with an insulator between them. It fills when a voltage is put across it and gives the charge back when it is given a path.", he: "קבל הוא רכיב במעגל חשמלי שאוגר אנרגיה: הוא מחזיק מטענים שווים ומנוגדים על שני מוליכים שביניהם מבודד. הוא מתמלא כשמפעילים עליו מתח, ומחזיר את המטען כשנותנים לו דרך." },
    { en: "Inside almost every one are two thin sheets of metal, called the *plates*, and between them a layer of plastic, ceramic, oxide or air, called the *dielectric*. No charge crosses this layer. While the capacitor charges, electrons arrive on one plate and an equal number leave the other, so the current in the two wires is the same.", he: "כמעט בכל קבל יש שני גיליונות דקים של מתכת, שנקראים *לוחות*, וביניהם שכבה של פלסטיק, קרמיקה, תחמוצת או אוויר, שנקראת *החומר הדיאלקטרי*. שום מטען לא חוצה את השכבה הזאת. כשהקבל נטען, אלקטרונים מגיעים ללוח אחד, ומספר שווה של אלקטרונים עוזב את השני, ולכן הזרם שווה בשני התילים." },
    { en: "A capacitor as a whole stays neutral. What it stores is a *separation* of charge, and the energy that this took. The figure shows a flat one kept at a fixed voltage by a battery.", he: "הקבל כולו נשאר ניטרלי. מה שהוא אוגר הוא *הפרדה* של מטענים, ואת האנרגיה שהושקעה בה. באיור רואים קבל שטוח שסוללה מחזיקה אותו במתח קבוע." },
    {
      scene: "ParallelPlateCapacitorScene",
      caption: { en: "A capacitor from the side, joined to a battery. Change the plates, the gap, the insulator and the voltage. C is the property of the device, while Q and U are what it holds at this voltage. The last number tells how near the field is to a spark in air.", he: "קבל במבט מהצד, מחובר לסוללה. שנו את הלוחות, את המרווח, את המבודד ואת המתח. C הוא תכונה של הקבל עצמו, ואילו Q ו־U הם מה שיש בו במתח הזה. המספר האחרון אומר כמה השדה קרוב לניצוץ באוויר." },
    },
  ],
  sections: [
    {
      title: { en: "What a capacitor does in a circuit", he: "מה קבל עושה במעגל" },
      blocks: [
        { en: "The voltage of a capacitor cannot jump. It changes only as charge flows in or out, and that takes time. Nearly all its uses come from this one property.", he: "המתח על קבל לא יכול לקפוץ. הוא משתנה רק כשמטען זורם פנימה או החוצה, וזה לוקח זמן. כמעט כל השימושים בקבל נובעים מהתכונה הזאת." },
        { en: "**It smooths.** The voltage of the mains swings from plus to minus and back 50 or 60 times a second. Diodes can turn the lower halves up, but what comes out still falls to zero between the humps. A capacitor across the output fills at each peak and feeds the circuit until the next one.", he: "**הוא מחליק מתח.** המתח של רשת החשמל עובר מפלוס למינוס וחוזר 50 או 60 פעמים בשנייה. דיודות יכולות להפוך את החצאים השליליים לחיוביים, אבל מה שיוצא מהן עדיין יורד לאפס בין הגבעות. קבל שמחובר ליציאה מתמלא בכל שיא ומזין את המעגל עד השיא הבא." },
        {
          scene: "CapacitorSmoothingScene",
          caption: { en: "A capacitor fills the gaps between the humps of the mains. The dashed humps are the supply and the solid line is what the load gets. In the shaded parts the capacitor is feeding the load alone. Make it larger, or draw less current, and the line becomes flatter.", he: "קבל ממלא את הרווחים בין הגבעות של מתח הרשת. הגבעות המקווקוות הן מתח ההזנה, והקו הרציף הוא מה שהעומס מקבל. בחלקים המוצללים הקבל מזין את העומס לבדו. הגדילו אותו, או הקטינו את הזרם, והקו ייעשה שטוח יותר." },
        },
        { en: "**It blocks steady current and lets changes through.** Once it is charged, a steady voltage drives no more current through it. An alternating voltage keeps charging and discharging it, so a current keeps flowing in the wires. A capacitor in the path of a microphone signal passes the sound and holds back the steady supply voltage.", he: "**הוא חוסם זרם קבוע ומעביר שינויים.** אחרי שהקבל נטען, מתח קבוע כבר לא מזרים דרכו זרם. מתח חילופין טוען ופורק אותו שוב ושוב, ולכן בתילים ממשיך לזרום זרם. קבל בדרכו של אות ממיקרופון מעביר את הצליל ועוצר את מתח ההזנה הקבוע." },
        { en: "**It measures time.** Through a resistor it takes a predictable time to fill, which sets the pace of flashing lights, windscreen wipers and many other timers. The page on [[term:capacitor-charging|capacitor charging]] shows how.", he: "**הוא מודד זמן.** דרך נגד הוא מתמלא בזמן שאפשר לחזות, וזה קובע את הקצב של אורות מהבהבים, של מגבים במכונית ושל טיימרים רבים אחרים. הדף על [[term:capacitor-charging|טעינת קבל]] מראה איך." },
        { en: "**It releases energy quickly.** A camera flash takes seconds to charge its capacitor to several hundred volts, and the lamp empties it in less than a thousandth of a second. A defibrillator does the same with up to a few hundred joules.", he: "**הוא משחרר אנרגיה מהר.** מבזק של מצלמה טוען את הקבל שלו במשך שניות לכמה מאות וולט, והנורה מרוקנת אותו בפחות מאלפית השנייה. דפיברילטור עושה אותו דבר, עם אנרגיה של עד כמה מאות ג׳אול." },
      ],
    },
    {
      title: { en: "Which types of capacitor are there?", he: "אילו סוגי קבלים יש?" },
      blocks: [
        { en: "They differ in the insulator and in how a large area is packed into a small case. **Ceramic** capacitors are stacks of metal and ceramic layers. **Film** capacitors are two metal layers and a plastic film, wound into a roll. Both can be connected either way round.", he: "הם נבדלים במבודד, ובדרך שבה דוחסים שטח גדול למארז קטן. קבלים **קרמיים** הם ערמות של שכבות מתכת ושכבות קרמיקה. קבלי **סרט** הם שתי שכבות מתכת וסרט פלסטיק, מגולגלים יחד. את שני הסוגים אפשר לחבר בכל כיוון." },
        { en: "**Electrolytic** capacitors use an aluminium foil roughened by etching. Its insulator is a film of oxide grown on the foil, about 1.4 nanometres thick for each volt it is made for. The second conductor is a liquid or solid *electrolyte* that fills every pore. This gives a large capacitance at low cost, but the part has a plus and a minus side. The wrong way round the oxide breaks down, and the case can vent or burst.", he: "בקבלים **אלקטרוליטיים** יש רדיד אלומיניום שחספסו אותו בצריבה כימית. המבודד הוא שכבת תחמוצת שגידלו על הרדיד, בעובי של 1.4 ננומטר בערך לכל וולט שהקבל מיועד לו. המוליך השני הוא *אלקטרוליט* נוזלי או מוצק שממלא כל נקבובית. כך מקבלים קיבול גדול במחיר נמוך, אבל לקבל יש צד חיובי וצד שלילי. בחיבור הפוך התחמוצת נפרצת, והמארז עלול לפלוט גז או להתפוצץ." },
        { en: "**Supercapacitors** have electrodes of porous carbon in an electrolyte. Ions gather less than a nanometre from the surface of the carbon, and this thin double layer takes the place of the insulator. They reach thousands of farads, at under three volts for each cell.", he: "**לסופר־קבלים** יש אלקטרודות מפחמן נקבובי בתוך אלקטרוליט. יונים מצטברים במרחק של פחות מננומטר מפני הפחמן, והשכבה הכפולה והדקה הזאת ממלאת את מקום המבודד. הם מגיעים לאלפי פאראד, במתח של פחות משלושה וולט לתא." },
      ],
    },
    {
      title: { en: "What a capacitor cannot do", he: "מה קבל לא יכול לעשות" },
      blocks: [
        { en: "Every insulator fails at some field. [[term:dielectric-breakdown|Breakdown]] punches a path through it, so each capacitor carries a highest voltage that must not be passed. A thinner layer gives more capacitance and stands less voltage. That is why a small part is either large in farads or large in volts, but not both.", he: "כל מבודד נכנע בשדה מסוים. [[term:dielectric-breakdown|פריצה חשמלית]] פותחת בו נתיב, ולכן על כל קבל רשום מתח מרבי שאסור לעבור. שכבה דקה יותר נותנת קיבול גדול יותר ועומדת בפחות מתח. לכן רכיב קטן יכול להצטיין בפאראדים או בוולטים, אבל לא בשניהם." },
        { en: "It is not a rival to a battery for storing a lot of energy. A cell of 3000 farads at 2.7 volts holds about 11 kilojoules, or 3 watt-hours, in a can of nearly half a kilogram. A rechargeable battery of the same weight holds many times more. In return the capacitor can be filled and emptied in seconds, hundreds of thousands of times.", he: "הוא לא מתחרה בסוללה כשצריך לאגור הרבה אנרגיה. תא של 3000 פאראד ב־2.7 וולט אוגר בערך 11 קילו־ג׳אול, שהם 3 ואט־שעה, בפחית ששוקלת כמעט חצי קילוגרם. סוללה נטענת באותו משקל אוגרת פי כמה וכמה. בתמורה, את הקבל אפשר למלא ולרוקן בתוך שניות, מאות אלפי פעמים." },
        { en: "Its voltage also falls steadily as it empties, while a battery holds its voltage nearly to the end. A circuit that runs from a capacitor must put up with that or correct it.", he: "גם המתח שלו יורד בהתמדה כשהוא מתרוקן, ואילו סוללה שומרת על המתח שלה כמעט עד הסוף. מעגל שפועל מקבל צריך להשלים עם הירידה הזאת או לתקן אותה." },
      ],
    },
    {
      title: { en: "Is a capacitor dangerous after it is switched off?", he: "האם קבל מסוכן אחרי שמכבים את המכשיר?" },
      blocks: [
        { en: "It can be. A charged capacitor keeps its charge when the supply is gone, for minutes or much longer. Those in flash units, microwave ovens and power supplies can give a dangerous shock with the plug pulled. Repairers empty them through a resistor and check with a meter before touching anything. Leave this to someone trained in it: the capacitor of a microwave oven can kill.", he: "הוא יכול להיות מסוכן. קבל טעון שומר על המטען שלו גם כשההזנה נותקה, במשך דקות או הרבה יותר. הקבלים שבמבזקים, בתנורי מיקרוגל ובספקי כוח עלולים לתת מכת חשמל מסוכנת גם כשהתקע מחוץ לשקע. טכנאים מרוקנים אותם דרך נגד ובודקים במד מתח לפני שהם נוגעים במשהו. השאירו את זה למי שהוכשר לכך: הקבל של תנור מיקרוגל יכול להרוג." },
        { en: "Some of the voltage may even come back by itself. The molecules of the insulator relax slowly, and after a brief discharge they push a little charge back onto the plates. For this reason large capacitors are stored with their terminals joined by a wire.", he: "חלק מהמתח עלול אפילו לחזור מעצמו. המולקולות של המבודד חוזרות למצבן לאט, ואחרי פריקה קצרה הן דוחפות מעט מטען בחזרה אל הלוחות. לכן מאחסנים קבלים גדולים כשתיל מחבר בין ההדקים שלהם." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = C\\,V",
      text: { en: "The charge on each plate, +Q on one and −Q on the other, at the voltage V. C is the capacitance printed on the part.", he: "המטען על כל לוח במתח V, ‏⁦+Q⁩ על אחד ו־⁦−Q⁩ על השני. C הוא הקיבול שמודפס על הרכיב." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "U = \\tfrac12 C V^2",
      text: { en: "The energy stored, in joules. Twice the voltage stores four times as much.", he: "האנרגיה האגורה, בג׳אול. במתח כפול נאגרת אנרגיה גדולה פי ארבעה." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "I = C\\,\\frac{dV}{dt}",
      text: { en: "The current in the wires is the capacitance times the rate at which the voltage changes. A steady voltage gives no current.", he: "הזרם בתילים הוא הקיבול כפול הקצב שבו המתח משתנה. מתח קבוע לא נותן זרם." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "V_{\\max} = E_{\\max}\\,d",
      text: { en: "The highest voltage of an insulating layer of thickness d. E max is the field at which the material breaks down.", he: "המתח המרבי של שכבה מבודדת בעובי d. ‏⁦E max⁩ הוא השדה שבו החומר נפרץ." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
  ],
  table: {
    title: { en: "The main types of capacitor", he: "הסוגים העיקריים של קבלים" },
    intro: { en: "Dielectric constants are typical values at room temperature.", he: "המקדמים הדיאלקטריים הם ערכים אופייניים בטמפרטורת החדר." },
    header: [{ en: "Type", he: "סוג" }, { en: "Insulator", he: "מבודד" }, { en: "Good at", he: "יתרונות ושימושים" }, { en: "Weak point", he: "חולשה" }],
    rows: [
      [{ en: "Ceramic, stable kind", he: "קרמי, סוג יציב" }, { en: "Titanium dioxide and similar", he: "טיטניום דו־חמצני וחומרים דומים" }, { en: "Radio circuits, exact values", he: "מעגלי רדיו, ערכים מדויקים" }, { en: "Small capacitance", he: "קיבול קטן" }],
      [{ en: "Ceramic, high-κ kind", he: "קרמי, סוג עם κ גבוה" }, { en: "Barium titanate, κ in the thousands", he: "בריום טיטנאט, κ באלפים" }, { en: "Steadying supplies next to chips", he: "ייצוב ההזנה ליד שבבים" }, { en: "Changes with voltage and with age", he: "משתנה עם המתח ועם הגיל" }],
      [{ en: "Plastic film", he: "סרט פלסטיק" }, { en: "Polypropylene, κ about 2.2, or polyester", he: "פוליפרופילן, κ בערך 2.2, או פוליאסטר" }, { en: "Motors, mains filters, audio", he: "מנועים, מסננים לרשת החשמל, שמע" }, { en: "Large for its capacitance", he: "גדול יחסית לקיבול שלו" }],
      [{ en: "Aluminium electrolytic", he: "אלקטרוליטי מאלומיניום" }, { en: "Oxide film, κ about 9.6", he: "שכבת תחמוצת, κ בערך 9.6" }, { en: "Smoothing in power supplies", he: "החלקת המתח בספקי כוח" }, { en: "Has a polarity, dries out", he: "יש לו קוטביות, והוא מתייבש" }],
      [{ en: "Tantalum electrolytic", he: "אלקטרוליטי מטנטלום" }, { en: "Oxide film, κ about 27", he: "שכבת תחמוצת, κ בערך 27" }, { en: "Small and steady", he: "קטן ויציב" }, { en: "Fails violently if connected in reverse", he: "עלול להתפוצץ בחיבור הפוך" }],
      [{ en: "Supercapacitor", he: "סופר־קבל" }, { en: "Ions beside porous carbon", he: "יונים ליד פחמן נקבובי" }, { en: "Backup power, taking up braking energy", he: "גיבוי חשמל, קליטת אנרגיה מבלימה" }, { en: "Below 3 V per cell", he: "פחות מ־⁦3 V⁩ לתא" }],
      [{ en: "Air or vacuum", he: "אוויר או ריק" }, { en: "κ = 1", he: "κ = 1" }, { en: "Tuning, strong radio transmitters", he: "כוונון, משדרי רדיו חזקים" }, { en: "Bulky", he: "תופס הרבה מקום" }],
    ],
  },
  timeline: [
    {
      year: { en: "1745 to 1746", he: "1745 עד 1746" },
      title: { en: "The first one", he: "הראשון" },
      text: { en: "Ewald Georg von Kleist in Pomerania, and then [[person:pieter-van-musschenbroek|Pieter van Musschenbroek]] and his circle in Leiden, find that a glass bottle can store charge. It becomes known as the [[term:leyden-jar|Leyden jar]].", he: "אוולד גאורג פון קלייסט בפומרניה, ואחריו [[person:pieter-van-musschenbroek|פיטר ואן מוסנברוק]] והחוג שלו בליידן, מגלים שבקבוק זכוכית יכול לאגור מטען. הוא נודע בשם [[term:leyden-jar|צנצנת ליידן]]." },
    },
    {
      year: { en: "1750s", he: "שנות ה־50 של המאה ה־18" },
      title: { en: "A capacitor without glass", he: "קבל בלי זכוכית" },
      text: { en: "Franz Aepinus, working partly with Johan Wilcke, builds one with air between the plates. So the glass is a help and not a necessity.", he: "פרנץ אפינוס, שעובד חלק מהזמן עם יוהאן וילקה, בונה קבל שבין לוחותיו אוויר. כלומר, הזכוכית מועילה אבל לא הכרחית." },
    },
    {
      year: "1782",
      title: { en: "The word condenser", he: "המילה קונדנסטור" },
      text: { en: "[[person:alessandro-volta|Alessandro Volta]] presents his *condensatore* to the Royal Society, a device that gathers weak charge until it can be detected.", he: "[[person:alessandro-volta|אלסנדרו וולטה]] מציג לחברה המלכותית את ה־*condensatore* שלו, מכשיר שאוסף מטען חלש עד שאפשר לגלות אותו." },
    },
    {
      year: "1901",
      title: { en: "An oxide film as insulator", he: "שכבת תחמוצת כמבודד" },
      text: { en: "A United States patent goes to Charles Pollak for an electrolytic condenser. He had filed for a patent in 1896, after finding that the oxide on aluminium remains stable in a suitable liquid.", he: "צ׳ארלס פולאק מקבל פטנט אמריקאי על קבל אלקטרוליטי. בקשה לפטנט הגיש כבר ב־1896, אחרי שמצא שהתחמוצת על אלומיניום נשארת יציבה בנוזל מתאים." },
    },
    {
      year: "1926",
      title: { en: "The word capacitor", he: "המילה capacitor" },
      text: { en: "British engineers recommend *capacitor* because *condenser* also means a part of a steam engine. The old word lives on in the condenser microphone.", he: "מהנדסים בריטים ממליצים על המילה *capacitor*, כי *condenser* הוא גם חלק במנוע קיטור. המילה הישנה שרדה במיקרופון הקונדנסר." },
    },
    {
      year: "1957",
      title: { en: "Porous carbon", he: "פחמן נקבובי" },
      text: { en: "General Electric receives a patent of H. Becker for a capacitor with electrodes of porous carbon, the ancestor of the supercapacitor.", he: "ג׳נרל אלקטריק מקבלת פטנט, פרי עבודתו של ה׳ בקר, על קבל עם אלקטרודות מפחמן נקבובי, האב הקדמון של הסופר־קבל." },
    },
    {
      year: { en: "1967 to 1968", he: "1967 עד 1968" },
      title: { en: "A bit in a capacitor", he: "סיבית אחת בקבל" },
      text: { en: "Robert Dennard of IBM files, and is granted, a patent for a memory cell of one transistor and one capacitor. The main memory of computers still works this way.", he: "רוברט דנארד מחברת ⁦IBM⁩ מגיש בקשה לפטנט, ומקבל אותו, על תא זיכרון מטרנזיסטור אחד ומקבל אחד. הזיכרון הראשי של מחשבים עדיין פועל כך." },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between a capacitor and a battery?", he: "מה ההבדל בין קבל לסוללה?" },
      answer: { en: "A battery makes its voltage by a chemical reaction and holds it nearly constant. A capacitor only stores what was put in, and its voltage falls as it empties. It holds far less energy, but can give it up much faster.", he: "סוללה יוצרת את המתח שלה בתגובה כימית ושומרת עליו כמעט קבוע. קבל אוגר רק את מה שהכניסו לו, והמתח שלו יורד כשהוא מתרוקן. הוא מחזיק הרבה פחות אנרגיה, אבל יכול למסור אותה הרבה יותר מהר." },
    },
    {
      question: { en: "Does current flow through a capacitor?", he: "האם זרם עובר דרך קבל?" },
      answer: { en: "Not through the insulator, in a good one. Charge arrives on one plate and leaves the other, so the wires on both sides carry the same current while the voltage is changing.", he: "דרך המבודד לא, אם הקבל תקין. מטען מגיע ללוח אחד ועוזב את השני, ולכן בתילים שבשני הצדדים זורם אותו זרם כל עוד המתח משתנה." },
    },
    {
      question: { en: "What do the numbers on a capacitor mean?", he: "מה אומרים המספרים שעל קבל?" },
      answer: { en: "The capacitance and the highest safe voltage. On small parts, three digits give picofarads: 104 means 10 followed by four zeros, which is 100,000 pF or 0.1 µF.", he: "הקיבול והמתח המרבי הבטוח. על רכיבים קטנים שלוש ספרות נותנות את הקיבול בפיקו־פאראד: 104 פירושו 10 ואחריו ארבעה אפסים, כלומר ⁦100,000 pF⁩ או ⁦0.1 µF⁩." },
    },
    {
      question: { en: "Can I replace a capacitor by one with a higher voltage rating?", he: "אפשר להחליף קבל בקבל שמיועד למתח גבוה יותר?" },
      answer: { en: "Usually yes. The rating is a limit, not the voltage at which it works. The capacitance and the type should match, and an electrolytic one must be connected the right way round.", he: "בדרך כלל כן. המתח הרשום הוא גבול, לא המתח שבו הקבל עובד. הקיבול והסוג צריכים להתאים, וקבל אלקטרוליטי חייבים לחבר בכיוון הנכון." },
    },
    {
      question: { en: "Is the charge stored in the plates or in the insulator?", he: "האם המטען נאגר בלוחות או במבודד?" },
      answer: { en: "The free charge sits on the faces of the plates next to the insulator. The energy is in the field between them, and so mostly in the insulator. The page on [[term:field-energy-density|field energy density]] explains this.", he: "המטען החופשי נמצא על פני הלוחות, בצד שפונה למבודד. האנרגיה נמצאת בשדה שביניהם, כלומר ברובה במבודד. הדף על [[term:field-energy-density|צפיפות אנרגיה של שדה]] מסביר זאת." },
    },
  ],
  related: ["capacitance-term", "farad", "capacitor-charging", "leyden-jar", "dielectric-term", "dielectric-breakdown", "field-energy-density", "rc-time-constant", "resistor", "impedance"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "Capacitors and capacitance: plates, spheres, cables and the cell membrane", he: "קבלים וקיבול: לוחות, כדורים, כבלים וקרום התא" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor",
      label: { en: "Energy stored in a capacitor, with the defibrillator", he: "האנרגיה שאגורה בקבל, עם הדפיברילטור" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
      label: { en: "Charging and discharging through a resistor, and timers", he: "טעינה ופריקה דרך נגד, וטיימרים" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric",
      label: { en: "Table of dielectric constants and strengths", he: "טבלה של מקדמים דיאלקטריים ושדות פריצה" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capacitor",
      label: { en: "The capacitor, its history, names and markings", he: "הקבל, תולדותיו, שמותיו והסימונים שעליו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capacitor_types",
      label: { en: "The types of capacitor compared", he: "השוואה בין סוגי הקבלים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrolytic_capacitor",
      label: { en: "Electrolytic capacitors, the oxide film and Pollak's patent", he: "קבלים אלקטרוליטיים, שכבת התחמוצת והפטנט של פולאק" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Supercapacitor",
      label: { en: "Supercapacitors and the double layer", he: "סופר־קבלים והשכבה הכפולה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dielectric_absorption",
      label: { en: "Why a discharged capacitor can regain some voltage", he: "למה קבל שנפרק יכול לקבל בחזרה מעט מתח" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Flash_(photography)",
      label: { en: "The electronic flash", he: "המבזק האלקטרוני" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Leyden_jar",
      label: { en: "The Leyden jar, and the air condenser of Aepinus", he: "צנצנת ליידן, וקבל האוויר של אפינוס" },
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
      url: "https://patents.google.com/patent/US672913A/en",
      label: { en: "Pollak's United States patent", he: "הפטנט האמריקאי של פולאק" },
      publisher: "Google Patents",
    },
    {
      url: "https://patents.google.com/patent/US2800616A/en",
      label: { en: "Becker's patent of 1957 on a capacitor with porous carbon electrodes", he: "הפטנט של בקר מ־1957 על קבל עם אלקטרודות מפחמן נקבובי" },
      publisher: "Google Patents",
    },
    {
      url: "https://patents.google.com/patent/US3387286A/en",
      label: { en: "Dennard's patent on a memory cell with one transistor and one capacitor", he: "הפטנט של דנארד על תא זיכרון עם טרנזיסטור אחד וקבל אחד" },
      publisher: "Google Patents",
    },
  ],
};
