import type { TermArticle } from "./types";

export const escapeVelocity: TermArticle = {
  seo: {
    title: {
      en: "Escape Velocity: Why 11.2 km/s, and What It Really Means",
      he: "מהירות המילוט: למה ⁦11.2 km/s⁩, ומה זה באמת אומר",
    },
    description: {
      en: "Escape velocity is the speed that lets you coast away for good: 11.2 km/s from Earth. Why rockets need not reach it, and values for planets and asteroids.",
      he: "מהירות המילוט היא המהירות שמאפשרת להתרחק לתמיד בלי מנוע: ⁦11.2 km/s⁩ מכדור הארץ. למה רקטות לא חייבות להגיע אליה, וערכים לכוכבי לכת ולאסטרואידים.",
    },
  },
  definition: [
    {
      en: "Escape velocity is the lowest speed at which something can be thrown from a planet, or any other body, and never fall back, with no engine to help it on the way. From the surface of the Earth it is 11.2 km/s, about 40,000 km/h.",
      he: "מהירות המילוט היא המהירות הנמוכה ביותר שבה אפשר לזרוק משהו מכוכב לכת, או מכל גוף אחר, כך שלא ייפול בחזרה לעולם, בלי מנוע שיעזור לו בדרך. מפני כדור הארץ היא ⁦11.2 km/s⁩, שהם ⁦40,000 km/h⁩ בערך.",
    },
    {
      en: "Gravity never stops pulling, however far away you are. But it fades quickly with distance, and so it can only take away a limited amount of speed. Start with less than that and you stop somewhere, turn round and come back. Start with exactly that much and you keep slowing down without ever quite stopping. Start with more and you have some speed left for the rest of the journey.",
      he: "הכבידה לא מפסיקה למשוך, רחוק ככל שתהיו. אבל היא נחלשת מהר עם המרחק, ולכן היא יכולה לקחת רק כמות מוגבלת של מהירות. התחילו עם פחות מזה, ותיעצרו במקום כלשהו, תסתובבו ותחזרו. התחילו בדיוק עם זה, ותמשיכו להאט בלי להיעצר לגמרי אף פעם. התחילו עם יותר, ותישאר לכם מהירות להמשך הדרך.",
    },
    {
      en: "Strictly it is a speed and not a velocity, because the direction does not matter. The usual figure also ignores the air, and it treats the planet as if nothing else were near.",
      he: "חשוב רק הגודל של המהירות, כי הכיוון לא משנה. המספר המקובל גם מתעלם מהאוויר, ומתייחס לכוכב הלכת כאילו אין שום דבר אחר בסביבה.",
    },
    {
      scene: "EscapeLaunchScene",
      caption: {
        en: "Straight up from five worlds, below and above escape speed. The dashed curve is a launch at exactly the escape speed. At 90% of it, the object leaves the Earth at 10.07 km/s, climbs 27,200 km and is back within six hours. At 100% it never returns. Heights are in radii of the body you choose.",
        he: "ישר למעלה מחמישה עולמות, מתחת למהירות המילוט ומעליה. העקומה המקווקוות היא שיגור בדיוק במהירות המילוט. ב־90% ממנה הגוף עוזב את כדור הארץ ב־⁦10.07 km/s⁩, מטפס ⁦27,200 km⁩ וחוזר בתוך שש שעות. ב־100% הוא לא חוזר לעולם. הגבהים נמדדים ברדיוסים של הגוף שבחרתם.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where 11.2 km/s comes from", he: "מאיפה באים ⁦11.2 km/s⁩" },
      blocks: [
        {
          en: "Think of it as a bill for energy. To lift one kilogram from the ground to somewhere infinitely far away takes 62.6 million joules, about 17 kilowatt-hours. The bill is finite because the pull obeys an [[term:inverse-square-law|inverse-square law]]: each further kilometre costs less than the one before. The [[term:potential-energy|potential energy]] of the kilogram on the ground is minus that amount.",
          he: "חשבו על זה כעל חשבון אנרגיה. כדי להרים קילוגרם אחד מהקרקע למקום רחוק אינסוף דרושים 62.6 מיליון ג׳אול, שהם 17 קילוואט־שעה בערך. החשבון סופי כי המשיכה מצייתת [[term:inverse-square-law|לחוק הריבוע ההפוך]]: כל קילומטר נוסף עולה פחות מקודמו. [[term:potential-energy|האנרגיה הפוטנציאלית]] של הקילוגרם על הקרקע היא מינוס הכמות הזאת.",
        },
        {
          en: "If you want to pay everything at the start, as [[term:kinetic-energy|kinetic energy]], the kilogram needs a speed whose $\\tfrac{1}{2}v^2$ is 62.6 million. That speed is 11.2 km/s. A heavier load needs more energy, but it also has more energy at the same speed, and the two grow in step. So the mass of the traveller drops out, and a pebble and a spacecraft have the same escape speed.",
          he: "אם רוצים לשלם הכול בהתחלה, כ[[term:kinetic-energy|אנרגיה קינטית]], הקילוגרם צריך מהירות שבה $\\tfrac{1}{2}v^2$ הוא 62.6 מיליון. המהירות הזאת היא ⁦11.2 km/s⁩. מטען כבד יותר צריך יותר אנרגיה, אבל יש לו גם יותר אנרגיה באותה מהירות, ושתיהן גדלות יחד. לכן מסת הנוסע מצטמצמת, ולחלוק נחל ולחללית יש אותה מהירות מילוט.",
        },
        { heading: { en: "Does the direction matter?", he: "האם הכיוון משנה?" } },
        {
          en: "No, as long as the path does not run into the ground. Energy has no direction, so a shot fired level at 11.2 km/s leaves just as surely as one fired straight up. The path is different: a parabola that swings away instead of a straight line.",
          he: "לא, כל עוד המסלול לא פוגע בקרקע. לאנרגיה אין כיוון, ולכן פגז שנורה אופקית ב־⁦11.2 km/s⁩ עוזב בדיוק כמו פגז שנורה ישר למעלה. המסלול שונה: פרבולה שמתרחקת בקשת במקום קו ישר.",
        },
        {
          en: "What does help is the turning of the Earth. At the equator the ground already moves east at 0.46 km/s. Fire towards the east and you need about 10.7 km/s relative to the ground, towards the west about 11.6. This is one reason why launch sites lie near the equator and rockets head east.",
          he: "מה שכן עוזר הוא סיבוב כדור הארץ. בקו המשווה הקרקע כבר נעה מזרחה ב־⁦0.46 km/s⁩. לירי מזרחה דרושים ⁦10.7 km/s⁩ בערך ביחס לקרקע, ומערבה 11.6 בערך. זו אחת הסיבות שאתרי שיגור נמצאים קרוב לקו המשווה ורקטות פונות מזרחה.",
        },
        { heading: { en: "Escape speed and orbit speed", he: "מהירות מילוט ומהירות הקפה" } },
        {
          en: "At any distance, the escape speed is √2, or 1.41, times the speed of a circular orbit there. Close to the Earth that means 7.9 km/s to stay up and 11.2 to leave. In energy the step is simple: escaping costs exactly twice as much kinetic energy as circling. The [[term:vis-viva|vis-viva equation]] covers everything in between, and the [[/classical-mechanics/energy-in-orbit|topic on energy in orbit]] derives both speeds.",
          he: "בכל מרחק, מהירות המילוט היא פי √2, שהם 1.41, ממהירות המסלול המעגלי באותו מקום. קרוב לכדור הארץ פירוש הדבר ⁦7.9 km/s⁩ כדי להישאר למעלה ו־11.2 כדי לעזוב. באנרגיה הצעד פשוט: מילוט עולה בדיוק פי שניים באנרגיה קינטית מהקפה. [[term:vis-viva|משוואת ויס ויוה]] מכסה את כל מה שביניהן, ו[[/classical-mechanics/energy-in-orbit|הנושא על אנרגיה במסלול]] מפתח את שתי המהירויות.",
        },
      ],
    },
    {
      title: { en: "Do rockets have to reach it?", he: "האם רקטות חייבות להגיע אליה?" },
      blocks: [
        {
          en: "Not 11.2 km/s, and not on the ground. That number is for something that is thrown and then left alone. A rocket carries its engine along. If it had enough fuel it could climb away at the speed of a bicycle, with the engine holding it up against gravity all the way.",
          he: "לא ל־⁦11.2 km/s⁩, ולא על הקרקע. המספר הזה מיועד לדבר שנזרק ואחר כך עוזבים אותו לנפשו. רקטה לוקחת את המנוע איתה. אילו היה לה מספיק דלק, היא הייתה יכולה לטפס ולהתרחק במהירות של אופניים, כשהמנוע מחזיק אותה כנגד הכבידה כל הדרך.",
        },
        {
          en: "It would still end up above escape speed, because the escape speed itself falls with distance. At the height of the Space Station it is 10.85 km/s. At the distance of the Moon it is 1.44. A rocket that climbed at a steady 5 km/s would pass the limit 25,000 km up, and from there it could switch off its engine and never come back.",
          he: "גם אז היא הייתה עוברת בסוף את מהירות המילוט, כי מהירות המילוט עצמה יורדת עם המרחק. בגובה של תחנת החלל היא ⁦10.85 km/s⁩. במרחק של הירח היא 1.44. רקטה שמטפסת ב־⁦5 km/s⁩ קבועים הייתה עוברת את הגבול בגובה ⁦25,000 km⁩ בערך, ומשם הייתה יכולה לכבות את המנוע ולא לחזור לעולם.",
        },
        {
          scene: "EscapeHeightScene",
          caption: {
            en: "The farther out you are, the less speed you need to leave. The amber curve is the escape speed at each distance from the centre of the Earth, and the dashed one is the speed of a circular orbit. Choose a height and a speed. The cyan line shows how the object coasts straight up from there.",
            he: "ככל שאתם רחוקים יותר, צריך פחות מהירות כדי לעזוב. העקומה הענברית היא מהירות המילוט בכל מרחק ממרכז כדור הארץ, והמקווקוות היא מהירות המסלול המעגלי. בחרו גובה ומהירות. הקו התכלת מראה איך הגוף ממשיך משם ישר למעלה בלי מנוע.",
          },
        },
        {
          en: "Nobody climbs slowly, though. An engine that only holds the rocket up burns fuel and gains nothing, and the [[term:rocket-equation|rocket equation]] makes every extra kilogram of fuel expensive. Real rockets first rise out of the thick air, then turn and gain nearly all their speed sideways, above the atmosphere. Many go into a low orbit, at about 7.8 km/s, and add the last 3.2 km/s there.",
          he: "אבל איש לא מטפס לאט. מנוע שרק מחזיק את הרקטה באוויר שורף דלק ולא מרוויח כלום, ו[[term:rocket-equation|משוואת הרקטה]] מייקרת כל קילוגרם נוסף של דלק. רקטות אמיתיות קודם יוצאות מהאוויר הצפוף, ואז פונות וצוברות כמעט את כל מהירותן הצידה, מעל האטמוספרה. רבות נכנסות למסלול נמוך, ב־⁦7.8 km/s⁩ בערך, ומוסיפות שם את ⁦3.2 km/s⁩ האחרונים.",
        },
        {
          heading: {
            en: "Do you need escape velocity to reach the Moon?",
            he: "האם צריך את מהירות המילוט כדי להגיע לירח?",
          },
        },
        {
          en: "Very nearly, but no. The Moon is far away, not infinitely far. From 200 km up, escape takes 11.01 km/s, and a path that just touches the Moon's distance takes 10.92. A craft sent out at that speed has not escaped from the Earth. Without the Moon it would come back.",
          he: "כמעט, אבל לא. הירח רחוק, לא רחוק אינסוף. מגובה ⁦200 km⁩ המילוט דורש ⁦11.01 km/s⁩, ומסלול שרק מגיע למרחק של הירח דורש 10.92. חללית שנשלחה במהירות כזאת לא נמלטה מכדור הארץ. בלי הירח היא הייתה חוזרת.",
        },
      ],
    },
    {
      title: { en: "Leaving the Sun behind", he: "להשאיר את השמש מאחור" },
      blocks: [
        {
          en: "Something that has escaped from the Earth has not left the solar system. It is still held by the Sun, and from the Earth's distance it takes 42.1 km/s to escape from that. Luckily we start with a good part of it. The Earth carries everything on it round the Sun at 29.8 km/s, so a probe that leaves in the direction of that motion needs only 12.3 km/s more.",
          he: "דבר שנמלט מכדור הארץ עוד לא עזב את מערכת השמש. השמש עדיין מחזיקה אותו, ומהמרחק של כדור הארץ דרושים ⁦42.1 km/s⁩ כדי להימלט ממנה. למזלנו אנחנו מתחילים עם חלק ניכר מזה. כדור הארץ נושא את כל מה שעליו סביב השמש ב־⁦29.8 km/s⁩, ולכן חללית שיוצאת בכיוון התנועה הזאת צריכה רק עוד ⁦12.3 km/s⁩.",
        },
        {
          en: "It has to climb away from the Earth too. The two speeds do not add up, because it is energies that add: $\\sqrt{11.2^2 + 12.3^2}$ gives 16.6 km/s from the ground. Launched the wrong way round, against the Earth's motion, the probe would need more than 72.",
          he: "היא צריכה גם לטפס ולהתרחק מכדור הארץ. שתי המהירויות לא מצטרפות, כי האנרגיות הן שמצטרפות: $\\sqrt{11.2^2 + 12.3^2}$ נותן ⁦16.6 km/s⁩ מהקרקע. בשיגור בכיוון ההפוך, נגד תנועת כדור הארץ, החללית הייתה צריכה יותר מ־72.",
        },
        {
          en: "The fastest departure so far was that of New Horizons, the probe sent to Pluto in January 2006, at about 16 km/s relative to the Earth. That was enough, because the engines stopped high above the ground, where a little less will do, and in January the Earth is nearest the Sun and runs a little faster than average. Pioneer 10 and 11 and the two Voyagers are also on their way out. They left the Earth more slowly and got the missing speed from [[term:gravity-assist|flybys of Jupiter]]. That is why Voyager 1, at 16.9 km/s, is the fastest of the five today, and New Horizons, at 13.5, is not.",
          he: "היציאה המהירה ביותר עד היום הייתה של ניו הורייזונס, החללית שנשלחה לפלוטו בינואר 2006, ב־⁦16 km/s⁩ בערך ביחס לכדור הארץ. זה הספיק, כי המנועים כבו גבוה מעל הקרקע, במקום שמספיק בו קצת פחות, ובינואר כדור הארץ הכי קרוב לשמש ונע קצת יותר מהר מהממוצע. גם פיוניר 10 ו־11 ושתי חלליות וויאג׳ר בדרכן החוצה. הן עזבו את כדור הארץ לאט יותר וקיבלו את המהירות החסרה [[term:gravity-assist|ממעבר ליד צדק]]. לכן וויאג׳ר 1, ב־⁦16.9 km/s⁩, היא היום המהירה מבין החמש, וניו הורייזונס, ב־13.5, לא.",
        },
        {
          en: "High speed alone is not escape. In December 2024 the Parker Solar Probe passed the Sun at 191 km/s, the fastest any craft has ever moved. At that distance, escape takes about 196 km/s. The probe is in a closed orbit and keeps coming back.",
          he: "מהירות גבוהה לבדה אינה מילוט. בדצמבר 2024 חלפה החללית פארקר ליד השמש ב־⁦191 km/s⁩, המהירות הגבוהה ביותר שאליה הגיעה חללית אי פעם. במרחק הזה המילוט דורש ⁦196 km/s⁩ בערך. החללית נמצאת במסלול סגור וחוזרת שוב ושוב.",
        },
      ],
    },
    {
      title: {
        en: "Why the Moon has no air and Jupiter kept its hydrogen",
        he: "למה לירח אין אוויר וצדק שמר על המימן שלו",
      },
      blocks: [
        {
          en: "Molecules of gas are small projectiles. In the thin top of an atmosphere one of them can fly off without hitting another, and if it is faster than the escape speed it is gone. How fast molecules move depends on the temperature and on their mass: [[term:rms-speed|light ones are faster]]. And the speeds [[term:maxwell-boltzmann-distribution|are spread out]], so a few molecules always move several times faster than the average.",
          he: "מולקולות גז הן קליעים קטנים. בקצה הדליל של אטמוספרה מולקולה יכולה לעוף החוצה בלי לפגוע באחרת, ואם היא מהירה ממהירות המילוט, היא איננה. כמה מהר מולקולות נעות תלוי בטמפרטורה ובמסה שלהן: [[term:rms-speed|הקלות מהירות יותר]]. והמהירויות [[term:maxwell-boltzmann-distribution|מפוזרות]], ולכן תמיד יש מעט מולקולות שנעות פי כמה מהר מהממוצע.",
        },
        {
          en: "So a gas can leak away even if its average speed is far below the limit. A common rule of thumb says that this matters once the average is more than about a sixth of the escape speed. High above the Earth, where it is about 1000 K, hydrogen atoms average 5 km/s, nearly half of the 10.8 needed there. Nitrogen and oxygen are far slower, and stay. On the Moon a sixth of the escape speed is 0.40 km/s, and at its average temperature even nitrogen molecules are a little faster than that. Jupiter's limit is so high that not even hydrogen gets away.",
          he: "לכן גז יכול לדלוף גם כשהמהירות הממוצעת שלו רחוקה מתחת לגבול. לפי כלל אצבע נפוץ, זה נעשה חשוב כשהממוצע עובר שישית בערך ממהירות המילוט. גבוה מעל כדור הארץ, במקום שבו הטמפרטורה ⁦1000 K⁩ בערך, אטומי מימן נעים בממוצע ב־⁦5 km/s⁩, כמעט חצי מ־10.8 שדרושים שם. חנקן וחמצן איטיים בהרבה, ונשארים. על הירח שישית ממהירות המילוט היא ⁦0.40 km/s⁩, ובטמפרטורה הממוצעת שלו אפילו מולקולות חנקן מהירות מזה במקצת. הגבול של צדק גבוה כל כך שגם מימן לא בורח.",
        },
        {
          en: "This is only one of several leaks, and often not the largest. The Earth loses about 3 kg of hydrogen every second, and the fast molecules in the tail account for roughly 30% of it. Most of the rest leaves as charged particles or after collisions with them. Mars, which has no global magnetic field, has lost most of its air to the solar wind and to chemistry high up, and big impacts can blast air away in one blow. Temperature counts as well. Titan has nearly the same escape speed as the Moon, 2.6 km/s, yet its air is thicker than ours. It lies far from the Sun, at −180 °C.",
          he: "זו רק אחת מכמה דליפות, ולעיתים קרובות לא הגדולה ביותר. כדור הארץ מאבד ⁦3 kg⁩ מימן בערך בכל שנייה, והמולקולות המהירות שבזנב אחראיות ל־30% מזה בערך. רוב השאר עוזב כחלקיקים טעונים או אחרי התנגשות בהם. מאדים, שאין לו שדה מגנטי כולל, איבד את רוב האוויר שלו לרוח השמש ולכימיה בגובה רב, ופגיעות גדולות יכולות להעיף אוויר במכה אחת. גם הטמפרטורה חשובה. לטיטאן יש כמעט אותה מהירות מילוט כמו לירח, ⁦2.6 km/s⁩, ובכל זאת האוויר שלו צפוף משלנו. הוא רחוק מהשמש, ב־⁦−180 °C⁩.",
        },
      ],
    },
    {
      title: { en: "Could you jump off an asteroid?", he: "האם אפשר לקפוץ מאסטרואיד?" },
      blocks: [
        {
          en: "Off a small one, yes. A jump that lifts you half a metre on the Earth starts at 3.1 m/s. Bennu, the 490 m asteroid from which a NASA probe brought back samples in 2023, has an escape speed of about 0.2 m/s. Standing up briskly would be enough. Because Bennu spins, loose grains on its surface need more than 20 cm/s to leave from near the poles and only about 10 cm/s from the equator.",
          he: "מאחד קטן, כן. קפיצה שמרימה אתכם חצי מטר על כדור הארץ מתחילה ב־⁦3.1 m/s⁩. לבנו, האסטרואיד ברוחב ⁦490 m⁩ שממנו הביאה חללית של נאס״א דגימות ב־2023, יש מהירות מילוט של ⁦0.2 m/s⁩ בערך. מספיק לקום בזריזות. מכיוון שבנו מסתובב, גרגרים חופשיים על פניו צריכים יותר מ־⁦20 cm/s⁩ כדי לעזוב ליד הקטבים ורק ⁦10 cm/s⁩ בערך מקו המשווה.",
        },
        {
          en: "Deimos, the smaller moon of Mars, is out of reach for most of us. Its escape speed is 5.6 m/s. The same jump would take you almost 3 km up, and then slowly down again. On Phobos, at 11 m/s, it would be about 900 m. Even after a successful jump you would still be going round Mars, whose own pull changes these numbers somewhat.",
          he: "דימוס, הירח הקטן של מאדים, כבר קשה מדי לרובנו. מהירות המילוט שלו היא ⁦5.6 m/s⁩. אותה קפיצה הייתה מעלה אתכם כמעט ⁦3 km⁩, ואז לאט בחזרה למטה. על פובוס, עם ⁦11 m/s⁩, זה היה ⁦900 m⁩ בערך. גם אחרי קפיצה מוצלחת עדיין הייתם מקיפים את מאדים, והמשיכה שלו משנה במקצת את המספרים האלה.",
        },
        {
          en: "For bodies of the same density the escape speed grows in step with the diameter. With a density twice that of water, the largest world you could jump off is about 6 km across.",
          he: "בגופים באותה צפיפות מהירות המילוט גדלה יחד עם הקוטר. בצפיפות כפולה מזו של מים, העולם הגדול ביותר שאפשר לקפוץ ממנו הוא ברוחב ⁦6 km⁩ בערך.",
        },
      ],
    },
    {
      title: {
        en: "When the escape speed is the speed of light",
        he: "כשמהירות המילוט היא מהירות האור",
      },
      blocks: [
        {
          en: "In December 1783 the Royal Society in London heard the first part of a paper by the English clergyman John Michell. He thought of light as a stream of particles that gravity slows down like anything else. Then a star as dense as the Sun but 500 times as wide would pull all its light back, and we would never see it. [[person:pierre-simon-laplace|Laplace]] wrote much the same in 1796 about a star as dense as the Earth and 250 times as wide as the Sun.",
          he: "בדצמבר 1783 שמעה החברה המלכותית בלונדון את החלק הראשון של מאמר מאת הכומר האנגלי ג׳ון מישל. הוא חשב על האור כזרם של חלקיקים שהכבידה מאטה כמו כל דבר אחר. אם כך, כוכב צפוף כמו השמש אבל רחב ממנה פי 500 היה מושך בחזרה את כל האור שלו, ולעולם לא היינו רואים אותו. [[person:pierre-simon-laplace|לפלס]] כתב ב־1796 דברים דומים מאוד על כוכב צפוף כמו כדור הארץ ורחב פי 250 מהשמש.",
        },
        {
          en: "Put the speed of light into the formula for escape speed and you get the radius $2GM/c^2$. For the Sun it is 3 km, for the Earth 9 mm. General relativity gives exactly the same radius for the [[term:event-horizon|event horizon]] of a black hole that does not spin. It is tempting to call that a proof, but the match is luck. Light does not slow down as it climbs, and the two objects behave differently.",
          he: "הציבו את מהירות האור בנוסחה של מהירות המילוט ותקבלו את הרדיוס $2GM/c^2$. לשמש הוא ⁦3 km⁩, לכדור הארץ ⁦9 mm⁩. היחסות הכללית נותנת בדיוק אותו רדיוס [[term:event-horizon|לאופק האירועים]] של חור שחור שלא מסתובב. מפתה לקרוא לזה הוכחה, אבל ההתאמה מקרית. האור לא מאט כשהוא מטפס, ושני הגופים מתנהגים אחרת.",
        },
        {
          en: "From Michell's dark star light does set out. It rises, slows and falls back, and a traveller close by could see it. A rocket could leave too, by climbing slowly with its engine on, as it can from any planet. From inside a black hole neither is possible. There nothing moves outwards at all, not even for a moment, and no engine helps.",
          he: "מהכוכב האפל של מישל האור כן יוצא לדרך. הוא עולה, מאט ונופל בחזרה, ונוסע קרוב היה יכול לראות אותו. גם רקטה הייתה יכולה לעזוב, בטיפוס איטי עם מנוע פועל, כמו מכל כוכב לכת. מתוך חור שחור אף אחד מהשניים אינו אפשרי. שם שום דבר לא נע החוצה כלל, אפילו לא לרגע, ושום מנוע לא עוזר.",
        },
      ],
    },
    {
      title: { en: "From Newton's mountain to the Moon", he: "מההר של ניוטון אל הירח" },
      blocks: [
        {
          en: "[[person:isaac-newton|Newton]] imagined a cannon on a very high mountain. In his *System of the World*, printed in 1728, the shot lands farther and farther away as it is fired faster, until it goes all the way round and comes back to the mountain. In the *Principia* he went one step further, though not in the first edition of 1687. The English translation of 1729 has a shot fast enough that it “might never fall to the Earth, but go forwards into the Celestial Spaces, and proceed in its motion *in infinitum*”. He gave no number for it there.",
          he: "[[person:isaac-newton|ניוטון]] דמיין תותח על הר גבוה מאוד. ב*מערכת העולם*, שנדפס ב־1728, הפגז נוחת רחוק יותר ויותר ככל שהוא נורה מהר יותר, עד שהוא מקיף את הכול וחוזר אל ההר. ב*פרינקיפיה* הלך צעד אחד הלאה, אם כי לא במהדורה הראשונה מ־1687. בתרגום האנגלי מ־1729 יש פגז מהיר כל כך ש״ייתכן שלעולם לא ייפול אל הארץ, אלא יתקדם אל מרחבי השמיים וימשיך בתנועתו *עד אינסוף*״. הוא לא נתן שם מספר.",
        },
        {
          en: "Jules Verne had one in 1865. In *From the Earth to the Moon* the Cambridge Observatory tells a gun club that its shell must leave at 12,000 yards per second, which is 10.97 km/s and very close to the truth. The gun is the weak part. No shell could survive such a start through the thick air near the ground, let alone its passengers. The answer was the rocket. [[person:konstantin-tsiolkovsky|Konstantin Tsiolkovsky]] worked it out in 1903, and in January 1959 the Soviet probe Luna 1 became the first object made by people to reach escape speed.",
          he: "לז׳ול ורן היה מספר ב־1865. ב*מן הארץ אל הירח* מצפה הכוכבים של קיימברידג׳ אומר למועדון תותחנים שהפגז חייב לצאת ב־12,000 יארד לשנייה, שהם ⁦10.97 km/s⁩, קרוב מאוד לאמת. התותח הוא החלק החלש. שום פגז לא היה שורד התחלה כזאת באוויר הצפוף שליד הקרקע, ועוד פחות מזה נוסעיו. התשובה הייתה הרקטה. [[person:konstantin-tsiolkovsky|קונסטנטין ציולקובסקי]] חישב זאת ב־1903, ובינואר 1959 הייתה החללית הסובייטית לונה 1 לעצם הראשון מעשה ידי אדם שהגיע למהירות המילוט.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}",
      text: {
        en: "The escape speed at a distance r from the centre of a body of mass M. With the mass and the mean radius of the Earth it gives 11.19 km/s. Four times the distance halves it.",
        he: "מהירות המילוט במרחק r ממרכזו של גוף במסה M. עם המסה והרדיוס הממוצע של כדור הארץ היא נותנת ⁦11.19 km/s⁩. מרחק גדול פי ארבעה חוצה אותה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    },
    {
      tex: "\\tfrac{1}{2}\\,m v_{\\text{esc}}^{2} - \\frac{G M m}{r} = 0",
      text: {
        en: "Where it comes from: kinetic energy and potential energy add up to exactly nothing. The mass m of the traveller is in both terms, so it cancels.",
        he: "מאיפה היא באה: האנרגיה הקינטית והאנרגיה הפוטנציאלית מסתכמות בדיוק באפס. המסה m של הנוסע נמצאת בשני האיברים, ולכן היא מצטמצמת.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    },
    {
      tex: "v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{circle}}",
      text: {
        en: "Escape against a circular orbit at the same distance. A satellite has to go 41% faster to leave.",
        he: "מילוט מול מסלול מעגלי באותו מרחק. לוויין צריך לנוע מהר ב־41% יותר כדי לעזוב.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    },
    {
      tex: "v_{\\infty} = \\sqrt{v^{2} - v_{\\text{esc}}^{2}}",
      text: {
        en: "The speed left over far away. The squares are subtracted, not the speeds. Leave the Earth at 12 km/s, only 7% above the limit, and you keep 4.3 km/s.",
        he: "המהירות שנשארת הרחק משם. מחסרים את הריבועים, לא את המהירויות. עזבו את כדור הארץ ב־⁦12 km/s⁩, רק 7% מעל הגבול, ויישארו לכם ⁦4.3 km/s⁩.",
      },
    },
    {
      tex: "v_{\\text{esc}} = \\sqrt{2 g R} = R\\sqrt{\\tfrac{8}{3}\\pi G \\rho}",
      text: {
        en: "The same from the surface gravity g and the radius R, or from the average density ρ. At equal density, twice the size means twice the escape speed.",
        he: "אותו דבר מתאוצת הכבידה על פני השטח g ומהרדיוס R, או מהצפיפות הממוצעת ρ. באותה צפיפות, גודל כפול פירושו מהירות מילוט כפולה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
    {
      tex: "r = \\frac{2 G M}{c^{2}}",
      text: {
        en: "The distance at which the escape speed would be the speed of light c. It is also the Schwarzschild radius of a black hole.",
        he: "המרחק שבו מהירות המילוט הייתה מהירות האור c. זה גם רדיוס שוורצשילד של חור שחור.",
      },
      topic: { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
    },
  ],
  table: {
    title: {
      en: "Escape speeds from asteroids to neutron stars",
      he: "מהירויות מילוט מאסטרואידים ועד כוכבי נייטרונים",
    },
    intro: {
      en: "At the surface, for a body that does not turn. Calculated from mass and mean radius. The giant planets have no solid surface, so the level where the pressure equals 1 bar is used. For Jupiter many tables give 59.5 km/s, which is the value at the equator, where the planet bulges.",
      he: "על פני השטח, לגוף שלא מסתובב. מחושב מהמסה ומהרדיוס הממוצע. לכוכבי הלכת הענקיים אין פני שטח מוצקים, ולכן נלקח הגובה שבו הלחץ הוא 1 בר. טבלאות רבות נותנות לצדק ⁦59.5 km/s⁩, הערך בקו המשווה, שבו כוכב הלכת תופח.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Mean radius (km)", he: "רדיוס ממוצע (⁦km⁩)" },
      { en: "Escape speed", he: "מהירות המילוט" },
      { en: "Compared with the Earth", he: "לעומת כדור הארץ" },
    ],
    rows: [
      [
        { en: "Neutron star J0740+6620", he: "כוכב הנייטרונים ⁦J0740+6620⁩" },
        { en: "about 12.4", he: "12.4 בערך" },
        {
          en: "about 210,000 km/s, 70% of the speed of light",
          he: "⁦210,000 km/s⁩ בערך, 70% ממהירות האור",
        },
        "19,000",
      ],
      [
        { en: "White dwarf Sirius B", he: "הננס הלבן סיריוס ⁦B⁩" },
        { en: "about 5,600", he: "5,600 בערך" },
        { en: "about 7,000 km/s", he: "⁦7,000 km/s⁩ בערך" },
        "620",
      ],
      [{ en: "Sun", he: "השמש" }, "695,700", "618 km/s", "55"],
      [{ en: "Jupiter", he: "צדק" }, "69,911", "60.2 km/s", "5.4"],
      [{ en: "Saturn", he: "שבתאי" }, "58,232", "36.1 km/s", "3.2"],
      [{ en: "Neptune", he: "נפטון" }, "24,622", "23.6 km/s", "2.1"],
      [{ en: "Uranus", he: "אורנוס" }, "25,362", "21.4 km/s", "1.9"],
      [{ en: "Earth", he: "כדור הארץ" }, "6,371", "11.2 km/s", "1"],
      [{ en: "Venus", he: "נוגה" }, "6,052", "10.4 km/s", "0.93"],
      [{ en: "Mars", he: "מאדים" }, "3,390", "5.03 km/s", "0.45"],
      [{ en: "Mercury", he: "כוכב חמה" }, "2,439", "4.25 km/s", "0.38"],
      [{ en: "Titan, moon of Saturn", he: "טיטאן, ירח של שבתאי" }, "2,575", "2.64 km/s", "0.24"],
      [{ en: "Moon", he: "הירח" }, "1,737", "2.38 km/s", "0.21"],
      [{ en: "Pluto", he: "פלוטו" }, "1,188", "1.21 km/s", "0.11"],
      [{ en: "Ceres", he: "קרס" }, "470", "0.52 km/s", "0.046"],
      [{ en: "Vesta", he: "וסטה" }, "262", "0.36 km/s", "0.032"],
      [{ en: "Phobos, moon of Mars", he: "פובוס, ירח של מאדים" }, "11", "11 m/s", "0.0010"],
      [{ en: "Deimos, moon of Mars", he: "דימוס, ירח של מאדים" }, "6.2", "5.6 m/s", "0.0005"],
      [{ en: "Bennu", he: "בנו" }, "0.245", "0.20 m/s", "0.00002"],
    ],
  },
  timeline: [
    {
      year: "1728",
      title: { en: "The cannon on the mountain", he: "התותח על ההר" },
      text: {
        en: "[[person:isaac-newton|Newton]]'s *System of the World* appears the year after his death. A shot fired fast enough goes round the Earth and returns to the mountain.",
        he: "*מערכת העולם* של [[person:isaac-newton|ניוטון]] יוצא לאור שנה אחרי מותו. פגז שנורה מהר מספיק מקיף את כדור הארץ וחוזר אל ההר.",
      },
    },
    {
      year: "1729",
      title: { en: "A shot that never returns", he: "פגז שלא חוזר לעולם" },
      text: {
        en: "The *Principia* comes out in English. Its fifth definition includes a shot so fast that it goes off into space without end.",
        he: "ה*פרינקיפיה* יוצא באנגלית. בהגדרה החמישית שלו יש פגז מהיר כל כך שהוא ממשיך בחלל בלי סוף.",
      },
    },
    {
      year: "1784",
      title: { en: "Michell's dark stars", he: "הכוכבים האפלים של מישל" },
      text: {
        en: "The Royal Society prints John Michell's paper on stars so large that their light cannot get away.",
        he: "החברה המלכותית מדפיסה את מאמרו של ג׳ון מישל על כוכבים גדולים כל כך שהאור שלהם לא יכול לברוח.",
      },
    },
    {
      year: "1796",
      title: { en: "Laplace has the same idea", he: "לפלס מעלה אותו רעיון" },
      text: {
        en: "[[person:pierre-simon-laplace|Laplace]] writes that the largest bodies in the universe may be invisible. He supplies the proof in 1799, when a German editor asks for it.",
        he: "[[person:pierre-simon-laplace|לפלס]] כותב שהגופים הגדולים ביותר ביקום עשויים להיות בלתי נראים. את ההוכחה הוא מספק ב־1799, כשעורך גרמני מבקש אותה.",
      },
    },
    {
      year: "1865",
      title: { en: "12,000 yards per second", he: "12,000 יארד לשנייה" },
      text: {
        en: "Jules Verne sends three men to the Moon from a giant gun in Florida, in *From the Earth to the Moon*.",
        he: "ז׳ול ורן שולח שלושה אנשים לירח מתותח ענק בפלורידה, ב*מן הארץ אל הירח*.",
      },
    },
    {
      year: "1903",
      title: { en: "The rocket can do it", he: "הרקטה יכולה" },
      text: {
        en: "[[person:konstantin-tsiolkovsky|Tsiolkovsky]] calculates that a rocket burning six times its own mass of hydrogen and oxygen would reach 11.1 km/s, nearly enough to leave the Earth for good.",
        he: "[[person:konstantin-tsiolkovsky|ציולקובסקי]] מחשב שרקטה ששורפת מימן וחמצן במסה של פי שישה ממנה תגיע ל־⁦11.1 km/s⁩, כמעט מספיק כדי לעזוב את כדור הארץ לתמיד.",
      },
    },
    {
      year: "1919",
      title: { en: "Goddard's parabolic velocity", he: "המהירות הפרבולית של גודארד" },
      text: {
        en: "In *A Method of Reaching Extreme Altitudes* Robert Goddard gives the speed as 6.95 miles per second and points out that it falls with distance from the Earth.",
        he: "ב*שיטה להגעה לגבהים קיצוניים* רוברט גודארד נותן למהירות את הערך 6.95 מיילים לשנייה ומציין שהיא יורדת עם המרחק מכדור הארץ.",
      },
    },
    {
      year: "1959",
      title: { en: "Luna 1 gets away", he: "לונה 1 נמלטת" },
      text: {
        en: "Launched on 2 January, the Soviet probe is the first object to reach escape speed. An error in the timing of its engine makes it miss the Moon by about 6,000 km, and it becomes the first craft in orbit round the Sun.",
        he: "החללית הסובייטית, ששוגרה ב־2 בינואר, היא העצם הראשון שמגיע למהירות המילוט. טעות בתזמון המנוע גורמת לה להחטיא את הירח ב־⁦6,000 km⁩ בערך, והיא הופכת לחללית הראשונה במסלול סביב השמש.",
      },
    },
    {
      year: "2006",
      title: { en: "The fastest departure", he: "היציאה המהירה ביותר" },
      text: {
        en: "New Horizons leaves for Pluto on 19 January at about 16 km/s, straight onto a path out of the solar system.",
        he: "ניו הורייזונס יוצאת לפלוטו ב־19 בינואר ב־⁦16 km/s⁩ בערך, ישר למסלול שיוצא ממערכת השמש.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is escape velocity in simple terms?",
        he: "מהי מהירות המילוט במילים פשוטות?",
      },
      answer: {
        en: "How fast you would have to throw something so that it never comes back down. From the Earth that is 11.2 km/s, if there were no air in the way.",
        he: "כמה מהר צריך לזרוק משהו כדי שלא ירד בחזרה לעולם. מכדור הארץ זה ⁦11.2 km/s⁩, אילו לא היה אוויר בדרך.",
      },
    },
    {
      question: {
        en: "Is escape velocity the same for a heavy rocket and a small stone?",
        he: "האם מהירות המילוט זהה לרקטה כבדה ולאבן קטנה?",
      },
      answer: {
        en: "Yes. The mass of the traveller cancels out. The heavy one needs more energy to get up to that speed, but the speed is the same. What counts is the mass of the planet and how far you are from its centre.",
        he: "כן. מסת הנוסע מצטמצמת. הכבד צריך יותר אנרגיה כדי להגיע למהירות הזאת, אבל המהירות זהה. מה שקובע הוא מסת כוכב הלכת והמרחק ממרכזו.",
      },
    },
    {
      question: {
        en: "Does escaping mean that gravity no longer acts?",
        he: "האם מילוט פירושו שהכבידה כבר לא פועלת?",
      },
      answer: {
        en: "No. The pull goes on for ever and keeps slowing the traveller down. It fades so quickly that it can never take away all the speed. There is no line in space where gravity ends.",
        he: "לא. המשיכה נמשכת לנצח וממשיכה להאט את הנוסע. היא נחלשת מהר כל כך שלעולם לא תוכל לקחת את כל המהירות. אין קו בחלל שבו הכבידה נגמרת.",
      },
    },
    {
      question: {
        en: "What happens if you go slower than escape velocity?",
        he: "מה קורה אם נעים לאט ממהירות המילוט?",
      },
      answer: {
        en: "You stay bound to the planet, but you need not crash. Thrown straight up, you come down again. Thrown sideways from above the air, at 7.8 km/s or more, you go into orbit.",
        he: "נשארים קשורים לכוכב הלכת, אבל לא בהכרח מתרסקים. מי שנזרק ישר למעלה יורד בחזרה. מי שנזרק הצידה מעל האוויר, ב־⁦7.8 km/s⁩ או יותר, נכנס למסלול.",
      },
    },
    {
      question: {
        en: "Can anything escape from a black hole?",
        he: "האם משהו יכול להימלט מחור שחור?",
      },
      answer: {
        en: "Nothing that has crossed the horizon, not even light. Outside the horizon escape is possible. The closer you are, the nearer to the speed of light you have to go.",
        he: "שום דבר שחצה את האופק, אפילו לא אור. מחוץ לאופק המילוט אפשרי. ככל שקרובים יותר, צריך לנוע קרוב יותר למהירות האור.",
      },
    },
  ],
  related: [
    "vis-viva",
    "potential-energy",
    "event-horizon",
    "schwarzschild-radius",
    "rocket-equation",
    "gravity-assist",
    "parabola",
    "surface-gravity",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy",
      label: {
        en: "Escape velocity from the Earth and from the Sun, and the help of the Earth's rotation",
        he: "מהירות המילוט מכדור הארץ ומהשמש, והעזרה של סיבוב כדור הארץ",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Escape_velocity",
      label: {
        en: "Escape velocity, rockets, and launches to the east and west",
        he: "מהירות המילוט, רקטות, ושיגורים מזרחה ומערבה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://ssd.jpl.nasa.gov/planets/phys_par.html",
      label: {
        en: "Masses, radii and escape speeds of the planets, Pluto and Ceres",
        he: "מסות, רדיוסים ומהירויות מילוט של כוכבי הלכת, פלוטו וקרס",
      },
      publisher: "NASA Jet Propulsion Laboratory",
    },
    {
      url: "https://ssd.jpl.nasa.gov/sats/phys_par/",
      label: {
        en: "Masses and radii of the Moon, Phobos, Deimos and Titan",
        he: "מסות ורדיוסים של הירח, פובוס, דימוס וטיטאן",
      },
      publisher: "NASA Jet Propulsion Laboratory",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: {
        en: "Planetary fact sheet, with Jupiter's 59.5 km/s and the Moon's temperature",
        he: "דף נתונים על כוכבי הלכת, עם ⁦59.5 km/s⁩ של צדק והטמפרטורה של הירח",
      },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
      label: { en: "Sun fact sheet", he: "דף נתונים על השמש" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/asteroidfact.html",
      label: {
        en: "Asteroid fact sheet, with the mass and size of Bennu",
        he: "דף נתונים על אסטרואידים, עם המסה והגודל של בנו",
      },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/4_Vesta",
      label: {
        en: "Vesta, its mass, volume and escape velocity",
        he: "וסטה, המסה, הנפח ומהירות המילוט שלה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7323631",
      label: {
        en: "Particles thrown off Bennu, and the speeds at which they escape",
        he: "חלקיקים שנזרקים מבנו, והמהירויות שבהן הם נמלטים",
      },
      publisher: "PubMed Central",
    },
    {
      url: "https://en.wikipedia.org/wiki/OSIRIS-REx",
      label: { en: "OSIRIS-REx and the samples from Bennu", he: "⁦OSIRIS-REx⁩ והדגימות מבנו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1703.10625",
      label: { en: "The mass of the white dwarf Sirius B", he: "המסה של הננס הלבן סיריוס ⁦B⁩" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1809.01240",
      label: {
        en: "The gravitational redshift of Sirius B, which gives its mass divided by its radius",
        he: "ההסחה הכבידתית לאדום של סיריוס ⁦B⁩, שנותנת את המסה שלו חלקי הרדיוס",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2105.06980",
      label: {
        en: "The mass and radius of the neutron star PSR J0740+6620",
        he: "המסה והרדיוס של כוכב הנייטרונים ⁦PSR J0740+6620⁩",
      },
      publisher: "arXiv",
    },
    {
      url: "https://sseh.uchicago.edu/doc/Catling2009.pdf",
      label: {
        en: "How planets lose their air (David Catling and Kevin Zahnle, 2009)",
        he: "איך כוכבי לכת מאבדים את האוויר שלהם (דייוויד קטלינג וקווין זאנלי, 2009)",
      },
      publisher: "University of Chicago",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed",
      label: {
        en: "Speeds of gas molecules, the loss of helium, and the airless Moon",
        he: "מהירויות של מולקולות גז, אובדן ההליום, והירח חסר האוויר",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Titan_(moon)",
      label: {
        en: "Titan, its escape velocity, temperature and air",
        he: "טיטאן, מהירות המילוט, הטמפרטורה והאוויר שלו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nasa.gov/news-release/nasas-pluto-mission-launched-toward-new-horizons/",
      label: { en: "The launch of New Horizons, 2006", he: "השיגור של ניו הורייזונס, 2006" },
      publisher: "NASA",
    },
    {
      url: "https://pluto.jhuapl.edu/Pluto/Pluto-Perspective/20210121-Record-Fast-and-Right-on-Target.php",
      label: {
        en: "New Horizons, still the fastest craft to leave the Earth",
        he: "ניו הורייזונס, עדיין החללית המהירה ביותר שעזבה את כדור הארץ",
      },
      publisher: "Johns Hopkins Applied Physics Laboratory",
    },
    {
      url: "https://en.wikipedia.org/wiki/List_of_artificial_objects_leaving_the_Solar_System",
      label: {
        en: "The five probes leaving the solar system, with their speeds",
        he: "חמש החלליות שעוזבות את מערכת השמש, עם מהירויותיהן",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Parker_Solar_Probe",
      label: {
        en: "Parker Solar Probe, its speed and its distance from the Sun",
        he: "החללית פארקר, מהירותה ומרחקה מהשמש",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Luna_1",
      label: { en: "Luna 1", he: "לונה 1" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1729)/Definitions",
      label: {
        en: "Newton's Principia in the English of 1729, definition 5",
        he: "הפרינקיפיה של ניוטון באנגלית של 1729, הגדרה 5",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://www.gutenberg.org/ebooks/28233",
      label: {
        en: "The first edition of the Principia, 1687, in Latin",
        he: "המהדורה הראשונה של הפרינקיפיה, 1687, בלטינית",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/The_System_of_the_World",
      label: {
        en: "Newton's System of the World, with the shot from the mountain",
        he: "מערכת העולם של ניוטון, עם הפגז מן ההר",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Newton%27s_cannonball",
      label: {
        en: "Newton's cannonball and the two printings of 1728",
        he: "הפגז של ניוטון ושתי ההדפסות מ־1728",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://articles.adsabs.harvard.edu/pdf/2009JAHH...12...90M",
      label: {
        en: "Michell, Laplace and the origin of the black hole concept",
        he: "מישל, לפלס ומקור הרעיון של החור השחור",
      },
      publisher: "Journal of Astronomical History and Heritage",
    },
    {
      url: "https://arxiv.org/abs/1812.11589",
      label: {
        en: "Why the Newtonian dark star is not a derivation of the black hole (Markus Pössel)",
        he: "למה הכוכב האפל של ניוטון אינו פיתוח של החור השחור (מרקוס פסל)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.gutenberg.org/ebooks/83",
      label: {
        en: "Jules Verne, From the Earth to the Moon",
        he: "ז׳ול ורן, מן הארץ אל הירח",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://web.stanford.edu/~cantwell/AA283_Course_Material/AA283_Resources/Tsiolkovsky,%20Exploration%20of%20the%20Universe%20with%20Reaction%20Machines%201898.pdf",
      label: {
        en: "Tsiolkovsky's paper of 1903 and Goddard's of 1919, in English",
        he: "המאמרים של ציולקובסקי מ־1903 ושל גודארד מ־1919, באנגלית",
      },
      publisher: "Stanford University",
    },
  ],
};
