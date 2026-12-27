import type { TermArticle } from "./types";

const TOPIC = { branchSlug: "thermodynamics", topicSlug: "brownian-motion" } as const;

export const brownianMotion: TermArticle = {
  seo: {
    title: { en: "What Is Brownian Motion? Definition, Speed and Examples", he: "מהי תנועה בראונית? הגדרה, מהירות ודוגמאות" },
    description: { en: "Brownian motion is the endless random jitter of tiny particles in a liquid or gas. What causes it, how far a grain gets, and which sizes show it.", he: "תנועה בראונית היא הריצוד האקראי והבלתי פוסק של חלקיקים זעירים בנוזל או בגז. מה גורם לה, כמה רחוק מגיע גרגיר, ובאילו גדלים רואים אותה." },
  },
  definition: [
    { en: "Brownian motion is the endless, irregular jitter of small particles in a liquid or a gas. Look at a drop of thinned milk or muddy water through a microscope: the smallest specks tremble and drift about, each in its own way, and never come to rest. No current carries them, and nothing in them is alive.", he: "תנועה בראונית היא הריצוד הבלתי פוסק והלא סדיר של חלקיקים קטנים בנוזל או בגז. הסתכלו במיקרוסקופ על טיפה של חלב מהול או של מים עכורים: הנקודות הקטנות ביותר רועדות ונודדות, כל אחת בדרכה, ולא נחות אף פעם. שום זרם לא נושא אותן, ושום דבר בהן אינו חי." },
    { en: "The molecules of the liquid do it. They strike a speck from every side about $10^{20}$ times a second, and the blows never quite cancel. What is left over pushes it now this way, now that. The molecules are far too small for such a microscope. The speck shows us that they are there and that they move.", he: "המולקולות של הנוזל עושות את זה. הן מכות בגרגיר מכל צד בערך $10^{20}$ פעמים בשנייה, והמכות אף פעם לא מתקזזות לגמרי. מה שנשאר דוחף אותו פעם לכאן ופעם לשם. המולקולות עצמן קטנות הרבה מכדי לראות אותן במיקרוסקופ כזה. הגרגיר מראה לנו שהן שם ושהן נעות." },
    {
      scene: "BrownianWalkScene",
      caption: { en: "The path of one grain, marked at equal intervals. A simulated grain one thousandth of a millimetre across wanders in water for 25 minutes. Straight lines join the places where it was marked. Mark it more often and the line grows longer, though the grain has done nothing different. The dashed ring is the typical distance of many such grains.", he: "המסלול של גרגיר אחד, מסומן במרווחי זמן שווים. גרגיר מדומה בקוטר של אלפית המילימטר נודד במים במשך 25 דקות. קווים ישרים מחברים את המקומות שבהם סומן. סמנו אותו לעיתים קרובות יותר והקו מתארך, אף שהגרגיר לא עשה דבר אחר. הטבעת המקווקוות היא המרחק האופייני של גרגירים רבים כאלה." },
    },
    { en: "The path has no direction and no plan. Each bit of it is independent of the one before, which makes it a [[term:random-walk|random walk]]. Many particles that wander like this spread out, and that is [[term:diffusion|diffusion]].", he: "למסלול אין כיוון ואין תוכנית. כל קטע בו בלתי תלוי בקודמו, ולכן הוא [[term:random-walk|הילוך אקראי]]. חלקיקים רבים שנודדים כך מתפשטים, וזו [[term:diffusion|דיפוזיה]]." },
  ],
  sections: [
    {
      title: { en: "How far a grain gets", he: "כמה רחוק מגיע גרגיר" },
      blocks: [
        { en: "Take a grain $1\\ \\mu\\text{m}$ across in water at 20 °C. In a second it moves about $0.9\\ \\mu\\text{m}$ along any one line, roughly its own width. In a minute it does not get sixty times as far but only eight times, $7\\ \\mu\\text{m}$, because most of its little moves undo each other. The distance grows with the *square root* of the time. To get twice as far takes four times as long.", he: "קחו גרגיר בקוטר $1\\ \\mu\\text{m}$ במים ב־⁦20 °C⁩. בשנייה הוא זז בערך $0.9\\ \\mu\\text{m}$ לאורך כל קו שתבחרו, בערך כמו הרוחב שלו. בדקה הוא לא מגיע רחוק פי שישים אלא רק פי שמונה, $7\\ \\mu\\text{m}$, כי רוב הצעדים הקטנים שלו מבטלים זה את זה. המרחק גדל עם ה*שורש* של הזמן. כדי להגיע רחוק פי שניים צריך פי ארבעה זמן." },
        { en: "The rule for the mean square of the distance along one line is $\\langle x^2\\rangle = 2Dt$. The number $D$, the diffusion coefficient, says how lively the grain is. For this one it is $4.3 \\times 10^{-13}\\ \\text{m}^2/\\text{s}$. It grows with the temperature and falls with the size of the grain and the [[term:viscosity|viscosity]] of the liquid, as the [[term:einstein-relation|Einstein relation]] says. What the grain is made of does not matter.", he: "הכלל לממוצע ריבועי המרחק לאורך קו אחד הוא $\\langle x^2\\rangle = 2Dt$. המספר $D$, מקדם הדיפוזיה, אומר כמה הגרגיר תוסס. לגרגיר הזה הוא $4.3 \\times 10^{-13}\\ \\text{m}^2/\\text{s}$. הוא גדל עם הטמפרטורה, וקטן עם גודל הגרגיר ועם [[term:viscosity|הצמיגות]] של הנוזל, כפי שאומר [[term:einstein-relation|יחס איינשטיין]]. ממה הגרגיר עשוי, זה לא משנה." },
        { en: "So how fast does it move? The question has a trap in it. A grain of this size shares in the heat of the water and darts at about 5 mm/s. But the water brakes every dart in less than a ten-millionth of a second. A person at a microscope sees only the sum of countless darts and would guess at micrometres per second. The guess depends on how often one looks, so it is not a speed of the grain at all.", he: "אז באיזו מהירות הוא נע? בשאלה הזאת יש מלכודת. גרגיר בגודל הזה שותף לחום של המים ומזנק בערך ב־⁦5 mm/s⁩. אבל המים בולמים כל זינוק בפחות מעשירית מיליונית השנייה. מי שיושב ליד מיקרוסקופ רואה רק את הסכום של אינספור זינוקים, והיה מנחש מיקרומטרים בשנייה. הניחוש תלוי בתדירות שבה מסתכלים, ולכן הוא איננו מהירות של הגרגיר בכלל." },
      ],
    },
    {
      title: { en: "Why only small things dance", he: "למה רק דברים קטנים מרקדים" },
      blocks: [
        { en: "Sand does not jitter, and neither do we. The blows on a large body are more numerous and cancel better, and its weight takes over. Two distances can be compared. In a given time a grain wanders some way by Brownian motion and sinks some way under its own weight, at the steady speed that [[term:stokes-law|Stokes' law]] gives.", he: "חול לא מרצד, וגם אנחנו לא. המכות על גוף גדול רבות יותר ומתקזזות טוב יותר, והמשקל שלו תופס את הפיקוד. אפשר להשוות שני מרחקים. בזמן נתון גרגיר נודד מרחק מסוים בתנועה בראונית, ושוקע מרחק מסוים בגלל משקלו, במהירות הקבועה ש[[term:stokes-law|חוק סטוקס]] נותן." },
        { en: "The two go opposite ways with size. A grain ten times wider sinks a hundred times as fast, but wanders only a third as far.", he: "עם הגודל השניים הולכים לכיוונים הפוכים. גרגיר רחב פי עשרה שוקע מהר פי מאה, אבל נודד רק שליש מהמרחק." },
        {
          scene: "WanderOrSinkScene",
          caption: { en: "Wandering wins for small grains, sinking for large ones. The two lines give the distance a grain in still water covers in the time you choose, against its diameter. For quartz and one second they cross at 1 µm. A longer time or a denser grain moves the crossing to smaller sizes.", he: "הנדידה מנצחת בגרגירים קטנים, השקיעה בגדולים. שני הקווים נותנים את המרחק שגרגיר במים עומדים עובר בזמן שתבחרו, מול הקוטר שלו. בקוורץ ובשנייה אחת הם נחתכים ב־⁦1 µm⁩. זמן ארוך יותר או גרגיר צפוף יותר מזיזים את החיתוך לגדלים קטנים יותר." },
        },
        { en: "For quartz in water the two are equal after one second at a diameter of $1\\ \\mu\\text{m}$. That is why the finest clay clouds a pond for weeks while sand is on the bottom in seconds. A lighter grain can be larger and still dance. Paint, ink and milk owe some of their patience to this. The grains or droplets in them are small, and Brownian motion keeps stirring them.", he: "בקוורץ במים השניים שווים אחרי שנייה אחת בקוטר של $1\\ \\mu\\text{m}$. לכן החרסית הדקה ביותר מעכירה בריכה במשך שבועות, והחול נמצא על הקרקעית בתוך שניות. גרגיר קל יותר יכול להיות גדול יותר ועדיין לרקד. צבע, דיו וחלב חייבים לזה חלק מהסבלנות שלהם. הגרגירים או הטיפות שבהם קטנים, והתנועה הבראונית ממשיכה לערבב אותם." },
        { en: "In a closed vessel small grains never all settle. They end up as a tiny atmosphere, dense at the bottom and thinner higher up. [[person:jean-baptiste-perrin|Jean Perrin]] counted such grains level by level and got [[term:avogadro-number|Avogadro's number]] out of the count.", he: "בכלי סגור גרגירים קטנים לא שוקעים כולם אף פעם. בסוף הם יוצרים אטמוספרה זעירה, צפופה למטה ודלילה יותר למעלה. [[person:jean-baptiste-perrin|ז׳אן בטיסט פרן]] ספר גרגירים כאלה מפלס אחר מפלס, והוציא מהספירה את [[term:avogadro-number|מספר אבוגדרו]]." },
      ],
    },
    {
      title: { en: "Where it can be seen, and where not", he: "היכן אפשר לראות אותה, והיכן לא" },
      blocks: [
        { en: "Good examples are smoke in a small glass cell lit from the side, droplets of fat in thinned milk, fine clay in water, and beads of plastic made for the purpose. In living cells everything small is jostled in the same way, and many molecules find their partners by it alone.", he: "דוגמאות טובות הן עשן בתא זכוכית קטן שמואר מהצד, טיפות שומן בחלב מהול, חרסית דקה במים, וחרוזי פלסטיק שמייצרים במיוחד לשם כך. בתאים חיים כל דבר קטן מיטלטל באותה דרך, והרבה מולקולות מוצאות את בנות הזוג שלהן רק בזכות זה." },
        { en: "Dust in a sunbeam is a poor example, though it is a very old one. The Roman poet Lucretius took its dance as a sign of atoms about 60 BC. The idea was brilliant, but most of what we see there is carried by currents of air. Pollen is another false friend. [[person:robert-brown|Robert Brown]] did not see whole pollen grains jump. He watched far smaller particles that come from *inside* them, about 6 to 8 micrometres long.", he: "אבק בקרן שמש הוא דוגמה גרועה, אף שהיא עתיקה מאוד. המשורר הרומי לוקרטיוס ראה בריקוד שלו סימן לאטומים, בערך בשנת 60 לפנה״ס. הרעיון היה מבריק, אבל את רוב מה שאנחנו רואים שם נושאים זרמי אוויר. גם אבקת פרחים מטעה. [[person:robert-brown|רוברט בראון]] לא ראה גרגירי אבקה שלמים קופצים. הוא צפה בחלקיקים קטנים הרבה יותר, שבאים מ*תוכם*, באורך של בערך 6 עד 8 מיקרומטר." },
        { en: "The jitter has become a measuring tool. In *dynamic light scattering* a laser shines into a liquid, and the scattered light flickers as the particles move. Small ones make it flicker faster. From the flicker follow $D$ and the size, for particles that no ordinary microscope can show.", he: "הריצוד נעשה כלי מדידה. ב*פיזור אור דינמי* מאירים נוזל בלייזר, והאור המפוזר מהבהב כשהחלקיקים נעים. חלקיקים קטנים גורמים לו להבהב מהר יותר. מההבהוב מקבלים את $D$ ואת הגודל, גם של חלקיקים ששום מיקרוסקופ רגיל לא יכול להראות." },
      ],
    },
    {
      title: { en: "Why it settled a quarrel", he: "למה היא הכריעה ויכוח" },
      blocks: [
        { en: "Brown described the motion in 1827 and proved what it was not. It went on in powdered glass and in a chip of the Sphinx, so it was not life. It went on in a droplet sealed in oil, so it was not evaporation. He could not say what it was. For decades some suspected the molecules, but nobody had a number to test.", he: "בראון תיאר את התנועה ב־1827 והוכיח מה היא לא. היא נמשכה באבקת זכוכית ובפירור מהספינקס, ולכן היא לא חיים. היא נמשכה בטיפה כלואה בשמן, ולכן היא לא אידוי. מה היא כן, הוא לא ידע לומר. במשך עשרות שנים היו מי שחשדו במולקולות, אבל לאיש לא היה מספר שאפשר לבדוק." },
        { en: "In 1905 [[person:albert-einstein|Albert Einstein]] supplied one. From the idea that heat is molecular motion he worked out how far a grain should get. The experiments of Perrin and his students, from 1908 on, agreed. If the distance is measured with a ruler and a clock, the number of molecules in a mole follows. The [[/thermodynamics/brownian-motion|topic on Brownian motion]] derives the formula and tells how good the numbers were.", he: "ב־1905 סיפק [[person:albert-einstein|אלברט איינשטיין]] מספר כזה. מהרעיון שחום הוא תנועה של מולקולות הוא חישב כמה רחוק גרגיר אמור להגיע. הניסויים של פרן ושל תלמידיו, מ־1908 והלאה, התאימו לזה. כשמודדים את המרחק בסרגל ובשעון, מתקבל מספר המולקולות במול. [[/thermodynamics/brownian-motion|הנושא על תנועה בראונית]] גוזר את הנוסחה ומספר כמה טובים היו המספרים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\langle x^2 \\rangle = 2Dt",
      text: { en: "The mean square of the distance along one line after a time t. It is an average over many grains, or over many stretches of one path.", he: "ממוצע ריבועי המרחק לאורך קו אחד אחרי זמן t. זהו ממוצע על גרגירים רבים, או על קטעים רבים של מסלול אחד." },
      topic: TOPIC,
    },
    {
      tex: "\\langle r^2 \\rangle = 4Dt",
      text: { en: "The same as seen under a microscope, where the grain moves in a plane.", he: "אותו דבר כפי שרואים במיקרוסקופ, שבו הגרגיר נע במישור." },
      topic: TOPIC,
    },
    {
      tex: "D = \\frac{k_BT}{6\\pi\\eta r}",
      text: { en: "How lively a ball of radius r is in a liquid of viscosity η at the temperature T.", he: "כמה תוסס כדור ברדיוס r בנוזל בצמיגות η ובטמפרטורה T." },
      topic: TOPIC,
    },
  ],
  table: {
    title: { en: "How far grains wander in water", he: "כמה רחוק נודדים גרגירים במים" },
    intro: { en: "Calculated for balls in still water at 20 °C: the typical distance along one line. The last column is how far a quartz ball of the same size sinks in one second.", he: "מחושב לכדורים במים עומדים ב־⁦20 °C⁩: המרחק האופייני לאורך קו אחד. הטור האחרון אומר כמה שוקע כדור קוורץ באותו גודל בשנייה אחת." },
    header: [{ en: "Diameter", he: "קוטר" }, { en: "In a second", he: "בשנייה" }, { en: "In a minute", he: "בדקה" }, { en: "In an hour", he: "בשעה" }, { en: "Sinks in a second", he: "שוקע בשנייה" }],
    rows: [
      [{ en: "0.01 µm, a large protein", he: "⁦0.01 µm⁩, חלבון גדול" }, "9.3 µm", "72 µm", "0.56 mm", "0.00009 µm"],
      [{ en: "0.1 µm, many a virus", he: "⁦0.1 µm⁩, הרבה נגיפים" }, "2.9 µm", "23 µm", "0.18 mm", "0.009 µm"],
      [{ en: "0.5 µm, about one of Perrin's grains", he: "⁦0.5 µm⁩, בערך כמו גרגיר של פרן" }, "1.3 µm", "10 µm", "79 µm", "0.23 µm"],
      [{ en: "1 µm, a bacterium", he: "⁦1 µm⁩, חיידק" }, "0.93 µm", "7.2 µm", "56 µm", "0.90 µm"],
      [{ en: "10 µm, a grain of silt", he: "⁦10 µm⁩, גרגיר סילט" }, "0.29 µm", "2.3 µm", "18 µm", "90 µm"],
    ],
  },
  timeline: [
    {
      year: "1784",
      title: { en: "Charcoal in alcohol", he: "פחם באלכוהול" },
      text: { en: "Jan Ingenhousz notes that charcoal dust in a drop of alcohol dances as if it were alive. He blames evaporation, and goes no further. Whether he saw Brownian motion or only the currents of the drying drop is disputed.", he: "יאן אינגנהאוס מבחין שאבק פחם בטיפת אלכוהול מרקד כאילו היה חי. הוא מאשים את האידוי ולא ממשיך משם. אם ראה תנועה בראונית או רק את הזרמים של הטיפה המתייבשת, על זה חלוקות הדעות." },
    },
    {
      year: "1827",
      title: { en: "Brown looks closer", he: "בראון מסתכל מקרוב" },
      text: { en: "[[person:robert-brown|Robert Brown]] sees particles from inside pollen in motion, finds the same in every powder fine enough, and rules out life, currents and evaporation.", he: "[[person:robert-brown|רוברט בראון]] רואה חלקיקים מתוך אבקת פרחים בתנועה, מוצא אותו דבר בכל אבקה דקה מספיק, ושולל חיים, זרמים ואידוי." },
    },
    {
      year: "1888",
      title: { en: "Gouy's list", he: "הרשימה של גואי" },
      text: { en: "Louis-Georges Gouy shows that the motion is livelier for smaller grains, thinner liquids and higher temperatures, that the material does not matter and that it never stops.", he: "לואי־ז׳ורז׳ גואי מראה שהתנועה תוססת יותר בגרגירים קטנים יותר, בנוזלים דלילים יותר ובטמפרטורות גבוהות יותר, שהחומר לא משנה ושהיא לא נפסקת אף פעם." },
    },
    {
      year: "1905–1906",
      title: { en: "The theory", he: "התאוריה" },
      text: { en: "[[person:albert-einstein|Einstein]] and then [[person:marian-smoluchowski|Marian Smoluchowski]] work out, by different routes, how far a grain gets in a given time.", he: "[[person:albert-einstein|איינשטיין]] ואחריו [[person:marian-smoluchowski|מריאן סמולוכובסקי]] מחשבים, בדרכים שונות, כמה רחוק מגיע גרגיר בזמן נתון." },
    },
    {
      year: "1908",
      title: { en: "The test", he: "המבחן" },
      text: { en: "[[person:jean-baptiste-perrin|Jean Perrin]] begins to publish his experiments on grains of resin. They bear the theory out, and give an early value of Avogadro's number, 17% above today's.", he: "[[person:jean-baptiste-perrin|ז׳אן בטיסט פרן]] מתחיל לפרסם את הניסויים שלו בגרגירי שרף. הם מאשרים את התאוריה, ונותנים ערך מוקדם של מספר אבוגדרו, גבוה ב־17% מזה של היום." },
    },
    {
      year: "2010",
      title: { en: "The speed itself", he: "המהירות עצמה" },
      text: { en: "In 1907 Einstein had thought that the true speed of such a grain could never be measured. Tongcang Li, Mark Raizen and colleagues in Texas do it with a glass bead 3 µm across, held by light in thin air. The speeds follow the bell curve that the theory of heat demands.", he: "ב־1907 חשב איינשטיין שלעולם לא יוכלו למדוד את המהירות האמיתית של גרגיר כזה. טונגצאנג לי, מארק רייזן ועמיתיהם בטקסס עושים זאת בחרוז זכוכית בקוטר ⁦3 µm⁩, שאור מחזיק אותו באוויר דליל. המהירויות מתפלגות לפי עקומת הפעמון שהתאוריה של החום דורשת." },
    },
  ],
  questions: [
    {
      question: { en: "What causes Brownian motion?", he: "מה גורם לתנועה בראונית?" },
      answer: { en: "The molecules of the surrounding liquid or gas. They hit the particle from all sides without pause, and at every moment the hits on one side slightly outweigh those on the other.", he: "המולקולות של הנוזל או הגז שמסביב. הן פוגעות בחלקיק מכל צד בלי הפסקה, ובכל רגע הפגיעות בצד אחד גוברות מעט על אלה שבצד השני." },
    },
    {
      question: { en: "Does temperature affect Brownian motion?", he: "האם הטמפרטורה משפיעה על תנועה בראונית?" },
      answer: { en: "Yes, warmth makes it livelier, for two reasons. The molecules strike harder, and a warm liquid is thinner. In water the second matters more. Between 275 K and 350 K the diffusion coefficient of a grain grows about fivefold. The temperature alone would give 27%.", he: "כן, חום עושה אותה תוססת יותר, משתי סיבות. המולקולות מכות חזק יותר, ונוזל חם דליל יותר. במים הסיבה השנייה חשובה יותר. בין ⁦275 K⁩ ל־⁦350 K⁩ מקדם הדיפוזיה של גרגיר גדל בערך פי חמישה. הטמפרטורה לבדה הייתה נותנת 27%." },
    },
    {
      question: { en: "Does Brownian motion ever stop?", he: "האם תנועה בראונית נפסקת אי פעם?" },
      answer: { en: "No, as long as the liquid stays liquid and warm. It is no perpetual motion machine, though. The grain takes its energy from the heat of the liquid and gives it back through the drag. At one temperature no steady work can be drawn from it.", he: "לא, כל עוד הנוזל נשאר נוזל וחם. ובכל זאת היא איננה מכונת תנועה נצחית. הגרגיר לוקח את האנרגיה שלו מהחום של הנוזל ומחזיר אותה דרך הגרר. בטמפרטורה אחת אי אפשר להפיק ממנה עבודה מתמשכת." },
    },
    {
      question: { en: "What is an example of Brownian motion?", he: "מהי דוגמה לתנועה בראונית?" },
      answer: { en: "Smoke particles in still air under a microscope, or the finest droplets in milk thinned with water. Dust in a sunbeam moves mostly with the air and is not a good example.", he: "חלקיקי עשן באוויר עומד מתחת למיקרוסקופ, או הטיפות הדקות ביותר בחלב שנמהל במים. אבק בקרן שמש נע בעיקר עם האוויר, ואינו דוגמה טובה." },
    },
    {
      question: { en: "Is Brownian motion the same as diffusion?", he: "האם תנועה בראונית היא אותו דבר כמו דיפוזיה?" },
      answer: { en: "They are two views of one thing. Brownian motion is what a single visible particle does. Diffusion is what a crowd of particles or molecules does as a result: it spreads.", he: "אלה שני מבטים על דבר אחד. תנועה בראונית היא מה שעושה חלקיק בודד שרואים. דיפוזיה היא מה שעושה, כתוצאה מכך, המון של חלקיקים או מולקולות: הוא מתפשט." },
    },
    {
      question: { en: "Did Brown see pollen grains move?", he: "האם בראון ראה גרגירי אבקה נעים?" },
      answer: { en: "Not the grains themselves, which are too large. He saw particles that had been inside the pollen of the plant *Clarkia pulchella*.", he: "לא את הגרגירים עצמם, שגדולים מדי. הוא ראה חלקיקים שהיו בתוך האבקה של הצמח *Clarkia pulchella*." },
    },
  ],
  related: ["random-walk", "diffusion", "einstein-relation", "avogadro-number", "stokes-law", "kinetic-theory", "fluctuation"],
  links: [
    { url: "https://arxiv.org/pdf/0705.1951", label: { en: "Duplantier, Brownian Motion, \"Diverse and Undulating\" (2005): Brown's own words, Ingenhousz, Gouy, Einstein, Smoluchowski, Perrin", he: "דופלנטייה, תנועה בראונית, ״מגוונת וגלית״ (2005): מילותיו של בראון, אינגנהאוס, גואי, איינשטיין, סמולוכובסקי, פרן" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Brownian_motion", label: { en: "Lucretius, the number of blows per second, the experiments", he: "לוקרטיוס, מספר המכות בשנייה, הניסויים" }, publisher: "Wikipedia" },
    { url: "https://physicstoday.aip.org/quick-study/the-measurement-einstein-deemed-impossible", label: { en: "The measurement of the instantaneous speed", he: "המדידה של המהירות הרגעית" }, publisher: "Physics Today" },
    { url: "https://en.wikipedia.org/wiki/Dynamic_light_scattering", label: { en: "Sizing particles by their Brownian motion", he: "קביעת גודל של חלקיקים לפי התנועה הבראונית שלהם" }, publisher: "Wikipedia" },
  ],
};
