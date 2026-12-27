import type { TermArticle } from "./types";

const COUNTING = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const GAS_LAW = { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" } as const;

export const macrostate: TermArticle = {
  seo: {
    title: { en: "Macrostate: Meaning, Examples and How It Is Measured", he: "מאקרו־מצב: משמעות, דוגמאות ואיך מודדים אותו" },
    description: { en: "A macrostate is a system as instruments see it: volume, energy, pressure, temperature. Why a few numbers are enough, and at what size they no longer are.", he: "מאקרו־מצב הוא מערכת כפי שמכשירים רואים אותה: נפח, אנרגיה, לחץ, טמפרטורה. למה מספיקים כמה מספרים, ובאיזה גודל הם כבר לא מספיקים." },
  },
  definition: [
    { en: "A macrostate is the state of a system as described by the few quantities you can measure from outside, such as its volume, its energy and the amount of matter in it. It says nothing about single molecules. For a bottle of nitrogen, \"one litre, 300 K, one atmosphere\" is a macrostate.", he: "מאקרו־מצב הוא מצבה של מערכת כפי שמתארים אותו הגדלים המעטים שאפשר למדוד מבחוץ, כמו הנפח שלה, האנרגיה שלה וכמות החומר שבה. הוא לא אומר דבר על מולקולות בודדות. בבקבוק של חנקן, ״ליטר אחד, ⁦300 K⁩, אטמוספרה אחת״ הוא מאקרו־מצב." },
    { en: "Very many [[term:microstate|microstates]] fit the same macrostate. The molecules in the bottle move into a new arrangement at every instant, and the instruments go on showing the same values.", he: "המון [[term:microstate|מיקרו־מצבים]] מתאימים לאותו מאקרו־מצב. המולקולות בבקבוק עוברות לסידור חדש בכל רגע, והמכשירים ממשיכים להראות אותם ערכים." },
    {
      scene: "GaugeReadingScene",
      caption: { en: "A gauge shows one number while thousands change beneath it. Molecules strike the thick wall, and the gauge averages their blows. With 100 molecules the reading strays by about a fifth. With 10,000 it stays within about two per cent. A slower gauge is steadier too.", he: "מד לחץ מראה מספר אחד בזמן שאלפים משתנים מתחתיו. מולקולות פוגעות בקיר העבה, והמד ממצע את המכות שלהן. עם 100 מולקולות הקריאה סוטה בערך בחמישית. עם 10,000 היא נשארת בתחום של כשני אחוזים. גם מד איטי יותר הוא יציב יותר." },
    },
    { en: "That is the point of the idea. A macrostate is what stays put while the microstate wanders. For it to stay put there must be many molecules, and an instrument that takes its time.", he: "זה העיקר ברעיון. מאקרו־מצב הוא מה שנשאר במקומו בזמן שהמיקרו־מצב נודד. כדי שיישאר במקומו צריך הרבה מולקולות, ומכשיר שלוקח לו זמן." },
  ],
  sections: [
    {
      title: { en: "Why so few numbers are enough", he: "למה מספיקים מספרים כה מעטים" },
      blocks: [
        { en: "It takes $3.6\\times10^{24}$ numbers to list the places and velocities of one mole of a simple gas. Yet once you know its volume, its energy and how many molecules there are, everything a laboratory measures is settled: the pressure, the temperature, the heat capacity, the speed of sound. Two bottles filled in the same way behave in the same way, though no two molecules in them do the same thing.", he: "דרושים $3.6\\times10^{24}$ מספרים כדי לרשום את המקומות והמהירויות של מול אחד של גז פשוט. ובכל זאת, ברגע שיודעים את הנפח שלו, את האנרגיה שלו וכמה מולקולות יש בו, נקבע כל מה שמעבדה מודדת: הלחץ, הטמפרטורה, קיבול החום, מהירות הקול. שני בקבוקים שמולאו באותה דרך מתנהגים באותה דרך, אף שאין בהם שתי מולקולות שעושות אותו דבר." },
        { en: "The reason is that nearly all the microstates that fit look alike to an instrument. In air at 300 K and one atmosphere about $2.9\\times10^{23}$ molecules strike each square centimetre of wall in a second. A gauge that needs a thousandth of a second adds up some $3\\times10^{20}$ blows. Single blows differ, but in so large a sum the differences cancel to about one part in ten thousand million.", he: "הסיבה היא שכמעט כל המיקרו־מצבים שמתאימים נראים אותו דבר למכשיר. באוויר ב־⁦300 K⁩ ובלחץ של אטמוספרה אחת פוגעות בכל סנטימטר רבוע של קיר בערך $2.9\\times10^{23}$ מולקולות בשנייה. מד שזקוק לאלפית שנייה מחבר כ־$3\\times10^{20}$ מכות. המכות שונות זו מזו, אבל בסכום גדול כל כך ההבדלים מתקזזים עד בערך חלק אחד בעשרת אלפים מיליון." },
        { en: "These numbers belong to [[term:thermal-equilibrium|equilibrium]], when the gas has settled down. A gust of wind has no single pressure or temperature. Then you describe it piece by piece, with a small macrostate for each region.", he: "המספרים האלה שייכים ל[[term:thermal-equilibrium|שיווי משקל]], כשהגז כבר נרגע. למשב רוח אין לחץ אחד או טמפרטורה אחת. אז מתארים אותו חלק אחר חלק, עם מאקרו־מצב קטן לכל אזור." },
      ],
    },
    {
      title: { en: "You choose what counts", he: "אתם בוחרים מה נחשב" },
      blocks: [
        { en: "A macrostate depends on what you decide to record. Think of a gas in a box, and record only how many molecules are in the first half of it. Each number, from none to all, is then a macrostate. Some are very common and some almost never turn up.", he: "מאקרו־מצב תלוי במה שהחלטתם לרשום. חשבו על גז בתיבה, ורשמו רק כמה מולקולות נמצאות בחצי הראשון שלה. כל מספר, מאפס ועד כולן, הוא אז מאקרו־מצב. חלקם נפוצים מאוד, וחלקם כמעט אף פעם לא מופיעים." },
        {
          scene: "TwoBoxGasScene",
          caption: { en: "The count in one half of the box, taken as the macrostate. The bars show how often each count turned up, the curve what counting the microstates predicts. With 4 molecules every macrostate is seen often. With 500 only those near one half ever appear.", he: "מספר המולקולות בחצי אחד של התיבה, שנלקח כמאקרו־מצב. העמודות מראות כמה פעמים הופיע כל מספר, והעקומה מה חוזה ספירת המיקרו־מצבים. עם 4 מולקולות רואים כל מאקרו־מצב לעתים קרובות. עם 500 מופיעים רק אלה שקרובים לחצי." },
        },
        { en: "In thermodynamics the choice is mostly made for us. Volume, energy and amount are what we can fix from outside. Other materials need other quantities: a magnet its magnetisation, a wet gas the share of water in it. If a gas turns out to be a mixture of two kinds that you had not told apart, you have to add a number, and its [[term:entropy|entropy]] by counting changes with it.", he: "בתרמודינמיקה הבחירה כבר נעשתה ברובה בשבילנו. נפח, אנרגיה וכמות הם מה שאפשר לקבוע מבחוץ. חומרים אחרים צריכים גדלים אחרים: מגנט את המגנוט שלו, גז לח את חלקם של המים בו. אם מתברר שגז הוא תערובת של שני סוגים שלא הבחנתם ביניהם, צריך להוסיף מספר, וה[[term:entropy|אנטרופיה]] שלו לפי ספירה משתנה איתו." },
      ],
    },
    {
      title: { en: "Macrostates and equilibrium", he: "מאקרו־מצבים ושיווי משקל" },
      blocks: [
        { en: "Macrostates are not equal. The number of microstates that belong to one is its [[term:multiplicity|multiplicity]], and it can differ by enormous factors. A system left alone wanders through its microstates, so you find it nearly always in the macrostate that has the most. That macrostate is what we call equilibrium.", he: "מאקרו־מצבים אינם שווים. מספר המיקרו־מצבים ששייכים לאחד מהם הוא ה[[term:multiplicity|ריבוי]] שלו, והוא יכול להיות שונה בגורמים עצומים. מערכת שמניחים לה לנפשה נודדת בין המיקרו־מצבים שלה, ולכן מוצאים אותה כמעט תמיד במאקרו־מצב שיש לו הכי הרבה מהם. למאקרו־מצב הזה אנחנו קוראים שיווי משקל." },
        { en: "Seen this way, a gas that spreads through a room is not pushed. It moves from a macrostate with few microstates to one with vastly more. This is the counting behind the [[term:second-law-of-thermodynamics|second law]]. The [[/thermodynamics/microstates-and-macrostates|topic page]] works through it, from coins to the meaning of temperature.", he: "כשמסתכלים כך, גז שמתפשט בחדר לא נדחף. הוא עובר ממאקרו־מצב עם מעט מיקרו־מצבים לאחד עם הרבה יותר, לאין שיעור. זו הספירה שמאחורי [[term:second-law-of-thermodynamics|החוק השני]]. [[/thermodynamics/microstates-and-macrostates|דף הנושא]] עובר עליה צעד אחר צעד, ממטבעות ועד המשמעות של טמפרטורה." },
        { en: "A macrostate has no memory. It does not matter whether a gas reached its volume and temperature by being heated or by being squeezed. Quantities that depend only on the macrostate, such as energy and entropy, are called [[term:state-function|state functions]].", he: "למאקרו־מצב אין זיכרון. לא משנה אם גז הגיע לנפח ולטמפרטורה שלו בחימום או בדחיסה. גדלים שתלויים רק במאקרו־מצב, כמו אנרגיה ואנטרופיה, נקראים [[term:state-function|פונקציות מצב]]." },
      ],
    },
    {
      title: { en: "Where the macrostate runs out", he: "היכן המאקרו־מצב נגמר" },
      blocks: [
        { en: "In a small enough volume the measured values themselves begin to dance. The number of air molecules in a cube one micrometre wide swings by about 0.02%. In a cube of ten nanometres there are some 24 molecules, and the number swings by a fifth. \"The density at this point\" then means very little. Such swings are called [[term:fluctuation|fluctuations]].", he: "בנפח קטן מספיק הערכים הנמדדים עצמם מתחילים לרקוד. מספר מולקולות האוויר בקובייה ברוחב מיקרומטר אחד מתנודד בערך ב־0.02%. בקובייה של עשרה ננומטרים יש כ־24 מולקולות, והמספר מתנודד בחמישית. ל״צפיפות בנקודה הזאת״ יש אז מעט מאוד משמעות. לשינויים כאלה קוראים [[term:fluctuation|תנודות]]." },
        { en: "They can be seen. A grain about a thousandth of a millimetre across, floating in water, is struck unequally from its different sides and jitters without end. In 1908 [[person:jean-baptiste-perrin|Jean Perrin]] measured this [[term:brownian-motion|Brownian motion]] and used it to show that molecules exist.", he: "אפשר לראות אותן. גרגר בקוטר של כאלפית המילימטר שצף במים סופג מכות לא שוות מצדדיו השונים ומרצד בלי סוף. ב־1908 מדד [[person:jean-baptiste-perrin|ז׳אן פרן]] את ה[[term:brownian-motion|תנועה הבראונית]] הזאת והשתמש בה כדי להראות שמולקולות קיימות." },
      ],
    },
  ],
  formulas: [
    { tex: "PV = N k_B T", text: { en: "For an ideal gas the macrostate is fixed by three numbers. Given the volume, the temperature and the number of molecules, the pressure follows.", he: "בגז אידאלי שלושה מספרים קובעים את המאקרו־מצב. כשנתונים הנפח, הטמפרטורה ומספר המולקולות, הלחץ נובע מהם." }, topic: GAS_LAW },
    { tex: "P(\\text{macrostate}) = \\frac{\\Omega(\\text{macrostate})}{\\Omega_{\\text{all}}}", text: { en: "How likely a macrostate is: its microstates as a share of all of them. This holds when every microstate is equally likely.", he: "כמה סביר מאקרו־מצב: המיקרו־מצבים שלו כחלק מכולם. זה נכון כשכל מיקרו־מצב סביר באותה מידה." }, topic: COUNTING },
    { tex: "\\frac{\\Delta N}{N} = \\frac{1}{\\sqrt N}", text: { en: "Typical swing of the number of molecules in a small open part of a gas that holds N of them on average.", he: "התנודה האופיינית של מספר המולקולות בחלק קטן ופתוח של גז, שיש בו בממוצע N מולקולות." }, topic: COUNTING },
  ],
  table: {
    title: { en: "How steady is the density of air?", he: "עד כמה יציבה הצפיפות של האוויר?" },
    intro: { en: "Calculated for air at 300 K and one atmosphere. The swing is the typical change in the number of molecules inside, as a share of that number.", he: "מחושב לאוויר ב־⁦300 K⁩ ובלחץ של אטמוספרה אחת. התנודה היא השינוי האופייני במספר המולקולות שבפנים, כחלק מהמספר הזה." },
    header: [
      { en: "Cube of side", he: "קובייה שצלעה" },
      { en: "Molecules inside", he: "מולקולות בפנים" },
      { en: "Typical swing", he: "תנודה אופיינית" },
    ],
    rows: [
      ["1 m", "2.4 × 10²⁵", "2 × 10⁻¹¹%"],
      [{ en: "10 cm (one litre)", he: "⁦10 cm⁩ (ליטר אחד)" }, "2.4 × 10²²", "6 × 10⁻¹⁰%"],
      ["1 mm", "2.4 × 10¹⁶", "6 × 10⁻⁷%"],
      ["1 µm", "2.4 × 10⁷", "0.02%"],
      ["100 nm", "24,000", "0.6%"],
      ["10 nm", "24", "20%"],
    ],
  },
  timeline: [
    { year: "1662", title: { en: "A law without molecules", he: "חוק בלי מולקולות" }, text: { en: "Robert Boyle publishes the rule that the pressure of a gas falls as its volume grows. It links two measured quantities and needs no idea of what a gas is made of.", he: "רוברט בויל מפרסם את הכלל שלחץ הגז יורד כשהנפח שלו גדל. הוא קושר שני גדלים מדידים ולא זקוק לשום מושג ממה הגז עשוי." } },
    { year: "1738", title: { en: "Pressure as many small blows", he: "לחץ כהרבה מכות קטנות" }, text: { en: "[[person:daniel-bernoulli|Daniel Bernoulli]] explains the pressure of a gas by a great number of tiny particles that strike the walls.", he: "[[person:daniel-bernoulli|דניאל ברנולי]] מסביר את לחץ הגז במספר גדול של חלקיקים זעירים שפוגעים בקירות." } },
    { year: "1877", title: { en: "Counting what lies beneath", he: "סופרים את מה שמתחת" }, text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] counts in how many ways the molecules can produce a given state, and finds that equilibrium is the state with the most.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] סופר בכמה דרכים המולקולות יכולות ליצור מצב נתון, ומגלה ששיווי משקל הוא המצב שיש לו הכי הרבה דרכים." } },
    { year: "1902", title: { en: "Gibbs averages over copies", he: "גיבס ממצע על עותקים" }, text: { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] replaces the single system by an [[term:ensemble|ensemble]], many imagined copies in different microstates, and obtains the measured quantities as averages.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] מחליף את המערכת היחידה ב[[term:ensemble|צבר]], הרבה עותקים מדומיינים במיקרו־מצבים שונים, ומקבל את הגדלים הנמדדים כממוצעים." } },
    { year: "1908", title: { en: "The unrest becomes visible", he: "אי־השקט נעשה גלוי" }, text: { en: "[[person:jean-baptiste-perrin|Jean Perrin]] measures how small grains in water jitter under unequal blows.", he: "[[person:jean-baptiste-perrin|ז׳אן פרן]] מודד איך גרגרים קטנים במים מרצדים ממכות לא שוות." } },
  ],
  questions: [
    { question: { en: "What is an example of a macrostate?", he: "איזו דוגמה יש למאקרו־מצב?" }, answer: { en: "\"Five of the ten coins show heads\" is one. So is \"one litre of nitrogen at 300 K and one atmosphere\". Both leave open what each coin or molecule does.", he: "״חמישה מעשרת המטבעות הם עץ״ הוא מאקרו־מצב. גם ״ליטר אחד של חנקן ב־⁦300 K⁩ ובלחץ של אטמוספרה אחת״. שניהם משאירים פתוח מה עושה כל מטבע או כל מולקולה." } },
    { question: { en: "What is the difference between a macrostate and a microstate?", he: "מה ההבדל בין מאקרו־מצב למיקרו־מצב?" }, answer: { en: "The macrostate is what you measure, the [[term:microstate|microstate]] is the full detail. Every microstate belongs to exactly one macrostate, and a macrostate has many microstates.", he: "המאקרו־מצב הוא מה שמודדים, ה[[term:microstate|מיקרו־מצב]] הוא הפירוט המלא. כל מיקרו־מצב שייך למאקרו־מצב אחד בדיוק, ולמאקרו־מצב יש הרבה מיקרו־מצבים." } },
    { question: { en: "Which variables define a macrostate?", he: "אילו משתנים מגדירים מאקרו־מצב?" }, answer: { en: "For a simple gas in equilibrium three are enough, for example energy, volume and number of molecules, or pressure, volume and temperature. Mixtures, magnets and other systems need more.", he: "בגז פשוט בשיווי משקל מספיקים שלושה, למשל אנרגיה, נפח ומספר המולקולות, או לחץ, נפח וטמפרטורה. תערובות, מגנטים ומערכות אחרות צריכים יותר." } },
    { question: { en: "Which macrostate is the most likely?", he: "איזה מאקרו־מצב הוא הסביר ביותר?" }, answer: { en: "The one with the most microstates. For large systems it wins by so much that the others are never seen, and it is the state of equilibrium.", he: "זה שיש לו הכי הרבה מיקרו־מצבים. במערכות גדולות הוא מנצח בפער כזה שאת האחרים לא רואים אף פעם, והוא מצב שיווי המשקל." } },
    { question: { en: "Does a single molecule have a temperature?", he: "האם למולקולה בודדת יש טמפרטורה?" }, answer: { en: "Not by itself. Temperature belongs to a macrostate. A single molecule has a speed and an energy. It can be given a temperature only in the sense that it exchanges energy with surroundings that have one.", he: "לא כשלעצמה. טמפרטורה שייכת למאקרו־מצב. למולקולה בודדת יש מהירות ואנרגיה. אפשר לייחס לה טמפרטורה רק במובן שהיא מחליפה אנרגיה עם סביבה שיש לה טמפרטורה." } },
  ],
  related: ["microstate", "multiplicity", "thermal-equilibrium", "state-function", "equation-of-state", "fluctuation", "fundamental-postulate-of-statistical-mechanics"],
  links: [
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Philosophy of statistical mechanics: how macro-states rest on micro-states", he: "הפילוסופיה של המכניקה הסטטיסטית: איך מאקרו־מצבים נשענים על מיקרו־מצבים, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://en.wikipedia.org/wiki/Thermodynamic_state", label: { en: "Thermodynamic state: the variables that fix it", he: "מצב תרמודינמי: המשתנים שקובעים אותו" }, publisher: "Wikipedia" },
    { url: "https://www.mdpi.com/1099-4300/17/4/1971", label: { en: "Sharp and Matschinsky, translation of Boltzmann's paper of 1877", he: "שארפ ומצ׳ינסקי, תרגום המאמר של בולצמן מ־1877, באנגלית" }, publisher: "Entropy" },
    { url: "https://archive.org/details/elementaryprinci00gibbrich", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902)", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Boyle%27s_law", label: { en: "Boyle's law and its date", he: "חוק בויל והתאריך שלו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Kinetic_theory_of_gases", label: { en: "Bernoulli's explanation of pressure", he: "ההסבר של ברנולי ללחץ" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Brownian_motion", label: { en: "Brownian motion and Perrin's measurements", he: "תנועה בראונית והמדידות של פרן" }, publisher: "Wikipedia" },
  ],
};
