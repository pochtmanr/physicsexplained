import type { TermArticle } from "./types";

const SECOND_LAW = { branchSlug: "thermodynamics", topicSlug: "the-second-law" } as const;
const FIRST_LAW = { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" } as const;

export const perpetualMotion: TermArticle = {
  seo: {
    title: { en: "Perpetual Motion Machines: Types, History, Why They Fail", he: "תנועה נצחית: סוגי המכונות, ההיסטוריה ולמה הן נכשלות" },
    description: { en: "A perpetual motion machine would run for ever and do work for nothing. The first and second kind, the famous wheels and frauds, and where each fails.", he: "מכונת תנועה נצחית הייתה פועלת לנצח ועושה עבודה בחינם. הסוג הראשון והסוג השני, הגלגלים וההונאות המפורסמים, והמקום שבו כל אחד נכשל." },
  },
  definition: [
    { en: "A perpetual motion machine is a device that would keep running and doing work for ever without using anything up. None has ever worked, and the laws of physics say that none can.", he: "מכונת תנועה נצחית (פרפטואום מובילה) היא מתקן שהיה ממשיך לפעול ולעשות עבודה לנצח בלי לצרוך שום דבר. אף מכונה כזאת לא עבדה מעולם, וחוקי הפיזיקה אומרים שאף אחת לא יכולה לעבוד." },
    { en: "The best-known design is the overbalanced wheel. Weights on hinged arms swing outwards on the side that goes down and fold in on the side that goes up. The outer weights pull harder, so it seems that the wheel must turn by itself. The catch is easy to miss: there are more weights on the side going up.", he: "התכנון המוכר ביותר הוא הגלגל הלא מאוזן. משקולות על זרועות עם צירים נפתחות החוצה בצד שיורד ומתקפלות פנימה בצד שעולה. המשקולות החיצוניות מושכות חזק יותר, ולכן נראה שהגלגל חייב להסתובב מעצמו. את המלכוד קל לפספס: בצד שעולה יש יותר משקולות." },
    {
      scene: "OverbalancedWheelScene",
      caption: { en: "An overbalanced wheel, weighed at every angle of one turn. Near the start three weights help it on and five hold it back. The solid curve adds up all their turning effects. It never rises above zero here, and on average it is negative: somebody has to put in 19.6 J for every turn.", he: "גלגל לא מאוזן, שנשקל בכל זווית של סיבוב אחד. קרוב להתחלה שלוש משקולות עוזרות לו וחמש מעכבות אותו. העקומה הרציפה מסכמת את המומנטים של כולן. כאן היא אף פעם לא עולה מעל אפס, ובממוצע היא שלילית: מישהו צריך להשקיע ⁦19.6 J⁩ בכל סיבוב." },
    },
    { en: "Motion that never ends is not the problem. A planet circles its star for billions of years, and the electrons in an atom never come to rest. What is impossible is to draw work from such motion for ever, or to keep a machine with friction going, without a supply.", he: "הבעיה אינה תנועה שלא נגמרת. כוכב לכת מקיף את הכוכב שלו מיליארדי שנים, והאלקטרונים באטום אף פעם לא נחים. מה שבלתי אפשרי הוא להפיק עבודה מתנועה כזאת לנצח, או להמשיך להפעיל מכונה שיש בה חיכוך, בלי אספקה." },
  ],
  sections: [
    {
      title: { en: "The first kind: work from nothing", he: "הסוג הראשון: עבודה יש מאין" },
      blocks: [
        { en: "A machine of the first kind gives out more energy than it takes in. Wheels with weights belong here, and so do pumps that lift the water for their own water wheel and motors that drive the generator that feeds them. They break the [[term:first-law-of-thermodynamics|first law of thermodynamics]], the [[term:conservation-of-energy|conservation of energy]].", he: "מכונה מהסוג הראשון נותנת יותר אנרגיה ממה שהיא מקבלת. לכאן שייכים גלגלים עם משקולות, משאבות שמעלות את המים של גלגל המים של עצמן, ומנועים שמניעים את הגנרטור שמזין אותם. הם שוברים את [[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]], כלומר את [[term:conservation-of-energy|שימור האנרגיה]]." },
        { en: "For a machine driven by weights you can see it without looking inside. After one turn every weight is back at its old height, so [[term:potential-energy|gravity]] has given exactly as much on the way down as it took on the way up. That leaves nothing for friction, let alone for useful work. In the hinged wheel each arm also flops over once in every turn, and the energy of that fall is lost as heat and noise. The clever part of the design makes it worse than a plain wheel.", he: "במכונה שמשקולות מניעות אפשר לראות זאת בלי להסתכל פנימה. אחרי סיבוב אחד כל משקולת חזרה לגובה הקודם שלה, ולכן [[term:potential-energy|הכבידה]] נתנה בדרך למטה בדיוק מה שלקחה בדרך למעלה. לא נשאר דבר לחיכוך, ובוודאי לא לעבודה מועילה. בגלגל עם הצירים כל זרוע גם נופלת לצד השני פעם אחת בכל סיבוב, והאנרגיה של הנפילה הזאת אובדת כחום וכרעש. החלק המתוחכם של התכנון עושה אותו גרוע יותר מגלגל פשוט." },
      ],
    },
    {
      title: { en: "The second kind: work from one source of heat", he: "הסוג השני: עבודה ממקור חום אחד" },
      blocks: [
        { en: "A machine of the second kind has a balanced energy account. It would take heat from the air or the sea and turn all of it into work. A ship could sail by cooling the water around it. No energy would be created, and the supply would be practically endless.", he: "למכונה מהסוג השני יש חשבון אנרגיה מאוזן. היא הייתה לוקחת חום מהאוויר או מהים והופכת את כולו לעבודה. ספינה הייתה יכולה לשוט בכך שתקרר את המים שסביבה. שום אנרגיה לא הייתה נוצרת, והאספקה הייתה כמעט אינסופית." },
        { en: "The [[term:second-law-of-thermodynamics|second law]] rules it out, in the form called the [[term:kelvin-planck-statement|Kelvin–Planck statement]]. An engine has to pass on part of its heat to something colder. If everything within reach is equally warm, it stands still.", he: "[[term:second-law-of-thermodynamics|החוק השני]] שולל אותה, בצורה שנקראת [[term:kelvin-planck-statement|ניסוח קלווין–פלאנק]]. מנוע חייב להעביר חלק מהחום שלו למשהו קר יותר. אם כל מה שבהישג יד חם באותה מידה, הוא עומד." },
        {
          scene: "PerpetualMotionScene",
          caption: { en: "The engine that runs on sea water, with and without a colder place. On the warm surface water alone it does nothing at all. Give it water at 5 °C from the deep and it runs, but of 1000 J taken in, at most 67 J becomes work. That makes it an ordinary heat engine.", he: "המנוע שפועל על מי ים, עם מקום קר יותר ובלעדיו. על מי השטח החמים לבדם הוא לא עושה כלום. תנו לו מים ב־⁦5 °C⁩ מהעומק והוא יפעל, אבל מתוך ⁦1000 J⁩ שהוא קולט, לכל היותר ⁦67 J⁩ נעשים עבודה. בכך הוא מנוע חום רגיל." },
        },
        { en: "The [[/thermodynamics/the-second-law|topic on the second law]] tells the story of the Zeromotor, a machine of this kind that was recommended to the US Navy.", he: "[[/thermodynamics/the-second-law|העמוד על החוק השני]] מספר את סיפורו של ה־Zeromotor, מכונה מהסוג הזה שהומלצה לצי של ארצות הברית." },
      ],
    },
    {
      title: { en: "Machines that seemed to work", he: "מכונות שנראה שהן עובדות" },
      blocks: [
        { en: "Some were honest and had a hidden supply. James Cox, a London jeweller, showed a clock in the 1760s that never had to be wound. It was driven by changes in the pressure of the air, through a barometer holding 68 kg of mercury. The Beverly Clock in Dunedin, New Zealand, has not been wound since 1864 and lives on the daily rise and fall of the temperature. An electric bell in Oxford has been ringing almost without a break since 1840, on a battery that is running down very slowly.", he: "חלקן היו כנות, והייתה להן אספקה נסתרת. ג׳יימס קוקס, צורף מלונדון, הציג בשנות ה־60 של המאה ה־18 שעון שמעולם לא היה צריך למתוח. הניעו אותו שינויים בלחץ האוויר, דרך ברומטר שהכיל ⁦68 kg⁩ של כספית. את שעון בוורלי שבדנידן, ניו זילנד, לא מתחו מאז 1864, והוא חי מהעלייה ומהירידה היומית של הטמפרטורה. פעמון חשמלי באוקספורד מצלצל כמעט בלי הפסקה מאז 1840, על סוללה שמתרוקנת לאט מאוד." },
        { en: "Others were frauds. The most famous belonged to Johann Bessler, who called himself Orffyreus. In November 1717 his great wheel was locked and sealed in a room of a castle near Kassel. When the room was opened in January it was still turning. Scholars of the first rank were impressed, among them [[person:gottfried-wilhelm-leibniz|Leibniz]], who had seen an earlier wheel. Ten years later Bessler's maid left his house and said that she, his wife, his brother and Bessler himself had turned the wheels from the next room. How it was done was never fully cleared up.", he: "אחרות היו הונאות. המפורסמת מכולן הייתה של יוהאן בסלר, שקרא לעצמו אורפיראוס. בנובמבר 1717 ננעל ונחתם הגלגל הגדול שלו בחדר בטירה ליד קאסל. כשנפתח החדר בינואר, הגלגל עדיין הסתובב. מלומדים מהשורה הראשונה התרשמו, ביניהם [[person:gottfried-wilhelm-leibniz|לייבניץ]], שראה גלגל מוקדם יותר. עשר שנים אחר כך עזבה המשרתת של בסלר את ביתו ואמרה שהיא, אשתו, אחיו ובסלר עצמו סובבו את הגלגלים מהחדר הסמוך. איך זה נעשה לא התברר עד הסוף." },
        { en: "In 1813 the engineer Robert Fulton pulled some strips of wood from Charles Redheffer's machine in New York. Behind them he found a belt that ran through the wall to an attic, where a man was turning a crank.", he: "ב־1813 משך המהנדס רוברט פולטון כמה פסי עץ מהמכונה של צ׳רלס רדהפר בניו יורק. מאחוריהם מצא רצועה שעברה דרך הקיר אל עליית גג, ושם סובב אדם ארכובה." },
      ],
    },
    {
      title: { en: "What the failures were good for", he: "למה הכישלונות היו טובים" },
      blocks: [
        { en: "The impossible machine turned out to be a powerful tool. In 1586 [[person:simon-stevin|Simon Stevin]] laid a loop of balls over two slopes of different steepness. If the loop started to slide it would slide for ever, which he took to be absurd. So it must balance, and from that he read off the force on a slope. In 1824 [[person:sadi-carnot|Sadi Carnot]] reasoned in the same way about engines, and in 1847 [[person:hermann-von-helmholtz|Hermann von Helmholtz]] about energy itself.", he: "המכונה הבלתי אפשרית התגלתה ככלי רב עוצמה. ב־1586 הניח [[person:simon-stevin|סימון סטווין]] לולאה של כדורים על שני מדרונות בעלי שיפוע שונה. אילו הלולאה הייתה מתחילה להחליק היא הייתה מחליקה לנצח, וזה נראה לו אבסורד. לכן היא חייבת להיות מאוזנת, ומזה קרא את הכוח שפועל על מדרון. ב־1824 חשב [[person:sadi-carnot|סאדי קרנו]] באותה דרך על מנועים, וב־1847 [[person:hermann-von-helmholtz|הרמן פון הלמהולץ]] על האנרגיה עצמה." },
        { en: "In 1775 the Academy of Sciences in Paris announced that it would no longer look at proposals for perpetual motion. Patent offices are still sent them. The rules of the United States Patent Office say that a working model is not normally required, \"with the exception of cases involving perpetual motion\". The European Patent Office objects because a machine that contradicts the laws of physics cannot be used in industry.", he: "ב־1775 הודיעה האקדמיה למדעים בפריז שלא תבחן עוד הצעות לתנועה נצחית. למשרדי פטנטים שולחים אותן עד היום. בכללים של משרד הפטנטים של ארצות הברית כתוב שבדרך כלל לא נדרש דגם עובד, ״למעט מקרים שעניינם תנועה נצחית״. משרד הפטנטים האירופי מתנגד מפני שמכונה שסותרת את חוקי הפיזיקה אינה יכולה לשמש בתעשייה." },
        { en: "To test a new design you do not have to find the flaw in the mechanism. Draw a boundary round the whole machine and ask what crosses it: fuel, current, light, air, warmth. If nothing goes in, no work can come out for long. If only heat goes in, ask where the colder place is.", he: "כדי לבדוק תכנון חדש אין צורך למצוא את הפגם במנגנון. ציירו גבול סביב המכונה כולה ושאלו מה חוצה אותו: דלק, זרם, אור, אוויר, חום. אם שום דבר לא נכנס, שום עבודה לא תצא לאורך זמן. אם נכנס רק חום, שאלו איפה המקום הקר יותר." },
      ],
    },
  ],
  formulas: [
    {
      tex: "W_{\\text{out}} = Q_{\\text{in}} - Q_{\\text{out}}",
      text: { en: "Any machine that returns to its starting state can only give out what it has received. With nothing coming in, the work is zero. A machine of the first kind would break this.", he: "כל מכונה שחוזרת למצב ההתחלה שלה יכולה לתת רק מה שקיבלה. כשלא נכנס דבר, העבודה היא אפס. מכונה מהסוג הראשון הייתה שוברת את זה." },
      topic: FIRST_LAW,
    },
    {
      tex: "W_{\\text{out}} \\le Q_{\\text{in}}\\left(1 - \\frac{T_c}{T_h}\\right)",
      text: { en: "The most work from heat, with temperatures in kelvin. If there is no colder place the two temperatures are equal and the work is zero. A machine of the second kind would break this.", he: "העבודה המרבית מחום, עם טמפרטורות בקלווין. אם אין מקום קר יותר, שתי הטמפרטורות שוות והעבודה היא אפס. מכונה מהסוג השני הייתה שוברת את זה." },
      topic: SECOND_LAW,
    },
    {
      tex: "E_{\\text{lost}} = n\\,m g \\ell\\,(1 - \\cos\\beta)",
      text: { en: "Energy lost in one slow turn by a wheel with n weights of mass m, on arms of length ℓ that can fold back by the angle β. For eight weights of 1 kg on arms of 25 cm that fold by 90° it is 19.6 J.", he: "האנרגיה שאובדת בסיבוב איטי אחד של גלגל עם n משקולות שמסת כל אחת מהן m, על זרועות באורך ℓ שיכולות להתקפל לאחור בזווית β. לשמונה משקולות של ⁦1 kg⁩ על זרועות של ⁦25 cm⁩ שמתקפלות ב־90° היא ⁦19.6 J⁩." },
    },
  ],
  table: {
    title: { en: "Famous machines and what really drove them", he: "מכונות מפורסמות ומה הניע אותן באמת" },
    intro: { en: "Every one that ran had a supply of energy, hidden or overlooked.", he: "לכל מכונה שפעלה הייתה אספקת אנרגיה, נסתרת או כזאת שלא שמו לב אליה." },
    header: [
      { en: "Machine", he: "המכונה" },
      { en: "Year", he: "השנה" },
      { en: "What drove it", he: "מה הניע אותה" },
    ],
    rows: [
      [{ en: "Wheel of Orffyreus, Kassel", he: "הגלגל של אורפיראוס, קאסל" }, "1717", { en: "People in the next room, according to his maid", he: "אנשים בחדר הסמוך, לפי המשרתת שלו" }],
      [{ en: "Cox's clock, London", he: "השעון של קוקס, לונדון" }, { en: "1760s", he: "שנות ה־60 של המאה ה־18" }, { en: "Changes in air pressure", he: "שינויים בלחץ האוויר" }],
      [{ en: "Redheffer's machine, New York", he: "המכונה של רדהפר, ניו יורק" }, "1813", { en: "A man turning a crank in the attic", he: "אדם שסובב ארכובה בעליית הגג" }],
      [{ en: "Oxford Electric Bell", he: "הפעמון החשמלי של אוקספורד" }, "1840", { en: "Two dry batteries", he: "שתי סוללות יבשות" }],
      [{ en: "Beverly Clock, Dunedin", he: "שעון בוורלי, דנידן" }, "1864", { en: "Daily changes of temperature", he: "שינויי הטמפרטורה היומיים" }],
      [{ en: "Newman's energy machine, USA", he: "מכונת האנרגיה של ניומן, ארצות הברית" }, "1986", { en: "Its battery pack: tested, it gave less than it took", he: "מארז הסוללות שלה: בבדיקה היא נתנה פחות ממה שלקחה" }],
    ],
  },
  timeline: [
    {
      year: { en: "about 1150", he: "בערך 1150" },
      title: { en: "A wheel with shifting weights", he: "גלגל עם משקולות נודדות" },
      text: { en: "The Indian mathematician and astronomer Bhāskara II describes a wheel that would turn for ever. A similar wheel appears in the sketchbook of the French builder Villard de Honnecourt in the 13th century.", he: "המתמטיקאי והאסטרונום ההודי בהסקרה השני מתאר גלגל שיסתובב לנצח. גלגל דומה מופיע במחברת הרישומים של הבנאי הצרפתי וילאר דה הונקור במאה ה־13." },
    },
    {
      year: "1586",
      title: { en: "Stevin turns it round", he: "סטווין הופך את הטיעון" },
      text: { en: "[[person:simon-stevin|Simon Stevin]] uses the impossibility of endless motion to prove how weights balance on a slope.", he: "[[person:simon-stevin|סימון סטווין]] משתמש בכך שתנועה בלי סוף היא בלתי אפשרית כדי להוכיח איך משקולות מתאזנות על מדרון." },
    },
    {
      year: "1717",
      title: { en: "The sealed room", he: "החדר החתום" },
      text: { en: "The wheel of Orffyreus is found still turning after weeks behind sealed doors. He asks 100,000 thalers for the secret, and never sells it.", he: "הגלגל של אורפיראוס נמצא עדיין מסתובב אחרי שבועות מאחורי דלתות חתומות. הוא מבקש 100,000 טאלר תמורת הסוד, ואף פעם לא מוכר אותו." },
    },
    {
      year: "1775",
      title: { en: "Paris has had enough", he: "לפריז נמאס" },
      text: { en: "The Academy of Sciences stops accepting proposals for perpetual motion.", he: "האקדמיה למדעים מפסיקה לקבל הצעות לתנועה נצחית." },
    },
    {
      year: "1851",
      title: { en: "An engine that cools the sea", he: "מנוע שמקרר את הים" },
      text: { en: "[[person:lord-kelvin|William Thomson]] describes the machine that would exist if his axiom were false: one that does work by cooling the sea or the earth.", he: "[[person:lord-kelvin|ויליאם תומסון]] מתאר את המכונה שהייתה קיימת אילו האקסיומה שלו הייתה שגויה: מכונה שעושה עבודה בקירור הים או האדמה." },
    },
    {
      year: "1897",
      title: { en: "The second kind gets its name", he: "הסוג השני מקבל שם" },
      text: { en: "In his textbook [[person:max-planck|Max Planck]] speaks of perpetual motion of the second kind, following a proposal by [[person:wilhelm-ostwald|Wilhelm Ostwald]].", he: "בספר הלימוד שלו [[person:max-planck|מקס פלאנק]] מדבר על תנועה נצחית מהסוג השני, לפי הצעה של [[person:wilhelm-ostwald|וילהלם אוסטוולד]]." },
    },
    {
      year: "1986",
      title: { en: "Tested by order of a court", he: "נבדקה בצו של בית משפט" },
      text: { en: "The US National Bureau of Standards measures Joseph Newman's machine and finds that it always gives out less energy than its batteries put in.", he: "הלשכה הלאומית לתקנים של ארצות הברית מודדת את המכונה של ג׳וזף ניומן ומוצאת שהיא תמיד נותנת פחות אנרגיה ממה שהסוללות שלה מכניסות." },
    },
  ],
  questions: [
    {
      question: { en: "Why is perpetual motion impossible?", he: "למה תנועה נצחית היא בלתי אפשרית?" },
      answer: { en: "Because energy cannot be made from nothing, and because heat cannot be turned into work without a colder place to send some of it. Every real machine also loses a little to friction, so without a supply it stops.", he: "כי אי אפשר ליצור אנרגיה יש מאין, וכי אי אפשר להפוך חום לעבודה בלי מקום קר יותר לשלוח אליו חלק ממנו. כל מכונה אמיתית גם מאבדת מעט בחיכוך, ולכן בלי אספקה היא נעצרת." },
    },
    {
      question: { en: "What is the difference between the first and second kind?", he: "מה ההבדל בין הסוג הראשון לסוג השני?" },
      answer: { en: "The first kind would create energy, which the first law forbids. The second kind would only turn heat from a single source into work. Its energy adds up, but the second law forbids it.", he: "הסוג הראשון היה יוצר אנרגיה, ואת זה אוסר החוק הראשון. הסוג השני רק היה הופך לעבודה חום ממקור אחד. חשבון האנרגיה שלו מסתדר, אבל החוק השני אוסר אותו." },
    },
    {
      question: { en: "Has anyone ever built a perpetual motion machine?", he: "האם מישהו בנה פעם מכונת תנועה נצחית?" },
      answer: { en: "No. Some clocks and bells have run for more than 150 years without being wound, but each has a supply: a battery, or changes in the temperature or pressure of the air.", he: "לא. יש שעונים ופעמונים שפועלים יותר מ־150 שנה בלי שמתחו אותם, אבל לכל אחד מהם יש אספקה: סוללה, או שינויים בטמפרטורה או בלחץ של האוויר." },
    },
    {
      question: { en: "Can magnets make a perpetual motion machine?", he: "האם אפשר לבנות מכונת תנועה נצחית ממגנטים?" },
      answer: { en: "No. A permanent magnet pulls something in and then holds on to it just as strongly. Over a full turn the pull gives as much energy as it takes back, so nothing is left to beat friction.", he: "לא. מגנט קבוע מושך משהו אליו, ואחר כך מחזיק בו באותו כוח. בסיבוב שלם המשיכה נותנת בדיוק את האנרגיה שהיא לוקחת בחזרה, ולכן לא נשאר דבר כדי לגבור על החיכוך." },
    },
    {
      question: { en: "Do the planets move perpetually?", he: "האם כוכבי הלכת נעים לנצח?" },
      answer: { en: "Very nearly, because almost nothing slows them down in space. They are not perpetual motion machines, since they do no work for anyone. If you drew energy from an orbit, the orbit would shrink.", he: "כמעט, כי כמעט שום דבר לא מאט אותם בחלל. הם אינם מכונות תנועה נצחית, כי הם לא עושים עבודה בשביל אף אחד. אילו הייתם מפיקים אנרגיה ממסלול, המסלול היה מתכווץ." },
    },
    {
      question: { en: "Can you patent a perpetual motion machine?", he: "האם אפשר לרשום פטנט על מכונת תנועה נצחית?" },
      answer: { en: "In practice no. The United States Patent Office may demand a working model, which it hardly ever does for other inventions, and the European Patent Office treats a machine that contradicts the laws of physics as one that has no use in industry.", he: "בפועל לא. משרד הפטנטים של ארצות הברית רשאי לדרוש דגם עובד, דבר שכמעט אף פעם אינו עושה בהמצאות אחרות, ומשרד הפטנטים האירופי רואה במכונה שסותרת את חוקי הפיזיקה מכונה שאין לה שימוש בתעשייה." },
    },
  ],
  related: ["kelvin-planck-statement", "conservation-of-energy", "first-law-of-thermodynamics", "second-law-of-thermodynamics", "heat-engine", "clausius-statement", "maxwells-demon", "torque"],
  links: [
    { url: "https://arxiv.org/pdf/1301.3097", label: { en: "Jenkins, The mechanical career of Councillor Orffyreus, confidence man (2013), with the early history", he: "ג׳נקינס, הקריירה המכנית של היועץ אורפיראוס, נוכל (2013), עם ההיסטוריה המוקדמת, באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Johann_Bessler", label: { en: "Johann Bessler and the test in Kassel", he: "יוהאן בסלר והמבחן בקאסל" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/History_of_perpetual_motion_machines", label: { en: "History of perpetual motion machines: Paris 1775, Redheffer and others", he: "ההיסטוריה של מכונות תנועה נצחית: פריז 1775, רדהפר ואחרים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Bh%C4%81skara%27s_wheel", label: { en: "Bhāskara's wheel", he: "הגלגל של בהסקרה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Cox%27s_timepiece", label: { en: "Cox's clock and its barometer", he: "השעון של קוקס והברומטר שלו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Beverly_Clock", label: { en: "The Beverly Clock", he: "שעון בוורלי" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Oxford_Electric_Bell", label: { en: "The Oxford Electric Bell", he: "הפעמון החשמלי של אוקספורד" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Newman%27s_energy_machine", label: { en: "Newman's machine and the test of 1986", he: "המכונה של ניומן והבדיקה מ־1986" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Simon_Stevin", label: { en: "Simon Stevin and the loop of balls", he: "סימון סטווין ולולאת הכדורים" }, publisher: "Wikipedia" },
    { url: "https://www.uspto.gov/web/offices/pac/mpep/s608.html", label: { en: "Manual of Patent Examining Procedure, on models", he: "המדריך לבוחני פטנטים, על דגמים" }, publisher: "US Patent and Trademark Office" },
    { url: "https://www.epo.org/en/legal/guidelines-epc/2024/g_iii_1.html", label: { en: "Guidelines for Examination, G-III 1: industrial application", he: "ההנחיות לבחינה, ⁦G-III 1⁩: שימוש בתעשייה" }, publisher: "European Patent Office" },
    { url: "https://archive.org/stream/treatiseonthermo00planrich/treatiseonthermo00planrich_djvu.txt", label: { en: "Planck, Treatise on Thermodynamics, section 116, on the second kind", he: "פלאנק, ספר על תרמודינמיקה, סעיף 116, על הסוג השני" }, publisher: "Internet Archive" },
  ],
};
