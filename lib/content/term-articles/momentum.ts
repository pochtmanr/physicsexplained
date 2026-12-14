import type { TermArticle } from "./types";

export const momentum: TermArticle = {
  seo: {
    title: {
      en: "Momentum: Formula, Units and How It Differs from Energy",
      he: "תנע: נוסחה, יחידות ובמה הוא שונה מאנרגיה",
    },
    description: {
      en: "Momentum is mass times velocity. See why a longer stop needs less force, why recoil keeps the total fixed, and how momentum differs from kinetic energy.",
      he: "תנע הוא מסה כפול מהירות. ראו למה עצירה ארוכה דורשת פחות כוח, למה ברתע הסכום לא משתנה, ובמה תנע שונה מאנרגיה קינטית.",
    },
  },
  definition: [
    {
      en: "Momentum is the mass of a body times its velocity. It measures how much motion the body carries: double the mass or double the speed, and the momentum doubles.",
      he: "תנע הוא המסה של גוף כפול המהירות שלו. הוא מודד כמה תנועה הגוף נושא: הכפילו את המסה או את המהירות, והתנע מוכפל.",
    },
    {
      en: "Because velocity has a direction, momentum has one too. It is a [[term:vector|vector]], drawn as an arrow along the motion. Two equal cars driving towards each other at the same speed have a total momentum of zero, since one arrow cancels the other.",
      he: "למהירות יש כיוון, ולכן גם לתנע. הוא [[term:vector|וקטור]], שמציירים כחץ בכיוון התנועה. לשתי מכוניות זהות שנוסעות זו לקראת זו באותה מהירות יש תנע כולל אפס, כי חץ אחד מבטל את האחר.",
    },
    {
      en: "[[term:kinetic-energy|Kinetic energy]] also grows with mass and speed, but it is a different quantity. It goes with the square of the speed and has no direction, so the energies of the two cars add up instead of cancelling. A brake shows what each one means. With a given braking force, momentum decides how long a body takes to stop, and kinetic energy decides how far it goes meanwhile.",
      he: "גם [[term:kinetic-energy|אנרגיה קינטית]] גדלה עם המסה והמהירות, אבל היא גודל אחר. היא הולכת לפי ריבוע המהירות ואין לה כיוון, ולכן האנרגיות של שתי המכוניות מצטברות ולא מתבטלות. בלימה מראה מה כל אחד מהם אומר. בכוח בלימה נתון, התנע קובע כמה זמן ייקח לגוף לעצור, והאנרגיה הקינטית קובעת כמה רחוק הוא יגיע בינתיים.",
    },
    {
      scene: "MomentumStoppingScene",
      caption: {
        en: "Same momentum, same stopping time. The same force brakes a light, fast puck and a heavy, slow one. Both stop at the same moment, but the light one goes much farther. Give them the same kinetic energy instead, and they stop at the same place at different times.",
        he: "אותו תנע, אותו זמן עצירה. אותו כוח בולם דיסקה קלה ומהירה ודיסקה כבדה ואיטית. שתיהן נעצרות באותו רגע, אבל הקלה מגיעה הרבה יותר רחוק. תנו להן במקום זאת אותה אנרגיה קינטית, והן ייעצרו באותו מקום בזמנים שונים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Force changes momentum", he: "כוח משנה תנע" },
      blocks: [
        {
          en: "A [[term:force|force]] is the rate at which momentum changes. A steady push of one newton adds one unit of momentum, 1 kg·m/s, in every second. [[person:isaac-newton|Newton]] stated his second law this way, as a change of motion. The familiar $F = ma$ is the same law for a body whose mass stays constant.",
          he: "[[term:force|כוח]] הוא הקצב שבו התנע משתנה. דחיפה קבועה של ניוטון אחד מוסיפה בכל שנייה יחידה אחת של תנע, ⁦1 kg·m/s⁩. כך ניסח [[person:isaac-newton|ניוטון]] את החוק השני שלו, כשינוי של התנועה. הנוסחה המוכרת $F = ma$ היא אותו חוק לגוף שהמסה שלו קבועה.",
        },
        {
          en: "Force multiplied by the time it acts is called [[term:impulse|impulse]], and it equals the change in momentum. So the same change can come from a large force in a short time or a small force in a long time. If a person of 62 kg lands from a jump at 4.7 m/s, the legs must take away 291 kg·m/s. Stop stiff-legged in 3.2 milliseconds, the figures of a textbook exercise, and the average force is 91 kilonewtons, enough to injure. Bend the knees, take 0.23 seconds, and it is 1.3 kilonewtons.",
          he: "כוח כפול הזמן שבו הוא פועל נקרא [[term:impulse|מתקף]], והוא שווה לשינוי בתנע. לכן אותו שינוי יכול לבוא מכוח גדול בזמן קצר או מכוח קטן בזמן ארוך. כשאדם של ⁦62 kg⁩ נוחת מקפיצה ב־⁦4.7 m/s⁩, הרגליים צריכות לקחת ממנו ⁦291 kg·m/s⁩. עצירה ברגליים ישרות בתוך 3.2 אלפיות שנייה, לפי תרגיל מספר לימוד, דורשת כוח ממוצע של 91 קילו־ניוטון, מספיק כדי לפצוע. כופפו את הברכיים, קחו 0.23 שניות, והכוח הוא 1.3 קילו־ניוטון.",
        },
        {
          en: "An airbag works the same way. The crash fixes the momentum that has to go, but not the time. In tests at 56 km/h against a rigid wall, a car itself comes to rest in about a tenth of a second. A belt and an airbag let the passenger use much of that time, instead of flying on and stopping almost at once against the dashboard.",
          he: "כרית אוויר פועלת באותה דרך. ההתנגשות קובעת כמה תנע צריך להיעלם, אבל לא באיזה זמן. בניסויים ב־⁦56 km/h⁩ מול קיר קשיח, המכונית עצמה נעצרת בתוך עשירית שנייה בערך. חגורה וכרית אוויר מאפשרות לנוסעים לנצל חלק גדול מהזמן הזה, במקום להמשיך לעוף ולהיעצר כמעט בבת אחת על לוח המחוונים.",
        },
        {
          scene: "MomentumImpulseScene",
          caption: {
            en: "Two stops with the same area under the force curve. A person of 70 kg is stopped from the same speed in 20 milliseconds and in a longer time. Both lose the same momentum, so the areas are equal, but the longer stop needs a much smaller force.",
            he: "שתי עצירות עם אותו שטח מתחת לעקומת הכוח. אדם של ⁦70 kg⁩ נעצר מאותה מהירות בתוך 20 אלפיות שנייה ובזמן ארוך יותר. בשני המקרים אובד אותו תנע, ולכן השטחים שווים, אבל העצירה הארוכה דורשת כוח קטן בהרבה.",
          },
        },
      ],
    },
    {
      title: { en: "Why the total stays the same", he: "למה הסכום לא משתנה" },
      blocks: [
        {
          en: "When two bodies push on each other, the pushes are equal, opposite and last equally long. Whatever momentum one gains, the other loses. So the total momentum of a group of bodies never changes unless something outside pushes on it. This is the conservation of momentum. Behind it lies a [[term:noethers-theorem|symmetry]]: the laws of physics are the same in every place.",
          he: "כששני גופים דוחפים זה את זה, הדחיפות שוות, הפוכות ונמשכות אותו זמן. כל תנע שאחד מרוויח, האחר מפסיד. לכן התנע הכולל של קבוצת גופים לא משתנה אף פעם, אלא אם משהו מבחוץ דוחף אותה. זהו שימור התנע. מאחוריו עומדת [[term:noethers-theorem|סימטרייה]]: חוקי הפיזיקה זהים בכל מקום.",
        },
        {
          en: "Recoil is the plainest example. A gun and its bullet start at rest with a total of zero, so when the bullet flies forward the gun must move back. Leaving the hot gas out of the count, the two momenta are equal in size. The energies are not. With equal momentum, the lighter body has more kinetic energy, and that is why the bullet does the damage and the gun only kicks.",
          he: "הרתע הוא הדוגמה הפשוטה ביותר. רובה והקליע שלו מתחילים במנוחה עם סכום אפס, ולכן כשהקליע עף קדימה הרובה חייב לנוע לאחור. אם לא סופרים את הגז החם, שני התנעים שווים בגודלם. האנרגיות לא. כשהתנע שווה, לגוף הקל יש יותר אנרגיה קינטית, ולכן הקליע הוא שגורם לנזק והרובה רק בועט.",
        },
        {
          en: "The figure uses a spring between two carts. While it is squeezed it holds [[term:potential-energy|potential energy]]. The release turns that into motion, so the kinetic energy jumps, while the momentum arrows still add up to the same total.",
          he: "באיור יש קפיץ בין שתי עגלות. כשהוא מכווץ אגורה בו [[term:potential-energy|אנרגיה פוטנציאלית]]. השחרור הופך אותה לתנועה, ולכן האנרגיה הקינטית קופצת, ואילו חצי התנע עדיין מסתכמים לאותו סכום.",
        },
        {
          scene: "MomentumRecoilScene",
          caption: {
            en: "Recoil: the momentum arrows always add up to the same total. A spring pushes two carts apart. Laid tip to tail, their arrows end where they ended before, at zero if the carts began at rest. The kinetic energy grows, and the light cart takes the larger share.",
            he: "רתע: חצי התנע תמיד מסתכמים לאותו סכום. קפיץ דוחף שתי עגלות זו מזו. כשמניחים את החצים ראש לזנב, הם נגמרים היכן שנגמרו קודם, באפס אם העגלות התחילו במנוחה. האנרגיה הקינטית גדלה, והעגלה הקלה מקבלת את החלק הגדול.",
          },
        },
        {
          en: "In a collision the energy can go the other way. Let a 1 kg lump of clay moving at 3 m/s hit and stick to a 2 kg lump at rest. They move on together at 1 m/s. The momentum is still 3 kg·m/s, but two thirds of the kinetic energy is gone, turned into heat and dents. In an [[term:elastic-collision|elastic collision]] both totals survive. The topic on [[/classical-mechanics/momentum-and-collisions|momentum and collisions]] works through these cases, and through rockets.",
          he: "בהתנגשות האנרגיה יכולה ללכת בכיוון ההפוך. תנו לגוש חימר של ⁦1 kg⁩ שנע ב־⁦3 m/s⁩ לפגוע בגוש נח של ⁦2 kg⁩ ולהידבק אליו. הם ממשיכים יחד ב־⁦1 m/s⁩. התנע עדיין ⁦3 kg·m/s⁩, אבל שני שלישים מהאנרגיה הקינטית נעלמו והפכו לחום ולמעיכות. ב[[term:elastic-collision|התנגשות אלסטית]] שני הסכומים נשמרים. הנושא על [[/classical-mechanics/momentum-and-collisions|תנע והתנגשויות]] עובר על המקרים האלה, וגם על רקטות.",
        },
        {
          en: "In 2022 recoil moved an asteroid. NASA's DART spacecraft struck the small asteroid Dimorphos, and rubble flew back from the crater. Its recoil gave an extra push. The asteroid received an estimated 3.6 times the momentum the spacecraft brought, or between 2.2 and 4.9 times, depending on how dense the asteroid is.",
          he: "ב־2022 הרתע הזיז אסטרואיד. החללית ⁦DART⁩ של נאס״א פגעה באסטרואיד הקטן דימורפוס, ושברי סלע עפו לאחור מהמכתש. הרתע שלהם נתן דחיפה נוספת. לפי ההערכה האסטרואיד קיבל פי 3.6 מהתנע שהחללית הביאה, או בין פי 2.2 לפי 4.9, תלוי בצפיפות שלו.",
        },
      ],
    },
    {
      title: { en: "Where mass times velocity is not enough", he: "היכן מסה כפול מהירות לא מספיקה" },
      blocks: [
        {
          en: "Light has no mass, yet it carries momentum: its energy divided by the speed of light. In 2019 the small spacecraft LightSail 2 used the push of sunlight on a thin sail to raise the high point of its orbit by about 2 km in four days. For particles close to the speed of light, $mv$ falls short as well, and relativity replaces it with a larger value. That story belongs to [[term:four-momentum|four-momentum]].",
          he: "לאור אין מסה, ובכל זאת הוא נושא תנע: האנרגיה שלו חלקי מהירות האור. ב־2019 החללית הקטנה ⁦LightSail 2⁩ ניצלה את הדחיפה של אור השמש על מפרש דק והעלתה את הנקודה הגבוהה במסלולה ב־⁦2 km⁩ בערך בתוך ארבעה ימים. גם לחלקיקים שקרובים למהירות האור $mv$ לא מספיק, ותורת היחסות מחליפה אותו בערך גדול יותר. הסיפור הזה שייך ל[[term:four-momentum|ארבע־תנע]].",
        },
        {
          en: "Turning has a momentum of its own. A wheel spinning in place has a total momentum of zero, since opposite sides of the rim move in opposite directions, but it is still hard to stop. The quantity that counts there is [[term:angular-momentum|angular momentum]]. It is changed by a [[term:torque|torque]] in the same way that momentum is changed by a force.",
          he: "לסיבוב יש תנע משלו. לגלגל שמסתובב במקום יש תנע כולל אפס, כי צדדים מנוגדים של החישוק נעים בכיוונים מנוגדים, ועדיין קשה לעצור אותו. הגודל שנחשב שם הוא [[term:angular-momentum|תנע זוויתי]]. [[term:torque|מומנט]] משנה אותו כפי שכוח משנה תנע.",
        },
      ],
    },
    {
      title: { en: "From impetus to momentum", he: "מאימפטוס לתנע" },
      blocks: [
        {
          en: "In the 14th century the Paris philosopher John Buridan asked why a stone flies on after it leaves the hand. The thrower, he answered, gives it an *impetus*, which is stronger the faster the stone is thrown and the more matter it contains, and which air and weight wear down. That sounds much like momentum. But for Buridan impetus was a force that kept the stone moving, and it could also drive a body round in a circle.",
          he: "במאה ה־14 שאל הפילוסוף הפריזאי ז׳אן בורידן למה אבן ממשיכה לעוף אחרי שעזבה את היד. הזורק, השיב, נותן לה *אימפטוס*, שחזק יותר ככל שהאבן נזרקת מהר יותר וככל שיש בה יותר חומר, ושהאוויר והכובד שוחקים אותו. זה נשמע דומה מאוד לתנע. אבל אצל בורידן האימפטוס היה כוח ששומר על תנועת האבן, והוא היה יכול גם להניע גוף במעגל.",
        },
        {
          en: "[[person:rene-descartes|René Descartes]] claimed in 1644 that the total of size times speed in the world never changes. He left direction out of the sum, and without direction the law is false: two equal lumps of clay that meet head-on and stop have lost all of it. [[person:christiaan-huygens|Christiaan Huygens]] found the correct rules for hard balls in the 1650s but did not publish them. In 1668 and 1669 [[person:john-wallis|John Wallis]], Christopher Wren and Huygens each sent rules of collision to the Royal Society. Huygens wrote that motion can be gained or lost in a collision, but if motion in the opposite direction is subtracted, the same amount always remains.",
          he: "[[person:rene-descartes|רנה דקארט]] טען ב־1644 שהסכום של גודל כפול מהירות בעולם לא משתנה לעולם. הוא השאיר את הכיוון מחוץ לסכום, ובלי כיוון החוק שגוי: שני גושי חימר זהים שנפגשים חזיתית ונעצרים איבדו את כולו. [[person:christiaan-huygens|כריסטיאן הויגנס]] מצא בשנות ה־50 של המאה ה־17 את הכללים הנכונים לכדורים קשים, אבל לא פרסם אותם. ב־1668 וב־1669 [[person:john-wallis|ג׳ון ואליס]], כריסטופר רן והויגנס שלחו כל אחד כללי התנגשות לחברה המלכותית. הויגנס כתב שבהתנגשות תנועה יכולה להתווסף או לאבוד, אבל אם מחסירים את התנועה בכיוון ההפוך, תמיד נשארת אותה כמות.",
        },
        {
          en: "Newton's *Principia* of 1687 defines the quantity of motion by velocity and quantity of matter together, and derives its conservation from his laws. The year before, [[person:gottfried-wilhelm-leibniz|Leibniz]] had started a long dispute by arguing that what nature conserves goes with the square of the speed, not with the speed. In modern terms, the two sides were talking about two different things, momentum and energy, and both are needed.",
          he: "ה*פרינקיפיה* של ניוטון מ־1687 מגדירה את כמות התנועה לפי המהירות וכמות החומר יחד, וגוזרת את השימור שלה מחוקיו. שנה קודם לכן פתח [[person:gottfried-wilhelm-leibniz|לייבניץ]] במחלוקת ארוכה כשטען שמה שהטבע שומר הולך לפי ריבוע המהירות, ולא לפי המהירות. במונחים של היום, שני הצדדים דיברו על שני דברים שונים, תנע ואנרגיה, ושניהם נחוצים.",
        },
        {
          en: "Why the symbol is *p* is not settled. A popular account takes it from *impetus* or from the Latin verb *petere*, to aim for, but the versions disagree and those we found quote no early text in support. Newton described the quantity in words and gave it no letter.",
          he: "למה הסימן הוא *p* עדיין לא ברור. הסבר נפוץ גוזר אותו מ־*impetus* או מהפועל הלטיני *petere*, לשאוף אל, אבל הגרסאות סותרות זו את זו, ואלה שמצאנו לא מצטטות שום טקסט מוקדם. ניוטון תיאר את הגודל במילים ולא נתן לו אות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\vec{p} = m\\,\\vec{v}",
      text: {
        en: "Momentum is mass times velocity, and it points the way the body moves. The unit is the kilogram metre per second, which is the same as the newton-second.",
        he: "תנע הוא מסה כפול מהירות, והוא פונה לכיוון שבו הגוף נע. היחידה היא קילוגרם כפול מטר לשנייה, והיא זהה לניוטון־שנייה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    },
    {
      tex: "\\vec{F} = \\frac{\\Delta \\vec{p}}{\\Delta t}",
      text: {
        en: "The net force equals the change of momentum divided by the time it takes. Over a longer time the same change needs a smaller average force.",
        he: "הכוח השקול שווה לשינוי התנע חלקי הזמן שהוא לוקח. בזמן ארוך יותר אותו שינוי דורש כוח ממוצע קטן יותר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}_1' + m_2 \\vec{v}_2'",
      text: {
        en: "The total before a collision or a recoil equals the total after it, as long as no outside force acts. On a line, count motion to the left as negative.",
        he: "הסכום לפני התנגשות או רתע שווה לסכום אחריהם, כל עוד לא פועל כוח מבחוץ. על קו ישר, ספרו תנועה שמאלה כשלילית.",
      },
    },
    {
      tex: "K = \\frac{p^{2}}{2m}",
      text: {
        en: "Kinetic energy from momentum. At equal momentum, the body with half the mass has twice the energy.",
        he: "אנרגיה קינטית מתוך התנע. בתנע שווה, לגוף שמסתו חצי יש אנרגיה כפולה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
  ],
  table: {
    title: { en: "Momentum of real things", he: "התנע של דברים אמיתיים" },
    intro: {
      en: "Mass and speed come from the sources below. The other two columns follow from them and are rounded. Compare the first two rows: the ball has almost twice the momentum of the bullet, and the bullet has ten times its energy. The space station and the Moon are measured relative to the Earth.",
      he: "המסה והמהירות לקוחות מהמקורות שלמטה. שתי העמודות האחרות נובעות מהן ומעוגלות. השוו את שתי השורות הראשונות: לכדור יש כמעט פי שניים תנע מלקליע, ולקליע יש פי עשרה אנרגיה. תחנת החלל והירח נמדדים ביחס לכדור הארץ.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Mass", he: "מסה" },
      { en: "Speed", he: "מהירות" },
      { en: "Momentum (kg·m/s)", he: "תנע (⁦kg·m/s⁩)" },
      { en: "Kinetic energy (J)", he: "אנרגיה קינטית (J)" },
    ],
    rows: [
      [
        { en: "Bullet of an army rifle (M855)", he: "קליע של רובה צבאי (⁦M855⁩)" },
        "4.02 g",
        "922 m/s",
        "3.7",
        "1700",
      ],
      [
        { en: "Fastest pitch in major-league baseball", he: "הזריקה המהירה ביותר בליגת הבייסבול הבכירה" },
        "145 g",
        "47.3 m/s",
        "6.9",
        "160",
      ],
      [{ en: "Usain Bolt at top speed", he: "יוסיין בולט במהירות השיא" }, "86 kg", "12.2 m/s", "1050", "6400"],
      [
        {
          en: "Average new car in the US, 2024, at 50 km/h",
          he: "מכונית חדשה ממוצעת בארצות הברית, 2024, ב־⁦50 km/h⁩",
        },
        "1975 kg",
        "13.9 m/s",
        "2.7 × 10⁴",
        "1.9 × 10⁵",
      ],
      [
        { en: "DART spacecraft at impact", he: "החללית ⁦DART⁩ ברגע הפגיעה" },
        "579 kg",
        "6.14 km/s",
        "3.6 × 10⁶",
        "1.1 × 10¹⁰",
      ],
      [
        { en: "International Space Station", he: "תחנת החלל הבינלאומית" },
        "4.2 × 10⁵ kg",
        "7.7 km/s",
        "3.2 × 10⁹",
        "1.2 × 10¹³",
      ],
      [
        { en: "The Moon in its orbit", he: "הירח במסלולו" },
        "7.35 × 10²² kg",
        "1.02 km/s",
        "7.5 × 10²⁵",
        "3.8 × 10²⁸",
      ],
    ],
  },
  timeline: [
    {
      year: { en: "14th century", he: "המאה ה־14" },
      title: { en: "Buridan's impetus", he: "האימפטוס של בורידן" },
      text: {
        en: "John Buridan explains the flight of a thrown stone by an impetus that grows with its speed and its quantity of matter.",
        he: "ז׳אן בורידן מסביר את מעופה של אבן זרוקה באימפטוס שגדל עם מהירותה ועם כמות החומר שבה.",
      },
    },
    {
      year: "1644",
      title: { en: "Descartes's quantity of motion", he: "כמות התנועה של דקארט" },
      text: {
        en: "In his *Principles of Philosophy* Descartes holds that the total of size times speed is conserved. Direction plays no part in the total.",
        he: "ב*עקרונות הפילוסופיה* דקארט קובע שהסכום של גודל כפול מהירות נשמר. לכיוון אין חלק בסכום.",
      },
    },
    {
      year: "1668–1669",
      title: { en: "Direction enters the law", he: "הכיוון נכנס לחוק" },
      text: {
        en: "Wallis, Wren and Huygens send rules of collision to the Royal Society. Huygens states that what is conserved is motion counted in one direction.",
        he: "ואליס, רן והויגנס שולחים כללי התנגשות לחברה המלכותית. הויגנס קובע שמה שנשמר הוא התנועה שנספרת בכיוון אחד.",
      },
    },
    {
      year: "1686",
      title: { en: "Leibniz objects", he: "לייבניץ מתנגד" },
      text: {
        en: "In a short note on an error of Descartes, Leibniz argues that nature conserves a quantity measured by the square of the speed. The dispute runs on into the next century.",
        he: "ברשימה קצרה על טעות של דקארט לייבניץ טוען שהטבע שומר גודל שנמדד לפי ריבוע המהירות. המחלוקת נמשכת אל תוך המאה הבאה.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton's Principia", he: "הפרינקיפיה של ניוטון" },
      text: {
        en: "Newton defines the quantity of motion, makes force the cause of its change, and derives conservation as a corollary of his laws.",
        he: "ניוטון מגדיר את כמות התנועה, הופך את הכוח לסיבת השינוי שלה, וגוזר את השימור כמסקנה מחוקיו.",
      },
    },
    {
      year: "1918",
      title: { en: "Noether's theorem", he: "משפט נתר" },
      text: {
        en: "[[person:emmy-noether|Emmy Noether]] ties conservation laws to symmetries. Momentum belongs to the fact that the laws are the same everywhere in space.",
        he: "[[person:emmy-noether|אמי נתר]] קושרת חוקי שימור לסימטריות. התנע שייך לכך שהחוקים זהים בכל מקום במרחב.",
      },
    },
    {
      year: "1922–1923",
      title: {
        en: "Light shown to carry momentum like a particle",
        he: "מתברר שאור נושא תנע כמו חלקיק",
      },
      text: {
        en: "[[person:arthur-compton|Arthur Compton]] explains scattered X-rays as a collision of one quantum of light with one electron, conserving both momentum and energy.",
        he: "[[person:arthur-compton|ארתור קומפטון]] מסביר פיזור של קרני רנטגן כהתנגשות של קוונט אור אחד באלקטרון אחד, שבה נשמרים גם התנע וגם האנרגיה.",
      },
    },
    {
      year: "2022",
      title: { en: "DART shifts an asteroid", he: "⁦DART⁩ מזיזה אסטרואיד" },
      text: {
        en: "On 26 September a spacecraft of 579 kg strikes Dimorphos at 6.14 km/s. The orbit of the asteroid round its larger neighbour becomes 33 minutes shorter.",
        he: "ב־26 בספטמבר חללית של ⁦579 kg⁩ פוגעת בדימורפוס ב־⁦6.14 km/s⁩. זמן ההקפה של האסטרואיד סביב שכנו הגדול מתקצר ב־33 דקות.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between momentum and kinetic energy?",
        he: "מה ההבדל בין תנע לאנרגיה קינטית?",
      },
      answer: {
        en: "Momentum is $mv$ and has a direction. Kinetic energy is $\\tfrac{1}{2}mv^2$ and has none. Double the speed and the momentum doubles, while the kinetic energy becomes four times as large. Total momentum survives every collision, but kinetic energy can turn into heat.",
        he: "תנע הוא $mv$ ויש לו כיוון. אנרגיה קינטית היא $\\tfrac{1}{2}mv^2$ ואין לה כיוון. הכפילו את המהירות והתנע מוכפל, ואילו האנרגיה הקינטית גדלה פי ארבעה. התנע הכולל נשמר בכל התנגשות, אבל אנרגיה קינטית יכולה להפוך לחום.",
      },
    },
    {
      question: { en: "What is the unit of momentum?", he: "מהי יחידת התנע?" },
      answer: {
        en: "The kilogram metre per second, kg·m/s. It has no special name. The newton-second, used for impulse, is the same unit written differently.",
        he: "קילוגרם כפול מטר לשנייה, ⁦kg·m/s⁩. אין לה שם מיוחד. הניוטון־שנייה, שמשמשת למתקף, היא אותה יחידה בכתיב אחר.",
      },
    },
    {
      question: {
        en: "Can the total momentum be zero while things are moving?",
        he: "האם התנע הכולל יכול להיות אפס כשדברים נעים?",
      },
      answer: {
        en: "Yes. Two equal bodies moving in opposite directions at the same speed have a total momentum of zero, and their kinetic energy is not zero. A single body has zero momentum only when it is at rest.",
        he: "כן. לשני גופים זהים שנעים בכיוונים מנוגדים באותה מהירות יש תנע כולל אפס, והאנרגיה הקינטית שלהם איננה אפס. לגוף יחיד יש תנע אפס רק כשהוא במנוחה.",
      },
    },
    {
      question: { en: "Why do you bend your knees when you land?", he: "למה מכופפים ברכיים בנחיתה?" },
      answer: {
        en: "Your momentum at touchdown has to go to zero either way. Bending the knees spreads that change over a longer time, so the average force on your legs is smaller.",
        he: "התנע שלכם ברגע הנגיעה חייב לרדת לאפס בכל מקרה. כיפוף הברכיים פורש את השינוי על פני זמן ארוך יותר, ולכן הכוח הממוצע על הרגליים קטן יותר.",
      },
    },
    {
      question: { en: "Is momentum lost when a ball stops rolling?", he: "האם תנע הולך לאיבוד כשכדור מפסיק להתגלגל?" },
      answer: {
        en: "No. It passes to the ground and the air through friction and drag. The Earth takes it up, but its mass is so large that nobody can notice the change in its motion.",
        he: "לא. הוא עובר לקרקע ולאוויר דרך חיכוך וגרר. כדור הארץ קולט אותו, אבל המסה שלו גדולה כל כך שאי אפשר להבחין בשינוי בתנועתו.",
      },
    },
  ],
  related: [
    "kinetic-energy",
    "impulse",
    "elastic-collision",
    "inelastic-collision",
    "center-of-mass",
    "angular-momentum",
    "force",
    "radiation-pressure-term",
  ],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/8-1-linear-momentum-and-force",
      label: { en: "Linear momentum and force", he: "תנע קווי וכוח" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/college-physics-2e/pages/8-2-impulse",
      label: {
        en: "Impulse, with airbags and stiff-legged landings",
        he: "מתקף, עם כריות אוויר ונחיתות ברגליים ישרות",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://boxsand.physics.oregonstate.edu/sites/boxsand.physics.oregonstate.edu/files/Media-2/Momentum/Impulse/PDF/Impulse-momentum-solutions.pdf",
      label: {
        en: "The exercise on landing with stiff and with bent knees",
        he: "התרגיל על נחיתה בברכיים ישרות ובברכיים כפופות",
      },
      publisher: "Oregon State University",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3503406",
      label: {
        en: "How long cars take to stop in crash tests at 56 km/h",
        he: "כמה זמן לוקח למכוניות לעצור במבחני ריסוק ב־⁦56 km/h⁩",
      },
      publisher: "PubMed Central",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v59.i10.31_1.online.pdf",
      label: {
        en: "Descartes, Huygens, Newton and Leibniz on motion (George E. Smith)",
        he: "דקארט, הויגנס, ניוטון ולייבניץ על תנועה (ג׳ורג׳ סמית׳)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://plato.stanford.edu/entries/buridan/",
      label: { en: "John Buridan and his theory of impetus", he: "ז׳אן בורידן ותורת האימפטוס שלו" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://faculty.fordham.edu/klima/blackwell-proofs/MP_C23.pdf",
      label: {
        en: "Buridan on why a thrown stone keeps moving, in English",
        he: "בורידן על השאלה למה אבן זרוקה ממשיכה לנוע, באנגלית",
      },
      publisher: "Fordham University",
    },
    {
      url: "https://plato.stanford.edu/entries/descartes-physics/",
      label: {
        en: "Descartes' physics, with his law of conserved motion",
        he: "הפיזיקה של דקארט, עם חוק שימור התנועה שלו",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: {
        en: "Newton's laws of motion and their corollaries, in English",
        he: "חוקי התנועה של ניוטון ומסקנותיהם, באנגלית",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://arxiv.org/abs/physics/0001061",
      label: {
        en: "Symmetry and the conservation of momentum, for teachers",
        he: "סימטרייה ושימור התנע, למורים",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1902.01989",
      label: { en: "A Century of Noether's Theorem", he: "מאה שנה למשפט נתר" },
      publisher: "arXiv",
    },
    {
      url: "https://physicstoday.aip.org/features/arthur-compton-and-the-mysteries-of-light",
      label: { en: "Arthur Compton and the mysteries of light", he: "ארתור קומפטון ותעלומות האור" },
      publisher: "Physics Today",
    },
    {
      url: "https://www.planetary.org/articles/lightsail-2-successful-flight-by-light",
      label: {
        en: "LightSail 2 raises its orbit with sunlight",
        he: "⁦LightSail 2⁩ מעלה את מסלולה בעזרת אור השמש",
      },
      publisher: "The Planetary Society",
    },
    {
      url: "https://arxiv.org/abs/2303.03464",
      label: {
        en: "Momentum transferred to Dimorphos by the DART impact",
        he: "התנע שעבר לדימורפוס בפגיעת ⁦DART⁩",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2303.02248",
      label: {
        en: "Mass, speed and energy of DART at impact",
        he: "המסה, המהירות והאנרגיה של ⁦DART⁩ בפגיעה",
      },
      publisher: "arXiv",
    },
    {
      url: "https://inetres.com/gp/military/infantry/rifle/556mm_ammo.html",
      label: { en: "Mass and speed of the M855 bullet", he: "המסה והמהירות של קליע ⁦M855⁩" },
      publisher: "Gary's U.S. Infantry Weapons Reference Guide",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/fastest-baseball-pitch-(male)",
      label: { en: "Fastest baseball pitch", he: "זריקת הבייסבול המהירה ביותר" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://baseballrulesacademy.com/official-rule/mlb/3-01-the-ball/",
      label: {
        en: "Rule on the weight of a baseball, 5 to 5¼ ounces",
        he: "הכלל על משקל כדור בייסבול, 5 עד ⁦5¼⁩ אונקיות",
      },
      publisher: "Baseball Rules Academy",
    },
    {
      url: "https://arxiv.org/abs/1305.3947",
      label: {
        en: "The physics of Usain Bolt's 100 metre record",
        he: "הפיזיקה של שיא 100 המטרים של יוסיין בולט",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.epa.gov/system/files/documents/2026-02/420r26001.pdf",
      label: {
        en: "Average weight of new vehicles in the US",
        he: "המשקל הממוצע של כלי רכב חדשים בארצות הברית",
      },
      publisher: "US Environmental Protection Agency",
    },
    {
      url: "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/",
      label: { en: "Space station facts and figures", he: "נתונים על תחנת החלל" },
      publisher: "NASA",
    },
    {
      url: "https://www.esa.int/articles/iss-international-space-station",
      label: { en: "Space station orbit and speed", he: "המסלול והמהירות של תחנת החלל" },
      publisher: "ESA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
      label: { en: "Moon fact sheet", he: "דף נתונים על הירח" },
      publisher: "NASA",
    },
  ],
};
