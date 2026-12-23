import type { TermArticle } from "./types";

export const antennaGain: TermArticle = {
  seo: {
    title: {
      en: "Antenna Gain Explained: dBi, dBd, Formula and Examples",
      he: "הגבר אנטנה: ⁦dBi⁩, ‏⁦dBd⁩, נוסחה ודוגמאות",
    },
    description: {
      en: "Antenna gain tells how much stronger a signal is in the best direction than from an antenna that radiates evenly. See dBi, beamwidth and dish size.",
      he: "הגבר אנטנה אומר פי כמה האות חזק בכיוון הטוב ביותר מאשר באנטנה שקורנת באופן אחיד. ראו ⁦dBi⁩, רוחב אלומה והקשר לגודל הצלחת.",
    },
  },
  definition: [
    {
      en: "Antenna gain is the number of times stronger an antenna's signal is in one direction than the signal of an ideal antenna that gets the same [[term:power|power]] and spreads it evenly. When no direction is named, the strongest one is meant. The same number holds for receiving.",
      he: "הגבר אנטנה הוא היחס בין עוצמת האות של אנטנה בכיוון אחד לעוצמת האות של אנטנה אידיאלית, שמקבלת את אותו [[term:power|הספק]] ומפזרת אותו באופן אחיד. כשלא מציינים כיוון, הכוונה לכיוון החזק ביותר. אותו מספר תקף גם לקליטה.",
    },
    {
      en: "The name misleads. An antenna has no power supply and amplifies nothing. It works like the reflector of a torch, which makes a bright spot ahead by leaving the room behind it dark. What one direction gains, the others lose.",
      he: "השם מטעה. לאנטנה אין מקור כוח והיא לא מגבירה דבר. היא פועלת כמו המחזיר של פנס, שיוצר כתם בהיר מלפנים על ידי כך שהוא משאיר את החדר מאחוריו חשוך. מה שכיוון אחד מרוויח, האחרים מפסידים.",
    },
    {
      en: "Gain is usually given in decibels, a scale on which every 10 means ten times the power and every 3 means about twice. In the figure below the transmitter power is fixed. Only the shape of the beam changes.",
      he: "את ההגבר נותנים בדרך כלל בדציבלים, סקלה שבה כל 10 הם הספק גדול פי עשרה וכל 3 הם בערך פי שניים. באיור שלמטה הספק המשדר קבוע. רק הצורה של האלומה משתנה.",
    },
    {
      scene: "BeamGainScene",
      caption: {
        en: "More gain means a longer reach and a narrower beam. The signal is equally strong everywhere on the solid outline and on the dashed circle of an antenna that radiates evenly. Move the receiver off the axis and a strong beam soon misses it.",
        he: "הגבר גדול יותר פירושו טווח ארוך יותר ואלומה צרה יותר. האות חזק באותה מידה בכל מקום על קו המתאר הרציף ועל המעגל המקווקו של אנטנה שקורנת באופן אחיד. הזיזו את המקלט מהציר, ואלומה חזקה תחמיץ אותו מהר.",
      },
    },
    {
      en: "The reach grows with the square root of the gain, because the signal weakens by the [[term:inverse-square-law|inverse-square law]]. A gain of 20 dBi, a hundred times, carries the same signal ten times as far.",
      he: "הטווח גדל עם השורש הריבועי של ההגבר, כי האות נחלש לפי [[term:inverse-square-law|חוק הריבוע ההפוך]]. הגבר של ⁦20 dBi⁩, כלומר פי מאה, מביא את אותו אות למרחק גדול פי עשרה.",
    },
  ],
  sections: [
    {
      title: { en: "dBi, dBd and what is left out", he: "⁦dBi⁩, ‏⁦dBd⁩ ומה שלא נאמר" },
      blocks: [
        {
          en: "A decibel compares two things, so a gain is meaningless until you know what it is compared with. **dBi** compares with an *isotropic* antenna, one that radiates equally in every direction. No such antenna can be built, but it is easy to calculate with. **dBd** compares with a half-wave dipole, a straight wire half a wavelength long, which can be built and measured.",
          he: "דציבל משווה בין שני דברים, ולכן להגבר אין משמעות עד שיודעים למה משווים אותו. **⁦dBi⁩** משווה לאנטנה *איזוטרופית*, שקורנת באופן שווה לכל כיוון. אי אפשר לבנות אנטנה כזאת, אבל קל לחשב איתה. **⁦dBd⁩** משווה לדיפול חצי גל, חוט ישר באורך של חצי אורך גל, שאותו אפשר לבנות ולמדוד.",
        },
        {
          en: "The dipole itself has a gain of 2.15 dBi, so the two scales differ by that amount: 10 dBi is 7.85 dBd. A data sheet that says only “dB” leaves you guessing, and the larger number looks better in an advertisement.",
          he: "לדיפול עצמו יש הגבר של ⁦2.15 dBi⁩, וזה ההפרש בין שתי הסקלות: ⁦10 dBi⁩ הם ⁦7.85 dBd⁩. דף נתונים שכתוב בו רק ״⁦dB⁩״ משאיר אתכם לנחש, והמספר הגדול יותר נראה טוב יותר בפרסומת.",
        },
        { heading: { en: "Gain and directivity", he: "הגבר וכיווניות" } },
        {
          en: "*Directivity* describes only the shape of the beam. Gain also counts the power that turns into heat in the antenna itself: gain is directivity times efficiency. That is how the antenna of a phone can have a gain *below* 0 dBi. It is small, it is squeezed in beside metal and a hand, and more of the power is lost than the shape wins back. Planners of mobile networks assume about −3 dBi, half the signal of the ideal antenna.",
          he: "*כיווניות* מתארת רק את הצורה של האלומה. ההגבר מביא בחשבון גם את ההספק שהופך לחום באנטנה עצמה: הגבר הוא כיווניות כפול יעילות. כך יכול להיות לאנטנה של טלפון הגבר *מתחת* ל־⁦0 dBi⁩. היא קטנה, דחוסה ליד מתכת ויד, ומאבדת יותר הספק ממה שהצורה מחזירה. מתכנני רשתות סלולריות מניחים בערך ⁦−3 dBi⁩, חצי מהאות של האנטנה האידיאלית.",
        },
      ],
    },
    {
      title: { en: "Gain is area measured in wavelengths", he: "הגבר הוא שטח שנמדד באורכי גל" },
      blocks: [
        {
          en: "A receiving antenna behaves as if it caught all the power that falls on a certain area, its *effective area*. Gain and effective area are the same thing in two forms: $G = 4\\pi A/\\lambda^2$. To get a high gain, an antenna must be many wavelengths across.",
          he: "אנטנה קולטת מתנהגת כאילו היא לוכדת את כל ההספק שנופל על שטח מסוים, *השטח האפקטיבי* שלה. הגבר ושטח אפקטיבי הם אותו דבר בשתי צורות: $G = 4\\pi A/\\lambda^2$. כדי להגיע להגבר גבוה, רוחב האנטנה צריך להיות אורכי גל רבים.",
        },
        {
          scene: "DishGainScene",
          caption: {
            en: "The gain of a dish grows with its size and with the frequency. Twice the diameter or twice the frequency adds 6 dB and halves the width of the beam. The area that collects the signal depends on the dish alone.",
            he: "ההגבר של צלחת גדל עם הגודל שלה ועם התדירות. קוטר כפול או תדירות כפולה מוסיפים ⁦6 dB⁩ ומקטינים את רוחב האלומה לחצי. השטח שאוסף את האות תלוי רק בצלחת.",
          },
        },
        {
          en: "This is also why a high frequency needs a dish where a low one is content with a wire. A dipole for 100 MHz has an effective area of about 1.2 m², and a dipole for 10 GHz has ten thousand times less. A dish keeps its area as the frequency rises, so its gain climbs.",
          he: "לכן גם תדירות גבוהה צריכה צלחת, בעוד שתדירות נמוכה מסתפקת בחוט. לדיפול של ⁦100 MHz⁩ יש שטח אפקטיבי של ⁦1.2 m²⁩ בערך, ולדיפול של ⁦10 GHz⁩ שטח קטן פי עשרת אלפים. צלחת שומרת על השטח שלה כשהתדירות עולה, ולכן ההגבר שלה עולה.",
        },
        {
          picture: 0,
          size: [1600, 1516],
          works: "DishGainScene",
          caption: {
            en: "The 70-metre antenna of NASA's Deep Space Network near Canberra. The small white mirror above the dish sends the waves down to the receiver at its centre. At 8.4 GHz its gain is about 74 dBi, 25 million times. Photo: NASA, public domain.",
            he: "האנטנה בקוטר 70 מטר של רשת החלל העמוק של נאס״א, ליד קנברה. המראה הלבנה הקטנה שמעל הצלחת שולחת את הגלים למטה, אל המקלט שבמרכזה. ב־⁦8.4 GHz⁩ ההגבר שלה הוא בערך ⁦74 dBi⁩, פי 25 מיליון. צילום: ⁦NASA⁩, נחלת הכלל.",
          },
        },
      ],
    },
    {
      title: { en: "What gain can do: a call from Voyager", he: "מה הגבר יכול לעשות: שיחה מוויאג׳ר" },
      blocks: [
        {
          en: "In January 1996 Voyager 2 was 48.6 times as far from Earth as the Sun is, and it was transmitting with 12 watts, the power of a household LED lamp. Its 3.7-metre dish has a gain of 48.2 dBi, and the 70-metre dish on Earth added about 74. Together they made the signal more than a million million times stronger than two isotropic antennas would have.",
          he: "בינואר 1996 הייתה וויאג׳ר 2 רחוקה מכדור הארץ פי 48.6 מהמרחק אל השמש, ושידרה ב־12 ואט, ההספק של נורת לד ביתית. לצלחת שלה, בקוטר 3.7 מטר, יש הגבר של ⁦48.2 dBi⁩, והצלחת של 70 מטר בכדור הארץ הוסיפה בערך 74. יחד הן חיזקו את האות יותר מפי טריליון לעומת שתי אנטנות איזוטרופיות.",
        },
        {
          en: "Even so, only about 3 × 10⁻¹⁸ watts arrived. That was enough, because the receiver was cooled and the data came slowly, at 160 bits per second. The price of such gain is aim. Voyager's beam is half a degree wide, about the size of the full Moon, and it has to stay on Earth all the time.",
          he: "ובכל זאת הגיעו רק בערך ⁦3 × 10⁻¹⁸⁩ ואט. זה הספיק, כי המקלט היה מקורר והנתונים הגיעו לאט, 160 סיביות בשנייה. המחיר של הגבר כזה הוא הכיוון. רוחב האלומה של וויאג׳ר הוא חצי מעלה, בערך כמו הירח המלא, והיא צריכה להישאר על כדור הארץ כל הזמן.",
        },
        {
          en: "So more gain is not always better. A phone has no idea where the mast is, and a ship rolls. They need a wide beam, and a wide beam means low gain. The [[term:radiation-pattern|radiation pattern]] shows how the power is shared among all directions.",
          he: "לכן הגבר גדול יותר לא תמיד טוב יותר. טלפון לא יודע איפה נמצאת האנטנה הסלולרית, וספינה מיטלטלת. הם צריכים אלומה רחבה, ואלומה רחבה פירושה הגבר נמוך. [[term:radiation-pattern|תבנית הקרינה]] מראה איך ההספק מתחלק בין כל הכיוונים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "G_{\\text{dBi}} = 10\\,\\log_{10} G, \\qquad G_{\\text{dBd}} = G_{\\text{dBi}} - 2.15",
      text: {
        en: "From a plain ratio G to decibels, and from the isotropic reference to the dipole.",
        he: "מיחס פשוט G לדציבלים, ומההשוואה לאנטנה איזוטרופית להשוואה לדיפול.",
      },
    },
    {
      tex: "G = \\eta\\,D",
      text: {
        en: "Gain is directivity D times efficiency η, the share of the power that leaves as radio waves and not as heat.",
        he: "הגבר הוא כיווניות D כפול יעילות η, החלק מההספק שיוצא כגלי רדיו ולא כחום.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
    },
    {
      tex: "G = \\frac{4\\pi A_{\\text{eff}}}{\\lambda^2} = \\eta_a\\left(\\frac{\\pi d}{\\lambda}\\right)^{2}",
      text: {
        en: "Gain from the effective area A and the wavelength λ. The second form is for a round dish of diameter d. Its aperture efficiency is usually 0.55 to 0.70.",
        he: "הגבר מתוך השטח האפקטיבי A ואורך הגל λ. הצורה השנייה היא לצלחת עגולה בקוטר d. יעילות הפתח שלה היא בדרך כלל 0.55 עד 0.70.",
      },
    },
    {
      tex: "\\theta \\approx 70^\\circ\\,\\frac{\\lambda}{d}",
      text: {
        en: "Estimate of the beamwidth of a dish: the angle between the directions in which the power has fallen to half.",
        he: "אומדן לרוחב האלומה של צלחת: הזווית בין הכיוונים שבהם ההספק ירד לחצי.",
      },
    },
  ],
  table: {
    title: { en: "The gain of real antennas", he: "ההגבר של אנטנות אמיתיות" },
    intro: {
      en: "Typical peak values. The last column is the same number as a plain ratio.",
      he: "ערכים מרביים אופייניים. העמודה האחרונה היא אותו מספר כיחס פשוט.",
    },
    header: [
      { en: "Antenna", he: "אנטנה" },
      { en: "Gain", he: "הגבר" },
      { en: "Times isotropic", he: "פי כמה מאיזוטרופית" },
    ],
    rows: [
      [{ en: "Mobile phone, as assumed by network planners", he: "טלפון נייד, לפי הנחת מתכנני רשתות" }, "−3 dBi", "0.5"],
      [{ en: "Isotropic antenna (only on paper)", he: "אנטנה איזוטרופית (רק על הנייר)" }, "0 dBi", "1"],
      [{ en: "Very short dipole", he: "דיפול קצר מאוד" }, "1.76 dBi", "1.5"],
      [{ en: "Half-wave dipole", he: "דיפול חצי גל" }, "2.15 dBi", "1.64"],
      [{ en: "Mobile network mast", he: "אנטנה של תחנת בסיס סלולרית" }, { en: "15 to 18 dBi", he: "⁦15–18 dBi⁩" }, "32–63"],
      [{ en: "Long Yagi antenna", he: "אנטנת יאגי ארוכה" }, { en: "up to 20 dBi", he: "עד ⁦20 dBi⁩" }, "100"],
      [
        { en: "60 cm satellite TV dish at 12 GHz (calculated)", he: "צלחת טלוויזיה של ⁦60 cm⁩ ב־⁦12 GHz⁩ (מחושב)" },
        { en: "about 36 dBi", he: "בערך ⁦36 dBi⁩" },
        "4,000",
      ],
      [{ en: "Voyager's 3.7 m dish at 8.4 GHz", he: "הצלחת של וויאג׳ר, ⁦3.7 m⁩, ב־⁦8.4 GHz⁩" }, "48.2 dBi", "66,000"],
      [
        { en: "70 m Deep Space Network dish at 8.4 GHz", he: "צלחת ⁦70 m⁩ של רשת החלל העמוק ב־⁦8.4 GHz⁩" },
        "74 dBi",
        "25,000,000",
      ],
    ],
  },
  timeline: [
    {
      year: "1888",
      title: { en: "The first beam", he: "האלומה הראשונה" },
      text: {
        en: "[[person:heinrich-hertz|Heinrich Hertz]] bends zinc sheet into a parabolic trough two metres high and puts a small dipole along its focal line. With one as a transmitter and one as a receiver he aims radio waves like light.",
        he: "[[person:heinrich-hertz|היינריך הרץ]] מכופף לוח אבץ לשוקת פרבולית בגובה שני מטרים ומניח דיפול קטן לאורך קו המוקד שלה. בעזרת אחת כמשדר ואחת כמקלט הוא מכוון גלי רדיו כמו אור.",
      },
    },
    {
      year: "1926",
      title: { en: "The Yagi–Uda antenna", he: "אנטנת יאגי–אודה" },
      text: {
        en: "Shintaro Uda and Hidetsugu Yagi in Japan publish an antenna of parallel rods, only one of which is connected. The others steer the wave forward. It later becomes the television antenna on millions of roofs.",
        he: "שינטרו אודה והידצוגו יאגי ביפן מפרסמים אנטנה של מוטות מקבילים שרק אחד מהם מחובר. האחרים מכוונים את הגל קדימה. לימים היא הופכת לאנטנת הטלוויזיה שעל מיליוני גגות.",
      },
    },
    {
      year: "1937",
      title: { en: "A dish in the back yard", he: "צלחת בחצר האחורית" },
      text: {
        en: "Grote Reber builds a 9-metre dish beside his house in Wheaton, Illinois, the first parabolic radio telescope. In 1938, on his third receiver, he hears the Milky Way.",
        he: "גרוט רבר בונה צלחת של 9 מטרים ליד ביתו בוויטון, אילינוי, טלסקופ הרדיו הפרבולי הראשון. ב־1938, עם המקלט השלישי שלו, הוא קולט את שביל החלב.",
      },
    },
    {
      year: "1946",
      title: { en: "One formula for a radio link", he: "נוסחה אחת לקשר רדיו" },
      text: {
        en: "Harald Friis publishes a short note that ties the power received to the effective areas of the two antennas and the distance between them. Radio links are still planned with it.",
        he: "הרלד פריס מפרסם מאמר קצר שקושר בין ההספק הנקלט לשטחים האפקטיביים של שתי האנטנות ולמרחק ביניהן. עד היום מתכננים לפיו קשרי רדיו.",
      },
    },
    {
      year: { en: "1987 to 1988", he: "1987 עד 1988" },
      title: { en: "Bigger ears for Neptune", he: "אוזניים גדולות יותר בשביל נפטון" },
      text: {
        en: "NASA widens its three largest dishes, in Madrid, Canberra and Goldstone, from 64 to 70 metres, so that they can hear Voyager 2 from Neptune.",
        he: "נאס״א מרחיבה את שלוש הצלחות הגדולות שלה, במדריד, בקנברה ובגולדסטון, מ־64 ל־70 מטר, כדי שיוכלו לשמוע את וויאג׳ר 2 מנפטון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does antenna gain amplify the signal?", he: "האם הגבר של אנטנה מגביר את האות?" },
      answer: {
        en: "No. The antenna adds no power. It sends the power it gets in fewer directions, or collects from fewer directions, so the signal is stronger there and weaker elsewhere. An amplifier is a separate device with its own supply.",
        he: "לא. האנטנה לא מוסיפה הספק. היא שולחת את ההספק שקיבלה לפחות כיוונים, או קולטת מפחות כיוונים, ולכן האות חזק יותר שם וחלש יותר במקומות אחרים. מגבר הוא מכשיר נפרד עם אספקת חשמל משלו.",
      },
    },
    {
      question: { en: "What is the difference between dBi and dBd?", he: "מה ההבדל בין ⁦dBi⁩ ל־⁦dBd⁩?" },
      answer: {
        en: "The thing they compare with. dBi compares with an ideal antenna that radiates evenly, dBd with a half-wave dipole. The same antenna has a number 2.15 smaller in dBd.",
        he: "הדבר שאליו משווים. ⁦dBi⁩ משווה לאנטנה אידיאלית שקורנת באופן אחיד, ו־⁦dBd⁩ לדיפול חצי גל. לאותה אנטנה המספר ב־⁦dBd⁩ קטן ב־2.15.",
      },
    },
    {
      question: { en: "Is a higher-gain antenna always better?", he: "האם אנטנה עם הגבר גבוה יותר תמיד טובה יותר?" },
      answer: {
        en: "Only if it can point at the other side. A high-gain antenna on a home router spreads its signal in a flat disc and serves the floors above and below worse. For something that moves or turns, a wide beam is the safer choice.",
        he: "רק אם אפשר לכוון אותה אל הצד השני. אנטנה עם הגבר גבוה בנתב ביתי מפזרת את האות בדיסקה שטוחה ומשרתת פחות טוב את הקומות שמעל ומתחת. למשהו שזז או מסתובב, אלומה רחבה היא הבחירה הבטוחה.",
      },
    },
    {
      question: {
        en: "Is the gain the same for sending and receiving?",
        he: "האם ההגבר זהה בשידור ובקליטה?",
      },
      answer: {
        en: "Yes, at the same frequency. This is called reciprocity, and it holds for any ordinary antenna: the directions into which it sends best are the ones from which it hears best.",
        he: "כן, באותה תדירות. לזה קוראים הדדיות, והיא נכונה לכל אנטנה רגילה: הכיוונים שאליהם היא משדרת הכי טוב הם אלה שמהם היא קולטת הכי טוב.",
      },
    },
  ],
  related: ["radiation-pattern", "hertzian-dipole", "far-field-zone", "inverse-square-law", "wavelength-em", "power"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Gain_(antenna)",
      label: { en: "Gain (antenna), with the IEEE definitions", he: "הגבר (אנטנה), עם ההגדרות של ⁦IEEE⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Parabolic_antenna",
      label: {
        en: "Parabolic antenna: gain, beamwidth and Hertz's reflector",
        he: "אנטנה פרבולית: הגבר, רוחב אלומה והמחזיר של הרץ",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://descanso.jpl.nasa.gov/DPSummary/Descanso4--Voyager_new.pdf",
      label: { en: "Voyager Telecommunications", he: "התקשורת של וויאג׳ר" },
      publisher: "NASA JPL",
    },
    {
      url: "https://deepspace.jpl.nasa.gov/dsndocs/810-005/101/101G.pdf",
      label: { en: "The 70-metre antennas of the Deep Space Network", he: "האנטנות של 70 מטר ברשת החלל העמוק" },
      publisher: "NASA JPL",
    },
    {
      url: "https://www.nasa.gov/image-article/july-1987-70-meter-antennas-upgraded",
      label: { en: "The 70-metre upgrade, 1987 to 1988", he: "השדרוג ל־70 מטר, 1987 עד 1988" },
      publisher: "NASA",
    },
    {
      url: "https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-M.2292-2014-PDF-E.pdf",
      label: { en: "Typical gains of phones and base stations", he: "הגברים אופייניים של טלפונים ותחנות בסיס" },
      publisher: "ITU",
    },
    {
      url: "https://en.wikipedia.org/wiki/Yagi%E2%80%93Uda_antenna",
      label: { en: "The Yagi–Uda antenna", he: "אנטנת יאגי–אודה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Grote_Reber",
      label: { en: "Grote Reber and his dish", he: "גרוט רבר והצלחת שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Friis_transmission_equation",
      label: { en: "The Friis transmission equation", he: "משוואת השידור של פריס" },
      publisher: "Wikipedia",
    },
  ],
};
