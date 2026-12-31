import type { TermArticle } from "./types";

export const absoluteZero: TermArticle = {
  seo: {
    title: {
      en: "Absolute Zero: What It Is and Why It Can't Be Reached",
      he: "האפס המוחלט: מהו ולמה אי אפשר להגיע אליו",
    },
    description: {
      en: "Absolute zero is −273.15 °C, the lowest limit of temperature. Do atoms stop there, how is the number known, and what is the coldest place so far?",
      he: "האפס המוחלט הוא ⁦−273.15 °C⁩, הגבול התחתון של הטמפרטורה. האם האטומים נעצרים שם, איך יודעים את המספר, ומהו המקום הקר ביותר עד היום?",
    },
  },
  definition: [
    {
      en: "Absolute zero is the lowest limit of temperature: 0 K on the [[term:kelvin-scale|kelvin scale]], which is −273.15 °C or −459.67 °F. A body at absolute zero would have no heat left to give, because it would already hold the least energy that its atoms can have.",
      he: "האפס המוחלט הוא הגבול התחתון של הטמפרטורה: ⁦0 K⁩ ב[[term:kelvin-scale|סולם קלווין]], שהם ⁦−273.15 °C⁩ או ⁦−459.67 °F⁩. לגוף באפס המוחלט לא היה נשאר חום לתת, כי כבר הייתה בו האנרגיה הקטנה ביותר שיכולה להיות לאטומים שלו.",
    },
    {
      en: "The limit exists because of what [[term:temperature|temperature]] means. In everyday matter it measures the disordered motion of atoms. Cooling takes energy out of that motion, and there is only so much to take. Upwards there is no such limit: the core of the Sun is at about 15.7 million kelvin, and nothing forbids a higher number.",
      he: "הגבול קיים בגלל המשמעות של [[term:temperature|טמפרטורה]]. בחומר רגיל היא מודדת את התנועה הלא מסודרת של האטומים. קירור מוציא אנרגיה מהתנועה הזאת, וכמות האנרגיה שאפשר להוציא מוגבלת. כלפי מעלה אין גבול כזה: ליבת השמש נמצאת ב־15.7 מיליון קלווין בערך, ושום דבר לא אוסר מספר גבוה יותר.",
    },
    {
      en: "A gas shows where the limit lies without going there. Keep it in a closed vessel and cool it, and its pressure falls along a straight line. Extend the line to zero pressure and it ends at −273.15 °C. Another gas, or another amount of gas, gives a steeper or flatter line that ends at the same point.",
      he: "גז מראה איפה נמצא הגבול בלי להגיע אליו. החזיקו אותו בכלי סגור וקררו, והלחץ שלו יורד לאורך קו ישר. האריכו את הקו עד לחץ אפס, והוא נגמר ב־⁦−273.15 °C⁩. גז אחר, או כמות אחרת של גז, נותנים קו תלול יותר או שטוח יותר שנגמר באותה נקודה.",
    },
    {
      scene: "GasToZeroScene",
      caption: {
        en: "Three gases, three lines, one end point. Helium, hydrogen and nitrogen in closed one-litre vessels. Each line is a gauge reading until the gas turns liquid at the ring. From there the dashed part is the line carried on, and all three reach zero pressure at −273.15 °C.",
        he: "שלושה גזים, שלושה קווים, נקודת סיום אחת. הליום, מימן וחנקן בכלים סגורים של ליטר אחד. כל קו הוא קריאה של מד לחץ עד שהגז הופך לנוזל, במקום שמסומן בטבעת. משם החלק המקווקו הוא המשך הקו, ושלושתם מגיעים ללחץ אפס ב־⁦−273.15 °C⁩.",
      },
    },
    {
      en: "No real gas gets there as a gas. In the figure nitrogen starts to turn liquid near −200 °C, and its pressure drops away from the line. Helium holds out longest, down to about 2 K.",
      he: "שום גז אמיתי לא מגיע לשם כגז. באיור החנקן מתחיל להפוך לנוזל ליד ⁦−200 °C⁩, והלחץ שלו צונח מהקו. הליום מחזיק מעמד הכי הרבה, עד ⁦2 K⁩ בערך.",
    },
  ],
  sections: [
    {
      title: {
        en: "Do atoms stop moving at absolute zero?",
        he: "האם האטומים מפסיקים לנוע באפס המוחלט?",
      },
      blocks: [
        {
          en: "Not completely. The motion that counts as heat would be gone, but a smaller one stays. Quantum physics does not let a particle have an exact place and an exact speed together, so an atom held in a solid can never lie perfectly still. What is left is called *zero-point motion*. It carries energy, but that energy cannot be taken out, because no state with less energy exists.",
          he: "לא לגמרי. התנועה שנחשבת חום הייתה נעלמת, אבל תנועה קטנה יותר נשארת. פיזיקת הקוונטים לא מאפשרת לחלקיק מקום מדויק ומהירות מדויקת גם יחד, ולכן אטום שמוחזק במוצק לא יכול לשכב אף פעם בלי לזוז כלל. מה שנשאר נקרא *תנועת נקודת האפס*. יש בה אנרגיה, אבל אי אפשר להוציא אותה, כי לא קיים מצב עם פחות אנרגיה.",
        },
        {
          en: "Helium makes it visible. Its atoms are light and hardly attract each other, so their zero-point motion is enough to shake any crystal apart. At ordinary pressure helium stays liquid all the way down, the only element that does. To freeze it you have to squeeze it as well, with about 25 times the pressure of the atmosphere.",
          he: "ההליום מראה זאת. האטומים שלו קלים וכמעט לא מושכים זה את זה, ולכן תנועת נקודת האפס שלהם מספיקה כדי לפרק כל גביש. בלחץ רגיל ההליום נשאר נוזל עד למטה, היסוד היחיד שעושה זאת. כדי להקפיא אותו צריך גם ללחוץ עליו, פי 25 בערך מלחץ האטמוספרה.",
        },
      ],
    },
    {
      title: { en: "Why it cannot be reached", he: "למה אי אפשר להגיע אליו" },
      blocks: [
        {
          en: "To cool something, a refrigerator needs a way to carry disorder out of it, and the measure of that disorder is [[term:entropy|entropy]]. One common method, used with magnetic salts, works in two strokes. First a magnet lines up the atoms while the heat this releases is led away, so the entropy drops. Then the salt is isolated and the magnet is switched off, and the temperature drops.",
          he: "כדי לקרר משהו, מקרר צריך דרך להוציא ממנו [[term:entropy|אנטרופיה]]. שיטה נפוצה אחת, עם מלחים מגנטיים, עובדת בשני צעדים. קודם מגנט מיישר את האטומים, והחום שמשתחרר מורחק, כך שהאנטרופיה יורדת. אחר כך מבודדים את המלח ומכבים את המגנט, והטמפרטורה יורדת.",
        },
        {
          en: "The trouble is that each stroke does less than the one before. As the temperature nears zero, the entropy with the magnet on and the entropy with the magnet off run together, and there is less and less to remove. This is the [[/thermodynamics/the-third-law|third law of thermodynamics]]. Walther Nernst put the consequence this way in 1912: no procedure leads to zero in a finite number of steps. In 2017 Lluís Masanes and Jonathan Oppenheim derived a limit on how cold a system can get in a given time, for any method, quantum ones included.",
          he: "הבעיה היא שכל צעד משיג פחות מהקודם. כשהטמפרטורה מתקרבת לאפס, האנטרופיה עם מגנט דולק והאנטרופיה עם מגנט כבוי מתלכדות, ויש פחות ופחות מה להוציא. זהו [[/thermodynamics/the-third-law|החוק השלישי של התרמודינמיקה]]. ולטר נרנסט ניסח את התוצאה כך ב־1912: שום תהליך לא מוביל לאפס במספר סופי של צעדים. ב־2017 גזרו יואיס מסאנס וג׳ונתן אופנהיים גבול לכמה קר מערכת יכולה להגיע בזמן נתון, לכל שיטה, כולל קוונטיות.",
        },
        {
          en: "A scale of powers of ten shows what that looks like. Going from 10 K to 1 K is one step down, and so is going from 10 billionths of a kelvin to one billionth. Laboratories have come down more than 13 such steps from room temperature. Zero is still as many steps away as it was at the start: infinitely many.",
          he: "סולם של חזקות עשר מראה איך זה נראה. ירידה מ־⁦10 K⁩ ל־⁦1 K⁩ היא צעד אחד למטה, וכך גם ירידה מעשר מיליארדיות הקלווין למיליארדית אחת. מעבדות ירדו יותר מ־13 צעדים כאלה מטמפרטורת החדר. האפס עדיין רחוק אותו מספר צעדים כמו בהתחלה: אינסוף.",
        },
        {
          scene: "TemperatureLadderScene",
          caption: {
            en: "From the core of the Sun to the coldest atoms ever made. Each small tick divides the temperature by ten, so the scale has no bottom and zero is not on it. Amber marks are places in nature, blue ones are laboratories.",
            he: "מליבת השמש עד האטומים הקרים ביותר שנוצרו אי פעם. כל שנתה קטנה מחלקת את הטמפרטורה בעשר, ולכן לסולם אין תחתית והאפס לא נמצא עליו. הסימנים הענבריים הם מקומות בטבע, והתכלת הם מעבדות.",
          },
        },
        {
          en: "Celsius is no help down there. To the hundredth of a degree, everything below 5 thousandths of a kelvin is −273.15 °C, although free atoms at the top of that range move more than 20,000 times as fast as those that hold the record.",
          he: "צלזיוס לא עוזר שם למטה. בדיוק של מאית המעלה, כל מה שמתחת לחמש אלפיות הקלווין הוא ⁦−273.15 °C⁩, אף שאטומים חופשיים בראש הטווח הזה נעים מהר יותר מפי 20,000 מאלה שמחזיקים בשיא.",
        },
      ],
    },
    {
      title: {
        en: "How we know the number, and why it is exact",
        he: "איך יודעים את המספר, ולמה הוא מדויק",
      },
      blocks: [
        {
          en: "The first estimates came from air. Heat air in a closed vessel from the freezing point of water to the boiling point and its pressure rises by 36.6%. If 100 degrees are worth 0.366 of the pressure, the whole of it is worth 100 ÷ 0.366, or 273 degrees. Better gas thermometers narrowed this down in the first half of the 20th century, and by 1954 the answer was close to −273.15 °C.",
          he: "ההערכות הראשונות באו מאוויר. חממו אוויר בכלי סגור מנקודת הקיפאון של מים עד נקודת הרתיחה, והלחץ שלו עולה ב־36.6%. אם 100 מעלות שוות 0.366 מהלחץ, כולו שווה ⁦100 ÷ 0.366⁩, שהם 273 מעלות. מדי טמפרטורה טובים יותר של גז צמצמו את הטעות במחצית הראשונה של המאה ה־20, וב־1954 התשובה הייתה קרובה ל־⁦−273.15 °C⁩.",
        },
        {
          en: "Then the question was turned round. Nobody decides where absolute zero is, but the size of a degree is for people to choose. In 1954 the kelvin was fixed so that the triple point of water, where ice, water and vapour exist together, is exactly 273.16 K. Since 20 May 2019 it is fixed by the [[term:boltzmann-constant|Boltzmann constant]] instead, which is now exactly 1.380649 × 10⁻²³ joules per kelvin.",
          he: "אז הפכו את השאלה. איש לא מחליט איפה נמצא האפס המוחלט, אבל את הגודל של מעלה בוחרים בני אדם. ב־1954 נקבע הקלווין כך שהנקודה המשולשת של מים, שבה קרח, מים ואדים קיימים יחד, היא בדיוק ⁦273.16 K⁩. מאז 20 במאי 2019 הוא נקבע לפי [[term:boltzmann-constant|קבוע בולצמן]], שערכו עכשיו בדיוק ⁦1.380649 × 10⁻²³⁩ ג׳אול לקלווין.",
        },
        {
          en: "The Celsius scale is defined from the kelvin: take the temperature in kelvin and subtract 273.15. So 0 K is −273.15 °C exactly, with no measurement in it. The uncertainty has moved to water. Its triple point now has to be measured, and it is 273.1600 K to within about 0.0001 K.",
          he: "סולם צלזיוס מוגדר מתוך הקלווין: קחו את הטמפרטורה בקלווין והחסירו 273.15. לכן ⁦0 K⁩ הוא בדיוק ⁦−273.15 °C⁩, בלי שום מדידה. אי־הוודאות עברה למים. את הנקודה המשולשת שלהם צריך עכשיו למדוד, והיא ⁦273.1600 K⁩ בדיוק של ⁦0.0001 K⁩ בערך.",
        },
      ],
    },
    {
      title: { en: "The coldest places", he: "המקומות הקרים ביותר" },
      blocks: [
        { heading: { en: "In the laboratory", he: "במעבדה" } },
        {
          en: "As of December 2026 the record is 9.7 picokelvin, or 9.7 trillionths of a kelvin. A Chinese team reported it in *Science* on 5 November 2026, for a cloud of about 20,000 rubidium atoms on the Tiangong space station. The measurement allows anything from 7.0 to 12.9. The earlier record, 38 picokelvin, came from a drop tower in Bremen in 2021 and is still widely quoted.",
          he: "נכון לדצמבר 2026 השיא הוא 9.7 פיקו־קלווין, כלומר 9.7 חלקי טריליון של קלווין. צוות סיני דיווח עליו בכתב העת *Science* ב־5 בנובמבר 2026, לענן של כ־20,000 אטומי רובידיום בתחנת החלל טיאנגונג. המדידה מאפשרת כל ערך בין 7.0 ל־12.9. השיא הקודם, 38 פיקו־קלווין, הושג במגדל נפילה בברמן ב־2021 ועדיין מצוטט הרבה.",
        },
        {
          en: "These figures need care. No thermometer was dipped into the cloud. The trap was switched off, the cloud was watched as it spread, and the speed of the spreading was turned into an *equivalent temperature*. In free fall it can be watched for seconds before it hits anything, which is why such work is done in drop towers and in orbit. NASA's Cold Atom Laboratory has been doing it on the International Space Station since 2018.",
          he: "המספרים האלה דורשים זהירות. איש לא טבל מד טמפרטורה בענן. כיבו את המלכודת, צפו בענן מתפשט, ותרגמו את מהירות ההתפשטות ל*טמפרטורה שקולה*. בנפילה חופשית אפשר לצפות בו שניות לפני שהוא פוגע במשהו, ולכן עבודה כזאת נעשית במגדלי נפילה ובמסלול סביב כדור הארץ. מעבדת האטומים הקרים של נאס״א עושה זאת בתחנת החלל הבינלאומית מאז 2018.",
        },
        {
          en: "For something you could touch, the numbers are higher. In 2014 the physicists of the CUORE experiment in Italy held a cubic metre of copper at 0.006 K for 15 days. They called it the coldest cubic metre in the known Universe.",
          he: "בדברים שאפשר לגעת בהם המספרים גבוהים יותר. ב־2014 החזיקו הפיזיקאים של ניסוי ⁦CUORE⁩ באיטליה מטר מעוקב של נחושת ב־⁦0.006 K⁩ במשך 15 ימים. הם קראו לו המטר המעוקב הקר ביותר ביקום הידוע.",
        },
        { heading: { en: "In nature", he: "בטבע" } },
        {
          en: "Empty space is not at absolute zero. It is filled with the [[term:cosmic-microwave-background|cosmic microwave background]], radiation left from the early Universe, at 2.725 K. Anything left alone far from the stars ends up at that temperature. The one natural place found to be colder is the Boomerang Nebula, at about 1 K. A dying star is blowing off gas there, and the gas cools as it spreads, like the spray from a can. On Earth the coldest air measured at ground level was −89.2 °C, at Vostok in Antarctica on 21 July 1983.",
          he: "החלל הריק לא נמצא באפס המוחלט. הוא מלא ב[[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], קרינה שנשארה מהיקום המוקדם, ב־⁦2.725 K⁩. כל דבר שנשאר לבדו רחוק מהכוכבים מגיע בסוף לטמפרטורה הזאת. המקום הטבעי היחיד שנמצא קר ממנה הוא ערפילית הבומרנג, ב־⁦1 K⁩ בערך. כוכב גוסס נושף שם גז, והגז מתקרר כשהוא מתפשט, כמו התרסיס מפחית. על כדור הארץ, האוויר הקר ביותר שנמדד בגובה הקרקע היה ⁦−89.2 °C⁩, בווסטוק שבאנטארקטיקה ב־21 ביולי 1983.",
        },
      ],
    },
    {
      title: { en: "What matter does in the deep cold", he: "מה עושה החומר בקור העמוק" },
      blocks: [
        {
          en: "When the heat is nearly gone, quantum effects that it normally hides come out. Below a [[term:critical-temperature|critical temperature]] many metals become *superconductors* and carry current with no resistance at all. For mercury it is 4.2 K, and some ceramics manage it above the boiling point of nitrogen. Below 2.17 K liquid helium becomes a *superfluid*. It flows without friction through gaps far too fine for an ordinary liquid.",
          he: "כשהחום כמעט נעלם, מתגלות תופעות קוונטיות שהוא בדרך כלל מסתיר. מתחת ל[[term:critical-temperature|טמפרטורה קריטית]] מתכות רבות נעשות *מוליכות־על* ומעבירות זרם בלי שום התנגדות. אצל כספית היא ⁦4.2 K⁩, ויש חומרים קרמיים שמצליחים בכך מעל נקודת הרתיחה של חנקן. מתחת ל־⁦2.17 K⁩ הליום נוזלי נעשה *נוזל־על*. הוא זורם בלי חיכוך דרך חריצים דקים מדי לנוזל רגיל.",
        },
        {
          en: "A thin gas of atoms can [[/thermodynamics/the-approach-to-absolute-zero|go further]] and become a [[/thermodynamics/bose-einstein-condensation|Bose–Einstein condensate]]. Thousands of atoms settle into one and the same state and behave as a single wave. Bose and Einstein worked out the theory in 1924 and 1925. [[person:eric-cornell|Eric Cornell]] and [[person:carl-wieman|Carl Wieman]] made the first one from a gas in 1995, with about 2000 rubidium atoms at less than 170 billionths of a kelvin.",
          he: "גז דליל של אטומים יכול [[/thermodynamics/the-approach-to-absolute-zero|להמשיך עוד יותר]] ולהפוך ל[[/thermodynamics/bose-einstein-condensation|עיבוי בוז–איינשטיין]]. אלפי אטומים מתייצבים באותו מצב ממש ומתנהגים כגל אחד. בוז ואיינשטיין פיתחו את התאוריה ב־1924 וב־1925. [[person:eric-cornell|אריק קורנל]] ו[[person:carl-wieman|קרל וימן]] יצרו את הראשון מגז ב־1995, עם כ־2000 אטומי רובידיום בפחות מ־170 מיליארדיות הקלווין.",
        },
        {
          en: "Physicists also speak of *negative* absolute temperatures. These belong to special systems whose energy has a ceiling, such as nuclei in a magnetic field, when more of their members are at the top than at the bottom. Such a system is not colder than zero but hotter than any positive temperature: touch it to anything else and heat flows out of it.",
          he: "פיזיקאים מדברים גם על טמפרטורות מוחלטות *שליליות*. הן שייכות למערכות מיוחדות שלאנרגיה שלהן יש תקרה, כמו גרעינים בשדה מגנטי, כשיותר מהחלקיקים נמצאים למעלה מאשר למטה. מערכת כזאת לא קרה מאפס אלא חמה מכל טמפרטורה חיובית: הצמידו אותה לכל דבר אחר, וחום יזרום ממנה החוצה.",
        },
      ],
    },
    {
      title: { en: "Three centuries of chasing zero", he: "שלוש מאות שנה במרדף אחר האפס" },
      blocks: [
        {
          en: "The French instrument maker [[person:guillaume-amontons|Guillaume Amontons]] got there first on paper. In 1702 and 1703 he wrote about a thermometer that used the pressure of trapped air, and noted that the greatest cold would be the one that left the air no pressure at all. On his scale that comes out near −240 °C. The idea did not settle the matter. In 1780 Laplace and Lavoisier put the zero at least 600 degrees below freezing, and John Dalton later chose −3000 °C.",
          he: "על הנייר הגיע לשם ראשון בונה המכשירים הצרפתי [[person:guillaume-amontons|גיום אמונטון]]. ב־1702 וב־1703 הוא כתב על מד טמפרטורה שמשתמש בלחץ של אוויר כלוא, וציין שהקור הגדול ביותר יהיה זה שלא ישאיר לאוויר לחץ כלל. בסולם שלו זה יוצא קרוב ל־⁦−240 °C⁩. הרעיון לא סגר את העניין. ב־1780 שמו לפלס ולבואזיה את האפס לפחות 600 מעלות מתחת לקיפאון, וג׳ון דלטון בחר אחר כך ב־⁦−3000 °C⁩.",
        },
        {
          en: "[[person:lord-kelvin|William Thomson]], later Lord Kelvin, is often said to have put zero at −273 °C in 1848. The paper says something stranger. His first scale was built so that a degree meant the same amount of work from an ideal engine everywhere. On that scale −273 °C is *infinite cold*, infinitely many degrees down, a point that he says cannot be reached at any finite temperature. The scale with a zero at the bottom, the one we use, came in 1854 from his work with [[person:james-prescott-joule|James Joule]].",
          he: "על [[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, אומרים לעתים קרובות ששם את האפס ב־⁦−273 °C⁩ ב־1848. המאמר אומר משהו מוזר יותר. הסולם הראשון שלו נבנה כך שמעלה אחת פירושה אותה כמות עבודה ממנוע אידאלי בכל מקום. בסולם הזה ⁦−273 °C⁩ הוא *קור אינסופי*, אינסוף מעלות למטה, נקודה שלדבריו אי אפשר להגיע אליה בשום טמפרטורה סופית. הסולם שהאפס בתחתיתו, זה שבו אנחנו משתמשים, בא ב־1854 מעבודתו עם [[person:james-prescott-joule|ג׳יימס ג׳אול]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "t_{\\text{C}} = T - 273.15, \\qquad t_{\\text{F}} = 1.8\\,T - 459.67",
      text: {
        en: "From kelvin to Celsius and Fahrenheit. Put in T = 0 and the two numbers left are absolute zero on each scale. Both are exact.",
        he: "מקלווין לצלזיוס ולפרנהייט. הציבו ⁦T = 0⁩, ושני המספרים שנשארים הם האפס המוחלט בכל סולם. שניהם מדויקים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "p = \\frac{nR}{V}\\,T",
      text: {
        en: "Pressure of n moles of gas in a closed vessel of volume V. It is proportional to the temperature in kelvin, so the line passes through zero at T = 0. More gas or a smaller vessel makes it steeper.",
        he: "הלחץ של n מולים של גז בכלי סגור בנפח V. הוא יחסי לטמפרטורה בקלווין, ולכן הקו עובר דרך האפס ב־⁦T = 0⁩. יותר גז או כלי קטן יותר עושים אותו תלול יותר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "t_0 = t_1 - p_1\\,\\frac{t_2 - t_1}{p_2 - p_1}",
      text: {
        en: "How to find absolute zero from two readings of a gas thermometer: the temperature t₀ at which the line through them reaches zero pressure. With 1 bar at 0 °C and 1.366 bar at 100 °C it gives −273 °C.",
        he: "איך מוצאים את האפס המוחלט משתי קריאות של מד טמפרטורה עם גז: הטמפרטורה ⁦t₀⁩ שבה הקו שעובר דרכן מגיע ללחץ אפס. עם ⁦1 bar⁩ ב־⁦0 °C⁩ ו־⁦1.366 bar⁩ ב־⁦100 °C⁩ מקבלים ⁦−273 °C⁩.",
      },
    },
    {
      tex: "\\overline{E}_{\\text{kin}} = \\tfrac{3}{2}\\,k\\,T, \\qquad k = 1.380649\\times10^{-23}\\ \\text{J/K}",
      text: {
        en: "Average energy of motion of an atom in an ordinary gas. The value of k is exact, and it is what defines the kelvin today. Close to zero the formula fails and quantum physics takes over.",
        he: "אנרגיית התנועה הממוצעת של אטום בגז רגיל. הערך של k מדויק, והוא שמגדיר היום את הקלווין. קרוב לאפס הנוסחה מפסיקה להתאים ופיזיקת הקוונטים נכנסת במקומה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "E_0 = \\tfrac{1}{2}\\,h f",
      text: {
        en: "Zero-point energy of an atom that vibrates with frequency f. It stays even at T = 0. Here h is the Planck constant.",
        he: "אנרגיית נקודת האפס של אטום שמתנודד בתדירות f. היא נשארת גם ב־⁦T = 0⁩. כאן h הוא קבוע פלאנק.",
      },
    },
    {
      tex: "\\lim_{T\\to 0}\\,\\bigl[S(T,x_1) - S(T,x_2)\\bigr] = 0",
      text: {
        en: "The third law. S is the entropy, and x stands for anything the refrigerator can change, such as a magnetic field or a pressure. Near zero, changing it no longer makes a difference, so it no longer cools.",
        he: "החוק השלישי. S היא האנטרופיה, ו־x מייצג כל דבר שהמקרר יכול לשנות, כמו שדה מגנטי או לחץ. קרוב לאפס השינוי שלו כבר לא משנה את האנטרופיה, ולכן הוא כבר לא מקרר.",
      },
    },
  ],
  table: {
    title: {
      en: "Absolute zero and other low temperatures in K, °C and °F",
      he: "האפס המוחלט וטמפרטורות נמוכות אחרות בקלווין, צלזיוס ופרנהייט",
    },
    intro: {
      en: "Boiling and freezing points are for normal atmospheric pressure. The last decimals disappear long before the record does: in degrees Celsius it differs from absolute zero only in the twelfth decimal place.",
      he: "נקודות הרתיחה והקיפאון הן בלחץ אטמוספרי רגיל. הספרות שאחרי הנקודה נגמרות הרבה לפני השיא: במעלות צלזיוס הוא שונה מהאפס המוחלט רק בספרה השתים־עשרה אחרי הנקודה.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Kelvin", he: "קלווין" },
      { en: "Celsius", he: "צלזיוס" },
      { en: "Fahrenheit", he: "פרנהייט" },
    ],
    rows: [
      [{ en: "Water freezes", he: "מים קופאים" }, "273.15 K", "0 °C", "32 °F"],
      [
        {
          en: "Coldest air at ground level, Vostok, 1983",
          he: "האוויר הקר ביותר בגובה הקרקע, ווסטוק, 1983",
        },
        "184.0 K",
        "−89.2 °C",
        "−128.6 °F",
      ],
      [{ en: "Nitrogen boils", he: "חנקן רותח" }, "77.36 K", "−195.8 °C", "−320.4 °F"],
      [{ en: "Hydrogen boils", he: "מימן רותח" }, "20.3 K", "−252.9 °C", "−423.2 °F"],
      [{ en: "Helium boils", he: "הליום רותח" }, "4.22 K", "−268.93 °C", "−452.07 °F"],
      [
        { en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" },
        "2.725 K",
        "−270.42 °C",
        "−454.76 °F",
      ],
      [
        { en: "Magnets of the Large Hadron Collider", he: "המגנטים של מאיץ ההדרונים הגדול" },
        "1.9 K",
        "−271.3 °C",
        "−456.3 °F",
      ],
      [
        { en: "Boomerang Nebula", he: "ערפילית הבומרנג" },
        { en: "About 1 K", he: "בערך ⁦1 K⁩" },
        { en: "About −272 °C", he: "בערך ⁦−272 °C⁩" },
        { en: "About −458 °F", he: "בערך ⁦−458 °F⁩" },
      ],
      [
        { en: "Copper vessel of CUORE, 2014", he: "כלי הנחושת של ⁦CUORE⁩, 2014" },
        "0.006 K",
        "−273.144 °C",
        "−459.659 °F",
      ],
      [
        { en: "First condensate of rubidium atoms, 1995", he: "העיבוי הראשון של אטומי רובידיום, 1995" },
        { en: "Below 1.7 × 10⁻⁷ K", he: "מתחת ל־⁦1.7 × 10⁻⁷ K⁩" },
        "−273.15 °C",
        "−459.67 °F",
      ],
      [
        { en: "Record, Tiangong space station, 2026", he: "השיא, תחנת החלל טיאנגונג, 2026" },
        "9.7 × 10⁻¹² K",
        "−273.15 °C",
        "−459.67 °F",
      ],
      [{ en: "Absolute zero", he: "האפס המוחלט" }, "0 K", "−273.15 °C", "−459.67 °F"],
    ],
  },
  timeline: [
    {
      year: "1702–1703",
      title: { en: "Cold has a limit", he: "לקור יש גבול" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] argues that the greatest cold is the one at which air has no pressure left. His readings put it near −240 °C.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] טוען שהקור הגדול ביותר הוא זה שבו לא נשאר לאוויר לחץ. הקריאות שלו שמות אותו קרוב ל־⁦−240 °C⁩.",
      },
    },
    {
      year: "1779",
      title: { en: "Lambert comes within 4 degrees", he: "למברט מתקרב עד 4 מעלות" },
      text: {
        en: "Johann Heinrich Lambert's *Pyrometrie*, printed after his death, extends the pressure of air in a straight line and finds −270 °C.",
        he: "הספר ⁦*Pyrometrie*⁩ של יוהאן היינריך למברט, שנדפס אחרי מותו, מאריך את לחץ האוויר בקו ישר ומוצא ⁦−270 °C⁩.",
      },
    },
    {
      year: "1802",
      title: { en: "All gases expand alike", he: "כל הגזים מתפשטים באותה מידה" },
      text: {
        en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] shows that different gases swell by the same fraction when they are warmed. He credits unpublished work by [[person:jacques-charles|Jacques Charles]] from the 1780s. One end point now fits them all.",
        he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] מראה שגזים שונים מתפשטים באותו חלק יחסי כשמחממים אותם. הוא מזכיר עבודה שלא פורסמה של [[person:jacques-charles|ז׳אק שארל]] משנות ה־80 של המאה ה־18. נקודת סיום אחת מתאימה עכשיו לכולם.",
      },
    },
    {
      year: "1848",
      title: { en: "Kelvin's absolute scale", he: "הסולם המוחלט של קלווין" },
      text: {
        en: "[[person:lord-kelvin|William Thomson]] proposes a scale that depends on no particular substance. A footnote places infinite cold at −273 °C. The form with 0 at the bottom follows in 1854.",
        he: "[[person:lord-kelvin|ויליאם תומסון]] מציע סולם שלא תלוי בשום חומר מסוים. הערת שוליים שמה את הקור האינסופי ב־⁦−273 °C⁩. הצורה שבה 0 בתחתית באה ב־1854.",
      },
    },
    {
      year: "1906–1912",
      title: { en: "The third law", he: "החוק השלישי" },
      text: {
        en: "Walther Nernst finds that differences in entropy vanish towards absolute zero, and concludes that zero cannot be reached.",
        he: "ולטר נרנסט מוצא שהפרשי אנטרופיה נעלמים לקראת האפס המוחלט, ומסיק שאי אפשר להגיע לאפס.",
      },
    },
    {
      year: "1908",
      title: { en: "Helium turns liquid", he: "ההליום הופך לנוזל" },
      text: {
        en: "On 10 July [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] liquefies the last gas that had resisted, in Leiden. By pumping on the liquid he gets down to about 1.7 K the same day.",
        he: "ב־10 ביולי [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] מנזל בליידן את הגז האחרון שעוד עמד בכך. בשאיבת האדים מעל הנוזל הוא יורד עוד באותו יום עד ⁦1.7 K⁩ בערך.",
      },
    },
    {
      year: "1911",
      title: { en: "Mercury loses its resistance", he: "הכספית מאבדת את ההתנגדות" },
      text: {
        en: "On 8 April his notebook records that the resistance of mercury is practically zero. It is the discovery of superconductivity.",
        he: "ב־8 באפריל נרשם במחברת של אונס שההתנגדות של כספית היא כמעט אפס. זה גילוי מוליכות־העל.",
      },
    },
    {
      year: "1954",
      title: { en: "273.16 by agreement", he: "273.16 לפי הסכם" },
      text: {
        en: "The General Conference on Weights and Measures fixes the triple point of water at exactly 273.16 K. Absolute zero becomes −273.15 °C.",
        he: "הוועידה הכללית למידות ולמשקלות קובעת את הנקודה המשולשת של מים בדיוק ב־⁦273.16 K⁩. האפס המוחלט נעשה ⁦−273.15 °C⁩.",
      },
    },
    {
      year: "1995",
      title: { en: "Atoms in step", he: "אטומים בקצב אחד" },
      text: {
        en: "On 5 June Eric Cornell and Carl Wieman make the first Bose–Einstein condensate in a gas. [[person:wolfgang-ketterle|Wolfgang Ketterle]] follows within months, and the three share the Nobel Prize in 2001.",
        he: "ב־5 ביוני יוצרים אריק קורנל וקרל וימן את עיבוי בוז–איינשטיין הראשון בגז. [[person:wolfgang-ketterle|וולפגנג קטרלה]] מצטרף בתוך חודשים, ושלושתם חולקים את פרס נובל ב־2001.",
      },
    },
    {
      year: "2019",
      title: { en: "The kelvin leaves water behind", he: "הקלווין נפרד מהמים" },
      text: {
        en: "From 20 May the kelvin is defined by a fixed value of the Boltzmann constant.",
        he: "מ־20 במאי הקלווין מוגדר לפי ערך קבוע של קבוע בולצמן.",
      },
    },
    {
      year: "2026",
      title: { en: "Below 10 picokelvin", he: "מתחת ל־10 פיקו־קלווין" },
      text: {
        en: "Atoms on the Tiangong space station reach an equivalent temperature of 9.7 trillionths of a kelvin.",
        he: "אטומים בתחנת החלל טיאנגונג מגיעים לטמפרטורה שקולה של 9.7 חלקי טריליון של קלווין.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is absolute zero in simple terms?",
        he: "מהו האפס המוחלט במילים פשוטות?",
      },
      answer: {
        en: "The coldest that anything could be, −273.15 °C. Heat is the jostling of atoms, and there the jostling has fallen to the least that nature allows.",
        he: "הקור הגדול ביותר האפשרי, ⁦−273.15 °C⁩. חום הוא הרטט של האטומים, ושם הרטט ירד למעט ביותר שהטבע מאפשר.",
      },
    },
    {
      question: { en: "Has anyone reached absolute zero?", he: "האם מישהו הגיע לאפס המוחלט?" },
      answer: {
        en: "No, and no one can in a finite number of steps. The closest so far is 9.7 trillionths of a degree above it, reported in November 2026.",
        he: "לא, ואיש לא יכול במספר סופי של צעדים. הכי קרוב עד היום הוא 9.7 חלקי טריליון של מעלה מעליו, כפי שדווח בנובמבר 2026.",
      },
    },
    {
      question: { en: "Is space at absolute zero?", he: "האם החלל נמצא באפס המוחלט?" },
      answer: {
        en: "No. The radiation that fills it keeps it at about 2.7 K, or −270 °C. The thin wind of particles from the Sun is far hotter, around 100,000 degrees or more near the Earth, but there is so little of it that it would not warm you.",
        he: "לא. הקרינה שממלאת אותו שומרת אותו ב־⁦2.7 K⁩ בערך, שהם ⁦−270 °C⁩. הרוח הדלילה של חלקיקים מהשמש חמה הרבה יותר, 100,000 מעלות ויותר ליד כדור הארץ, אבל יש ממנה כל כך מעט שהיא לא הייתה מחממת אתכם.",
      },
    },
    {
      question: {
        en: "Is there a highest possible temperature?",
        he: "האם יש טמפרטורה גבוהה ביותר?",
      },
      answer: {
        en: "None is known. Collisions of lead nuclei at CERN have made matter at about 5.5 trillion kelvin for an instant. At far higher values present theories stop being reliable, which is not the same as a limit.",
        he: "לא ידועה כזאת. התנגשויות של גרעיני עופרת ב־⁦CERN⁩ יצרו לרגע חומר ב־5.5 טריליון קלווין בערך. בערכים גבוהים בהרבה התאוריות של היום כבר לא אמינות, וזה לא אותו דבר כמו גבול.",
      },
    },
  ],
  related: [
    "kelvin-scale",
    "temperature",
    "entropy",
    "ideal-gas-law",
    "charles-law",
    "critical-temperature",
    "boltzmann-constant",
    "cosmic-microwave-background",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Absolute_zero",
      label: {
        en: "Absolute zero: early estimates, third law, nebula and the copper vessel",
        he: "האפס המוחלט: הערכות מוקדמות, החוק השלישי, הערפילית וכלי הנחושת",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/si-base-units/kelvin",
      label: { en: "The definition of the kelvin", he: "הגדרת הקלווין" },
      publisher: "BIPM",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-330/sp-330-section-2",
      label: {
        en: "The kelvin, the Celsius scale and the triple point since 2019 (SP 330)",
        he: "הקלווין, סולם צלזיוס והנקודה המשולשת מאז 2019 (⁦SP 330⁩)",
      },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/10-1954/resolution-3",
      label: {
        en: "The decision of 1954: 273.16 degrees for the triple point",
        he: "ההחלטה מ־1954: 273.16 מעלות לנקודה המשולשת",
      },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kelvin",
      label: {
        en: "The kelvin: the scales of 1848 and 1854, the changes of 1954 and 2019",
        he: "הקלווין: הסולמות מ־1848 ומ־1854, השינויים ב־1954 וב־2019",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_an_absolute_thermometric_scale.html",
      label: {
        en: "William Thomson, On an Absolute Thermometric Scale (1848), with the footnote on infinite cold",
        he: "ויליאם תומסון, על סולם טמפרטורה מוחלט (1848), עם הערת השוליים על קור אינסופי",
      },
      publisher: "zapatopi.net",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cold",
      label: { en: "Amontons and Lambert on the greatest cold", he: "אמונטון ולמברט על הקור הגדול ביותר" },
      publisher: "Encyclopædia Britannica 1911, via Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermodynamic_temperature",
      label: {
        en: "Amontons, Lambert, Charles and the idea of a lowest temperature",
        he: "אמונטון, למברט, שארל והרעיון של טמפרטורה נמוכה ביותר",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Charles%27s_law",
      label: {
        en: "Gay-Lussac, Charles and Dalton on the expansion of gases",
        he: "גה־ליסאק, שארל ודלטון על התפשטות גזים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Third_law_of_thermodynamics",
      label: {
        en: "The third law and Nernst's statement of 1912",
        he: "החוק השלישי והניסוח של נרנסט מ־1912",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/biographical/",
      label: {
        en: "Walther Nernst and his heat theorem of 1906",
        he: "ולטר נרנסט ומשפט החום שלו מ־1906",
      },
      publisher: "Nobel Prize",
    },
    {
      url: "https://www.nature.com/articles/ncomms14538",
      label: {
        en: "Masanes and Oppenheim, A general derivation and quantification of the third law (2017)",
        he: "מסאנס ואופנהיים, גזירה כללית של החוק השלישי (2017)",
      },
      publisher: "Nature Communications",
    },
    {
      url: "https://en.wikipedia.org/wiki/Magnetic_refrigeration",
      label: { en: "Cooling by switching off a magnet", he: "קירור בכיבוי מגנט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Helium",
      label: {
        en: "Helium: boiling point, zero-point motion and the pressure needed to freeze it",
        he: "הליום: נקודת הרתיחה, תנועת נקודת האפס והלחץ הדרוש להקפאה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heike_Kamerlingh_Onnes",
      label: {
        en: "Kamerlingh Onnes and the liquefaction of helium",
        he: "קמרלינג אונס וניזול ההליום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicstoday.aip.org/features/the-discovery-of-superconductivity",
      label: {
        en: "The discovery of superconductivity, from the notebooks of 1911",
        he: "גילוי מוליכות־העל, מתוך המחברות של 1911",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://en.wikipedia.org/wiki/Superconductivity",
      label: {
        en: "Superconductors and their critical temperatures",
        he: "מוליכי־על והטמפרטורות הקריטיות שלהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Superfluidity",
      label: { en: "Superfluid helium", he: "הליום כנוזל־על" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
      label: {
        en: "The first Bose–Einstein condensates in gases",
        he: "עיבויי בוז–איינשטיין הראשונים בגזים",
      },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_condensate",
      label: {
        en: "Bose–Einstein condensates, with the date and temperature of the first",
        he: "עיבויי בוז–איינשטיין, עם התאריך והטמפרטורה של הראשון",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://interestingengineering.com/space/china-sets-9-7-picokelvin-record-ultracold-atoms-orbit",
      label: {
        en: "The record of 9.7 picokelvin on the Tiangong space station (November 2026)",
        he: "השיא של 9.7 פיקו־קלווין בתחנת החלל טיאנגונג (נובמבר 2026)",
      },
      publisher: "Interesting Engineering",
    },
    {
      url: "https://thebrighterside.news/post/chinas-tiangong-space-station-sets-a-record-with-9-7-picokelvin-quantum-gas/",
      label: {
        en: "What an equivalent temperature is, and what the record does not mean",
        he: "מהי טמפרטורה שקולה, ומה השיא לא אומר",
      },
      publisher: "The Brighter Side of News",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.127.100401",
      label: {
        en: "The earlier record of 38 picokelvin (2021)",
        he: "השיא הקודם של 38 פיקו־קלווין (2021)",
      },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://coldatomlab.jpl.nasa.gov/",
      label: {
        en: "The Cold Atom Laboratory on the International Space Station",
        he: "מעבדת האטומים הקרים בתחנת החלל הבינלאומית",
      },
      publisher: "NASA / JPL",
    },
    {
      url: "https://en.wikipedia.org/wiki/CUORE",
      label: { en: "CUORE and the coldest cubic metre", he: "⁦CUORE⁩ והמטר המעוקב הקר ביותר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://esahubble.org/images/heic0301a/",
      label: {
        en: "The Boomerang Nebula, the coldest known place in nature",
        he: "ערפילית הבומרנג, המקום הקר ביותר הידוע בטבע",
      },
      publisher: "ESA / Hubble",
    },
    {
      url: "https://arxiv.org/abs/0911.1955",
      label: {
        en: "The temperature of the cosmic microwave background",
        he: "הטמפרטורה של קרינת הרקע הקוסמית",
      },
      publisher: "D. J. Fixsen, via arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lowest_temperature_recorded_on_Earth",
      label: {
        en: "The lowest air temperature on Earth",
        he: "טמפרטורת האוויר הנמוכה ביותר על כדור הארץ",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://home.cern/science/engineering/cryogenics-low-temperatures-high-performance",
      label: {
        en: "Cooling the Large Hadron Collider to 1.9 K",
        he: "קירור מאיץ ההדרונים הגדול ל־⁦1.9 K⁩",
      },
      publisher: "CERN",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
      label: {
        en: "Sun fact sheet, with the temperatures of core and surface",
        he: "דף נתונים על השמש, עם הטמפרטורות של הליבה ופני השטח",
      },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Negative_temperature",
      label: { en: "Negative absolute temperature", he: "טמפרטורה מוחלטת שלילית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Orders_of_magnitude_(temperature)",
      label: {
        en: "Temperatures from a trillionth of a kelvin to trillions",
        he: "טמפרטורות מטריליונית הקלווין ועד טריליונים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: {
        en: "Vapour pressures of nitrogen and hydrogen, used in the first figure",
        he: "לחצי האדים של חנקן ומימן, ששימשו באיור הראשון",
      },
      publisher: "NIST",
    },
  ],
};
