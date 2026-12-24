import type { TermArticle } from "./types";

export const interferometer: TermArticle = {
  seo: {
    title: { en: "What Is an Interferometer? How It Works, Types and Uses", he: "מהו אינטרפרומטר? איך הוא עובד, סוגים ושימושים" },
    description: {
      en: "An interferometer splits a wave and lets the parts meet again. Move a mirror by nanometres, watch the fringes, and see how LIGO uses the same idea.",
      he: "אינטרפרומטר מפצל גל ומפגיש שוב את חלקיו. הזיזו מראה בכמה ננומטרים, עקבו אחרי הפסים, וראו איך LIGO משתמש באותו רעיון.",
    },
  },
  definition: [
    {
      en: "An interferometer is an instrument that splits a wave into two or more parts, sends them along different paths and brings them together again. Where they meet they strengthen or cancel each other, and the pattern shows how the paths differ, down to a small part of a wavelength.",
      he: "אינטרפרומטר הוא מכשיר שמפצל גל לשני חלקים או יותר, שולח אותם במסלולים שונים ומאחד אותם שוב. במקום המפגש הם מחזקים או מבטלים זה את זה, והתבנית מראה במה נבדלים המסלולים, עד לחלק קטן מאורך גל.",
    },
    {
      en: "Light makes a very fine ruler because its waves are so short: about half a thousandth of a millimetre. If one path grows by a single wave, the pattern goes once from bright through dark to bright. Anything that changes a path can be measured in this way: a mirror that moves, a gas let into a tube, a lens that is not quite true, a wave of gravity.",
      he: "האור הוא סרגל עדין מאוד, כי הגלים שלו קצרים כל כך: בערך חצי אלפית המילימטר. אם מסלול אחד מתארך בגל אחד, התבנית עוברת פעם אחת מבהיר דרך כהה ובחזרה לבהיר. כך אפשר למדוד כל דבר שמשנה מסלול: מראה שזזה, גז שנכנס לצינור, עדשה שצורתה אינה מדויקת, גל כבידה.",
    },
    {
      en: "The best-known form is named after [[person:albert-michelson|Albert Michelson]]. A half-silvered plate splits the beam, two mirrors send the halves back, and the same plate joins them.",
      he: "הצורה המוכרת ביותר קרויה על שם [[person:albert-michelson|אלברט מייקלסון]]. לוח זכוכית מצופה למחצה בכסף מפצל את האלומה, שתי מראות מחזירות את החצאים, ואותו לוח מאחד אותם.",
    },
    {
      scene: "MovingMirrorScene",
      caption: {
        en: "A Michelson interferometer measures a mirror's travel in waves. Move the mirror by some hundred nanometres and the centre of the pattern goes from bright to dark and back. The graph counts the fringes. The light covers the change twice, so half a wave of travel is one fringe.",
        he: "אינטרפרומטר מייקלסון מודד בגלים את הדרך שעברה מראה. הזיזו את המראה בכמה מאות ננומטרים, ומרכז התבנית יעבור מבהיר לכהה ובחזרה. הגרף סופר את הפסים. האור עובר את השינוי פעמיים, ולכן תזוזה של חצי גל היא פס אחד.",
      },
    },
    {
      en: "The rings come from light that enters a little off the axis. With slightly tilted mirrors the same instrument shows straight stripes. Both are called fringes.",
      he: "הטבעות באות מאור שנכנס מעט מחוץ לציר. כשהמראות מוטות מעט, אותו מכשיר מראה פסים ישרים. גם לטבעות וגם לקווים הישרים קוראים פסי התאבכות.",
    },
  ],
  sections: [
    {
      title: { en: "Why the two beams must come from one", he: "למה שתי האלומות חייבות לבוא מאחת" },
      blocks: [
        {
          en: "Two lamps side by side never make fringes. Their waves have no fixed relation, and the pattern changes too fast to be seen. An interferometer therefore divides one wave and lets it meet itself. Beams in step show [[term:constructive-interference|constructive interference]], beams half a wave apart [[term:destructive-interference|destructive interference]].",
          he: "שתי מנורות זו לצד זו לעולם לא ייצרו פסים. בין הגלים שלהן אין קשר קבוע, והתבנית משתנה מהר מכדי שיראו אותה. לכן אינטרפרומטר מחלק גל אחד ומפגיש אותו עם עצמו. אלומות מתואמות נותנות [[term:constructive-interference|התאבכות בונה]], ואלומות שמוסטות זו מזו בחצי גל נותנות [[term:destructive-interference|התאבכות הורסת]].",
        },
        {
          en: "Even then the paths may not differ by too much. Every source loses its rhythm after a while, and the distance the light covers in that time is its [[term:coherence-length|coherence length]]: a few thousandths of a millimetre for white light, metres to kilometres for a good laser. The short one has its uses. White light gives fringes only where the paths are equal, and so marks that place exactly.",
          he: "גם אז אסור שהמסלולים יהיו שונים מדי. כל מקור מאבד את הקצב שלו כעבור זמן מה, והמרחק שהאור עובר בזמן הזה הוא [[term:coherence-length|אורך הקוהרנטיות]]: כמה אלפיות המילימטר לאור לבן, מטרים עד קילומטרים ללייזר טוב. גם אורך קצר מועיל. אור לבן נותן פסים רק במקום שבו המסלולים שווים, וכך מסמן את המקום הזה בדיוק.",
        },
      ],
    },
    {
      title: { en: "Many beams: the Fabry–Pérot", he: "הרבה אלומות: אינטרפרומטר פברי–פרו" },
      blocks: [
        {
          en: "In 1899 Charles Fabry and Alfred Perot described an instrument with two facing mirrors and nothing else. Light bounces between them many times and a little leaks out at each bounce. When the gap holds a whole number of half waves, all the leaks are in step and the light passes in full. At any other setting they cancel almost completely.",
          he: "ב־1899 תיארו שארל פברי ואלפרד פרו מכשיר שיש בו שתי מראות זו מול זו ותו לא. האור מוחזר ביניהן פעמים רבות, ובכל החזרה דולף ממנו מעט החוצה. כשהמרווח מכיל מספר שלם של חצאי גל, כל הדליפות מתואמות והאור עובר במלואו. בכל מצב אחר הן מבטלות זו את זו כמעט לגמרי.",
        },
        {
          scene: "EtalonPeaksScene",
          caption: {
            en: "Between two good mirrors, only exact half waves get through. The solid curve is the light that passes a Fabry–Pérot as the gap changes, the dashed one is for two beams. The better the mirrors, the narrower the peaks and the finer the measurement.",
            he: "בין שתי מראות טובות עוברים רק חצאי גל שלמים. העקומה הרציפה היא האור שעובר באינטרפרומטר פברי–פרו כשהמרווח משתנה, והמקווקוות מתארת שתי אלומות. ככל שהמראות טובות יותר, הפסגות צרות יותר והמדידה עדינה יותר.",
          },
        },
        {
          en: "Such a pair of mirrors picks out one wavelength, so it serves as a filter in telecommunications and as the heart of most lasers. It is also a store for light. Modern repeats of the [[term:michelson-morley-experiment|Michelson–Morley experiment]] compare two of them set at right angles.",
          he: "זוג מראות כזה בורר אורך גל אחד, ולכן הוא משמש כמסנן בתקשורת, והוא הלב של רוב הלייזרים. אפשר גם לאגור בו אור. הגרסאות המודרניות של [[term:michelson-morley-experiment|ניסוי מייקלסון–מורלי]] משוות שני זוגות כאלה שמוצבים בזווית ישרה.",
        },
      ],
    },
    {
      title: { en: "From an aether search to gravitational waves", he: "מהחיפוש אחר האתר ועד גלי הכבידה" },
      blocks: [
        {
          en: "Michelson built his first interferometer in 1881 to look for the Earth's motion through the [[term:aether-luminiferous|aether]]. With [[person:edward-morley|Edward Morley]] he repeated the search in 1887, with light paths of about 11 m. They could have seen a shift of a hundredth of a fringe. The [[/relativity/michelson-morley|expected shift]] was forty times larger, and it was not there.",
          he: "מייקלסון בנה את האינטרפרומטר הראשון שלו ב־1881, כדי לחפש את תנועת כדור הארץ דרך [[term:aether-luminiferous|האתר]]. ב־1887 חזר על החיפוש עם [[person:edward-morley|אדוארד מורלי]], עם מסלולי אור של כ־⁦11 m⁩. הם יכלו להבחין בהסטה של מאית פס. [[/relativity/michelson-morley|ההסטה הצפויה]] הייתה גדולה פי ארבעים, והיא לא הייתה שם.",
        },
        {
          en: "LIGO, the detector of [[term:gravitational-wave|gravitational waves]], is the same instrument in another size. Its arms are 4 km long. In each arm an extra mirror forms a Fabry–Pérot in which the light goes back and forth about 300 times, so that the effective path is about 1200 km. The two beams are set to cancel at the exit. A passing wave stretches one arm while it squeezes the other, and light appears.",
          he: "LIGO, הגלאי של [[term:gravitational-wave|גלי כבידה]], הוא אותו מכשיר בגודל אחר. אורך הזרועות שלו ⁦4 km⁩. בכל זרוע יוצרת מראה נוספת אינטרפרומטר פברי–פרו, והאור הולך וחוזר בו כ־300 פעמים, כך שהמסלול בפועל הוא כ־⁦1200 km⁩. שתי האלומות מכוונות לבטל זו את זו ביציאה. גל שעובר מותח זרוע אחת בזמן שהוא מכווץ את האחרת, ואז מופיע אור.",
        },
        {
          en: "The first signal, on 14 September 2015, changed lengths by one part in $10^{21}$ at its peak. Over 4 km that is $4 \\times 10^{-18}$ m, a few thousandths of the width of a proton. How can light with waves of a thousandth of a millimetre show so little? The mirrors' surfaces are averaged over a wide beam, and a very strong light makes a very small change of brightness count. The [[/relativity/ligo-and-multi-messenger|topic on LIGO]] goes through it.",
          he: "האות הראשון, ב־14 בספטמבר 2015, שינה אורכים בשיאו בחלק אחד מ־$10^{21}$. לאורך ⁦4 km⁩ אלה $4 \\times 10^{-18}$ מטר, כמה אלפיות מרוחבו של פרוטון. איך אור שהגלים שלו באורך של אלפית המילימטר יכול לגלות דבר קטן כל כך? האלומה רחבה וממצעת את פני המראה, ובאור חזק מאוד גם שינוי זעיר בבהירות הוא מדיד. [[/relativity/ligo-and-multi-messenger|הנושא על LIGO]] עובר על זה בפירוט.",
        },
      ],
    },
    {
      title: { en: "Interferometers in daily life", he: "אינטרפרומטרים בחיי היומיום" },
      blocks: [
        {
          en: "An eye clinic uses one to look inside the retina. In *optical coherence tomography* one beam goes into the eye and the other to a mirror. Light with a short coherence length gives fringes only for one depth, so the layers can be mapped one after another, to a few thousandths of a millimetre.",
          he: "במרפאות עיניים משתמשים באינטרפרומטר כדי להביט אל תוך הרשתית. ב*טומוגרפיה קוהרנטית אופטית* (OCT) אלומה אחת נכנסת לעין והאחרת הולכת אל מראה. אור עם אורך קוהרנטיות קצר נותן פסים רק מעומק אחד, וכך אפשר למפות את השכבות זו אחר זו, בדיוק של כמה אלפיות המילימטר.",
        },
        {
          en: "Airliners and ships carry ring laser gyroscopes. Two beams run round a closed path in opposite directions. When the vehicle turns, one of them has a little farther to go, and the pattern of the two gives the rate of turning, with no spinning wheel.",
          he: "במטוסי נוסעים ובאוניות יש ג׳ירוסקופים של לייזר טבעתי. שתי אלומות רצות במסלול סגור בכיוונים מנוגדים. כשכלי התחבורה פונה, לאחת מהן יש דרך מעט ארוכה יותר, והתבנית של השתיים נותנת את קצב הפנייה, בלי שום גלגל מסתובב.",
        },
        {
          en: "Opticians' workshops test lenses and mirrors with interferometers, chemists read the infrared spectrum of a sample with a Michelson whose mirror moves, and from 1960 to 1983 the metre itself was defined as a number of waves of light from krypton.",
          he: "בתי מלאכה לאופטיקה בודקים עדשות ומראות באינטרפרומטרים, כימאים קוראים את הספקטרום התת־אדום של דגימה בעזרת אינטרפרומטר מייקלסון שהמראה שלו זזה, ובין 1960 ל־1983 הוגדר גם המטר עצמו כמספר של גלי אור מקריפטון.",
        },
        {
          en: "Light is not required. Radio telescopes on different continents are joined into one interferometer, and [[term:matter-wave-interferometry|atoms and electrons]] interfere as well.",
          he: "לא חייבים אור. טלסקופי רדיו ביבשות שונות מחוברים לאינטרפרומטר אחד, וגם [[term:matter-wave-interferometry|אטומים ואלקטרונים]] מתאבכים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "N = \\frac{2 d}{\\lambda}",
      text: {
        en: "Number of fringes that pass when one mirror of a Michelson interferometer moves by d. The 2 is there because the light goes to the mirror and back.",
        he: "מספר הפסים שעוברים כשמראה אחת של אינטרפרומטר מייקלסון זזה במרחק d. ה־2 נמצא שם כי האור הולך אל המראה וחוזר.",
      },
      topic: { branchSlug: "relativity", topicSlug: "michelson-morley" },
    },
    {
      tex: "I = I_{\\max}\\,\\cos^2\\!\\left(\\frac{\\pi\\,\\Delta}{\\lambda}\\right)",
      text: {
        en: "Brightness where two equal beams meet with a path difference Δ: full for whole waves, zero for half waves.",
        he: "הבהירות במקום המפגש של שתי אלומות שוות עם הפרש דרכים Δ: מלאה בגלים שלמים, אפס בחצאי גל.",
      },
    },
    {
      tex: "\\mathcal F = \\frac{\\pi\\sqrt{R}}{1 - R}",
      text: {
        en: "Finesse of a Fabry–Pérot whose mirrors reflect the share R: the distance between two peaks divided by the width of one. For R = 0.95 it is 61.",
        he: "העדינות (finesse) של אינטרפרומטר פברי–פרו שהמראות שלו מחזירות את החלק R מהאור: המרחק בין שתי פסגות חלקי הרוחב של אחת. עבור ⁦R = 0.95⁩ היא 61.",
      },
    },
    {
      tex: "\\Delta L = h L",
      text: {
        en: "Change of length that a gravitational wave of strain h makes over an arm L, measured as the difference between the two arms.",
        he: "השינוי באורך שגל כבידה עם מתיחה יחסית h גורם לאורך זרוע L, כשמודדים אותו כהפרש בין שתי הזרועות.",
      },
      topic: { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
    },
  ],
  table: {
    title: { en: "Kinds of interferometer", he: "סוגים של אינטרפרומטרים" },
    intro: {
      en: "All of them compare paths of a wave. They differ in how the wave is divided and in what changes the path. The year is that of the first instrument or first result.",
      he: "כולם משווים מסלולים של גל. הם נבדלים בדרך שבה הגל מתחלק ובמה שמשנה את המסלול. השנה היא של המכשיר הראשון או של התוצאה הראשונה.",
    },
    header: [
      { en: "Instrument", he: "המכשיר" },
      { en: "Year", he: "שנה" },
      { en: "How the paths run", he: "איך עוברים המסלולים" },
      { en: "Used for", he: "משמש ל" },
    ],
    rows: [
      [{ en: "Jamin", he: "ז׳מן" }, "1856", { en: "Two parallel beams between thick glass plates", he: "שתי אלומות מקבילות בין לוחות זכוכית עבים" }, { en: "Refractive index of gases", he: "מקדם השבירה של גזים" }],
      [{ en: "Michelson", he: "מייקלסון" }, "1881", { en: "Two arms at right angles, there and back", he: "שתי זרועות בזווית ישרה, הלוך וחזור" }, { en: "Lengths, spectra, the aether", he: "אורכים, ספקטרומים, האתר" }],
      [{ en: "Fabry–Pérot", he: "פברי–פרו" }, "1899", { en: "Many trips between two mirrors", he: "מעברים רבים בין שתי מראות" }, { en: "Filters, lasers, fine spectra", he: "מסננים, לייזרים, ספקטרומים עדינים" }],
      [{ en: "Sagnac", he: "סניאק" }, "1913", { en: "Both ways round one ring", he: "שני הכיוונים סביב טבעת אחת" }, { en: "Rotation, gyroscopes", he: "סיבוב, ג׳ירוסקופים" }],
      [{ en: "Twyman–Green", he: "טווימן–גרין" }, "1916", { en: "As Michelson, with a lens under test in one arm", he: "כמו מייקלסון, עם העדשה הנבדקת בזרוע אחת" }, { en: "Checking lenses and mirrors", he: "בדיקת עדשות ומראות" }],
      [{ en: "Michelson stellar", he: "מייקלסון לכוכבים" }, "1920", { en: "Starlight from two mirrors 6 m apart", he: "אור כוכבים משתי מראות במרחק ⁦6 m⁩" }, { en: "Diameters of stars", he: "קטרים של כוכבים" }],
      [{ en: "Optical coherence tomography", he: "טומוגרפיה קוהרנטית אופטית" }, "1991", { en: "One arm ends in living tissue", he: "זרוע אחת מסתיימת ברקמה חיה" }, { en: "Pictures of the retina", he: "תמונות של הרשתית" }],
      ["LIGO", "2015", { en: "Two arms of 4 km with stored light", he: "שתי זרועות של ⁦4 km⁩ עם אור אגור" }, { en: "Gravitational waves", he: "גלי כבידה" }],
    ],
  },
  timeline: [
    {
      year: "1816–1818",
      title: { en: "Arago's instrument", he: "המכשיר של אראגו" },
      text: {
        en: "François Arago, working with [[person:augustin-fresnel|Augustin Fresnel]] in Paris, builds what is counted as the first interferometer, to compare moist with dry air.",
        he: "פרנסואה אראגו, שעובד בפריז עם [[person:augustin-fresnel|אוגוסטן פרנל]], בונה את מה שנחשב לאינטרפרומטר הראשון, כדי להשוות אוויר לח לאוויר יבש.",
      },
    },
    {
      year: "1851",
      title: { en: "Light in flowing water", he: "אור במים זורמים" },
      text: {
        en: "[[person:hippolyte-fizeau|Hippolyte Fizeau]] sends two beams through moving water and finds that the water carries the light along with only part of its speed.",
        he: "[[person:hippolyte-fizeau|איפוליט פיזו]] שולח שתי אלומות דרך מים נעים, ומוצא שהמים סוחפים את האור רק בחלק ממהירותם.",
      },
    },
    {
      year: "1881",
      title: { en: "Two arms", he: "שתי זרועות" },
      text: {
        en: "Michelson, on a stay in Berlin, invents the form with two arms that is named after him.",
        he: "בזמן שהותו בברלין ממציא מייקלסון את המבנה עם שתי הזרועות, שקרוי על שמו.",
      },
    },
    {
      year: "1892–1893",
      title: { en: "The metre in waves", he: "המטר בגלים" },
      text: {
        en: "In France Michelson and Jean-René Benoît measure the standard metre in wavelengths of the red light of cadmium.",
        he: "בצרפת מודדים מייקלסון וז׳אן־רנה בנואה את המטר התקני באורכי גל של האור האדום של קדמיום.",
      },
    },
    {
      year: "1920",
      title: { en: "The size of a star", he: "גודלו של כוכב" },
      text: {
        en: "Michelson and Francis Pease use an interferometer on Mount Wilson to measure the diameter of Betelgeuse, the first star other than the Sun to be measured.",
        he: "בהר וילסון מודדים מייקלסון ופרנסיס פיז באינטרפרומטר את קוטרו של ביטלג׳וז, הכוכב הראשון מלבד השמש שגודלו נמדד.",
      },
    },
    {
      year: { en: "1970s", he: "שנות ה־70" },
      title: { en: "Plans for gravitational waves", he: "תוכניות לגלי כבידה" },
      text: {
        en: "[[person:rainer-weiss|Rainer Weiss]] designs a laser interferometer for gravitational waves and works out the noise that would disturb it. [[person:kip-thorne|Kip Thorne]] is an early champion of the idea.",
        he: "[[person:rainer-weiss|ריינר וייס]] מתכנן אינטרפרומטר לייזר לגלי כבידה, ומחשב את הרעש שיפריע לו. [[person:kip-thorne|קיפ ת׳ורן]] הוא מראשוני התומכים ברעיון.",
      },
    },
    {
      year: "2015",
      title: { en: "A signal", he: "אות" },
      text: {
        en: "Both LIGO detectors record the waves of two merging black holes.",
        he: "שני הגלאים של LIGO רושמים את הגלים של שני חורים שחורים שמתמזגים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does an interferometer measure?", he: "מה מודד אינטרפרומטר?" },
      answer: {
        en: "The difference between two paths of a wave, counted in wavelengths. From that follow lengths, small movements, the refractive index of a gas, the shape of a surface, the rate of a rotation or the wavelength itself.",
        he: "את ההפרש בין שני מסלולים של גל, כשסופרים אותו באורכי גל. מכאן מקבלים אורכים, תזוזות קטנות, את מקדם השבירה של גז, את צורתו של משטח, את קצב הסיבוב או את אורך הגל עצמו.",
      },
    },
    {
      question: { en: "Who invented the interferometer?", he: "מי המציא את האינטרפרומטר?" },
      answer: {
        en: "François Arago made the first one in Paris between 1816 and 1818. The type with two arms, which most people mean by the word, was invented by Albert Michelson in 1881.",
        he: "פרנסואה אראגו בנה את הראשון בפריז בין 1816 ל־1818. את הסוג עם שתי הזרועות, שרוב האנשים מתכוונים אליו, המציא אלברט מייקלסון ב־1881.",
      },
    },
    {
      question: { en: "How accurate is an interferometer?", he: "עד כמה מדויק אינטרפרומטר?" },
      answer: {
        en: "By eye one can judge a few hundredths of a fringe, which is about ten nanometres. With a laser and a light detector, instruments in industry reach a nanometre. LIGO senses changes far smaller than a proton, for signals that last a fraction of a second.",
        he: "בעין אפשר להבחין בכמה מאיות של פס, שהן בערך עשרה ננומטרים. עם לייזר וגלאי אור מגיעים מכשירים בתעשייה לננומטר. LIGO חש שינויים קטנים בהרבה מפרוטון, באותות שנמשכים שבריר שנייה.",
      },
    },
    {
      question: { en: "Why does LIGO need such long arms?", he: "למה LIGO צריך זרועות ארוכות כל כך?" },
      answer: {
        en: "A gravitational wave changes lengths by a fixed share. The longer the arm, the larger the change in metres, while many disturbances of the mirrors stay the same.",
        he: "גל כבידה משנה אורכים בשיעור קבוע. ככל שהזרוע ארוכה יותר, השינוי במטרים גדול יותר, בעוד שהפרעות רבות למראות נשארות כמו שהן.",
      },
    },
  ],
  related: [
    "michelson-morley-experiment",
    "constructive-interference",
    "destructive-interference",
    "coherence-length",
    "gravitational-wave",
    "aether-luminiferous",
    "matter-wave-interferometry",
    "fringe-visibility",
  ],
  links: [
    { url: "https://en.wikipedia.org/wiki/Interferometry", label: { en: "Interferometry: history, types and uses", he: "אינטרפרומטריה: היסטוריה, סוגים ושימושים" }, publisher: "Wikipedia" },
    { url: "https://www.ligo.caltech.edu/page/what-is-interferometer", label: { en: "What is an interferometer?", he: "מהו אינטרפרומטר?" }, publisher: "LIGO Laboratory, Caltech" },
    { url: "https://www.ligo.caltech.edu/page/ligos-ifo", label: { en: "LIGO's interferometer, with its light path of 1200 km", he: "האינטרפרומטר של LIGO, עם מסלול אור של ⁦1200 km⁩" }, publisher: "LIGO Laboratory, Caltech" },
    { url: "https://arxiv.org/abs/1602.03837", label: { en: "Observation of gravitational waves from a binary black hole merger", he: "תצפית בגלי כבידה ממיזוג של חורים שחורים בזוג" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Fabry%E2%80%93P%C3%A9rot_interferometer", label: { en: "Fabry–Pérot interferometer", he: "אינטרפרומטר פברי–פרו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Michelson_stellar_interferometer", label: { en: "The interferometer that measured Betelgeuse", he: "האינטרפרומטר שמדד את ביטלג׳וז" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Ring_laser_gyroscope", label: { en: "Ring laser gyroscope", he: "ג׳ירוסקופ לייזר טבעתי" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Optical_coherence_tomography", label: { en: "Optical coherence tomography", he: "טומוגרפיה קוהרנטית אופטית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/History_of_the_metre", label: { en: "History of the metre, from cadmium to krypton and the speed of light", he: "תולדות המטר, מקדמיום לקריפטון ולמהירות האור" }, publisher: "Wikipedia" },
    { url: "https://www.nobelprize.org/prizes/physics/2017/press-release/", label: { en: "Nobel Prize in Physics 2017, press release", he: "פרס נובל בפיזיקה 2017, הודעה לעיתונות" }, publisher: "NobelPrize.org" },
  ],
};
