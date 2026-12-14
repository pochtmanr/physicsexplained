import type { TermArticle } from "./types";

export const kineticEnergy: TermArticle = {
  seo: {
    title: {
      en: "Kinetic Energy: Formula, Examples and Why Speed Is Squared",
      he: "אנרגיה קינטית: נוסחה, דוגמאות ולמה המהירות בריבוע",
    },
    description: {
      en: "Double the speed and kinetic energy is four times as large. See why in a braking car and a pulled cart, with examples from raindrops to the Earth.",
      he: "הכפילו את המהירות והאנרגיה הקינטית גדלה פי ארבעה. ראו למה, במכונית בולמת ובעגלה נמשכת, עם דוגמאות מטיפת גשם ועד כדור הארץ.",
    },
  },
  definition: [
    {
      en: "Kinetic energy is the energy a body has because it is moving. It equals half the mass times the square of the speed, $\\tfrac{1}{2}mv^2$, and it is measured in joules. Twice the mass means twice the energy, but twice the speed means four times the energy.",
      he: "אנרגיה קינטית היא האנרגיה שיש לגוף משום שהוא נע. היא שווה לחצי המסה כפול ריבוע המהירות, $\\tfrac{1}{2}mv^2$, ונמדדת בג׳ול. מסה כפולה פירושה אנרגיה כפולה, אבל מהירות כפולה פירושה פי ארבעה אנרגיה.",
    },
    {
      en: "It is also an amount of [[term:work|work]]. To bring a body from rest to some speed, a force must do exactly that much work on it, and to stop the body again, something must take all of it away. The direction of the motion does not matter, only the speed.",
      he: "היא גם כמות של [[term:work|עבודה]]. כדי להביא גוף ממנוחה למהירות כלשהי, כוח חייב לעשות עליו בדיוק עבודה כזאת, וכדי לעצור אותו שוב, משהו חייב לקחת את כולה. כיוון התנועה לא משנה, רק גודל המהירות.",
    },
    {
      en: "A car shows what the square means. To stop it, the brakes must turn its kinetic energy into heat, and at twice the speed there is four times as much to remove. With the same grip on the road that takes four times the distance. The time you need to react is a separate matter: the distance covered in that time only doubles.",
      he: "מכונית מראה מה משמעות הריבוע. כדי לעצור אותה הבלמים צריכים להפוך את האנרגיה הקינטית שלה לחום, ובמהירות כפולה יש פי ארבעה אנרגיה להוציא. באותה אחיזה בכביש זה דורש מרחק גדול פי ארבעה. הזמן שלוקח לכם להגיב הוא עניין נפרד: המרחק שעוברים בזמן הזה רק מוכפל.",
    },
    {
      scene: "KineticEnergyStoppingScene",
      caption: {
        en: "Twice the speed, four times the energy and the braking distance. The dashed lines compare a speed v with half of it. The energy (cyan) and the braking part (red) follow the square, while the reaction part (gold) is a straight line. Braking is taken as a steady 6.5 m/s² on a dry road, and the reaction time as 0.7 s.",
        he: "מהירות כפולה, פי ארבעה אנרגיה ומרחק בלימה. הקווים המקווקווים משווים מהירות v לחצי ממנה. האנרגיה (תכלת) וחלק הבלימה (אדום) הולכים לפי הריבוע, ואילו חלק התגובה (זהוב) הוא קו ישר. ההנחה היא בלימה קבועה של ⁦6.5 m/s²⁩ בכביש יבש וזמן תגובה של ⁦0.7 s⁩.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why the square of the speed", he: "למה ריבוע המהירות" },
      blocks: [
        {
          en: "Pull a cart with a steady force. Its speed grows by the same amount every second. The work done is the force times the *distance*, though, and the distance is not the same every second. The faster the cart already moves, the more ground it covers while you pull, and the more work each second of pulling does.",
          he: "משכו עגלה בכוח קבוע. המהירות שלה גדלה באותה כמות בכל שנייה. אבל העבודה היא הכוח כפול *המרחק*, והמרחק לא שווה בכל שנייה. ככל שהעגלה כבר מהירה יותר, היא עוברת דרך ארוכה יותר בזמן שאתם מושכים, וכל שנייה של משיכה עושה יותר עבודה.",
        },
        {
          en: "Starting from rest, the distances covered in one second after another go as 1, 3, 5, 7. Added up they give 1, 4, 9, 16, the square numbers. So after twice the time the cart has twice the speed and four times the energy. The half in the formula has the same origin: while the speed climbs steadily from 0 to $v$, its average is $v/2$.",
          he: "כשמתחילים ממנוחה, המרחקים שהעגלה עוברת בשנייה אחר שנייה מתייחסים כמו ⁦1, 3, 5, 7⁩. כשמחברים אותם מקבלים ⁦1, 4, 9, 16⁩, המספרים הריבועיים. לכן אחרי זמן כפול יש לעגלה מהירות כפולה ופי ארבעה אנרגיה. גם החצי שבנוסחה בא מכאן: כשהמהירות עולה בקצב קבוע מ־0 ל־$v$, הממוצע שלה הוא $v/2$.",
        },
        {
          scene: "KineticEnergyPushScene",
          caption: {
            en: "Equal steps of speed, growing steps of energy. A steady force pulls a cart from rest. Every second adds 2 m/s, but the pieces of track get longer, so the force does 2, 6, 10 and then 14 joules of work. Together they make 32 J, which is ½mv² for 1 kg at 8 m/s.",
            he: "מדרגות שוות של מהירות, מדרגות גדלות של אנרגיה. כוח קבוע מושך עגלה ממנוחה. כל שנייה מוסיפה ⁦2 m/s⁩, אבל קטעי המסלול מתארכים, ולכן הכוח עושה עבודה של 2, 6, 10 ואז 14 ג׳ול. יחד אלה ⁦32 J⁩, וזה בדיוק ⁦½mv²⁩ ל־⁦1 kg⁩ ב־⁦8 m/s⁩.",
          },
        },
        {
          en: "Measured in time instead of distance, the answer is different. The same force needs only twice as long to bring the cart to twice the speed. What grows in step with time is [[term:momentum|momentum]], mass times velocity. The two quantities answer two questions: how *long* a force must act to stop a body, and how *far*. The [[/classical-mechanics/energy-and-work|topic on energy and work]] derives the energy formula from Newton's second law.",
          he: "כשמודדים לפי זמן ולא לפי מרחק, התשובה אחרת. אותו כוח צריך רק זמן כפול כדי להביא את העגלה למהירות כפולה. מה שגדל יחד עם הזמן הוא [[term:momentum|התנע]], מסה כפול מהירות. שני הגדלים עונים על שתי שאלות: כמה *זמן* כוח צריך לפעול כדי לעצור גוף, ולאורך איזה *מרחק*. [[/classical-mechanics/energy-and-work|הנושא על אנרגיה ועבודה]] גוזר את נוסחת האנרגיה מהחוק השני של ניוטון.",
        },
      ],
    },
    {
      title: { en: "What a joule of motion is", he: "כמה זה ג׳ול של תנועה" },
      blocks: [
        {
          en: "One joule is the kinetic energy of a 2 kg bag of flour moving at 1 m/s, a slow walk. A person of 70 kg walking at 1.4 m/s has about 70 J. A car of 1500 kg at 100 km/h has 579 kJ. That would bring 1.7 litres of water from 20 °C to the boil, and the car would gain the same energy by falling from a height of 39 metres.",
          he: "ג׳ול אחד הוא האנרגיה הקינטית של שק קמח של ⁦2 kg⁩ שנע ב־⁦1 m/s⁩, הליכה איטית. לאדם של ⁦70 kg⁩ שהולך ב־⁦1.4 m/s⁩ יש ⁦70 J⁩ בערך. למכונית של ⁦1500 kg⁩ ב־⁦100 km/h⁩ יש ⁦579 kJ⁩. זה היה מביא לרתיחה 1.7 ליטר מים מ־⁦20 °C⁩, והמכונית הייתה צוברת אותה אנרגיה בנפילה מגובה 39 מטר.",
        },
        {
          en: "Official figures for drivers show both kinds of growth. In the British Highway Code, a car at 30 mph goes 9 m before the driver brakes and 14 m while braking. At 60 mph the figures are 18 m and 55 m: twice, and almost four times. On a wet road the whole stopping distance is at least double, the Code says, and on ice it can be ten times as long.",
          he: "הנתונים הרשמיים לנהגים מראים את שני סוגי הגידול. לפי קוד הדרכים הבריטי, מכונית ב־30 מייל לשעה עוברת ⁦9 m⁩ לפני שהבלימה מתחילה ו־⁦14 m⁩ במהלכה. ב־60 מייל לשעה המספרים הם ⁦18 m⁩ ו־⁦55 m⁩: פי שניים, וכמעט פי ארבעה. בכביש רטוב מרחק העצירה כולו גדול לפחות פי שניים, אומר הקוד, ועל קרח הוא יכול להיות גדול פי עשרה.",
        },
        {
          en: "The mass of the car is missing from these tables. A heavier car has more energy to lose, but it also presses harder on the road, and the [[term:friction|friction]] of its tyres grows in the same proportion, so the two cancel. This holds for cars with good brakes. A loaded lorry needs a longer distance.",
          he: "מסת המכונית לא מופיעה בטבלאות האלה. למכונית כבדה יש יותר אנרגיה לאבד, אבל היא גם לוחצת חזק יותר על הכביש, ו[[term:friction|החיכוך]] של הצמיגים גדל באותו יחס, ולכן השניים מתקזזים. זה נכון למכוניות עם בלמים טובים. משאית עמוסה צריכה מרחק ארוך יותר.",
        },
      ],
    },
    {
      title: { en: "Who is measuring?", he: "מי מודד?" },
      blocks: [
        {
          en: "Speed is always measured against something, so kinetic energy is too. A cup on the table of a moving train has none for the passenger and plenty for someone on the platform. Neither of them is wrong.",
          he: "מהירות נמדדת תמיד ביחס למשהו, ולכן גם האנרגיה הקינטית. לכוס על שולחן ברכבת נוסעת אין אנרגיה קינטית מבחינת הנוסעים, ויש לה הרבה מבחינת מי שעומד על הרציף. איש מהם לא טועה.",
        },
        {
          en: "Even the energy that a push *adds* depends on the observer. Throw a ball forward at 20 m/s in a train that moves at 20 m/s. For you its energy rises from 0 to 29 J. From the platform it rises from 29 to 116 J, three times as much. For the person on the platform your hand moved forward with the train while it pushed, so the same force acted over a longer distance.",
          he: "אפילו האנרגיה שדחיפה *מוסיפה* תלויה בצופה. זרקו כדור קדימה ב־⁦20 m/s⁩ ברכבת שנוסעת ב־⁦20 m/s⁩. מבחינתכם האנרגיה שלו עולה מ־0 ל־⁦29 J⁩. מהרציף היא עולה מ־29 ל־⁦116 J⁩, תוספת גדולה פי שלושה. מבחינת מי שעומד על הרציף היד שלכם נעה קדימה עם הרכבת בזמן שדחפה, ולכן אותו כוח פעל לאורך מרחק גדול יותר.",
        },
        {
          scene: "KineticEnergyObserverScene",
          caption: {
            en: "One throw, and every observer measures a different energy. The curves show the ball before and after the throw, for observers moving at different speeds beside the track. The magenta bar is what the throw added. It is 87 J from the platform, 29 J on the train, and it can even be negative.",
            he: "זריקה אחת, וכל צופה מודד אנרגיה אחרת. העקומות מראות את הכדור לפני הזריקה ואחריה, לצופים שנעים במהירויות שונות לצד המסילה. הפס במגנטה הוא מה שהזריקה הוסיפה. מהרציף זה ⁦87 J⁩, ברכבת ⁦29 J⁩, והוא יכול להיות אפילו שלילי.",
          },
        },
        {
          en: "The extra 58 J do not come from nowhere. As you push the ball forward, your feet push the train back, and from the platform the train loses just that much energy. Count every body that takes part and all observers agree on the balance, as [[term:conservation-of-energy|conservation of energy]] demands. They also agree on how much energy turns into heat when things collide.",
          he: "ה־⁦58 J⁩ הנוספים לא באים משום מקום. כשאתם דוחפים את הכדור קדימה, הרגליים שלכם דוחפות את הרכבת לאחור, ומהרציף הרכבת מאבדת בדיוק את האנרגיה הזאת. כשסופרים את כל הגופים שמשתתפים, כל הצופים מסכימים על המאזן, כפי ש[[term:conservation-of-energy|שימור האנרגיה]] דורש. הם מסכימים גם על כמות האנרגיה שהופכת לחום כשדברים מתנגשים.",
        },
      ],
    },
    {
      title: { en: "Spinning, heat and very high speeds", he: "סיבוב, חום ומהירויות עצומות" },
      blocks: [
        {
          en: "A body that rolls or spins has kinetic energy of rotation as well, $\\tfrac{1}{2}I\\omega^2$, where the [[term:moment-of-inertia|moment of inertia]] $I$ takes the place of the mass. In a rolling solid ball it is two sevenths of the total, and in a thin hoop one half. To change this energy, a [[term:torque|torque]] has to act.",
          he: "לגוף שמתגלגל או מסתובב יש גם אנרגיה קינטית של סיבוב, $\\tfrac{1}{2}I\\omega^2$, כש[[term:moment-of-inertia|מומנט ההתמד]] $I$ תופס את מקום המסה. בכדור מלא שמתגלגל היא שתי שביעיות מהסכום, ובחישוק דק חצי ממנו. כדי לשנות את האנרגיה הזאת צריך לפעול [[term:torque|מומנט]].",
        },
        {
          en: "Heat is partly motion too. The molecules of a still gas fly about in all directions, and their average kinetic energy is proportional to the absolute [[term:temperature|temperature]]. When brakes stop a car, orderly motion of the whole has become disorderly motion of its parts.",
          he: "גם חום הוא בחלקו תנועה. המולקולות של גז שעומד במקומו מתעופפות לכל הכיוונים, והאנרגיה הקינטית הממוצעת שלהן פרופורציונית ל[[term:temperature|טמפרטורה]] המוחלטת. כשבלמים עוצרים מכונית, תנועה מסודרת של השלם הפכה לתנועה לא מסודרת של חלקיו.",
        },
        {
          en: "The other classic form is [[term:potential-energy|potential energy]], which depends on where things are and not on how fast they move. A falling stone trades one for the other.",
          he: "הצורה הקלסית האחרת היא [[term:potential-energy|אנרגיה פוטנציאלית]], שתלויה במקום של הגופים ולא במהירותם. אבן נופלת ממירה אחת באחרת.",
        },
        {
          en: "The formula $\\tfrac{1}{2}mv^2$ has a limit. At 11.5% of the speed of light it gives 1% too little, and at half the speed of light almost a fifth too little. The exact expression from relativity grows without bound as the speed approaches that of light, so no body with mass ever reaches it.",
          he: "לנוסחה $\\tfrac{1}{2}mv^2$ יש גבול. ב־11.5% ממהירות האור היא נותנת ערך נמוך ב־1%, ובחצי ממהירות האור נמוך כמעט בחמישית. הביטוי המדויק מתורת היחסות גדל בלי גבול כשהמהירות מתקרבת למהירות האור, ולכן שום גוף בעל מסה לא מגיע אליה.",
        },
      ],
    },
    {
      title: { en: "How the formula got its square and its half", he: "איך הגיעו לנוסחה הריבוע והחצי" },
      blocks: [
        {
          en: "In 1686 [[person:gottfried-wilhelm-leibniz|Leibniz]] argued that the *force* of a moving body should be judged by the height to which it can climb, and that this goes with the square of its speed. In 1695 he gave the quantity $mv^2$ the name *vis viva*, living force. Followers of Descartes, and later of Newton, held that mass times speed was the right measure. The quarrel lasted for decades, partly because the two sides meant different things by *force*.",
          he: "ב־1686 טען [[person:gottfried-wilhelm-leibniz|לייבניץ]] שאת ה*כוח* של גוף נע יש לשפוט לפי הגובה שאליו הוא מסוגל לעלות, ושהגובה הזה הולך לפי ריבוע המהירות. ב־1695 הוא נתן לגודל $mv^2$ את השם *vis viva*, כוח חי. חסידי דקארט, ואחר כך חסידי ניוטון, סברו שהמידה הנכונה היא מסה כפול מהירות. המחלוקת נמשכה עשרות שנים, בין השאר משום ששני הצדדים התכוונו לדברים שונים במילה *כוח*.",
        },
        {
          en: "The clay experiments are sometimes told wrongly. Balls dropped from twice the height do not sink four times as deep, since twice the height does not mean twice the speed. Giovanni Poleni in 1718, and then the Dutch physicist Willem 's Gravesande, compared balls of equal size and different weight. If the weights were as 1 to 2 and the heights as 2 to 1, the pits were equal. 's Gravesande also swung a body into clay at speed 12, and one nine times as heavy at speed 4. The two hollows were exactly alike. Equal dents need equal $mv^2$.",
          he: "את ניסויי החימר מספרים לפעמים לא נכון. כדורים שנופלים מגובה כפול לא שוקעים עמוק פי ארבעה, כי גובה כפול איננו מהירות כפולה. ג׳ובאני פולני ב־1718, ואחריו הפיזיקאי ההולנדי וילם ס׳חרבסנדה, השוו כדורים בגודל זהה ובמשקל שונה. כשהמשקלים היו ביחס של 1 ל־2 והגבהים ביחס של 2 ל־1, הגומות היו שוות. ס׳חרבסנדה גם הניף אל חימר גוף במהירות 12, וגוף כבד פי תשעה במהירות 4. שני השקעים היו זהים לגמרי. גומות שוות דורשות $mv^2$ שווה.",
        },
        {
          en: "[[person:emilie-du-chatelet|Émilie du Châtelet]] defended living force in her *Institutions de physique* of 1740. From 's Gravesande she took a test with two copper balls that had equal mass times speed: one of mass 3 at speed 1, the other of mass 1 at speed 3. The fast light ball always made much the larger dent in the clay. She also answered an objection about a ball launched on a moving boat: the spring pushes the boat back too, and that must be counted.",
          he: "[[person:emilie-du-chatelet|אמילי דו שאטלה]] הגנה על הכוח החי בספרה *Institutions de physique* מ־1740. מס׳חרבסנדה היא לקחה ניסוי עם שני כדורי נחושת שהמסה כפול המהירות שלהם שווה: אחד במסה 3 ובמהירות 1, והשני במסה 1 ובמהירות 3. הכדור הקל והמהיר תמיד השאיר בחימר גומה גדולה בהרבה. היא גם השיבה על טענה לגבי כדור שנורה על סירה נעה: הקפיץ דוחף גם את הסירה לאחור, וגם את זה צריך לספור.",
        },
        {
          en: "It did not end the dispute. John Desaguliers had already replied in London that a fast ball gives the clay less time to resist, which is also true. Time gives momentum, distance gives energy, and both are good measures.",
          he: "המחלוקת לא נגמרה בזה. ג׳ון דזגולייה כבר השיב בלונדון שכדור מהיר נותן לחימר פחות זמן להתנגד, וגם זה נכון. הזמן נותן תנע, המרחק נותן אנרגיה, ושתי המידות טובות.",
        },
        {
          en: "The half came with the engineers. A half turns up in earlier calculations, such as [[person:daniel-bernoulli|Daniel Bernoulli]]'s on compressed air in 1738, but [[person:gaspard-gustave-de-coriolis|Coriolis]] made it the definition in 1829. It was very awkward, he wrote, to have a name for the double of a quantity one meets at every moment. He still called it living force. [[person:thomas-young|Thomas Young]] had used the word *energy* in 1807, but for $mv^2$ without the half.",
          he: "החצי הגיע עם המהנדסים. חצי מופיע כבר בחישובים מוקדמים יותר, כמו זה של [[person:daniel-bernoulli|דניאל ברנולי]] על אוויר דחוס ב־1738, אבל [[person:gaspard-gustave-de-coriolis|קוריוליס]] הפך אותו להגדרה ב־1829. מאוד לא נוח, כתב, שיש שם לכפולה של גודל שפוגשים בכל רגע. הוא עדיין קרא לו כוח חי. [[person:thomas-young|תומס יאנג]] השתמש במילה *אנרגיה* כבר ב־1807, אבל ל־$mv^2$ בלי החצי.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_k = \\tfrac{1}{2}\\,m v^{2}",
      text: {
        en: "Kinetic energy of a body of mass m moving at speed v. With kilograms and metres per second the result is in joules.",
        he: "האנרגיה הקינטית של גוף במסה m שנע במהירות v. בקילוגרמים ובמטרים לשנייה התוצאה היא בג׳ול.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "W_{\\text{net}} = \\tfrac{1}{2}\\,m v_2^{2} - \\tfrac{1}{2}\\,m v_1^{2}",
      text: {
        en: "The work-energy theorem: the work done by all the forces together equals the change in kinetic energy. It is negative when the body slows down.",
        he: "משפט עבודה־אנרגיה: העבודה של כל הכוחות יחד שווה לשינוי באנרגיה הקינטית. היא שלילית כשהגוף מאט.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "d = v\\,t_r + \\frac{v^{2}}{2a}",
      text: {
        en: "Stopping distance with a reaction time tᵣ and a steady braking a. At 100 km/h, with 0.7 s and 6.5 m/s², it is 19 + 59 = 79 m after rounding.",
        he: "מרחק העצירה עם זמן תגובה ⁦tᵣ⁩ ובלימה קבועה a. ב־⁦100 km/h⁩, עם ⁦0.7 s⁩ ו־⁦6.5 m/s²⁩, זה ⁦19 + 59 = 79 m⁩ אחרי עיגול.",
      },
    },
    {
      tex: "E_k = \\frac{p^{2}}{2m}",
      text: {
        en: "The same energy from the momentum p = mv. Of two bodies with equal momentum, the lighter one has more kinetic energy.",
        he: "אותה אנרגיה מתוך התנע ⁦p = mv⁩. מבין שני גופים בעלי תנע שווה, לקל יותר יש יותר אנרגיה קינטית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    },
    {
      tex: "E_k = \\tfrac{1}{2}\\,m v^{2} + \\tfrac{1}{2}\\,I \\omega^{2}",
      text: {
        en: "A rolling or spinning body: the motion of its centre plus the rotation about it, with moment of inertia I and angular speed ω.",
        he: "גוף מתגלגל או מסתובב: תנועת המרכז ועוד הסיבוב סביבו, עם מומנט התמד I ומהירות זוויתית ω.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    },
    {
      tex: "E_k = (\\gamma - 1)\\,m c^{2}, \\qquad \\gamma = \\frac{1}{\\sqrt{1 - v^{2}/c^{2}}}",
      text: {
        en: "The exact form from special relativity. At everyday speeds it cannot be told from ½mv².",
        he: "הצורה המדויקת מתורת היחסות הפרטית. במהירויות יומיומיות אי אפשר להבדיל בינה לבין ⁦½mv²⁩.",
      },
      topic: { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
    },
  ],
  table: {
    title: { en: "Kinetic energies from a raindrop to the Earth", he: "אנרגיות קינטיות מטיפת גשם ועד כדור הארץ" },
    intro: {
      en: "Calculated as ½mv². The masses of the walker, the car, the lorry and the tennis ball are typical values. The station's speed follows from its height of 400 km and its orbit of 92 minutes. The Earth's speed is measured from the Sun, all the others from the ground, the Earth's centre or, for DART, the asteroid.",
      he: "חושבו לפי ⁦½mv²⁩. המסות של ההולך, המכונית, המשאית וכדור הטניס הן ערכים אופייניים. מהירות התחנה נובעת מגובהה, ⁦400 km⁩, ומזמן ההקפה, 92 דקות. מהירות כדור הארץ נמדדת מהשמש, וכל השאר מהקרקע, ממרכז כדור הארץ או, עבור ⁦DART⁩, מהאסטרואיד.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Mass", he: "מסה" },
      { en: "Speed", he: "מהירות" },
      { en: "Kinetic energy", he: "אנרגיה קינטית" },
    ],
    rows: [
      [{ en: "A large raindrop, 6 mm across", he: "טיפת גשם גדולה, בקוטר ⁦6 mm⁩" }, "0.11 g", "10 m/s", "0.006 J"],
      [{ en: "A person walking", he: "אדם הולך" }, "70 kg", "1.4 m/s", "69 J"],
      [
        { en: "The fastest serve on the ATP Tour", he: "ההגשה המהירה ביותר בסבב ה־⁦ATP⁩" },
        "58 g",
        "253 km/h",
        "143 J",
      ],
      [{ en: "A car in town", he: "מכונית בעיר" }, "1500 kg", "50 km/h", "1.45 × 10⁵ J"],
      [
        { en: "The same car on an open road", he: "אותה מכונית בדרך פתוחה" },
        "1500 kg",
        "100 km/h",
        "5.79 × 10⁵ J",
      ],
      [{ en: "A loaded lorry", he: "משאית עמוסה" }, "40 t", "80 km/h", "9.9 × 10⁶ J"],
      [
        { en: "The DART spacecraft hitting Dimorphos", he: "החללית ⁦DART⁩ פוגעת בדימורפוס" },
        "579 kg",
        "6.14 km/s",
        "1.1 × 10¹⁰ J",
      ],
      [
        { en: "The International Space Station", he: "תחנת החלל הבינלאומית" },
        "420 t",
        "7.7 km/s",
        "1.2 × 10¹³ J",
      ],
      [
        { en: "The Chelyabinsk asteroid, 2013", he: "האסטרואיד של צ׳ליאבינסק, 2013" },
        { en: "About 11,000 t", he: "בערך ⁦11,000 t⁩" },
        "18.6 km/s",
        { en: "About 1.9 × 10¹⁵ J", he: "בערך ⁦1.9 × 10¹⁵ J⁩" },
      ],
      [
        { en: "The Earth on its way round the Sun", he: "כדור הארץ בדרכו סביב השמש" },
        "5.97 × 10²⁴ kg",
        "29.8 km/s",
        "2.65 × 10³³ J",
      ],
    ],
  },
  timeline: [
    {
      year: "1686",
      title: { en: "Leibniz argues for the square", he: "לייבניץ טוען בעד הריבוע" },
      text: {
        en: "In a short note against Descartes, [[person:gottfried-wilhelm-leibniz|Leibniz]] judges a moving body by the height it can climb. The name *vis viva* follows in 1695.",
        he: "ברשימה קצרה נגד דקארט [[person:gottfried-wilhelm-leibniz|לייבניץ]] שופט גוף נע לפי הגובה שהוא מסוגל לעלות אליו. השם *vis viva* בא ב־1695.",
      },
    },
    {
      year: "1718",
      title: { en: "Poleni's pits in tallow", he: "הגומות של פולני בשומן קשה" },
      text: {
        en: "Giovanni Poleni drops a one-pound and a two-pound ball of equal size into tallow, the light one from twice the height. The pits are equal. Clay and wax give the same result.",
        he: "ג׳ובאני פולני מפיל לתוך שומן קשה כדור של ליברה אחת וכדור של שתי ליברות באותו גודל, את הקל מגובה כפול. הגומות שוות. חימר ושעווה נותנים אותה תוצאה.",
      },
    },
    {
      year: "1722",
      title: { en: "'s Gravesande changes sides", he: "ס׳חרבסנדה עובר צד" },
      text: {
        en: "After his own experiments with clay, Willem 's Gravesande publishes in favour of the square of the speed. He had used mass times speed before.",
        he: "אחרי ניסויים משלו בחימר וילם ס׳חרבסנדה מפרסם מאמר בעד ריבוע המהירות. לפני כן השתמש במסה כפול מהירות.",
      },
    },
    {
      year: "1740",
      title: { en: "Du Châtelet's *Institutions de physique*", he: "*Institutions de physique* של דו שאטלה" },
      text: {
        en: "Her last chapter defends living force and answers Mairan and Jurin, who had argued against it.",
        he: "הפרק האחרון בספרה מגן על הכוח החי ומשיב למראן ולג׳ורין, שטענו נגדו.",
      },
    },
    {
      year: "1807",
      title: { en: "The word *energy*", he: "המילה *אנרגיה*" },
      text: {
        en: "In his printed lectures [[person:thomas-young|Thomas Young]] applies the term *energy* to the mass times the square of the speed.",
        he: "בהרצאותיו המודפסות [[person:thomas-young|תומס יאנג]] נותן את השם *אנרגיה* למסה כפול ריבוע המהירות.",
      },
    },
    {
      year: "1829",
      title: { en: "Coriolis adds the half", he: "קוריוליס מוסיף את החצי" },
      text: {
        en: "[[person:gaspard-gustave-de-coriolis|Gaspard-Gustave de Coriolis]] redefines living force as ½mv², so that it equals the work that produced it, and gives *travail*, work, its technical meaning.",
        he: "[[person:gaspard-gustave-de-coriolis|גספר־גוסטב דה קוריוליס]] מגדיר מחדש את הכוח החי כ־⁦½mv²⁩, כך שהוא שווה לעבודה שיצרה אותו, ונותן ל*travail*, עבודה, את המובן המקצועי שלה.",
      },
    },
    {
      year: "1862",
      title: { en: "*Kinetic* in a popular magazine", he: "*קינטית* בכתב עת פופולרי" },
      text: {
        en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], and Peter Guthrie Tait explain *kinetic energy* to the readers of *Good Words*. They prefer it to the older name, *actual energy*. Histories differ on when Thomson coined it.",
        he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], ופיטר גתרי טייט מסבירים מהי *אנרגיה קינטית* לקוראי *Good Words*. הם מעדיפים את השם הזה על פני הישן, *אנרגיה בפועל*. ההיסטוריונים חלוקים מתי תומסון טבע אותו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is kinetic energy in simple terms?", he: "מהי אנרגיה קינטית במילים פשוטות?" },
      answer: {
        en: "It is the energy of motion. Anything that moves has it, and the amount equals the work needed to get the thing moving, or to stop it.",
        he: "זו האנרגיה של התנועה. לכל דבר שנע יש אותה, והכמות שווה לעבודה שנדרשת כדי להניע אותו, או כדי לעצור אותו.",
      },
    },
    {
      question: {
        en: "What happens to kinetic energy when the speed doubles?",
        he: "מה קורה לאנרגיה הקינטית כשהמהירות מוכפלת?",
      },
      answer: {
        en: "It becomes four times as large, because it depends on the square of the speed. At three times the speed it is nine times as large.",
        he: "היא גדלה פי ארבעה, כי היא תלויה בריבוע המהירות. במהירות גדולה פי שלושה היא גדולה פי תשעה.",
      },
    },
    {
      question: {
        en: "Why is there a ½ in the kinetic energy formula?",
        he: "למה יש ½ בנוסחת האנרגיה הקינטית?",
      },
      answer: {
        en: "Because a body that speeds up steadily from rest moves at half its final speed on average. The force therefore works over half the distance it would cover at full speed, and the work comes out as ½mv².",
        he: "כי גוף שמאיץ בקצב קבוע ממנוחה נע בממוצע בחצי מהמהירות הסופית שלו. הכוח פועל אפוא לאורך חצי מהמרחק שהגוף היה עובר במהירות המלאה, והעבודה יוצאת ⁦½mv²⁩.",
      },
    },
    {
      question: { en: "Can kinetic energy be negative?", he: "האם אנרגיה קינטית יכולה להיות שלילית?" },
      answer: {
        en: "No. Mass is positive and the square of a speed is never negative, so the smallest value is zero, for a body at rest. The *change* in kinetic energy is negative when a body slows down.",
        he: "לא. המסה חיובית וריבוע של מהירות אף פעם לא שלילי, ולכן הערך הקטן ביותר הוא אפס, לגוף במנוחה. ה*שינוי* באנרגיה הקינטית שלילי כשהגוף מאט.",
      },
    },
    {
      question: {
        en: "Does a heavier car need a longer distance to stop?",
        he: "האם מכונית כבדה צריכה מרחק ארוך יותר כדי לעצור?",
      },
      answer: {
        en: "In the simple model, no. It has more kinetic energy, but its tyres also grip harder in the same proportion. Speed, reaction time and the road surface decide. Heavy lorries do need longer.",
        he: "במודל הפשוט, לא. יש לה יותר אנרגיה קינטית, אבל גם האחיזה של הצמיגים שלה חזקה יותר באותו יחס. המהירות, זמן התגובה ופני הכביש הם שקובעים. משאיות כבדות כן צריכות יותר.",
      },
    },
    {
      question: {
        en: "What is the difference between kinetic and potential energy?",
        he: "מה ההבדל בין אנרגיה קינטית לאנרגיה פוטנציאלית?",
      },
      answer: {
        en: "Kinetic energy depends on how fast a body moves. Potential energy depends on its position, such as its height above the ground or how far a spring is stretched.",
        he: "אנרגיה קינטית תלויה במהירות של הגוף. אנרגיה פוטנציאלית תלויה במקום שלו, למשל בגובה מעל הקרקע או במידת המתיחה של קפיץ.",
      },
    },
  ],
  related: [
    "work",
    "potential-energy",
    "momentum",
    "conservation-of-energy",
    "power",
    "elastic-collision",
    "moment-of-inertia",
    "temperature",
  ],
  links: [
    {
      url: "https://archive.org/details/institutionsdeph00duch",
      label: {
        en: "Du Châtelet, Institutions de physique (1740), chapter 21 on the force of bodies, in French",
        he: "דו שאטלה, ⁦Institutions de physique⁩ (1740), פרק 21 על הכוח של גופים, בצרפתית",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://archive.org/details/bim_eighteenth-century_physices-elementa-mathe_gravesande-willem-jakob_1747_1",
      label: {
        en: "'s Gravesande's clay experiments in his own words, in the English edition of 1747 (book II, chapter 3)",
        he: "ניסויי החימר של ס׳חרבסנדה במילותיו, במהדורה האנגלית מ־1747 (ספר 2, פרק 3)",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-103618/",
      label: {
        en: "Desaguliers's reply of 1722, which quotes Poleni's experiment in full",
        he: "תשובתו של דזגולייה מ־1722, שמצטטת במלואו את הניסוי של פולני",
      },
      publisher: "Philosophical Transactions Archive",
    },
    {
      url: "https://physicstoday.aip.org/features/the-vis-viva-dispute-a-controversy-at-the-dawn-of-dynamics",
      label: { en: "The vis viva dispute (George E. Smith)", he: "המחלוקת על הכוח החי (ג׳ורג׳ סמית׳)" },
      publisher: "Physics Today",
    },
    {
      url: "https://arxiv.org/abs/1301.3097",
      label: {
        en: "The perpetual-motion affair that led 's Gravesande to his experiments (Alejandro Jenkins)",
        he: "פרשת תנועת הנצח שהובילה את ס׳חרבסנדה לניסוייו (אלחנדרו ג׳נקינס)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1301.7113",
      label: {
        en: "Work and living force in Daniel Bernoulli, in French (Yannick Fonteneau and Jérôme Viard)",
        he: "עבודה וכוח חי אצל דניאל ברנולי, בצרפתית (יאניק פונטנו וז׳רום ויאר)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://archive.org/details/b33519882_0001",
      label: {
        en: "Thomas Young's lectures on natural philosophy (1807), with his definition of energy",
        he: "הרצאות תומס יאנג על פילוסופיית הטבע (1807), עם ההגדרה שלו לאנרגיה",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://archive.org/details/ducalculdeleffe00corigoog",
      label: {
        en: "Coriolis, Du calcul de l'effet des machines (1829), in French",
        he: "קוריוליס, ⁦Du calcul de l'effet des machines⁩ (1829), בצרפתית",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Coriolis.pdf",
      label: {
        en: "Coriolis, with his definitions of work and living force",
        he: "קוריוליס, עם ההגדרות שלו לעבודה ולכוח חי",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://archive.org/details/sim_good-words-and-sunday-magazine_1862_3",
      label: {
        en: "“Energy” by Thomson and Tait in Good Words, 1862",
        he: "״אנרגיה״ מאת תומסון וטייט ב־⁦Good Words⁩, 1862",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158",
      label: {
        en: "Highway Code, rule 126, with the table of stopping distances",
        he: "קוד הדרכים הבריטי, כלל 126, עם טבלת מרחקי העצירה",
      },
      publisher: "UK Government",
    },
    {
      url: "https://www.gov.uk/guidance/the-highway-code/driving-in-adverse-weather-conditions-226-to-237",
      label: {
        en: "Highway Code, stopping on wet and icy roads",
        he: "קוד הדרכים הבריטי, עצירה בכביש רטוב ועל קרח",
      },
      publisher: "UK Government",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy",
      label: { en: "Kinetic energy and frames of reference", he: "אנרגיה קינטית ומערכות ייחוס" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/5-9-relativistic-energy",
      label: { en: "Relativistic energy", he: "אנרגיה יחסותית" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature",
      label: { en: "Temperature and the motion of molecules", he: "טמפרטורה ותנועת המולקולות" },
      publisher: "OpenStax",
    },
    {
      url: "https://wxguys.ssec.wisc.edu/2018/07/16/raindrop-speed",
      label: { en: "How fast do raindrops fall?", he: "באיזו מהירות נופלות טיפות גשם?" },
      publisher: "University of Wisconsin–Madison",
    },
    {
      url: "https://www.usta.com/en/home/pro/pro-media---news/behind-isner--u-s--wraps-up-davis-cup-win-over-australia.html",
      label: {
        en: "John Isner's serve of 157 mph, 2016",
        he: "ההגשה של ג׳ון איזנר, 157 מייל לשעה, 2016",
      },
      publisher: "USTA",
    },
    {
      url: "https://arxiv.org/abs/2303.02248",
      label: { en: "DART's mass and speed at impact", he: "המסה והמהירות של ⁦DART⁩ בפגיעה" },
      publisher: "arXiv",
    },
    {
      url: "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/",
      label: { en: "International Space Station facts and figures", he: "נתונים על תחנת החלל הבינלאומית" },
      publisher: "NASA",
    },
    {
      url: "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station/Where_is_the_International_Space_Station",
      label: { en: "The station's height and time for one orbit", he: "הגובה של התחנה וזמן ההקפה שלה" },
      publisher: "ESA",
    },
    {
      url: "https://cneos.jpl.nasa.gov/news/fireball_130301.html",
      label: {
        en: "The Chelyabinsk fireball: speed, mass and energy",
        he: "כדור האש של צ׳ליאבינסק: מהירות, מסה ואנרגיה",
      },
      publisher: "NASA JPL",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet", he: "דף נתונים על כדור הארץ" },
      publisher: "NASA",
    },
  ],
};
