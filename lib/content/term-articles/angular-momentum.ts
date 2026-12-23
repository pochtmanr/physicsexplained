import type { TermArticle } from "./types";

export const angularMomentum: TermArticle = {
  seo: {
    title: {
      en: "Angular Momentum: Formula, Units and Conservation",
      he: "תנע זוויתי: נוסחה, יחידות וחוק השימור",
    },
    description: {
      en: "Angular momentum measures how much turning motion something has. See why even a puck on a straight path has some, and where the Solar System keeps it.",
      he: "תנע זוויתי מודד כמה תנועה סיבובית יש לגוף. ראו למה גם לדיסקית שנעה בקו ישר יש תנע זוויתי, והיכן נמצא רובו במערכת השמש.",
    },
  },
  definition: [
    {
      en: "Angular momentum measures how much turning motion something has. For a body turning about its axis of symmetry it is $L = I\\omega$: the [[term:moment-of-inertia|moment of inertia]] times the [[term:angular-velocity|angular velocity]]. Its unit is kg·m²/s, which is the same as the joule-second.",
      he: "תנע זוויתי מודד כמה תנועה סיבובית יש לגוף. לגוף שמסתובב סביב ציר הסימטריה שלו הוא $L = I\\omega$: [[term:moment-of-inertia|מומנט ההתמד]] כפול [[term:angular-velocity|המהירות הזוויתית]]. היחידה שלו היא ⁦kg·m²/s⁩, שהיא אותה יחידה כמו ג׳אול כפול שנייה.",
    },
    {
      en: "It matters because it lasts. Only a [[term:torque|torque]] from outside can change the angular momentum of a system. If there is none, the total stays the same in size and in direction, whatever the parts do to one another.",
      he: "הוא חשוב כי הוא נשמר. רק [[term:torque|מומנט]] שפועל מבחוץ יכול לשנות את התנע הזוויתי של מערכת. בלי מומנט כזה הסכום נשאר זהה בגודל ובכיוון, ולא משנה מה החלקים עושים זה לזה.",
    },
    {
      en: "The figure shows a skater from above. Draw her arms in and she turns faster, because $I$ becomes smaller while $L$ does not change.",
      he: "ההדגמה מראה מחליקה במבט מלמעלה. קרבו את הידיים שלה לגוף והיא תסתובב מהר יותר, כי $I$ קטן ואילו $L$ לא משתנה.",
    },
    {
      scene: "SkaterSpinScene",
      caption: {
        en: "Pulling the arms in makes the skater spin faster. The moment of inertia falls, the angular velocity rises, and their product stays the same. The energy of the spin grows: her muscles supply it.",
        he: "כשהמחליקה מקרבת את הידיים היא מסתובבת מהר יותר. מומנט ההתמד קטן, המהירות הזוויתית גדלה, והמכפלה שלהם נשארת זהה. האנרגיה של הסיבוב גדלה, והשרירים שלה מספקים אותה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "A straight path counts too", he: "גם מסלול ישר נחשב" },
      blocks: [
        {
          en: "Nothing has to go in a circle to have angular momentum. Pick a point and watch a hockey puck slide past it. You have to turn your eyes to follow it, slowly at first, quickly as it goes by, then slowly again. About that point the puck has angular momentum $L = mvd$, where $d$ is the distance from the point to the line of its path.",
          he: "לא חייבים לנוע במעגל כדי שיהיה תנע זוויתי. בחרו נקודה והסתכלו על דיסקית הוקי שמחליקה על פניה. כדי לעקוב אחריה צריך להפנות את המבט: לאט בהתחלה, מהר כשהיא חולפת, ושוב לאט. ביחס לנקודה הזאת לדיסקית יש תנע זוויתי $L = mvd$, כש־$d$ הוא המרחק מהנקודה אל קו המסלול.",
        },
        {
          scene: "PassingPuckScene",
          caption: {
            en: "A puck keeps its angular momentum about a mark as it slides past. The line from the mark sweeps the same area every second. If a cord catches the puck at the closest point, the path becomes a circle and L is still the same.",
            he: "דיסקית שומרת על התנע הזוויתי שלה ביחס לסימן שהיא חולפת על פניו. הקו מהסימן מכסה אותו שטח בכל שנייה. אם חבל תופס את הדיסקית בנקודה הקרובה ביותר, המסלול נעשה מעגל ו־L עדיין לא משתנה.",
          },
        },
        {
          en: "The puck shows two things. First, angular momentum always belongs to a chosen point: about a point on its own path the same puck has none. Second, a pull straight towards the point cannot change it. That is why a planet, which the Sun pulls straight towards itself, sweeps equal areas in equal times, as [[person:johannes-kepler|Kepler]] found.",
          he: "הדיסקית מלמדת שני דברים. ראשית, תנע זוויתי תמיד שייך לנקודה שבחרנו: ביחס לנקודה שנמצאת על המסלול עצמו, לאותה דיסקית אין תנע זוויתי. שנית, משיכה ישר אל הנקודה לא יכולה לשנות אותו. לכן כוכב לכת, שהשמש מושכת ישר אליה, מכסה שטחים שווים בזמנים שווים, כפי שגילה [[person:johannes-kepler|קפלר]].",
        },
      ],
    },
    {
      title: { en: "Passed on, never lost", he: "עובר הלאה ולא הולך לאיבוד" },
      blocks: [
        {
          picture: 0,
          size: [960, 1440],
          works: "SkaterSpinScene",
          caption: {
            en: "Jason Brown spins at the 2025 World Championships. His arms are held against the chest and his legs are crossed, so little of his mass is far from the axis. Photo: FloweringDagwood, CC BY 4.0.",
            he: "ג׳ייסון בראון מסתובב באליפות העולם 2025. הידיים שלו צמודות לחזה והרגליים משוכלות, כך שרק חלק קטן מהמסה שלו רחוק מהציר. צילום: ⁦FloweringDagwood, CC BY 4.0⁩.",
          },
        },
        {
          en: "A skater does not make angular momentum by pulling in the arms. It comes earlier, when a skate pushes sideways on the ice at the start of the spin. The Earth receives the opposite amount, which is far too little to notice. When the spin ends, it flows back through the blade.",
          he: "מחליק לא יוצר תנע זוויתי כשהוא מקרב את הידיים. התנע מגיע קודם, כשהמחליק דוחף את הקרח הצידה בתחילת הסיבוב. כדור הארץ מקבל את אותה כמות בכיוון ההפוך, קטנה מכדי שאפשר יהיה להבחין בה. כשהסיבוב נגמר, היא חוזרת דרך הלהב.",
        },
        {
          en: "The same exchange is going on over our heads. The Moon raises [[term:tidal-force|tides]] in the oceans, and the tides slow the Earth's rotation. Most of the angular momentum that the Earth loses goes into the Moon's orbit, which widens by about 4 cm a year. The Moon's orbit already holds almost five times as much as the spinning Earth.",
          he: "אותה העברה מתרחשת גם מעל ראשינו. הירח יוצר [[term:tidal-force|גאות ושפל]] באוקיינוסים, והם מאטים את הסיבוב של כדור הארץ. רוב התנע הזוויתי שכדור הארץ מאבד עובר למסלול הירח, שמתרחב ב־⁦4 cm⁩ בערך בשנה. במסלול הירח יש כבר עכשיו תנע זוויתי גדול כמעט פי חמישה מזה של כדור הארץ המסתובב.",
        },
        { heading: { en: "Where the Solar System keeps it", he: "איפה הוא נמצא במערכת השמש" } },
        {
          en: "The Sun has nearly all the mass of the Solar System, but not the angular momentum. It turns only once in about 25 days, and most of its mass lies close to its centre. Jupiter, with a thousandth of the Sun's mass, travels so far out that its orbit holds about a hundred times as much. Any account of how the planets formed has to explain how the turning ended up out there.",
          he: "כמעט כל המסה של מערכת השמש נמצאת בשמש, אבל לא התנע הזוויתי. השמש משלימה סיבוב רק פעם ב־25 ימים בערך, ורוב המסה שלה קרובה למרכז. צדק, שהמסה שלו היא אלפית ממסת השמש, נע כל כך רחוק עד שבמסלול שלו יש תנע זוויתי גדול פי מאה בערך. כל תיאור של היווצרות כוכבי הלכת צריך להסביר איך התנע הזוויתי הגיע לשם.",
        },
      ],
    },
    {
      title: { en: "The smallest amounts", he: "הכמויות הקטנות ביותר" },
      blocks: [
        {
          en: "In atoms angular momentum comes in steps. Measure it along any direction and the answer is a whole or half multiple of $\\hbar$, the reduced [[term:planck-constant|Planck constant]], about $1.05 \\times 10^{-34}$ J·s. An electron always gives $+\\hbar/2$ or $-\\hbar/2$ for its own spin. No skater notices the steps: a real spin contains more than $10^{34}$ of them.",
          he: "באטומים התנע הזוויתי מגיע במדרגות. מודדים אותו לאורך כיוון כלשהו, והתוצאה היא כפולה שלמה או חצי־שלמה של $\\hbar$, [[term:planck-constant|קבוע פלאנק]] המצומצם, $1.05 \\times 10^{-34}$ ⁦J·s⁩ בערך. אלקטרון נותן תמיד $+\\hbar/2$ או $-\\hbar/2$ בשביל הספין שלו. אף מחליק לא מרגיש את המדרגות: בסיבוב אמיתי יש יותר מ־$10^{34}$ מהן.",
        },
        {
          en: "Electron spin is not a tiny ball going round, yet it is real angular momentum and it counts in the total. Hang an iron cylinder on a thread, reverse its magnetisation, and the cylinder starts to turn. The electrons inside have changed the direction of their angular momentum, and the iron as a whole has to make up for it.",
          he: "הספין של האלקטרון הוא לא כדור זעיר שמסתובב, אבל הוא תנע זוויתי אמיתי ונכלל בסכום. תלו גליל ברזל על חוט, הפכו את המגנוט שלו, והגליל יתחיל להסתובב. האלקטרונים שבתוכו שינו את כיוון התנע הזוויתי שלהם, והברזל כולו חייב לפצות על כך.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "L = I\\,\\omega",
      text: {
        en: "For a body turning about its axis of symmetry, or about any fixed axis when only the part along that axis is counted.",
        he: "לגוף שמסתובב סביב ציר הסימטריה שלו, או סביב כל ציר קבוע אם סופרים רק את הרכיב לאורך הציר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    },
    {
      tex: "\\vec L = \\vec r \\times \\vec p, \\qquad L = m\\,v\\,d",
      text: {
        en: "For a small body, about a chosen point. r runs from the point to the body, p is its momentum, and d is the distance from the point to the line of motion.",
        he: "לגוף קטן, ביחס לנקודה שנבחרה. r יוצא מהנקודה אל הגוף, p הוא התנע שלו, ו־d הוא המרחק מהנקודה אל קו התנועה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    },
    {
      tex: "\\vec\\tau = \\dfrac{d\\vec L}{dt}",
      text: {
        en: "The total torque from outside is the rate at which angular momentum changes. With no torque, L is constant.",
        he: "המומנט הכולל שפועל מבחוץ הוא הקצב שבו התנע הזוויתי משתנה. בלי מומנט, L קבוע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    },
    {
      tex: "I_1\\,\\omega_1 = I_2\\,\\omega_2",
      text: {
        en: "The same rule before and after a change of shape, as for a skater.",
        he: "אותו כלל לפני שינוי צורה ואחריו, כמו אצל מחליקה על הקרח.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    },
    {
      tex: "L_z = m\\,\\hbar",
      text: {
        en: "In quantum physics, the part along a chosen direction. Here m is a number, whole or half, and not a mass.",
        he: "בפיזיקה קוונטית, הרכיב לאורך כיוון שנבחר. כאן m הוא מספר שלם או חצי־שלם, ולא מסה.",
      },
    },
  ],
  table: {
    title: { en: "How much angular momentum", he: "כמה תנע זוויתי יש" },
    intro: {
      en: "Worked out from masses, sizes and speeds published by NASA and NIST. The skater is the one in the figure above.",
      he: "חושב מהמסות, מהגדלים ומהמהירויות שמפרסמים ⁦NASA⁩ ו־⁦NIST⁩. המחליקה היא זו שבהדגמה למעלה.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "How it turns", he: "איך הוא מסתובב" },
      { en: "L (kg·m²/s)", he: "⁦L (kg·m²/s)⁩" },
    ],
    rows: [
      [
        { en: "Electron", he: "אלקטרון" },
        { en: "Spin, along one direction", he: "ספין, לאורך כיוון אחד" },
        "5.3 × 10⁻³⁵",
      ],
      [{ en: "Skater in the figure", he: "המחליקה שבהדגמה" }, { en: "Spin", he: "סיבוב" }, "24"],
      [{ en: "Earth", he: "כדור הארץ" }, { en: "On its axis", he: "סביב צירו" }, "5.9 × 10³³"],
      [{ en: "Moon", he: "הירח" }, { en: "Orbit round the Earth", he: "מסלול סביב כדור הארץ" }, "2.9 × 10³⁴"],
      [{ en: "Earth", he: "כדור הארץ" }, { en: "Orbit round the Sun", he: "מסלול סביב השמש" }, "2.7 × 10⁴⁰"],
      [{ en: "Sun", he: "השמש" }, { en: "On its axis", he: "סביב צירה" }, "1.9 × 10⁴¹"],
      [{ en: "Jupiter", he: "צדק" }, { en: "Orbit round the Sun", he: "מסלול סביב השמש" }, "1.9 × 10⁴³"],
    ],
  },
  timeline: [
    {
      year: "1609",
      title: { en: "Equal areas in equal times", he: "שטחים שווים בזמנים שווים" },
      text: {
        en: "[[person:johannes-kepler|Johannes Kepler]] first uses the rule in his book on the motion of Mars, and states it clearly in 1621. It is the conservation of angular momentum, long before anyone has the idea or the name.",
        he: "[[person:johannes-kepler|יוהנס קפלר]] משתמש בכלל לראשונה בספרו על תנועת מאדים, ומנסח אותו בבירור ב־1621. זהו שימור התנע הזוויתי, הרבה לפני שהיו הרעיון או השם.",
      },
    },
    {
      year: "1746",
      title: { en: "A proof for a sliding mass", he: "הוכחה למסה מחליקה" },
      text: {
        en: "[[person:daniel-bernoulli|Daniel Bernoulli]] and [[person:leonhard-euler|Leonhard Euler]] each prove that it is conserved for a small mass sliding in a smooth tube that turns in a level plane.",
        he: "[[person:daniel-bernoulli|דניאל ברנולי]] ו[[person:leonhard-euler|לאונרד אוילר]] מוכיחים שהוא נשמר במסה קטנה שמחליקה בתוך צינור חלק, שמסתובב במישור אופקי.",
      },
    },
    {
      year: "1803",
      title: { en: "Turning drawn as a line", he: "סיבוב שמצויר כקו" },
      text: {
        en: "Louis Poinsot represents a rotation by a straight line at right angles to it, the forerunner of today's arrow along the axis.",
        he: "לואי פואנסו מייצג סיבוב בקו ישר שמאונך לו, המבשר של החץ לאורך הציר שאנחנו מציירים היום.",
      },
    },
    {
      year: "1858",
      title: { en: "The modern definition", he: "ההגדרה המודרנית" },
      text: {
        en: "William Rankine defines angular momentum in today's sense in his Manual of Applied Mechanics.",
        he: "ויליאם רנקין מגדיר תנע זוויתי במשמעות של היום בספר הלימוד שלו למכניקה שימושית.",
      },
    },
    {
      year: "1913",
      title: { en: "Steps inside the atom", he: "מדרגות בתוך האטום" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] allows the electron in hydrogen only orbits whose angular momentum is a whole multiple of ħ. The [[term:bohr-model|model]] gives the wavelengths of hydrogen light.",
        he: "[[person:niels-bohr|נילס בוהר]] מתיר לאלקטרון במימן רק מסלולים שהתנע הזוויתי שלהם הוא כפולה שלמה של ħ. [[term:bohr-model|המודל]] נותן את אורכי הגל של האור של מימן.",
      },
    },
    {
      year: "1915",
      title: { en: "Magnetism makes iron turn", he: "מגנטיות מסובבת ברזל" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] and Wander de Haas report that a change of magnetisation sets an iron cylinder turning. Owen Richardson had predicted it in 1908.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] וואנדר דה האס מדווחים ששינוי במגנוט גורם לגליל ברזל להסתובב. אוון ריצ׳רדסון חזה זאת ב־1908.",
      },
    },
    {
      year: "1925",
      title: { en: "The electron has spin", he: "לאלקטרון יש ספין" },
      text: {
        en: "George Uhlenbeck and Samuel Goudsmit in Leiden propose that the electron itself carries angular momentum, to explain fine details of atomic spectra.",
        he: "ג׳ורג׳ אולנבק וסמואל גאודסמיט בליידן מציעים שלאלקטרון עצמו יש תנע זוויתי, כדי להסביר פרטים עדינים בספקטרום של אטומים.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between momentum and angular momentum?",
        he: "מה ההבדל בין תנע לתנע זוויתי?",
      },
      answer: {
        en: "[[term:momentum|Momentum]] is mass times velocity, and a force changes it. Angular momentum also counts how far the motion passes from a chosen point, and a torque changes it. They have different units and each is conserved on its own. A flywheel turning in its place has no momentum as a whole, but it has angular momentum.",
        he: "[[term:momentum|תנע]] הוא מסה כפול מהירות, וכוח משנה אותו. תנע זוויתי מביא בחשבון גם כמה רחוק מנקודה מסוימת עוברת התנועה, ומומנט משנה אותו. היחידות שלהם שונות, וכל אחד מהם נשמר בפני עצמו. לגלגל תנופה שמסתובב במקומו אין תנע כולל, אבל יש לו תנע זוויתי.",
      },
    },
    {
      question: { en: "When is angular momentum conserved?", he: "מתי התנע הזוויתי נשמר?" },
      answer: {
        en: "When the total torque from outside is zero. This is true for an isolated system, and also when the outside force points straight at the chosen point, as gravity from the Sun does. Forces between the parts of a system only move angular momentum from one part to another.",
        he: "כשהמומנט הכולל מבחוץ הוא אפס. זה נכון למערכת מבודדת, וגם כשהכוח החיצוני מכוון ישר אל הנקודה שנבחרה, כמו הכבידה של השמש. כוחות בין חלקי המערכת רק מעבירים תנע זוויתי מחלק לחלק.",
      },
    },
    {
      question: {
        en: "Why does the energy change if angular momentum does not?",
        he: "למה האנרגיה משתנה אם התנע הזוויתי לא משתנה?",
      },
      answer: {
        en: "The energy of rotation is $L^2/2I$. If $L$ is fixed and $I$ becomes smaller, the energy has to grow. A skater supplies it by pulling her arms inwards against their tendency to fly out, and she can feel the effort.",
        he: "אנרגיית הסיבוב היא $L^2/2I$. אם $L$ קבוע ו־$I$ קטן, האנרגיה חייבת לגדול. המחליקה מספקת אותה כשהיא מושכת את הידיים פנימה נגד הנטייה שלהן להתרחק, והיא מרגישה את המאמץ.",
      },
    },
    {
      question: { en: "Which way does angular momentum point?", he: "לאיזה כיוון מצביע התנע הזוויתי?" },
      answer: {
        en: "Curl the fingers of your right hand the way the body turns, and the thumb shows the direction. For a symmetric body turning about its axis it lies along that axis. For a lopsided body it can point elsewhere, and this is one reason why an unbalanced wheel shakes its bearings.",
        he: "כופפו את אצבעות יד ימין בכיוון שבו הגוף מסתובב, והאגודל יראה את הכיוון. בגוף סימטרי שמסתובב סביב צירו הוא נמצא לאורך הציר. בגוף לא סימטרי הוא יכול להצביע לכיוון אחר, וזו אחת הסיבות לכך שגלגל לא מאוזן מרעיד את המסבים שלו.",
      },
    },
  ],
  related: [
    "angular-velocity",
    "moment-of-inertia",
    "torque",
    "momentum",
    "angular-acceleration",
    "gyroscope",
    "precession",
    "central-force",
    "noethers-theorem",
  ],
  links: [
    {
      url: "https://arxiv.org/abs/1511.07748",
      label: { en: "A history of angular momentum", he: "ההיסטוריה של התנע הזוויתי" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Angular_momentum",
      label: { en: "Angular momentum, with its history", he: "תנע זוויתי, כולל ההיסטוריה שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion",
      label: { en: "Kepler's laws of planetary motion", he: "חוקי קפלר לתנועת כוכבי הלכת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://science.nasa.gov/moon/tidal-locking/",
      label: { en: "Tides, the Earth's rotation and the Moon's orbit", he: "גאות ושפל, סיבוב כדור הארץ ומסלול הירח" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet", he: "דף הנתונים של כדור הארץ" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
      label: { en: "Moon fact sheet", he: "דף הנתונים של הירח" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
      label: { en: "Sun fact sheet", he: "דף הנתונים של השמש" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",
      label: { en: "Jupiter fact sheet", he: "דף הנתונים של צדק" },
      publisher: "NASA",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?hbar",
      label: { en: "The reduced Planck constant", he: "קבוע פלאנק המצומצם" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bohr_model",
      label: { en: "The Bohr model", he: "המודל של בוהר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Einstein%E2%80%93de_Haas_effect",
      label: { en: "The Einstein–de Haas effect", he: "אפקט איינשטיין–דה האס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.lorentz.leidenuniv.nl/history/spin/goudsmit.html",
      label: { en: "Goudsmit on the discovery of electron spin", he: "גאודסמיט על גילוי הספין של האלקטרון" },
      publisher: "Leiden University",
    },
    {
      url: "https://commons.wikimedia.org/wiki/File:Jason_Brown_2025_Worlds_Short_Program_01.jpg",
      label: { en: "The photograph of the skater", he: "התמונה של המחליק" },
      publisher: "Wikimedia Commons",
    },
  ],
};
