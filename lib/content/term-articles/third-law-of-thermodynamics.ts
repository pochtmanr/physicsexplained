import type { TermArticle } from "./types";

const THIRD = { branchSlug: "thermodynamics", topicSlug: "the-third-law" } as const;
const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const thirdLawOfThermodynamics: TermArticle = {
  seo: {
    title: { en: "Third Law of Thermodynamics: Simple Definition and Examples", he: "החוק השלישי של התרמודינמיקה: הגדרה פשוטה ודוגמאות" },
    description: { en: "The third law says that a perfect crystal has no entropy at absolute zero, and that zero cannot be reached. Its statements, examples and exceptions.", he: "החוק השלישי אומר שלגביש מושלם אין אנטרופיה באפס המוחלט, ושאי אפשר להגיע לאפס הזה. הניסוחים שלו, דוגמאות ויוצאים מן הכלל." },
  },
  definition: [
    { en: "The third law of thermodynamics says that the [[term:entropy|entropy]] of a perfect crystal is zero at [[term:absolute-zero|absolute zero]]. It also says that nothing can be cooled to absolute zero in a finite number of steps.", he: "החוק השלישי של התרמודינמיקה אומר שה[[term:entropy|אנטרופיה]] של גביש מושלם היא אפס ב[[term:absolute-zero|אפס המוחלט]]. הוא אומר גם ששום דבר אי אפשר לקרר עד האפס המוחלט במספר סופי של צעדים." },
    { en: "Entropy measures in how many ways the atoms of a thing can be arranged and still look the same from outside. As a crystal cools, its atoms lose one possibility after another. At absolute zero one arrangement is left, the one with the lowest energy. One way means no entropy.", he: "אנטרופיה מודדת בכמה דרכים האטומים של דבר יכולים להסתדר ועדיין להיראות אותו דבר מבחוץ. כשגביש מתקרר, האטומים שלו מאבדים אפשרות אחרי אפשרות. באפס המוחלט נשאר סידור אחד, זה שהאנרגיה שלו היא הנמוכה ביותר. דרך אחת פירושה שאין אנטרופיה." },
    { en: "The gain is a starting point. The first two laws deal only with *changes* of entropy. The third fixes the zero, so that a substance has an entropy one can look up in a table. To find it, divide the heat put in by the temperature at which it goes in, and add this up from absolute zero.", he: "מה שמרוויחים הוא נקודת התחלה. שני החוקים הראשונים עוסקים רק ב*שינויים* של אנטרופיה. השלישי קובע את האפס, ולכן לחומר יש אנטרופיה שאפשר לחפש בטבלה. כדי למצוא אותה, מחלקים את החום שנכנס בטמפרטורה שבה הוא נכנס, ומחברים את הכול מהאפס המוחלט." },
    {
      scene: "EntropyAreaScene",
      caption: { en: "Counted from absolute zero, the shaded area is the entropy itself. The solid curve is heat capacity divided by temperature, for one mole of a solid. It must come down to zero in the cold, or the area would have no end. The dashed curve shows a solid for which it does not.", he: "כשסופרים מהאפס המוחלט, השטח המוצלל הוא האנטרופיה עצמה. העקומה הרציפה היא קיבול החום חלקי הטמפרטורה, למול אחד של מוצק. היא חייבת לרדת לאפס בקור, אחרת לשטח לא היה סוף. העקומה המקווקוות מראה מוצק שבו זה לא קורה." },
    },
  ],
  sections: [
    {
      title: { en: "The ways to say it", he: "הדרכים לומר אותו" },
      blocks: [
        { en: "Textbooks give the law in several forms, and they are not quite the same statement.", he: "ספרי הלימוד נותנים את החוק בכמה צורות, והן לא בדיוק אותה טענה." },
        { en: "The first is about *differences*. Near absolute zero the entropy no longer depends on pressure, on a magnetic field or on the form of the crystal. This is [[term:nernst-theorem|Nernst's heat theorem]] of 1906, where the law began. The second is about the *value*: [[person:max-planck|Max Planck]] set the entropy of every pure solid or liquid in equilibrium to zero in 1911. The third is about what can be *done*: no procedure reaches absolute zero in a finite number of steps. [[person:walther-nernst|Nernst]] gave it this form in 1912.", he: "הראשונה עוסקת ב*הפרשים*. ליד האפס המוחלט האנטרופיה כבר לא תלויה בלחץ, בשדה מגנטי או בצורת הגביש. זהו [[term:nernst-theorem|משפט החום של נרנסט]] מ־1906, ובו החוק התחיל. השנייה עוסקת ב*ערך*: ב־1911 קבע [[person:max-planck|מקס פלאנק]] שהאנטרופיה של כל מוצק או נוזל טהור בשיווי משקל היא אפס. השלישית עוסקת במה שאפשר *לעשות*: שום תהליך לא מגיע לאפס המוחלט במספר סופי של צעדים. [[person:walther-nernst|נרנסט]] נתן לחוק את הצורה הזאת ב־1912." },
        { en: "The forms support one another, but it takes extra assumptions to prove one from another, and cases are known on paper that keep one and break another. A fourth condition belongs to all of them. The law speaks of things in internal equilibrium, whose atoms have had the chance to settle.", he: "הצורות תומכות זו בזו, אבל כדי להוכיח אחת מתוך אחרת צריך הנחות נוספות, ועל הנייר ידועים מקרים שמקיימים אחת ומפרים אחרת. תנאי רביעי שייך לכולן. החוק מדבר על דברים בשיווי משקל פנימי, שלאטומים שלהם הייתה הזדמנות להתייצב." },
      ],
    },
    {
      title: { en: "Why absolute zero cannot be reached", he: "למה אי אפשר להגיע לאפס המוחלט" },
      blocks: [
        { en: "A refrigerator for the deep cold works in steps. In each one something, a magnetic field for example, first lowers the entropy of a material while a cold bath takes the heat away. Then the material is isolated, the field is removed, and the temperature drops while the entropy stays. This needs two curves of entropy with room between them. The third law says that all such curves run together at absolute zero.", he: "מקרר לקור העמוק עובד בצעדים. בכל צעד משהו, למשל שדה מגנטי, מוריד קודם את האנטרופיה של חומר בזמן שאמבט קר לוקח את החום. אחר כך מבודדים את החומר, מסירים את השדה, והטמפרטורה יורדת בזמן שהאנטרופיה נשארת. לשם כך צריך שתי עקומות של אנטרופיה עם מרווח ביניהן. החוק השלישי אומר שכל העקומות האלה מתלכדות באפס המוחלט." },
        {
          scene: "UnattainabilityScene",
          caption: { en: "Two curves that meet at zero leave no last step to take. Each stair cools the salt by the same factor, so the stairs shrink and never land on zero. Let the curves end apart, against the third law, and the second step does.", he: "שתי עקומות שנפגשות באפס לא משאירות צעד אחרון לעשות. כל מדרגה מקררת את המלח באותו יחס, ולכן המדרגות מתכווצות ואף פעם לא נוחתות על האפס. תנו לעקומות להסתיים בנפרד, בניגוד לחוק השלישי, והצעד השני ינחת עליו." },
        },
        { en: "A different reason is often given: that the last bit of cooling costs infinite work. The cost of removing one joule does grow without limit, but that comes from the second law. And there are ever fewer joules to remove, because heat capacity vanishes as well. For a mole of copper at room temperature the whole bill, for an ideal machine, is 4.88 kJ. The price is finite. What is missing is a way to spend it.", he: "לעיתים קרובות נותנים סיבה אחרת: שהקירור האחרון עולה אינסוף עבודה. המחיר של הוצאת ג׳אול אחד אכן גדל בלי גבול, אבל זה בא מהחוק השני. ויש גם פחות ופחות ג׳אולים להוציא, כי גם קיבול החום מתאפס. למול נחושת בטמפרטורת החדר כל החשבון, במכונה אידאלית, הוא ⁦4.88 kJ⁩. המחיר סופי. מה שחסר הוא דרך לשלם אותו." },
      ],
    },
    {
      title: { en: "What follows from it", he: "מה נובע ממנו" },
      blocks: [
        { en: "Heat capacity goes to zero at absolute zero, in every substance. So does thermal expansion. Classical physics predicted neither. It gave a solid the same heat capacity at all temperatures, and then its entropy would fall to minus infinity in the cold. The third law is a law of quantum physics, found before quantum physics: a lowest state exists because energy comes in steps.", he: "קיבול החום שואף לאפס באפס המוחלט, בכל חומר. כך גם ההתפשטות התרמית. הפיזיקה הקלאסית לא חזתה אף אחד מהשניים. היא נתנה למוצק אותו קיבול חום בכל טמפרטורה, ואז האנטרופיה שלו הייתה יורדת למינוס אינסוף בקור. החוק השלישי הוא חוק של פיזיקת הקוונטים, שנמצא לפני פיזיקת הקוונטים: מצב נמוך ביותר קיים כי האנרגיה באה במדרגות." },
        { en: "Helium shows a finer effect. It stays liquid at absolute zero and becomes solid only under about 25 times the pressure of the air. Near zero the solid and the liquid have practically the same entropy, namely none, and the pressure needed stops changing with temperature. A liquid can therefore have zero entropy too. What counts is that there is one lowest state, and not that the atoms sit in rows.", he: "ההליום מראה תופעה עדינה יותר. הוא נשאר נוזל באפס המוחלט, ונעשה מוצק רק בלחץ שגדול פי 25 בערך מלחץ האוויר. ליד האפס למוצק ולנוזל יש כמעט אותה אנטרופיה, כלומר אפס, והלחץ הדרוש מפסיק להשתנות עם הטמפרטורה. מכאן שגם לנוזל יכולה להיות אנטרופיה אפס. מה שקובע הוא שיש מצב נמוך ביותר אחד, ולא שהאטומים יושבים בשורות." },
        { en: "Chemists use the law every day. With the entropies in a table and the heat of a reaction they can tell which way it will run at a given temperature, without trying it.", he: "כימאים משתמשים בחוק כל יום. עם האנטרופיות שבטבלה ועם החום של תגובה הם יכולים לומר לאיזה כיוון היא תלך בטמפרטורה נתונה, בלי לנסות אותה." },
      ],
    },
    {
      title: { en: "Seeming exceptions", he: "יוצאים מן הכלל, לכאורה" },
      blocks: [
        { en: "Some solids keep a little entropy however far they are cooled. Silica glass keeps 4.6 J/(mol·K), ordinary ice about 3.4. Their atoms or protons became stuck before they found the best arrangement, so they are not in equilibrium, and the law makes no promise about them. This is [[term:residual-entropy|residual entropy]].", he: "יש מוצקים שנשארת להם מעט אנטרופיה גם אם מקררים אותם עוד ועוד. לזכוכית סיליקה נשארים ⁦4.6 J/(mol·K)⁩, לקרח רגיל בערך 3.4. האטומים או הפרוטונים שלהם נתקעו לפני שמצאו את הסידור הטוב ביותר, ולכן הם לא בשיווי משקל, והחוק לא מבטיח עליהם דבר. זוהי [[term:residual-entropy|אנטרופיה שיורית]]." },
        { en: "The entropies in tables also leave something out on purpose. The nuclei of many atoms are small magnets, and they still point at random at temperatures where everything else has settled. Most elements are a mixture of isotopes. Neither changes in a chemical reaction, so tables do not count them.", he: "גם האנטרופיות שבטבלאות משמיטות משהו, בכוונה. הגרעינים של אטומים רבים הם מגנטים קטנים, והם עדיין פונים לכיוונים אקראיים בטמפרטורות שבהן כל השאר כבר התייצב. רוב היסודות הם תערובת של איזוטופים. שני הדברים לא משתנים בתגובה כימית, ולכן הטבלאות לא סופרות אותם." },
        { en: "The derivation of the law, with the numbers for sulphur, copper and ice, is on the page about [[/thermodynamics/the-third-law|the third law]].", he: "הפיתוח של החוק, עם המספרים לגופרית, לנחושת ולקרח, נמצא בעמוד על [[/thermodynamics/the-third-law|החוק השלישי]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lim_{T \\to 0} S = 0",
      text: { en: "Planck's form, for a pure substance in internal equilibrium. In the language of states: one lowest state, so S = k ln 1 = 0.", he: "הצורה של פלאנק, לחומר טהור בשיווי משקל פנימי. בשפה של מצבים: מצב נמוך ביותר אחד, ולכן ⁦S = k ln 1 = 0⁩." },
      topic: BOLTZMANN,
    },
    {
      tex: "S(T) = \\int_0^T \\frac{C_p}{T'}\\,dT' + \\sum_i \\frac{L_i}{T_i}",
      text: { en: "The entropy at temperature T, counted from absolute zero. The sum adds, for each melting, boiling or change of crystal form on the way, its latent heat over its temperature.", he: "האנטרופיה בטמפרטורה T, כשסופרים מהאפס המוחלט. הסכום מוסיף, לכל התכה, רתיחה או שינוי של צורת הגביש בדרך, את החום הכמוס שלהם חלקי הטמפרטורה." },
      topic: THIRD,
    },
    {
      tex: "T_n = T_0\\,r^n > 0",
      text: { en: "Temperature after n equal cooling steps, each of which leaves the fraction r. With r = 0.1, six steps lead from 1 K to a millionth of a kelvin. No number of steps leads to zero.", he: "הטמפרטורה אחרי n צעדי קירור שווים, שכל אחד מהם משאיר את החלק r. עם ⁦r = 0.1⁩, שישה צעדים מובילים מ־⁦1 K⁩ למיליונית הקלווין. שום מספר של צעדים לא מוביל לאפס." },
      topic: THIRD,
    },
    {
      tex: "W_{\\min} = T_h\\,S(T_h) - \\left[H(T_h) - H(0)\\right]",
      text: { en: "Least work that would take a body from the temperature T_h of its surroundings to absolute zero. It is finite: 4.88 kJ for a mole of copper at 298 K.", he: "העבודה הקטנה ביותר שהייתה מביאה גוף מהטמפרטורה ⁦T_h⁩ של הסביבה שלו לאפס המוחלט. היא סופית: ⁦4.88 kJ⁩ למול נחושת ב־⁦298 K⁩." },
      topic: THIRD,
    },
  ],
  table: {
    title: { en: "Entropies counted from absolute zero", he: "אנטרופיות שנספרות מהאפס המוחלט" },
    intro: { en: "Standard entropy of one mole at 298.15 K, from the CODATA key values. No such table could exist without the third law.", he: "אנטרופיה תקנית של מול אחד ב־⁦298.15 K⁩, מערכי המפתח של ⁦CODATA⁩. בלי החוק השלישי לא הייתה יכולה להיות טבלה כזאת." },
    header: [{ en: "Substance", he: "חומר" }, { en: "S, J/(mol·K)", he: "⁦S, J/(mol·K)⁩" }, { en: "What it shows", he: "מה זה מראה" }],
    rows: [
      [{ en: "Graphite", he: "גרפיט" }, "5.74", { en: "Light atoms, held very firmly", he: "אטומים קלים שמוחזקים חזק מאוד" }],
      [{ en: "Aluminium", he: "אלומיניום" }, "28.30", { en: "A common light metal", he: "מתכת קלה נפוצה" }],
      [{ en: "Copper", he: "נחושת" }, "33.15", { en: "Heavier atoms, more entropy", he: "אטומים כבדים יותר, יותר אנטרופיה" }],
      [{ en: "Quartz, SiO₂", he: "קוורץ, ⁦SiO₂⁩" }, "41.46", { en: "Three atoms in each unit", he: "שלושה אטומים בכל יחידה" }],
      [{ en: "Lead", he: "עופרת" }, "64.80", { en: "Heavy atoms, held loosely", he: "אטומים כבדים שמוחזקים ברפיון" }],
      [{ en: "Water, liquid", he: "מים, נוזל" }, "69.95", { en: "Molecules can turn and move", he: "המולקולות יכולות להסתובב ולנוע" }],
      [{ en: "Helium, gas", he: "הליום, גז" }, "126.15", { en: "A gas of single atoms", he: "גז של אטומים בודדים" }],
      [{ en: "Water vapour, at 1 bar", he: "אדי מים, ב־⁦1 bar⁩" }, "188.84", { en: "The same water with far more room", he: "אותם מים עם הרבה יותר מקום" }],
      [{ en: "Nitrogen, gas", he: "חנקן, גז" }, "191.61", { en: "Heavier molecules, which also rotate", he: "מולקולות כבדות יותר, שגם מסתובבות" }],
    ],
  },
  timeline: [
    {
      year: "1906",
      title: { en: "Nernst's heat theorem", he: "משפט החום של נרנסט" },
      text: { en: "[[person:walther-nernst|Walther Nernst]] publishes the claim from which the law grew, to calculate chemical equilibria from heat.", he: "[[person:walther-nernst|ולטר נרנסט]] מפרסם את הטענה שממנה צמח החוק, כדי לחשב שיווי משקל כימי מתוך חום." },
    },
    {
      year: "1911",
      title: { en: "The entropy itself is zero", he: "האנטרופיה עצמה היא אפס" },
      text: { en: "[[person:max-planck|Max Planck]] extends the theorem from differences to the value for each pure substance.", he: "[[person:max-planck|מקס פלאנק]] מרחיב את המשפט מהפרשים לערך של כל חומר טהור." },
    },
    {
      year: "1912",
      title: { en: "Zero is out of reach", he: "האפס מחוץ להישג יד" },
      text: { en: "Nernst states that no procedure leads to absolute zero in a finite number of steps.", he: "נרנסט קובע ששום תהליך לא מוביל לאפס המוחלט במספר סופי של צעדים." },
    },
    {
      year: "1923",
      title: { en: "Perfect crystals", he: "גבישים מושלמים" },
      text: { en: "Gilbert Lewis and Merle Randall give the wording that chemistry books still use: the entropy may become zero at absolute zero, and does so in perfect crystalline substances.", he: "גילברט לואיס ומרל רנדל נותנים את הניסוח שספרי הכימיה משתמשים בו עד היום: האנטרופיה יכולה להתאפס באפס המוחלט, והיא מתאפסת בחומרים גבישיים מושלמים." },
    },
    {
      year: "1933",
      title: { en: "The staircase is built", he: "גרם המדרגות נבנה" },
      text: { en: "[[person:william-giauque|William Giauque]] cools a salt with a magnet to well below 1 K. Each run is one step of the staircase in the figure above.", he: "[[person:william-giauque|ויליאם ג׳יוק]] מקרר מלח בעזרת מגנט הרבה מתחת ל־⁦1 K⁩. כל הרצה היא צעד אחד בגרם המדרגות שבאיור למעלה." },
    },
    {
      year: "2017",
      title: { en: "A limit in time", he: "גבול בזמן" },
      text: { en: "Lluís Masanes and Jonathan Oppenheim derive how cold any process can get in a given time, quantum ones included.", he: "יואיס מסאנס וג׳ונתן אופנהיים גוזרים כמה קר כל תהליך יכול להגיע בזמן נתון, כולל תהליכים קוונטיים." },
    },
  ],
  questions: [
    {
      question: { en: "What is the third law of thermodynamics in simple words?", he: "מהו החוק השלישי של התרמודינמיקה במילים פשוטות?" },
      answer: { en: "At absolute zero a perfect crystal has only one way to be, so its entropy is zero. And you can come as close to absolute zero as you like, but never arrive.", he: "באפס המוחלט לגביש מושלם יש רק דרך אחת להיות, ולכן האנטרופיה שלו היא אפס. ואפשר להתקרב לאפס המוחלט כמה שרוצים, אבל לא להגיע אליו אף פעם." },
    },
    {
      question: { en: "What is an example of the third law?", he: "מהי דוגמה לחוק השלישי?" },
      answer: { en: "Cool a mole of copper from room temperature to 100 K and its entropy falls from 33 to 10 J/K. At 30 K it is about 0.6, and it goes on towards zero.", he: "קררו מול נחושת מטמפרטורת החדר ל־⁦100 K⁩, והאנטרופיה שלו יורדת מ־33 ל־⁦10 J/K⁩. ב־⁦30 K⁩ היא בערך 0.6, והיא ממשיכה לרדת לקראת אפס." },
    },
    {
      question: { en: "Why is the third law important?", he: "למה החוק השלישי חשוב?" },
      answer: { en: "It gives entropy a zero point. Chemists can then tabulate the entropy of each substance and calculate whether a reaction will run.", he: "הוא נותן לאנטרופיה נקודת אפס. כך כימאים יכולים לרשום בטבלה את האנטרופיה של כל חומר, ולחשב אם תגובה תתרחש." },
    },
    {
      question: { en: "Do all substances have zero entropy at absolute zero?", he: "האם לכל החומרים יש אנטרופיה אפס באפס המוחלט?" },
      answer: { en: "All that are in internal equilibrium and have one lowest state. Glass, ordinary ice and carbon monoxide keep some, because their molecules became stuck in disorder.", he: "לכל אלה שנמצאים בשיווי משקל פנימי ויש להם מצב נמוך ביותר אחד. לזכוכית, לקרח רגיל ולפחמן חד־חמצני נשארת מעט אנטרופיה, כי המולקולות שלהם נתקעו באי־סדר." },
    },
    {
      question: { en: "Can the third law be derived from the other two?", he: "האם אפשר לגזור את החוק השלישי משני האחרים?" },
      answer: { en: "No. The first two laws leave the starting value of entropy open. The third had to be found by experiment, and its explanation is quantum physics.", he: "לא. שני החוקים הראשונים משאירים את הערך ההתחלתי של האנטרופיה פתוח. את השלישי היה צריך לגלות בניסוי, וההסבר שלו הוא פיזיקת הקוונטים." },
    },
    {
      question: { en: "Has absolute zero ever been reached?", he: "האם הגיעו פעם לאפס המוחלט?" },
      answer: { en: "No. The coldest atoms so far were at 9.7 trillionths of a kelvin, in 2026.", he: "לא. האטומים הקרים ביותר עד היום היו ב־9.7 חלקי טריליון של קלווין, ב־2026." },
    },
  ],
  related: ["nernst-theorem", "entropy", "absolute-zero", "residual-entropy", "second-law-of-thermodynamics", "boltzmann-entropy-formula", "adiabatic-demagnetisation", "ground-state"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Third_law_of_thermodynamics", label: { en: "Third law of thermodynamics: its formulations, history and consequences", he: "החוק השלישי של התרמודינמיקה: הניסוחים, ההיסטוריה והתוצאות" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/pdf/1904.11696", label: { en: "The third law of thermodynamics or an absolute definition for entropy: origin and applications (2019)", he: "החוק השלישי של התרמודינמיקה, או הגדרה מוחלטת לאנטרופיה: מקור ויישומים (2019), באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/pdf/2408.08008", label: { en: "Max Planck's paper of 1912 on Nernst's theorem, in English", he: "המאמר של מקס פלאנק מ־1912 על המשפט של נרנסט, בתרגום לאנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1412.3828", label: { en: "Masanes and Oppenheim, on a general derivation of the unattainability principle", he: "מסאנס ואופנהיים, על גזירה כללית של עקרון אי־ההשגה של האפס המוחלט, באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1208.4189", label: { en: "Teaching the third law of thermodynamics: a review of its formulations (2012)", he: "הוראת החוק השלישי של התרמודינמיקה: סקירה של הניסוחים שלו (2012), באנגלית" }, publisher: "arXiv" },
    { url: "https://www.codata.info/resources/databases/key1.html", label: { en: "CODATA key values for thermodynamics: standard entropies", he: "ערכי המפתח של ⁦CODATA⁩ לתרמודינמיקה: אנטרופיות תקניות" }, publisher: "CODATA" },
    { url: "https://janaf.nist.gov/tables/Cu-001.txt", label: { en: "Copper: heat capacity and entropy from absolute zero up", he: "נחושת: קיבול חום ואנטרופיה מהאפס המוחלט ומעלה" }, publisher: "NIST-JANAF" },
  ],
};
