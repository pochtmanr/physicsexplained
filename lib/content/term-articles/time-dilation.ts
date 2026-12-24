import type { TermArticle } from "./types";

export const timeDilation: TermArticle = {
  seo: {
    title: { en: "Time Dilation: Meaning, Formula and Measured Examples", he: "התארכות הזמן: משמעות, נוסחה ודוגמאות מדודות" },
    description: {
      en: "Time dilation means that a moving clock runs slow. The formula, the graph of the Lorentz factor, and real measurements with muons, aircraft, GPS and ions.",
      he: "התארכות הזמן פירושה ששעון נע הולך לאט. הנוסחה, הגרף של גורם לורנץ, ומדידות אמיתיות עם מואונים, מטוסים, לווייני ⁦GPS⁩ ויונים.",
    },
  },
  definition: [
    {
      en: "Time dilation is the slowing of a moving clock, as measured in a frame in which it moves. If a clock flies past you at speed $v$, its ticks last longer than those of your own clocks by the factor $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. It holds for every process: watches, atoms, heartbeats.",
      he: "התארכות הזמן היא ההאטה של שעון נע, כפי שמודדים אותה במערכת שבה הוא נע. אם שעון חולף על פניכם במהירות $v$, התקתוקים שלו ארוכים מאלה של השעונים שלכם לפי הגורם $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. זה נכון לכל תהליך: שעוני יד, אטומים, פעימות לב.",
    },
    {
      en: "It is not a fault of the clock, and it is not an illusion caused by the time that light takes to reach you. That time has already been allowed for. Someone who travels with the clock notices nothing unusual about it.",
      he: "זה לא פגם בשעון, וזו לא אשליה שנוצרת בגלל הזמן שלוקח לאור להגיע אליכם. את הזמן הזה כבר הביאו בחשבון. מי שנוסע עם השעון לא מבחין בו בשום דבר חריג.",
    },
    {
      en: "The time shown by one clock that is present at two events is the [[term:proper-time|proper time]] $\\Delta\\tau$ between them. In a frame where that clock moves, the two events happen at different places, and two clocks are needed to time them. The time between them there is $\\Delta t = \\gamma\\,\\Delta\\tau$, and it is always longer.",
      he: "הזמן שמראה שעון אחד שנוכח בשני אירועים הוא [[term:proper-time|הזמן העצמי]] $\\Delta\\tau$ ביניהם. במערכת שבה השעון הזה נע, שני האירועים קורים במקומות שונים, וצריך שני שעונים כדי למדוד את זמניהם. הזמן ביניהם שם הוא $\\Delta t = \\gamma\\,\\Delta\\tau$, והוא תמיד ארוך יותר.",
    },
    {
      scene: "GammaCurveScene",
      caption: {
        en: "The Lorentz factor stays near 1 and then climbs without limit. Move the clock along the curve and read what it shows after one hour of yours. The two ringed marks are measured with ions and with muons, and the dashed line is the formula for low speeds.",
        he: "גורם לורנץ נשאר קרוב ל־1, ואז מטפס בלי גבול. הזיזו את השעון לאורך העקומה, וקראו מה הוא מראה אחרי שעה אחת שלכם. שני הסימנים המוקפים בטבעת נמדדו ביונים ובמואונים, והקו המקווקו הוא הנוסחה למהירויות נמוכות.",
      },
    },
    {
      en: "At everyday speeds the effect is tiny. An airliner at 250 m/s makes a clock run slow by about three parts in ten trillion, which is why nobody noticed before the twentieth century. At 0.6 of the speed of light a clock shows 48 minutes for each of our hours, and at 0.995 only 6 minutes.",
      he: "במהירויות של יום־יום האפקט זעיר. מטוס נוסעים במהירות ⁦250 m/s⁩ גורם לשעון ללכת לאט בשלושה חלקים בעשרה טריליון בערך, ולכן איש לא שם לב לזה לפני המאה ה־20. ב־0.6 ממהירות האור שעון מראה 48 דקות על כל שעה שלנו, וב־0.995 רק 6 דקות.",
    },
  ],
  sections: [
    {
      title: { en: "Each clock is slow for the other", he: "כל שעון איטי בעיני האחר" },
      blocks: [
        {
          en: "Motion is relative. If two rockets pass, each finds the other's clock slow. That sounds like a contradiction, but look at how the test is done. To time one moving clock you need two of your own, a little way apart, that have been set together. The other crew objects that yours were not set together, because the two crews [[term:simultaneity-relative|disagree about what happens at the same time]]. Both descriptions are complete, and they fit.",
          he: "התנועה יחסית. אם שתי רקטות חולפות זו על פני זו, כל אחת מהן מוצאת שהשעון של האחרת הולך לאט. זה נשמע כמו סתירה, אבל הסתכלו איך עורכים את הבדיקה. כדי למדוד שעון נע אחד צריך שני שעונים משלכם, במרחק מה זה מזה, שכוונו לאותה שעה. הצוות האחר טוען שהשעונים שלכם לא כוונו לאותה שעה, כי שני הצוותים [[term:simultaneity-relative|חלוקים בשאלה מה קורה באותו זמן]]. שני התיאורים שלמים, והם מתיישבים זה עם זה.",
        },
        {
          en: "It is different when a clock goes away and comes back. Then the two clocks can be compared side by side, and the one that turned round shows less time. The travelling one has changed frames on the way, and the other has not. Aircraft and storage rings have shown this directly.",
          he: "המצב שונה כששעון יוצא לדרך וחוזר. אז אפשר להשוות בין שני השעונים זה ליד זה, וזה שהסתובב וחזר מראה פחות זמן. השעון הנוסע החליף מערכת בדרך, והאחר לא. מטוסים וטבעות אגירה הראו את זה ישירות.",
        },
        {
          en: "The [[term:light-clock|light clock]] is the simplest way to see where the factor comes from, and the [[/relativity/time-dilation|topic on time dilation]] derives it step by step.",
          he: "[[term:light-clock|שעון האור]] הוא הדרך הפשוטה ביותר לראות מאיפה בא הגורם, ו[[/relativity/time-dilation|הנושא על התארכות הזמן]] גוזר אותו צעד אחר צעד.",
        },
      ],
    },
    {
      title: { en: "Muons that live too long", he: "מואונים שחיים יותר מדי זמן" },
      blocks: [
        {
          en: "A muon at rest lives 2.2 microseconds on average. Cosmic rays make muons high in the air, and they race down at almost the speed of light. In 2.2 microseconds light itself covers only 660 metres, so few should get far. Yet they arrive at sea level in great numbers.",
          he: "מואון במנוחה חי בממוצע 2.2 מיקרו־שניות. קרניים קוסמיות יוצרות מואונים גבוה באוויר, והם דוהרים למטה כמעט במהירות האור. ב־2.2 מיקרו־שניות גם האור עצמו עובר רק 660 מטר, ולכן מעטים היו אמורים להגיע רחוק. ובכל זאת הם מגיעים לגובה פני הים בהמוניהם.",
        },
        {
          en: "In the early 1960s David Frisch and James Smith measured this. High on Mount Washington they counted 568 muons in one hour, with speeds between 0.9950 and 0.9954 of the speed of light. The trip to their second station, 1,907 metres lower and close to sea level, takes 6.4 microseconds, almost three mean lives. Without time dilation about 27 should have been left. In an hour there they counted 412.",
          he: "בתחילת שנות ה־60 מדדו את זה דייוויד פריש וג׳יימס סמית. גבוה על הר וושינגטון הם ספרו בשעה אחת 568 מואונים, במהירויות שבין 0.9950 ל־0.9954 ממהירות האור. הדרך אל התחנה השנייה שלהם, 1,907 מטר נמוך יותר וקרוב לגובה פני הים, נמשכת 6.4 מיקרו־שניות, כמעט שלושה זמני חיים ממוצעים. בלי התארכות הזמן היו אמורים להישאר בערך 27. בשעה אחת הם ספרו שם 412.",
        },
        {
          scene: "MuonMountainScene",
          caption: {
            en: "Many more muons reach sea level than an unslowed clock allows. The first shower thins out as if muons in flight lived no longer than muons at rest. The second has its clocks slowed by the factor you choose. The square marks on the graph are the two counts.",
            he: "לגובה פני הים מגיעים הרבה יותר מואונים מכפי ששעון לא מואט מרשה. הממטר הראשון מידלדל כאילו מואונים במעוף לא חיים יותר ממואונים במנוחה. בממטר השני השעונים שלהם מואטים בגורם שאתם בוחרים. הסימנים הריבועיים בגרף הם שתי הספירות.",
          },
        },
        {
          en: "In the frame of the muon nothing is slow. It lives its usual 2.2 microseconds. But the mountain and the air rush past it and are [[term:length-contraction|shortened]] by the same factor, so there is less of a way to go. Both frames agree on what counts: how many muons arrive.",
          he: "במערכת של המואון שום דבר לא איטי. הוא חי את 2.2 המיקרו־שניות הרגילות שלו. אבל ההר והאוויר דוהרים על פניו, והם [[term:length-contraction|מקוצרים]] באותו גורם, ולכן הדרך קצרה יותר. שתי המערכות מסכימות על מה שחשוב: כמה מואונים מגיעים.",
        },
      ],
    },
    {
      title: { en: "Speed is not the only thing that changes clocks", he: "המהירות היא לא הדבר היחיד שמשפיע על שעונים" },
      blocks: [
        {
          en: "Gravity does it too. A clock higher up runs faster than one lower down, which is part of general relativity and is called [[term:gravitational-redshift|gravitational time dilation]]. It has a different cause and a different formula, and it does not depend on motion. In many real cases both act at once and have to be kept apart.",
          he: "גם הכבידה עושה את זה. שעון גבוה הולך מהר יותר משעון נמוך. זה שייך לתורת היחסות הכללית, ונקרא [[term:gravitational-redshift|התארכות הזמן הכבידתית]]. יש לה סיבה אחרת ונוסחה אחרת, והיא לא תלויה בתנועה. במקרים אמיתיים רבים שני האפקטים פועלים יחד, וצריך להפריד ביניהם.",
        },
        {
          en: "A clock in a GPS satellite moves at nearly 4 km/s and falls behind by about 7 microseconds a day because of it. It is also some 20,000 km up, and it gains about 45 microseconds a day because of that. The sum is a gain of about 38 microseconds a day, and the [[term:gps-correction|system corrects for it]]. Motion alone would give the opposite sign.",
          he: "שעון בלוויין ⁦GPS⁩ נע כמעט ב־⁦4 km/s⁩, ובגלל זה הוא מפגר בכ־7 מיקרו־שניות ביממה. הוא נמצא גם בגובה של כ־⁦20,000 km⁩, ובגלל זה הוא מרוויח כ־45 מיקרו־שניות ביממה. הסכום הוא רווח של כ־38 מיקרו־שניות ביממה, ו[[term:gps-correction|המערכת מתקנת אותו]]. התנועה לבדה הייתה נותנת סימן הפוך.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta t = \\gamma\\,\\Delta\\tau = \\frac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}}",
      text: {
        en: "Δτ is the time shown by one clock that is present at both events. Δt is the time between the same events in a frame where that clock moves at speed v.",
        he: "Δτ הוא הזמן שמראה שעון אחד שנוכח בשני האירועים. Δt הוא הזמן בין אותם אירועים במערכת שבה השעון הזה נע במהירות v.",
      },
      topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
    },
    {
      tex: "\\Delta t - \\Delta\\tau \\approx \\frac{v^2}{2c^2}\\,\\Delta t",
      text: {
        en: "How far a slow clock falls behind when v is much smaller than c. Good for cars, aircraft and satellites.",
        he: "בכמה מפגר שעון איטי כש־v קטנה בהרבה מ־c. מתאים למכוניות, למטוסים וללוויינים.",
      },
    },
    {
      tex: "N = N_0\\,e^{-t/(\\gamma\\tau_0)}",
      text: {
        en: "Unstable particles left after a flight of time t, when their mean life at rest is τ₀. In flight they live γ times as long.",
        he: "החלקיקים הלא יציבים שנשארו אחרי מעוף שנמשך זמן t, כשזמן החיים הממוצע שלהם במנוחה הוא τ₀. במעוף הם חיים פי γ יותר זמן.",
      },
      topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
    },
    {
      tex: "\\Delta\\tau = \\int \\sqrt{1 - \\frac{v(t)^2}{c^2}}\\;dt",
      text: {
        en: "Time shown by a clock whose speed changes on the way. Acceleration as such adds nothing.",
        he: "הזמן שמראה שעון שמהירותו משתנה בדרך. התאוצה כשלעצמה לא מוסיפה דבר.",
      },
      topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
    },
  ],
  table: {
    title: { en: "Time dilation as measured", he: "התארכות הזמן כפי שנמדדה" },
    intro: {
      en: "The gravitational part is listed on its own, because it has another cause. A plus sign means that the clock gains on one that stays on the ground. Motion can give a plus too: the ground itself turns with the Earth, and an aircraft that flies westwards goes round the axis more slowly than the ground does. The predictions are those of the experimenters or of the source.",
      he: "החלק של הכבידה מופיע בנפרד, כי יש לו סיבה אחרת. סימן פלוס פירושו שהשעון מרוויח זמן לעומת שעון שנשאר על הקרקע. גם תנועה יכולה לתת פלוס: הקרקע עצמה מסתובבת עם כדור הארץ, ומטוס שטס מערבה מקיף את הציר לאט יותר מהקרקע. התחזיות הן של עורכי הניסויים או של המקור.",
    },
    header: [
      { en: "Clock", he: "שעון" },
      { en: "Speed", he: "מהירות" },
      { en: "Predicted from motion", he: "התחזית מהתנועה" },
      { en: "Predicted from gravity", he: "התחזית מהכבידה" },
      { en: "Measured", he: "נמדד" },
    ],
    rows: [
      [
        { en: "Muons from the upper air (Frisch and Smith, 1963)", he: "מואונים מהאוויר הגבוה (פריש וסמית, 1963)" },
        { en: "0.9950 to 0.9954 c at the start", he: "בין 0.9950 ל־⁦0.9954 c⁩ בתחילת הדרך" },
        { en: "Slowed 8.4 ± 2 times on the way down", he: "האטה פי ⁦8.4 ± 2⁩ בדרך למטה" },
        { en: "Not taken into account", he: "לא הובא בחשבון" },
        { en: "Slowed 8.8 ± 0.8 times", he: "האטה פי ⁦8.8 ± 0.8⁩" },
      ],
      [
        { en: "Muons in a ring at CERN (Bailey and others, 1977)", he: "מואונים בטבעת ב־⁦CERN⁩ (ביילי ואחרים, 1977)" },
        "0.9994 c (γ = 29.33)",
        { en: "Mean life of 64.4 µs, in place of 2.197 µs", he: "זמן חיים ממוצע של ⁦64.4 µs⁩, במקום ⁦2.197 µs⁩" },
        { en: "Not taken into account", he: "לא הובא בחשבון" },
        { en: "64.419 ± 0.058 µs for positive muons", he: "⁦64.419 ± 0.058 µs⁩ למואונים חיוביים" },
      ],
      [
        { en: "Lithium ions in a ring at Darmstadt (2014)", he: "יוני ליתיום בטבעת בדרמשטט (2014)" },
        "0.338 c",
        "γ = 1.0625",
        { en: "Not taken into account", he: "לא הובא בחשבון" },
        { en: "As predicted, to 2.3 parts in a billion", he: "לפי התחזית, בדיוק של 2.3 חלקים במיליארד" },
      ],
      [
        {
          en: "Caesium clocks flown eastwards round the world (Hafele and Keating, 1971)",
          he: "שעוני צזיום שהוטסו מזרחה סביב העולם (הייפלי וקיטינג, 1971)",
        },
        { en: "Airliners", he: "מטוסי נוסעים" },
        "−184 ± 18 ns",
        "+144 ± 14 ns",
        { en: "−59 ± 10 ns, against −40 ± 23 ns for both together", he: "⁦−59 ± 10 ns⁩, לעומת ⁦−40 ± 23 ns⁩ לשני האפקטים יחד" },
      ],
      [
        { en: "The same clocks flown westwards", he: "אותם שעונים בטיסה מערבה" },
        { en: "Airliners", he: "מטוסי נוסעים" },
        "+96 ± 10 ns",
        "+179 ± 18 ns",
        { en: "+273 ± 7 ns, against +275 ± 21 ns for both together", he: "⁦+273 ± 7 ns⁩, לעומת ⁦+275 ± 21 ns⁩ לשני האפקטים יחד" },
      ],
      [
        { en: "Clocks in GPS satellites", he: "שעונים בלווייני ⁦GPS⁩" },
        "3.9 km/s",
        { en: "−7 µs a day", he: "⁦−7 µs⁩ ביממה" },
        { en: "+45 µs a day", he: "⁦+45 µs⁩ ביממה" },
        { en: "The net gain of about 38 µs a day is corrected all the time", he: "הרווח הכולל, כ־⁦38 µs⁩ ביממה, מתוקן כל הזמן" },
      ],
      [
        { en: "A single aluminium ion made to swing in a trap (NIST, 2010)", he: "יון אלומיניום יחיד שמתנודד במלכודת (⁦NIST⁩, 2010)" },
        { en: "Less than 10 m/s", he: "פחות מ־⁦10 m/s⁩" },
        { en: "Slower by at most 6 parts in 10¹⁶", he: "איטי יותר, לכל היותר ב־6 חלקים ב־⁦10¹⁶⁩" },
        { en: "None: the height was not changed", he: "אין: הגובה לא השתנה" },
        { en: "As predicted, within the error", he: "לפי התחזית, בגבולות השגיאה" },
      ],
    ],
  },
  timeline: [
    {
      year: "1897",
      title: { en: "A hint", he: "רמז" },
      text: {
        en: "[[person:joseph-larmor|Joseph Larmor]] finds in his theory of the aether that electrons in a moving system would go round their orbits more slowly, by what we call $\\gamma$.",
        he: "[[person:joseph-larmor|ג׳וזף לרמור]] מוצא בתאוריית האתר שלו שאלקטרונים במערכת נעה היו מקיפים את מסלוליהם לאט יותר, בגורם שאנחנו קוראים לו $\\gamma$.",
      },
    },
    {
      year: "1905",
      title: { en: "Moving clocks run slow", he: "שעונים נעים הולכים לאט" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives the effect for all clocks from his two postulates. He adds that a clock carried round a closed path will be behind one that stayed.",
        he: "[[person:albert-einstein|איינשטיין]] גוזר את האפקט לכל השעונים משתי הנחות היסוד שלו. הוא מוסיף ששעון שנישא במסלול סגור יפגר אחרי שעון שנשאר במקומו.",
      },
    },
    {
      year: "1938",
      title: { en: "Seen in light", he: "רואים את זה באור" },
      text: {
        en: "Herbert Ives and G. R. Stilwell measure the light of fast hydrogen atoms from ahead and from behind, and find the small extra shift that slow atomic clocks must give.",
        he: "הרברט אייבס וג׳ ר׳ סטילוול מודדים את האור של אטומי מימן מהירים מלפנים ומאחור, ומוצאים את ההסחה הנוספת הקטנה ששעונים אטומיים איטיים חייבים לתת.",
      },
    },
    {
      year: "1941",
      title: { en: "Seen in muons", he: "רואים את זה במואונים" },
      text: {
        en: "Bruno Rossi and D. B. Hall publish counts of cosmic-ray muons at two heights in Colorado. Fast ones decay more slowly than slower ones.",
        he: "ברונו רוסי וד׳ ב׳ הול מפרסמים ספירות של מואונים מקרניים קוסמיות בשני גבהים בקולורדו. המואונים המהירים מתפרקים לאט יותר מהאיטיים.",
      },
    },
    {
      year: "1963",
      title: { en: "Mount Washington", he: "הר וושינגטון" },
      text: {
        en: "David Frisch and James Smith publish their measurement and show it in a film. The muons live 8.8 times as long as at rest.",
        he: "דייוויד פריש וג׳יימס סמית מפרסמים את המדידה שלהם ומציגים אותה בסרט. המואונים חיים פי 8.8 מכפי שהם חיים במנוחה.",
      },
    },
    {
      year: "1971",
      title: { en: "Round the world", he: "סביב העולם" },
      text: {
        en: "Joseph Hafele and Richard Keating carry four caesium clocks on airliners, eastwards and then westwards. Compared with clocks that stayed in Washington, they lose time on the way east and gain on the way west, as predicted.",
        he: "ג׳וזף הייפלי וריצ׳רד קיטינג נושאים ארבעה שעוני צזיום במטוסי נוסעים, מזרחה ואחר כך מערבה. לעומת שעונים שנשארו בוושינגטון, הם מפסידים זמן בטיסה מזרחה ומרוויחים זמן בטיסה מערבה, לפי התחזית.",
      },
    },
    {
      year: "1977",
      title: { en: "Round a ring", he: "סביב טבעת" },
      text: {
        en: "At CERN muons that circle at $\\gamma = 29.33$ live 64.4 microseconds. Their huge acceleration makes no difference to the result.",
        he: "ב־⁦CERN⁩ מואונים שמקיפים טבעת עם $\\gamma = 29.33$ חיים 64.4 מיקרו־שניות. התאוצה העצומה שלהם לא משפיעה על התוצאה.",
      },
    },
    {
      year: "2010",
      title: { en: "At the speed of a bicycle", he: "במהירות של אופניים" },
      text: {
        en: "At NIST two aluminium-ion clocks show time dilation at less than 10 metres per second.",
        he: "ב־⁦NIST⁩ שני שעונים של יון אלומיניום מראים את התארכות הזמן במהירות של פחות מ־10 מטרים לשנייה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is time dilation real or only apparent?", he: "התארכות הזמן היא אמיתית או רק נראית כך?" },
      answer: {
        en: "It is real. Clocks that have been flown round the world and brought back show different times from those that stayed, and they can be read side by side. Particles in flight really do travel further before they decay.",
        he: "היא אמיתית. שעונים שהוטסו סביב העולם והוחזרו מראים זמן שונה משעונים שנשארו, ואפשר לקרוא אותם זה ליד זה. חלקיקים במעוף באמת עוברים מרחק גדול יותר לפני שהם מתפרקים.",
      },
    },
    {
      question: { en: "Why does the traveller not notice it?", he: "למה מי שנוסע לא מבחין בזה?" },
      answer: {
        en: "Because everything that travels along is slowed by the same factor, including the brain. In the traveller's own frame the clock is at rest, and nothing is slowed.",
        he: "כי כל מה שנוסע איתו מואט באותו גורם, כולל המוח. במערכת של הנוסע עצמו השעון במנוחה, ושום דבר לא מואט.",
      },
    },
    {
      question: { en: "How fast must you go to notice time dilation?", he: "כמה מהר צריך לנוע כדי להבחין בהתארכות הזמן?" },
      answer: {
        en: "With an ordinary watch, very fast. At a tenth of the speed of light a clock loses 18 seconds in an hour. Atomic clocks show the effect at the speed of an airliner, and the best optical clocks at that of a bicycle.",
        he: "עם שעון רגיל, מהר מאוד. בעשירית ממהירות האור שעון מאבד 18 שניות בשעה. שעונים אטומיים מראים את האפקט במהירות של מטוס נוסעים, והשעונים האופטיים הטובים ביותר במהירות של אופניים.",
      },
    },
    {
      question: { en: "Is time dilation the same as gravitational time dilation?", he: "האם התארכות הזמן והתארכות הזמן הכבידתית הן אותו דבר?" },
      answer: {
        en: "No. One comes from relative motion and is mutual: each finds the other slow. The other comes from a difference in height in a gravitational field, and there both agree that the higher clock runs faster.",
        he: "לא. האחת באה מתנועה יחסית, והיא הדדית: כל אחד מוצא שהאחר איטי. השנייה באה מהפרש גבהים בשדה כבידה, ושם שני הצדדים מסכימים שהשעון הגבוה הולך מהר יותר.",
      },
    },
  ],
  related: [
    "proper-time",
    "light-clock",
    "length-contraction",
    "lorentz-transformation",
    "simultaneity-relative",
    "two-postulates",
    "gravitational-redshift",
    "gps-correction",
    "transverse-doppler",
  ],
  links: [
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905 in English, with the slow clock in section 4", he: "המאמר של איינשטיין מ־1905 באנגלית, עם השעון האיטי בסעיף 4" },
      publisher: "Fourmilab",
    },
    {
      url: "https://api.crossref.org/works/10.1119/1.1969508",
      label: { en: "Frisch and Smith, 1963: abstract with the measured factor", he: "פריש וסמית, 1963: תקציר עם הגורם שנמדד" },
      publisher: "American Journal of Physics",
    },
    {
      url: "https://arxiv.org/abs/physics/0005077",
      label: { en: "The Frisch–Smith counts of one run, section 10.2 (D. M. Snyder)", he: "הספירות של פריש וסמית בהרצה אחת, סעיף 10.2 (⁦D. M. Snyder⁩)" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Experimental_testing_of_time_dilation",
      label: { en: "Tests with muons in the air and in storage rings, with the counts", he: "מבחנים עם מואונים באוויר ובטבעות אגירה, עם הספירות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ebusca.uv.mx/Record/cern-878581",
      label: { en: "Bailey and others, 1977: abstract with the measured lifetimes", he: "ביילי ואחרים, 1977: תקציר עם זמני החיים שנמדדו" },
      publisher: "Library record of the CERN report",
    },
    {
      url: "https://pdg.lbl.gov/2024/listings/rpp2024-list-muon.pdf",
      label: { en: "Mean life of the muon at rest", he: "זמן החיים הממוצע של המואון במנוחה" },
      publisher: "Particle Data Group",
    },
    {
      url: "https://arxiv.org/abs/1409.7951",
      label: { en: "Time dilation of lithium ions at 0.338 c", he: "התארכות הזמן של יוני ליתיום במהירות ⁦0.338 c⁩" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hafele%E2%80%93Keating_experiment",
      label: { en: "The Hafele–Keating experiment, with both predictions", he: "ניסוי הייפלי–קיטינג, עם שתי התחזיות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html",
      label: { en: "Relativity in the Global Positioning System", he: "תורת היחסות במערכת ⁦GPS⁩" },
      publisher: "Ohio State University",
    },
    {
      url: "https://tf.nist.gov/general/pdf/2447.pdf",
      label: { en: "Optical clocks and relativity, 2010", he: "שעונים אופטיים ותורת היחסות, 2010" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ives%E2%80%93Stilwell_experiment",
      label: { en: "The Ives–Stilwell experiment", he: "ניסוי אייבס–סטילוול" },
      publisher: "Wikipedia",
    },
  ],
};
