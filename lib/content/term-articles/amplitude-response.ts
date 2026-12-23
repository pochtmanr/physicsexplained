import type { TermArticle } from "./types";

export const amplitudeResponse: TermArticle = {
  seo: {
    title: {
      en: "Amplitude Response: the Curve, Phase and Decibels",
      he: "תגובת משרעת: העקומה, המופע והדציבלים",
    },
    description: {
      en: "Amplitude response shows how strongly a system answers at each frequency. Read its three zones, its phase and its decibels, on a working seismometer.",
      he: "תגובת משרעת מראה כמה חזק מערכת מגיבה בכל תדירות. קראו את שלושת אזורי העקומה, את המופע ואת הדציבלים, על סייסמומטר פעיל.",
    },
  },
  definition: [
    {
      en: "The amplitude response of a system is a curve that shows how large its steady vibration is at each frequency of the thing that drives it. You keep the strength of the push the same, change only its frequency, and record how far the system moves once it has settled.",
      he: "תגובת המשרעת של מערכת היא עקומה שמראה כמה גדולה התנודה המיוצבת שלה בכל תדירות של הגורם שמניע אותה. שומרים על עוצמת הדחיפה, משנים רק את התדירות, ורושמים כמה המערכת נעה אחרי שהתייצבה.",
    },
    {
      en: "It answers a practical question: what will this thing pass on, what will it exaggerate, and what will it ignore? A loudspeaker should treat all notes alike, so its curve should be flat. A radio tuner should pick out one station, so its curve should be a needle. The word *frequency response* usually means the same curve together with its partner, the phase.",
      he: "היא עונה על שאלה מעשית: מה הדבר הזה יעביר הלאה, מה הוא יגזים ומאילו דברים הוא יתעלם? רמקול צריך להתייחס לכל הצלילים באותה מידה, ולכן העקומה שלו צריכה להיות שטוחה. מקלט רדיו צריך לבחור תחנה אחת, ולכן העקומה שלו צריכה להיות מחט. המונח *תגובת תדר* מציין בדרך כלל את אותה עקומה יחד עם בת הזוג שלה, המופע.",
    },
    {
      scene: "ResonanceCurveScene",
      caption: {
        en: "The amplitude response of a pushed oscillator, with its phase below. Slide the push frequency from slow to fast and read three zones: a level start, a peak near the natural frequency, and a fall towards zero. The lower curve shows the lag of the motion behind the push at the same frequency.",
        he: "תגובת המשרעת של מתנד שדוחפים אותו, והמופע מתחתיה. הזיזו את תדירות הדחיפה מאיטית למהירה וקראו שלושה אזורים: התחלה ישרה, שיא ליד התדירות הטבעית וירידה לכיוון אפס. העקומה התחתונה מראה את הפיגור של התנועה אחרי הדחיפה באותה תדירות.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Three zones, three masters", he: "שלושה אזורים, שלושה שליטים" },
      blocks: [
        {
          en: "Take a mass on a spring with some friction. In each part of the curve a different property decides how far it moves. When the push is slow, the spring does. The mass follows the force, and the amplitude is the force divided by the stiffness, the same as for a steady push. Making the mass heavier changes nothing here.",
          he: "קחו מסה על קפיץ עם מעט חיכוך. בכל חלק של העקומה תכונה אחרת קובעת כמה היא זזה. כשהדחיפה איטית, הקפיץ קובע. המסה עוקבת אחרי הכוח, והמשרעת היא הכוח חלקי קשיחות הקפיץ, כמו בדחיפה קבועה. מסה כבדה יותר לא משנה כאן דבר.",
        },
        {
          en: "When the push is fast, the mass does. The force turns round before the mass has got anywhere, and each doubling of the frequency leaves a quarter of the motion. A stiffer spring changes almost nothing. Between the two, around the [[term:resonance|resonance]], the pull of the spring and the inertia of the mass cancel, and only the [[term:damping|damping]] is left to hold the motion back.",
          he: "כשהדחיפה מהירה, המסה קובעת. הכוח מתהפך לפני שהמסה מספיקה להגיע לאנשהו, וכל הכפלה של התדירות משאירה רבע מהתנועה. קפיץ קשיח יותר כמעט לא משנה דבר. בין השניים, סביב ה[[term:resonance|תהודה]], משיכת הקפיץ וההתמדה של המסה מבטלות זו את זו, ורק ה[[term:damping|ריסון]] נשאר כדי לבלום את התנועה.",
        },
        {
          en: "So to calm a rattle, first find its zone. Below the peak, stiffen it. Above the peak, add mass. At the peak, neither helps as much as friction. The height and width of the peak are both set by the [[term:q-factor|Q factor]], and the [[term:resonance|article on resonance]] follows them through bridges, glasses and clocks.",
          he: "לכן, כדי להשתיק רטט, קודם מוצאים באיזה אזור הוא. מתחת לשיא מקשיחים. מעל השיא מוסיפים מסה. בשיא עצמו שניהם עוזרים פחות מחיכוך. את הגובה ואת הרוחב של השיא קובע [[term:q-factor|גורם האיכות]], ו[[term:resonance|הערך על תהודה]] עוקב אחריהם בגשרים, בכוסות ובשעונים.",
        },
      ],
    },
    {
      title: { en: "The phase that goes with it", he: "המופע שנלווה אליה" },
      blocks: [
        {
          en: "The size of the motion is half of the answer. The other half is its timing. In the spring zone the mass moves in step with the push. In the mass zone it moves opposite to it. At the natural frequency it is a quarter of a cycle behind. The change is gradual when the damping is heavy and abrupt when it is light.",
          he: "גודל התנועה הוא חצי מהתשובה. החצי השני הוא התזמון שלה. באזור של הקפיץ המסה נעה יחד עם הדחיפה. באזור של המסה היא נעה הפוך לה. בתדירות הטבעית היא מפגרת ברבע מחזור. כשהריסון חזק המעבר הדרגתי, וכשהוא חלש המעבר חד.",
        },
        {
          en: "Phase matters as soon as a signal holds more than one frequency. A click or an earthquake is a sum of many sine waves. If a system passes them all at full size but delays some more than others, they no longer add up to the same shape. An instrument keeps a waveform intact only if its amplitude response is flat and its phase lag grows in proportion to the frequency, so that every part is late by the same time.",
          he: "למופע יש חשיבות ברגע שבאות מכיל יותר מתדירות אחת. נקישה או רעידת אדמה הן סכום של הרבה גלי סינוס. אם מערכת מעבירה את כולם בגודל מלא אבל מעכבת חלק מהם יותר מאחרים, הם כבר לא מסתכמים לאותה צורה. מכשיר שומר על צורת הגל רק אם תגובת המשרעת שלו שטוחה והפיגור שלו גדל ביחס לתדירות, כך שכל הרכיבים מאחרים באותו זמן.",
        },
      ],
    },
    {
      title: { en: "Why the curve is drawn in decibels", he: "למה מציירים את העקומה בדציבלים" },
      blocks: [
        {
          en: "A response can run from a hundred times the input to a hundredth of it. On an ordinary scale the peak would fill the page and the rest would lie flat on the axis. The *decibel* solves this by counting ratios. For amplitudes, 20 dB means ten times as large, 6 dB about twice, and 0 dB no change. Minus 3 dB is a factor of 0.71 in amplitude, which is half the energy, and it is the usual mark for the edge of a working range. The frequency axis goes in equal ratios as well.",
          he: "תגובה יכולה לנוע בין פי מאה מהכניסה למאית ממנה. בסקלה רגילה השיא היה ממלא את הדף, וכל השאר היה שוכב על הציר. ה*דציבל* פותר זאת בכך שהוא סופר יחסים. במשרעות, ⁦20 dB⁩ הם פי עשרה, ⁦6 dB⁩ הם בערך פי שניים, ו־⁦0 dB⁩ הוא ללא שינוי. מינוס ⁦3 dB⁩ הוא פי 0.71 במשרעת, כלומר חצי מהאנרגיה, וזה הסימן המקובל לקצה של תחום עבודה. גם ציר התדירות מתקדם ביחסים שווים.",
        },
        {
          en: "On such a chart the zones become straight lines. A quarter of the motion for every doubling of the frequency is a slope of −12 dB per octave. And when a signal passes through several devices one after another, their curves in decibels are simply added.",
          he: "בתרשים כזה האזורים הופכים לקווים ישרים. רבע מהתנועה בכל הכפלה של התדירות הוא שיפוע של ⁦−12 dB⁩ לאוקטבה. וכשאות עובר דרך כמה התקנים בזה אחר זה, פשוט מחברים את העקומות שלהם בדציבלים.",
        },
      ],
    },
    {
      title: { en: "A seismometer, seen from both sides", he: "סייסמומטר, משני הצדדים" },
      blocks: [
        {
          en: "How do you measure the motion of the ground when you are standing on it? Hang a heavy mass on a soft spring. When the frame shakes fast, the mass is too sluggish to follow, so it stays almost still, and a pen between the two draws the ground's motion. When the ground moves slowly, the mass goes along for the ride and the pen has nothing to write.",
          he: "איך מודדים את תנועת הקרקע כשעומדים עליה? תולים מסה כבדה על קפיץ רך. כשהמסגרת רועדת מהר, המסה איטית מכדי לעקוב, ולכן היא נשארת כמעט במקומה, ועט ביניהן מצייר את תנועת הקרקע. כשהקרקע נעה לאט, המסה נוסעת יחד איתה, ולעט אין מה לכתוב.",
        },
        {
          scene: "SeismometerResponseScene",
          caption: {
            en: "One mass on one spring, with two response curves. The pen shows the mass against its shaking frame, and records fast motion faithfully. The mass itself shows the opposite: it rides along with slow shaking and stays still in fast shaking. With a Q near 0.7 there is no peak, and the pen's flat range begins at the natural frequency.",
            he: "מסה אחת על קפיץ אחד, ושתי עקומות תגובה. העט מראה את המסה ביחס למסגרת הרועדת, ורושם תנועה מהירה בנאמנות. המסה עצמה מראה את ההפך: היא נוסעת עם רעידה איטית ונשארת במקומה ברעידה מהירה. כש־Q קרוב ל־0.7 אין שיא, והתחום השטוח של העט מתחיל בתדירות הטבעית.",
          },
        },
        {
          en: "The first seismographs had almost no damping. Once a strong wave had set the pendulum swinging it went on by itself and blotted out the waves that came later. Today's broadband instruments are damped and corrected electronically: one of them, the STS-2, records ground *velocity* evenly from periods of 120 seconds to about 10 Hz. The other curve in the figure is useful too. Put a noisy machine, or a sensitive microscope, on soft mounts, and above 1.41 times the natural frequency less shaking gets through.",
          he: "לסייסמוגרפים הראשונים כמעט לא היה ריסון. אחרי שגל חזק הניע את המטוטלת, היא המשיכה להתנדנד מעצמה והסתירה את הגלים שהגיעו אחריו. המכשירים רחבי הסרט של ימינו מרוסנים ומתוקנים אלקטרונית: אחד מהם, STS-2, רושם את *מהירות* הקרקע באופן אחיד, מזמני מחזור של 120 שניות ועד ⁦10 Hz⁩ בערך. גם העקומה השנייה באיור שימושית. הניחו מכונה רועשת או מיקרוסקופ רגיש על תושבות רכות, ומעל פי 1.41 מהתדירות הטבעית עוברת פחות רעידה.",
        },
      ],
    },
    {
      title: { en: "Loudspeakers and buildings", he: "רמקולים ובניינים" },
      blocks: [
        {
          en: "A loudspeaker cone in a closed box is a mass on a spring made of its suspension and the trapped air. The sound it makes at low notes follows the *acceleration* of the cone, and the acceleration has the same curve as the seismometer's pen: flat above the resonance, falling at 12 dB per octave below it. Designers therefore place the resonance at the bottom of the range they want. With a total Q of 0.707 the curve is as flat as it can be. A higher Q gives a bump in the bass, and a lower one a slow droop.",
          he: "חרוט של רמקול בתיבה סגורה הוא מסה על קפיץ, שעשוי מהמתלה שלו ומהאוויר הכלוא. בצלילים נמוכים הקול שהוא מפיק הולך לפי ה*תאוצה* של החרוט, ולתאוצה יש אותה עקומה כמו לעט של הסייסמומטר: שטוחה מעל התהודה, ויורדת ב־⁦12 dB⁩ לאוקטבה מתחתיה. לכן המתכננים ממקמים את התהודה בתחתית התחום הרצוי. כש־Q הכולל הוא 0.707 העקומה שטוחה ככל האפשר. Q גבוה יותר נותן בליטה בבס, ונמוך יותר נותן דעיכה איטית.",
        },
        {
          en: "Engineers who design for earthquakes use a relative of this curve, the *response spectrum*. They feed one recorded earthquake to many imaginary oscillators, each with its own natural period, and plot the largest motion each of them reaches. The damping is usually taken as 5% of critical, which is a Q of 10. The designer looks up the period of the planned building and reads off what it must withstand. It is not quite an amplitude response, since an earthquake is a short burst and not a settled sine wave.",
          he: "מהנדסים שמתכננים לרעידות אדמה משתמשים בקרובת משפחה של העקומה, *ספקטרום התגובה*. הם מזינים רעידה מוקלטת אחת למתנדים דמיוניים רבים, לכל אחד זמן מחזור טבעי משלו, ומשרטטים את התנועה הגדולה ביותר שכל אחד מהם מגיע אליה. הריסון נלקח בדרך כלל כ־5% מהקריטי, כלומר Q של 10. המתכנן מוצא את זמן המחזור של הבניין המתוכנן וקורא במה הוא צריך לעמוד. זו לא בדיוק תגובת משרעת, כי רעידת אדמה היא פרץ קצר ולא גל סינוס מיוצב.",
        },
      ],
    },
    {
      title: { en: "How it is measured", he: "איך מודדים אותה" },
      blocks: [
        {
          en: "The direct way is to drive the system with a pure tone, wait, note the amplitude, and move on to the next frequency. The waiting matters. The old motion needs about Q cycles to die down to 4%, so a sweep that hurries past a sharp peak draws it too low. The quick way is to hit the system once, or feed it noise, and let a computer split what comes out into frequencies.",
          he: "הדרך הישירה היא להניע את המערכת בצליל טהור, לחכות, לרשום את המשרעת ולעבור לתדירות הבאה. ההמתנה חשובה. לתנועה הישנה נדרשים בערך Q מחזורים כדי לדעוך ל־4%, ולכן סריקה שממהרת על פני שיא חד מציירת אותו נמוך מדי. הדרך המהירה היא להכות במערכת פעם אחת, או להזין לה רעש, ולתת למחשב לפרק את מה שיוצא לתדירויות.",
        },
        {
          en: "Both give the same curve only while the system is *linear*, which means that twice the push gives twice the motion. Drive a spring too hard and the curve itself changes shape, so that it no longer belongs to the system alone but also to the strength of the push. The [[/classical-mechanics/damped-and-driven-oscillations|topic on damped and driven oscillations]] starts from the equation of motion.",
          he: "שתי הדרכים נותנות אותה עקומה רק כל עוד המערכת *ליניארית*, כלומר דחיפה כפולה נותנת תנועה כפולה. אם מניעים קפיץ חזק מדי, צורת העקומה עצמה משתנה, והיא כבר לא תלויה רק במערכת אלא גם בעוצמת הדחיפה. [[/classical-mechanics/damped-and-driven-oscillations|הנושא על תנודות מרוסנות ומאולצות]] מתחיל ממשוואת התנועה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "A(\\omega) = \\frac{F_0/m}{\\sqrt{\\left(\\omega_0^2-\\omega^2\\right)^2+\\left(\\omega_0\\,\\omega/Q\\right)^2}}",
      text: {
        en: "Amplitude response of a mass m driven by a force of peak size F₀ at angular frequency ω. ω₀ is the natural angular frequency and Q measures how light the damping is.",
        he: "תגובת המשרעת של מסה m שכוח בגודל מרבי F₀ מניע בתדירות זוויתית ω. ‏ω₀ היא התדירות הזוויתית הטבעית, ו־Q מודד כמה הריסון חלש.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    },
    {
      tex: "A \\approx \\frac{F_0}{k}\\ \\ (\\omega \\ll \\omega_0), \\qquad A \\approx \\frac{F_0}{m\\,\\omega^2}\\ \\ (\\omega \\gg \\omega_0)",
      text: {
        en: "The two ends of the curve. At low frequency only the stiffness k counts, at high frequency only the mass.",
        he: "שני הקצוות של העקומה. בתדירות נמוכה רק הקשיחות k חשובה, ובתדירות גבוהה רק המסה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    },
    {
      tex: "\\frac{A_{\\text{pen}}}{A_{\\text{ground}}} = \\frac{r^2}{\\sqrt{\\left(1-r^2\\right)^2+\\left(r/Q\\right)^2}}, \\qquad r = \\frac{f}{f_0}",
      text: {
        en: "Response of a seismometer: the motion of the mass against its frame, for ground that shakes at frequency f. The acceleration of a loudspeaker cone in a closed box has the same shape.",
        he: "התגובה של סייסמומטר: תנועת המסה ביחס למסגרת, כשהקרקע רועדת בתדירות f. לתאוצה של חרוט רמקול בתיבה סגורה יש אותה צורה.",
      },
    },
    {
      tex: "L = 20\\,\\log_{10}\\frac{A}{A_{\\text{ref}}}\\ \\text{dB}",
      text: {
        en: "Decibels for an amplitude. For energy or power the 20 becomes 10, and because energy goes as the amplitude squared, both give the same number.",
        he: "דציבלים של משרעת. באנרגיה או בהספק ה־20 הופך ל־10, ומכיוון שהאנרגיה יחסית לריבוע המשרעת, שתי הנוסחאות נותנות אותו מספר.",
      },
    },
    {
      tex: "Q = \\frac{1}{2\\zeta}",
      text: {
        en: "Engineers often give the damping as ζ, a fraction of the critical damping at which swinging just stops. A ζ of 0.05 is a Q of 10.",
        he: "מהנדסים נותנים לעיתים קרובות את הריסון כ־ζ, חלק מהריסון הקריטי שבו התנודה בדיוק נפסקת. ‏ζ של 0.05 הוא Q של 10.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    },
  ],
  table: {
    title: { en: "Damping and the shape of the curve", he: "הריסון וצורת העקומה" },
    intro: {
      en: "Calculated from the first formula. The peak is measured against the motion that a steady push of the same strength would give.",
      he: "מחושב מהנוסחה הראשונה. השיא נמדד ביחס לתזוזה שדחיפה קבועה באותה עוצמה הייתה נותנת.",
    },
    header: [
      { en: "Damping, share of critical", he: "ריסון, חלק מהקריטי" },
      { en: "Q", he: "Q" },
      { en: "Height of the peak", he: "גובה השיא" },
      { en: "Peak frequency", he: "תדירות השיא" },
    ],
    rows: [
      [
        { en: "1%", he: "1%" },
        { en: "50", he: "50" },
        { en: "× 50 (34 dB)", he: "⁦× 50 (34 dB)⁩" },
        { en: "1.000 f₀", he: "⁦1.000 f₀⁩" },
      ],
      [
        { en: "2%", he: "2%" },
        { en: "25", he: "25" },
        { en: "× 25 (28 dB)", he: "⁦× 25 (28 dB)⁩" },
        { en: "1.000 f₀", he: "⁦1.000 f₀⁩" },
      ],
      [
        { en: "5%", he: "5%" },
        { en: "10", he: "10" },
        { en: "× 10 (20 dB)", he: "⁦× 10 (20 dB)⁩" },
        { en: "0.997 f₀", he: "⁦0.997 f₀⁩" },
      ],
      [
        { en: "10%", he: "10%" },
        { en: "5", he: "5" },
        { en: "× 5.03 (14 dB)", he: "⁦× 5.03 (14 dB)⁩" },
        { en: "0.990 f₀", he: "⁦0.990 f₀⁩" },
      ],
      [
        { en: "20%", he: "20%" },
        { en: "2.5", he: "2.5" },
        { en: "× 2.55 (8.1 dB)", he: "⁦× 2.55 (8.1 dB)⁩" },
        { en: "0.959 f₀", he: "⁦0.959 f₀⁩" },
      ],
      [
        { en: "50%", he: "50%" },
        { en: "1", he: "1" },
        { en: "× 1.15 (1.2 dB)", he: "⁦× 1.15 (1.2 dB)⁩" },
        { en: "0.707 f₀", he: "⁦0.707 f₀⁩" },
      ],
      [
        { en: "70.7% or more", he: "70.7% או יותר" },
        { en: "0.707 or less", he: "0.707 או פחות" },
        { en: "no peak", he: "אין שיא" },
        { en: "–", he: "–" },
      ],
    ],
  },
  timeline: [
    {
      year: "1898",
      title: { en: "A pendulum that calms down", he: "מטוטלת שנרגעת" },
      text: {
        en: "Emil Wiechert in Göttingen begins to add damping to the seismograph, and by 1900 has a working instrument. Without the pendulum's own swinging on top, the later waves of an earthquake can be read.",
        he: "אמיל ויכרט בגטינגן מתחיל להוסיף ריסון לסייסמוגרף, ועד 1900 יש לו מכשיר פעיל. בלי הנדנוד של המטוטלת עצמה, אפשר לקרוא גם את הגלים המאוחרים של הרעידה.",
      },
    },
    {
      year: "1923",
      title: { en: "A unit for telephone lines", he: "יחידה לקווי טלפון" },
      text: {
        en: "The Bell System stops comparing its lines with a “mile of standard cable” and counts losses in a new logarithmic *transmission unit*. In January 1929 its journal announces a name for it: the decibel.",
        he: "חברת הטלפונים בל מפסיקה להשוות את הקווים שלה ל״מייל של כבל תקני״ וסופרת הפסדים ב*יחידת תמסורת* לוגריתמית חדשה. בינואר 1929 כתב העת שלה מודיע על השם: דציבל.",
      },
    },
    {
      year: "1925",
      title: { en: "The flat loudspeaker", he: "הרמקול השטוח" },
      text: {
        en: "Chester Rice and Edward Kellogg patent the moving-coil cone loudspeaker. Their key step is to put the cone's resonance below the range in use, so that its mass controls the motion and the output stays reasonably even.",
        he: "צ׳סטר רייס ואדוארד קלוג רושמים פטנט על רמקול החרוט בעל הסליל הנע. הצעד המרכזי שלהם הוא להציב את תהודת החרוט מתחת לתחום שבשימוש, כך שהמסה שלו שולטת בתנועה והעוצמה נשארת אחידה למדי.",
      },
    },
    {
      year: "1932",
      title: { en: "Buildings as oscillators", he: "בניינים כמתנדים" },
      text: {
        en: "Maurice Biot, in his doctoral thesis at Caltech, sets out the method of the response spectrum. George Housner begins to publish spectra calculated from real earthquake records in 1941.",
        he: "מוריס ביו מציג בעבודת הדוקטור שלו בקלטק את שיטת ספקטרום התגובה. ג׳ורג׳ האוזנר מתחיל לפרסם ב־1941 ספקטרומים שחושבו מהקלטות של רעידות אמיתיות.",
      },
    },
    {
      year: "1938",
      title: { en: "Two curves on one chart", he: "שתי עקומות בתרשים אחד" },
      text: {
        en: "Hendrik Bode at Bell Laboratories draws amplitude and phase against frequency as sets of straight lines, to keep amplifiers stable. These charts are now called Bode plots.",
        he: "הנדריק בודה במעבדות בל משרטט משרעת ומופע מול התדירות כאוסף של קווים ישרים, כדי לשמור על יציבות של מגברים. היום קוראים לתרשימים האלה דיאגרמות בודה.",
      },
    },
    {
      year: "1972",
      title: { en: "Loudspeaker boxes by calculation", he: "תיבות רמקול בחישוב" },
      text: {
        en: "Richard Small begins a series of papers that describe a loudspeaker in its box by a few measured numbers, among them the resonance frequency and Q. The amplitude response can now be chosen before the box is built.",
        he: "ריצ׳רד סמול מתחיל סדרת מאמרים שמתארים רמקול בתיבה בעזרת כמה מספרים מדודים, ובהם תדירות התהודה ו־Q. מעכשיו אפשר לבחור את תגובת המשרעת לפני שבונים את התיבה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is amplitude response in simple terms?", he: "מהי תגובת משרעת במילים פשוטות?" },
      answer: {
        en: "A graph of how strongly something vibrates when you shake it slowly, faster and faster still, always with the same strength.",
        he: "גרף שמראה כמה חזק משהו רוטט כשמנענעים אותו לאט, מהר יותר ועוד יותר מהר, תמיד באותה עוצמה.",
      },
    },
    {
      question: {
        en: "What is the difference between amplitude response and frequency response?",
        he: "מה ההבדל בין תגובת משרעת לתגובת תדר?",
      },
      answer: {
        en: "The frequency response has two parts, amplitude and phase. The amplitude response is the first of them. In audio, people often say frequency response and show only the amplitude.",
        he: "לתגובת תדר יש שני חלקים, משרעת ומופע. תגובת המשרעת היא הראשון מביניהם. בתחום השמע אומרים לעיתים קרובות תגובת תדר ומציגים רק את המשרעת.",
      },
    },
    {
      question: {
        en: "Is amplitude response the same as resonance?",
        he: "האם תגובת משרעת ותהודה הן אותו דבר?",
      },
      answer: {
        en: "No. The amplitude response is the whole curve. [[term:resonance|Resonance]] is what happens at its peak. A heavily damped system has an amplitude response but no resonance peak.",
        he: "לא. תגובת המשרעת היא העקומה כולה. [[term:resonance|תהודה]] היא מה שקורה בשיא שלה. למערכת מרוסנת מאוד יש תגובת משרעת, אבל אין לה שיא תהודה.",
      },
    },
    {
      question: { en: "What does ±3 dB mean in a specification?", he: "מה המשמעות של ±3 dB במפרט?" },
      answer: {
        en: "Over the stated range the amplitude stays between 0.71 and 1.41 times the reference value. Without such a figure, a claim like “20 Hz to 20 kHz” says little, because it does not tell how weak the ends are.",
        he: "בכל התחום המוצהר המשרעת נשארת בין 0.71 ל־1.41 מערך הייחוס. בלי מספר כזה, הצהרה כמו ״⁦20 Hz⁩ עד ⁦20 kHz⁩״ אומרת מעט, כי היא לא מגלה כמה הקצוות חלשים.",
      },
    },
    {
      question: {
        en: "Why does the amplitude fall at high frequency?",
        he: "למה המשרעת יורדת בתדירות גבוהה?",
      },
      answer: {
        en: "Because of inertia. The force reverses before the mass has had time to travel, so the faster it alternates, the shorter the trip.",
        he: "בגלל ההתמדה. הכוח מתהפך לפני שהמסה הספיקה לעבור דרך, ולכן ככל שהוא מתחלף מהר יותר, הדרך קצרה יותר.",
      },
    },
  ],
  related: ["resonance", "q-factor", "damping", "forced-oscillation", "phase", "simple-harmonic-oscillator", "frequency"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
      label: { en: "Forced oscillations: the amplitude formula", he: "תנודות מאולצות: נוסחת המשרעת" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Frequency_response",
      label: { en: "Frequency response and how it is measured", he: "תגובת תדר ואיך מודדים אותה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://amtseismo.github.io/EPS164/seismic-instrumentation",
      label: { en: "Seismometers as damped oscillators", he: "סייסמומטרים כמתנדים מרוסנים" },
      publisher: "EPS 164 course notes",
    },
    {
      url: "https://epic.earthscope.org/content/instrumentation/sensors/broadband-sensors/sts-2-bb-sensor",
      label: { en: "The STS-2 broadband seismometer", he: "הסייסמומטר רחב הסרט STS-2" },
      publisher: "EarthScope",
    },
    {
      url: "https://www.ebsco.com/research-starters/history/inverted-pendulum-seismograph",
      label: { en: "Wiechert's damped seismograph", he: "הסייסמוגרף המרוסן של ויכרט" },
      publisher: "EBSCO",
    },
    {
      url: "https://www.mikrocontroller.net/attachment/525872/Bell_definition_of_db.pdf",
      label: {
        en: "W. H. Martin, Decibel: the name for the transmission unit (1929)",
        he: "ו׳ ה׳ מרטין, דציבל: השם של יחידת התמסורת (1929)",
      },
      publisher: "Bell System Technical Journal",
    },
    {
      url: "https://en.wikipedia.org/wiki/Loudspeaker",
      label: { en: "Rice, Kellogg and the moving-coil loudspeaker", he: "רייס, קלוג והרמקול בעל הסליל הנע" },
      publisher: "Wikipedia",
    },
    {
      url: "https://meggitt-vibro.github.io/teaching/mlsd/Week%209.pdf",
      label: { en: "The response of a closed-box loudspeaker", he: "התגובה של רמקול בתיבה סגורה" },
      publisher: "J. Meggitt, lecture notes",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thiele/Small_parameters",
      label: { en: "The loudspeaker numbers of Thiele and Small", he: "המספרים של תיל וסמול לרמקולים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://iitk.ac.in/nicee/wcee/article/14_S07-012.PDF",
      label: { en: "The origin of the response spectrum method", he: "מקור השיטה של ספקטרום התגובה" },
      publisher: "World Conference on Earthquake Engineering",
    },
    {
      url: "https://en.wikipedia.org/wiki/Response_spectrum",
      label: { en: "The response spectrum and its 5% damping", he: "ספקטרום התגובה והריסון של 5%" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hendrik_Wade_Bode",
      label: { en: "Hendrik Bode and his plots", he: "הנדריק בודה והדיאגרמות שלו" },
      publisher: "Wikipedia",
    },
  ],
};
