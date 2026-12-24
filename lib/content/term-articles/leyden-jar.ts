import type { TermArticle } from "./types";

export const leydenJar: TermArticle = {
  seo: {
    title: { en: "Leyden Jar: How It Works, Who Invented It and When", he: "צנצנת ליידן: איך היא עובדת, מי המציא אותה ומתי" },
    description: { en: "A Leyden jar is a glass jar that stores charge, the first capacitor. How it works, why it had to be held in the hand, and what happened in 1745 and 1746.", he: "צנצנת ליידן היא צנצנת זכוכית שאוגרת מטען, הקבל הראשון. איך היא עובדת, למה היה צריך להחזיק אותה ביד, ומה קרה ב־1745 וב־1746." },
  },
  definition: [
    { en: "A Leyden jar is a glass jar with a conductor inside and another outside, which stores electric charge at high voltage. It was the first [[term:capacitor|capacitor]], found in 1745 and 1746, and it let people collect a large charge and release it at will.", he: "צנצנת ליידן היא צנצנת זכוכית עם מוליך אחד בפנים ומוליך אחד בחוץ, שאוגרת מטען חשמלי במתח גבוה. היא הייתה [[term:capacitor|הקבל]] הראשון, התגלתה ב־1745 וב־1746, ואפשרה לאסוף מטען גדול ולשחרר אותו לפי רצון." },
    { en: "In its later form, metal foil covers the inside and the outside of the glass up to some way below the rim. A metal rod with a ball on top is joined to the inner foil. The first jars were simpler: a bottle of water with a nail or wire through the cork. The water was the inner conductor, and the hand that held the bottle was the outer one.", he: "בצורתה המאוחרת רדיד מתכת מכסה את הזכוכית מבפנים ומבחוץ, עד קצת מתחת לשפה. מוט מתכת שבראשו כדור מחובר לרדיד הפנימי. הצנצנות הראשונות היו פשוטות יותר: בקבוק מים עם מסמר או תיל שעובר בפקק. המים היו המוליך הפנימי, והיד שהחזיקה את הבקבוק הייתה החיצוני." },
    { en: "To charge it, the ball is held to an electrical machine while the outside is joined to the ground. Positive charge from the machine collects inside. It drives an equal amount from the outer coating to the ground, and negative charge is left there. The two attract each other through the glass and stay in place.", he: "כדי לטעון אותה מקרבים את הכדור למכונת חשמל, כשהצד החיצוני מחובר לאדמה. מטען חיובי מהמכונה מצטבר בפנים. הוא דוחף כמות שווה מהציפוי החיצוני אל האדמה, ושם נשאר מטען שלילי. שני המטענים מושכים זה את זה דרך הזכוכית ונשארים במקומם." },
    {
      scene: "LeydenJarChargingScene",
      caption: { en: "The jar fills only while its outside can lose charge. Play it with the outer coating earthed, as when a hand holds the jar. Then stand the jar on an insulator. The voltage jumps at once and the machine can push almost nothing in.", he: "הצנצנת מתמלאת רק כשהצד החיצוני יכול לאבד מטען. הריצו עם ציפוי חיצוני מוארק, כמו כשיד מחזיקה את הצנצנת. אחר כך העמידו אותה על מבודד. המתח קופץ מיד, והמכונה כמעט לא מצליחה לדחוף פנימה דבר." },
    },
  ],
  sections: [
    {
      title: { en: "Why did it have to be held in the hand?", he: "למה היה צריך להחזיק אותה ביד?" },
      blocks: [
        { en: "Everyone who worked with electricity in 1745 knew that a charged body must stand on glass or silk, or the charge leaks away. With a bottle this rule gives a poor result. The two who made the discovery broke the rule by simply holding the bottle.", he: "כל מי שעסק בחשמל ב־1745 ידע שגוף טעון צריך לעמוד על זכוכית או להיתלות על משי, אחרת המטען דולף. עם בקבוק הכלל הזה נותן תוצאה עלובה. שני המגלים הפרו אותו פשוט כי החזיקו את הבקבוק ביד." },
        { en: "The figure shows the reason. If the outside stands on an insulator, its positive charge cannot leave. It stays on the outer face and repels whatever comes next. The bottle then takes little more than any other object of its size. If the outside is joined to the ground, through a hand and a body, the charge inside faces an equal and opposite charge a few millimetres away. The voltage stays low, and the machine can go on delivering.", he: "האיור מראה למה. אם הצד החיצוני עומד על מבודד, המטען החיובי שלו לא יכול לעזוב. הוא נשאר על הפנים החיצוניים ודוחה את מה שבא אחריו. הבקבוק מקבל אז כמעט רק מה שהיה מקבל כל עצם אחר בגודלו. אם הצד החיצוני מחובר לאדמה, דרך יד וגוף, מול המטען שבפנים עומד מטען שווה ומנוגד במרחק מילימטרים אחדים. המתח נשאר נמוך, והמכונה יכולה להמשיך לספק מטען." },
        { en: "Then came the surprise. Whoever still held the bottle and touched the wire with the other hand became the path between the two charges.", he: "ואז באה ההפתעה. מי שעדיין החזיק את הבקבוק ונגע בתיל ביד השנייה הפך בעצמו לדרך שבין שני המטענים." },
      ],
    },
    {
      title: { en: "Who invented the Leyden jar?", he: "מי המציא את צנצנת ליידן?" },
      blocks: [
        { en: "Two parties, independently. In October 1745 Ewald Georg von Kleist, dean of the cathedral at Cammin in Pomerania, charged a small medicine bottle with a nail in it and got a strong shock. He wrote to several people about it, but they could not repeat it at first, because he had not made clear that the bottle must be held.", he: "שני צדדים, כל אחד בנפרד. באוקטובר 1745 טען אוולד גאורג פון קלייסט, דיקן הקתדרלה בקמין שבפומרניה, בקבוק תרופה קטן שמסמר תקוע בו, וספג מכה חזקה. הוא כתב על כך לכמה אנשים, אבל בתחילה הם לא הצליחו לחזור על הניסוי, כי הוא לא הבהיר שחייבים להחזיק את הבקבוק." },
        { en: "In Leiden, around the turn of the year, the same thing happened to Andreas Cunaeus, a lawyer who was trying an experiment he had learned about from [[person:pieter-van-musschenbroek|Pieter van Musschenbroek]]. Musschenbroek then tried it himself, and in January 1746 he described it in a letter to Réaumur in Paris. “Suddenly I received in my right hand a shock of such violence that my whole body was shaken as by a lightning stroke,” he wrote.", he: "בליידן, סביב חילופי השנה, קרה אותו דבר לאנדראס קונאוס, עורך דין שניסה ניסוי שהכיר [[person:pieter-van-musschenbroek|מפיטר ואן מוסנברוק]]. אחר כך ניסה זאת מוסנברוק עצמו, ובינואר 1746 תיאר את הניסוי במכתב לראומיר בפריז. ״פתאום ספגה ידי הימנית מכה עזה כל כך, שכל גופי הזדעזע כמו מפגיעת ברק״, כתב." },
        { en: "Jean-Antoine Nollet translated the letter from Latin for the Academy in Paris and gave the device the name of the city. The foil came later. By 1747 John Bevis and William Watson in London had coated the outside and then the inside of the glass with metal, and the water was no longer needed.", he: "ז׳אן־אנטואן נולה תרגם את המכתב מלטינית בשביל האקדמיה בפריז, וקרא למכשיר על שם העיר. הרדיד בא מאוחר יותר. עד 1747 ציפו ג׳ון בוויס וויליאם ווטסון בלונדון את הזכוכית במתכת, קודם מבחוץ ואחר כך גם מבפנים, ולא היה עוד צורך במים." },
        {
          picture: 0,
          size: [960, 1457],
          caption: {
            en: "A French Leyden jar of about 1775, filled with metal leaf. The bent wire carries the charge in through the neck and ends in a ball. Putnam Gallery, Harvard University. Photo: Daderot, public domain.",
            he: "צנצנת ליידן צרפתית משנת 1775 בערך, מלאה בעלי מתכת. התיל המכופף מוביל את המטען פנימה דרך הצוואר ומסתיים בכדור. גלריית פטנאם, אוניברסיטת הרווארד. צילום: ⁦Daderot⁩, נחלת הכלל.",
          },
        },
        { en: "Before King Louis XV Nollet sent the discharge of a jar through 180 soldiers of the royal guard who held hands. They all jumped together.", he: "לעיני המלך לואי ה־15 העביר נולה את הפריקה של צנצנת דרך 180 חיילים של משמר המלך שאחזו ידיים. כולם קפצו יחד." },
      ],
    },
    {
      title: { en: "Where is the charge in the jar?", he: "איפה המטען בצנצנת?" },
      blocks: [
        { en: "[[person:benjamin-franklin|Benjamin Franklin]] worked with the jar in Philadelphia from about 1747. He saw that whatever is put in at the top, an equal quantity leaves at the bottom, so a charged jar holds no more electricity in all than an empty one. It is only displaced.", he: "[[person:benjamin-franklin|בנג׳מין פרנקלין]] עבד עם הצנצנת בפילדלפיה מ־1747 בערך. הוא ראה שכל כמות שמכניסים מלמעלה, כמות שווה לה יוצאת מלמטה. לכן בצנצנת טעונה אין בסך הכול יותר חשמל מאשר בריקה. הוא רק זז ממקומו." },
        { en: "He then asked where the power of the shock is kept. In a letter of 29 April 1749 he tells how he poured the water from a charged bottle into another one. The second bottle gave no shock. The first one, filled up with fresh water from a teapot, did. He concluded that the whole force of the bottle is “in the GLASS ITSELF”.", he: "אחר כך שאל איפה שמור הכוח של המכה. במכתב מ־29 באפריל 1749 הוא מספר איך שפך את המים מבקבוק טעון לבקבוק אחר. הבקבוק השני לא נתן מכה. הראשון, אחרי שמילא אותו במים טריים מקומקום תה, כן נתן. הוא הסיק שכל כוחו של הבקבוק הוא ״בזכוכית עצמה״." },
        { en: "This is half right. The energy is indeed in the field inside the glass. But the charge normally sits on the conductors that touch it. When a jar at high voltage is taken apart, sparks too faint to notice move the charge from the metal to the surface of the glass, where a thin film of moisture holds it. In 1922 G. L. Addenbrooke found that with carefully dried glass, or with paraffin wax, the charge stays on the metal.", he: "זה נכון רק למחצה. האנרגיה אכן נמצאת בשדה שבתוך הזכוכית. אבל המטען יושב בדרך כלל על המוליכים שנוגעים בה. כשמפרקים צנצנת במתח גבוה, ניצוצות חלשים מכדי שיבחינו בהם מעבירים את המטען מהמתכת לפני הזכוכית, ושם מחזיקה אותו שכבה דקה של לחות. ב־1922 מצא ג׳ ל׳ אדנברוק שבזכוכית שיובשה היטב, או בשעוות פרפין, המטען נשאר על המתכת." },
      ],
    },
    {
      title: { en: "How strong was a Leyden jar?", he: "כמה חזקה הייתה צנצנת ליידן?" },
      blocks: [
        { en: "In capacitance it is modest. A jar of about a pint has roughly 1 nanofarad, less than many ceramic parts the size of a lentil. What made it impressive is the voltage: tens of thousands of volts. The energy grows with the *square* of the voltage.", he: "הקיבול שלה צנוע. לצנצנת של חצי ליטר בערך יש כננו־פאראד אחד, פחות מאשר לרכיבים קרמיים רבים בגודל של עדשה. מה שעשה אותה מרשימה הוא המתח: עשרות אלפי וולט. האנרגיה גדלה עם *הריבוע* של המתח." },
        {
          scene: "LeydenBatteryScene",
          caption: { en: "Jars joined side by side add up their energy. The solid curve is the whole set and the dashed one a single jar. Add jars and the curve grows in step with their number. Raise the voltage and the energy grows much faster.", he: "צנצנות שמחוברות במקביל מצרפות את האנרגיה שלהן. העקומה הרציפה היא כל הקבוצה, והמקווקוות היא צנצנת אחת. הוסיפו צנצנות, והעקומה תגדל ביחס ישר למספרן. העלו את המתח, והאנרגיה תגדל הרבה יותר מהר." },
        },
        { en: "To get more, experimenters joined several jars, all insides together and all outsides together. Franklin built such a set in flat form, from eleven large panes of window glass with lead plates on both sides, and called it an *electrical battery*. This is where the word entered electricity, half a century before [[person:alessandro-volta|Volta]] built the kind of battery we know.", he: "כדי לקבל יותר חיברו הנסיינים כמה צנצנות, כל הציפויים הפנימיים יחד וכל החיצוניים יחד. פרנקלין בנה קבוצה כזאת בצורה שטוחה, מאחת־עשרה שמשות חלון גדולות עם לוחות עופרת משני הצדדים, וקרא לה *סוללה חשמלית*. כך נכנסה המילה לתחום החשמל, חצי מאה לפני [[person:alessandro-volta|שוולטה]] בנה את הסוללה מהסוג שאנחנו מכירים." },
        { en: "Large jars, and sets of jars, can kill. A jar built from kitchen materials can give a dangerous shock too, if it is large or the machine that feeds it is strong. Do not build or charge one on your own.", he: "צנצנות גדולות, וקבוצות של צנצנות, יכולות להרוג. גם צנצנת שנבנתה מחפצים שבמטבח עלולה לתת מכת חשמל מסוכנת, אם היא גדולה או אם המכונה שטוענת אותה חזקה. אל תבנו ואל תטענו צנצנת כזאת לבדכם." },
      ],
    },
    {
      title: { en: "What became of it", he: "מה עלה בגורלה" },
      blocks: [
        { en: "Leyden jars stayed in use for more than 150 years. Around 1900 they had a second life in the first radio transmitters, where rows of them were discharged through a spark. The invention of compact capacitors of paper, mica and ceramic then replaced them. They are still used in schools, because everything about them can be seen.", he: "צנצנות ליידן נשארו בשימוש יותר מ־150 שנה. סביב 1900 קיבלו חיים חדשים במשדרי הרדיו הראשונים, שבהם נפרקו שורות של צנצנות דרך ניצוץ. אחר כך הומצאו קבלים קטנים מנייר, מנציץ ומקרמיקה והחליפו אותן. בבתי ספר עדיין משתמשים בהן, כי אפשר לראות בהן כל חלק." },
      ],
    },
  ],
  formulas: [
    {
      tex: "C = \\frac{\\kappa\\,\\varepsilon_0 A}{d}",
      text: { en: "The jar as a plate capacitor bent into a cylinder. A is the coated area, d the thickness of the glass and κ its dielectric constant, for ordinary glass about 5.", he: "הצנצנת כקבל לוחות שכופף לגליל. A הוא השטח המצופה, d הוא עובי הזכוכית ו־κ הוא המקדם הדיאלקטרי שלה, בערך 5 לזכוכית רגילה." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "Q = C\\,V",
      text: { en: "The charge inside at the voltage V. The outer coating carries −Q.", he: "המטען שבפנים במתח V. על הציפוי החיצוני יש ⁦−Q⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "U = \\tfrac12 C V^2",
      text: { en: "The energy of the discharge. One nanofarad at 20,000 V holds 0.2 J.", he: "האנרגיה של הפריקה. ננו־פאראד אחד ב־20,000 וולט אוגר ⁦0.2 J⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "U_N = N\\cdot\\tfrac12 C V^2",
      text: { en: "N equal jars joined side by side, at the same voltage.", he: "N צנצנות שוות שמחוברות במקביל, באותו מתח." },
    },
  ],
  table: {
    title: { en: "What a jar and other stores of charge can hold", he: "כמה יכולים להחזיק צנצנת ומאגרי מטען אחרים" },
    intro: { en: "The energy is half of the capacitance times the voltage squared. The voltages of the jars are chosen as examples from the range such machines reached.", he: "האנרגיה היא חצי מהקיבול כפול ריבוע המתח. המתחים של הצנצנות הם דוגמאות מתוך התחום שמכונות כאלה הגיעו אליו." },
    header: [{ en: "Store", he: "מאגר" }, { en: "Capacitance", he: "קיבול" }, { en: "Voltage", he: "מתח" }, { en: "Energy", he: "אנרגיה" }],
    rows: [
      [{ en: "A person after a walk on a carpet", he: "אדם אחרי הליכה על שטיח" }, "100 pF", "3 kV", "0.45 mJ"],
      [{ en: "Jar in the first figure, 2 mm of glass", he: "הצנצנת מהאיור הראשון, זכוכית בעובי ⁦2 mm⁩" }, "668 pF", "20 kV", "0.13 J"],
      [{ en: "Pint-sized jar", he: "צנצנת של חצי ליטר בערך" }, "1 nF", "20 kV", "0.20 J"],
      [{ en: "Six such jars side by side", he: "שש צנצנות כאלה במקביל" }, "6 nF", "20 kV", "1.2 J"],
      [{ en: "Camera flash", he: "מבזק של מצלמה" }, "150 µF", "300 V", "6.8 J"],
      [{ en: "Defibrillator, textbook example", he: "דפיברילטור, דוגמה מספר לימוד" }, "8 µF", "10 kV", "400 J"],
    ],
  },
  timeline: [
    {
      year: { en: "October 1745", he: "אוקטובר 1745" },
      title: { en: "Von Kleist's bottle", he: "הבקבוק של פון קלייסט" },
      text: { en: "Ewald Georg von Kleist charges a medicine bottle with a nail in it and is struck when he touches the nail. Sources give different days of the month.", he: "אוולד גאורג פון קלייסט טוען בקבוק תרופה שמסמר תקוע בו, וסופג מכה כשהוא נוגע במסמר. המקורות חלוקים על היום בחודש." },
    },
    {
      year: { en: "January 1746", he: "ינואר 1746" },
      title: { en: "The letter from Leiden", he: "המכתב מליידן" },
      text: { en: "[[person:pieter-van-musschenbroek|Pieter van Musschenbroek]] reports the experiment to Réaumur. Within months it is repeated all over Europe.", he: "[[person:pieter-van-musschenbroek|פיטר ואן מוסנברוק]] מדווח על הניסוי לראומיר. בתוך חודשים חוזרים עליו בכל רחבי אירופה." },
    },
    {
      year: "1747",
      title: { en: "Foil instead of water", he: "רדיד במקום מים" },
      text: { en: "By this year John Bevis and William Watson have coated glass with metal on both sides.", he: "עד השנה הזאת כבר ציפו ג׳ון בוויס וויליאם ווטסון זכוכית במתכת משני הצדדים." },
    },
    {
      year: "1749",
      title: { en: "Franklin takes it apart", he: "פרנקלין מפרק אותה" },
      text: { en: "In a letter to Peter Collinson, [[person:benjamin-franklin|Franklin]] reports his tests of where the charge is, and his battery of eleven panes.", he: "במכתב לפיטר קולינסון מדווח [[person:benjamin-franklin|פרנקלין]] על הבדיקות שערך כדי לגלות איפה המטען, ועל סוללה של אחת־עשרה שמשות." },
    },
    {
      year: "1857",
      title: { en: "A spark that swings", he: "ניצוץ שמתנדנד" },
      text: { en: "Berend Wilhelm Feddersen photographs the spark of a jar in a rotating mirror. The charge surges back and forth many times, as [[person:lord-kelvin|William Thomson]] had calculated in 1853.", he: "ברנד וילהלם פדרסן מצלם את הניצוץ של צנצנת במראה מסתובבת. המטען זורם הלוך ושוב פעמים רבות, כפי [[person:lord-kelvin|שוויליאם תומסון]] חישב ב־1853." },
    },
    {
      year: { en: "1900s", he: "תחילת המאה ה־20" },
      title: { en: "In radio", he: "ברדיו" },
      text: { en: "Transmitting stations use banks of Leyden jars. A photograph of 1908 shows them at Nauen near Berlin.", he: "תחנות שידור משתמשות בקבוצות של צנצנות ליידן. תצלום מ־1908 מראה אותן בנאואן שליד ברלין." },
    },
    {
      year: "1922",
      title: { en: "The dry jar", he: "הצנצנת היבשה" },
      text: { en: "G. L. Addenbrooke repeats the experiment with the jar that comes apart, using dry insulators, and finds the charge on the metal.", he: "ג׳ ל׳ אדנברוק חוזר על הניסוי בצנצנת שמתפרקת, עם מבודדים יבשים, ומוצא את המטען על המתכת." },
    },
  ],
  questions: [
    {
      question: { en: "Is a Leyden jar a battery or a capacitor?", he: "האם צנצנת ליידן היא סוללה או קבל?" },
      answer: { en: "A capacitor. It holds the charge that was put in and gives it back in one burst. A battery keeps driving a current by a chemical reaction. The word *battery* was used for groups of Leyden jars first.", he: "קבל. היא מחזיקה את המטען שהכניסו לה ומחזירה אותו בבת אחת. סוללה ממשיכה להזרים זרם בעזרת תגובה כימית. במילה *סוללה* השתמשו קודם לקבוצות של צנצנות ליידן." },
    },
    {
      question: { en: "How long does a Leyden jar hold its charge?", he: "כמה זמן צנצנת ליידן שומרת על המטען?" },
      answer: { en: "It depends mostly on the air. Dry, clean glass holds it far longer. In damp air a film of water forms on the glass, and the charge creeps over the rim.", he: "זה תלוי בעיקר באוויר. זכוכית יבשה ונקייה מחזיקה אותו הרבה יותר זמן. באוויר לח נוצרת על הזכוכית שכבת מים דקה, והמטען זוחל מעל השפה." },
    },
    {
      question: { en: "Why does a Leyden jar need glass?", he: "למה צנצנת ליידן צריכה זכוכית?" },
      answer: { en: "It needs an insulator that stands a high voltage. Glass does this in a thin layer, and its dielectric constant multiplies the capacitance. Plastic does as well, and even air works, with less capacitance.", he: "היא צריכה מבודד שעומד במתח גבוה. זכוכית עושה זאת גם בשכבה דקה, והמקדם הדיאלקטרי שלה מכפיל את הקיבול. גם פלסטיק מתאים, ואפילו אוויר עובד, בקיבול קטן יותר." },
    },
    {
      question: { en: "Why is a second small spark possible after the discharge?", he: "למה אפשר לקבל ניצוץ קטן שני אחרי הפריקה?" },
      answer: { en: "The glass gives up its polarisation slowly. A few minutes after the discharge some charge is free again on the coatings, enough for a weaker spark. This is why a jar is discharged more than once before anyone touches it.", he: "הזכוכית מאבדת את הקיטוב שלה לאט. כמה דקות אחרי הפריקה יש על הציפויים שוב מעט מטען חופשי, מספיק לניצוץ חלש יותר. לכן פורקים צנצנת יותר מפעם אחת לפני שמישהו נוגע בה." },
    },
    {
      question: { en: "Is it Leyden jar or Leiden jar?", he: "איך כותבים באנגלית, ⁦Leyden jar⁩ או ⁦Leiden jar⁩?" },
      answer: { en: "Both are used. *Leyden* is an old spelling of the Dutch city that is now written Leiden. The device has also been called the Kleistian jar.", he: "כך וגם כך. *Leyden* הוא כתיב ישן של שם העיר ההולנדית ליידן, שהיום כותבים ⁦Leiden⁩. למכשיר קראו גם הצנצנת של קלייסט." },
    },
  ],
  related: ["capacitor", "capacitance-term", "electric-charge", "coulomb-unit", "induced-charge", "dielectric-term", "dielectric-breakdown", "field-energy-density", "lightning-rod"],
  links: [
    {
      url: "https://www.gutenberg.org/cache/epub/45515/pg45515.txt",
      label: { en: "Franklin, Experiments and Observations on Electricity, with the letter of 29 April 1749", he: "פרנקלין, ניסויים ותצפיות בחשמל, עם המכתב מ־29 באפריל 1749" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Leyden_jar",
      label: { en: "The Leyden jar, its discovery, design and the jar that comes apart", he: "צנצנת ליידן: הגילוי, המבנה והצנצנת שמתפרקת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ewald_Georg_von_Kleist",
      label: { en: "Ewald Georg von Kleist", he: "אוולד גאורג פון קלייסט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.sciencehistory.org/stories/magazine/leyden-jar-battery/",
      label: { en: "Leyden jar battery, with Musschenbroek's words", he: "סוללת צנצנות ליידן, עם דבריו של מוסנברוק" },
      publisher: "Science History Institute",
    },
    {
      url: "https://arxiv.org/pdf/1408.5103",
      label: { en: "Ginoux and Rossetto, with Volta's own words on the condenser and on tension and capacity", he: "ז׳ינו ורוסטו, עם דבריו של וולטה עצמו על הקונדנסטור ועל מתח וקיבול" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/John_Bevis",
      label: { en: "John Bevis and his work with Watson", he: "ג׳ון בוויס ועבודתו עם ווטסון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/LC_circuit",
      label: { en: "Early evidence that the discharge of a jar swings", he: "עדויות מוקדמות לכך שהפריקה של צנצנת מתנדנדת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://commons.wikimedia.org/wiki/File:Leyden_jars_Nauen_wireless_telegraphy_station_1908.jpg",
      label: { en: "Leyden jars at the Nauen radio station, 1908", he: "צנצנות ליידן בתחנת הרדיו בנאואן, 1908" },
      publisher: "Wikimedia Commons",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor",
      label: { en: "Energy stored in a capacitor, with the defibrillator", he: "האנרגיה שאגורה בקבל, עם הדפיברילטור" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric",
      label: { en: "Table of dielectric constants and strengths", he: "טבלה של מקדמים דיאלקטריים ושדות פריצה" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Body_capacitance",
      label: { en: "The capacitance and voltage of a person", he: "הקיבול והמתח של אדם" },
      publisher: "Wikipedia",
    },
  ],
};
