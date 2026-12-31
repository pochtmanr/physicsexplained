import type { TermArticle } from "./types";

const BEC = { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" } as const;
const COLD = { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" } as const;

export const superfluidity: TermArticle = {
  seo: {
    title: { en: "Superfluidity: What It Is and Why Helium Has No Friction", he: "נוזליות־על: מה זה ולמה הליום זורם בלי חיכוך" },
    description: { en: "Superfluidity is flow without friction. How liquid helium below 2.17 K creeps out of its beaker, why nothing slows it, and which other fluids do the same.", he: "נוזליות־על היא זרימה בלי חיכוך. איך הליום נוזלי מתחת ל־⁦2.17 K⁩ זוחל אל מחוץ לכוס, למה שום דבר לא מאט אותו ואילו זורמים אחרים עושים כמוהו." },
  },
  definition: [
    { en: "Superfluidity is the flow of a liquid or gas without any friction. A superfluid passes through channels far too fine for an ordinary liquid, and once set in motion in a ring it can go on turning for as long as it is kept cold. The best known example is liquid helium-4 below 2.17 K.", he: "נוזליות־על היא זרימה של נוזל או גז בלי שום חיכוך. נוזל־על עובר בתעלות צרות בהרבה ממה שנוזל רגיל יכול לעבור, ואם מניעים אותו פעם אחת בטבעת, הוא יכול להמשיך להסתובב כל זמן ששומרים עליו קר. הדוגמה הידועה ביותר היא הליום־4 נוזלי מתחת ל־⁦2.17 K⁩." },
    { en: "At that temperature, the *lambda point*, nothing seems to happen at first glance, except that the liquid stops boiling. It still evaporates, but without bubbles, because heat now passes through it so easily that no hot spot can form. Then odd things begin. The liquid climbs. It covers every wall it touches with a film about 30 nm thick, a hundred atoms or so, and through this film it runs out of an open beaker by itself.", he: "בטמפרטורה הזאת, *נקודת למבדא*, נראה במבט ראשון ששום דבר לא קורה, חוץ מזה שהנוזל מפסיק לרתוח. הוא עדיין מתאדה, אבל בלי בועות, כי החום עובר בו עכשיו בקלות כזאת ששום נקודה חמה לא יכולה להיווצר. ואז מתחילים דברים מוזרים. הנוזל מטפס. הוא מכסה כל דופן שהוא נוגע בה בקרום שעוביו כ־⁦30 nm⁩, מאה אטומים בערך, ודרך הקרום הזה הוא יוצא מעצמו מכוס פתוחה." },
    {
      scene: "FilmFlowScene",
      caption: { en: "A beaker of superfluid helium empties itself over its own rim. A film too thin to see covers the glass, and the liquid runs through it until both levels are the same. Warm the helium past 2.17 K and the flow stops.", he: "כוס של הליום נוזלי־על מתרוקנת מעצמה מעל השפה שלה. קרום דק מכדי לראות אותו מכסה את הזכוכית, והנוזל זורם דרכו עד ששני המפלסים שווים. חממו את ההליום אל מעל ⁦2.17 K⁩, והזרימה נעצרת." },
    },
    { en: "The straight line in the graph is what is strange. An ordinary liquid in a siphon slows down as the height that drives it gets smaller, because less and less pressure is left to push it against friction. The film runs at its full speed, about 25 cm/s, up to the end. The height hardly matters. Something else limits the speed, and it is not friction.", he: "הדבר המוזר הוא הקו הישר בגרף. נוזל רגיל בסיפון מאט ככל שהגובה שמניע אותו קטן, כי נשאר פחות ופחות לחץ שידחוף אותו נגד החיכוך. הקרום זורם במלוא המהירות שלו, כ־⁦25 cm/s⁩, עד הסוף. הגובה כמעט לא משנה. משהו אחר מגביל את המהירות, וזה לא חיכוך." },
  ],
  sections: [
    {
      title: { en: "Why nothing slows it", he: "למה שום דבר לא מאט אותו" },
      blocks: [
        { en: "Friction means that a moving liquid loses energy to small disturbances: a sound wave here, a whirl there. In an ordinary liquid any speed, however low, is enough to make them. [[person:lev-landau|Lev Landau]] saw in 1941 that this need not be so. A quantum liquid can only take up energy in certain portions, and each portion of energy $E$ comes with a momentum $p$. A body that moves slowly loses only a little energy when it gives up a certain momentum. If the liquid demands more than that, the exchange cannot take place, and the body is not slowed at all.", he: "חיכוך פירושו שנוזל שנע מאבד אנרגיה להפרעות קטנות: גל קול פה, מערבולת שם. בנוזל רגיל כל מהירות, נמוכה ככל שתהיה, מספיקה כדי ליצור אותן. [[person:lev-landau|לב לנדאו]] הבין ב־1941 שזה לא חייב להיות כך. נוזל קוונטי יכול לקלוט אנרגיה רק במנות מסוימות, ולכל מנה של אנרגיה $E$ נלווה תנע $p$. גוף שנע לאט מאבד רק מעט אנרגיה כשהוא מוסר תנע מסוים. אם הנוזל דורש יותר מזה, העסקה לא יכולה להתקיים, והגוף לא מואט כלל." },
        { en: "So one has to compare two lines in one graph: the energy that the liquid demands, and the energy that a body moving at speed $v$ has to offer, which is $pv$. In helium the demand rises at first, which is sound, then falls to a dip, the *roton minimum*, and rises again. Below 58 m/s the offer is too small everywhere.", he: "צריך אפוא להשוות שני קווים בגרף אחד: האנרגיה שהנוזל דורש, והאנרגיה שגוף הנע במהירות $v$ יכול להציע, שהיא $pv$. בהליום הדרישה עולה בהתחלה, וזה הקול, אחר כך יורדת לשקע, *מינימום הרוטון*, ושוב עולה. מתחת ל־⁦58 m/s⁩ ההצעה נמוכה מדי בכל מקום." },
        {
          scene: "CriticalSpeedScene",
          caption: { en: "Below 58 m/s a body in superfluid helium has no way to lose energy. The curve is the least energy the liquid takes up, measured with neutrons. The straight line is what a body can give. Friction needs the line to rise above the curve.", he: "מתחת ל־⁦58 m/s⁩ אין לגוף בהליום נוזלי־על דרך לאבד אנרגיה. העקומה היא האנרגיה הקטנה ביותר שהנוזל קולט, כפי שנמדדה בנייטרונים. הקו הישר הוא מה שגוף יכול לתת. כדי שיהיה חיכוך, הקו צריך לעלות מעל העקומה." },
        },
        { en: "In most experiments friction starts much earlier, at centimetres or metres a second. There the liquid finds a cheaper way: it forms tiny whirls. The limit of 58 m/s has been confirmed all the same, with single ions pulled through very cold, very pure helium under pressure, where the dip lies lower and the limit is about 46 m/s.", he: "ברוב הניסויים החיכוך מתחיל הרבה קודם, בסנטימטרים או במטרים לשנייה. שם הנוזל מוצא דרך זולה יותר: הוא יוצר מערבולות זעירות. ובכל זאת הגבול של ⁦58 m/s⁩ אושר, בעזרת יונים בודדים שנמשכו דרך הליום קר מאוד וטהור מאוד בלחץ גבוה, שבו השקע נמוך יותר והגבול הוא כ־⁦46 m/s⁩." },
      ],
    },
    {
      title: { en: "Two liquids in one", he: "שני נוזלים באחד" },
      blocks: [
        { en: "Between absolute zero and 2.17 K helium behaves as if two liquids were mixed. One part flows without friction and carries no heat. The other, the *normal* part, is an ordinary liquid with [[term:viscosity|viscosity]] and holds all the heat. They cannot be separated like oil and water, since every atom belongs to both. What changes with temperature is their share.", he: "בין האפס המוחלט ל־⁦2.17 K⁩ ההליום מתנהג כאילו מעורבבים בו שני נוזלים. חלק אחד זורם בלי חיכוך ולא נושא חום. האחר, החלק ה*רגיל*, הוא נוזל רגיל עם [[term:viscosity|צמיגות]], וכל החום נמצא בו. אי אפשר להפריד ביניהם כמו בין שמן למים, כי כל אטום שייך לשניהם. מה שמשתנה עם הטמפרטורה הוא החלק היחסי של כל אחד." },
        { en: "At 2.1 K about 26% of the density is superfluid, at 2.0 K 45%, at 1.6 K 84%, and at 1 K 99%. This explains why experiments once disagreed. A disc that swings in the liquid drags the normal part along and feels friction. A fine slit holds the normal part back and lets the other through without any.", he: "ב־⁦2.1 K⁩ כ־26% מהצפיפות הם נוזל־על, ב־⁦2.0 K⁩ הם 45%, ב־⁦1.6 K⁩ הם 84%, וב־⁦1 K⁩ הם 99%. זה מסביר למה ניסויים סתרו פעם זה את זה. דיסקה שמתנדנדת בנוזל גוררת איתה את החלק הרגיל ומרגישה חיכוך. חריץ דק עוצר את החלק הרגיל ונותן לאחר לעבור בלי שום חיכוך." },
        { en: "It also explains the *fountain*. Put a tube with a plug of fine powder into the helium and warm the inside a little. The superfluid part runs through the plug towards the warmth, the normal part cannot flow back, and the pressure drives a jet out of the top. Heat has set a liquid in motion, without a pump.", he: "זה מסביר גם את ה*מזרקה*. הכניסו להליום צינור עם פקק של אבקה דקה, וחממו מעט את פנים הצינור. נוזל־העל זורם דרך הפקק לעבר החום, החלק הרגיל לא יכול לזרום בחזרה, והלחץ דוחף סילון החוצה מלמעלה. החום הניע נוזל, בלי משאבה." },
      ],
    },
    {
      title: { en: "Whirls of one size", he: "מערבולות בגודל אחד" },
      blocks: [
        { en: "A superfluid cannot turn with its vessel as water in a bucket does. All of it shares one quantum wave, and going once round a circle the wave has to fit onto itself. So the liquid can only turn around thin lines, and around each line the flow has the same strength, $h/m$. For helium-4 that is $9.97 \\times 10^{-8}$ m²/s. The faster the bucket turns, the more lines there are.", he: "נוזל־על לא יכול להסתובב עם הכלי שלו כמו מים בדלי. כולו חולק גל קוונטי אחד, ואחרי סיבוב שלם במעגל הגל חייב להתאים לעצמו. לכן הנוזל יכול להסתובב רק סביב קווים דקים, וסביב כל קו לזרימה יש אותה עוצמה, $h/m$. בהליום־4 זה $9.97 \\times 10^{-8}$ ⁦m²/s⁩. ככל שהדלי מסתובב מהר יותר, יש יותר קווים." },
        { en: "In 2001 [[person:wolfgang-ketterle|Ketterle’s]] group at MIT photographed more than a hundred such whirls in a turning cloud of sodium. They had set themselves out in a regular pattern of triangles.", he: "ב־2001 צילמה הקבוצה של [[person:wolfgang-ketterle|קטרלה]] ב־⁦MIT⁩ יותר ממאה מערבולות כאלה בענן נתרן מסתובב. הן הסתדרו מעצמן בתבנית סדורה של משולשים." },
      ],
    },
    {
      title: { en: "Not the same as a condensate", he: "לא אותו דבר כמו עיבוי" },
      blocks: [
        { en: "In a [[term:bose-einstein-condensate|Bose–Einstein condensate]] a large part of the atoms share the lowest state. Fritz London suspected in 1938 that this lies behind superfluidity. An ideal gas as dense as liquid helium would [[/thermodynamics/bose-einstein-condensation|condense]] at 3.13 K, not far from 2.17 K. The idea was right, but the two are not the same. Near absolute zero all of the helium is superfluid, and yet neutron measurements find only about 7% of the atoms in the lowest state.", he: "ב[[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]] חלק גדול מהאטומים חולקים את המצב הנמוך ביותר. פריץ לונדון שיער ב־1938 שזה מה שעומד מאחורי נוזליות־העל. גז אידאלי צפוף כמו הליום נוזלי היה [[/thermodynamics/bose-einstein-condensation|מתעבה]] ב־⁦3.13 K⁩, לא רחוק מ־⁦2.17 K⁩. הרעיון היה נכון, אבל השניים אינם אותו דבר. ליד האפס המוחלט כל ההליום הוא נוזל־על, ובכל זאת מדידות בנייטרונים מוצאות רק כ־7% מהאטומים במצב הנמוך ביותר." },
        { en: "The reverse case can be read off the graph above. In a condensate of atoms that ignored each other the slowest body would find something to disturb, so there would be friction. It is the push between the atoms that makes the condensate stiff. In real condensates the push is there, and in 1999 the MIT group drew a laser beam back and forth through one. Below about 1.6 mm/s the beam heated the cloud hardly at all.", he: "את המקרה ההפוך אפשר לקרוא מהגרף שלמעלה. בעיבוי של אטומים שמתעלמים זה מזה, גם הגוף האיטי ביותר היה מוצא מה להפריע, ולכן היה חיכוך. הדחייה בין האטומים היא שעושה את העיבוי קשיח. בעיבויים אמיתיים יש דחייה, וב־1999 העבירה הקבוצה מ־⁦MIT⁩ אלומת לייזר הלוך ושוב דרך עיבוי כזה. מתחת ל־⁦1.6 mm/s⁩ בערך כמעט לא חיממה האלומה את הענן." },
      ],
    },
    {
      title: { en: "Where it is used", he: "איפה משתמשים בה" },
      blocks: [
        { en: "Because it conducts heat so well, superfluid helium is an excellent coolant. The magnets of the Large Hadron Collider at CERN are kept at 1.9 K with it, and the whole machine needs about 120 tonnes of helium. The infrared satellite IRAS took 73 kg with it into orbit in 1983 and kept its telescope cold with that. Superfluid helium-4 is also the lower layer in a [[term:dilution-refrigerator|dilution refrigerator]].", he: "הליום נוזלי־על מוליך חום היטב כל כך, ולכן הוא נוזל קירור מצוין. הוא שומר על המגנטים של מאיץ ההדרונים הגדול ב־⁦CERN⁩ ב־⁦1.9 K⁩, והמכונה כולה זקוקה לכ־120 טונות של הליום. לוויין התת־אדום ⁦IRAS⁩ לקח איתו למסלול ב־1983 ⁦73 kg⁩ ממנו, ושמר בעזרתם על הטלסקופ שלו קר. הליום־4 נוזלי־על הוא גם השכבה התחתונה ב[[term:dilution-refrigerator|מקרר מיהול]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_c = \\min_p \\frac{E(p)}{p}",
      text: { en: "Landau’s critical speed. E is the least energy of a disturbance with momentum p. In helium the dip decides: 8.8 K at 2.0 per ångström gives 58 m/s.", he: "המהירות הקריטית של לנדאו. E היא האנרגיה הקטנה ביותר של הפרעה עם תנע p. בהליום השקע הוא שקובע: ⁦8.8 K⁩ ב־2.0 לאנגסטרם נותנים ⁦58 m/s⁩." },
      topic: BEC,
    },
    {
      tex: "\\rho = \\rho_s + \\rho_n",
      text: { en: "The density of the liquid is the sum of a superfluid and a normal part. At 2.0 K the two are 45% and 55%.", he: "הצפיפות של הנוזל היא הסכום של חלק נוזלי־על וחלק רגיל. ב־⁦2.0 K⁩ השניים הם 45% ו־55%." },
    },
    {
      tex: "\\oint \\vec v \\cdot d\\vec\\ell = N\\,\\frac{h}{m}",
      text: { en: "The flow once round any circle, added up along the way, is a whole number N of steps. m is the mass of one atom, or of a pair where pairs flow.", he: "הזרימה לאורך סיבוב שלם במעגל כלשהו, כשמסכמים אותה לאורך הדרך, היא מספר שלם N של צעדים. m היא המסה של אטום אחד, או של זוג במקום שבו זורמים זוגות." },
    },
    {
      tex: "\\Delta p = \\rho\\,s\\,\\Delta T",
      text: { en: "Pressure that drives the fountain when one side is warmer by ΔT. s is the entropy of a kilogram of the liquid.", he: "הלחץ שמניע את המזרקה כשצד אחד חם יותר ב־⁦ΔT⁩. s היא האנטרופיה של קילוגרם מהנוזל." },
    },
  ],
  table: {
    title: { en: "Fluids that flow without friction", he: "זורמים שנעים בלי חיכוך" },
    intro: { en: "The temperature is that below which the fluid is superfluid, or that of the experiment.", he: "הטמפרטורה היא זו שמתחתיה הזורם הוא נוזל־על, או זו של הניסוי." },
    header: [{ en: "Fluid", he: "הזורם" }, { en: "Temperature", he: "טמפרטורה" }, { en: "What flows", he: "מה זורם" }, { en: "Seen", he: "נצפה" }],
    rows: [
      [{ en: "Liquid helium-4", he: "הליום־4 נוזלי" }, "2.17 K", { en: "Single atoms, bosons", he: "אטומים בודדים, בוזונים" }, "1937"],
      [{ en: "Liquid helium-3", he: "הליום־3 נוזלי" }, { en: "about 2.5 mK", he: "כ־⁦2.5 mK⁩" }, { en: "Pairs of atoms", he: "זוגות של אטומים" }, "1972"],
      [{ en: "Gas of sodium atoms", he: "גז של אטומי נתרן" }, { en: "about 1 µK", he: "כ־⁦1 µK⁩" }, { en: "A condensate of atoms", he: "עיבוי של אטומים" }, "1999"],
      [{ en: "Gas of lithium-6 atoms", he: "גז של אטומי ליתיום־6" }, "50 nK", { en: "Pairs of atoms", he: "זוגות של אטומים" }, "2005"],
      [{ en: "Neutrons in a neutron star", he: "נייטרונים בכוכב נייטרונים" }, "–", { en: "Pairs of neutrons", he: "זוגות של נייטרונים" }, { en: "Proposed in 1959, not observed directly", he: "הוצע ב־1959, לא נצפה ישירות" }],
    ],
  },
  timeline: [
    {
      year: "1927",
      title: { en: "Two kinds of helium", he: "שני סוגים של הליום" },
      text: { en: "Willem Keesom and Mieczysław Wolfke in Leiden conclude that liquid helium changes into another state near 2.2 K.", he: "וילם קיסום ומייצ׳יסלב וולפקה בליידן מסיקים שהליום נוזלי עובר למצב אחר ליד ⁦2.2 K⁩." },
    },
    {
      year: "1937",
      title: { en: "No friction", he: "בלי חיכוך" },
      text: { en: "Pyotr Kapitza in Moscow lets helium run through a slit half a thousandth of a millimetre wide. John F. Allen and Donald Misener in Cambridge do the same with thin glass tubes.", he: "פיוטר קפיצה במוסקבה מזרים הליום דרך חריץ ברוחב של חצי אלפית המילימטר. ג׳ון פ. אלן ודונלד מיזנר בקיימברידג׳ עושים אותו דבר בצינורות זכוכית דקים." },
    },
    {
      year: "1938",
      title: { en: "A name", he: "שם" },
      text: { en: "The two reports appear side by side in *Nature* on 8 January. Kapitza writes of a “superfluid”. In February Allen and Harry Jones describe the fountain, and in April London points to condensation.", he: "שני הדיווחים מופיעים זה לצד זה ב־*⁦Nature⁩* ב־8 בינואר. קפיצה כותב על ״נוזל־על״. בפברואר מתארים אלן והארי ג׳ונס את המזרקה, ובאפריל לונדון מצביע על העיבוי." },
    },
    {
      year: "1941",
      title: { en: "The theory", he: "התאוריה" },
      text: { en: "Landau explains the flow by the energies that the liquid can take up. Besides sound he introduces a second kind of disturbance, the roton.", he: "לנדאו מסביר את הזרימה באמצעות האנרגיות שהנוזל יכול לקלוט. נוסף על הקול הוא מציג סוג שני של הפרעה, הרוטון." },
    },
    {
      year: "1972",
      title: { en: "The other helium", he: "ההליום האחר" },
      text: { en: "Douglas Osheroff, Robert Richardson and David Lee find that helium-3 becomes superfluid too, about a thousand times closer to absolute zero.", he: "דאגלס אושרוף, רוברט ריצ׳רדסון ודייוויד לי מוצאים שגם הליום־3 נעשה נוזל־על, קרוב פי אלף בערך לאפס המוחלט." },
    },
    {
      year: "1999",
      title: { en: "In a gas", he: "בגז" },
      text: { en: "Ketterle’s group finds a critical speed in a condensate of sodium.", he: "הקבוצה של קטרלה מוצאת מהירות קריטית בעיבוי של נתרן." },
    },
    {
      year: "2005",
      title: { en: "Pairs in a gas", he: "זוגות בגז" },
      text: { en: "The same group sees whirls in a gas of lithium-6, whose atoms are fermions and flow in pairs.", he: "אותה קבוצה רואה מערבולות בגז של ליתיום־6, שהאטומים שלו הם פרמיונים וזורמים בזוגות." },
    },
  ],
  questions: [
    {
      question: { en: "What is superfluidity in simple words?", he: "מהי נוזליות־על במילים פשוטות?" },
      answer: { en: "Flow without friction. A superfluid needs no push to keep moving, runs through the finest cracks and creeps over the wall of its container.", he: "זרימה בלי חיכוך. נוזל־על לא צריך דחיפה כדי להמשיך לנוע, עובר בסדקים הדקים ביותר וזוחל מעל הדופן של הכלי שלו." },
    },
    {
      question: { en: "Why does superfluid helium climb walls?", he: "למה הליום נוזלי־על מטפס על דפנות?" },
      answer: { en: "Any liquid that wets a wall covers it with a thin film. An ordinary film is held fast by friction. In superfluid helium it can flow, so the liquid moves through it from the higher level to the lower one. No energy is gained for nothing: the level only goes down.", he: "כל נוזל שמרטיב דופן מכסה אותה בקרום דק. קרום רגיל מוחזק במקומו על ידי החיכוך. בהליום נוזלי־על הקרום יכול לזרום, ולכן הנוזל עובר דרכו מהמפלס הגבוה לנמוך. לא מרוויחים כאן אנרגיה בחינם: המפלס רק יורד." },
    },
    {
      question: { en: "Who discovered superfluidity?", he: "מי גילה את נוזליות־העל?" },
      answer: { en: "Pyotr Kapitza in Moscow, and John F. Allen and Donald Misener in Cambridge, in the same weeks at the end of 1937. Kapitza received the Nobel Prize in 1978. Allen and Misener did not.", he: "פיוטר קפיצה במוסקבה, וג׳ון פ. אלן ודונלד מיזנר בקיימברידג׳, באותם שבועות בסוף 1937. קפיצה קיבל את פרס נובל ב־1978. אלן ומיזנר לא קיבלו." },
    },
    {
      question: { en: "Is a superfluid the same as a superconductor?", he: "האם נוזל־על הוא אותו דבר כמו מוליך־על?" },
      answer: { en: "They are close relatives. In a superconductor pairs of electrons flow without friction, and because they are charged this is an electric current without resistance. In a superfluid the particles have no charge.", he: "הם קרובי משפחה. במוליך־על זורמים זוגות של אלקטרונים בלי חיכוך, ומכיוון שהם טעונים, זהו זרם חשמלי בלי התנגדות. בנוזל־על לחלקיקים אין מטען." },
    },
    {
      question: { en: "Could a superfluid flow for ever?", he: "האם נוזל־על יכול לזרום לנצח?" },
      answer: { en: "In a ring, below its critical speed and as long as it is kept cold, no loss of speed has to occur. It does not give free energy: the energy of the flow can be taken out only once.", he: "בטבעת, מתחת למהירות הקריטית וכל זמן ששומרים עליו קר, הוא לא חייב לאבד מהירות. זו לא אנרגיה בחינם: את האנרגיה של הזרימה אפשר להוציא רק פעם אחת." },
    },
  ],
  related: ["bose-einstein-condensate", "viscosity", "cryogenics", "dilution-refrigerator", "critical-temperature", "phase-transition", "absolute-zero", "order-parameter"],
  links: [
    { url: "https://arxiv.org/abs/physics/0611119", label: { en: "Sébastien Balibar, The discovery of superfluidity (2007): who did what, with quotations", he: "סבסטיאן באליבר, גילוי נוזליות־העל (2007): מי עשה מה, עם ציטוטים" }, publisher: "arXiv" },
    { url: "https://www.aps.org/apsnews/2006/01/discovery-superfluidit-1938", label: { en: "January 1938: discovery of superfluidity", he: "ינואר 1938: גילוי נוזליות־העל" }, publisher: "American Physical Society" },
    { url: "https://srd.nist.gov/jpcrdreprint/1.556028.pdf", label: { en: "Donnelly and Barenghi, The observed properties of liquid helium (1998): superfluid share and energy curve used here", he: "דונלי וברנגי, התכונות שנמדדו בהליום נוזלי (1998): שיעור נוזל־העל ועקומת האנרגיה שבשימוש כאן" }, publisher: "NIST" },
    { url: "https://www.nature.com/articles/161925b0", label: { en: "K. R. Atkins, Transfer rates in liquid helium films (1948): summary", he: "ק. ר. אטקינס, קצבי מעבר בקרומים של הליום נוזלי (1948): תקציר" }, publisher: "Nature" },
    { url: "https://arxiv.org/abs/cond-mat/0611405", label: { en: "Critical velocities in superfluids and the nucleation of vortices: 60 m/s and 46 m/s", he: "מהירויות קריטיות בנוזלי־על והיווצרות מערבולות: ⁦60 m/s⁩ ו־⁦46 m/s⁩" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/cond-mat/9909109", label: { en: "Raman and others, Evidence for a critical velocity in a condensed gas (1999)", he: "ראמן ואחרים, עדות למהירות קריטית בגז מעובה (1999)" }, publisher: "arXiv" },
    { url: "https://link.aps.org/accepted/10.1103/PhysRevB.83.100507", label: { en: "Neutron measurements of the condensate in liquid helium: 7.25%", he: "מדידות בנייטרונים של העיבוי בהליום נוזלי: 7.25%" }, publisher: "Physical Review B" },
    { url: "https://www.aps.org/apsnews/2021/10/publication-discovery-superfluid-helium3", label: { en: "October 1972: superfluid helium-3", he: "אוקטובר 1972: הליום־3 נוזלי־על" }, publisher: "American Physical Society" },
    { url: "https://home.cern/science/engineering/cryogenics-low-temperatures-high-performance/", label: { en: "Cryogenics at the Large Hadron Collider", he: "קריוגניקה במאיץ ההדרונים הגדול" }, publisher: "CERN" },
    { url: "https://www.nobelprize.org/uploads/2018/06/ketterle-lecture.pdf", label: { en: "Ketterle, Nobel lecture (2001): patterns of whirls", he: "קטרלה, הרצאת נובל (2001): תבניות של מערבולות" }, publisher: "Nobel Foundation" },
    { url: "https://en.wikipedia.org/wiki/Superfluid_helium-4", label: { en: "Superfluid helium-4: film, fountain and uses", he: "הליום־4 נוזלי־על: הקרום, המזרקה והשימושים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Superfluidity", label: { en: "Superfluidity: gases and neutron stars", he: "נוזליות־על: גזים וכוכבי נייטרונים" }, publisher: "Wikipedia" },
  ],
};
