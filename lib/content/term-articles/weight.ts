import type { TermArticle } from "./types";

export const weight: TermArticle = {
  seo: {
    title: { en: "Weight in Physics: Formula, Scales and Weightlessness", he: "משקל בפיזיקה: נוסחה, מאזניים וחוסר משקל" },
    description: {
      en: "Weight is the pull of gravity on a body, a force in newtons. See why a scale in a lift disagrees with it, and why astronauts float although they have it.",
      he: "משקל הוא המשיכה של הכבידה על גוף, כוח שנמדד בניוטונים. ראו למה מאזניים במעלית מראים ערך אחר, ולמה אסטרונאוטים מרחפים אף שיש להם משקל.",
    },
  },
  definition: [
    {
      en: "Weight is the force with which gravity pulls on a body. It is the [[term:mass|mass]] times the local acceleration of free fall, $W = mg$, and it is measured in newtons (N). It points down, towards the centre of the Earth or very nearly so.",
      he: "משקל הוא הכוח שבו הכבידה מושכת גוף. הוא שווה ל[[term:mass|מסה]] כפול תאוצת הנפילה החופשית במקום שבו הגוף נמצא, $W = mg$, והוא נמדד בניוטונים (N). הוא פונה למטה, אל מרכז כדור הארץ או קרוב מאוד לכך.",
    },
    {
      en: "A person with a mass of 70 kg weighs about 687 N on Earth and 113 N on the Moon. The mass is the same in both places. In everyday speech \"weight\" usually means the mass, and people give it in kilograms.",
      he: "אדם שמסתו ⁦70 kg⁩ שוקל כ־⁦687 N⁩ על כדור הארץ ו־⁦113 N⁩ על הירח. המסה זהה בשני המקומות. בשפה היומיומית המילה ״משקל״ מתכוונת בדרך כלל למסה, ואומרים אותו בקילוגרמים.",
    },
    {
      scene: "LiftScaleScene",
      caption: {
        en: "A scale in a lift does not show the weight, but the push it gives. Ride up, down or in a drop tower. The arrow for the weight never changes. The push of the scale follows the acceleration, and in the fall it is zero.",
        he: "מאזניים במעלית לא מראים את המשקל, אלא את הדחיפה שלהם. עלו, רדו או היכנסו למגדל נפילה. החץ של המשקל לא משתנה אף פעם. הדחיפה של המאזניים משתנה עם התאוצה, ובנפילה היא אפס.",
      },
    },
    {
      en: "What we feel as our own weight is not the pull itself. Gravity acts on every part of the body alike and leaves nothing to feel. We feel the floor or the chair pushing back.",
      he: "מה שאנחנו מרגישים כמשקל שלנו אינו המשיכה עצמה. הכבידה פועלת על כל חלק בגוף באותה מידה, ולכן אין מה להרגיש. מה שמרגישים הוא הרצפה או הכיסא שדוחפים בחזרה.",
    },
  ],
  sections: [
    {
      title: { en: "What a scale really measures", he: "מה מאזניים באמת מודדים" },
      blocks: [
        {
          en: "A bathroom scale measures the force between your feet and its plate, the [[term:normal-force|normal force]]. When you stand still, that push balances the weight and the two are equal in size. The scale divides the force by 9.81 m/s² and prints kilograms.",
          he: "מאזני אמבטיה מודדים את הכוח בין כפות הרגליים למשטח שלהם, [[term:normal-force|הכוח הנורמלי]]. כשעומדים במקום, הדחיפה הזאת מאזנת את המשקל, והשניים שווים בגודלם. המאזניים מחלקים את הכוח ב־⁦9.81 m/s²⁩ ומציגים קילוגרמים.",
        },
        {
          en: "In a lift that starts upwards, the floor has to carry you and speed you up as well, so it pushes harder. At 1.5 m/s² a person of 70 kg reads 81 kg. Steady motion makes no difference, however fast it is. The [[/classical-mechanics/newtons-three-laws|topic on Newton's laws]] derives the rule. The reading is often called the *apparent weight*.",
          he: "במעלית שמתחילה לעלות הרצפה צריכה גם לשאת אתכם וגם להאיץ אתכם, ולכן היא דוחפת חזק יותר. ב־⁦1.5 m/s²⁩ המאזניים מראים לאדם של ⁦70 kg⁩ ערך של ⁦81 kg⁩. תנועה במהירות קבועה לא משנה דבר, ולא חשוב כמה היא מהירה. [[/classical-mechanics/newtons-three-laws|הנושא על חוקי ניוטון]] גוזר את הכלל. למה שהמאזניים מראים קוראים לעתים קרובות *המשקל המדומה*.",
        },
        {
          en: "A balance with two pans behaves differently. It compares two bodies, and gravity and the lift act on both alike. It shows the same result on the Moon as on Earth, so it measures mass.",
          he: "מאזני כפות מתנהגים אחרת. הם משווים בין שני גופים, והכבידה והמעלית פועלות על שניהם באותה מידה. על הירח הם מראים אותה תוצאה כמו על כדור הארץ, ולכן הם מודדים מסה.",
        },
        {
          en: "Air makes a small error. It buoys a body up by the weight of the air displaced, about 0.8 N for a person. The article on [[term:buoyancy|buoyancy]] tells how water does the same on a larger scale: a swimmer who floats has a weight, and the water carries all of it.",
          he: "האוויר מוסיף שגיאה קטנה. הוא דוחף את הגוף כלפי מעלה בכוח ששווה למשקל האוויר שהגוף דחק, כ־⁦0.8 N⁩ לאדם. הערך על [[term:buoyancy|כוח הציפה]] מספר איך המים עושים אותו דבר בקנה מידה גדול יותר: לשחיין שצף יש משקל, והמים נושאים את כולו.",
        },
      ],
    },
    {
      title: { en: "Weightless is not without weight", he: "חסר משקל, ובכל זאת עם משקל" },
      blocks: [
        {
          en: "Astronauts on the International Space Station float although gravity there is about 90 percent as strong as on the ground. The station is only some 400 km up, and the pull of the Earth fades with the distance from its *centre*, which is 6371 km farther down.",
          he: "אסטרונאוטים בתחנת החלל הבין־לאומית מרחפים אף שהכבידה שם חזקה כמעט כמו על הקרקע, כ־90 אחוז ממנה. התחנה נמצאת בגובה של כ־⁦400 km⁩ בלבד, והמשיכה של כדור הארץ נחלשת עם המרחק מה*מרכז* שלו, שנמצא ⁦6371 km⁩ נוספים למטה.",
        },
        {
          scene: "WeightHeightScene",
          caption: {
            en: "In orbit the scale shows nothing, although the weight is mostly there. Move the person outwards and watch the weight fall with the square of the distance from the centre. Then put a tower under them: at the same height the scale shows the whole weight.",
            he: "במסלול המאזניים לא מראים כלום, אף שרוב המשקל עדיין שם. הרחיקו את האדם וראו איך המשקל יורד עם ריבוע המרחק מהמרכז. אחר כך הציבו מתחתיו מגדל: באותו גובה המאזניים מראים את כל המשקל.",
          },
        },
        {
          en: "They float because they fall. The station, the crew and everything loose in it fall round the Earth together, and moving sideways at 7.7 km/s they keep missing it. Nobody presses on the floor, because the floor falls as fast as they do. If you could stand on a tower 400 km high, you would weigh a little less than at home and feel perfectly normal.",
          he: "הם מרחפים כי הם נופלים. התחנה, הצוות וכל מה שמשוחרר בתוכה נופלים יחד סביב כדור הארץ, ומכיוון שהם נעים הצידה ב־⁦7.7 km/s⁩, הם מחטיאים אותו שוב ושוב. אף אחד לא לוחץ על הרצפה, כי הרצפה נופלת באותו קצב. אילו יכולתם לעמוד על מגדל בגובה ⁦400 km⁩, הייתם שוקלים קצת פחות מאשר בבית ומרגישים רגיל לגמרי.",
        },
        {
          en: "The same happens on Earth for short times. An aircraft that follows the path of a thrown stone gives its passengers 20 to 30 seconds of it. Even a jump does so for as long as you are in the air.",
          he: "אותו דבר קורה על כדור הארץ לזמנים קצרים. מטוס שטס לאורך המסלול של אבן שנזרקה נותן לנוסעים 20 עד 30 שניות כאלה. אפילו קפיצה עושה זאת, כל עוד אתם באוויר.",
        },
      ],
    },
    {
      title: { en: "Weight changes from place to place", he: "המשקל משתנה ממקום למקום" },
      blocks: [
        {
          en: "Gravity is not equally strong everywhere on the ground. The Earth turns, and it bulges at the equator, so $g$ is 9.780 m/s² there and 9.832 m/s² at the poles. The same person of 70 kg weighs 684.6 N at the equator and 688.2 N at a pole. The article on [[term:gravitational-acceleration|gravitational acceleration]] explains the differences.",
          he: "הכבידה לא חזקה באותה מידה בכל מקום על הקרקע. כדור הארץ מסתובב, והוא בולט בקו המשווה, ולכן $g$ הוא ⁦9.780 m/s²⁩ שם ו־⁦9.832 m/s²⁩ בקטבים. אותו אדם של ⁦70 kg⁩ שוקל ⁦684.6 N⁩ בקו המשווה ו־⁦688.2 N⁩ בקוטב. הערך על [[term:gravitational-acceleration|תאוצת הכובד]] מסביר את ההבדלים.",
        },
        {
          en: "This matters in trade. A spring scale that is exact at the equator shows half a percent too much at the pole. Precise scales are therefore adjusted in the place where they are used, with a known mass.",
          he: "במסחר זה חשוב. מאזני קפיץ שמדויקים בקו המשווה מראים בקוטב חצי אחוז יותר מדי. לכן מאזניים מדויקים מכוילים במקום שבו משתמשים בהם, בעזרת מסה ידועה.",
        },
      ],
    },
    {
      title: { en: "Two meanings of the word", he: "שתי משמעויות של המילה" },
      blocks: [
        {
          en: "In 1901 the General Conference on Weights and Measures settled a confusion that was already old. It declared that the word weight stands for a force, the product of the mass and the acceleration due to gravity. For the *standard* weight it fixed the value 9.80665 m/s².",
          he: "ב־1901 יישבה הוועידה הכללית למידות ולמשקלות בלבול שכבר אז היה ישן. היא קבעה שהמילה משקל מציינת כוח, המכפלה של המסה בתאוצת הכובד. למשקל *התקני* היא קבעה את הערך ⁦9.80665 m/s²⁩.",
        },
        {
          en: "Some textbooks define weight as the force that a scale shows. With that definition an astronaut in orbit really has no weight. This page keeps to the older one and calls the reading of a scale the apparent weight. The physics is the same, but it helps to know which meaning a book uses.",
          he: "יש ספרי לימוד שמגדירים משקל ככוח שהמאזניים מראים. לפי ההגדרה הזאת לאסטרונאוט במסלול באמת אין משקל. הדף הזה נשאר עם ההגדרה הישנה יותר, ולמה שהמאזניים מראים הוא קורא המשקל המדומה. הפיזיקה היא אותה פיזיקה, אבל כדאי לדעת באיזו משמעות הספר משתמש.",
        },
        {
          en: "[[person:isaac-newton|Newton]] had drawn the line between the two quantities in the opening pages of the *Principia*. He defined the quantity of matter first and wrote that it is *known by* the weight, being proportional to it. The weight itself he took as a force that is greater near the Earth and less farther away.",
          he: "[[person:isaac-newton|ניוטון]] הבחין בין שני הגדלים כבר בעמודי הפתיחה של ה־*Principia*. הוא הגדיר תחילה את כמות החומר, וכתב שהיא *נודעת לפי* המשקל, כי היא פרופורציונית לו. את המשקל עצמו ראה ככוח, שגדול יותר קרוב לכדור הארץ וקטן יותר רחוק ממנו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf W = m\\,\\mathbf g",
      text: {
        en: "Weight is a vector and points where free bodies fall. Its size is mg.",
        he: "המשקל הוא וקטור, והוא פונה לכיוון שאליו גופים חופשיים נופלים. גודלו mg.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "N = m\\,(g + a)",
      text: {
        en: "What a scale shows when the body accelerates upwards at a. In free fall a = −g, and it shows nothing.",
        he: "מה שהמאזניים מראים כשהגוף מאיץ כלפי מעלה ב־a. בנפילה חופשית ⁦a = −g⁩, והם לא מראים כלום.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "W = \\frac{G M m}{r^2}",
      text: {
        en: "The same force from Newton's law of gravitation, at a distance r from the centre of a planet of mass M.",
        he: "אותו כוח לפי חוק הכבידה של ניוטון, במרחק r ממרכזו של כוכב לכת שמסתו M.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
    {
      tex: "W = W_0\\left(\\frac{R}{R + h}\\right)^2",
      text: {
        en: "Weight at a height h above a planet of radius R, compared with the weight on the ground.",
        he: "המשקל בגובה h מעל כוכב לכת שרדיוסו R, בהשוואה למשקל על הקרקע.",
      },
    },
    {
      tex: "1\\ \\text{kgf} = 9.80665\\ \\text{N}",
      text: {
        en: "The kilogram-force, the standard weight of one kilogram. It is an old unit that still appears on pressure gauges and in machine data.",
        he: "קילוגרם־כוח, המשקל התקני של קילוגרם אחד. זו יחידה ישנה שעדיין מופיעה במדי לחץ ובנתונים של מכונות.",
      },
    },
  ],
  table: {
    title: { en: "The weight of a 70 kg person on other worlds", he: "המשקל של אדם של ⁦70 kg⁩ בעולמות אחרים" },
    intro: {
      en: "Gravity as listed by NASA. The giant planets have no ground, so their values belong to the level where the pressure equals that of our air at sea level. The last column is what a bathroom scale made for the Earth would show.",
      he: "עוצמת הכבידה לפי נאס״א. לכוכבי הלכת הענקיים אין קרקע, ולכן הערכים שלהם שייכים לגובה שבו הלחץ שווה ללחץ האוויר שלנו בגובה פני הים. העמודה האחרונה היא מה שהיו מראים מאזני אמבטיה שנבנו לכדור הארץ.",
    },
    header: [
      { en: "World", he: "עולם" },
      { en: "Gravity", he: "כבידה" },
      { en: "Weight", he: "משקל" },
      { en: "The scale shows", he: "המאזניים מראים" },
    ],
    rows: [
      [
        { en: "Pluto", he: "פלוטו" },
        "0.6 m/s²",
        "42 N",
        "4 kg",
      ],
      [
        { en: "Moon", he: "הירח" },
        "1.62 m/s²",
        "113 N",
        "12 kg",
      ],
      [
        { en: "Mercury", he: "כוכב חמה" },
        "3.7 m/s²",
        "259 N",
        "26 kg",
      ],
      [
        { en: "Mars", he: "מאדים" },
        "3.71 m/s²",
        "260 N",
        "26 kg",
      ],
      [
        { en: "Uranus", he: "אורנוס" },
        "8.7 m/s²",
        "609 N",
        "62 kg",
      ],
      [
        { en: "Venus", he: "נוגה" },
        "8.9 m/s²",
        "623 N",
        "64 kg",
      ],
      [
        { en: "Saturn", he: "שבתאי" },
        "9.0 m/s²",
        "630 N",
        "64 kg",
      ],
      [
        { en: "Earth", he: "כדור הארץ" },
        "9.81 m/s²",
        "687 N",
        "70 kg",
      ],
      [
        { en: "Neptune", he: "נפטון" },
        "11.0 m/s²",
        "770 N",
        "79 kg",
      ],
      [
        { en: "Jupiter", he: "צדק" },
        "23.1 m/s²",
        "1617 N",
        "165 kg",
      ],
    ],
  },
  timeline: [
    {
      year: "1672",
      title: { en: "Gravity is weaker near the equator", he: "הכבידה חלשה יותר ליד קו המשווה" },
      text: {
        en: "The astronomer Jean Richer, sent to Cayenne in South America, finds that a pendulum that beats seconds must be shorter there than in Paris, by 1.25 lignes, a little under 3 mm. It is an early sign that weight depends on the place.",
        he: "האסטרונום ז׳אן רישה, שנשלח לקאיין שבדרום אמריקה, מגלה שמטוטלת שמתקתקת שניות צריכה להיות קצרה שם יותר מאשר בפריז, ב־⁦1.25 lignes⁩, קצת פחות מ־⁦3 mm⁩. זה סימן מוקדם לכך שהמשקל תלוי במקום.",
      },
    },
    {
      year: "1687",
      title: { en: "Mass and weight apart", he: "מסה לחוד ומשקל לחוד" },
      text: {
        en: "[[person:isaac-newton|Newton's]] *Principia* defines the quantity of matter and treats weight as a force. The same force that makes an apple heavy holds the Moon in its orbit.",
        he: "ה־*Principia* של [[person:isaac-newton|ניוטון]] מגדיר את כמות החומר ומתייחס למשקל ככוח. אותו כוח שעושה את התפוח לכבד מחזיק את הירח במסלולו.",
      },
    },
    {
      year: "1798",
      title: { en: "Gravity between lead balls", he: "כבידה בין כדורי עופרת" },
      text: {
        en: "[[person:henry-cavendish|Henry Cavendish]] measures the attraction between weights in a laboratory. From it he finds the density of the Earth.",
        he: "[[person:henry-cavendish|הנרי קוונדיש]] מודד את המשיכה בין משקולות במעבדה. ממנה הוא מוצא את הצפיפות של כדור הארץ.",
      },
    },
    {
      year: "1901",
      title: { en: "An official meaning", he: "משמעות רשמית" },
      text: {
        en: "The third General Conference on Weights and Measures declares that weight is a force, and adopts 980.665 cm/s² as the standard acceleration of gravity.",
        he: "הוועידה הכללית השלישית למידות ולמשקלות קובעת שמשקל הוא כוח, ומאמצת את ⁦980.665 cm/s²⁩ כתאוצת הכובד התקנית.",
      },
    },
    {
      year: "1948",
      title: { en: "The newton", he: "הניוטון" },
      text: {
        en: "The ninth General Conference gives the unit of force its name. Weight has a unit of its own, and the kilogram is left to mass.",
        he: "הוועידה הכללית התשיעית נותנת ליחידת הכוח את שמה. למשקל יש יחידה משלו, והקילוגרם נשאר למסה.",
      },
    },
    {
      year: "1973",
      title: { en: "Weighing without weight", he: "לשקול בלי משקל" },
      text: {
        en: "On the space station Skylab a chair that swings between springs gives the mass of the astronauts, although no scale would show anything.",
        he: "בתחנת החלל סקיילאב, כיסא שמתנדנד בין קפיצים נותן את המסה של האסטרונאוטים, אף ששום מאזניים לא היו מראים שם דבר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is weight in simple words?", he: "מה זה משקל במילים פשוטות?" },
      answer: {
        en: "The pull of the Earth, or of any other world, on a body. It is a force, so it is measured in newtons.",
        he: "המשיכה של כדור הארץ, או של כל עולם אחר, על גוף. זה כוח, ולכן הוא נמדד בניוטונים.",
      },
    },
    {
      question: { en: "What is the difference between weight and mass?", he: "מה ההבדל בין משקל למסה?" },
      answer: {
        en: "Mass says how much a body resists being accelerated, in kilograms, and it is the same everywhere. Weight is the pull of gravity on that mass, in newtons, and it depends on where the body is.",
        he: "המסה אומרת כמה הגוף מתנגד להאצה, בקילוגרמים, והיא זהה בכל מקום. המשקל הוא המשיכה של הכבידה על המסה הזאת, בניוטונים, והוא תלוי במקום שבו הגוף נמצא.",
      },
    },
    {
      question: { en: "How do I calculate my weight in newtons?", he: "איך מחשבים את המשקל שלי בניוטונים?" },
      answer: {
        en: "Multiply your mass in kilograms by 9.81. For 70 kg that gives about 687 N.",
        he: "מכפילים את המסה בקילוגרמים ב־9.81. ל־⁦70 kg⁩ מקבלים כ־⁦687 N⁩.",
      },
    },
    {
      question: { en: "Do astronauts in orbit have weight?", he: "האם לאסטרונאוטים במסלול יש משקל?" },
      answer: {
        en: "Yes, about 90 percent of their weight on the ground. They do not feel it, because they fall together with the station and nothing pushes back on them.",
        he: "כן, כ־90 אחוז מהמשקל שלהם על הקרקע. הם לא מרגישים אותו, כי הם נופלים יחד עם התחנה ושום דבר לא דוחף אותם בחזרה.",
      },
    },
    {
      question: { en: "Why does a scale show more when a lift starts upwards?", he: "למה המאזניים מראים יותר כשהמעלית מתחילה לעלות?" },
      answer: {
        en: "Because the scale must not only hold you up but also speed you up. The extra push is your mass times the acceleration of the lift.",
        he: "כי המאזניים צריכים לא רק להחזיק אתכם אלא גם להאיץ אתכם. הדחיפה הנוספת היא המסה שלכם כפול התאוצה של המעלית.",
      },
    },
    {
      question: { en: "Would I weigh nothing at the centre of the Earth?", he: "האם במרכז כדור הארץ לא הייתי שוקל כלום?" },
      answer: {
        en: "Yes, in the full sense of the word. The parts of the Earth all round you would pull equally in every direction, and the pulls would cancel. Your mass would be the same as ever.",
        he: "נכון, במלוא מובן המילה. חלקי כדור הארץ שמסביב היו מושכים אתכם באותה מידה לכל כיוון, והמשיכות היו מתבטלות. המסה שלכם הייתה נשארת כשהייתה.",
      },
    },
  ],
  related: [
    "mass",
    "gravitational-acceleration",
    "normal-force",
    "force",
    "free-fall",
    "equivalence-principle",
    "buoyancy",
    "centrifugal-force",
  ],
  links: [
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2",
      label: { en: "Declaration on the unit of mass and on the definition of weight (1901)", he: "ההצהרה על יחידת המסה ועל הגדרת המשקל (1901)" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-7",
      label: { en: "Symbols and names of units, the newton among them (1948)", he: "סמלים ושמות של יחידות, והניוטון ביניהן (1948)" },
      publisher: "BIPM",
    },
    {
      url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/",
      label: { en: "What is microgravity?", he: "מהי מיקרוכבידה?" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: { en: "Planetary fact sheet", he: "דף נתונים על כוכבי הלכת" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
      label: { en: "Moon fact sheet", he: "דף נתונים על הירח" },
      publisher: "NASA",
    },
    {
      url: "https://pwg.gsfc.nasa.gov/stargaze/Sskylab.htm",
      label: { en: "Mass measurements aboard the space station Skylab", he: "מדידות מסה בתחנת החלל סקיילאב" },
      publisher: "NASA",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Definitions",
      label: { en: "Newton's Principia: the definitions", he: "ה־Principia של ניוטון: ההגדרות" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Weight",
      label: { en: "Weight and its definitions", he: "משקל וההגדרות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gravity_of_Earth",
      label: { en: "Gravity of Earth", he: "הכבידה של כדור הארץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Jean_Richer",
      label: { en: "Jean Richer", he: "ז׳אן רישה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cavendish_experiment",
      label: { en: "The Cavendish experiment", he: "הניסוי של קוונדיש" },
      publisher: "Wikipedia",
    },
  ],
};
