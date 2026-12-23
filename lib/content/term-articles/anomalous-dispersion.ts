import type { TermArticle } from "./types";

const DISPERSION = { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" } as const;
const GROUP = { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" } as const;

export const anomalousDispersion: TermArticle = {
  seo: {
    title: {
      en: "Anomalous Dispersion: Meaning, Graph and Fast Light",
      he: "נפיצה אנומלית: הגדרה, גרף ואור מהיר",
    },
    description: {
      en: "Inside an absorption line the refractive index falls as frequency rises. See the graph, and why a pulse faster than c there still sends no signal faster.",
      he: "בתוך קו בליעה מקדם השבירה יורד כשהתדירות עולה. ראו את הגרף, ולמה פולס שמהיר שם מ־⁦c⁩ עדיין לא מעביר אות מהר יותר מהאור.",
    },
  },
  definition: [
    {
      en: "Anomalous dispersion is a [[term:refractive-index|refractive index]] that falls when the frequency of light rises. In glass, water and air the visible index does the opposite: it grows from red to blue. The order reverses inside an absorption line, the narrow range of frequencies that a material takes up strongly.",
      he: "נפיצה אנומלית היא מצב שבו [[term:refractive-index|מקדם השבירה]] יורד כשתדירות האור עולה. בזכוכית, במים ובאוויר המצב באור נראה הפוך: המקדם גדל מהאדום לכחול. הסדר מתהפך בתוך קו בליעה, תחום התדירויות הצר שהחומר בולע בחוזקה.",
    },
    {
      en: "The two things always come together. A material cannot absorb around one frequency and leave the index near it unchanged. The figure shows both for a single line: the index rises towards it, drops steeply through it, and rises again on the other side.",
      he: "שני הדברים תמיד באים יחד. חומר לא יכול לבלוע סביב תדירות אחת ולהשאיר את מקדם השבירה לידה ללא שינוי. האיור מראה את שניהם עבור קו יחיד: המקדם עולה לקראת הקו, צונח דרכו, ועולה שוב בצד השני.",
    },
    {
      scene: "AnomalousDispersionScene",
      caption: {
        en: "Move a colour across the absorption line. The upper graph is the refractive index and the lower one the absorption, on the same frequency axis. The shaded band is where the index falls: anomalous dispersion.",
        he: "העבירו צבע דרך קו הבליעה. הגרף העליון הוא מקדם השבירה והתחתון הוא הבליעה, על אותו ציר תדירות. הרצועה המוצללת היא המקום שבו המקדם יורד: נפיצה אנומלית.",
      },
    },
    {
      en: "The name is a historical accident. When the effect was found, all known transparent materials behaved the other way. Today we know that every material has absorption lines somewhere, so every material has bands of anomalous dispersion. For ordinary glass they lie in the ultraviolet and the infrared.",
      he: "השם הוא מקרה היסטורי. כשהתופעה התגלתה, כל החומרים השקופים המוכרים התנהגו להפך. היום ידוע שלכל חומר יש קווי בליעה במקום כלשהו, ולכן לכל חומר יש תחומים של נפיצה אנומלית. בזכוכית רגילה הם נמצאים באולטרה־סגול ובאינפרה־אדום.",
    },
  ],
  sections: [
    {
      title: { en: "Why the index drops at the line", he: "למה המקדם צונח בקו הבליעה" },
      blocks: [
        {
          en: "The model of [[person:hendrik-antoon-lorentz|Lorentz]] treats an electron in an atom as a weight on a spring. Light shakes it, and it has a natural frequency ω₀ of its own. The shaken electron sends out a wave, and the light inside the material is the sum of the two.",
          he: "המודל של [[person:hendrik-antoon-lorentz|לורנץ]] מתייחס לאלקטרון באטום כמשקולת על קפיץ. האור מטלטל אותו, ויש לו תדירות טבעית משלו, ω₀. האלקטרון המטולטל פולט גל, והאור בתוך החומר הוא הסכום של השניים.",
        },
        {
          en: "What matters is the delay between the shaking and the motion. Below ω₀ the electron moves in step with the field and raises the index above 1. Above ω₀ it moves against the field and pushes the index below 1. Somewhere between, the index has to come down, and that descent is the anomalous band. Exactly at ω₀ the electron lags by a quarter of a cycle. It then hardly changes the index at all, but it takes the most energy from the light. This is [[term:resonance|resonance]].",
          he: "מה שקובע הוא הפיגור בין הטלטול לתנועה. מתחת ל־ω₀ האלקטרון נע יחד עם השדה ומעלה את המקדם מעל 1. מעל ω₀ הוא נע נגד השדה ומוריד את המקדם מתחת ל־1. באמצע המקדם חייב לרדת, והירידה הזאת היא התחום האנומלי. בדיוק ב־ω₀ האלקטרון מפגר ברבע מחזור. אז הוא כמעט לא משנה את המקדם, אבל לוקח מהאור הכי הרבה אנרגיה. זו [[term:resonance|תהודה]].",
        },
        {
          en: "The width of the band is set by the [[term:damping|damping]]. In a thin gas the lines are narrow and the drop is steep. In a dye or a solid they are broad and the slope is gentler. Either way, the light in the band is the light that survives worst, so the effect is hard to see.",
          he: "את רוחב התחום קובע [[term:damping|הריסון]]. בגז דליל הקווים צרים והירידה תלולה. בצבען או במוצק הם רחבים והשיפוע מתון יותר. בכל מקרה, האור שבתחום הזה הוא האור ששורד הכי פחות, ולכן קשה לראות את התופעה.",
        },
      ],
    },
    {
      title: { en: "Faster than light, but not a faster signal", he: "מהר יותר מהאור, אבל לא אות מהיר יותר" },
      blocks: [
        {
          en: "The peak of a smooth pulse moves at the [[term:group-velocity-em|group velocity]], which depends on the slope of the index. In a band where the index falls steeply, that velocity can exceed the [[term:speed-of-light|speed of light]] $c$, become infinite or even turn negative. A negative value means that the peak leaves the far side of the material before the peak of the incoming pulse has arrived at the near side.",
          he: "השיא של פולס חלק נע ב[[term:group-velocity-em|מהירות החבורה]], שתלויה בשיפוע של מקדם השבירה. בתחום שבו המקדם יורד בתלילות, המהירות הזאת יכולה לעבור את [[term:speed-of-light|מהירות האור]] $c$, להיות אינסופית ואפילו שלילית. ערך שלילי פירושו שהשיא יוצא מהצד הרחוק של החומר לפני ששיא הפולס הנכנס הגיע לצד הקרוב.",
        },
        {
          en: "This has been measured, and it breaks no law. The peak that comes out is not the peak that went in. A smooth pulse has a long weak front that enters well before the peak. The atoms absorb little of that front at first and more of what follows, so the front is favoured and the tail is cut down. What remains is a smaller pulse whose highest point lies earlier.",
          he: "זה נמדד, וזה לא שובר שום חוק. השיא שיוצא אינו השיא שנכנס. לפולס חלק יש חזית ארוכה וחלשה שנכנסת הרבה לפני השיא. האטומים בולעים בהתחלה מעט מהחזית ויותר ממה שבא אחריה, ולכן החזית מועדפת והזנב נחתך. מה שנשאר הוא פולס קטן יותר, שהנקודה הגבוהה שלו מוקדמת יותר.",
        },
        {
          scene: "FastLightPulseScene",
          caption: {
            en: "Race a pulse through a gas against one through vacuum. The curve of the gas is magnified to the same height. Its peak is early, but cut the pulse short and both detectors notice the cut at the same moment.",
            he: "תחרות בין פולס שעובר בגז לפולס שעובר בריק. העקומה של הגז מוגדלת לאותו גובה. השיא שלה מקדים, אבל אם קוטעים את הפולס, שני הגלאים מבחינים בקטיעה באותו רגע.",
          },
        },
        {
          en: "The test is to do something that the front could not foretell. Switch the pulse off suddenly. The gas detector shows its early peak as before, even if the switch came before the peak was ever sent. The news of the switch itself arrives with the light that crossed vacuum, not sooner. A message is such news: a change that nobody could work out from what came before.",
          he: "המבחן הוא לעשות משהו שהחזית לא יכלה לגלות מראש. מכבים את הפולס בפתאומיות. גלאי הגז מראה את השיא המוקדם כמו קודם, גם אם הכיבוי בא עוד לפני שהשיא נשלח. הידיעה על הכיבוי עצמו מגיעה יחד עם האור שעבר בריק, ולא לפניו. הודעה היא ידיעה כזאת: שינוי שאי אפשר היה לחשב ממה שבא קודם.",
        },
        {
          en: "The reason lies in the atoms. They respond only to light that has already reached them. In the calculation behind the figure, the output at any moment is a sum over the input at earlier moments, never later ones. A sudden start contains frequencies far above every line, where the index is 1, so its very first edge travels at exactly $c$.",
          he: "הסיבה נמצאת באטומים. הם מגיבים רק לאור שכבר הגיע אליהם. בחישוב שמאחורי האיור, הפלט בכל רגע הוא סכום על הקלט ברגעים קודמים, אף פעם לא מאוחרים. התחלה פתאומית מכילה תדירויות הרבה מעל כל קו, ושם המקדם הוא 1. לכן הקצה הראשון שלה נע בדיוק ב־$c$.",
        },
      ],
    },
    {
      title: { en: "A second meaning in fibre optics", he: "משמעות שנייה בסיבים אופטיים" },
      blocks: [
        {
          en: "Engineers who work with short pulses use the same words for something else. For them dispersion is anomalous when the *group velocity* rises with frequency, so that blue parts of a pulse overtake red ones. Silica fibre does this at wavelengths beyond about 1.3 µm. The index there still grows with frequency, there is almost no absorption, and nothing travels faster than $c$.",
          he: "מהנדסים שעובדים עם פולסים קצרים משתמשים באותן מילים לדבר אחר. אצלם הנפיצה אנומלית כש*מהירות החבורה* עולה עם התדירות, כך שהחלקים הכחולים של הפולס עוקפים את האדומים. בסיב מסיליקה זה קורה באורכי גל מעל בערך ⁦1.3 µm⁩. מקדם השבירה שם עדיין גדל עם התדירות, כמעט אין בליעה, ושום דבר לא נע מהר יותר מ־$c$.",
        },
        {
          en: "So ask which quantity is meant. In optics textbooks it is the slope of $n$, and in fibre and laser work it is the slope of $v_g$. The ordinary case, from prisms to rainbows, is in [[/electromagnetism/optical-dispersion|optical dispersion]].",
          he: "לכן כדאי לשאול לאיזה גודל מתכוונים. בספרי אופטיקה זה השיפוע של $n$, ובעבודה עם סיבים ולייזרים זה השיפוע של $v_g$. המקרה הרגיל, ממנסרות ועד קשתות בענן, נמצא ב[[/electromagnetism/optical-dispersion|נפיצה אופטית]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{dn}{d\\omega} < 0",
      text: {
        en: "The definition: the index n falls as the angular frequency ω rises. Written with the wavelength, dn/dλ > 0.",
        he: "ההגדרה: מקדם השבירה n יורד כשהתדירות הזוויתית ω עולה. בכתיבה לפי אורך גל, ⁦dn/dλ > 0⁩.",
      },
      topic: DISPERSION,
    },
    {
      tex: "(n + i\\kappa)^2 = 1 + \\frac{\\omega_p^2}{\\omega_0^2 - \\omega^2 - i\\gamma\\omega}",
      text: {
        en: "Index n and absorption κ of one Lorentz line at ω₀ with width γ. The plasma frequency ω_p grows with the number of atoms. The figure uses ω_p² = 0.02 ω₀².",
        he: "מקדם השבירה n והבליעה κ של קו לורנץ אחד ב־ω₀ עם רוחב γ. תדירות הפלזמה ω_p גדלה עם מספר האטומים. באיור ⁦ω_p² = 0.02 ω₀²⁩.",
      },
      topic: DISPERSION,
    },
    {
      tex: "v_g = \\frac{c}{n + \\omega\\,\\dfrac{dn}{d\\omega}}",
      text: {
        en: "The group velocity. When dn/dω is negative enough the denominator drops below 1, and v_g is above c. When the denominator is negative, so is v_g.",
        he: "מהירות החבורה. כש־⁦dn/dω⁩ שלילי מספיק, המכנה יורד מתחת ל־1 ו־⁦v_g⁩ גדולה מ־c. כשהמכנה שלילי, גם ⁦v_g⁩ שלילית.",
      },
      topic: GROUP,
    },
    {
      tex: "\\Delta t \\approx \\frac{\\alpha L}{\\gamma}",
      text: {
        en: "How early the peak of a long pulse comes out at the centre of a weak line. The light is dimmed to e^(−αL), so a larger lead costs almost all of the light.",
        he: "בכמה מקדים השיא של פולס ארוך במרכז של קו חלש. האור נחלש פי ⁦e^(−αL)⁩, ולכן הקדמה גדולה יותר עולה כמעט בכל האור.",
      },
      topic: GROUP,
    },
  ],
  table: {
    title: { en: "One line, frequency by frequency", he: "קו אחד, תדירות אחר תדירות" },
    intro: {
      en: "Calculated for the line in the first figure, with a width of 0.1 ω₀. The last column is the light left after a path of one vacuum wavelength.",
      he: "מחושב לקו שבאיור הראשון, ברוחב ⁦0.1 ω₀⁩. העמודה האחרונה היא האור שנשאר אחרי דרך של אורך גל אחד בריק.",
    },
    header: [
      { en: "Frequency", he: "תדירות" },
      { en: "Index n", he: "מקדם שבירה n" },
      { en: "Phase velocity", he: "מהירות מופע" },
      { en: "Group velocity", he: "מהירות חבורה" },
      { en: "Light left", he: "אור שנשאר" },
    ],
    rows: [
      ["0.60 ω₀", "1.015", "0.98 c", "0.97 c", "98%"],
      ["0.80 ω₀", "1.026", "0.97 c", "0.90 c", "93%"],
      ["0.90 ω₀", "1.042", "0.96 c", "0.80 c", "78%"],
      ["1.00 ω₀", "1.005", "1.00 c", "−1.02 c", "29%"],
      ["1.10 ω₀", "0.962", "1.04 c", "0.82 c", "77%"],
      ["1.20 ω₀", "0.979", "1.02 c", "0.91 c", "93%"],
      ["1.40 ω₀", "0.990", "1.01 c", "0.97 c", "98%"],
    ],
  },
  timeline: [
    {
      year: "1862",
      title: { en: "A prism that sorts colours backwards", he: "מנסרה שמסדרת את הצבעים הפוך" },
      text: {
        en: "The French physicist F.-P. Le Roux fills a prism with iodine vapour, which absorbs most of the visible spectrum between red and violet. It bends red light more than blue. He calls the effect abnormal.",
        he: "הפיזיקאי הצרפתי ⁦F.-P. Le Roux⁩ ממלא מנסרה באדי יוד, שבולעים את רוב הספקטרום הנראה בין האדום לסגול. היא שוברת אור אדום יותר מכחול. הוא קורא לתופעה חריגה.",
      },
    },
    {
      year: "1870–1871",
      title: { en: "Dyes, and a rule", he: "צבענים, וכלל" },
      text: {
        en: "In Denmark Christian Christiansen finds the same in a solution of the dye fuchsine. August Kundt then shows it in many substances, always beside their absorption lines.",
        he: "בדנמרק כריסטיאן כריסטיאנסן מוצא אותו דבר בתמיסה של הצבען פוקסין. אחריו אוגוסט קונדט מראה אותו בחומרים רבים, תמיד ליד קווי הבליעה שלהם.",
      },
    },
    {
      year: "1880",
      title: { en: "The curve made visible", he: "העקומה נראית לעין" },
      text: {
        en: "Kundt sends a spectrum through a cone of burning sodium that acts as a second, crossed prism. The spectrum bends into a graph of the index, with a break at the sodium lines.",
        he: "קונדט מעביר ספקטרום דרך חרוט של נתרן בוער, שפועל כמנסרה שנייה ומוצלבת. הספקטרום מתעקם לגרף של מקדם השבירה, עם קטיעה בקווי הנתרן.",
      },
    },
    {
      year: "1914",
      title: { en: "The front never beats light", he: "החזית לא עוקפת את האור" },
      text: {
        en: "Relativity seems to clash with group velocities above c. Arnold Sommerfeld and Léon Brillouin calculate how a pulse with a sudden start crosses an absorbing medium, and prove that its front moves at c.",
        he: "נראה שתורת היחסות מתנגשת עם מהירויות חבורה מעל c. ארנולד זומרפלד ולאון ברילואן מחשבים איך פולס עם התחלה פתאומית עובר בתווך בולע, ומוכיחים שהחזית שלו נעה ב־c.",
      },
    },
    {
      year: "1982",
      title: { en: "A negative velocity, measured", he: "מהירות שלילית, במדידה" },
      text: {
        en: "[[person:steven-chu|Steven Chu]] and S. Wong at Bell Laboratories time picosecond pulses through gallium phosphide with nitrogen, tuned to an absorption line. The pulse keeps its shape and follows the group velocity even where that is above c, infinite or negative.",
        he: "[[person:steven-chu|סטיבן צ׳ו]] ו־⁦S. Wong⁩ במעבדות בל מודדים פולסים של פיקו־שניות דרך גליום פוספיד עם חנקן, בתדירות של קו בליעה. הפולס שומר על צורתו ונע לפי מהירות החבורה גם כשהיא מעל c, אינסופית או שלילית.",
      },
    },
    {
      year: "2000",
      title: { en: "Fast light without the loss", he: "אור מהיר בלי ההפסד" },
      text: {
        en: "Wang, Kuzmich and Dogariu use caesium vapour that amplifies at two close frequencies. Between them the index falls and nothing is absorbed. A pulse of 3.7 µs crosses the 6 cm cell and comes out 62 ns earlier than through vacuum, with c / v_g = −310.",
        he: "וואנג, קוזמיץ׳ ודוגריו משתמשים באדי צזיום שמגבירים אור בשתי תדירויות קרובות. ביניהן המקדם יורד ודבר לא נבלע. פולס של ⁦3.7 µs⁩ עובר תא של ⁦6 cm⁩ ויוצא ⁦62 ns⁩ מוקדם יותר מאשר בריק, עם ⁦c / v_g = −310⁩.",
      },
    },
    {
      year: "2003",
      title: { en: "The message is timed", he: "מודדים את ההודעה" },
      text: {
        en: "Stenner, Gauthier and Neifeld write a 0 or a 1 on pulses in fast-light potassium vapour. The peak is early, but the bit can be read no sooner than after vacuum, and in fact slightly later.",
        he: "סטנר, גוטייה וניפלד כותבים 0 או 1 על פולסים באדי אשלגן שבהם האור מהיר. השיא מקדים, אבל את הסיבית אי אפשר לקרוא מוקדם יותר מאשר אחרי מעבר בריק, ולמעשה קוראים אותה מעט מאוחר יותר.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between normal and anomalous dispersion?",
        he: "מה ההבדל בין נפיצה רגילה לנפיצה אנומלית?",
      },
      answer: {
        en: "In normal dispersion the index grows with frequency, so blue light bends more than red. In anomalous dispersion it falls with frequency. Normal dispersion is found in the clear regions between absorption lines, and anomalous dispersion inside the lines.",
        he: "בנפיצה רגילה מקדם השבירה גדל עם התדירות, ולכן אור כחול נשבר יותר מאדום. בנפיצה אנומלית הוא יורד עם התדירות. נפיצה רגילה נמצאת בתחומים השקופים בין קווי הבליעה, ונפיצה אנומלית בתוך הקווים.",
      },
    },
    {
      question: {
        en: "Does anomalous dispersion break relativity?",
        he: "האם נפיצה אנומלית סותרת את תורת היחסות?",
      },
      answer: {
        en: "No. Relativity limits how fast a cause can have an effect, and so how fast news can travel. The peak of a smooth pulse is not news, because its front already announces it. An unexpected change in the pulse never arrives before light through vacuum.",
        he: "לא. תורת היחסות מגבילה כמה מהר סיבה יכולה להשפיע, ולכן כמה מהר ידיעה יכולה לעבור. השיא של פולס חלק אינו ידיעה, כי החזית כבר מבשרת עליו. שינוי לא צפוי בפולס אף פעם לא מגיע לפני אור שעבר בריק.",
      },
    },
    {
      question: {
        en: "Can the refractive index be less than 1?",
        he: "האם מקדם השבירה יכול להיות קטן מ־1?",
      },
      answer: {
        en: "Yes, just above an absorption line, and there the crests of the wave move faster than c. Crests of a steady wave carry no message. In the table the index is 0.979 at 1.20 ω₀, while a pulse of that frequency travels at 0.91 c.",
        he: "כן, מיד מעל קו בליעה, ושם פסגות הגל נעות מהר יותר מ־c. פסגות של גל קבוע לא נושאות הודעה. בטבלה המקדם הוא 0.979 ב־⁦1.20 ω₀⁩, ובכל זאת פולס בתדירות הזאת נע ב־⁦0.91 c⁩.",
      },
    },
    {
      question: {
        en: "Why don't we see anomalous dispersion in a glass prism?",
        he: "למה לא רואים נפיצה אנומלית במנסרת זכוכית?",
      },
      answer: {
        en: "Clear glass has no absorption line in the visible range, which is what makes it clear. All visible light lies between its ultraviolet and infrared lines, on the rising part of the curve. A prism filled with a strong dye or with sodium vapour does show it.",
        he: "לזכוכית שקופה אין קו בליעה בתחום הנראה, ולכן היא שקופה. כל האור הנראה נמצא בין הקווים שלה באולטרה־סגול לאלה שבאינפרה־אדום, בחלק העולה של העקומה. מנסרה מלאה בצבען חזק או באדי נתרן כן מראה את התופעה.",
      },
    },
  ],
  related: [
    "optical-dispersion-term",
    "refractive-index",
    "group-velocity-em",
    "phase-velocity",
    "resonance",
    "damping",
    "spectral-line",
    "abbe-number",
  ],
  links: [
    {
      url: "https://skullsinthestars.com/2024/05/08/robert-williams-wood-and-the-mystery-of-anomalous-dispersion-1901/",
      label: {
        en: "The history of anomalous dispersion from Le Roux to Wood, with the original papers",
        he: "ההיסטוריה של הנפיצה האנומלית מ־⁦Le Roux⁩ ועד ווד, עם המאמרים המקוריים",
      },
      publisher: "Skulls in the Stars",
    },
    {
      url: "https://arxiv.org/abs/1302.2586",
      label: {
        en: "Macke and Ségard: from the forerunners of Sommerfeld and Brillouin to optical precursors",
        he: "⁦Macke, Ségard⁩: מהגלים המקדימים של זומרפלד וברילואן אל האופטיקה של היום",
      },
      publisher: "arXiv",
    },
    {
      url: "https://doi.org/10.1103/PhysRevLett.48.738",
      label: {
        en: "Chu and Wong: linear pulse propagation in an absorbing medium (abstract)",
        he: "צ׳ו ווונג: התקדמות פולס בתווך בולע (תקציר)",
      },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://www.atmosp.physics.utoronto.ca/~dbj/PHY353/papers/wang_etal2000.pdf",
      label: {
        en: "Wang, Kuzmich and Dogariu: gain-assisted superluminal light propagation",
        he: "וואנג, קוזמיץ׳ ודוגריו: אור מהיר מהאור בעזרת הגבר",
      },
      publisher: "Nature 406, 277",
    },
    {
      url: "https://today.duke.edu/2003/10/lightspeed1016.html",
      label: {
        en: "The speed of information in fast light, 2003",
        he: "מהירות המידע באור מהיר, 2003",
      },
      publisher: "Duke University",
    },
    {
      url: "https://www.rp-photonics.com/chromatic_dispersion.html",
      label: {
        en: "Chromatic dispersion and the second meaning of the term",
        he: "נפיצה כרומטית והמשמעות השנייה של המונח",
      },
      publisher: "RP Photonics",
    },
  ],
};
