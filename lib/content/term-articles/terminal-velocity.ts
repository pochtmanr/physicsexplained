import type { TermArticle } from "./types";

export const terminalVelocity: TermArticle = {
  seo: {
    title: {
      en: "Terminal Velocity: Why Falling Things Stop Speeding Up",
      he: "מהירות סופית: למה גופים נופלים מפסיקים להאיץ",
    },
    description: {
      en: "Terminal velocity is the steady speed of a fall once air drag equals weight. Speeds for skydivers, raindrops and mice, and why heavier bodies fall faster.",
      he: "מהירות סופית היא המהירות הקבועה של נפילה כשגרר האוויר שווה למשקל. מהירויות של צנחנים, טיפות גשם ועכברים, ולמה גופים כבדים נופלים מהר יותר.",
    },
  },
  definition: [
    {
      en: "Terminal velocity is the steady speed a falling object reaches when the [[term:drag|drag]] of the air or liquid around it has grown as large as its weight. The two forces then cancel, so the object keeps falling but no longer speeds up.",
      he: "מהירות סופית היא המהירות הקבועה שגוף נופל מגיע אליה כש[[term:drag|הגרר]] של האוויר או הנוזל שסביבו גדל עד שהוא שווה למשקלו. שני הכוחות מבטלים אז זה את זה, ולכן הגוף ממשיך ליפול אבל כבר לא מאיץ.",
    },
    {
      en: "Drag grows with speed. At the moment of release it is zero, and the object gains speed as in [[term:free-fall|free fall]], almost 10 m/s every second. As it goes faster the air pushes back harder, and each second adds less. For a skydiver lying flat the balance comes at about 200 km/h, or 55 m/s.",
      he: "הגרר גדל עם המהירות. ברגע השחרור הוא אפס, והגוף צובר מהירות כמו ב[[term:free-fall|נפילה חופשית]], כמעט ⁦10 m/s⁩ בכל שנייה. ככל שהוא מהיר יותר האוויר דוחף חזק יותר בחזרה, וכל שנייה מוסיפה פחות. אצל צנחן ששוכב אופקית האיזון מגיע ב־⁦200 km/h⁩ בערך, שהם ⁦55 m/s⁩.",
    },
    {
      en: "It is not one number for all bodies, and not even for one person. Turn head-down and less of you faces the air, so you must fall faster before the drag matches your weight. Typical speeds are then 240 to 290 km/h.",
      he: "זה לא מספר אחד לכל הגופים, ואפילו לא לאדם אחד. כשמתהפכים עם הראש למטה, פחות מהגוף פונה אל האוויר, ולכן צריך ליפול מהר יותר עד שהגרר משתווה למשקל. המהירויות האופייניות הן אז 240 עד ⁦290 km/h⁩.",
    },
    {
      scene: "SkydiverSpeedScene",
      caption: {
        en: "One skydiver, two postures, two terminal speeds. The weight arrow never changes. The drag arrow grows with speed until it is just as long, and there the curve goes flat. Change the mass or the height above sea level and watch the dashed lines move.",
        he: "צנחן אחד, שתי תנוחות, שתי מהירויות סופיות. חץ המשקל לא משתנה אף פעם. חץ הגרר גדל עם המהירות עד שהוא באותו אורך, ושם העקומה משתטחת. שנו את המסה או את הגובה מעל פני הים וראו איך הקווים המקווקווים זזים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How far you must fall to get there", he: "כמה צריך ליפול כדי להגיע לשם" },
      blocks: [
        {
          en: "Strictly, the speed only creeps up on its limit and never quite arrives. So people ask when it is close. For the flat skydiver in the figure, 95% of terminal speed takes about 10 seconds and 340 metres of falling. Reaching 99% takes about 14 seconds and 570 metres.",
          he: "למען הדיוק, המהירות רק מתקרבת לגבול שלה ואף פעם לא ממש מגיעה אליו. לכן שואלים מתי היא קרובה. אצל הצנחן האופקי שבאיור, 95% מהמהירות הסופית דורשים כ־10 שניות ו־340 מטר של נפילה. כדי להגיע ל־99% צריך כ־14 שניות ו־570 מטר.",
        },
        {
          en: "The distance goes with the square of the terminal speed, so slow fallers get there almost at once. A raindrop 2 mm wide is at 95% after less than 6 metres, and a mouse after about 20. A dropped cannonball would need kilometres.",
          he: "המרחק הולך לפי ריבוע המהירות הסופית, ולכן מי שנופל לאט מגיע אליה כמעט מיד. טיפת גשם ברוחב ⁦2 mm⁩ נמצאת ב־95% אחרי פחות מ־6 מטרים, ועכבר אחרי 20 בערך. כדור תותח שנשמט היה צריך קילומטרים.",
        },
        {
          en: "Balanced forces do not mean no forces. At terminal speed the air carries your whole weight, so a skydiver feels pressed against a cushion of wind and not weightless. [[term:newtons-laws-of-motion|Newton's first law]] covers the rest: with no net force, the motion simply goes on as it is.",
          he: "כוחות מאוזנים אינם היעדר כוחות. במהירות הסופית האוויר נושא את כל המשקל שלכם, ולכן צנחן מרגיש לחוץ אל כרית של רוח ולא חסר משקל. את השאר אומר [[term:newtons-laws-of-motion|החוק הראשון של ניוטון]]: כשאין כוח שקול, התנועה פשוט ממשיכה כפי שהיא.",
        },
      ],
    },
    {
      title: {
        en: "Why a heavier body of the same shape falls faster",
        he: "למה גוף כבד יותר באותה צורה נופל מהר יותר",
      },
      blocks: [
        {
          en: "Without air, a heavy ball and a light one fall side by side. With air, take two balls of the same size, one twice as heavy. At any given speed the drag on both is the same, but the heavy one needs twice as much drag to balance its weight. It goes on speeding up until it has it. In fast flow drag grows with the square of the speed, so its terminal speed is √2, or 1.4 times, higher.",
          he: "בלי אוויר, כדור כבד וכדור קל נופלים זה לצד זה. כשיש אוויר, קחו שני כדורים באותו גודל, שאחד מהם כבד פי שניים. בכל מהירות נתונה הגרר על שניהם זהה, אבל הכבד צריך גרר כפול כדי לאזן את משקלו. הוא ממשיך להאיץ עד שהוא מקבל אותו. בזרימה מהירה הגרר גדל עם ריבוע המהירות, ולכן המהירות הסופית שלו גבוהה פי √2, כלומר פי 1.4.",
        },
        {
          en: "Size matters in its own way. Make a body ten times longer, wider and deeper, and its weight grows a thousandfold but the area it shows to the air only a hundredfold. Large things therefore fall faster than small ones of the same shape and material, by the square root of the size.",
          he: "גם הגודל חשוב, בדרכו שלו. הגדילו גוף פי עשרה באורך, ברוחב ובעומק, והמשקל שלו גדל פי אלף, אבל השטח שהוא מפנה אל האוויר רק פי מאה. לכן גופים גדולים נופלים מהר יותר מקטנים באותה צורה ומאותו חומר, לפי השורש הריבועי של הגודל.",
        },
        {
          en: "For very small things the rule is steeper. Around a cloud droplet the air flows smoothly, and drag comes from its stickiness, or [[term:viscosity|viscosity]]. This is the world of [[term:stokes-law|Stokes' law]], where drag grows in step with speed, and a droplet twice as wide falls four times as fast. The [[term:reynolds-number|Reynolds number]] tells which of the two worlds an object is in.",
          he: "אצל גופים זעירים הכלל תלול יותר. סביב טיפה בענן האוויר זורם חלק, והגרר בא מהדביקות שלו, כלומר מה[[term:viscosity|צמיגות]]. זה העולם של [[term:stokes-law|חוק סטוקס]], שבו הגרר גדל יחד עם המהירות, וטיפה רחבה פי שניים נופלת מהר פי ארבעה. [[term:reynolds-number|מספר ריינולדס]] אומר באיזה משני העולמות הגוף נמצא.",
        },
        {
          scene: "TerminalSpeedSizeScene",
          caption: {
            en: "Terminal speed against size, from a cloud droplet to a person. The cyan curve is a ball of water in air. It follows the steep line for tiny balls and the gentle one for large balls. Filled dots are raindrops; open dots are estimates for animals spread flat.",
            he: "מהירות סופית מול גודל, מטיפה בענן ועד אדם. העקומה התכלת היא כדור של מים באוויר. אצל כדורים זעירים היא הולכת לפי הקו התלול, ואצל גדולים לפי הקו המתון. נקודות מלאות הן טיפות גשם, ונקודות ריקות הן הערכות לבעלי חיים שפרושים אופקית.",
          },
        },
        {
          en: "Real raindrops fall a little slower than the curve once they are a few millimetres wide, because the air flattens them. They reach about 9 m/s. Without air, a drop from a cloud 2 km up would arrive at almost 200 m/s.",
          he: "טיפות גשם אמיתיות ברוחב של כמה מילימטרים נופלות מעט לאט יותר מהעקומה, כי האוויר משטח אותן. הן מגיעות ל־⁦9 m/s⁩ בערך. בלי אוויר, טיפה מענן בגובה ⁦2 km⁩ הייתה מגיעה לקרקע בכמעט ⁦200 m/s⁩.",
        },
      ],
    },
    {
      title: { en: "Why a mouse can survive a long fall", he: "למה עכבר יכול לשרוד נפילה ארוכה" },
      blocks: [
        {
          en: "In 1926 the biologist J. B. S. Haldane wrote that you can drop a mouse down a thousand-yard mine shaft and, if the ground is fairly soft, it gets a slight shock and walks away. His point is sound, because the mouse has almost stopped speeding up after some 20 metres. Nobody seems to have measured its terminal speed. Scaling down a flat skydiver gives about 12 m/s, which a fall of 7 or 8 metres without air would also produce.",
          he: "ב־1926 כתב הביולוג ג׳יי בי אס הולדיין שאפשר להפיל עכבר לפיר מכרה של אלף יארד, ואם הקרקע רכה למדי הוא יקבל זעזוע קל וילך לדרכו. הטענה שלו הגיונית, כי אחרי 20 מטר בערך העכבר כמעט מפסיק להאיץ. כנראה איש לא מדד את המהירות הסופית שלו. אם מקטינים צנחן אופקי לגודל של עכבר מקבלים כ־⁦12 m/s⁩, המהירות שמקבלים גם בנפילה של 7 או 8 מטרים בלי אוויר.",
        },
        {
          en: "What has to be absorbed at the bottom is the [[term:kinetic-energy|kinetic energy]]. For each kilogram of body it goes with the square of the speed, so the mouse has about 20 times less to absorb than a person falling flat. That makes survival possible, not certain.",
          he: "מה שצריך להיספג בתחתית הוא [[term:kinetic-energy|האנרגיה הקינטית]]. לכל קילוגרם של גוף היא הולכת לפי ריבוע המהירות, ולכן העכבר צריך לספוג בערך פי 20 פחות מאדם שנופל אופקית. זה הופך הישרדות לאפשרית, לא לוודאית.",
        },
        {
          en: "Cats are the famous case, and the evidence is weaker than the story. A 1987 report on 132 cats that had fallen from buildings is often quoted as showing that those falling from above about six storeys were hurt less. But these were cats brought to a clinic. Cats that died on the pavement were less likely to be counted, which can make high falls look safer than they are. Later studies disagree. In one of 119 cats (2004), the few that fell from the seventh storey or higher had the worse injuries. The largest, of 1,125 cats (2025), also found that injuries depend on height.",
          he: "חתולים הם המקרה המפורסם, והעדויות חלשות מהסיפור. דוח מ־1987 על 132 חתולים שנפלו מבניינים מצוטט לא פעם כהוכחה שמי שנפלו מעל הקומה השישית בערך נפגעו פחות. אבל אלה היו חתולים שהובאו למרפאה. חתולים שמתו על המדרכה נספרו פחות, וזה עלול לגרום לנפילות גבוהות להיראות בטוחות מכפי שהן. מחקרים מאוחרים יותר חלוקים. באחד מהם, על 119 חתולים (2004), הפציעות הקשות יותר היו דווקא אצל המעטים שנפלו מהקומה השביעית ומעלה. גם הגדול ביותר, על 1,125 חתולים (2025), מצא שהפציעות תלויות בגובה.",
        },
      ],
    },
    {
      title: {
        en: "What a parachute changes, and what thin air changes",
        he: "מה מצנח משנה, ומה משנה אוויר דליל",
      },
      blocks: [
        {
          en: "A parachute leaves your weight alone and gives the air far more to push on. The US Army's T-11 is designed to lower a heavy soldier at 5.8 m/s. Going from 54 m/s to that takes about 85 times the drag area. If a canopy opened all at once, the drag would for a moment be about 85 times your weight, so canopies are made to open gradually. The skydiver never moves upwards. On film it only looks so, because the camera goes on falling.",
          he: "מצנח לא משנה את המשקל שלכם, אלא נותן לאוויר הרבה יותר שטח לדחוף. המצנח ⁦T-11⁩ של צבא ארצות הברית מתוכנן להוריד חייל כבד ב־⁦5.8 m/s⁩. כדי לרדת מ־⁦54 m/s⁩ למהירות הזאת צריך שטח גרר גדול פי 85 בערך. אילו החופה הייתה נפתחת בבת אחת, הגרר היה לרגע גדול פי 85 בערך מהמשקל, ולכן חופות בנויות להיפתח בהדרגה. הצנחן אף פעם לא נע למעלה. בסרטים זה רק נראה כך, כי המצלמה ממשיכה ליפול.",
        },
        {
          en: "Thin air does the reverse. At 30 km the air has only 1.5% of its density at sea level, and the flat skydiver's terminal speed would be about eight times higher. On 14 October 2012 Felix Baumgartner jumped from 39 km and reached 1,357.6 km/h, 1.25 times the speed of sound. Then, still without a parachute, he slowed down: the air grew thicker, his terminal speed dropped, and drag became larger than his weight. Near the [[term:mach-number|speed of sound]] drag also rises steeply, so the simple square rule fails there.",
          he: "אוויר דליל עושה את ההפך. בגובה ⁦30 km⁩ צפיפות האוויר היא רק 1.5% מהצפיפות בגובה פני הים, והמהירות הסופית של הצנחן האופקי הייתה גבוהה פי שמונה בערך. ב־14 באוקטובר 2012 קפץ פליקס באומגרטנר מגובה ⁦39 km⁩ והגיע ל־⁦1,357.6 km/h⁩, פי 1.25 ממהירות הקול. אחר כך, עדיין בלי מצנח, הוא האט: האוויר נעשה סמיך יותר, המהירות הסופית שלו ירדה, והגרר נעשה גדול ממשקלו. ליד [[term:mach-number|מהירות הקול]] הגרר גם עולה בתלילות, ולכן כלל הריבוע הפשוט לא עובד שם.",
        },
        {
          en: "Two years later Alan Eustace jumped from 41.4 km and reached about 1,320 km/h. He trailed a small stabilising parachute, so his speed is counted in a separate category. In ordinary air, speed skydivers aim for the highest terminal speed a body allows. Sebastián García of Spain averaged 539.5 km/h over his best three seconds in August 2025.",
          he: "שנתיים אחר כך קפץ אלן יוסטס מגובה ⁦41.4 km⁩ והגיע ל־⁦1,320 km/h⁩ בערך. מאחוריו נגרר מצנח ייצוב קטן, ולכן המהירות שלו נספרת בקטגוריה נפרדת. באוויר רגיל, צנחני מהירות מחפשים את המהירות הסופית הגבוהה ביותר שהגוף מאפשר. סבסטיאן גרסייה מספרד הגיע באוגוסט 2025 לממוצע של ⁦539.5 km/h⁩ בשלוש השניות הטובות ביותר שלו.",
        },
      ],
    },
    {
      title: { en: "From Galileo's argument to St Paul's dome", he: "מהטיעון של גלילאו ועד כיפת סנט פול" },
      blocks: [
        {
          en: "[[person:galileo-galilei|Galileo]] is remembered for saying that all bodies fall alike, but in *Two New Sciences* (1638) he also described terminal velocity. The resistance of the medium grows with the speed, he wrote, until the two balance each other and the motion becomes uniform. He had the idea right, without a formula for the drag.",
          he: "את [[person:galileo-galilei|גלילאו]] זוכרים בזכות הטענה שכל הגופים נופלים באותו אופן, אבל ב*שני מדעים חדשים* (1638) הוא תיאר גם את המהירות הסופית. התנגדות התווך גדלה עם המהירות, כתב, עד שהשתיים מאזנות זו את זו והתנועה נעשית קבועה. הרעיון שלו היה נכון, בלי נוסחה לגרר.",
        },
        {
          en: "[[person:isaac-newton|Newton]] put numbers to it. In June 1710 glass globes were dropped in pairs from the top of St Paul's Cathedral in London, a fall of 220 feet. Those filled with mercury took about 4 seconds. Air-filled ones, 5 inches wide, took about 8. For one of these he worked out the greatest speed it could reach, about 30 feet (9 metres) per second, and predicted a fall of 225 feet in the time it took to fall 220.",
          he: "[[person:isaac-newton|ניוטון]] נתן לזה מספרים. ביוני 1710 הופלו בזוגות כדורי זכוכית מראש קתדרלת סנט פול בלונדון, נפילה של 220 רגל. אלה שמולאו בכספית נפלו כ־4 שניות. אלה שמולאו באוויר, ברוחב 5 אינץ׳, נפלו כ־8. לאחד מהם הוא חישב את המהירות הגדולה ביותר שיוכל להגיע אליה, כ־30 רגל (9 מטרים) לשנייה, וחזה נפילה של 225 רגל בזמן שבו הכדור נפל 220.",
        },
        {
          en: "[[person:george-gabriel-stokes|George Gabriel Stokes]] used terminal velocity in 1850 to explain why clouds stay up. He found that a droplet a thousandth of an inch wide falls only 1.6 inches per second. His figure for the viscosity of air was too low, and the modern answer is about half of that, but the conclusion stands. Sixty years later Robert Millikan timed tiny falling oil drops to find their size and weight, the first step to measuring the [[term:electric-charge|charge]] of the electron.",
          he: "[[person:george-gabriel-stokes|ג׳ורג׳ גבריאל סטוקס]] השתמש ב־1850 במהירות הסופית כדי להסביר למה עננים נשארים למעלה. הוא מצא שטיפה ברוחב אלפית האינץ׳ נופלת רק 1.6 אינץ׳ בשנייה. הערך שלו לצמיגות האוויר היה נמוך מדי, והתשובה של היום היא בערך חצי מזה, אבל המסקנה עומדת. שישים שנה אחר כך מדד רוברט מיליקן את זמן הנפילה של טיפות שמן זעירות כדי למצוא את גודלן ומשקלן, הצעד הראשון במדידת [[term:electric-charge|המטען]] של האלקטרון.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_t = \\sqrt{\\frac{2 m g}{\\rho\\, C_d\\, A}}",
      text: {
        en: "Terminal speed of anything from a large raindrop upwards. Here m is the mass, ρ the density of the air, A the area facing the flow and C_d a number for the shape. Four times the mass gives twice the speed.",
        he: "המהירות הסופית של כל גוף מטיפת גשם גדולה ומעלה. כאן m היא המסה, ρ צפיפות האוויר, A השטח שפונה אל הזרימה ו־⁦C_d⁩ מספר שתלוי בצורה. מסה גדולה פי ארבעה נותנת מהירות כפולה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "v_t = \\frac{(\\rho_s - \\rho)\\, g\\, d^{2}}{18\\, \\eta}",
      text: {
        en: "Terminal speed of a tiny ball of diameter d and density ρₛ in a fluid of density ρ and viscosity η. It holds for droplets in clouds and for fine silt in water, where the Reynolds number is well below 1.",
        he: "המהירות הסופית של כדור זעיר בקוטר d ובצפיפות ⁦ρₛ⁩ בזורם בצפיפות ρ ובצמיגות η. היא נכונה לטיפות בעננים ולסחף דק במים, כשמספר ריינולדס קטן בהרבה מ־1.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    },
    {
      tex: "v(t) = v_t \\tanh\\!\\left(\\frac{g t}{v_t}\\right)",
      text: {
        en: "Speed after a time t of falling from rest, when drag grows with the square of the speed. Early on this is nearly gt; later it levels off at the terminal speed.",
        he: "המהירות אחרי זמן t של נפילה ממנוחה, כשהגרר גדל עם ריבוע המהירות. בהתחלה זה כמעט ⁦gt⁩, ואחר כך היא מתייצבת במהירות הסופית.",
      },
    },
    {
      tex: "h = \\frac{v_t^{2}}{2g}\\, \\ln\\frac{1}{1 - f^{2}}",
      text: {
        en: "How far to fall, under the same drag, to reach a fraction f of the terminal speed. For 95% the logarithm is 2.3, and for 99% it is 3.9.",
        he: "כמה צריך ליפול, באותו גרר, כדי להגיע לחלק f מהמהירות הסופית. ל־95% הלוגריתם הוא 2.3, ול־99% הוא 3.9.",
      },
    },
  ],
  table: {
    title: {
      en: "Terminal speeds from a cloud droplet to a supersonic jump",
      he: "מהירויות סופיות מטיפה בענן ועד קפיצה על־קולית",
    },
    intro: {
      en: "All in air near the ground, except for the skydivers, who fall a few kilometres up, and the jump from the stratosphere.",
      he: "כולן באוויר קרוב לקרקע, חוץ מהצנחנים, שנופלים בגובה של כמה קילומטרים, והקפיצה מהסטרטוספירה.",
    },
    header: [
      { en: "What falls", he: "מה נופל" },
      { en: "m/s", he: "⁦m/s⁩" },
      { en: "km/h", he: "⁦km/h⁩" },
      { en: "Where the number comes from", he: "מאיפה המספר" },
    ],
    rows: [
      [
        { en: "Cloud droplet, 0.02 mm wide", he: "טיפה בענן, ברוחב ⁦0.02 mm⁩" },
        "0.012",
        "0.04",
        { en: "Calculated with Stokes' law", he: "חישוב לפי חוק סטוקס" },
      ],
      [
        { en: "Drizzle drop, 0.5 mm", he: "טיפת טפטוף, ⁦0.5 mm⁩" },
        "2",
        "7",
        { en: "Reported for still air at sea level", he: "ערך מדווח לאוויר שקט בגובה פני הים" },
      ],
      [
        { en: "Soldier under a T-11 parachute", he: "חייל תחת מצנח ⁦T-11⁩" },
        "5.8",
        "21",
        { en: "Design value", he: "ערך התכנון" },
      ],
      [
        { en: "Large raindrop, 5 mm", he: "טיפת גשם גדולה, ⁦5 mm⁩" },
        "9",
        "32",
        { en: "Reported for still air at sea level", he: "ערך מדווח לאוויר שקט בגובה פני הים" },
      ],
      [
        { en: "Mouse, 20 g, spread flat", he: "עכבר, ⁦20 g⁩, פרוש אופקית" },
        { en: "About 12", he: "בערך 12" },
        { en: "About 43", he: "בערך 43" },
        { en: "Estimate, scaled down from a skydiver", he: "הערכה, בהקטנה של צנחן" },
      ],
      [
        { en: "Skydiver, belly-down", he: "צנחן, בטן למטה" },
        { en: "About 55", he: "בערך 55" },
        { en: "About 200", he: "בערך 200" },
        { en: "Typical", he: "אופייני" },
      ],
      [
        { en: "Skydiver, head-down", he: "צנחן, ראש למטה" },
        { en: "67 to 81", he: "67 עד 81" },
        { en: "240 to 290", he: "240 עד 290" },
        { en: "Typical", he: "אופייני" },
      ],
      [
        { en: "Speed skydiving record, August 2025", he: "שיא צניחת מהירות, אוגוסט 2025" },
        "149.9",
        "539.5",
        {
          en: "Average over the best 3 seconds, Sebastián García",
          he: "ממוצע ב־3 השניות הטובות ביותר, סבסטיאן גרסייה",
        },
      ],
      [
        { en: "Felix Baumgartner, from 39 km", he: "פליקס באומגרטנר, מגובה ⁦39 km⁩" },
        "377",
        "1,357.6",
        {
          en: "Highest speed of the 2012 jump, in very thin air",
          he: "המהירות הגבוהה ביותר בקפיצה מ־2012, באוויר דליל מאוד",
        },
      ],
    ],
  },
  timeline: [
    {
      year: "1638",
      title: { en: "Galileo describes the balance", he: "גלילאו מתאר את האיזון" },
      text: {
        en: "*Two New Sciences* argues that resistance grows with speed until a falling body moves uniformly.",
        he: "*שני מדעים חדשים* טוען שההתנגדות גדלה עם המהירות, עד שגוף נופל נע במהירות קבועה.",
      },
    },
    {
      year: "1710",
      title: { en: "Glass globes in St Paul's", he: "כדורי זכוכית בסנט פול" },
      text: {
        en: "Globes dropped from 220 feet give [[person:isaac-newton|Newton]] fall times to test his theory of resistance. He prints them in the *Principia*.",
        he: "כדורים שהופלו מגובה 220 רגל נותנים ל[[person:isaac-newton|ניוטון]] זמני נפילה לבדיקת תורת ההתנגדות שלו. הוא מדפיס אותם ב*פרינקיפיה*.",
      },
    },
    {
      year: "1719",
      title: { en: "Desaguliers drops balls and bladders", he: "דזגולייה מפיל כדורים ושלפוחיות" },
      text: {
        en: "From the lantern of the same dome, 272 feet up, John Desaguliers finds that lead balls need about 4½ seconds and pasteboard ones 6½.",
        he: "מפנס הכיפה של אותה קתדרלה, בגובה 272 רגל, ג׳ון דזגולייה מוצא שכדורי עופרת צריכים 4½ שניות בערך וכדורי קרטון 6½.",
      },
    },
    {
      year: "1850",
      title: { en: "Stokes explains floating clouds", he: "סטוקס מסביר איך עננים מרחפים" },
      text: {
        en: "[[person:george-gabriel-stokes|Stokes]] reads his paper on fluid friction in Cambridge in December. It calculates the terminal velocity of a droplet from the viscosity of air.",
        he: "[[person:george-gabriel-stokes|סטוקס]] מציג בקיימברידג׳ בדצמבר את מאמרו על חיכוך בזורמים. המאמר מחשב את המהירות הסופית של טיפה מתוך צמיגות האוויר.",
      },
    },
    {
      year: { en: "1909 to 1913", he: "1909 עד 1913" },
      title: { en: "Millikan's oil drops", he: "טיפות השמן של מיליקן" },
      text: {
        en: "Robert Millikan and his student Harvey Fletcher find the weight of oil droplets from their falling speed, and from that the charge they carry.",
        he: "רוברט מיליקן והסטודנט שלו הארווי פלטשר מוצאים את משקלן של טיפות שמן ממהירות הנפילה שלהן, ומתוכו את המטען שהן נושאות.",
      },
    },
    {
      year: "1949",
      title: { en: "Raindrops measured", he: "מודדים טיפות גשם" },
      text: {
        en: "Ross Gunn and Gilbert Kinzer measure how fast water drops of different sizes fall in still air. Their results are still used to check instruments today.",
        he: "רוס גאן וגילברט קינזר מודדים כמה מהר טיפות מים בגדלים שונים נופלות באוויר שקט. עד היום משתמשים בתוצאות שלהם כדי לבדוק מכשירים.",
      },
    },
    {
      year: "2012",
      title: { en: "Faster than sound without an engine", he: "מהר מהקול בלי מנוע" },
      text: {
        en: "Felix Baumgartner jumps from a balloon over New Mexico and reaches 1,357.6 km/h in free fall.",
        he: "פליקס באומגרטנר קופץ מבלון מעל ניו מקסיקו ומגיע ל־⁦1,357.6 km/h⁩ בנפילה חופשית.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the terminal velocity of a human?", he: "מהי המהירות הסופית של אדם?" },
      answer: {
        en: "About 200 km/h (55 m/s, 120 mph) lying flat, and 240 to 290 km/h head-down. It depends on mass, posture, clothing and the density of the air. Trained speed skydivers exceed 500 km/h.",
        he: "בערך ⁦200 km/h⁩ (⁦55 m/s⁩) בתנוחה אופקית, ו־240 עד ⁦290 km/h⁩ עם הראש למטה. היא תלויה במסה, בתנוחה, בבגדים ובצפיפות האוויר. צנחני מהירות מאומנים עוברים את ⁦500 km/h⁩.",
      },
    },
    {
      question: {
        en: "How long does it take to reach terminal velocity?",
        he: "כמה זמן לוקח להגיע למהירות הסופית?",
      },
      answer: {
        en: "A skydiver lying flat is at 95% of it after about 10 seconds and 340 metres. Raindrops need a few metres, and a cloud droplet far less than a millimetre.",
        he: "צנחן בתנוחה אופקית מגיע ל־95% ממנה אחרי 10 שניות ו־340 מטר בערך. טיפות גשם צריכות כמה מטרים, וטיפה בענן הרבה פחות ממילימטר.",
      },
    },
    {
      question: {
        en: "Do heavier objects have a higher terminal velocity?",
        he: "האם לגופים כבדים יש מהירות סופית גבוהה יותר?",
      },
      answer: {
        en: "Yes, if size and shape are the same. The heavier one needs more drag to balance its weight, and so more speed. A heavy object with a large area, such as a person under a parachute, can still fall slowly.",
        he: "כן, אם הגודל והצורה זהים. הכבד צריך יותר גרר כדי לאזן את משקלו, ולכן יותר מהירות. גוף כבד עם שטח גדול, כמו אדם תחת מצנח, עדיין יכול ליפול לאט.",
      },
    },
    {
      question: { en: "Is there a terminal velocity in a vacuum?", he: "האם יש מהירות סופית בריק?" },
      answer: {
        en: "No. Without air there is no drag to balance the weight, so a falling body keeps gaining speed until it hits something.",
        he: "לא. בלי אוויר אין גרר שיאזן את המשקל, ולכן גוף נופל ממשיך לצבור מהירות עד שהוא פוגע במשהו.",
      },
    },
    {
      question: {
        en: "Can anything fall faster than its terminal velocity?",
        he: "האם גוף יכול ליפול מהר יותר מהמהירות הסופית שלו?",
      },
      answer: {
        en: "Yes, for a while. A body thrown downwards too fast, or one falling into thicker air, feels more drag than weight and slows down to its terminal speed. An object thrown sideways follows a curve, the subject of [[term:projectile-motion|projectile motion]].",
        he: "כן, לזמן מה. גוף שנזרק למטה מהר מדי, או שנופל אל אוויר סמיך יותר, מרגיש גרר גדול ממשקלו ומאט עד המהירות הסופית. גוף שנזרק הצידה נע בעקומה, וזה הנושא של [[term:projectile-motion|תנועת קליע]].",
      },
    },
  ],
  related: [
    "drag",
    "free-fall",
    "stokes-law",
    "reynolds-number",
    "viscosity",
    "acceleration",
    "projectile-motion",
    "mach-number",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Speed_skydiving",
      label: {
        en: "Speed skydiving: typical speeds by posture, and the 2025 record",
        he: "צניחת מהירות: מהירויות אופייניות לפי תנוחה, והשיא מ־2025",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicstoday.aip.org/quick-study/dynamics-of-a-skydivers-epic-free-fall",
      label: {
        en: "Dynamics of a skydiver's epic free fall: Baumgartner's jump analysed",
        he: "הדינמיקה של נפילה חופשית יוצאת דופן: ניתוח הקפיצה של באומגרטנר",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/107936-fastest-speed-in-freefall",
      label: { en: "Fastest speed in freefall", he: "המהירות הגבוהה ביותר בנפילה חופשית" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://en.wikipedia.org/wiki/Alan_Eustace",
      label: { en: "Alan Eustace and the jump from 41.4 km", he: "אלן יוסטס והקפיצה מגובה ⁦41.4 km⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.engineeringtoolbox.com/standard-atmosphere-d_604.html",
      label: {
        en: "Density of the air by height, US Standard Atmosphere",
        he: "צפיפות האוויר לפי גובה, האטמוספירה התקנית של ארצות הברית",
      },
      publisher: "Engineering ToolBox",
    },
    {
      url: "https://en.wikipedia.org/wiki/T-11_parachute",
      label: { en: "The T-11 parachute and its rate of descent", he: "המצנח ⁦T-11⁩ וקצב הירידה שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Slider_(parachuting)",
      label: {
        en: "The slider, which makes a canopy open gradually",
        he: "המחליק, שגורם לחופה להיפתח בהדרגה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rain",
      label: {
        en: "Rain, with the speeds of small and large drops",
        he: "גשם, עם המהירויות של טיפות קטנות וגדולות",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Drop_(liquid)",
      label: {
        en: "Drops, with the distance they need to reach terminal speed",
        he: "טיפות, עם המרחק שהן צריכות כדי להגיע למהירות הסופית",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://amt.copernicus.org/articles/9/1755/2016/amt-9-1755-2016.pdf",
      label: {
        en: "Raindrop fall speeds compared with Gunn and Kinzer's measurements",
        he: "מהירויות נפילה של טיפות גשם בהשוואה למדידות של גאן וקינזר",
      },
      publisher: "Atmospheric Measurement Techniques",
    },
    {
      url: "https://www.cs.utexas.edu/~witchel/380L/papers/right-size.html",
      label: {
        en: "On Being the Right Size, by J. B. S. Haldane",
        he: "על הגודל הנכון, מאת ג׳יי בי אס הולדיין",
      },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://www.scienceabc.com/nature/animals/why-small-animals-survive-falls-that-kill-big-ones",
      label: {
        en: "Why small animals survive falls, with an estimate for the mouse",
        he: "למה בעלי חיים קטנים שורדים נפילות, עם הערכה לעכבר",
      },
      publisher: "ScienceABC",
    },
    {
      url: "https://en.wikipedia.org/wiki/High-rise_syndrome",
      label: {
        en: "Falling cats: the 1987 claim and the cats that were not counted",
        he: "חתולים נופלים: הטענה מ־1987 והחתולים שלא נספרו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10822212/",
      label: {
        en: "Feline high-rise syndrome: 119 cases (2004)",
        he: "תסמונת הנפילה מגובה בחתולים: 119 מקרים (2004)",
      },
      publisher: "PubMed Central",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12126627/",
      label: {
        en: "High-rise syndrome in 1,125 cats: injuries and survival (2025)",
        he: "תסמונת הנפילה מגובה ב־1,125 חתולים: פציעות והישרדות (2025)",
      },
      publisher: "PubMed Central",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_061to108.html",
      label: {
        en: "Galileo, Two New Sciences, First Day: falling through a medium",
        he: "גלילאו, שני מדעים חדשים, היום הראשון: נפילה דרך תווך",
      },
      publisher: "University of Virginia",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookII-VII",
      label: {
        en: "Newton, Principia, Book II, Section VII: the St Paul's experiments",
        he: "ניוטון, הפרינקיפיה, ספר 2, חלק 7: הניסויים בסנט פול",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-103362/",
      label: { en: "Desaguliers' report of his 1719 experiments", he: "הדוח של דזגולייה על ניסוייו מ־1719" },
      publisher: "Philosophical Transactions Archive",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.60635/stokes1851.pdf",
      label: {
        en: "Stokes' paper on the internal friction of fluids, with the cloud droplet",
        he: "מאמרו של סטוקס על החיכוך הפנימי בזורמים, עם הטיפה בענן",
      },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://en.wikipedia.org/wiki/Oil_drop_experiment",
      label: { en: "The oil drop experiment", he: "ניסוי טיפות השמן" },
      publisher: "Wikipedia",
    },
  ],
};
