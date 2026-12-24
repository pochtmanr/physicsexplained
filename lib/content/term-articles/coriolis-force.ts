import type { TermArticle } from "./types";

export const coriolisForce: TermArticle = {
  seo: {
    title: {
      en: "Coriolis Force: What It Is and Why Storms Spin",
      he: "כוח קוריוליס: מהו, ולמה סופות מסתובבות",
    },
    description: {
      en: "The Coriolis force bends moving things right in the north and left in the south. See why, how big it is, and what really happens in a bathtub.",
      he: "כוח קוריוליס מסיט גופים נעים ימינה בצפון ושמאלה בדרום. ראו למה, כמה הוא גדול, ומה באמת קורה באמבטיה.",
    },
  },
  definition: [
    {
      en: "The Coriolis force is the sideways push that a moving object seems to feel when you watch it from something that turns. On the Earth it bends winds, ocean currents and long shots to the right in the northern hemisphere and to the left in the southern.",
      he: "כוח קוריוליס הוא הדחיפה הצידה שגוף נע כאילו מרגיש כשמסתכלים עליו מתוך משהו שמסתובב. על כדור הארץ הוא מסיט רוחות, זרמי ים ויריות ארוכות ימינה בחצי הכדור הצפוני ושמאלה בדרומי.",
    },
    {
      en: "Nothing actually pushes. The object carries on in its straight line while the ground turns underneath it. For someone who turns with the ground the path looks curved, and [[person:isaac-newton|Newton]]'s laws only work for that person if a sideways force is added. Physicists call it a fictitious or inertial force. The name is about its origin: the curve itself can be measured.",
      he: "שום דבר לא דוחף באמת. הגוף ממשיך בקו ישר, והקרקע מסתובבת מתחתיו. למי שמסתובב עם הקרקע המסלול נראה עקום, וחוקי [[person:isaac-newton|ניוטון]] עובדים מבחינתו רק אם מוסיפים כוח הצידה. פיזיקאים קוראים לו כוח מדומה או כוח אינרציאלי. השם מתאר את המקור שלו: את העיקול עצמו אפשר למדוד.",
    },
    {
      en: "Three things set its size: the mass, the speed and how fast the surroundings turn. It always acts at a right angle to the motion, so it changes the direction and never the speed. Something that rests on the turning ground does not feel it at all.",
      he: "שלושה דברים קובעים את גודלו: המסה, המהירות וקצב הסיבוב של הסביבה. הוא תמיד ניצב לתנועה, ולכן הוא משנה את הכיוון ואף פעם לא את גודל המהירות. גוף שנח על הקרקע המסתובבת לא מרגיש אותו כלל.",
    },
    {
      scene: "CoriolisTwoViewsScene",
      caption: {
        en: "One ball, two views: straight from outside, curved on the turntable. It is rolled from the centre at the gold target. From outside, the target moves away while the ball goes straight. On the table the target stays still and the ball bends away from it. Reverse the spin and it bends the other way.",
        he: "כדור אחד, שני מבטים: ישר מבחוץ, עקום על השולחן המסתובב. מגלגלים אותו מהמרכז אל המטרה הזהובה. מבחוץ המטרה מתרחקת והכדור נע ישר. על השולחן המטרה עומדת במקומה והכדור סוטה ממנה. הפכו את הסיבוב והוא יסטה לצד השני.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the factor of 2 comes from", he: "מאיפה בא הגורם 2" },
      blocks: [
        {
          en: "Roll a ball outwards on a turntable that spins at a rate $\\Omega$. Two things happen in the eyes of someone on the table. The direction of the ball's motion keeps turning, simply because the viewer is turning. This gives a sideways acceleration $\\Omega v$. At the same time the ball reaches parts of the table that move faster and faster, so it falls behind them more and more. This gives another $\\Omega v$. Together they make $2\\Omega v$.",
          he: "גלגלו כדור החוצה על שולחן שמסתובב בקצב $\\Omega$. בעיני מי שנמצא על השולחן קורים שני דברים. כיוון התנועה של הכדור מסתובב כל הזמן, פשוט משום שהצופה מסתובב. זה נותן תאוצה הצידה של $\\Omega v$. בו בזמן הכדור מגיע לחלקים של השולחן שנעים מהר יותר ויותר, ולכן הוא מפגר אחריהם יותר ויותר. זה נותן עוד $\\Omega v$. יחד הם $2\\Omega v$.",
        },
        {
          en: "The popular explanation uses only the second part: air that leaves the equator keeps the high eastward speed it had there, and so runs ahead of the ground. George Hadley reasoned in this way about the trade winds in 1735. It gives the right direction, but only half of the force, and it says nothing about motion to the east or west. In fact level motion is bent equally in every direction.",
          he: "ההסבר הנפוץ משתמש רק בחלק השני: אוויר שעוזב את קו המשווה שומר על המהירות הגבוהה מזרחה שהייתה לו שם, ולכן מקדים את הקרקע. כך הסביר ג׳ורג׳ הדלי את רוחות הסחר ב־1735. ההסבר נותן את הכיוון הנכון, אבל רק חצי מהכוח, והוא לא אומר דבר על תנועה מזרחה או מערבה. למעשה תנועה אופקית מוסטת באותה מידה בכל הכיוונים.",
        },
        {
          en: "The turning viewer also needs the [[term:centrifugal-force|centrifugal force]], which points away from the axis and acts even on things at rest. On the turning Earth it is already part of what we call weight, so for winds and currents it is the Coriolis force that matters. The [[/classical-mechanics/non-inertial-frames|topic on non-inertial frames]] puts the two together.",
          he: "הצופה המסתובב צריך גם את [[term:centrifugal-force|הכוח הצנטריפוגלי]], שפונה הרחק מהציר ופועל אפילו על גופים במנוחה. על כדור הארץ המסתובב הוא כבר חלק ממה שאנחנו קוראים לו משקל, ולכן ברוחות ובזרמים מה שחשוב הוא כוח קוריוליס. [[/classical-mechanics/non-inertial-frames|הנושא על מערכות לא אינרציאליות]] מחבר בין השניים.",
        },
      ],
    },
    {
      title: { en: "Strongest at the poles, zero at the equator", he: "חזק ביותר בקטבים, אפס בקו המשווה" },
      blocks: [
        {
          en: "At the North Pole the ground under your feet turns once a day like a turntable, anticlockwise seen from above. At the equator it does not turn like that at all: it is carried along and tipped over, but north stays in the same direction under you. In between, the ground turns at a rate $\\Omega\\sin\\varphi$, where $\\varphi$ is the latitude. Seen from above the South Pole the Earth turns clockwise, and so the deflection changes sides.",
          he: "בקוטב הצפוני הקרקע שמתחת לרגליכם מסתובבת פעם ביום כמו שולחן מסתובב, נגד כיוון השעון במבט מלמעלה. בקו המשווה היא בכלל לא מסתובבת כך: היא נישאת קדימה ומוטה, אבל הצפון נשאר מתחתיכם באותו כיוון. בין לבין הקרקע מסתובבת בקצב $\\Omega\\sin\\varphi$, כש־$\\varphi$ הוא קו הרוחב. במבט מעל הקוטב הדרומי כדור הארץ מסתובב עם כיוון השעון, ולכן הסטייה מחליפה צד.",
        },
        {
          scene: "CoriolisLatitudeScene",
          caption: {
            en: "Right in the north, left in the south, nothing at the equator. The graph shows the sideways acceleration of level motion at every latitude. Above it is the path of something that moves freely for three hours. Change the latitude and cross the equator to see the bend change sides.",
            he: "ימינה בצפון, שמאלה בדרום, כלום בקו המשווה. הגרף מראה את התאוצה הצידית של תנועה אופקית בכל קו רוחב. מעליו מצויר המסלול של גוף שנע חופשי במשך שלוש שעות. שנו את קו הרוחב וחצו את קו המשווה כדי לראות את העיקול מחליף צד.",
          },
        },
        {
          en: "Left to itself, a moving mass of air or water would go round in a circle, clockwise in the north. At 10 m/s and middle latitudes the circle is about 100 km in radius and takes about 17 hours. Drifting buoys in the Baltic Sea have been seen to trace such loops after a strong wind died down.",
          he: "גוש נע של אוויר או מים, אם מניחים לו, היה מסתובב במעגל, עם כיוון השעון בצפון. ב־⁦10 m/s⁩ ובקווי רוחב בינוניים רדיוס המעגל הוא כ־⁦100 km⁩ וההקפה נמשכת כ־17 שעות. מצופים נסחפים בים הבלטי נראו מציירים לולאות כאלה אחרי שרוח חזקה שככה.",
        },
        {
          en: "The formula with $\\sin\\varphi$ covers only the level part of the force. There is also an up-and-down part, which is largest at the equator. Things that move east become slightly lighter, and things that move west slightly heavier. This is the Eötvös effect, after [[person:roland-eotvos|Loránd Eötvös]], who noticed it in gravity readings made on ships. At 10 m/s along the equator it changes the weight by about 0.015%.",
          he: "הנוסחה עם $\\sin\\varphi$ מתארת רק את החלק האופקי של הכוח. יש גם חלק אנכי, והוא הגדול ביותר בקו המשווה. גופים שנעים מזרחה נעשים מעט קלים יותר, וגופים שנעים מערבה מעט כבדים יותר. זהו אפקט אטווש, על שם [[person:roland-eotvos|לוראנד אטווש]], שהבחין בו במדידות כבידה שנעשו על אוניות. ב־⁦10 m/s⁩ לאורך קו המשווה הוא משנה את המשקל ב־0.015% בערך.",
        },
      ],
    },
    {
      title: { en: "Why storms turn anticlockwise in the north", he: "למה סופות בצפון מסתובבות נגד כיוון השעון" },
      blocks: [
        {
          en: "This looks like a contradiction. If everything bends to the right, why does the air round a low-pressure area in the north turn anticlockwise, which is a constant turn to the left?",
          he: "זה נראה כמו סתירה. אם הכול סוטה ימינה, למה האוויר סביב שקע ברומטרי בצפון מסתובב נגד כיוון השעון, כלומר פונה שמאלה כל הזמן?",
        },
        {
          en: "The answer is that two forces act. Higher pressure outside pushes the air inwards, towards the low. As the air starts to move, the Coriolis force bends it to the right, so it misses the centre and passes with the low on its left. From then on the pressure pulls it to the left, towards the centre, while the Coriolis force pulls to the right, away from it. The pressure wins by a little, and the air curves left round the low. That is anticlockwise. In the south every side is swapped and the air goes round clockwise.",
          he: "התשובה היא שפועלים כאן שני כוחות. הלחץ הגבוה מבחוץ דוחף את האוויר פנימה, אל השקע. כשהאוויר מתחיל לנוע, כוח קוריוליס מסיט אותו ימינה, ולכן הוא מחטיא את המרכז ועובר כשהשקע משמאלו. מכאן ואילך הלחץ מושך אותו שמאלה, אל המרכז, וכוח קוריוליס מושך ימינה, הרחק ממנו. הלחץ מנצח במעט, והאוויר מתעקל שמאלה סביב השקע. זה נגד כיוון השעון. בדרום כל הצדדים מתחלפים, והאוויר מקיף את השקע עם כיוון השעון.",
        },
        {
          en: "This gives a handy rule. Stand with your back to the wind in the northern hemisphere, and the low pressure is on your left. It is known as Buys Ballot's law. Near the ground, friction slows the air and weakens the Coriolis force, so the wind also drifts inwards and feeds the storm.",
          he: "מכאן בא כלל שימושי. עמדו עם הגב לרוח בחצי הכדור הצפוני, והלחץ הנמוך יהיה משמאלכם. זהו חוק בויס־באלוט. קרוב לקרקע החיכוך מאט את האוויר ומחליש את כוח קוריוליס, ולכן הרוח גם נסחפת פנימה ומזינה את הסופה.",
        },
        {
          en: "Tropical storms need this effect to start turning, and within about 5° of the equator it is usually too weak. Usually, not always: in December 2001 the storm Vamei formed only about 1.5° north of it, near Singapore.",
          he: "סופות טרופיות זקוקות לאפקט הזה כדי להתחיל להסתובב, ובטווח של 5° בערך מקו המשווה הוא בדרך כלל חלש מדי. בדרך כלל, לא תמיד: בדצמבר 2001 הסופה ואמיי נוצרה רק כ־1.5° מצפון לו, ליד סינגפור.",
        },
      ],
    },
    {
      title: { en: "The bathtub myth, tested", he: "מיתוס האמבטיה במבחן" },
      blocks: [
        {
          en: "Does water drain one way in Europe and the other way in Australia? In your sink, no. The water always has some swirl left from filling it or from washing your hands, and that swirl, with the shape of the basin, is far stronger than the Earth's gentle turn. As the water closes in on the drain it spins faster, because it keeps its [[term:angular-momentum|angular momentum]], so whatever small swirl it had is magnified.",
          he: "האם מים מתנקזים בכיוון אחד באירופה ובכיוון הפוך באוסטרליה? בכיור שלכם, לא. במים תמיד נשארת מערבולת קטנה מהמילוי או משטיפת הידיים, והיא, יחד עם צורת הכיור, חזקה בהרבה מהסיבוב העדין של כדור הארץ. כשהמים מתקרבים לפתח הניקוז הם מסתובבים מהר יותר, כי [[term:angular-momentum|התנע הזוויתי]] שלהם נשמר, ולכן כל מערבולת קטנה שהייתה בהם מתגברת.",
        },
        {
          en: "Take away every other cause, though, and the effect is there. In 1962 Ascher Shapiro at MIT used a round, flat-bottomed tank about 2 m wide, filled 15 cm deep, with a drain hole less than 1 cm across. He filled it with a clockwise swirl, so that the filling could not help the result he expected, covered it and let it stand for 24 hours. Then he pulled the plug. For the first 12 to 15 minutes a small float over the drain did not move. Then it began to turn anticlockwise, and at the end it went round once every three or four seconds.",
          he: "אבל אם מסלקים כל גורם אחר, האפקט קיים. ב־1962 השתמש אשר שפירו מ־⁦MIT⁩ במכל עגול שטוח תחתית ברוחב ⁦2 m⁩ בערך, מלא לעומק ⁦15 cm⁩, עם פתח ניקוז שקוטרו פחות מ־⁦1 cm⁩. הוא מילא אותו בתנועה עם כיוון השעון, כדי שהמילוי לא יוכל לעזור לתוצאה שציפה לה, כיסה אותו והשאיר אותו לעמוד 24 שעות. אז שלף את הפקק. ב־12 עד 15 הדקות הראשונות מצוף קטן מעל הפתח לא זז. אחר כך הוא התחיל להסתובב נגד כיוון השעון, ובסוף השלים סיבוב בכל שלוש או ארבע שניות.",
        },
        {
          en: "In 1965 Lloyd Trefethen and colleagues repeated this at the University of Sydney, with the water left for 18 hours or more. All five of those runs drained clockwise. The team was careful: they wrote only that they had acquired confidence in the idea. So the story is true of a still tank after a day of waiting, and false of a bathroom.",
          he: "ב־1965 לויד טרפת׳ן ועמיתיו חזרו על כך באוניברסיטת סידני, כשהמים עמדו 18 שעות או יותר. כל חמש ההרצות האלה התנקזו עם כיוון השעון. הצוות נזהר: הם כתבו רק שרכשו ביטחון ברעיון. הסיפור נכון אפוא למכל שקט אחרי יום של המתנה, ולא נכון לחדר האמבטיה.",
        },
      ],
    },
    {
      title: { en: "Cannonballs, pendulums and a name", he: "פגזים, מטוטלות ושם" },
      blocks: [
        {
          en: "The idea is older than the name. In 1651 Giovanni Battista Riccioli, with Francesco Grimaldi, argued that on a turning Earth a cannonball fired north should land to the east of its target. Gunners saw nothing of the kind, so he took it as evidence that the Earth stands still. The reasoning about the direction was good. What he did not know was how small the effect is.",
          he: "הרעיון עתיק מהשם. ב־1651 טען ג׳ובאני בטיסטה ריצ׳ולי, יחד עם פרנצ׳סקו גרימלדי, שעל כדור ארץ מסתובב כדור תותח שנורה צפונה אמור לנחות ממזרח למטרה. התותחנים לא ראו שום דבר כזה, ולכן הוא ראה בכך עדות שכדור הארץ עומד במקומו. ההיגיון לגבי הכיוון היה נכון. מה שהוא לא ידע הוא כמה קטן האפקט.",
        },
        {
          en: "[[person:pierre-simon-laplace|Laplace]] had the right terms in his equations for the tides in the 1770s, but did not see what they meant. [[person:gaspard-gustave-de-coriolis|Coriolis]] came to the force in 1835 from a different side. He was studying machines with moving parts that turn, not weather, and he called it the compound centrifugal force. [[person:leon-foucault|Foucault]] made it visible in 1851 with a long pendulum in Paris whose swing turned clockwise by about 11° an hour. The American teacher William Ferrel brought it into the study of winds a few years later.",
          he: "אצל [[person:pierre-simon-laplace|לפלס]] היו האיברים הנכונים כבר במשוואות הגאות שלו בשנות ה־70 של המאה ה־18, אבל הוא לא ראה את משמעותם. [[person:gaspard-gustave-de-coriolis|קוריוליס]] הגיע אל הכוח ב־1835 מכיוון אחר. הוא חקר מכונות עם חלקים נעים ומסתובבים, לא מזג אוויר, וקרא לו הכוח הצנטריפוגלי המורכב. [[person:leon-foucault|פוקו]] הפך אותו לגלוי ב־1851 בעזרת מטוטלת ארוכה בפריז, שמישור התנודה שלה הסתובב עם כיוון השעון ב־11° בערך בכל שעה. המורה האמריקני ויליאם פרל הכניס אותו לחקר הרוחות כמה שנים אחר כך.",
        },
        {
          en: "One well-known story is probably not true. It says that in 1914, near the Falkland Islands, British shells fell 100 yards to the left because the sights were corrected for the northern hemisphere. Christopher Graney, who writes on the history of astronomy, found no trace of it before a book of 1953, and an account of the battle written soon after it does not mention any such error.",
          he: "סיפור ידוע אחד כנראה לא נכון. לפיו, ב־1914 ליד איי פוקלנד נפלו פגזים בריטיים 100 יארד שמאלה מהמטרה, כי הכוונות תוקנו לחצי הכדור הצפוני. כריסטופר גרייני, שכותב על תולדות האסטרונומיה, לא מצא לו זכר לפני ספר מ־1953, ותיאור של הקרב שנכתב זמן קצר אחריו לא מזכיר שום טעות כזאת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\vec F_C = -2m\\,\\vec\\Omega \\times \\vec v",
      text: {
        en: "The Coriolis force on a mass m that moves with velocity v, measured in surroundings that turn at the rate Ω. The cross product makes it point at a right angle to both the motion and the axis.",
        he: "כוח קוריוליס על מסה m שנעה במהירות v, שנמדדת בסביבה שמסתובבת בקצב Ω. בזכות המכפלה הווקטורית הוא ניצב גם לתנועה וגם לציר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "a = 2\\,\\Omega\\,v\\sin\\varphi",
      text: {
        en: "Sideways acceleration of level motion at latitude φ, with southern latitudes negative. A positive result is to the right, a negative one to the left. For the Earth, Ω is 7.29 × 10⁻⁵ radians per second.",
        he: "התאוצה הצידית של תנועה אופקית בקו רוחב φ, כשקווי רוחב דרומיים שליליים. תוצאה חיובית היא ימינה, ושלילית שמאלה. לכדור הארץ Ω הוא ⁦7.29 × 10⁻⁵⁩ רדיאנים לשנייה.",
      },
    },
    {
      tex: "s \\approx \\tfrac{1}{2}\\,a\\,t^2 = \\Omega\\,v\\,t^2\\sin\\varphi",
      text: {
        en: "How far something has drifted sideways after a time t. It holds as long as the path has bent only a little, up to about an hour at middle latitudes.",
        he: "כמה גוף נסחף הצידה אחרי זמן t. הנוסחה נכונה כל עוד המסלול התעקל רק מעט, עד כשעה בקווי רוחב בינוניים.",
      },
    },
    {
      tex: "R = \\frac{v}{2\\,\\Omega\\sin\\varphi}, \\qquad T = \\frac{\\pi}{\\Omega\\sin\\varphi}",
      text: {
        en: "Radius and time of the circle that free level motion follows. The time does not depend on the speed: about 12 hours at the pole and 17 at 45°.",
        he: "הרדיוס וזמן ההקפה של המעגל שתנועה אופקית חופשית עוברת. הזמן לא תלוי במהירות: כ־12 שעות בקוטב ו־17 ב־45°.",
      },
    },
    {
      tex: "\\Delta g = -2\\,\\Omega\\,v_{\\text{east}}\\cos\\varphi",
      text: {
        en: "The main part of the Eötvös effect: moving east lowers the measured gravity, moving west raises it.",
        he: "החלק העיקרי של אפקט אטווש: תנועה מזרחה מקטינה את תאוצת הכובד הנמדדת, ותנועה מערבה מגדילה אותה.",
      },
    },
  ],
  table: {
    title: { en: "How far the Earth's turning moves things sideways", he: "כמה סיבוב כדור הארץ מסיט גופים הצידה" },
    intro: {
      en: "Worked out for latitude 45° with nothing to hold the course. In the north the drift is to the right, in the south to the left. Air resistance is left out.",
      he: "חושב לקו רוחב 45°, כשדבר לא שומר על המסלול. בצפון הסטייה היא ימינה, בדרום שמאלה. התנגדות האוויר לא נכללת.",
    },
    header: [
      { en: "What moves", he: "מה נע" },
      { en: "Speed and time", he: "מהירות וזמן" },
      { en: "Sideways acceleration (mm/s²)", he: "תאוצה הצידה (⁦mm/s²⁩)" },
      { en: "Drift", he: "סטייה" },
    ],
    rows: [
      [
        { en: "Water in a bath", he: "מים באמבטיה" },
        { en: "0.1 m/s for 1 minute", he: "⁦0.1 m/s⁩ במשך דקה" },
        "0.010",
        { en: "19 mm", he: "⁦19 mm⁩" },
      ],
      [
        { en: "A hard football shot", he: "בעיטה חזקה בכדורגל" },
        { en: "30 m/s for 1 second", he: "⁦30 m/s⁩ במשך שנייה" },
        "3.1",
        { en: "1.5 mm", he: "⁦1.5 mm⁩" },
      ],
      [
        { en: "A rifle bullet over 1 km", he: "קליע של רובה למרחק ⁦1 km⁩" },
        { en: "800 m/s for 1.25 seconds", he: "⁦800 m/s⁩ במשך 1.25 שניות" },
        "83",
        { en: "6.4 cm", he: "⁦6.4 cm⁩" },
      ],
      [
        { en: "A car, if its tyres did not grip", he: "מכונית, אילו הצמיגים לא נאחזו בכביש" },
        { en: "30 m/s for 1 minute", he: "⁦30 m/s⁩ במשך דקה" },
        "3.1",
        { en: "5.6 m", he: "⁦5.6 m⁩" },
      ],
      [
        { en: "An airliner, if nobody steered", he: "מטוס נוסעים, אילו איש לא היה מנווט" },
        { en: "250 m/s for 10 minutes", he: "⁦250 m/s⁩ במשך 10 דקות" },
        "26",
        { en: "4.6 km", he: "⁦4.6 km⁩" },
      ],
      [
        { en: "Wind", he: "רוח" },
        { en: "10 m/s for 1 hour", he: "⁦10 m/s⁩ במשך שעה" },
        "1.0",
        { en: "6.6 km", he: "⁦6.6 km⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1651",
      title: { en: "Riccioli and the cannonball", he: "ריצ׳ולי וכדור התותח" },
      text: {
        en: "The *Almagestum Novum* describes a shot fired north that lands to the east on a turning Earth, as an argument against [[person:nicolaus-copernicus|Copernicus]].",
        he: "ה־*Almagestum Novum* מתאר ירייה צפונה שנוחתת במזרח על כדור ארץ מסתובב, כטיעון נגד [[person:nicolaus-copernicus|קופרניקוס]].",
      },
    },
    {
      year: { en: "1770s", he: "שנות ה־70 של המאה ה־18" },
      title: { en: "Laplace's tides", he: "הגאות של לפלס" },
      text: {
        en: "Laplace's equations for tides on a turning Earth contain the terms with 2Ω, some sixty years before Coriolis.",
        he: "משוואות הגאות של לפלס לכדור ארץ מסתובב מכילות את האיברים עם ⁦2Ω⁩, כשישים שנה לפני קוריוליס.",
      },
    },
    {
      year: "1831",
      title: { en: "Falling bodies land to the east", he: "גופים נופלים נוחתים במזרח" },
      text: {
        en: "In a mine 158.5 m deep in Saxony, 106 dropped bodies land on average 28.3 mm from the plumb line. Theory gives 27.5 mm.",
        he: "במכרה בעומק ⁦158.5 m⁩ בסקסוניה, 106 גופים שהופלו נוחתים בממוצע במרחק ⁦28.3 mm⁩ מקו האנך. התאוריה נותנת ⁦27.5 mm⁩.",
      },
    },
    {
      year: "1835",
      title: { en: "Coriolis publishes the force", he: "קוריוליס מפרסם את הכוח" },
      text: {
        en: "His paper on the equations of relative motion shows that a turning system needs a second force besides the ordinary centrifugal one.",
        he: "מאמרו על משוואות התנועה היחסית מראה שמערכת מסתובבת צריכה כוח שני, נוסף על הכוח הצנטריפוגלי הרגיל.",
      },
    },
    {
      year: "1851",
      title: { en: "Foucault's pendulum", he: "המטוטלת של פוקו" },
      text: {
        en: "A 28 kg ball on a 67 m wire under the dome of the Panthéon in Paris shows the Earth turning to anyone who waits.",
        he: "כדור של ⁦28 kg⁩ על תיל של ⁦67 m⁩ מתחת לכיפת הפנתאון בפריז מראה את סיבוב כדור הארץ לכל מי שמחכה.",
      },
    },
    {
      year: { en: "1856 to 1858", he: "1856 עד 1858" },
      title: { en: "Ferrel and the winds", he: "פרל והרוחות" },
      text: {
        en: "William Ferrel applies the force to the atmosphere, and states that it bends motion in any direction to the right in the north and to the left in the south.",
        he: "ויליאם פרל מיישם את הכוח על האטמוספירה, וקובע שהוא מסיט תנועה בכל כיוון ימינה בצפון ושמאלה בדרום.",
      },
    },
    {
      year: "1962",
      title: { en: "Shapiro's bathtub", he: "האמבטיה של שפירו" },
      text: {
        en: "At MIT, water that has stood for 24 hours drains anticlockwise. Three years later a team in Sydney finds the opposite direction.",
        he: "ב־⁦MIT⁩ מים שעמדו 24 שעות מתנקזים נגד כיוון השעון. שלוש שנים אחר כך צוות בסידני מוצא את הכיוון ההפוך.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Coriolis effect in simple terms?", he: "מהו אפקט קוריוליס במילים פשוטות?" },
      answer: {
        en: "It is the apparent bending of a moving object's path when you watch it from something that turns, such as the Earth. The object goes straight, and the ground turns under it.",
        he: "זהו העיקול שנראה במסלול של גוף נע כשמסתכלים עליו מתוך משהו שמסתובב, כמו כדור הארץ. הגוף נע ישר, והקרקע מסתובבת מתחתיו.",
      },
    },
    {
      question: {
        en: "Does the Coriolis force make water drain in opposite directions?",
        he: "האם כוח קוריוליס גורם למים להתנקז בכיוונים הפוכים?",
      },
      answer: {
        en: "Not in a sink, bath or toilet. Leftover swirl and the shape of the basin decide. It has been seen only in careful experiments, with water left still for most of a day.",
        he: "לא בכיור, באמבטיה או בשירותים. מה שקובע הוא המערבולת שנשארה וצורת הכלי. ראו את זה רק בניסויים זהירים, כשהמים עמדו בשקט רוב היממה.",
      },
    },
    {
      question: { en: "Is the Coriolis force a real force?", he: "האם כוח קוריוליס הוא כוח אמיתי?" },
      answer: {
        en: "No object exerts it, and it disappears when you describe the motion from outside, without turning. The bent path over the ground is real, and weather forecasts must include it.",
        he: "שום גוף לא מפעיל אותו, והוא נעלם כשמתארים את התנועה מבחוץ, בלי להסתובב. המסלול העקום מעל הקרקע אמיתי, ותחזיות מזג אוויר חייבות לכלול אותו.",
      },
    },
    {
      question: {
        en: "Why is there no Coriolis force at the equator?",
        he: "למה אין כוח קוריוליס בקו המשווה?",
      },
      answer: {
        en: "Because the ground there does not turn about the vertical, so level motion is not bent sideways. An up-and-down part remains: moving east makes things slightly lighter.",
        he: "כי הקרקע שם לא מסתובבת סביב האנך, ולכן תנועה אופקית לא מוסטת הצידה. נשאר חלק אנכי: תנועה מזרחה עושה גופים מעט קלים יותר.",
      },
    },
    {
      question: {
        en: "Why do hurricanes spin anticlockwise in the northern hemisphere?",
        he: "למה הוריקנים מסתובבים נגד כיוון השעון בחצי הכדור הצפוני?",
      },
      answer: {
        en: "Air rushing towards the low pressure is bent to the right and misses the centre. The pressure then keeps pulling it round with the low on its left, which is anticlockwise.",
        he: "אוויר שזורם אל הלחץ הנמוך מוסט ימינה ומחטיא את המרכז. הלחץ ממשיך אז למשוך אותו סביב השקע כשהשקע משמאלו, וזה נגד כיוון השעון.",
      },
    },
  ],
  related: [
    "centrifugal-force",
    "inertial-frame",
    "angular-velocity",
    "angular-momentum",
    "cross-product",
    "vortex",
    "gyroscope",
    "projectile-motion",
  ],
  links: [
    {
      url: "https://journal.meteohistory.org/index.php/hom/article/download/30/30",
      label: {
        en: "The Coriolis effect: four centuries of conflict, a history to 1885 (Anders Persson)",
        he: "אפקט קוריוליס: ארבע מאות שנים של מחלוקת, היסטוריה עד 1885 (אנדרש פרסון)",
      },
      publisher: "History of Meteorology",
    },
    {
      url: "https://en.wikipedia.org/wiki/Coriolis_force",
      label: {
        en: "Coriolis force, with Shapiro's and Trefethen's experiments",
        he: "כוח קוריוליס, עם הניסויים של שפירו וטרפת׳ן",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.technologyreview.com/2012/10/24/183079/verifying-a-vortex/amp/",
      label: { en: "Verifying a vortex: Ascher Shapiro's tank", he: "לאמת מערבולת: המכל של אשר שפירו" },
      publisher: "MIT Technology Review",
    },
    {
      url: "https://time.com/archive/6628210/hydrodynamics-the-bathtub-vortex",
      label: {
        en: "The bathtub vortex, a report on the Sydney experiment from 1965",
        he: "מערבולת האמבטיה, דיווח על הניסוי בסידני מ־1965",
      },
      publisher: "TIME",
    },
    {
      url: "https://courses.ems.psu.edu/meteo3/node/2003",
      label: { en: "Apparent forces and the wind round a low", he: "כוחות מדומים והרוח סביב שקע" },
      publisher: "Penn State University",
    },
    {
      url: "https://en.wikipedia.org/wiki/Buys_Ballot%27s_law",
      label: { en: "Buys Ballot's law", he: "חוק בויס־באלוט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.hko.gov.hk/en/education/tropical-cyclone/classification-naming-characteristics/00150-why-do-tropical-cyclones-always-form-more-than-5-degrees-of-latitude-away-from-the-equator.html",
      label: {
        en: "Why tropical cyclones form more than 5° from the equator",
        he: "למה ציקלונים טרופיים נוצרים במרחק של יותר מ־5° מקו המשווה",
      },
      publisher: "Hong Kong Observatory",
    },
    {
      url: "https://en.wikipedia.org/wiki/Tropical_Storm_Vamei",
      label: { en: "Tropical Storm Vamei", he: "הסופה הטרופית ואמיי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicstoday.aip.org/letters/coriolis-effect-two-centuries-before-coriolis",
      label: {
        en: "Riccioli and Grimaldi, two centuries before Coriolis (Christopher Graney)",
        he: "ריצ׳ולי וגרימלדי, מאתיים שנה לפני קוריוליס (כריסטופר גרייני)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://physicstoday.aip.org/letters/correcting-the-coriolis-correlation",
      label: {
        en: "What Riccioli and Grimaldi got only half right (Rashid Akmaev)",
        he: "מה שריצ׳ולי וגרימלדי צדקו בו רק חלקית (ראשיד אקמייב)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://physicstoday.aip.org/opinion/wide-of-the-mark-by-100-yards-textbooks-and-the-falklands-coriolis-myth",
      label: {
        en: "The Falklands story as a myth (Christopher Graney)",
        he: "סיפור פוקלנד כמיתוס (כריסטופר גרייני)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Coriolis/",
      label: { en: "Gaspard Gustave de Coriolis, biography", he: "גספר־גוסטב דה קוריוליס, ביוגרפיה" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Ferrel/",
      label: { en: "William Ferrel, biography", he: "ויליאם פרל, ביוגרפיה" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Foucault_pendulum",
      label: { en: "Foucault's pendulum in the Panthéon", he: "המטוטלת של פוקו בפנתאון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/E%C3%B6tv%C3%B6s_effect",
      label: { en: "The Eötvös effect", he: "אפקט אטווש" },
      publisher: "Wikipedia",
    },
  ],
};
