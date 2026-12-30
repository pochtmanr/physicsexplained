import type { TermArticle } from "./types";

const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;

export const johnsonNoise: TermArticle = {
  seo: {
    title: { en: "Johnson Noise: The Thermal Noise of a Resistor Explained", he: "רעש ג׳ונסון: הרעש התרמי של נגד, הסבר ונוסחה" },
    description: { en: "Johnson noise is the random voltage across any resistor above absolute zero. Its formula, typical values in microvolts, and how engineers reduce it.", he: "רעש ג׳ונסון הוא המתח האקראי על כל נגד מעל האפס המוחלט. הנוסחה שלו, ערכים אופייניים במיקרו־וולט, ואיך מהנדסים מקטינים אותו." },
  },
  definition: [
    { en: "Johnson noise is a small random voltage that appears across every electrical resistor, even one that lies on a table with no battery connected. The charges inside move about with the heat. At each moment a few more happen to be near one end than near the other, and a sensitive meter sees the difference.", he: "רעש ג׳ונסון הוא מתח אקראי קטן שמופיע על כל נגד חשמלי, גם על נגד שמונח על שולחן בלי שום סוללה מחוברת. המטענים שבתוכו נעים בגלל החום. בכל רגע יש במקרה מעט יותר מהם ליד קצה אחד מאשר ליד האחר, ומד מתח רגיש רואה את ההבדל." },
    { en: "Its size depends on three things only: the [[term:resistance|resistance]] $R$, the temperature $T$, and the bandwidth $\\Delta f$, the range of frequencies the instrument lets through. The mean square of the voltage is $4k_BTR\\,\\Delta f$. A resistor of $10\\ \\text{k}\\Omega$ at 300 K, heard over 10 kilohertz, makes $1.29\\ \\mu\\text{V}$.", he: "הגודל שלו תלוי בשלושה דברים בלבד: ה[[term:resistance|התנגדות]] $R$, הטמפרטורה $T$, ורוחב הפס $\\Delta f$, תחום התדירויות שהמכשיר מעביר. ממוצע הריבוע של המתח הוא $4k_BTR\\,\\Delta f$. נגד של $10\\ \\text{k}\\Omega$ ב־⁦300 K⁩, כשמאזינים לו בפס של 10 קילוהרץ, יוצר $1.29\\ \\mu\\text{V}$." },
    {
      scene: "JohnsonNyquistScene",
      caption: { en: "A resistor with nothing connected to it but an oscilloscope. The voltage wanders at random, and its typical size follows from the resistance, the temperature and the bandwidth. A quarter of any of them halves the noise. The noise power it can hand over depends on the last two only.", he: "נגד ששום דבר לא מחובר אליו חוץ מאוסצילוסקופ. המתח נודד באקראי, והגודל האופייני שלו נובע מההתנגדות, מהטמפרטורה ומרוחב הפס. רבע של כל אחד מהם מקטין את הרעש לחצי. הספק הרעש שהנגד יכול למסור תלוי רק בשניים האחרונים." },
    },
    { en: "It is also called thermal noise, or Johnson–Nyquist noise. Turn up an amplifier with nothing playing, and a part of the hiss you hear is this noise from its first resistors.", he: "הוא נקרא גם רעש תרמי, או רעש ג׳ונסון–נייקוויסט. הגבירו מגבר ששום דבר לא מתנגן בו, וחלק מהרחש שתשמעו הוא הרעש הזה, מהנגדים הראשונים שלו." },
  ],
  sections: [
    {
      title: { en: "What it depends on, and what it does not", he: "במה הוא תלוי, ובמה לא" },
      blocks: [
        { en: "What the resistor is made of plays no part. A thin metal film, a thread of carbon and a tube of salt water make the same noise if their resistance is the same. Neither does the size. This surprised engineers, since the charges in a metal and in salt water have little in common.", he: "לחומר שממנו עשוי הנגד אין תפקיד. שכבת מתכת דקה, חוט של פחמן וצינורית מי מלח יוצרים אותו רעש אם ההתנגדות שלהם שווה. גם לגודל אין תפקיד. זה הפתיע מהנדסים, כי למטענים במתכת ולמטענים במי מלח אין הרבה מן המשותף." },
        { en: "[[person:john-b-johnson|John B. Johnson]] of Bell Telephone Laboratories tested it in the 1920s. He used carbon, metal wire, films of platinum and copper, ink on paper and several salts and acids in liquid. He cooled and heated his resistors between −180 and 100 °C. The mean square voltage was proportional to the resistance and to the absolute temperature.", he: "[[person:john-b-johnson|ג׳ון ב׳ ג׳ונסון]] ממעבדות הטלפון של בל בחן את זה בשנות העשרים. הוא השתמש בפחמן, בתיל מתכת, בשכבות דקות של פלטינה ושל נחושת, בדיו על נייר ובכמה מלחים וחומצות בנוזל. הוא קירר וחימם את הנגדים שלו בין ⁦−180⁩ ל־⁦100 °C⁩. ממוצע הריבוע של המתח היה פרופורציונלי להתנגדות ולטמפרטורה המוחלטת." },
        {
          scene: "JohnsonReadingsScene",
          caption: { en: "Johnson's own readings, and a straight line for you to lay through them. The first graph has six different conductors, the second three resistors at four temperatures. In both, one line through the origin fits them all within a few percent.", he: "הקריאות של ג׳ונסון עצמו, וקו ישר שתעבירו ביניהן. בגרף הראשון יש שישה מוליכים שונים, ובשני שלושה נגדים בארבע טמפרטורות. בשניהם קו אחד דרך הראשית מתאים לכולם עד כדי כמה אחוזים." },
        },
        { en: "From the slope he could work out the [[term:boltzmann-constant|Boltzmann constant]]. He found $1.27\\times10^{-23}$ joules per kelvin, 7.5% below the value then accepted. It was a rough result, but a remarkable one: a constant about single molecules, read from a resistor and an amplifier.", he: "מהשיפוע הוא יכול היה לחשב את [[term:boltzmann-constant|קבוע בולצמן]]. הוא מצא $1.27\\times10^{-23}$ ג׳אול לקלווין, 7.5% מתחת לערך שהיה מקובל אז. זו הייתה תוצאה גסה, אבל מרשימה: קבוע שנוגע למולקולות בודדות, שנקרא מנגד וממגבר." },
      ],
    },
    {
      title: { en: "Why the material cannot matter", he: "למה החומר לא יכול להשפיע" },
      blocks: [
        { en: "[[person:harry-nyquist|Harry Nyquist]], a colleague of Johnson, explained it with the [[term:second-law-of-thermodynamics|second law]]. Connect two equal resistors of different material, both at the same temperature. The noise of each heats the other. If one were noisier, heat would flow to its partner without any difference in temperature. That does not happen, so they must be equally noisy.", he: "[[person:harry-nyquist|הארי נייקוויסט]], עמית של ג׳ונסון, הסביר את זה בעזרת [[term:second-law-of-thermodynamics|החוק השני]]. חברו שני נגדים שווים מחומרים שונים, שניהם באותה טמפרטורה. הרעש של כל אחד מחמם את האחר. אילו היה אחד מהם רועש יותר, היה חום זורם לשותף שלו בלי שום הפרש טמפרטורות. זה לא קורה, ולכן הם חייבים לרעוש במידה שווה." },
        { en: "The amount follows from equipartition, applied to the waves on a cable between the two. Each resistor can hand over the power $k_BT\\,\\Delta f$. At 300 K this is $4.1\\times10^{-21}$ watts for each hertz. Radio engineers know it as about −174 dBm per hertz, and compare every receiver with it. The steps are on the page about [[/thermodynamics/fluctuations-and-dissipation|fluctuations and dissipation]].", he: "הכמות נובעת מהחלוקה השווה, כשמחילים אותה על הגלים בכבל שבין השניים. כל נגד יכול למסור את ההספק $k_BT\\,\\Delta f$. ב־⁦300 K⁩ זה $4.1\\times10^{-21}$ ואט לכל הרץ. מהנדסי רדיו מכירים את זה כ־⁦−174 dBm⁩ להרץ בערך, ומשווים אליו כל מקלט. השלבים נמצאים בעמוד על [[/thermodynamics/fluctuations-and-dissipation|תנודות ודיסיפציה]]." },
        { en: "The noise is equally strong at all frequencies, which is called white. It cannot go on without end, or a resistor would give off infinite power. Quantum theory cuts it off where one quantum $hf$ is worth more than $k_BT$. At room temperature that is near 6 terahertz, far above ordinary electronics.", he: "הרעש חזק באותה מידה בכל התדירויות, ורעש כזה נקרא לבן. זה לא יכול להימשך בלי סוף, כי אז היה נגד פולט הספק אינסופי. תורת הקוונטים קוטעת אותו במקום שבו קוונטום אחד, $hf$, שווה יותר מ־$k_BT$. בטמפרטורת החדר זה קורה ליד 6 טרה־הרץ, הרבה מעל האלקטרוניקה הרגילה." },
      ],
    },
    {
      title: { en: "Living with it", he: "לחיות איתו" },
      blocks: [
        { en: "Better manufacture does not remove this noise, because a perfect resistor has it too. Three things help, and Johnson listed them himself. Use a smaller resistance, listen to a narrower band, or cool the part that matters. Since the voltage goes with a square root, a hundredfold change brings a factor of ten.", he: "ייצור טוב יותר לא מסלק את הרעש הזה, כי גם לנגד מושלם יש אותו. שלושה דברים עוזרים, וג׳ונסון עצמו מנה אותם. קחו התנגדות קטנה יותר, האזינו לפס צר יותר, או קררו את החלק החשוב. המתח הולך כמו שורש ריבועי, ולכן שינוי פי מאה נותן גורם של עשר." },
        { en: "Cooling pays off slowly. From 300 K down to 77 K, in liquid nitrogen, the voltage falls only by half. For very faint signals the first amplifier is cooled with liquid helium, down to a few kelvins, where the noise is about eight times lower.", he: "הקירור משתלם לאט. מ־⁦300 K⁩ עד ⁦77 K⁩, בחנקן נוזלי, המתח יורד רק לחצי. לאותות חלשים מאוד מקררים את המגבר הראשון בהליום נוזלי, עד קלווינים ספורים, ושם הרעש חלש בערך פי שמונה." },
        { en: "A capacitor in the circuit gives a curious result. The voltage left on it by the noise is $\\sqrt{k_BT/C}$, and the resistance has dropped out. A larger one makes more noise but passes a narrower band, and the two cancel. For one picofarad it is $64\\ \\mu\\text{V}$. The tiny capacitors in a camera chip have to reckon with it.", he: "קבל במעגל נותן תוצאה מוזרה. המתח שהרעש משאיר עליו הוא $\\sqrt{k_BT/C}$, וההתנגדות נעלמה. התנגדות גדולה יותר יוצרת יותר רעש אבל מעבירה פס צר יותר, והשניים מתקזזים. לפיקו־פאראד אחד זה $64\\ \\mu\\text{V}$. הקבלים הזעירים בשבב של מצלמה צריכים להביא את זה בחשבון." },
        { en: "The noise can also be put to work. A resistor whose noise is measured is a thermometer that needs no other thermometer to calibrate it. In 2017 a group at the US institute of standards measured the Boltzmann constant in this way to within a few parts in a million, shortly before its value was fixed for good.", he: "אפשר גם להעביד את הרעש. נגד שמודדים את הרעש שלו הוא מד־חום שלא צריך מד־חום אחר כדי לכייל אותו. ב־2017 מדדה כך קבוצה במכון התקנים האמריקאי את קבוע בולצמן, בדיוק של כמה חלקים במיליון, זמן קצר לפני שהערך שלו נקבע סופית." },
      ],
    },
  ],
  formulas: [
    {
      tex: "V_{\\text{rms}} = \\sqrt{4k_BT\\,R\\,\\Delta f}",
      text: { en: "The root mean square voltage across an open resistor R at the temperature T, in the bandwidth Δf.", he: "השורש של ממוצע ריבועי המתח על נגד לא מחובר R בטמפרטורה T, ברוחב הפס Δf." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "P = k_BT\\,\\Delta f",
      text: { en: "The noise power it can hand to a matched partner. The resistance does not appear.", he: "הספק הרעש שהוא יכול למסור לשותף מתואם. ההתנגדות לא מופיעה." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "V_{\\text{rms}} = \\sqrt{\\frac{k_BT}{C}}",
      text: { en: "The noise voltage on a capacitor C that is joined to any resistor, over all frequencies.", he: "מתח הרעש על קבל C שמחובר לנגד כלשהו, על פני כל התדירויות." },
      topic: FLUCTUATIONS,
    },
  ],
  table: {
    title: { en: "Noise of some resistors", he: "הרעש של כמה נגדים" },
    intro: { en: "Root mean square voltage from the formula.", he: "השורש של ממוצע ריבועי המתח, לפי הנוסחה." },
    header: [{ en: "Resistance", he: "התנגדות" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Bandwidth", he: "רוחב פס" }, { en: "Noise", he: "רעש" }],
    rows: [
      [{ en: "50 Ω", he: "⁦50 Ω⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "20 MHz", he: "⁦20 MHz⁩" }, { en: "4.1 µV", he: "⁦4.1 µV⁩" }],
      [{ en: "150 Ω", he: "⁦150 Ω⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "20 kHz", he: "⁦20 kHz⁩" }, { en: "0.22 µV", he: "⁦0.22 µV⁩" }],
      [{ en: "10 kΩ", he: "⁦10 kΩ⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "10 kHz", he: "⁦10 kHz⁩" }, { en: "1.29 µV", he: "⁦1.29 µV⁩" }],
      [{ en: "10 kΩ", he: "⁦10 kΩ⁩" }, { en: "77 K", he: "⁦77 K⁩" }, { en: "10 kHz", he: "⁦10 kHz⁩" }, { en: "0.65 µV", he: "⁦0.65 µV⁩" }],
      [{ en: "10 kΩ", he: "⁦10 kΩ⁩" }, { en: "4.2 K", he: "⁦4.2 K⁩" }, { en: "10 kHz", he: "⁦10 kHz⁩" }, { en: "0.15 µV", he: "⁦0.15 µV⁩" }],
      [{ en: "1 MΩ", he: "⁦1 MΩ⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "10 kHz", he: "⁦10 kHz⁩" }, { en: "12.9 µV", he: "⁦12.9 µV⁩" }],
    ],
  },
  timeline: [
    { year: "1918", title: { en: "Predicted and set aside", he: "נחזה והונח בצד" }, text: { en: "Walter Schottky expects such a noise, but thinks it too weak to be noticed beside that of the vacuum tubes.", he: "ולטר שוטקי מצפה לרעש כזה, אבל חושב שהוא חלש מכדי שיבחינו בו לצד הרעש של שפופרות הריק." } },
    { year: "1926", title: { en: "Johnson's letter", he: "המכתב של ג׳ונסון" }, text: { en: "On 17 November [[person:john-b-johnson|Johnson]] writes to the journal *Nature* that ordinary conductors are sources of a fluctuating voltage. It is printed on 8 January 1927.", he: "ב־17 בנובמבר כותב [[person:john-b-johnson|ג׳ונסון]] לכתב העת *Nature* שמוליכים רגילים הם מקורות של מתח מתנודד. המכתב נדפס ב־8 בינואר 1927." } },
    { year: "1928", title: { en: "Two papers side by side", he: "שני מאמרים זה לצד זה" }, text: { en: "In July the *Physical Review* prints Johnson's measurements and [[person:harry-nyquist|Nyquist's]] derivation.", he: "ביולי נדפסות ב־*Physical Review* המדידות של ג׳ונסון והגזירה של [[person:harry-nyquist|נייקוויסט]]." } },
    { year: "1951", title: { en: "One case of many", he: "מקרה אחד מרבים" }, text: { en: "Herbert Callen and Theodore Welton prove the general [[term:fluctuation-dissipation-theorem|fluctuation–dissipation theorem]], of which Nyquist's formula is the electrical case.", he: "הרברט קאלן ותאודור ולטון מוכיחים את [[term:fluctuation-dissipation-theorem|משפט התנודות והדיסיפציה]] הכללי, שהנוסחה של נייקוויסט היא המקרה החשמלי שלו." } },
    { year: "2017", title: { en: "A resistor as a standard", he: "נגד בתור תקן" }, text: { en: "Noise measurements give the [[term:boltzmann-constant|Boltzmann constant]] with an uncertainty of 2.7 parts in a million.", he: "מדידות רעש נותנות את [[term:boltzmann-constant|קבוע בולצמן]] באי־ודאות של 2.7 חלקים במיליון." } },
  ],
  questions: [
    { question: { en: "Can Johnson noise light a lamp?", he: "האם רעש ג׳ונסון יכול להדליק נורה?" }, answer: { en: "Not with everything at one temperature. The lamp makes noise as well and sends back as much power as it receives. A resistor that is hotter than its partner does pass heat to it, as any hot body would.", he: "לא כשהכול באותה טמפרטורה. גם הנורה יוצרת רעש, ומחזירה הספק שווה לזה שהיא מקבלת. נגד חם מהשותף שלו אכן מעביר אליו חום, כמו כל גוף חם." } },
    { question: { en: "Is it the same as shot noise?", he: "האם זה אותו דבר כמו רעש ירי?" }, answer: { en: "No. Shot noise needs a current. It comes from the fact that charge arrives in single electrons, like rain on a roof. Johnson noise is there without any current.", he: "לא. רעש ירי דורש זרם. הוא בא מכך שהמטען מגיע באלקטרונים בודדים, כמו גשם על גג. רעש ג׳ונסון קיים בלי שום זרם." } },
    { question: { en: "Do superconductors and ideal capacitors have it?", he: "האם יש אותו במוליכי־על ובקבלים אידאליים?" }, answer: { en: "Not by themselves. The noise belongs to whatever turns electrical energy into heat. An ideal capacitor or coil has no resistance and adds no noise of its own.", he: "לא בהם עצמם. הרעש שייך לכל מה שהופך אנרגיה חשמלית לחום. לקבל אידאלי או לסליל אידאלי אין התנגדות, והם לא מוסיפים רעש משלהם." } },
    { question: { en: "Why is the bandwidth in the formula?", he: "למה רוחב הפס מופיע בנוסחה?" }, answer: { en: "The noise contains waves of all frequencies, and each hertz contributes the same mean square. An instrument that responds to more of them receives more noise. A statement such as \"2 µV of noise\" therefore means little without the bandwidth.", he: "ברעש יש גלים בכל התדירויות, וכל הרץ תורם אותו ממוצע ריבוע. מכשיר שמגיב ליותר תדירויות קולט יותר רעש. לכן אמירה כמו ״⁦2 µV⁩ של רעש״ אומרת מעט בלי רוחב הפס." } },
  ],
  related: ["fluctuation-dissipation-theorem", "fluctuation", "resistance", "boltzmann-constant", "equipartition-theorem", "black-body", "second-law-of-thermodynamics"],
  links: [
    { url: "https://www.physik.uni-augsburg.de/theo1/hanggi/History/Johnson.pdf", label: { en: "J. B. Johnson, Thermal Agitation of Electricity in Conductors (1928)", he: "ג׳ ב׳ ג׳ונסון, התנועה התרמית של חשמל במוליכים (1928)" }, publisher: "University of Augsburg" },
    { url: "https://www.physik.uni-augsburg.de/theo1/hanggi/History/Nyquist.pdf", label: { en: "H. Nyquist, Thermal Agitation of Electric Charge in Conductors (1928)", he: "ה׳ נייקוויסט, התנועה התרמית של מטען חשמלי במוליכים (1928)" }, publisher: "University of Augsburg" },
    { url: "https://en.wikipedia.org/wiki/Johnson%E2%80%93Nyquist_noise", label: { en: "Johnson–Nyquist noise", he: "רעש ג׳ונסון–נייקוויסט" }, publisher: "Wikipedia" },
  ],
};
