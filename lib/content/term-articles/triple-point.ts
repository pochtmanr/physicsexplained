import type { TermArticle } from "./types";

export const triplePoint: TermArticle = {
  seo: {
    title: { en: "Triple Point: Where Solid, Liquid and Gas Coexist", he: "הנקודה המשולשת: היכן מוצק, נוזל וגז קיימים יחד" },
    description: {
      en: "The triple point is the one temperature and pressure at which solid, liquid and vapour coexist: 273.16 K and 611.657 Pa for water. Its role in the kelvin.",
      he: "הנקודה המשולשת היא הטמפרטורה והלחץ היחידים שמוצק, נוזל ואדים קיימים בהם יחד: ⁦273.16 K⁩ ו־⁦611.657 Pa⁩ במים. תפקידה בהגדרת הקלווין.",
    },
  },
  definition: [
    {
      en: "The triple point of a substance is the one [[term:temperature|temperature]] and [[term:pressure|pressure]] at which its solid, its liquid and its vapour exist together in balance. For water it is 273.16 K, which is 0.01 °C, and 611.657 Pa, about six thousandths of an atmosphere.",
      he: "הנקודה המשולשת של חומר היא ה[[term:temperature|טמפרטורה]] וה[[term:pressure|לחץ]] היחידים שהמוצק, הנוזל והאדים שלו קיימים בהם יחד בשיווי משקל. במים היא ⁦273.16 K⁩, שהם ⁦0.01 °C⁩, ו־⁦611.657 Pa⁩, בערך שש אלפיות של אטמוספרה.",
    },
    {
      en: "A melting point or a boiling point shifts when the pressure changes. A triple point cannot shift, because nothing is left to choose. Seal pure water in a glass vessel with all the air pumped out, cool it until some of it freezes, and the vessel holds ice, water and vapour. Its temperature is then 273.16 K, in any laboratory, whatever the size of the vessel and however much ice there is.",
      he: "נקודת התכה או נקודת רתיחה זזה כשהלחץ משתנה. נקודה משולשת אינה יכולה לזוז, כי לא נשאר מה לבחור. אטמו מים טהורים בכלי זכוכית שכל האוויר נשאב ממנו, קררו אותו עד שחלק מהמים קופא, ובכלי יש קרח, מים ואדים. הטמפרטורה שלו היא אז ⁦273.16 K⁩, בכל מעבדה, בכל גודל של כלי ובכל כמות של קרח.",
    },
    {
      en: "Such a vessel is called a triple-point cell. The figure shows one beside the map of pressure against temperature around the point. Heat can be added to the cell or taken out.",
      he: "כלי כזה נקרא תא נקודה משולשת. האיור מראה תא כזה לצד מפת הלחץ והטמפרטורה סביב הנקודה. אפשר להוסיף לתא חום או להוציא ממנו.",
    },
    {
      scene: "TriplePointCellScene",
      caption: {
        en: "A triple-point cell and the map around the triple point of water. Add or remove heat. While ice, water and vapour are all present, only the amount of ice changes and the state stays on the point. When one phase is used up, the state leaves along a line.",
        he: "תא נקודה משולשת והמפה סביב הנקודה המשולשת של מים. הוסיפו חום או הוציאו אותו. כל עוד יש בתא קרח, מים ואדים, רק כמות הקרח משתנה והמצב נשאר על הנקודה. כשאחת הפאזות נגמרת, המצב עוזב אותה לאורך קו.",
      },
    },
    {
      en: "Adding 20 kJ to the half kilogram in the cell melts 60 g of ice and changes nothing else: the temperature stays at 273.16 K and the pressure at 612 Pa. Only when the last ice has gone does the water start to warm, and the pressure then climbs along the line between liquid and vapour.",
      he: "הוספה של ⁦20 kJ⁩ לחצי הקילוגרם שבתא מתיכה ⁦60 g⁩ של קרח ואינה משנה שום דבר אחר: הטמפרטורה נשארת ⁦273.16 K⁩ והלחץ ⁦612 Pa⁩. רק כשהקרח האחרון נעלם המים מתחילים להתחמם, ואז הלחץ עולה לאורך הקו שבין הנוזל לאדים.",
    },
  ],
  sections: [
    {
      title: { en: "Why it is a single point", he: "למה זו נקודה אחת" },
      blocks: [
        {
          en: "On a [[term:phase-diagram|phase diagram]] each pair of phases is in balance along a line: ice with water on the melting curve, water with vapour on the [[term:vapour-pressure|vapour-pressure]] curve, ice with vapour on the sublimation curve. All three are in balance only where the three lines cross, and three lines of this kind cross at one point.",
          he: "ב[[term:phase-diagram|דיאגרמת פאזות]] כל זוג פאזות נמצא בשיווי משקל לאורך קו: קרח עם מים על עקומת ההתכה, מים עם אדים על עקומת [[term:vapour-pressure|לחץ האדים]], קרח עם אדים על עקומת ההמראה. שלושתם נמצאים בשיווי משקל רק במקום ששלושת הקווים נחתכים בו, ושלושה קווים כאלה נחתכים בנקודה אחת.",
        },
        {
          scene: "PhaseDiagramScene",
          caption: {
            en: "The triple point on the phase diagram of water and of carbon dioxide. It is where the three lines meet. Below its pressure there is no liquid at any temperature. Switch to carbon dioxide and compare the pressure of its triple point with one atmosphere.",
            he: "הנקודה המשולשת בדיאגרמת הפאזות של מים ושל פחמן דו־חמצני. זה המקום ששלושת הקווים נפגשים בו. מתחת ללחץ שלה אין נוזל בשום טמפרטורה. עברו לפחמן דו־חמצני והשוו את הלחץ של הנקודה המשולשת שלו לאטמוספרה אחת.",
          },
        },
        {
          en: "[[person:josiah-willard-gibbs|Gibbs's]] phase rule says the same in numbers. For a pure substance with $P$ phases present, $F = 3 - P$ quantities can still be chosen. With one phase both temperature and pressure are free. With two, choosing one fixes the other. With three, $F = 0$.",
          he: "כלל הפאזות של [[person:josiah-willard-gibbs|גיבס]] אומר אותו דבר במספרים. בחומר טהור שיש בו $P$ פאזות אפשר עוד לבחור $F = 3 - P$ גדלים. בפאזה אחת גם הטמפרטורה וגם הלחץ חופשיים. בשתיים, בחירה של אחד קובעת את השני. בשלוש, $F = 0$.",
        },
        {
          en: "The triple point is also the lowest pressure at which the liquid can exist. Below 611.657 Pa ice turns straight into vapour. Carbon dioxide has its triple point at 216.58 K and 5.185 bar, above atmospheric pressure, which is why dry ice in a room sublimes and never melts.",
          he: "הנקודה המשולשת היא גם הלחץ הנמוך ביותר שהנוזל יכול להתקיים בו. מתחת ל־⁦611.657 Pa⁩ קרח הופך ישר לאדים. הנקודה המשולשת של פחמן דו־חמצני נמצאת ב־⁦216.58 K⁩ וב־⁦5.185 bar⁩, מעל הלחץ האטמוספרי, ולכן קרח יבש בחדר ממריא ולעולם אינו נעשה נוזל.",
        },
      ],
    },
    {
      title: { en: "The point that defined the kelvin", he: "הנקודה שהגדירה את הקלווין" },
      blocks: [
        {
          en: "A temperature scale needs a fixed point that every laboratory can reproduce. For two centuries that was the melting point of ice. By the 1940s the triple point of water was known to be better: it could be reproduced to about 0.0001 °C, ten times better than the ice point. In 1948 the General Conference on Weights and Measures set it at exactly 0.01 °C.",
          he: "סולם טמפרטורה צריך נקודה קבועה שכל מעבדה יכולה לשחזר. במשך מאתיים שנה זו הייתה נקודת ההתכה של קרח. בשנות ה־40 של המאה ה־20 כבר ידעו שהנקודה המשולשת של מים טובה יותר: אפשר היה לשחזר אותה בדיוק של ⁦0.0001 °C⁩ בערך, פי עשרה טוב יותר מנקודת הקרח. ב־1948 קבעה אותה הוועידה הכללית למידות ולמשקלות ב־⁦0.01 °C⁩ בדיוק.",
        },
        {
          en: "In 1954 the conference went further and defined the whole [[term:kelvin-scale|thermodynamic scale]] by it, \"assigning to it the temperature 273.16 degrees Kelvin, exactly\". From 1967 the unit itself, renamed the kelvin, was the fraction 1/273.16 of that temperature. In 2005 the water was specified too: Vienna Standard Mean Ocean Water, because water with a different mix of isotopes has a slightly different triple point.",
          he: "ב־1954 הלכה הוועידה צעד נוסף והגדירה בעזרתה את כל [[term:kelvin-scale|הסולם התרמודינמי]], כש״ייחסה לה את הטמפרטורה 273.16 מעלות קלווין, בדיוק״. מ־1967 היחידה עצמה, שקיבלה את השם קלווין, הייתה השבר ⁦1/273.16⁩ מהטמפרטורה הזאת. ב־2005 הוגדרו גם המים: מי אוקיינוס ממוצעים תקניים של וינה (VSMOW), כי למים עם תערובת אחרת של איזוטופים יש נקודה משולשת מעט שונה.",
        },
        {
          en: "On 20 May 2019 the definition changed. The kelvin is now fixed by an exact value of the [[term:boltzmann-constant|Boltzmann constant]], and the triple point of water is a quantity to be measured, like any other. It is 273.1600 K, to within about 0.0001 K. Triple-point cells are still the working standard with which thermometers are calibrated.",
          he: "ב־20 במאי 2019 השתנתה ההגדרה. הקלווין נקבע עכשיו לפי ערך מדויק של [[term:boltzmann-constant|קבוע בולצמן]], והנקודה המשולשת של מים היא גודל שמודדים, כמו כל גודל אחר. היא ⁦273.1600 K⁩, בדיוק של ⁦0.0001 K⁩ בערך. תאי נקודה משולשת הם עדיין התקן המעשי שמכיילים בו מדי־חום.",
        },
      ],
    },
    {
      title: { en: "Why 0.01 °C and not zero", he: "למה ⁦0.01 °C⁩ ולא אפס" },
      blocks: [
        {
          en: "Zero on the Celsius scale was the melting point of ice at one atmosphere, in water open to the air. The triple point differs in both respects. Its pressure is 611.657 Pa, not 101 325 Pa, and the melting line of water falls by one kelvin for every 13.5 MPa, so the lower pressure raises the melting point by 0.0075 K. And the cell holds no air. Air dissolved in the water of an ordinary ice bath lowers its freezing point by about a further 0.0025 K.",
          he: "האפס בסולם צלזיוס היה נקודת ההתכה של קרח באטמוספרה אחת, במים פתוחים לאוויר. הנקודה המשולשת שונה בשני הדברים. הלחץ שלה הוא ⁦611.657 Pa⁩ ולא ⁦101 325 Pa⁩, וקו ההתכה של מים יורד בקלווין אחד לכל ⁦13.5 MPa⁩, ולכן הלחץ הנמוך מעלה את נקודת ההתכה ב־⁦0.0075 K⁩. ובתא גם אין אוויר. אוויר שמומס במים של אמבט קרח רגיל מוריד את נקודת הקיפאון שלהם בעוד ⁦0.0025 K⁩ בערך.",
        },
        {
          en: "The two together make 0.01 K. The number 273.16 was chosen in 1954 so that the new degree would be the same size as the old one, with [[term:absolute-zero|absolute zero]] at −273.15 °C.",
          he: "שני הדברים יחד נותנים ⁦0.01 K⁩. המספר 273.16 נבחר ב־1954 כדי שהמעלה החדשה תהיה בגודל של הישנה, עם [[term:absolute-zero|האפס המוחלט]] ב־⁦−273.15 °C⁩.",
        },
      ],
    },
    {
      title: { en: "Inside a triple-point cell", he: "בתוך תא נקודה משולשת" },
      blocks: [
        {
          en: "A cell is a sealed cylinder of glass with a narrow tube, the well, running down its axis for the [[term:thermometer|thermometer]]. Very pure water is distilled into it, and the cell is pumped until the water boils and carries the dissolved gases away. Then it is sealed. Inside there is water and its own vapour, and nothing else.",
          he: "התא הוא גליל זכוכית אטום, ולאורך הציר שלו עובר צינור צר, הבאר, שנועד ל[[term:thermometer|מד־החום]]. מזקקים לתוכו מים טהורים מאוד, ושואבים את התא עד שהמים רותחים וסוחפים החוצה את הגזים המומסים. אחר כך אוטמים אותו. בפנים יש מים והאדים שלהם, ושום דבר אחר.",
        },
        {
          en: "To use it, a mantle of ice is frozen in the water around the well. One way is to [[term:supercooling|supercool]] the whole cell by a few degrees and shake it. The thermometer in the well is then surrounded by ice, water and vapour in balance. A well-made cell holds its temperature for a day or more, and good cells agree with each other to within about 0.1 mK, a ten-thousandth of a kelvin.",
          he: "כדי להשתמש בו מקפיאים מעטה של קרח במים שסביב הבאר. דרך אחת היא להביא את כל התא ל[[term:supercooling|קירור יתר]] של כמה מעלות ולנער אותו. מד־החום שבבאר מוקף אז בקרח, במים ובאדים שנמצאים בשיווי משקל. תא עשוי היטב שומר על הטמפרטורה שלו יום או יותר, ותאים טובים מסכימים ביניהם עד ⁦0.1 mK⁩ בערך, עשירית של אלפית הקלווין.",
        },
        {
          en: "What can go wrong is known and small. Impurities and leftover gas both lower the temperature, so the cell that reads highest is the best. The isotopes matter as well: ten parts per million less of heavy hydrogen lowers the triple point by 40 millionths of a kelvin.",
          he: "מה שעלול להשתבש ידוע וקטן. זיהומים ושאריות גז מורידים שניהם את הטמפרטורה, ולכן התא שמראה את הערך הגבוה ביותר הוא הטוב ביותר. גם האיזוטופים חשובים: עשרה חלקים למיליון פחות של מימן כבד מורידים את הנקודה המשולשת ב־40 מיליוניות הקלווין.",
        },
      ],
    },
    {
      title: { en: "Other substances, other triple points", he: "חומרים אחרים, נקודות משולשות אחרות" },
      blocks: [
        {
          en: "Every substance that has a solid, a liquid and a vapour in balance has a triple point, and several serve as fixed points of the practical temperature scale, ITS-90: hydrogen at 13.8033 K, neon at 24.5561 K, oxygen at 54.3584 K, argon at 83.8058 K and mercury at 234.3156 K, with water above them.",
          he: "לכל חומר שיש לו מוצק, נוזל ואדים בשיווי משקל יש נקודה משולשת, וכמה מהן משמשות נקודות קבועות של סולם הטמפרטורה המעשי, ⁦ITS-90⁩: מימן ב־⁦13.8033 K⁩, ניאון ב־⁦24.5561 K⁩, חמצן ב־⁦54.3584 K⁩, ארגון ב־⁦83.8058 K⁩ וכספית ב־⁦234.3156 K⁩, ומעליהם מים.",
        },
        {
          en: "Helium is the exception. Its liquid does not freeze at low pressure however cold it is, so its solid and its vapour never meet and it has no triple point of the ordinary kind. And a substance with several solid forms has several triple points. Ordinary ice, ice III and liquid water exist together at 209.9 MPa and 251 K.",
          he: "הליום הוא החריג. הנוזל שלו אינו קופא בלחץ נמוך, קר ככל שיהיה, ולכן המוצק והאדים שלו לעולם אינם נפגשים ואין לו נקודה משולשת מהסוג הרגיל. ולחומר שיש לו כמה צורות מוצקות יש כמה נקודות משולשות. קרח רגיל, קרח III ומים נוזליים קיימים יחד ב־⁦209.9 MPa⁩ ו־⁦251 K⁩.",
        },
        {
          en: "The triple point of water has even been used as a map datum. For the Mariner 9 mission, zero altitude on Mars was defined as the level where the air pressure equals the pressure of water's triple point. The mean pressure at the surface of Mars is 636 Pa, close to that border, which is why liquid water is at best barely possible there.",
          he: "הנקודה המשולשת של מים שימשה אפילו נקודת ייחוס במפות. במשימת מרינר 9 הוגדר גובה אפס במאדים כמפלס שבו לחץ האוויר שווה ללחץ של הנקודה המשולשת של מים. הלחץ הממוצע על פני מאדים הוא ⁦636 Pa⁩, קרוב לגבול הזה, ולכן מים נוזליים אפשריים שם בקושי, אם בכלל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_{\\text{tp}} = 273.16\\ \\text{K} = 0.01\\ ^\\circ\\text{C}, \\qquad P_{\\text{tp}} = 611.657\\ \\text{Pa}",
      text: {
        en: "The triple point of water. Until 2019 the temperature was exact by definition; now it is measured, and agrees to within about 0.0001 K.",
        he: "הנקודה המשולשת של מים. עד 2019 הטמפרטורה הייתה מדויקת לפי ההגדרה; עכשיו היא נמדדת, ומתאימה עד ⁦0.0001 K⁩ בערך.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "F = 3 - P",
      text: {
        en: "Gibbs's phase rule for a pure substance. With P = 3 phases present, F = 0: neither temperature nor pressure can be changed.",
        he: "כלל הפאזות של גיבס לחומר טהור. כשיש ⁦P = 3⁩ פאזות, ⁦F = 0⁩: אי אפשר לשנות לא את הטמפרטורה ולא את הלחץ.",
      },
    },
    {
      tex: "1\\ \\text{K} = \\frac{T_{\\text{tp}}}{273.16}",
      text: {
        en: "The definition of the kelvin from 1967 to 2019: a fixed fraction of the temperature of the triple point of water.",
        he: "הגדרת הקלווין מ־1967 עד 2019: שבר קבוע מהטמפרטורה של הנקודה המשולשת של מים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "L_s = L_f + L_v",
      text: {
        en: "At the triple point the latent heat of sublimation equals the latent heats of fusion and of vaporisation added together. For water: 334 + 2501 = 2835 kJ/kg.",
        he: "בנקודה המשולשת החום הכמוס של ההמראה שווה לסכום של החום הכמוס של ההתכה והחום הכמוס של האידוי. במים: ⁦334 + 2501 = 2835 kJ/kg⁩.",
      },
    },
  ],
  table: {
    title: { en: "Triple points of some substances", he: "הנקודות המשולשות של כמה חומרים" },
    intro: {
      en: "The point at which solid, liquid and vapour are in balance. Those of hydrogen, neon, oxygen, argon, mercury and water are fixed points of the temperature scale ITS-90.",
      he: "הנקודה שמוצק, נוזל ואדים נמצאים בה בשיווי משקל. הנקודות של מימן, ניאון, חמצן, ארגון, כספית ומים הן נקודות קבועות של סולם הטמפרטורה ⁦ITS-90⁩.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Pressure", he: "לחץ" },
    ],
    rows: [
      [{ en: "Hydrogen", he: "מימן" }, "13.8033 K", "7.04 kPa"],
      [{ en: "Neon", he: "ניאון" }, "24.5561 K", "43.33 kPa"],
      [{ en: "Oxygen", he: "חמצן" }, "54.3584 K", "0.1463 kPa"],
      [{ en: "Nitrogen", he: "חנקן" }, "63.18 K", "12.6 kPa"],
      [{ en: "Argon", he: "ארגון" }, "83.8058 K", "68.9 kPa"],
      [{ en: "Methane", he: "מתאן" }, "90.68 K", "11.7 kPa"],
      [{ en: "Ammonia", he: "אמוניה" }, "195.40 K", "6.06 kPa"],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "216.58 K", "518.5 kPa"],
      [{ en: "Mercury", he: "כספית" }, "234.3156 K", "0.000165 Pa"],
      [{ en: "Water", he: "מים" }, "273.16 K", "0.611657 kPa"],
      [{ en: "Iodine", he: "יוד" }, "386.65 K", "12.07 kPa"],
    ],
  },
  timeline: [
    {
      year: "1871",
      title: { en: "The name", he: "השם" },
      text: {
        en: "James Thomson, an engineer and the brother of [[person:lord-kelvin|Lord Kelvin]], draws the three curves for water and calls their meeting place *the triple point*.",
        he: "ג׳יימס תומסון, מהנדס ואחיו של [[person:lord-kelvin|לורד קלווין]], משרטט את שלוש העקומות של מים וקורא למקום המפגש שלהן *הנקודה המשולשת*.",
      },
    },
    {
      year: "1875–1878",
      title: { en: "The phase rule", he: "כלל הפאזות" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] shows why three phases of a pure substance can exist together only at a single temperature and pressure.",
        he: "[[person:josiah-willard-gibbs|ג׳וזיה וילארד גיבס]] מראה למה שלוש פאזות של חומר טהור יכולות להתקיים יחד רק בטמפרטורה אחת ובלחץ אחד.",
      },
    },
    {
      year: "1948",
      title: { en: "Exactly 0.01 °C", he: "⁦0.01 °C⁩ בדיוק" },
      text: {
        en: "The General Conference on Weights and Measures takes the triple point of water, not the melting point of ice, as the fixed point of the Celsius scale.",
        he: "הוועידה הכללית למידות ולמשקלות בוחרת בנקודה המשולשת של מים, ולא בנקודת ההתכה של קרח, כנקודה הקבועה של סולם צלזיוס.",
      },
    },
    {
      year: "1954",
      title: { en: "Exactly 273.16", he: "273.16 בדיוק" },
      text: {
        en: "The conference defines the thermodynamic temperature scale by the triple point of water alone, at 273.16 degrees.",
        he: "הוועידה מגדירה את סולם הטמפרטורה התרמודינמי בעזרת הנקודה המשולשת של מים בלבד, ב־273.16 מעלות.",
      },
    },
    {
      year: "1967",
      title: { en: "The kelvin", he: "הקלווין" },
      text: {
        en: "The unit is renamed the kelvin and defined as 1/273.16 of the temperature of the triple point of water.",
        he: "היחידה מקבלת את השם קלווין ומוגדרת כ־⁦1/273.16⁩ מהטמפרטורה של הנקודה המשולשת של מים.",
      },
    },
    {
      year: "2019",
      title: { en: "A measured quantity again", he: "שוב גודל שמודדים" },
      text: {
        en: "From 20 May the kelvin is defined by the Boltzmann constant. The triple point of water becomes 273.1600 K with an uncertainty of about 0.0001 K.",
        he: "מ־20 במאי הקלווין מוגדר בעזרת קבוע בולצמן. הנקודה המשולשת של מים נעשית ⁦273.1600 K⁩, עם אי־ודאות של ⁦0.0001 K⁩ בערך.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the triple point of water?", he: "מהי הנקודה המשולשת של מים?" },
      answer: {
        en: "273.16 K, or 0.01 °C, at a pressure of 611.657 Pa. Only there can ice, liquid water and water vapour all exist together in balance.",
        he: "⁦273.16 K⁩, או ⁦0.01 °C⁩, בלחץ של ⁦611.657 Pa⁩. רק שם יכולים קרח, מים נוזליים ואדי מים להתקיים יחד בשיווי משקל.",
      },
    },
    {
      question: { en: "Is the triple point the same as the freezing point?", he: "האם הנקודה המשולשת היא נקודת הקיפאון?" },
      answer: {
        en: "No. The freezing point of water at one atmosphere is 0 °C. The triple point is 0.01 °C and lies at a pressure about 166 times lower.",
        he: "לא. נקודת הקיפאון של מים באטמוספרה אחת היא ⁦0 °C⁩. הנקודה המשולשת היא ⁦0.01 °C⁩, ונמצאת בלחץ נמוך בערך פי 166.",
      },
    },
    {
      question: { en: "Can water boil and freeze at the same time?", he: "האם מים יכולים לרתוח ולקפוא באותו זמן?" },
      answer: {
        en: "Yes, at the triple point. Pump the air from above cold water and it boils; the boiling cools it until ice forms, and for a while ice, boiling water and vapour are all there together.",
        he: "כן, בנקודה המשולשת. שאבו את האוויר שמעל מים קרים והם רותחים; הרתיחה מקררת אותם עד שנוצר קרח, ובמשך זמן מה קרח, מים רותחים ואדים נמצאים שם יחד.",
      },
    },
    {
      question: { en: "Why was the triple point of water used to define the kelvin?", he: "למה השתמשו בנקודה המשולשת של מים כדי להגדיר את הקלווין?" },
      answer: {
        en: "Because it is one sharply fixed state that any laboratory can make with pure water in a sealed cell, and it could be reproduced ten times better than the melting point of ice.",
        he: "כי זהו מצב אחד שמוגדר בחדות, שכל מעבדה יכולה ליצור ממים טהורים בתא אטום, ואפשר היה לשחזר אותו פי עשרה טוב יותר מנקודת ההתכה של קרח.",
      },
    },
    {
      question: { en: "Does every substance have a triple point?", he: "האם לכל חומר יש נקודה משולשת?" },
      answer: {
        en: "Nearly every one. Helium does not have an ordinary one, because its liquid does not freeze unless it is squeezed, so solid and vapour never meet.",
        he: "כמעט לכל אחד. להליום אין נקודה משולשת רגילה, כי הנוזל שלו אינו קופא אלא אם דוחסים אותו, ולכן המוצק והאדים אינם נפגשים לעולם.",
      },
    },
  ],
  related: [
    "phase-diagram",
    "phase",
    "phase-transition",
    "critical-point",
    "kelvin-scale",
    "vapour-pressure",
    "boltzmann-constant",
    "latent-heat-of-fusion",
    "thermometer",
    "absolute-zero",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Triple_point",
      label: { en: "Triple point: water, other substances, cells, James Thomson and Mariner 9", he: "הנקודה המשולשת: מים, חומרים אחרים, תאים, ג׳יימס תומסון ומרינר 9" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/10-1954/resolution-3",
      label: { en: "The resolution of 1954 that set the triple point of water at 273.16 degrees", he: "ההחלטה מ־1954 שקבעה את הנקודה המשולשת של מים ב־273.16 מעלות" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kelvin",
      label: { en: "The kelvin: the decisions of 1948, 1954, 1967, 2005 and 2019", he: "הקלווין: ההחלטות של 1948, 1954, 1967, 2005 ו־2019" },
      publisher: "Wikipedia",
    },
    {
      url: "https://fluke.com/en-ie/learn/blog/temperature-calibration/improving-triple-point-of-water-accuracy",
      label: { en: "How triple-point cells are made and frozen, and how well they agree", he: "איך עושים ומקפיאים תאי נקודה משולשת, וכמה הם מסכימים ביניהם" },
      publisher: "Fluke Calibration",
    },
    {
      url: "https://en.wikipedia.org/wiki/Phase_rule",
      label: { en: "Gibbs's phase rule", he: "כלל הפאזות של גיבס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
      label: { en: "Mars fact sheet: surface pressure", he: "דף נתונים על מאדים: הלחץ על פני השטח" },
      publisher: "NASA",
    },
  ],
};
