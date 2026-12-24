import type { TermArticle } from "./types";

export const dielectricConstant: TermArticle = {
  seo: {
    title: { en: "Dielectric Constant: Meaning, Formula and Table of Values", he: "המקדם הדיאלקטרי: משמעות, נוסחה וטבלת ערכים" },
    description: {
      en: "The dielectric constant κ compares a material with empty space in an electric field. Values from air to ceramics, and why water's changes with frequency.",
      he: "המקדם הדיאלקטרי κ משווה חומר לריק בשדה חשמלי. ערכים מאוויר ועד חומרים קרמיים, ולמה הערך של מים משתנה עם התדירות.",
    },
  },
  definition: [
    {
      en: "The dielectric constant of a material is a plain number that says how many times more charge a [[term:capacitor|capacitor]] holds at the same voltage when the material fills it, compared with empty space. Its symbol is $\\kappa$, the Greek letter kappa. It is also called the relative permittivity and written $\\varepsilon_r$; the two are the same thing.",
      he: "המקדם הדיאלקטרי של חומר הוא מספר בלי יחידות. הוא אומר פי כמה יותר מטען מחזיק [[term:capacitor|קבל]] באותו מתח כשהחומר ממלא אותו, לעומת קבל ריק. הסימן שלו הוא $\\kappa$, האות היוונית קאפה. קוראים לו גם קבוע דיאלקטרי או פרמיטיביות יחסית, ומסמנים אותו גם $\\varepsilon_r$. כל השמות אומרים אותו דבר.",
    },
    {
      en: "Empty space has $\\kappa = 1$, and air is so close to it that the difference seldom matters. Paper has about 3.7, glass 4 to 6 and water about 80. Some ceramics reach thousands.",
      he: "לריק יש $\\kappa = 1$, והאוויר קרוב לזה כל כך שההבדל כמעט אף פעם לא חשוב. לנייר יש בערך 3.7, לזכוכית 4 עד 6 ולמים בערך 80. יש חומרים קרמיים שמגיעים לאלפים.",
    },
    {
      scene: "ParallelPlateCapacitorScene",
      caption: {
        en: "A material between the plates lets them hold more charge. Raise the dielectric constant with the battery connected: the voltage stays, and the charge grows by the same factor. Then disconnect the battery and raise it again. Now the charge stays, and the voltage falls.",
        he: "חומר בין הלוחות מאפשר להם להחזיק יותר מטען. הגדילו את המקדם הדיאלקטרי כשהסוללה מחוברת: המתח נשאר, והמטען גדל באותו יחס. אחר כך נתקו את הסוללה והגדילו אותו שוב. עכשיו המטען נשאר, והמתח יורד.",
      },
    },
    {
      en: "The number is a ratio of two [[term:permittivity|permittivities]], that of the material and that of empty space, so it has no unit. In spite of its name it is not constant. It changes with temperature and with the frequency of the field.",
      he: "המספר הוא יחס בין שתי [[term:permittivity|פרמיטיביות]], זו של החומר וזו של הריק, ולכן אין לו יחידה. למרות השם ״קבוע דיאלקטרי״, הוא לא קבוע. הוא משתנה עם הטמפרטורה ועם התדירות של השדה.",
    },
  ],
  sections: [
    {
      title: { en: "Why do materials have different values?", he: "למה לחומרים שונים יש ערכים שונים?" },
      blocks: [
        {
          en: "In an insulator the charges cannot run away, but a field can shift them a little. In every atom the electrons move slightly one way and the nucleus the other. This alone gives values of about 2 to 3, as in Teflon, paraffin wax and polystyrene.",
          he: "במבודד המטענים לא יכולים לברוח, אבל שדה יכול להסיט אותם מעט. בכל אטום האלקטרונים זזים קצת לכיוון אחד והגרעין לכיוון השני. כבר זה נותן ערכים של 2 עד 3 בערך, כמו בטפלון, בשעוות פרפין ובפוליסטירן.",
        },
        {
          en: "In some materials more can move. In glass and mica charged atoms shift against each other. In water every molecule is a small [[term:electric-dipole|dipole]], with a plus end and a minus end, and the field turns it. Turning whole molecules is a large effect, and water reaches 80.",
          he: "בחלק מהחומרים יש עוד מה שיכול לזוז. בזכוכית ובמיקה אטומים טעונים מוסטים זה לעומת זה. במים כל מולקולה היא [[term:electric-dipole|דיפול]] קטן, עם קצה חיובי וקצה שלילי, והשדה מסובב אותה. לסיבוב של מולקולות שלמות יש השפעה גדולה, והמים מגיעים ל־80.",
        },
        {
          en: "In crystals such as barium titanate the charged atoms are so easily displaced that the value climbs into the thousands. How the shifted charges weaken the field inside is the subject of the page on [[/electromagnetism/dielectrics-and-the-d-field|dielectrics and the D field]].",
          he: "בגבישים כמו בריום טיטנאט קל כל כך להזיז את האטומים הטעונים שהערך מטפס לאלפים. איך המטענים שהוסטו מחלישים את השדה בפנים? על כך בנושא על [[/electromagnetism/dielectrics-and-the-d-field|חומרים דיאלקטריים ושדה ⁦D⁩]].",
        },
      ],
    },
    {
      title: { en: "How do frequency and temperature change it?", he: "איך הוא משתנה עם התדירות והטמפרטורה?" },
      blocks: [
        {
          en: "Water shows both. In a steady field at 25 °C its value is 78.3. When the field changes direction billions of times a second, the molecules can no longer turn fast enough. By 19 GHz the value has fallen to about 42, and at 200 GHz to about 6. For visible light only the electrons can still follow, and 1.77 is left. Its square root is 1.33, the [[term:refractive-index|refractive index]] of water.",
          he: "במים רואים את שני הדברים. בשדה קבוע וב־⁦25 °C⁩ הערך שלהם הוא 78.3. כשהשדה מחליף כיוון מיליארדי פעמים בשנייה, המולקולות כבר לא מספיקות להסתובב. ב־⁦19 GHz⁩ הערך יורד לכ־42, וב־⁦200 GHz⁩ לכ־6. באור נראה רק האלקטרונים עוד מצליחים לעקוב, ונשארים 1.77. השורש הריבועי של זה הוא 1.33, [[term:refractive-index|מקדם השבירה]] של מים.",
        },
        {
          scene: "WaterDielectricScene",
          caption: {
            en: "Water's dielectric constant falls when the field changes too fast. Move the frequency and watch κ drop while the loss rises to a peak. The second graph shows how warming lowers κ in a steady field, from about 88 at freezing point to about 56 at boiling point.",
            he: "המקדם הדיאלקטרי של מים יורד כשהשדה משתנה מהר מדי. הזיזו את התדירות וראו איך κ צונח בזמן שההפסד עולה לשיא. הגרף השני מראה איך חימום מוריד את κ בשדה קבוע, מכ־88 בנקודת הקיפאון לכ־56 בנקודת הרתיחה.",
          },
        },
        {
          en: "Where the molecules lag behind the field, they take energy from it and turn it into heat. This is the loss in the figure, and it is how a microwave oven warms food. The oven works at 2.45 GHz, well below the peak. The common story that this is a special resonance of water is wrong: the heating works over a wide range of frequencies.",
          he: "היכן שהמולקולות מפגרות אחרי השדה, הן לוקחות ממנו אנרגיה והופכות אותה לחום. זה ההפסד שבאיור, וכך תנור מיקרוגל מחמם אוכל. התנור עובד ב־⁦2.45 GHz⁩, הרבה מתחת לשיא. הסיפור הנפוץ שזו תהודה מיוחדת של מים אינו נכון: החימום עובד בטווח רחב של תדירויות.",
        },
        {
          en: "Heat works against the field in another way. It jostles the molecules and spoils their alignment, so water's value falls from 87.7 at 0 °C to 55.7 at 100 °C.",
          he: "החום פועל נגד השדה בדרך אחרת. הוא מטלטל את המולקולות ומשבש את הסידור שלהן, ולכן הערך של מים יורד מ־87.7 ב־⁦0 °C⁩ ל־55.7 ב־⁦100 °C⁩.",
        },
      ],
    },
    {
      title: { en: "What is the dielectric constant used for?", he: "למה משמש המקדם הדיאלקטרי?" },
      blocks: [
        {
          en: "First of all in capacitors. A higher $\\kappa$ gives the same [[term:capacitance-term|capacitance]] in less space. The small ceramic capacitors on a circuit board are made with materials like barium titanate.",
          he: "קודם כול בקבלים. $\\kappa$ גבוה יותר נותן אותו [[term:capacitance-term|קיבול]] בפחות מקום. הקבלים הקרמיים הקטנים שעל לוח אלקטרוני עשויים מחומרים כמו בריום טיטנאט.",
        },
        {
          en: "In computer chips the problem was a layer of silicon dioxide, with $\\kappa$ of 3.9, that had become too thin to insulate. In 2007 Intel moved to a material based on hafnium with a higher value. The layer could then be thicker and still act as strongly on the transistor.",
          he: "בשבבי מחשב הבעיה הייתה שכבה של צורן דו־חמצני, עם $\\kappa$ של 3.9, שנעשתה דקה מכדי לבודד. ב־2007 עברה אינטל לחומר שמבוסס על הפניום, עם ערך גבוה יותר. כך השכבה יכלה להיות עבה יותר ועדיין להשפיע על הטרנזיסטור באותה מידה.",
        },
        {
          en: "The large value of water helps it to dissolve salt. The pull between two ions that are well apart in water is about 80 times weaker than in empty space, so they part more easily.",
          he: "הערך הגבוה של המים עוזר להם להמיס מלח. המשיכה בין שני יונים שרחוקים מספיק זה מזה חלשה במים פי 80 בערך מאשר בריק, ולכן הם נפרדים ביתר קלות.",
        },
        {
          en: "It also makes water easy to detect. Sensors that measure a capacitance can follow the level of a liquid or the humidity of the air.",
          he: "הוא גם מקל לגלות מים. חיישנים שמודדים קיבול יכולים לעקוב אחרי הגובה של נוזל או אחרי הלחות של האוויר.",
        },
      ],
    },
    {
      title: { en: "Does a high value make a good insulator?", he: "האם ערך גבוה אומר שהמבודד טוב?" },
      blocks: [
        {
          en: "Not necessarily. The dielectric constant says how a material responds to a field. How strong a field it can bear before a spark breaks through is a separate property, the dielectric strength. Teflon has a low $\\kappa$ and a high strength. Strontium titanate has a high $\\kappa$ and a strength much lower than Teflon's. The table gives both.",
          he: "לא בהכרח. המקדם הדיאלקטרי אומר איך חומר מגיב לשדה. כמה חזק השדה שהוא יכול לשאת לפני שניצוץ פורץ דרכו היא תכונה נפרדת, החוזק הדיאלקטרי. לטפלון יש $\\kappa$ נמוך וחוזק גבוה. לסטרונציום טיטנאט יש $\\kappa$ גבוה וחוזק נמוך בהרבה מזה של טפלון. בטבלה מופיעים שניהם.",
        },
        {
          en: "Water, with its 80, is a poor insulator as soon as it contains a little salt.",
          he: "מים, עם ה־80 שלהם, הם מבודד גרוע ברגע שיש בהם מעט מלח.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\kappa = \\varepsilon_r = \\frac{\\varepsilon}{\\varepsilon_0}",
      text: {
        en: "The definition: the permittivity $\\varepsilon$ of the material divided by that of empty space, $\\varepsilon_0$.",
        he: "ההגדרה: הפרמיטיביות $\\varepsilon$ של החומר חלקי הפרמיטיביות של הריק, $\\varepsilon_0$.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    },
    {
      tex: "C = \\kappa\\,C_0",
      text: {
        en: "The capacitance $C$ of a capacitor filled with the material, compared with $C_0$ for the same capacitor when it is empty.",
        he: "הקיבול $C$ של קבל שהחומר ממלא אותו, לעומת $C_0$ של אותו קבל כשהוא ריק.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "E = \\frac{E_0}{\\kappa}",
      text: {
        en: "The field between the plates when the charge on them is kept the same. The material weakens it from $E_0$ to $E$.",
        he: "השדה בין הלוחות כשהמטען שעליהם לא משתנה. החומר מחליש אותו מ־$E_0$ ל־$E$.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    },
    {
      tex: "n \\approx \\sqrt{\\kappa}",
      text: {
        en: "The refractive index $n$ of a clear, non-magnetic material, with $\\kappa$ taken at the frequency of the light and not in a steady field.",
        he: "מקדם השבירה $n$ של חומר שקוף ולא מגנטי, כש־$\\kappa$ נמדד בתדירות של האור ולא בשדה קבוע.",
      },
    },
  ],
  table: {
    title: { en: "Dielectric constants at room temperature", he: "מקדמים דיאלקטריים בטמפרטורת החדר" },
    intro: {
      en: "For steady or slowly changing fields. The last column is the strongest field the material usually bears, in millions of volts per metre. Real samples vary with their purity and the way they were made.",
      he: "לשדות קבועים או כאלה שמשתנים לאט. בעמודה האחרונה מופיע השדה החזק ביותר שהחומר נושא בדרך כלל, במיליוני וולטים למטר. דוגמאות אמיתיות נבדלות זו מזו לפי מידת הטוהר ודרך הייצור.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "κ", he: "κ" },
      { en: "Dielectric strength (MV/m)", he: "חוזק דיאלקטרי (⁦MV/m⁩)" },
    ],
    rows: [
      [{ en: "Empty space", he: "ריק" }, "1", "–"],
      [{ en: "Dry air", he: "אוויר יבש" }, "1.0006", "3"],
      [{ en: "Teflon", he: "טפלון" }, "2.1", "60–173"],
      [{ en: "Paraffin wax", he: "שעוות פרפין" }, "2.3", "11"],
      [{ en: "Polystyrene", he: "פוליסטירן" }, "2.6", "20"],
      [{ en: "Paper", he: "נייר" }, "3.7", "16"],
      [{ en: "Fused quartz", he: "קוורץ מותך" }, "3.8", "8"],
      [{ en: "Glass", he: "זכוכית" }, "4–6", "10–14"],
      [{ en: "Mica", he: "מיקה" }, "6", "118"],
      [{ en: "Silicon", he: "צורן" }, "11.7", "–"],
      [{ en: "Methanol", he: "מתנול" }, "30", "–"],
      [{ en: "Water, 25 °C", he: "מים, ⁦25 °C⁩" }, "78.3", "–"],
      [{ en: "Strontium titanate", he: "סטרונציום טיטנאט" }, "310", "8"],
      [{ en: "Barium titanate", he: "בריום טיטנאט" }, "1,200–10,000", "–"],
    ],
  },
  timeline: [
    {
      year: { en: "1770s", he: "שנות ה־70 של המאה ה־18" },
      title: { en: "Cavendish keeps it to himself", he: "קוונדיש שומר את זה לעצמו" },
      text: {
        en: "[[person:henry-cavendish|Henry Cavendish]] finds that plates of glass, shellac and beeswax hold several times more charge than he had calculated. He does not publish it. Maxwell prints the papers in 1879.",
        he: "[[person:henry-cavendish|הנרי קוונדיש]] מוצא שלוחות של זכוכית, שלק ושעוות דבורים מחזיקים פי כמה יותר מטען ממה שחישב. הוא לא מפרסם את זה. מקסוול מדפיס את הרשימות ב־1879.",
      },
    },
    {
      year: "1837",
      title: { en: "Faraday's spheres", he: "הכדורים של פאראדיי" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] compares two equal capacitors, one filled with air and one with another material, and finds about 2 for shellac and 2.24 for sulphur. He calls such materials dielectrics and the number the specific inductive capacity.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] משווה בין שני קבלים שווים, אחד מלא באוויר ואחד בחומר אחר, ומוצא בערך 2 לשלק ו־2.24 לגופרית. לחומרים כאלה הוא קורא דיאלקטריים, ולמספר הוא קורא הקיבול ההשראתי הסגולי.",
      },
    },
    {
      year: "1912",
      title: { en: "Molecules that turn", he: "מולקולות שמסתובבות" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] proposes that some molecules are permanent dipoles. This explains why the dielectric constant of some substances falls as they are heated.",
        he: "[[person:peter-debye|פטר דבאי]] מציע שיש מולקולות שהן דיפולים קבועים. זה מסביר למה בחומרים מסוימים המקדם הדיאלקטרי יורד כשמחממים אותם.",
      },
    },
    {
      year: { en: "1940s", he: "שנות ה־40 של המאה ה־20" },
      title: { en: "Barium titanate", he: "בריום טיטנאט" },
      text: {
        en: "In the Second World War the search for materials to replace scarce ones in capacitors leads to ceramics of barium titanate, with values above 1,000.",
        he: "במלחמת העולם השנייה מחפשים תחליפים לחומרים נדירים בקבלים, והחיפוש מוביל לחומרים קרמיים מבריום טיטנאט, עם ערכים מעל 1,000.",
      },
    },
    {
      year: "1956",
      title: { en: "Water, measured with care", he: "מים, במדידה קפדנית" },
      text: {
        en: "Cyrus Malmberg and Arthur Maryott at the US National Bureau of Standards measure water from 0 to 100 °C and find 78.30 at 25 °C.",
        he: "סיירוס מלמברג וארתור מריוט מהלשכה הלאומית לתקנים של ארצות הברית מודדים מים מ־⁦0 °C⁩ עד ⁦100 °C⁩, ומוצאים 78.30 ב־⁦25 °C⁩.",
      },
    },
    {
      year: "2007",
      title: { en: "High κ in computer chips", he: "κ גבוה בשבבי מחשב" },
      text: {
        en: "Intel announces transistors with an insulator based on hafnium in place of silicon dioxide.",
        he: "אינטל מכריזה על טרנזיסטורים עם מבודד שמבוסס על הפניום במקום צורן דו־חמצני.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does the dielectric constant have a unit?", he: "האם למקדם הדיאלקטרי יש יחידה?" },
      answer: {
        en: "No. It is one permittivity divided by another, so the units cancel.",
        he: "לא. הוא פרמיטיביות אחת חלקי פרמיטיביות אחרת, והיחידות מצטמצמות.",
      },
    },
    {
      question: { en: "Can it be less than 1?", he: "האם הוא יכול להיות קטן מ־1?" },
      answer: {
        en: "In a steady field, ordinary materials are always above 1. At high frequencies a material can fall below 1: for X-rays, water has a value a tiny bit under 1.",
        he: "בשדה קבוע, בחומרים רגילים הוא תמיד גדול מ־1. בתדירויות גבוהות הוא יכול לרדת מתחת ל־1: לקרני רנטגן יש במים ערך שקטן מ־1 במעט מאוד.",
      },
    },
    {
      question: { en: "What is the dielectric constant of a metal?", he: "מהו המקדם הדיאלקטרי של מתכת?" },
      answer: {
        en: "In a steady field no useful value can be given. The free electrons in a metal move until the field inside is zero, so it acts as if the number were infinitely large.",
        he: "בשדה קבוע אי אפשר לתת ערך מועיל. האלקטרונים החופשיים במתכת זזים עד שהשדה בפנים הוא אפס, ולכן היא מתנהגת כאילו המספר גדול בלי גבול.",
      },
    },
    {
      question: { en: "Why do some books say relative permittivity instead?", he: "למה יש ספרים שכותבים פרמיטיביות יחסית?" },
      answer: {
        en: "Because the older name is ambiguous: some reports used it for the permittivity itself, with units. Standards bodies now advise against it, but it is still in wide use.",
        he: "כי השם הישן לא חד־משמעי: היו שהשתמשו בו לפרמיטיביות עצמה, עם יחידות. גופי תקינה ממליצים היום לא להשתמש בו, אבל הוא עדיין נפוץ מאוד.",
      },
    },
  ],
  related: [
    "permittivity",
    "dielectric-term",
    "capacitance-term",
    "capacitor",
    "electric-dipole",
    "polarization-density",
    "dielectric-breakdown",
    "refractive-index",
    "ferroelectricity",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-4-capacitor-with-a-dielectric",
      label: { en: "A capacitor with a dielectric, with formulas", he: "קבל עם חומר דיאלקטרי, עם נוסחאות" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric",
      label: { en: "Table of dielectric constants and dielectric strengths", he: "טבלה של מקדמים דיאלקטריים ושל חוזק דיאלקטרי" },
      publisher: "OpenStax",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/jres/56/jresv56n1p1_a1b.pdf",
      label: { en: "Malmberg and Maryott, Dielectric Constant of Water from 0° to 100° C", he: "מלמברג ומריוט, המקדם הדיאלקטרי של מים מ־⁦0 °C⁩ עד ⁦100 °C⁩" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.840-7-201712-S!!PDF-E.pdf",
      label: { en: "Recommendation P.840-7, with the formula for water up to 200 GHz", he: "המלצה ⁦P.840-7⁩, עם הנוסחה למים עד ⁦200 GHz⁩" },
      publisher: "International Telecommunication Union",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: { en: "Faraday, Experimental Researches in Electricity, volume 1 (series XI)", he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (סדרה 11)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://archive.org/details/electricalresear00caveuoft",
      label: { en: "The Electrical Researches of Henry Cavendish, edited by Maxwell", he: "מחקרי החשמל של הנרי קוונדיש, בעריכת מקסוול" },
      publisher: "Internet Archive",
    },
    {
      url: "https://arxiv.org/pdf/1205.0179",
      label: { en: "Debye and the dipole theory", he: "דבאי ותאוריית הדיפולים" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Relative_permittivity",
      label: { en: "Relative permittivity, its names and more values", he: "פרמיטיביות יחסית, השמות שלה וערכים נוספים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Barium_titanate",
      label: { en: "Barium titanate and its history", he: "בריום טיטנאט וההיסטוריה שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/High-%CE%BA_dielectric",
      label: { en: "High-κ dielectrics in transistors", he: "מבודדים עם κ גבוה בטרנזיסטורים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Microwave_oven",
      label: { en: "How a microwave oven heats food", he: "איך תנור מיקרוגל מחמם אוכל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capacitive_sensing",
      label: { en: "Sensors that measure a capacitance", he: "חיישנים שמודדים קיבול" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Refractive_index",
      label: { en: "The refractive index, with water for X-rays", he: "מקדם השבירה, עם הערך של מים לקרני רנטגן" },
      publisher: "Wikipedia",
    },
  ],
};
