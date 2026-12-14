import type { TermArticle } from "./types";

export const pendulumClock: TermArticle = {
  seo: {
    title: {
      en: "Pendulum Clock: How It Works, Escapement and History",
      he: "שעון מטוטלת: איך הוא עובד, המחגר וההיסטוריה",
    },
    description: {
      en: "How a pendulum clock keeps time: the escapement tick by tick, why heat and latitude change its rate, and how accurate clocks became from Huygens to Shortt.",
      he: "איך שעון מטוטלת מודד זמן: המחגר תקתוק אחר תקתוק, למה חום וקו רוחב משנים את הקצב, וכמה השתפר הדיוק מהויגנס ועד שורט.",
    },
  },
  definition: [
    {
      en: "A pendulum clock is a mechanical clock that counts the swings of a pendulum. A falling weight or a coiled spring drives the wheels, and the pendulum decides how fast they may turn.",
      he: "שעון מטוטלת הוא שעון מכני שסופר את התנודות של מטוטלת. משקולת יורדת או קפיץ מתוח מניעים את הגלגלים, והמטוטלת קובעת באיזו מהירות מותר להם להסתובב.",
    },
    {
      en: "It works because a pendulum is a steady beat. For small swings its period depends only on its length and on the strength of [[term:gravitational-field|gravity]], $T = 2\\pi\\sqrt{L/g}$. The weight of the bob makes no difference. The width of the swing makes very little, as long as the swing stays small; this near independence is called [[term:isochronism|isochronism]]. Set the length once and the clock runs at one rate.",
      he: "זה עובד כי למטוטלת יש קצב קבוע. בתנודות קטנות זמן המחזור שלה תלוי רק באורך ובעוצמת [[term:gravitational-field|הכבידה]], $T = 2\\pi\\sqrt{L/g}$. משקל המשקולת לא משנה. רוחב התנודה משנה מעט מאוד, כל עוד התנודה קטנה; לאי־התלות הזאת, שהיא כמעט מלאה, קוראים [[term:isochronism|איזוכרוניות]]. קובעים את האורך פעם אחת, והשעון הולך בקצב אחד.",
    },
    {
      en: "Two things are still missing: a way to count the swings, and a way to replace the energy lost to air and friction. One part does both. The *escapement* is a toothed wheel and a rocking anchor, and it makes the sound everyone knows. Each tick is a tooth being caught.",
      he: "עדיין חסרים שני דברים: דרך לספור את התנודות, ודרך להחזיר את האנרגיה שאובדת לאוויר ולחיכוך. חלק אחד עושה את שניהם. *המחגר* הוא גלגל שיניים ועוגן מתנדנד, והוא משמיע את הצליל שכולם מכירים. כל תקתוק הוא שן שנתפסת.",
    },
    {
      scene: "EscapementScene",
      caption: {
        en: "A deadbeat escapement at work. The pendulum rocks the anchor; one tooth slips past for every full swing there and back, and the dial counts each tick as a second.",
        he: "מחגר ללא רתיעה בפעולה. המטוטלת מנדנדת את העוגן; שן אחת חולפת בכל תנודה שלמה, הלוך וחזור, והלוח סופר כל תקתוק כשנייה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How the escapement works", he: "איך המחגר עובד" },
      blocks: [
        {
          en: "The weight pulls on the escape wheel all the time. Left alone, the wheel would spin and the weight would crash to the floor. The anchor prevents that. It is fixed to the pendulum, and its two ends, the *pallets*, dip between the teeth in turn.",
          he: "המשקולת מושכת את גלגל המחגר כל הזמן. בלי מעצור הגלגל היה מסתחרר והמשקולת הייתה מתרסקת על הרצפה. העוגן מונע את זה. הוא מחובר למטוטלת, ושני הקצוות שלו, *הכפות*, נכנסים לסירוגין בין השיניים.",
        },
        {
          en: "Follow one swing. A tooth rests on a pallet and the wheel stands still. Near the bottom of the swing the pallet lifts clear, the tooth slides along the pallet's slanted face and gives it a small push, then drops off. The wheel jumps forward until another tooth lands on the other pallet. Tick. On the way back the same thing happens on the other side. Tock. The wheel moves half a tooth per swing, so one whole tooth per period.",
          he: "עקבו אחרי תנודה אחת. שן נשענת על כף והגלגל עומד. קרוב לתחתית התנודה הכף מתרוממת ומשתחררת, השן מחליקה לאורך הפאה המשופעת של הכף, נותנת לה דחיפה קטנה ונופלת ממנה. הגלגל קופץ קדימה עד ששן אחרת נוחתת על הכף השנייה. טיק. בדרך חזרה אותו דבר קורה בצד השני. טק. הגלגל זז חצי שן בכל מעבר, ולכן שן שלמה בכל זמן מחזור.",
        },
        {
          en: "That push keeps the pendulum going. It replaces what [[term:damping|damping]] takes away in each swing. It is also the weak point of the design, because any push disturbs the beat a little. The push does least harm near the bottom of the swing, and the history of the precise clock is largely a history of pushing more gently and less often.",
          he: "הדחיפה הזאת משאירה את המטוטלת בתנועה. היא מחזירה את מה ש[[term:damping|הריסון]] לוקח בכל תנודה. היא גם נקודת התורפה של התכנון, כי כל דחיפה מפריעה מעט לקצב. הנזק קטן ביותר כשהדחיפה ניתנת קרוב לתחתית התנודה, והתולדות של השעון המדויק הן בעיקר תולדות של דחיפות עדינות יותר ונדירות יותר.",
        },
        { heading: { en: "From the verge to the free pendulum", he: "ממחגר הוורג׳ למטוטלת החופשית" } },
        {
          en: "The first pendulum clocks kept the *verge* escapement of older clocks. It needed a swing of 80 to 100 degrees from side to side, far outside the range where a pendulum is isochronous. The *anchor* escapement cut the swing to about 4 to 6 degrees, which allowed a long, slow, heavy pendulum in a narrow case. Who invented it is disputed: [[person:robert-hooke|Robert Hooke]], William Clement and Joseph Knibb have all been credited. The oldest surviving example is the turret clock of Wadham College, Oxford, from 1670.",
          he: "בשעוני המטוטלת הראשונים נשאר מחגר ה*וורג׳* של השעונים הישנים. הוא דרש תנודה של 80 עד 100 מעלות מצד לצד, הרבה מחוץ לתחום שבו מטוטלת היא איזוכרונית. מחגר *העוגן* הקטין את התנודה ל־4 עד 6 מעלות בערך, וכך אפשר היה להכניס מטוטלת ארוכה, איטית וכבדה לארון צר. על זהות הממציא יש מחלוקת: ייחסו אותו ל[[person:robert-hooke|רוברט הוק]], לוויליאם קלמנט ולג׳וזף ניב. הדוגמה העתיקה ביותר ששרדה היא שעון המגדל של ואדהם קולג׳ באוקספורד, מ־1670.",
        },
        {
          en: "In an anchor clock the wheel is pushed slightly backwards after every tick. You can see the seconds hand recoil. The *deadbeat* escapement removes this: the resting faces of its pallets are arcs centred on the pivot, so the pendulum can swing on without moving the wheel at all. George Graham put it into his precision clocks around 1715, though Richard Towneley and Thomas Tompion had used a form of it some forty years earlier. John Harrison took another path with his *grasshopper* escapement, whose hinged pallets hardly slide and need no oil.",
          he: "בשעון עוגן הגלגל נדחף מעט לאחור אחרי כל תקתוק. אפשר לראות את מחוג השניות נרתע. המחגר *ללא רתיעה* מבטל את זה: פאות המנוחה של הכפות הן קשתות שמרכזן בציר, ולכן המטוטלת יכולה להמשיך להתנדנד בלי להזיז את הגלגל כלל. ג׳ורג׳ גרהם הכניס אותו לשעוני הדיוק שלו סביב 1715, אף שריצ׳רד טאונלי ותומס טומפיון השתמשו בגרסה שלו כארבעים שנה קודם. ג׳ון הריסון בחר בדרך אחרת, עם מחגר ה*חגב* שלו, שהכפות הנעות על צירים כמעט לא מחליקות בו ולא צריכות שמן.",
        },
        {
          en: "The last step was to leave the pendulum almost alone. In William Shortt's clock of 1921 the master pendulum swings in a near vacuum and does no work. It gets one light push every 30 seconds, timed by a second clock that does all the counting.",
          he: "הצעד האחרון היה להניח למטוטלת כמעט לגמרי. בשעון של ויליאם שורט מ־1921 המטוטלת הראשית מתנדנדת כמעט בריק ולא עושה שום עבודה. היא מקבלת דחיפה קלה אחת כל 30 שניות, בתזמון של שעון שני שעושה את כל הספירה.",
        },
      ],
    },
    {
      title: { en: "What a seconds pendulum is", he: "מהי מטוטלת שניות" },
      blocks: [
        {
          en: "A pendulum 0.994 m long takes two seconds to swing there and back, one second each way. It is called a seconds pendulum, and it is the reason a grandfather clock is as tall as it is. The tall case, properly called a longcase, also gives the driving weights room to fall for a week.",
          he: "מטוטלת באורך 0.994 מ׳ מתנדנדת הלוך וחזור בשתי שניות, שנייה לכל כיוון. קוראים לה מטוטלת שניות, והיא הסיבה ששעון סבא גבוה כל כך. הארון הגבוה גם נותן למשקולות המניעות מקום לרדת במשך שבוע.",
        },
        {
          picture: 0,
          size: [1500, 1300],
          works: "EscapementScene",
          caption: {
            en: "A wall clock with a pendulum. Wall clocks use a shorter pendulum that beats faster than once a second. In many modern clocks in this style the pendulum is only ornament and a quartz movement keeps the time.",
            he: "שעון קיר עם מטוטלת. בשעוני קיר יש מטוטלת קצרה יותר, שמתקתקת יותר מפעם בשנייה. בהרבה שעונים מודרניים בסגנון הזה המטוטלת היא רק קישוט, ומנגנון קוורץ מודד את הזמן.",
          },
        },
        {
          en: "The period grows with the square root of the length, so a pendulum a quarter as long beats twice as fast. Small errors matter. Lengthen a seconds pendulum by 2 mm and the clock loses nearly a minute and a half a day. The nut under the bob exists for this adjustment.",
          he: "זמן המחזור גדל עם השורש הריבועי של האורך, ולכן מטוטלת שאורכה רבע מתנדנדת פי שניים מהר יותר. שגיאות קטנות חשובות. האריכו מטוטלת שניות ב־2 מ״מ, והשעון יפגר כמעט דקה וחצי ביממה. האום שמתחת למשקולת נועד לכוונון הזה.",
        },
      ],
    },
    {
      title: { en: "Why pendulum clocks drift", he: "למה שעוני מטוטלת סוטים" },
      blocks: [
        {
          en: "Heat is the first enemy. A steel rod grows by about 11.5 millionths of its length for each degree Celsius. That sounds like nothing, but a longer pendulum is a slower one, and a steel-rod clock loses about half a second a day for every degree of warming. Brass is worse. Ten degrees between winter and summer is enough to spoil an observatory clock.",
          he: "החום הוא האויב הראשון. מוט פלדה מתארך בכ־11.5 מיליוניות מאורכו לכל מעלת צלזיוס. זה נשמע כמו כלום, אבל מטוטלת ארוכה יותר היא איטית יותר, ושעון עם מוט פלדה מפגר בערך חצי שנייה ביממה לכל מעלה של התחממות. פליז גרוע יותר. הפרש של עשר מעלות בין החורף לקיץ מספיק כדי לקלקל שעון של מצפה כוכבים.",
        },
        {
          en: "Graham's answer was a jar of mercury as the bob. When the rod stretches down, the mercury expands up, and the centre of the swinging mass stays at the same height. Harrison's *gridiron* did the same with alternating rods of brass and steel. In 1896 Charles Édouard Guillaume found a nickel steel that hardly expands at all, and named it invar. It became the usual rod for precision clocks.",
          he: "התשובה של גרהם הייתה צנצנת כספית במקום משקולת. כשהמוט מתארך כלפי מטה הכספית מתפשטת כלפי מעלה, ומרכז המסה המתנדנדת נשאר באותו גובה. מטוטלת ה*סריג* של הריסון עשתה אותו דבר עם מוטות פליז ופלדה לסירוגין. ב־1896 גילה שארל אדואר גיום פלדת ניקל שכמעט לא מתפשטת כלל, וקרא לה אינוואר. היא הפכה לחומר המקובל למוטות של שעוני דיוק.",
        },
        {
          en: "Place is the second. Gravity is weaker at the equator than at the poles, because the Earth spins and [[term:equatorial-bulge|bulges at the equator]]. A pendulum carried towards the equator swings more slowly.",
          he: "המקום הוא האויב השני. הכבידה חלשה יותר בקו המשווה מאשר בקטבים, כי כדור הארץ מסתובב ויש לו [[term:equatorial-bulge|בליטה בקו המשווה]]. מטוטלת שלוקחים לכיוון קו המשווה מתנדנדת לאט יותר.",
        },
        {
          scene: "ClockRateScene",
          caption: {
            en: "Seconds gained or lost each day. The upper graph compares steel, brass and invar rods as the temperature changes. The lower one carries a clock set right in Paris to other latitudes, at sea level.",
            he: "כמה שניות השעון ממהר או מפגר ביממה. הגרף העליון משווה בין מוטות פלדה, פליז ואינוואר כשהטמפרטורה משתנה. התחתון לוקח שעון שכוון בפריז לקווי רוחב אחרים, בגובה פני הים.",
          },
        },
        {
          en: "Jean Richer found this out in 1672. His clock had kept good time in Paris; at Cayenne, five degrees from the equator, it lost about two and a half minutes a day, and he had to shorten the seconds pendulum by nearly 3 mm. The modern gravity formula gives a little over two minutes. [[person:isaac-newton|Newton]] used the result in the *Principia* as evidence that the Earth is flattened. Until then a clock had measured time. Now it could also measure gravity.",
          he: "ז׳אן רישה גילה את זה ב־1672. השעון שלו דייק בפריז; בקאיין, חמש מעלות מקו המשווה, הוא פיגר בערך שתי דקות וחצי ביממה, ורישה נאלץ לקצר את מטוטלת השניות בכמעט 3 מ״מ. נוסחת הכבידה המודרנית נותנת מעט יותר משתי דקות. [[person:isaac-newton|ניוטון]] השתמש בתוצאה ב*פרינקיפיה* כראיה לכך שכדור הארץ פחוס. עד אז שעון מדד זמן. מעכשיו הוא יכול היה למדוד גם כבידה.",
        },
        {
          en: "Smaller effects remain. A wider swing takes slightly longer: at 2 degrees to each side the clock loses about 6.6 seconds a day compared with a vanishingly small swing. That would not matter if the swing never varied, but oil thickens and weights wear. Thicker air slows the pendulum too, through [[term:buoyancy|buoyancy]] and drag, so a clock responds to the barometer. And a pendulum needs a floor that keeps still. On a ship it fails, which is why marine chronometers use a balance wheel and spring instead.",
          he: "נשארות השפעות קטנות יותר. תנודה רחבה נמשכת מעט יותר: ב־2 מעלות לכל צד השעון מפגר בכ־6.6 שניות ביממה לעומת תנודה זעירה. זה לא היה משנה אילו רוחב התנודה היה קבוע, אבל השמן מסמיך והמנגנון נשחק. גם אוויר צפוף יותר מאט את המטוטלת, בגלל [[term:buoyancy|כוח העילוי]] וההתנגדות, ולכן השעון מגיב ללחץ האוויר. ומטוטלת צריכה רצפה שלא זזה. על ספינה היא נכשלת, ולכן בכרונומטרים ימיים יש גלגל איזון וקפיץ במקומה.",
        },
      ],
    },
    {
      title: { en: "What the pendulum clock changed", he: "מה שינה שעון המטוטלת" },
      blocks: [
        {
          en: "Before the pendulum, a good mechanical clock could be wrong by a quarter of an hour a day. [[person:christiaan-huygens|Christiaan Huygens]] brought this to under a minute with his first design, and later to about ten seconds. The minute hand became worth having.",
          he: "לפני המטוטלת, שעון מכני טוב יכול היה לטעות ברבע שעה ביממה. [[person:christiaan-huygens|כריסטיאן הויגנס]] הוריד את זה לפחות מדקה בתכנון הראשון שלו, ואחר כך לכעשר שניות. מאז היה טעם במחוג דקות.",
        },
        {
          en: "Huygens also saw the flaw in his own clock. A bob on a plain circular arc takes longer over a wide swing. He proved that the perfect path is a [[term:cycloid|cycloid]], on which every swing takes the same time however wide it is, and he hung his pendulums between curved cheeks that forced the bob to follow it. The idea, now called the [[term:tautochrone|tautochrone]], was brilliant mathematics. In practice the small swing of the anchor clock solved the problem more simply.",
          he: "הויגנס ראה גם את הפגם בשעון שלו. משקולת שנעה על קשת מעגלית רגילה צריכה יותר זמן לתנודה רחבה. הוא הוכיח שהמסלול המושלם הוא [[term:cycloid|ציקלואידה]], שעליה כל תנודה נמשכת אותו זמן בכל רוחב, ותלה את המטוטלות שלו בין לחיים מעוקלות שאילצו את המשקולת לנוע עליה. הרעיון, שנקרא היום [[term:tautochrone|טאוטוכרונה]], היה מתמטיקה מבריקה. בפועל התנודה הקטנה של שעון העוגן פתרה את הבעיה בפשטות רבה יותר.",
        },
        {
          en: "For about 270 years nothing kept better time. Astronomers measured the positions of stars by the moment they crossed a wire, so each better clock gave a better map of the sky. By the 1920s Shortt's clocks were so regular that they could be used to check the rotation of the Earth. The first quartz clock was built in 1927, the caesium clock followed in 1955, and the pendulum went home to the living room.",
          he: "במשך כ־270 שנה שום דבר לא מדד זמן טוב יותר. האסטרונומים מדדו את מיקומי הכוכבים לפי הרגע שבו חצו חוט, ולכן כל שעון טוב יותר נתן מפת שמיים טובה יותר. בשנות ה־20 של המאה ה־20 השעונים של שורט היו סדירים כל כך, שאפשר היה לבדוק בעזרתם את סיבוב כדור הארץ. שעון הקוורץ הראשון נבנה ב־1927, שעון הצזיום בא אחריו ב־1955, והמטוטלת חזרה הביתה, לסלון.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}",
      text: {
        en: "The period of a small swing depends on the length L and on gravity g. With g = 9.81 m/s², a length of 0.994 m gives two seconds.",
        he: "זמן המחזור של תנודה קטנה תלוי באורך L ובכבידה g. כש־g הוא 9.81 מ׳ לשנייה בריבוע, אורך של 0.994 מ׳ נותן שתי שניות.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    },
    {
      tex: "\\dfrac{\\Delta T}{T} \\approx \\tfrac{1}{2}\\,\\alpha\\,\\Delta\\theta",
      text: {
        en: "A rod that expands by a fraction α per degree makes the period longer by half that fraction. For steel, one degree warmer costs about half a second in the 86,400 seconds of a day.",
        he: "מוט שמתארך בחלק α לכל מעלה מאריך את זמן המחזור בחצי מהחלק הזה. בפלדה, התחממות במעלה אחת עולה בערך חצי שנייה מתוך 86,400 השניות שביממה.",
      },
    },
    {
      tex: "\\dfrac{\\Delta T}{T} \\approx -\\tfrac{1}{2}\\,\\dfrac{\\Delta g}{g}",
      text: {
        en: "Weaker gravity makes a longer period. From the poles to the equator g falls by about 0.5 %, and the clock loses nearly four minutes a day.",
        he: "כבידה חלשה יותר מאריכה את זמן המחזור. מהקטבים לקו המשווה g יורדת בכ־0.5%, והשעון מפגר כמעט ארבע דקות ביממה.",
      },
    },
    {
      tex: "T \\approx 2\\pi\\sqrt{\\dfrac{L}{g}}\\left(1 + \\dfrac{\\theta_0^{2}}{16}\\right)",
      text: {
        en: "The correction for a swing of θ₀ radians to each side. It is why precision clocks use swings of only a degree or two.",
        he: "התיקון לתנודה של θ₀ רדיאנים לכל צד. בגללו התנודה בשעוני דיוק היא רק מעלה או שתיים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    },
  ],
  table: {
    title: { en: "How accurate clocks became", he: "כמה מדויקים נעשו השעונים" },
    intro: {
      en: "Typical error of the best clocks of each kind, with the pendulum clocks in date order. Early figures are estimates and sources differ; the last two rows show what came after.",
      he: "השגיאה הטיפוסית של השעונים הטובים מכל סוג, ושעוני המטוטלת לפי סדר הזמנים. המספרים המוקדמים הם הערכות, והמקורות חלוקים; שתי השורות האחרונות מראות מה בא אחר כך.",
    },
    header: [
      { en: "Clock", he: "שעון" },
      { en: "Year", he: "שנה" },
      { en: "What was new", he: "מה היה חדש" },
      { en: "Typical error", he: "שגיאה טיפוסית" },
    ],
    rows: [
      [
        { en: "Verge and foliot clock", he: "שעון ורג׳ ופוליוט" },
        { en: "before 1656", he: "לפני 1656" },
        { en: "No pendulum", he: "בלי מטוטלת" },
        { en: "about 15 minutes a day", he: "כ־15 דקות ביממה" },
      ],
      [
        { en: "Huygens, first pendulum clock", he: "הויגנס, שעון המטוטלת הראשון" },
        "1656",
        { en: "Pendulum", he: "מטוטלת" },
        { en: "under 1 minute a day", he: "פחות מדקה ביממה" },
      ],
      [
        { en: "Huygens, later clocks", he: "הויגנס, שעונים מאוחרים יותר" },
        { en: "after 1657", he: "אחרי 1657" },
        { en: "Refinements of the same design", he: "שיפורים של אותו תכנון" },
        { en: "about 10 seconds a day", he: "כ־10 שניות ביממה" },
      ],
      [
        { en: "Graham regulator", he: "הרגולטור של גרהם" },
        "1721",
        { en: "Deadbeat escapement, mercury pendulum", he: "מחגר ללא רתיעה, מטוטלת כספית" },
        { en: "about 1 second a day", he: "כשנייה אחת ביממה" },
      ],
      [
        { en: "Riefler", he: "ריפלר" },
        "1889",
        { en: "Nearly free pendulum", he: "מטוטלת כמעט חופשית" },
        { en: "about 0.01 second a day", he: "כ־0.01 שנייה ביממה" },
      ],
      [
        { en: "Shortt free pendulum", he: "המטוטלת החופשית של שורט" },
        "1921",
        { en: "Master pendulum in a vacuum, separate slave clock", he: "מטוטלת ראשית בריק, ושעון משני נפרד" },
        { en: "about 1 second a year", he: "כשנייה אחת בשנה" },
      ],
      [
        { en: "Quartz clock", he: "שעון קוורץ" },
        "1927",
        { en: "Vibrating crystal", he: "גביש רוטט" },
        { en: "about 1 second in 3 years", he: "כשנייה אחת ב־3 שנים" },
      ],
      [
        { en: "Caesium clock at NPL", he: "שעון הצזיום ב־NPL" },
        "1955",
        { en: "Atomic transition", he: "מעבר אטומי" },
        { en: "about 1 second in 300 years", he: "כשנייה אחת ב־300 שנה" },
      ],
    ],
  },
  timeline: [
    {
      year: "1602",
      title: { en: "Galileo on the pendulum", he: "גלילאו על המטוטלת" },
      text: {
        en: "In a letter of 1602 [[person:galileo-galilei|Galileo]] argues that swings of a given pendulum all take the same time. The story that he saw it in a swinging lamp in Pisa cathedral comes from his pupil Viviani and is probably legend.",
        he: "במכתב מ־1602 [[person:galileo-galilei|גלילאו]] טוען שכל התנודות של אותה מטוטלת נמשכות אותו זמן. הסיפור שהוא ראה זאת במנורה מתנדנדת בקתדרלה של פיזה מקורו בתלמידו ויויאני, וכנראה הוא אגדה.",
      },
    },
    {
      year: { en: "1641 to 1649", he: "1641 עד 1649" },
      title: { en: "Galileo's clock", he: "השעון של גלילאו" },
      text: {
        en: "Blind and near the end of his life, Galileo describes a pendulum clock to his son Vincenzo. Vincenzo starts building it in 1649 and dies before it is finished.",
        he: "עיוור וקרוב לסוף חייו, גלילאו מתאר לבנו וינצ׳נצו שעון מטוטלת. וינצ׳נצו מתחיל לבנות אותו ב־1649 ומת לפני שסיים.",
      },
    },
    {
      year: { en: "1656 to 1657", he: "1656 עד 1657" },
      title: { en: "Huygens builds one that works", he: "הויגנס בונה שעון שעובד" },
      text: {
        en: "Huygens completes his first pendulum clock at the end of 1656. The Hague clockmaker Salomon Coster gets the right to make them in 1657.",
        he: "הויגנס משלים את שעון המטוטלת הראשון שלו בסוף 1656. השען סלומון קוסטר מהאג מקבל ב־1657 את הזכות לייצר אותם.",
      },
    },
    {
      year: { en: "about 1670", he: "סביב 1670" },
      title: { en: "The anchor escapement", he: "מחגר העוגן" },
      text: {
        en: "It appears in England; Hooke, Clement and Knibb have all been named as its inventor. Long pendulums with small swings become standard.",
        he: "הוא מופיע באנגליה; הוק, קלמנט וניב, כולם נזכרו כממציאים שלו. מטוטלות ארוכות עם תנודות קטנות הופכות לתקן.",
      },
    },
    {
      year: "1672",
      title: { en: "Richer at Cayenne", he: "רישה בקאיין" },
      text: {
        en: "His clock runs about two and a half minutes a day slow near the equator. Gravity is not the same everywhere.",
        he: "ליד קו המשווה השעון שלו מפגר בערך שתי דקות וחצי ביממה. הכבידה לא זהה בכל מקום.",
      },
    },
    {
      year: { en: "1715 to 1728", he: "1715 עד 1728" },
      title: { en: "Graham and Harrison", he: "גרהם והריסון" },
      text: {
        en: "Graham makes the deadbeat escapement standard in precision clocks and describes his mercury pendulum in 1726. Harrison and his brother build clocks with the gridiron and the grasshopper.",
        he: "גרהם הופך את המחגר ללא רתיעה לתקן בשעוני דיוק, וב־1726 מתאר את מטוטלת הכספית שלו. הריסון ואחיו בונים שעונים עם מטוטלת הסריג ועם מחגר החגב.",
      },
    },
    {
      year: "1889",
      title: { en: "Riefler", he: "ריפלר" },
      text: {
        en: "Siegmund Riefler drives the pendulum through its suspension spring. His clocks reach about a hundredth of a second a day and become the standard in many observatories.",
        he: "זיגמונד ריפלר מניע את המטוטלת דרך קפיץ התלייה שלה. השעונים שלו מגיעים לדיוק של כמאית השנייה ביממה והופכים לתקן במצפי כוכבים רבים.",
      },
    },
    {
      year: { en: "1921 to 1927", he: "1921 עד 1927" },
      title: { en: "Shortt, then quartz", he: "שורט, ואז קוורץ" },
      text: {
        en: "Shortt's free pendulum is the most accurate pendulum clock put into regular service. In 1927 Warren Marrison and Joseph Horton build the first quartz clock at Bell Laboratories.",
        he: "המטוטלת החופשית של שורט היא שעון המטוטלת המדויק ביותר שנכנס לשימוש קבוע. ב־1927 וורן מריסון וג׳וזף הורטון בונים במעבדות בל את שעון הקוורץ הראשון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How does a pendulum clock work?", he: "איך עובד שעון מטוטלת?" },
      answer: {
        en: "A weight or spring tries to turn a train of wheels. The pendulum, through the escapement, lets the last wheel move by half a tooth per swing, and in return gets a small push that keeps it swinging.",
        he: "משקולת או קפיץ מנסים לסובב מערכת גלגלים. המטוטלת, דרך המחגר, מניחה לגלגל האחרון לזוז חצי שן בכל מעבר, ובתמורה מקבלת דחיפה קטנה ששומרת על התנודה.",
      },
    },
    {
      question: { en: "How accurate is a pendulum clock?", he: "כמה מדויק שעון מטוטלת?" },
      answer: {
        en: "A good household clock can hold to within some seconds a day. Graham's regulators reached about one second a day, and Shortt's observatory clocks about one second a year. One of them, tested against an atomic clock in 1984, was steady to 0.2 milliseconds a day.",
        he: "שעון ביתי טוב יכול לשמור על דיוק של כמה שניות ביממה. הרגולטורים של גרהם הגיעו לכשנייה אחת ביממה, ושעוני המצפה של שורט לכשנייה אחת בשנה. אחד מהם, שנבדק ב־1984 מול שעון אטומי, היה יציב עד כדי 0.2 אלפיות השנייה ביממה.",
      },
    },
    {
      question: { en: "Why does a pendulum clock run slow in summer?", he: "למה שעון מטוטלת מפגר בקיץ?" },
      answer: {
        en: "The rod expands in the heat, and a longer pendulum swings more slowly. With a steel rod the loss is about half a second a day for each degree Celsius. Turning the nut under the bob to raise it makes the clock faster.",
        he: "המוט מתארך בחום, ומטוטלת ארוכה יותר מתנדנדת לאט יותר. עם מוט פלדה הפיגור הוא כחצי שנייה ביממה לכל מעלת צלזיוס. כשמסובבים את האום שמתחת למשקולת ומרימים אותה, השעון מאיץ.",
      },
    },
    {
      question: {
        en: "Does a heavier bob make the clock run faster?",
        he: "האם משקולת כבדה יותר גורמת לשעון למהר?",
      },
      answer: {
        en: "No. The period does not depend on the mass of the bob. A heavy bob is still useful, because the air and the pushes of the escapement disturb it less.",
        he: "לא. זמן המחזור לא תלוי במסת המשקולת. משקולת כבדה עדיין מועילה, כי האוויר והדחיפות של המחגר מפריעים לה פחות.",
      },
    },
  ],
  related: ["isochronism", "simple-harmonic-oscillator", "restoring-force", "cycloid", "tautochrone", "damping", "q-factor", "gravitational-field"],
  links: [
    {
      url: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-revolution",
      label: { en: "A Walk Through Time: A Revolution in Timekeeping", he: "מסע בזמן: מהפכה במדידת הזמן" },
      publisher: "NIST",
    },
    {
      url: "https://catalogue.museogalileo.it/indepth/AccountPendulumByViviani.html",
      label: { en: "Viviani's account of Galileo's pendulum clock", he: "ויויאני על שעון המטוטלת של גלילאו" },
      publisher: "Museo Galileo",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Richer/",
      label: { en: "Jean Richer and the clock at Cayenne", he: "ז׳אן רישה והשעון בקאיין" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.metmuseum.org/art/collection/search/205601",
      label: { en: "On the disputed origin of the anchor escapement", he: "על המחלוקת סביב המצאת מחגר העוגן" },
      publisher: "The Metropolitan Museum of Art",
    },
    {
      url: "https://www.nist.gov/si-redefinition/second/second-past",
      label: { en: "The second: past, from pendulums to quartz", he: "השנייה: העבר, ממטוטלות ועד קוורץ" },
      publisher: "NIST",
    },
  ],
};
