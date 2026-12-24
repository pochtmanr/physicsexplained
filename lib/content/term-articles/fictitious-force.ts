import type { TermArticle } from "./types";

export const fictitiousForce: TermArticle = {
  seo: {
    title: { en: "Fictitious Force: Meaning, Formula and Examples", he: "כוח מדומה: משמעות, נוסחה ודוגמאות" },
    description: {
      en: "A fictitious force is one you must add when you measure from something that speeds up or turns. See what it does to a lamp, a balloon and your weight.",
      he: "כוח מדומה הוא כוח שצריך להוסיף כשמודדים ממשהו שמאיץ או מסתובב. ראו מה הוא עושה למנורה, לבלון ולמשקל שלכם.",
    },
  },
  definition: [
    {
      en: "A fictitious force is a force that has to be added to [[term:newtons-laws-of-motion|Newton's second law]] when motion is measured from a frame of reference that accelerates or turns. No object exerts it. In a frame that accelerates without turning, it is the mass of the body times the acceleration of the frame, and it points the other way.",
      he: "כוח מדומה הוא כוח שצריך להוסיף ל[[term:newtons-laws-of-motion|חוק השני של ניוטון]] כשמודדים תנועה ממערכת ייחוס שמאיצה או מסתובבת. שום גוף לא מפעיל אותו. במערכת שמאיצה בלי להסתובב הוא שווה למסת הגוף כפול תאוצת המערכת, והוא פונה לכיוון ההפוך.",
    },
    {
      en: "It is also called an inertial force or a pseudo-force. You know several by feeling: the push into the seat when a car sets off, the lurch forwards when a bus brakes, the pull outwards on a carousel. What is made up is the pusher and not the experience. The seat really does press on your back. It does so because the car speeds up and takes you along, and not because something pulls you into the seat.",
      he: "קוראים לו גם כוח אינרציאלי או פסאודו־כוח. כמה מהם אתם מכירים מהתחושה: הלחיצה אל המושב כשמכונית יוצאת לדרך, הטלטלה קדימה כשאוטובוס בולם, המשיכה החוצה בקרוסלה. מה שמומצא הוא מי שדוחף, לא החוויה. המושב באמת לוחץ על הגב שלכם. הוא עושה זאת כי המכונית מאיצה ולוקחת אתכם איתה, ולא כי משהו מושך אתכם אל תוך המושב.",
    },
    {
      en: "A lamp in a carriage shows how the bookkeeping works. When the train speeds up, the lamp hangs at an angle. Someone beside the track says that the cord is pulling the lamp forwards along with the train. A passenger, for whom the lamp is at rest, must find a force that holds it back.",
      he: "מנורה בקרון מראה איך הנהלת החשבונות הזאת עובדת. כשהרכבת מאיצה, המנורה תלויה בזווית. מי שעומד ליד המסילה אומר שהחוט מושך את המנורה קדימה יחד עם הרכבת. נוסע, שהמנורה נמצאת במנוחה בשבילו, חייב למצוא כוח שמעכב אותה.",
    },
    {
      scene: "HangingLampScene",
      caption: {
        en: "One tilted lamp, counted by two observers. Beside the track there are two forces, and their sum accelerates the lamp. In the carriage a third force is needed, and the sum is zero. The balloon leans the other way, and the graph gives the tilt for every acceleration.",
        he: "מנורה נטויה אחת, ושני צופים שסופרים כוחות. ליד המסילה יש שני כוחות, והסכום שלהם מאיץ את המנורה. בקרון צריך כוח שלישי, והסכום הוא אפס. הבלון נוטה לצד השני, והגרף נותן את הנטייה לכל תאוצה.",
      },
    },
    {
      en: "Both descriptions give the same angle and the same tension in the cord. Any question about the lamp can be answered in either, as long as the two are not mixed.",
      he: "שני התיאורים נותנים אותה זווית ואותה מתיחות בחוט. על כל שאלה על המנורה אפשר לענות בכל אחד מהם, כל עוד לא מערבבים ביניהם.",
    },
  ],
  sections: [
    {
      title: { en: "How to tell it from a real force", he: "איך מבדילים בינו לבין כוח אמיתי" },
      blocks: [
        {
          en: "**It has no partner.** Every real force on a body comes from another body and is answered by an equal and opposite force on that other body. For a fictitious force there is no other body, and nothing feels the reaction.",
          he: "**אין לו בן זוג.** כל כוח אמיתי על גוף בא מגוף אחר, והגוף האחר מקבל בתגובה כוח שווה והפוך. לכוח מדומה אין גוף אחר, ושום דבר לא מרגיש את התגובה.",
        },
        {
          en: "**It is proportional to the mass.** Double the mass of the lamp, and the force doubles, whatever the lamp is made of. That is why all lamps in the train hang at one angle. Among the real forces, only gravity behaves in this way.",
          he: "**הוא פרופורציוני למסה.** הכפילו את מסת המנורה, והכוח מוכפל, ולא משנה ממה המנורה עשויה. לכן כל המנורות ברכבת תלויות באותה זווית. מבין הכוחות האמיתיים רק הכבידה מתנהגת כך.",
        },
        {
          en: "**It depends on who is looking.** Step into an [[term:inertial-frame|inertial frame]], and it is gone. The tension of a cord, the pull of a magnet or the push of a floor remains, whatever the frame.",
          he: "**הוא תלוי במי שמסתכל.** עברו ל[[term:inertial-frame|מערכת ייחוס אינרציאלית]], והוא נעלם. המתיחות בחוט, המשיכה של מגנט והדחיפה של הרצפה נשארות, בכל מערכת.",
        },
      ],
    },
    {
      title: { en: "Why the balloon leans forwards", he: "למה הבלון נוטה קדימה" },
      blocks: [
        {
          en: "In a frame that accelerates steadily in a straight line, the fictitious force is the same everywhere and proportional to mass, just as weight is. A passenger can add the two and treat the sum as a new gravity, a little stronger than the usual one and tilted backwards. Lamps hang along it. Tea in a cup settles square to it. A helium balloon rises against it, and so it leans to the front of the car while everything else is pressed to the back. The air does this: it crowds towards the rear, and the higher pressure there pushes the balloon forwards.",
          he: "במערכת שמאיצה בקצב קבוע בקו ישר, הכוח המדומה זהה בכל מקום ופרופורציוני למסה, בדיוק כמו המשקל. הנוסע יכול לחבר את השניים ולהתייחס לסכום כאל כבידה חדשה, חזקה מעט מהרגילה ונטויה אחורה. המנורות תלויות לאורכה. התה בכוס מתייצב בניצב לה. בלון הליום עולה נגדה, ולכן הוא נוטה אל קדמת המכונית בזמן שכל השאר נלחץ אחורה. האוויר הוא שעושה זאת: הוא נדחק אל החלק האחורי, והלחץ הגבוה יותר שם דוחף את הבלון קדימה.",
        },
        {
          en: "In a lift the new force points straight up or down. While the lift gathers speed upwards at $2\\ \\text{m/s}^2$, a person of 70 kg presses on the floor with 827 N in place of 687 N. In free fall the fictitious force exactly cancels the [[term:weight|weight]], and everything floats. That is the state of the crew in an orbiting station.",
          he: "במעלית הכבידה החדשה פונה ישר למעלה או ישר למטה. כשהמעלית צוברת מהירות כלפי מעלה ב־$2\\ \\text{m/s}^2$, אדם של ⁦70 kg⁩ לוחץ על הרצפה ב־⁦827 N⁩ במקום ⁦687 N⁩. בנפילה חופשית הכוח המדומה מבטל בדיוק את [[term:weight|המשקל]], והכול מרחף. זה המצב של הצוות בתחנת חלל שנמצאת במסלול.",
        },
      ],
    },
    {
      title: { en: "When the frame turns", he: "כשהמערכת מסתובבת" },
      blocks: [
        {
          en: "A frame that turns needs up to three fictitious forces. The [[term:centrifugal-force|centrifugal force]] points away from the axis, grows with the distance from it and acts even on things at rest. The [[term:coriolis-force|Coriolis force]] acts only on things that move in the frame, and pushes them sideways. The Euler force appears while the rate of turning is changing: it presses you against the back of the seat as a carousel starts.",
          he: "במערכת שמסתובבת צריך עד שלושה כוחות מדומים. [[term:centrifugal-force|הכוח הצנטריפוגלי]] פונה הרחק מהציר, גדל עם המרחק ממנו ופועל גם על דברים במנוחה. [[term:coriolis-force|כוח קוריוליס]] פועל רק על דברים שנעים במערכת, ודוחף אותם הצידה. כוח אוילר מופיע כל עוד קצב הסיבוב משתנה: הוא מצמיד אתכם למשענת המושב כשקרוסלה מתחילה להסתובב.",
        },
        {
          en: "A ball rolled over a smooth turntable shows the first two together. From outside, no horizontal force acts on it, and it goes straight. On the table it follows a curve, and only the two forces together give the right one.",
          he: "כדור שמתגלגל על דיסק מסתובב חלק מראה את שני הראשונים יחד. במבט מבחוץ שום כוח אופקי לא פועל עליו, והוא נע ישר. על הדיסק הוא נע לאורך עקומה, ורק שני הכוחות יחד נותנים את העקומה הנכונה.",
        },
        {
          scene: "CoriolisTurntableScene",
          caption: {
            en: "A curved path that needs two fictitious forces. The straight line is the ball seen from outside. The curve is the same motion as marked on the turning table, with the centrifugal and Coriolis accelerations that someone on the table must add at each moment.",
            he: "מסלול מעוקל שצריך שני כוחות מדומים. הקו הישר הוא הכדור במבט מבחוץ. העקומה היא אותה תנועה כפי שהיא מסומנת על הדיסק המסתובב, עם התאוצה הצנטריפוגלית ותאוצת קוריוליס שמי שעומד על הדיסק חייב להוסיף בכל רגע.",
          },
        },
        {
          en: "Why do the work twice? Because we often live in the frame that turns. Weather maps, ocean currents and the flight of long shots are described from the ground, and it is far easier to add two terms than to watch it all from the stars. The [[/classical-mechanics/non-inertial-frames|topic on non-inertial frames]] derives the terms.",
          he: "למה לעבוד פעמיים? כי לעתים קרובות אנחנו חיים במערכת שמסתובבת. מפות מזג האוויר, זרמי האוקיינוס והמעוף של יריות ארוכות מתוארים מהקרקע, והרבה יותר קל להוסיף שני איברים מאשר לצפות בהכול מהכוכבים. [[/classical-mechanics/non-inertial-frames|הנושא על מערכות ייחוס לא אינרציאליות]] גוזר את האיברים.",
        },
      ],
    },
    {
      title: { en: "Is gravity a fictitious force?", he: "האם הכבידה היא כוח מדומה?" },
      blocks: [
        {
          en: "In Newton's mechanics, no: the Earth exerts it, and the stone pulls back on the Earth. Yet gravity shares the odd property of being proportional to mass. Experiments have looked for any difference between materials. The MICROSCOPE satellite compared the fall of titanium and platinum in orbit, and its final results of 2022 show none within a few parts in $10^{15}$.",
          he: "במכניקה של ניוטון לא: כדור הארץ מפעיל אותה, והאבן מושכת את כדור הארץ בחזרה. ובכל זאת יש לכבידה אותה תכונה מוזרה, היא פרופורציונית למסה. ניסויים חיפשו הבדל כלשהו בין חומרים. הלוויין ⁦MICROSCOPE⁩ השווה את הנפילה של טיטניום ושל פלטינה במסלול, והתוצאות הסופיות שלו מ־2022 לא מראות שום הבדל עד כדי כמה חלקים ב־$10^{15}$.",
        },
        {
          en: "[[person:albert-einstein|Einstein]] took the hint in 1907. From inside a closed box, a steady acceleration cannot be told apart from a uniform field of gravity. This is the [[term:equivalence-principle|equivalence principle]], and it led him to general relativity. There, a falling stone is the body that no force acts on, and the weight we feel on the ground comes from the floor pushing us off that free path. In this sense, gravity did join the fictitious forces. It cannot be removed everywhere at once, though. A single frame can cancel it in one small place, and the [[term:tidal-force|tides]] are what remains.",
          he: "[[person:albert-einstein|איינשטיין]] הבין את הרמז ב־1907. מתוך תיבה סגורה אי אפשר להבדיל בין תאוצה קבועה לשדה כבידה אחיד. זהו [[term:equivalence-principle|עקרון השקילות]], והוא הוביל אותו לתורת היחסות הכללית. שם, אבן נופלת היא הגוף ששום כוח לא פועל עליו, והמשקל שאנחנו מרגישים על הקרקע בא מהרצפה, שדוחפת אותנו מהמסלול החופשי הזה. במובן הזה הכבידה אכן הצטרפה לכוחות המדומים. אבל אי אפשר לסלק אותה מכל המקומות בבת אחת. מערכת אחת יכולה לבטל אותה במקום קטן אחד, ומה שנשאר הוא [[term:tidal-force|כוחות הגאות]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf F_{\\text{fict}} = -m\\,\\mathbf a_{\\text{frame}}",
      text: {
        en: "The force to add for a mass m in a frame that accelerates without turning. The minus sign says that it points against the acceleration of the frame.",
        he: "הכוח שצריך להוסיף לגוף שמסתו m במערכת שמאיצה בלי להסתובב. סימן המינוס אומר שהוא פונה נגד תאוצת המערכת.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "\\tan\\theta = \\frac{a}{g}, \\qquad g_{\\text{eff}} = \\sqrt{g^2 + a^2}",
      text: {
        en: "Tilt of a hanging lamp in a vehicle with level acceleration a, and the strength of the combined gravity that people inside feel.",
        he: "הנטייה של מנורה תלויה בכלי רכב שתאוצתו האופקית a, והעוצמה של הכבידה המשולבת שמרגישים בתוכו.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "N = m\\,(g + a)",
      text: {
        en: "Force between you and the floor of a lift that accelerates upwards at a. For a lift that accelerates downwards, a is negative.",
        he: "הכוח ביניכם לבין רצפת מעלית שמאיצה כלפי מעלה ב־a. במעלית שמאיצה כלפי מטה a שלילי.",
      },
    },
    {
      tex: "\\mathbf F_{\\text{fict}} = -2m\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}} - m\\,\\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r) - m\\,\\frac{d\\mathbf\\Omega}{dt} \\times \\mathbf r",
      text: {
        en: "The three terms of a frame that turns at the rate Ω: Coriolis, centrifugal and Euler. The velocity is the one measured in the turning frame, and r runs from the axis to the body.",
        he: "שלושת האיברים של מערכת שמסתובבת בקצב Ω: קוריוליס, צנטריפוגלי ואוילר. המהירות היא זו שנמדדת במערכת המסתובבת, ו־r נמתח מהציר אל הגוף.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
  ],
  table: {
    title: { en: "What a steady acceleration does to people and lamps", he: "מה תאוצה קבועה עושה לאנשים ולמנורות" },
    intro: {
      en: "Worked out with g = 9.81 m/s² for a vehicle on a level road or track. The last column compares the force from seat and floor with the weight at rest. The braking figures are typical values.",
      he: "חושב עם ⁦g = 9.81 m/s²⁩ לכלי רכב על כביש או מסילה אופקיים. העמודה האחרונה משווה את הכוח של המושב והרצפה למשקל במנוחה. ערכי הבלימה הם ערכים אופייניים.",
    },
    header: [
      { en: "Vehicle", he: "כלי הרכב" },
      { en: "Acceleration (m/s²)", he: "תאוצה (⁦m/s²⁩)" },
      { en: "Tilt of a hanging lamp", he: "נטייה של מנורה תלויה" },
      { en: "Felt weight", he: "המשקל המורגש" },
    ],
    rows: [
      [{ en: "Any vehicle at a steady speed on a straight line", he: "כל כלי רכב במהירות קבועה בקו ישר" }, "0", "0°", "1.000"],
      [{ en: "A train that brakes gently", he: "רכבת שבולמת בעדינות" }, "1.0", "5.8°", "1.005"],
      [{ en: "A train that makes an emergency stop", he: "רכבת בבלימת חירום" }, "1.5", "8.7°", "1.012"],
      [{ en: "A car that goes from 0 to 100 km/h in 10 seconds", he: "מכונית שמגיעה מ־0 ל־⁦100 km/h⁩ ב־10 שניות" }, "2.8", "15.8°", "1.039"],
      [{ en: "A car that slides on dry concrete with its wheels locked", he: "מכונית שמחליקה על בטון יבש בגלגלים נעולים" }, "6.9", "35°", "1.22"],
      [{ en: "Any vehicle whose acceleration equals g", he: "כל כלי רכב שתאוצתו שווה ל־g" }, "9.8", "45°", "1.41"],
    ],
  },
  timeline: [
    {
      year: "1743",
      title: { en: "D'Alembert's treatise", he: "הספר של ד׳אלמבר" },
      text: {
        en: "[[person:jean-d-alembert|Jean d'Alembert]] publishes the *Traité de dynamique*. Later writers turn its principle into a balance between forces and a “force of inertia”, minus mass times acceleration. He himself spoke of motions and distrusted the word force.",
        he: "[[person:jean-d-alembert|ז׳אן ד׳אלמבר]] מפרסם את *Traité de dynamique*. מחברים מאוחרים יותר הופכים את העיקרון שלו לאיזון בין כוחות לבין ״כוח אינרציה״, מינוס המסה כפול התאוצה. הוא עצמו דיבר על תנועות, ולא בטח במילה כוח.",
      },
    },
    {
      year: "1746",
      title: { en: "A force that depends on the observer", he: "כוח שתלוי במי שמסתכל" },
      text: {
        en: "In a memoir [[person:daniel-bernoulli|Daniel Bernoulli]] shows that the size of the centrifugal force depends on the point from which the motion is described.",
        he: "[[person:daniel-bernoulli|דניאל ברנולי]] מראה במאמר שגודל הכוח הצנטריפוגלי תלוי בנקודה שממנה מתארים את התנועה.",
      },
    },
    {
      year: "1835",
      title: { en: "The second force of a turning frame", he: "הכוח השני של מערכת מסתובבת" },
      text: {
        en: "[[person:gaspard-gustave-de-coriolis|Coriolis]] finds the force on bodies that move inside a turning machine, and calls it the compound centrifugal force.",
        he: "[[person:gaspard-gustave-de-coriolis|קוריוליס]] מוצא את הכוח על גופים שנעים בתוך מכונה מסתובבת, וקורא לו הכוח הצנטריפוגלי המורכב.",
      },
    },
    {
      year: "1907",
      title: { en: "Acceleration and gravity", he: "תאוצה וכבידה" },
      text: {
        en: "In a review of relativity [[person:albert-einstein|Einstein]] assumes that a field of gravity and an accelerated frame of reference are physically equivalent.",
        he: "בסקירה על תורת היחסות מניח [[person:albert-einstein|איינשטיין]] ששדה כבידה ומערכת ייחוס מואצת שקולים זה לזה מבחינה פיזיקלית.",
      },
    },
    {
      year: "2022",
      title: { en: "Titanium and platinum fall alike", he: "טיטניום ופלטינה נופלים באותו אופן" },
      text: {
        en: "The MICROSCOPE team publishes the final results of its satellite: no difference in the fall of the two metals at the level of 2.7 × 10⁻¹⁵.",
        he: "צוות ⁦MICROSCOPE⁩ מפרסם את התוצאות הסופיות של הלוויין שלו: אין הבדל בנפילה של שתי המתכות, ברמה של ⁦2.7 × 10⁻¹⁵⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an example of a fictitious force?", he: "מהי דוגמה לכוח מדומה?" },
      answer: {
        en: "The push that seems to throw you forwards when a bus brakes. Seen from the road, you simply keep your speed while the bus loses its own. Others are the centrifugal force in a bend and the Coriolis force on the winds.",
        he: "הדחיפה שכאילו זורקת אתכם קדימה כשאוטובוס בולם. במבט מהכביש אתם פשוט שומרים על המהירות שלכם, והאוטובוס מאבד את שלו. דוגמאות אחרות הן הכוח הצנטריפוגלי בעיקול וכוח קוריוליס על הרוחות.",
      },
    },
    {
      question: { en: "If it is fictitious, why do I feel it?", he: "אם הוא מדומה, למה אני מרגיש אותו?" },
      answer: {
        en: "What you feel is the real push of the seat, the belt or the floor, which makes your body accelerate with the vehicle. From inside it seems to be holding you against something, and that something is the fictitious force.",
        he: "מה שמרגישים הוא הדחיפה האמיתית של המושב, החגורה או הרצפה, שמאיצה את הגוף יחד עם כלי הרכב. מבפנים נראה שהיא מחזיקה אתכם נגד משהו, והמשהו הזה הוא הכוח המדומה.",
      },
    },
    {
      question: { en: "Do fictitious forces do work?", he: "האם כוחות מדומים עושים עבודה?" },
      answer: {
        en: "In the frame where they are used, they can. The ball that a rider lets go on a carousel gains speed there because of the centrifugal force. The Coriolis force never does, because it always acts square to the motion.",
        he: "במערכת שבה משתמשים בהם, הם יכולים. הכדור שרוכב משחרר על קרוסלה צובר שם מהירות בגלל הכוח הצנטריפוגלי. כוח קוריוליס לא עושה עבודה אף פעם, כי הוא תמיד פועל בניצב לתנועה.",
      },
    },
    {
      question: { en: "Why does a helium balloon move forwards in a car that speeds up?", he: "למה בלון הליום נע קדימה במכונית שמאיצה?" },
      answer: {
        en: "Inside the car, gravity and the fictitious force together point down and to the rear. Heavy things go that way and take the lower, rear part. A balloon lighter than air goes the opposite way, up and to the front.",
        he: "בתוך המכונית, הכבידה והכוח המדומה פונים יחד למטה ואחורה. דברים כבדים נעים לשם ותופסים את החלק הנמוך והאחורי. בלון שקל מהאוויר נע לכיוון ההפוך, למעלה וקדימה.",
      },
    },
  ],
  related: [
    "inertial-frame",
    "centrifugal-force",
    "coriolis-force",
    "equivalence-principle",
    "inertia",
    "weight",
    "newtons-laws-of-motion",
    "tidal-force",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Fictitious_force",
      label: { en: "Fictitious force, with worked examples", he: "כוח מדומה, עם דוגמאות פתורות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/History_of_centrifugal_and_centripetal_forces",
      label: { en: "How centrifugal force came to be seen as fictitious, with Bernoulli and Coriolis", he: "איך הכוח הצנטריפוגלי נעשה כוח מדומה, עם ברנולי וקוריוליס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/DAlembert/",
      label: { en: "Jean Le Rond d'Alembert, biography", he: "ז׳אן לה רון ד׳אלמבר, ביוגרפיה" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/D%27Alembert%27s_principle",
      label: { en: "D'Alembert's principle and inertial forces", he: "העיקרון של ד׳אלמבר וכוחות אינרציאליים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.physics.purdue.edu/demos/display_page.php?item=1E-02",
      label: { en: "A helium balloon and an air balloon in an accelerated box", he: "בלון הליום ובלון אוויר בתיבה מואצת" },
      publisher: "Purdue University",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/general_relativity_pathway/index.html",
      label: { en: "Einstein's pathway to general relativity (John Norton)", he: "הדרך של איינשטיין אל תורת היחסות הכללית (ג׳ון נורטון)" },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://arxiv.org/abs/2209.15487",
      label: { en: "MICROSCOPE: final results of the test of the equivalence principle", he: "⁦MICROSCOPE⁩: התוצאות הסופיות של המבחן לעקרון השקילות" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Emergency_brake_(train)",
      label: { en: "Emergency braking of trains, with typical decelerations", he: "בלימת חירום של רכבות, עם ערכי תאוטה אופייניים" },
      publisher: "Wikipedia",
    },
  ],
};
