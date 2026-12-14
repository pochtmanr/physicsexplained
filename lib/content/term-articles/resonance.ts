import type { TermArticle } from "./types";

export const resonance: TermArticle = {
  seo: {
    title: {
      en: "What Is Resonance? Why Small, Timed Pushes Add Up",
      he: "מהי תהודה? למה דחיפות קטנות בזמן הנכון מצטברות",
    },
    description: {
      en: "Resonance is the large response of something pushed in its own rhythm. What limits it, can a voice break a glass, and what felled the Tacoma bridge?",
      he: "תהודה היא תגובה גדולה של גוף שדוחפים אותו בקצב שלו. מה מגביל אותה, האם קול יכול לשבור כוס, ומה הפיל את גשר טקומה?",
    },
  },
  definition: [
    {
      en: "Resonance is the large response you get when something that can swing or vibrate is pushed again and again in its own natural rhythm. Each push arrives at the right moment to add a little energy, so a weak but well-timed force can build up a big motion.",
      he: "תהודה היא התגובה הגדולה שמתקבלת כשדוחפים שוב ושוב משהו שיכול להתנדנד או לרטוט, בקצב הטבעי שלו. כל דחיפה מגיעה ברגע הנכון ומוסיפה מעט אנרגיה, ולכן כוח חלש אבל מתוזמן היטב יכול לבנות תנועה גדולה.",
    },
    {
      en: "A playground swing is the simplest example. It has a rhythm of its own, set mostly by the length of the ropes. Push once per swing, always as it moves away from you, and it climbs higher and higher. Push in some other rhythm and some of your pushes meet the swing coming towards you. Those take energy out again.",
      he: "נדנדה בגן שעשועים היא הדוגמה הפשוטה ביותר. יש לה קצב משלה, שנקבע בעיקר לפי אורך החבלים. דחפו פעם אחת בכל נדנוד, תמיד כשהיא מתרחקת מכם, והיא תעלה גבוה יותר ויותר. דחפו בקצב אחר, וחלק מהדחיפות יפגשו את הנדנדה כשהיא באה לקראתכם. אלה מוציאות ממנה אנרגיה בחזרה.",
    },
    {
      en: "The rhythm a thing keeps when it is left alone is its *natural frequency*, counted in hertz, or cycles per second. A wine glass, a bridge deck, a column of air and the nucleus of an atom all have at least one. Most real objects have several, and can resonate at each of them.",
      he: "הקצב שגוף שומר עליו כשמניחים לו הוא *התדירות הטבעית* שלו, שנמדדת בהרץ, כלומר במחזורים לשנייה. לכוס יין, למשטח של גשר, לעמוד אוויר ולגרעין של אטום יש לפחות אחת כזאת. לרוב הגופים במציאות יש כמה, והם יכולים להיכנס לתהודה בכל אחת מהן.",
    },
    {
      scene: "PushedSwingScene",
      caption: {
        en: "The same gentle push, in step with a swing and out of step. A push of at most 9 N, the weight of about 0.9 kg, starts a 30 kg child from rest. In step, at 20 pushes a minute, the swing climbs to about 35° and levels off there. At 18 a minute it swells, shrinks again and settles near 9°.",
        he: "אותה דחיפה עדינה, בקצב של הנדנדה ולא בקצב שלה. דחיפה של ⁦9 N⁩ לכל היותר, המשקל של ⁦0.9 kg⁩ בערך, מזיזה ממנוחה ילד של ⁦30 kg⁩. בקצב הנכון, 20 דחיפות לדקה, הנדנדה עולה ל־35° בערך ומתייצבת שם. ב־18 לדקה היא גדלה, קטנה שוב ומתייצבת ליד 9°.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What stops it from growing for ever", he: "מה עוצר אותה מלגדול לנצח" },
      blocks: [
        {
          en: "Every swing also loses energy, to air and to friction. This is [[term:damping|damping]]. If the width of the swing doubles, a push in step gives twice as much energy, because it acts over twice the distance. The loss grows faster. When the friction is proportional to the speed, as in the figure, twice the width costs four times the energy. So the loss catches up, and at some width each push only replaces what the last swing lost. There the motion levels off.",
          he: "כל נדנוד גם מאבד אנרגיה, לאוויר ולחיכוך. זהו [[term:damping|ריסון]]. אם רוחב הנדנוד מוכפל, דחיפה בקצב הנכון נותנת אנרגיה כפולה, כי היא פועלת לאורך מרחק כפול. ההפסד גדל מהר יותר. כשהחיכוך יחסי למהירות, כמו באיור, רוחב כפול עולה פי ארבעה אנרגיה. לכן ההפסד מדביק את הפער, וברוחב מסוים כל דחיפה רק מחזירה את מה שהנדנוד הקודם איבד. שם התנועה מתייצבת.",
        },
        {
          en: "With less damping the meeting point lies further out, and it takes longer to get there. The measure for this is the [[term:q-factor|Q factor]]. An oscillator with a Q of 20, driven at its natural frequency, ends up moving 20 times as far as the same force would hold it if it pushed steadily. In the figure a steady 9 N would hold the swing at 1.75°, and the same force in step takes it to 35°. Q also says how long a thing rings: left alone, it makes roughly Q swings before they have shrunk to 4% of their first size. A tuning fork has a Q of about 1000.",
          he: "כשהריסון קטן יותר, נקודת המפגש רחוקה יותר ולוקח יותר זמן להגיע אליה. המדד לכך הוא [[term:q-factor|גורם האיכות]], Q. מתנד עם Q של 20, שדוחפים אותו בתדירות הטבעית שלו, מגיע בסוף להעתק גדול פי 20 מזה שאותו כוח היה מחזיק אילו דחף בקביעות. באיור, ⁦9 N⁩ קבועים היו מחזיקים את הנדנדה ב־1.75°, ואותו כוח בקצב הנכון מביא אותה ל־35°. Q אומר גם כמה זמן גוף ממשיך לרטוט: כשמניחים לו, הוא עושה בערך Q תנודות עד שהן מתכווצות ל־4% מגודלן הראשון. לקולן יש Q של 1000 בערך.",
        },
        {
          en: "Take the damping away completely and the equation gives a motion that grows by the same amount each cycle, without end. In reality something else steps in first. The swing goes too high to keep its rhythm, the spring stretches too far, or the glass breaks.",
          he: "אם מסלקים את הריסון לגמרי, המשוואה נותנת תנועה שגדלה באותה מידה בכל מחזור, בלי סוף. במציאות משהו אחר מתערב קודם. הנדנדה עולה גבוה מדי ולא שומרת על הקצב, הקפיץ נמתח יותר מדי, או שהכוס נשברת.",
        },
      ],
    },
    {
      title: { en: "Reading a resonance curve", he: "איך קוראים עקומת תהודה" },
      blocks: [
        {
          en: "Drive the same oscillator at many frequencies, wait each time until it settles, and plot the width of the motion. The result is a resonance curve. Far below the natural frequency the object simply follows the push. Far above it, the object hardly moves, because the force turns round before anything has got going. Between them stands the peak.",
          he: "דחפו אותו מתנד בתדירויות רבות, חכו בכל פעם עד שהוא מתייצב, ושרטטו את רוחב התנועה. מתקבלת עקומת תהודה. הרבה מתחת לתדירות הטבעית הגוף פשוט עוקב אחרי הדחיפה. הרבה מעליה הוא כמעט לא זז, כי הכוח מתהפך לפני שמשהו מספיק להתחיל לנוע. ביניהן עומד השיא.",
        },
        {
          scene: "ResonanceCurveScene",
          caption: {
            en: "Size of the response, and how far it lags, against the push frequency. Low damping makes the peak tall and narrow, and a Q of 1 barely has one. Below, the lag grows from 0° to 180° and passes 90° exactly at the natural frequency, whatever the damping.",
            he: "גודל התגובה, וכמה היא מפגרת, מול תדירות הדחיפה. ריסון קטן עושה שיא גבוה וצר, ועם Q של 1 כמעט אין שיא. למטה, הפיגור גדל מ־0° ל־180° ועובר ב־90° בדיוק בתדירות הטבעית, לא משנה מה הריסון.",
          },
        },
        {
          en: "The tall curves are also the narrow ones. The width of the peak, measured where the energy is half its highest value, is close to the natural frequency divided by Q. With a Q of 100 an object responds strongly only within about half a percent on either side. That is why a wine glass ignores a note that is slightly off, and why a good tuner can separate neighbouring radio stations.",
          he: "העקומות הגבוהות הן גם הצרות. רוחב השיא, במקום שבו האנרגיה היא חצי מהערך הגבוה ביותר, קרוב לתדירות הטבעית חלקי Q. עם Q של 100 הגוף מגיב חזק רק בטווח של חצי אחוז בערך לכל צד. לכן כוס יין מתעלמת מצליל שקצת לא מדויק, ולכן מקלט טוב יכול להפריד בין תחנות רדיו שכנות.",
        },
        {
          en: "Two details are often missed. The amplitude peaks a little *below* the natural frequency, by 1% for a Q of 5 and by 29% for a Q of 1. And at the natural frequency the motion runs a quarter of a cycle behind the push. The force is then strongest just as the object passes the middle at full speed, so it never works against the motion. The [[/classical-mechanics/damped-and-driven-oscillations|topic on driven oscillations]] derives the curve.",
          he: "שני פרטים מתפספסים לעתים קרובות. המשרעת מגיעה לשיא קצת *מתחת* לתדירות הטבעית, ב־1% כש־Q הוא 5 וב־29% כש־Q הוא 1. ובתדירות הטבעית התנועה מפגרת ברבע מחזור אחרי הדחיפה. הכוח הוא אז החזק ביותר בדיוק כשהגוף עובר באמצע במלוא המהירות, ולכן הוא אף פעם לא פועל נגד התנועה. [[/classical-mechanics/damped-and-driven-oscillations|הנושא על תנודות מאולצות]] מפתח את העקומה.",
        },
        {
          en: "What you see in the first seconds is different. Push slightly off the natural frequency and the old rhythm and the new one mix. The motion swells and fades in slow [[term:beats|beats]], until damping wipes out the natural one. From then on the object moves at the frequency of the push and no other.",
          he: "בשניות הראשונות רואים משהו אחר. דחפו בתדירות שקרובה לטבעית אבל לא שווה לה, והקצב הישן והחדש מתערבבים. התנועה גדלה ודועכת ב[[term:beats|פעימות]] איטיות, עד שהריסון מוחק את הקצב הטבעי. מאז והלאה הגוף נע בתדירות של הדחיפה ולא בשום תדירות אחרת.",
        },
      ],
    },
    {
      title: { en: "A glass, four bridges and a city", he: "כוס, ארבעה גשרים ועיר" },
      blocks: [
        { heading: { en: "Can a singer break a glass?", he: "האם אפשר לשבור כוס בשירה?" } },
        {
          en: "Yes, but it is hard. The note has to match the one the glass rings with when you tap it, and it must be very loud and held. The glass must also have a flaw big enough for a crack to start. In 2005 the television programme MythBusters filmed the singer Jaime Vendera doing it with no amplifier, at 105 decibels, after trying a dozen glasses. *Scientific American* could find no earlier proof, for all the stories about opera stars.",
          he: "כן, אבל זה קשה. הצליל צריך להתאים לזה שהכוס משמיעה כשמקישים עליה, והוא חייב להיות חזק מאוד וממושך. בכוס צריך להיות גם פגם גדול מספיק כדי שייפתח סדק. ב־2005 צילמה תוכנית הטלוויזיה ״מכסחי המיתוסים״ את הזמר ג׳יימי ונדרה עושה זאת בלי מגבר, ב־105 דציבלים, אחרי שניסה תריסר כוסות. *Scientific American* לא מצא הוכחה מוקדמת יותר, למרות כל הסיפורים על כוכבי אופרה.",
        },
        {
          heading: {
            en: "Did resonance destroy the Tacoma Narrows Bridge?",
            he: "האם תהודה הרסה את גשר טקומה נארוז?",
          },
        },
        {
          en: "Not in the sense above. The film of the twisting roadway from 7 November 1940 is in many textbooks as an example of resonance, but resonance needs a push with a rhythm of its own. The wind was blowing at about 68 km/h. Gusts have no fixed rhythm, and the whirls that a bridge deck sheds in such a wind would have come about once a second. The bridge was twisting once every five seconds. In 1991 the engineers Yusuf Billah and Robert Scanlan showed where the textbooks go wrong. What brought the bridge down was *flutter*: the twisting itself changed the flow of air, and the changed flow pushed the twisting on. The damping had in effect become negative, so every twist fed the next. They allow that a loose enough definition would still call this resonance.",
          he: "לא במובן שתואר כאן. הסרט של הכביש המתפתל מ־7 בנובמבר 1940 מופיע בספרי לימוד רבים כדוגמה לתהודה, אבל תהודה צריכה דחיפה שיש לה קצב משלה. הרוח נשבה ב־⁦68 km/h⁩ בערך. למשבי רוח אין קצב קבוע, והמערבולות שמשטח של גשר משיר ברוח כזאת היו מגיעות בערך פעם בשנייה. הגשר התפתל פעם בחמש שניות. ב־1991 הראו המהנדסים יוסוף בילה ורוברט סקנלן היכן ספרי הלימוד טועים. מה שהפיל את הגשר היה *רפרוף*: הפיתול עצמו שינה את זרימת האוויר, והזרימה שהשתנתה דחפה את הפיתול הלאה. הריסון נעשה למעשה שלילי, ולכן כל פיתול הזין את הבא. הם מודים שהגדרה רופפת מספיק עדיין הייתה קוראת לזה תהודה.",
        },
        {
          heading: {
            en: "Can marching soldiers bring down a bridge?",
            he: "האם חיילים צועדים יכולים להפיל גשר?",
          },
        },
        {
          en: "On 12 April 1831 a suspension bridge at Broughton, near Manchester, gave way under 74 riflemen who had noticed it bouncing in time with their steps and played along. No one died, but twenty were hurt. The inquiry blamed a badly forged bolt. It found that the marching had hastened the break, and that the bolt would have failed sooner or later anyway. The army still ordered its men to break step on bridges. That did not help at Angers in France in 1850. A battalion crossed in a storm, under orders to break step, though the men may have stepped with the sway to keep their balance. The bridge fell and more than 200 died. Its anchor cables had rusted.",
          he: "ב־12 באפריל 1831 קרס גשר תלוי בברוטון, ליד מנצ׳סטר, תחת 74 רובאים ששמו לב שהוא קופץ בקצב הצעדים שלהם ושיתפו פעולה. איש לא מת, אבל עשרים נפצעו. החקירה האשימה בורג שחושל גרוע. היא קבעה שהצעידה זירזה את השבר, ושהבורג היה נשבר במוקדם או במאוחר בכל מקרה. הצבא בכל זאת הורה לחייליו לא לצעוד בקצב אחיד על גשרים. זה לא עזר באנז׳ה שבצרפת ב־1850. גדוד חצה שם גשר בסערה, עם הוראה לא לצעוד בקצב אחיד, אבל ייתכן שהחיילים צעדו עם הנדנוד כדי לשמור על שיווי משקל. הגשר נפל ויותר מ־200 מתו. כבלי העיגון שלו היו חלודים.",
        },
        { heading: { en: "Why did the Millennium Bridge wobble?", he: "למה גשר המילניום התנדנד?" } },
        {
          en: "London's new footbridge opened on 10 June 2000 and was closed two days later, because it swayed sideways by up to 7 cm under the crowd. The usual explanation is that people fell into step with the sway and so fed it. A study published in 2021 argues that this came second. People who are only trying to keep their balance, each in their own rhythm, already push a little energy into a moving deck. Enough of them cancel its damping. The cure was the same either way: 37 dampers that soak up the motion.",
          he: "גשר הולכי הרגל החדש של לונדון נפתח ב־10 ביוני 2000 ונסגר יומיים אחר כך, כי תחת הקהל הוא התנדנד לצדדים עד ⁦7 cm⁩. ההסבר הרגיל הוא שאנשים התחילו לצעוד בקצב של הנדנוד וכך הזינו אותו. מחקר שפורסם ב־2021 טוען שזה בא רק אחר כך. אנשים שרק מנסים לשמור על שיווי משקל, כל אחד בקצב שלו, כבר מכניסים מעט אנרגיה למשטח שזז. מספיק אנשים כאלה מבטלים את הריסון שלו. התיקון היה זהה בכל מקרה: 37 מרסנים שסופגים את התנועה.",
        },
        {
          heading: {
            en: "Why did mid-height buildings fall in Mexico City?",
            he: "למה דווקא בניינים בגובה בינוני נפלו במקסיקו סיטי?",
          },
        },
        {
          en: "The earthquake of 19 September 1985 broke out more than 300 km away. Much of the city stands on the soft clay of an old lake bed. The clay resonated, and swung to and fro about once every two seconds. Low houses vibrate much faster than that, and many came through. Buildings of 6 to 15 floors took most of the damage. By a common rule of thumb an undamaged building takes a tenth of a second per floor, so two seconds fits about twenty floors. But a building that starts to crack becomes softer and slower, and an eight-storey block could drift into step with the ground as it was being damaged.",
          he: "רעידת האדמה של 19 בספטמבר 1985 פרצה במרחק של יותר מ־⁦300 km⁩. חלק גדול מהעיר עומד על החרסית הרכה של קרקעית אגם ישן. החרסית נכנסה לתהודה, והתנדנדה הלוך ושוב בערך פעם בשתי שניות. בתים נמוכים רוטטים הרבה יותר מהר מזה, ורבים מהם עמדו בכך. בניינים של 6 עד 15 קומות ספגו את רוב הנזק. לפי כלל אצבע נפוץ, לבניין שלא ניזוק יש זמן מחזור של עשירית שנייה לכל קומה, ולכן שתי שניות מתאימות לכעשרים קומות. אבל בניין שמתחיל להיסדק נעשה רך ואיטי יותר, ובניין של שמונה קומות היה יכול להגיע לקצב של הקרקע תוך כדי שהוא ניזוק.",
        },
      ],
    },
    {
      title: { en: "Resonance put to work", he: "תהודה בשירותנו" },
      blocks: [
        {
          en: "Most resonance is harmless, and much of it is useful. The box of a guitar, the air in a flute and the pipes of an organ strengthen some frequencies and leave others. A radio is tuned by changing the natural frequency of a [[/electromagnetism/rlc-circuits-and-resonance|circuit with a coil and a capacitor]]. Waves from every station reach the aerial, and the circuit answers strongly to one.",
          he: "רוב התהודה לא מזיקה, והרבה ממנה מועילה. תיבת הגיטרה, האוויר בחליל והצינורות של העוגב מחזקים תדירויות מסוימות ומשאירים אחרות. רדיו מכוונים בשינוי התדירות הטבעית של [[/electromagnetism/rlc-circuits-and-resonance|מעגל עם סליל וקבל]]. גלים מכל התחנות מגיעים לאנטנה, והמעגל מגיב חזק לאחת מהן.",
        },
        {
          en: "Clocks need a resonance that is as narrow as possible. A sliver of quartz in a wristwatch vibrates 32,768 times a second with a Q of about 10,000. The second itself is defined by a resonance of the caesium atom, at 9,192,631,770 Hz, and the best caesium clocks reach a Q of about ten billion.",
          he: "שעונים צריכים תהודה צרה ככל האפשר. פיסת קוורץ בשעון יד רוטטת 32,768 פעמים בשנייה עם Q של 10,000 בערך. השנייה עצמה מוגדרת לפי תהודה של אטום הצזיום, ב־⁦9,192,631,770 Hz⁩, ושעוני הצזיום הטובים ביותר מגיעים ל־Q של עשרה מיליארד בערך.",
        },
        {
          en: "In a magnetic resonance scanner the things that respond are hydrogen nuclei, mostly in water and fat. In a strong magnetic field they have a natural frequency that grows with the field. Radio waves at that frequency tip them, and the signal they send back is turned into a picture. Making the field slightly different from place to place gives every place its own frequency.",
          he: "בסורק של תהודה מגנטית מי שמגיבים הם גרעיני מימן, בעיקר במים ובשומן. בשדה מגנטי חזק יש להם תדירות טבעית שגדלה עם השדה. גלי רדיו בתדירות הזאת מטים אותם, והאות שהם מחזירים הופך לתמונה. כשהשדה שונה מעט ממקום למקום, לכל מקום יש תדירות משלו.",
        },
        {
          en: "Engineers also turn resonance against itself. A heavy weight hung inside a tower on springs or cables, tuned to the tower's own rhythm, swings against the sway and takes energy out of it. The one in Taipei 101 weighs 660 tonnes.",
          he: "מהנדסים גם מפנים את התהודה נגד עצמה. משקולת כבדה שתלויה בתוך מגדל על קפיצים או כבלים, ומכוונת לקצב של המגדל, מתנדנדת נגד הנדנוד ומוציאה ממנו אנרגיה. זו שבטאיפיי 101 שוקלת 660 טון.",
        },
      ],
    },
    {
      title: { en: "Galileo's bell", he: "הפעמון של גלילאו" },
      blocks: [
        {
          en: "In *Two New Sciences* of 1638 [[person:galileo-galilei|Galileo]] describes how to set a heavy pendulum swinging just by blowing on it, with each puff timed to the swing. A puff at the wrong moment, he notes, would hinder the motion. Another speaker remembers a large bell from his boyhood. One man could get it ringing with well-timed pulls, and when four or even six others grabbed the rope to stop it, they were lifted off the ground.",
          he: "ב*שני מדעים חדשים* מ־1638 מתאר [[person:galileo-galilei|גלילאו]] איך לנדנד מטוטלת כבדה רק בנשיפות, כשכל נשיפה מתוזמנת לנדנוד. נשיפה ברגע הלא נכון, הוא מעיר, תפריע לתנועה. דובר אחר נזכר בפעמון גדול מימי ילדותו. אדם אחד היה יכול לגרום לו לצלצל במשיכות מתוזמנות היטב, וכשארבעה או אפילו שישה אחרים תפסו בחבל כדי לעצור אותו, הם הורמו מהקרקע.",
        },
        {
          en: "He goes on to strings that sound when a neighbouring string in tune with them is plucked, and to a thin goblet that rings when a viola plays its note. This family of effects gave the subject its name. The word comes from the Latin *resonantia*, an echo. It was in use in English by the end of the 15th century, long before anyone spoke of resonance in bridges or atoms.",
          he: "הוא ממשיך למיתרים שמשמיעים צליל כשפורטים על מיתר שכן שמכוון כמוהם, ולגביע דק שמצלצל כשוויולה מנגנת את הצליל שלו. משפחת התופעות הזאת נתנה לנושא את שמו. המילה הלועזית, רזוננס, באה מלטינית: *resonantia*, הד. באנגלית השתמשו בה כבר בסוף המאה ה־15, הרבה לפני שמישהו דיבר על תהודה בגשרים או באטומים.",
        },
        {
          en: "One thing he got wrong. He wrote that a pendulum cannot be made to swing at any rate but its own, however hard one tries with the string in hand. It can, and [[person:thomas-young|Thomas Young]] showed how in 1807: move the hand smoothly to and fro at the rate you want, and the pendulum follows.",
          he: "בדבר אחד הוא טעה. הוא כתב שאי אפשר לגרום למטוטלת להתנדנד בקצב שאינו שלה, לא משנה כמה מתאמצים עם החוט ביד. אפשר, ו[[person:thomas-young|תומאס יאנג]] הראה איך ב־1807: הניעו את היד בצורה חלקה הלוך ושוב בקצב הרצוי, והמטוטלת תעקוב.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "A = \\frac{F_0/k}{\\sqrt{\\left(1-r^2\\right)^2+\\left(r/Q\\right)^2}}, \\qquad r=\\frac{f}{f_0}",
      text: {
        en: "Amplitude of the settled motion when a force of peak size F₀ and frequency f drives an oscillator of stiffness k and natural frequency f₀. F₀/k is how far the same force would hold it if it were steady.",
        he: "משרעת התנועה אחרי שהתייצבה, כשכוח שגודלו המרבי ⁦F₀⁩ ותדירותו f דוחף מתנד בעל קשיחות k ותדירות טבעית ⁦f₀⁩. ⁦F₀/k⁩ הוא ההעתק שאותו כוח היה מחזיק אילו היה קבוע.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "damped-and-driven-oscillations",
      },
    },
    {
      tex: "A = Q\\,\\frac{F_0}{k} \\quad \\text{at } f=f_0",
      text: {
        en: "At the natural frequency the first formula shrinks to this: the Q factor is the number of times the steady displacement is multiplied.",
        he: "בתדירות הטבעית הנוסחה הראשונה מצטמצמת לזו: גורם האיכות Q אומר פי כמה גדל ההעתק של כוח קבוע.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "damped-and-driven-oscillations",
      },
    },
    {
      tex: "Q = \\frac{f_0}{\\Delta f}",
      text: {
        en: "Δf is the width of the peak where the stored energy is half its highest value. Exact for the speed of the motion, and a good approximation for the amplitude once Q is above about 5.",
        he: "⁦Δf⁩ הוא רוחב השיא במקום שבו האנרגיה האגורה היא חצי מהערך הגבוה ביותר. מדויק עבור מהירות התנועה, וקירוב טוב עבור המשרעת כש־Q גדול מ־5 בערך.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "damped-and-driven-oscillations",
      },
    },
    {
      tex: "\\tan\\varphi = \\frac{r/Q}{1-r^2}",
      text: {
        en: "How far the displacement lags behind the push. The angle φ runs from 0° for a slow push to 180° for a fast one, and is 90° at r = 1 for every Q.",
        he: "כמה ההעתק מפגר אחרי הדחיפה. הזווית φ עולה מ־0° בדחיפה איטית ל־180° בדחיפה מהירה, והיא 90° ב־⁦r = 1⁩ לכל Q.",
      },
    },
    {
      tex: "f_{\\text{peak}} = f_0\\sqrt{1-\\frac{1}{2Q^2}}",
      text: {
        en: "The push frequency that gives the largest amplitude. For a Q of 0.71 or less the root vanishes or fails, and the curve has no peak.",
        he: "תדירות הדחיפה שנותנת את המשרעת הגדולה ביותר. כש־Q הוא 0.71 או פחות השורש מתאפס או לא קיים, ולעקומה אין שיא.",
      },
    },
    {
      tex: "f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
      text: {
        en: "Natural frequency of a mass m on a spring of stiffness k, and of a circuit with a coil L and a capacitor C.",
        he: "התדירות הטבעית של מסה m על קפיץ בעל קשיחות k, ושל מעגל עם סליל L וקבל C.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
    },
  ],
  table: {
    title: { en: "Natural frequencies, from a swing to an atom", he: "תדירויות טבעיות, מנדנדה ועד אטום" },
    intro: {
      en: "Each of these responds strongly when something pushes it at the frequency shown. The one for the swing is calculated for ropes of 2.24 m, and the one for the scanner from the strength of its magnet. Wine glasses differ, so theirs is one example, from a computer model.",
      he: "כל אחד מאלה מגיב חזק כשמשהו דוחף אותו בתדירות הרשומה. התדירות של הנדנדה חושבה לחבלים של ⁦2.24 m⁩, וזו של הסורק לפי עוצמת המגנט. כוסות יין שונות זו מזו, ולכן הערך שלהן הוא דוגמה אחת, ממודל מחשב.",
    },
    header: [
      { en: "What responds", he: "מה מגיב" },
      { en: "What pushes it", he: "מה דוחף אותו" },
      { en: "Frequency", he: "תדירות" },
    ],
    rows: [
      [
        { en: "The swing in the figure", he: "הנדנדה שבאיור" },
        { en: "A hand, once per swing", he: "יד, פעם בכל נדנוד" },
        "0.33 Hz",
      ],
      [
        { en: "The clay under Mexico City in 1985", he: "החרסית שמתחת למקסיקו סיטי ב־1985" },
        { en: "Earthquake waves", he: "גלים של רעידת אדמה" },
        { en: "About 0.5 Hz", he: "בערך ⁦0.5 Hz⁩" },
      ],
      [
        { en: "The London Millennium Bridge, sideways", he: "גשר המילניום בלונדון, לצדדים" },
        { en: "The footsteps of a crowd", he: "הצעדים של קהל" },
        { en: "About 1 Hz", he: "בערך ⁦1 Hz⁩" },
      ],
      [
        { en: "A crystal wine glass", he: "כוס יין מקריסטל" },
        { en: "A sung note", he: "צליל מושר" },
        "392 Hz",
      ],
      [
        { en: "A tuning fork for the note A", he: "קולן לצליל לה" },
        { en: "Sound of the same pitch", he: "קול באותו גובה" },
        "440 Hz",
      ],
      [
        { en: "The quartz crystal of a watch", he: "גביש הקוורץ של שעון יד" },
        { en: "A small alternating voltage", he: "מתח חילופין קטן" },
        "32,768 Hz",
      ],
      [
        { en: "Hydrogen nuclei in a 1.5 T scanner", he: "גרעיני מימן בסורק של ⁦1.5 T⁩" },
        { en: "Radio waves", he: "גלי רדיו" },
        "63.9 MHz",
      ],
      [
        { en: "A radio tuned to a station on FM", he: "רדיו שמכוון לתחנת ⁦FM⁩" },
        { en: "Radio waves", he: "גלי רדיו" },
        { en: "101.1 MHz, for example", he: "⁦101.1 MHz⁩, לדוגמה" },
      ],
      [
        { en: "Caesium atoms in an atomic clock", he: "אטומי צזיום בשעון אטומי" },
        { en: "Microwaves", he: "גלי מיקרו" },
        "9,192,631,770 Hz",
      ],
    ],
  },
  timeline: [
    {
      year: "1638",
      title: { en: "Puffs, bells and strings", he: "נשיפות, פעמונים ומיתרים" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] describes in print how small, well-timed impulses build up a large motion.",
        he: "[[person:galileo-galilei|גלילאו]] מתאר בדפוס איך דחיפות קטנות ומתוזמנות היטב בונות תנועה גדולה.",
      },
    },
    {
      year: "1739",
      title: { en: "A motion without limit", he: "תנועה בלי גבול" },
      text: {
        en: "Working on the tides, [[person:leonhard-euler|Leonhard Euler]] finds that an oscillator without friction, driven at its own frequency, swings wider and wider. He calls it astonishing. The paper, printed in 1750, is hardly noticed.",
        he: "במהלך עבודתו על הגאות והשפל, [[person:leonhard-euler|לאונרד אוילר]] מוצא שמתנד בלי חיכוך, שדוחפים אותו בתדירות שלו, מתנדנד רחב יותר ויותר. הוא קורא לזה מדהים. המאמר, שנדפס ב־1750, כמעט לא מושך תשומת לב.",
      },
    },
    {
      year: "1807",
      title: { en: "Young names forced vibration", he: "יאנג נותן שם לתנודה מאולצת" },
      text: {
        en: "[[person:thomas-young|Thomas Young]], also after the tides, gives the theory of a pendulum driven at any rate. Later he adds friction. Almost no one takes it up.",
        he: "[[person:thomas-young|תומאס יאנג]], שגם הוא מתעניין בגאות ובשפל, נותן את התאוריה של מטוטלת שמניעים אותה בכל קצב. אחר כך הוא מוסיף חיכוך. כמעט איש לא ממשיך את זה.",
      },
    },
    {
      year: "1831",
      title: { en: "The Broughton bridge gives way", he: "גשר ברוטון קורס" },
      text: {
        en: "After the accident with the marching riflemen, the British Army orders soldiers to break step on bridges.",
        he: "אחרי התאונה עם הרובאים הצועדים, הצבא הבריטי מורה לחיילים לא לצעוד בקצב אחיד על גשרים.",
      },
    },
    {
      year: "1863",
      title: { en: "Resonators for the ear", he: "מהודים לאוזן" },
      text: {
        en: "[[person:hermann-von-helmholtz|Hermann von Helmholtz]] publishes *On the Sensations of Tone*. He holds hollow globes to his ear, each answering to a single pitch, to pick out the simple tones in a sound.",
        he: "[[person:hermann-von-helmholtz|הרמן פון הלמהולץ]] מפרסם את *על תחושות הצליל*. הוא מצמיד לאוזנו כדורים חלולים, שכל אחד מהם מגיב לגובה צליל אחד, כדי להבחין בצלילים הפשוטים שבתוך קול.",
      },
    },
    {
      year: "1887",
      title: { en: "The first printed resonance curve", he: "עקומת התהודה הראשונה בדפוס" },
      text: {
        en: "[[person:heinrich-hertz|Heinrich Hertz]] draws the response of one electric circuit to another while he is learning to make and detect radio waves.",
        he: "[[person:heinrich-hertz|היינריך הרץ]] משרטט את התגובה של מעגל חשמלי אחד למעגל אחר, בזמן שהוא לומד ליצור ולגלות גלי רדיו.",
      },
    },
    {
      year: "1938",
      title: { en: "Nuclei in step with radio waves", he: "גרעינים בקצב של גלי רדיו" },
      text: {
        en: "Isidor Rabi flips atomic nuclei in a beam with radio waves of matching frequency. In 1946 Felix Bloch and [[person:edward-mills-purcell|Edward Purcell]] do it in liquids and solids, the step that later led to medical scanners.",
        he: "איזידור רבי הופך גרעיני אטומים באלומה בעזרת גלי רדיו בתדירות מתאימה. ב־1946 פליקס בלוך ו[[person:edward-mills-purcell|אדוארד פרסל]] עושים זאת בנוזלים ובמוצקים, הצעד שהוביל אחר כך לסורקים הרפואיים.",
      },
    },
    {
      year: "1940",
      title: { en: "The Tacoma Narrows Bridge falls", he: "גשר טקומה נארוז נופל" },
      text: {
        en: "It becomes the most famous example of resonance, and a disputed one.",
        he: "הוא הופך לדוגמה המפורסמת ביותר לתהודה, ולדוגמה שנויה במחלוקת.",
      },
    },
    {
      year: "2000",
      title: { en: "A footbridge sways", he: "גשר הולכי רגל מתנדנד" },
      text: {
        en: "The London Millennium Bridge closes two days after it opens. It reopens in February 2002 with dampers fitted.",
        he: "גשר המילניום בלונדון נסגר יומיים אחרי פתיחתו. הוא נפתח מחדש בפברואר 2002 עם מרסנים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is resonance in simple terms?", he: "מהי תהודה במילים פשוטות?" },
      answer: {
        en: "Pushing something in time with its own natural rhythm, so that small pushes add up to a big motion. A child on a swing is the everyday example.",
        he: "דחיפה של משהו בקצב הטבעי שלו, כך שדחיפות קטנות מצטברות לתנועה גדולה. ילד על נדנדה הוא הדוגמה היומיומית.",
      },
    },
    {
      question: {
        en: "What is an example of resonance in everyday life?",
        he: "מהי דוגמה לתהודה בחיי היומיום?",
      },
      answer: {
        en: "The note when you blow across a bottle, a car part that buzzes at one engine speed, water that sloshes out of a cup carried at the wrong pace, a radio tuned to a station, and a scanner in a hospital.",
        he: "הצליל כשנושפים מעל פיית בקבוק, חלק במכונית שמזמזם במהירות מנוע אחת, מים שנשפכים מכוס כשהולכים בקצב הלא נכון, רדיו שמכוון לתחנה, וסורק בבית חולים.",
      },
    },
    {
      question: { en: "Is resonance good or bad?", he: "האם תהודה היא טובה או רעה?" },
      answer: {
        en: "Both. Musical instruments, radios, clocks and medical scanners depend on it. In bridges, buildings and machines it can cause large swings and damage, so engineers add damping or move the natural frequency away from any regular push.",
        he: "גם וגם. כלי נגינה, מקלטי רדיו, שעונים וסורקים רפואיים תלויים בה. בגשרים, בבניינים ובמכונות היא עלולה לגרום לנדנודים גדולים ולנזק, ולכן מהנדסים מוסיפים ריסון או מרחיקים את התדירות הטבעית מכל דחיפה קבועה.",
      },
    },
    {
      question: {
        en: "What is the difference between natural frequency and resonant frequency?",
        he: "מה ההבדל בין תדירות טבעית לתדירות תהודה?",
      },
      answer: {
        en: "The natural frequency is the rhythm an object keeps when it is left alone. The resonant frequency is the push frequency that gets the largest response. With little damping the two are almost equal. With more damping the largest amplitude comes at a slightly lower frequency.",
        he: "התדירות הטבעית היא הקצב שגוף שומר עליו כשמניחים לו. תדירות התהודה היא תדירות הדחיפה שמקבלת את התגובה הגדולה ביותר. כשהריסון קטן השתיים כמעט שוות. כשהריסון גדול יותר המשרעת הגדולה ביותר מתקבלת בתדירות נמוכה מעט יותר.",
      },
    },
    {
      question: { en: "Does resonance create energy?", he: "האם תהודה יוצרת אנרגיה?" },
      answer: {
        en: "No. All the energy comes from whatever does the pushing. Resonance only means that the pushes are timed so that the energy is stored up instead of being handed back.",
        he: "לא. כל האנרגיה באה ממי שדוחף. תהודה אומרת רק שהדחיפות מתוזמנות כך שהאנרגיה נאגרת במקום לחזור.",
      },
    },
  ],
  related: [
    "q-factor",
    "damping",
    "forced-oscillation",
    "amplitude-response",
    "beats",
    "simple-harmonic-oscillator",
    "normal-modes",
    "standing-wave",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations",
      label: { en: "Forced oscillations and resonance curves", he: "תנודות מאולצות ועקומות תהודה" },
      publisher: "OpenStax",
    },
    {
      url: "https://arxiv.org/pdf/1811.08353",
      label: {
        en: "Mechanical resonance: 300 years from discovery to understanding, with Galileo's error, Euler, Young, Helmholtz and Hertz",
        he: "תהודה מכנית: 300 שנה מהגילוי להבנה, עם הטעות של גלילאו, אוילר, יאנג, הלמהולץ והרץ",
      },
      publisher: "Jörn Bleck-Neuhaus, via arXiv",
    },
    {
      url: "https://archive.org/stream/dialoguesconcern00galiuoft/dialoguesconcern00galiuoft_djvu.txt",
      label: {
        en: "Galileo, Two New Sciences, in English: the bell, the strings and the goblet (pages 97 to 99)",
        he: "גלילאו, שני מדעים חדשים, באנגלית: הפעמון, המיתרים והגביע (עמודים 97 עד 99)",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.ketchum.org/billah/Billah-Scanlan.pdf",
      label: {
        en: "Billah and Scanlan, Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks (1991)",
        he: "בילה וסקנלן, תהודה, כשל גשר טקומה נארוז וספרי הלימוד בפיזיקה (1991)",
      },
      publisher: "American Journal of Physics, via ketchum.org",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tacoma_Narrows_Bridge_(1940)",
      label: {
        en: "The Tacoma Narrows Bridge of 1940 and the debate about its fall",
        he: "גשר טקומה נארוז מ־1940 והוויכוח על נפילתו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Broughton_Suspension_Bridge",
      label: { en: "The Broughton bridge, its collapse and the inquiry", he: "גשר ברוטון, הקריסה והחקירה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Angers_Bridge",
      label: { en: "The collapse of the Angers bridge in 1850", he: "קריסת הגשר באנז׳ה ב־1850" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nature.com/articles/s41467-021-27568-y",
      label: {
        en: "Why the London Millennium Bridge swayed, without people in step (2021)",
        he: "למה גשר המילניום בלונדון התנדנד, בלי אנשים שצועדים בקצב (2021)",
      },
      publisher: "Nature Communications",
    },
    {
      url: "https://en.wikipedia.org/wiki/Millennium_Bridge,_London",
      label: {
        en: "The Millennium Bridge, its opening and its dampers",
        he: "גשר המילניום, הפתיחה והמרסנים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://calteches.library.caltech.edu/3478/1/Beck.pdf",
      label: {
        en: "The Mexico City earthquake of 1985, lake bed and buildings",
        he: "רעידת האדמה במקסיקו סיטי ב־1985, קרקעית האגם והבניינים",
      },
      publisher: "Engineering & Science, Caltech",
    },
    {
      url: "https://www.scientificamerican.com/article/fact-or-fiction-opera-singer-can-shatter-glass/",
      label: {
        en: "Can an opera singer's voice shatter glass?",
        he: "האם קול של זמרת אופרה יכול לנפץ כוס?",
      },
      publisher: "Scientific American",
    },
    {
      url: "https://blogs.sw.siemens.com/simcenter/digital-debunking-can-you-actually-shatter-glass-with-your-voice/",
      label: {
        en: "A wine glass driven at its natural frequency, simulated",
        he: "הדמיה של כוס יין שדוחפים אותה בתדירות הטבעית שלה",
      },
      publisher: "Siemens",
    },
    {
      url: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-q-ra",
      label: {
        en: "Q factors of tuning forks, quartz and atomic clocks",
        he: "גורמי איכות של קולנים, קוורץ ושעונים אטומיים",
      },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Q_factor",
      label: {
        en: "The Q factor and how quickly a vibration dies away",
        he: "גורם האיכות וכמה מהר רטט דועך",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tuning_fork",
      label: { en: "Tuning forks, and the quartz fork in a watch", he: "קולנים, וקולן הקוורץ שבשעון יד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/si-base-units/second",
      label: {
        en: "The second, defined by a resonance of caesium",
        he: "השנייה, שמוגדרת לפי תהודה של צזיום",
      },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nuclear_magnetic_resonance",
      label: {
        en: "Nuclear magnetic resonance, from Rabi to Bloch and Purcell",
        he: "תהודה מגנטית גרעינית, מרבי ועד בלוך ופרסל",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Physics_of_magnetic_resonance_imaging",
      label: { en: "The physics of magnetic resonance imaging", he: "הפיזיקה של דימות בתהודה מגנטית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tuner_(radio)",
      label: { en: "How a radio tuner picks one station", he: "איך מקלט רדיו בוחר תחנה אחת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Helmholtz_resonance",
      label: { en: "Helmholtz resonators", he: "מהודי הלמהולץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tuned_mass_damper",
      label: { en: "Tuned mass dampers, with Taipei 101", he: "מרסני מסה מכוונים, עם טאיפיי 101" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.dictionary.com/browse/resonance",
      label: { en: "The word resonance and its origin", he: "המילה האנגלית לתהודה ומקורה" },
      publisher: "Dictionary.com",
    },
  ],
};
