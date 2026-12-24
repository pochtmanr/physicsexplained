import type { TermArticle } from "./types";

export const fieldEnergyDensity: TermArticle = {
  seo: {
    title: { en: "Energy Density of an Electric Field: Formula and Values", he: "צפיפות האנרגיה של שדה חשמלי: נוסחה וערכים" },
    description: { en: "An electric field stores energy in every cubic metre: half of ε₀ times E squared. See what the formula means, where the energy sits, and typical values.", he: "שדה חשמלי אוגר אנרגיה בכל מטר מעוקב: חצי ε₀ כפול E בריבוע. מה אומרת הנוסחה, איפה האנרגיה נמצאת, וערכים אופייניים." },
  },
  definition: [
    { en: "Field energy density is the energy that an electric field holds in each cubic metre of space. In empty space it is $u = \\tfrac12\\varepsilon_0 E^2$, in joules per cubic metre, where $E$ is the strength of the [[term:electric-field|field]] at that place.", he: "צפיפות אנרגיה של שדה היא האנרגיה ששדה חשמלי מחזיק בכל מטר מעוקב של מרחב. בחלל ריק היא $u = \\tfrac12\\varepsilon_0 E^2$, בג׳אול למטר מעוקב, כאשר $E$ הוא עוצמת [[term:electric-field|השדה]] באותו מקום." },
    { en: "The energy grows with the *square* of the field. Twice the field holds four times the energy. The constant is small, so ordinary fields hold very little: in a field of 10,000 volts per metre there is less than half a millijoule in a whole cubic metre.", he: "האנרגיה גדלה עם *הריבוע* של השדה. בשדה כפול יש אנרגיה גדולה פי ארבעה. הקבוע קטן, ולכן בשדות רגילים יש מעט מאוד אנרגיה: בשדה של 10,000 וולט למטר יש פחות מחצי מילי־ג׳אול במטר מעוקב שלם." },
    { en: "The formula answers a question that is easy to overlook. It takes work to charge a [[term:capacitor|capacitor]], and the energy comes back when it is discharged. Where is it in the meantime? In the field between the plates.", he: "הנוסחה עונה על שאלה שקל לדלג עליה. צריך להשקיע עבודה כדי לטעון [[term:capacitor|קבל]], והאנרגיה חוזרת כשפורקים אותו. איפה היא בינתיים? בשדה שבין הלוחות." },
    {
      scene: "EnergyDensityScene",
      caption: { en: "The energy is in the gap, and it can be counted in two ways. Density times volume, u·A·d, always equals ½CV² worked out from the circuit. Disconnect the battery and pull the plates apart: the field stays the same, there is more of it, and the energy grows.", he: "האנרגיה נמצאת במרווח, ואפשר לספור אותה בשתי דרכים. הצפיפות כפול הנפח, ⁦u·A·d⁩, תמיד שווה ל־⁦½CV²⁩ שמחשבים מצד המעגל. נתקו את הסוללה והרחיקו את הלוחות: השדה לא משתנה, יש ממנו יותר, והאנרגיה גדלה." },
    },
  ],
  sections: [
    {
      title: { en: "Where does the formula come from?", he: "מאיפה באה הנוסחה?" },
      blocks: [
        { en: "Take two plates of area $A$ a distance $d$ apart. The stored energy is $\\tfrac12 CV^2$, with $C = \\varepsilon_0 A/d$ and $V = Ed$. Put these in, and the energy becomes $\\tfrac12\\varepsilon_0E^2$ times $A\\,d$. The last part is the volume of the gap. What stands before it is the energy of each cubic metre, and the size of the plates has dropped out.", he: "קחו שני לוחות בשטח $A$ במרחק $d$ זה מזה. האנרגיה האגורה היא $\\tfrac12 CV^2$, כאשר $C = \\varepsilon_0 A/d$ ו־$V = Ed$. הציבו את אלה, והאנרגיה הופכת ל־$\\tfrac12\\varepsilon_0E^2$ כפול $A\\,d$. הגורם האחרון הוא נפח המרווח. מה שלפניו הוא האנרגיה של כל מטר מעוקב, והגודל של הלוחות נעלם מהנוסחה." },
        { en: "That is the hint that the result is general. It holds at every point of any electric field in empty space, uniform or not. For a field that changes from place to place, the space is cut into small pieces and their energies are added. The [[/electromagnetism/capacitance-and-field-energy|topic on capacitance and field energy]] goes through the steps.", he: "זה רמז לכך שהתוצאה כללית. היא נכונה בכל נקודה של כל שדה חשמלי בחלל ריק, אחיד או לא. כשהשדה משתנה ממקום למקום, מחלקים את המרחב לחלקים קטנים וסוכמים את האנרגיות שלהם. [[/electromagnetism/capacitance-and-field-energy|הנושא על קיבול ואנרגיית השדה]] עובר על השלבים." },
      ],
    },
    {
      title: { en: "The energy around a charged ball", he: "האנרגיה סביב כדור טעון" },
      blocks: [
        { en: "A single charged ball has no second plate and no gap. Its field reaches out into all of space, and so does its energy. The density falls very fast, as $1/r^4$: at twice the distance from the centre the field is a quarter and the energy density a sixteenth.", he: "לכדור טעון בודד אין לוח שני ואין מרווח. השדה שלו מתפשט לכל המרחב, וכך גם האנרגיה שלו. הצפיפות יורדת מהר מאוד, כמו $1/r^4$: במרחק כפול מהמרכז השדה הוא רבע, וצפיפות האנרגיה היא חלק אחד מ־16." },
        {
          scene: "BallFieldEnergyScene",
          caption: { en: "Half of the energy lies within one radius of the surface. The dashed sphere gathers energy as it grows. The graph shows the share it holds and, dashed, how the density itself falls. Even far out something is left.", he: "חצי מהאנרגיה נמצא במרחק של עד רדיוס אחד מפני הכדור. הכדור המקווקו אוסף אנרגיה ככל שהוא גדל. הגרף מראה איזה חלק ממנה יש בו, ובקו מקווקו איך הצפיפות עצמה יורדת. גם רחוק מאוד נשאר משהו." },
        },
        { en: "Adding it all up gives $Q^2/(8\\pi\\varepsilon_0R)$. This is exactly the work needed to bring the charge onto the ball bit by bit against its own repulsion. The two views, work done on charges and energy in the field, always give the same total for charges at rest.", he: "כשסוכמים את הכול מקבלים $Q^2/(8\\pi\\varepsilon_0R)$. זו בדיוק העבודה שדרושה כדי להביא את המטען אל הכדור חלק אחר חלק, נגד הדחייה של המטען שכבר עליו. שתי נקודות המבט, עבודה על מטענים ואנרגיה בשדה, נותנות תמיד אותו סכום כשהמטענים במנוחה." },
        { en: "The sum has a hard consequence. If the ball shrinks while the charge stays the same, the energy grows without limit. For a charge at a true point it would be infinite. The formula cannot be used all the way down to a point particle such as the electron, and this puzzle was only brought under control in quantum physics.", he: "לסכום הזה יש תוצאה בעייתית. אם הכדור מתכווץ והמטען נשאר, האנרגיה גדלה בלי גבול. למטען בנקודה של ממש היא הייתה אינסופית. הנוסחה לא יכולה להיות נכונה עד הסוף, לחלקיק נקודתי כמו האלקטרון, ורק בפיזיקה הקוונטית מצאו דרך להשתלט על החידה הזאת." },
      ],
    },
    {
      title: { en: "Is the energy really in the field?", he: "האם האנרגיה באמת נמצאת בשדה?" },
      blocks: [
        { en: "With charges at rest one cannot tell. Energy *of* the charges and energy *in* the field give the same number for every experiment. The difference shows when things change. A radio wave leaves its aerial, and for some time the energy is neither in the transmitter nor in the receiver. It travels between them, in the field.", he: "כשהמטענים במנוחה אי אפשר לדעת. אנרגיה *של* המטענים ואנרגיה *בתוך* השדה נותנות אותו מספר בכל ניסוי. ההבדל מתגלה כשדברים משתנים. גל רדיו עוזב את האנטנה, ובמשך זמן מה האנרגיה אינה במשדר ואינה במקלט. היא נעה ביניהם, בשדה." },
        { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] took this position before anyone had made such waves. In his paper of 1865 he writes that in speaking of the energy of the field “I wish to be understood literally”. On the old theories it resides in the charged bodies, he says, and on his “it resides in the electromagnetic field, in the space surrounding the electrified and magnetic bodies”.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] החזיק בעמדה הזאת עוד לפני שמישהו יצר גלים כאלה. במאמר שלו מ־1865 הוא כותב שכשהוא מדבר על האנרגיה של השדה ״אני מבקש שיבינו אותי כפשוטו״. לפי התאוריות הישנות, הוא אומר, היא שוכנת בגופים הטעונים, ולפי שלו ״היא שוכנת בשדה האלקטרומגנטי, במרחב שמקיף את הגופים המחושמלים והממוגנטים״." },
        { en: "A magnetic field has an energy density of its own, $B^2/2\\mu_0$. In a light wave the two are equal at every moment. How the energy flows from place to place is given by the [[term:poynting-vector|Poynting vector]].", he: "גם לשדה מגנטי יש צפיפות אנרגיה, $B^2/2\\mu_0$. בגל אור השתיים שוות בכל רגע. איך האנרגיה זורמת ממקום למקום אומר [[term:poynting-vector|וקטור פוינטינג]]." },
      ],
    },
    {
      title: { en: "Why fields are poor stores of energy", he: "למה שדות הם מאגר חלש של אנרגיה" },
      blocks: [
        { en: "Air breaks down at about 3 million volts per metre. At that field a cubic metre holds 40 joules, enough to lift a one-kilogram bag of sugar by four metres. A cubic metre of petrol releases more than thirty billion joules when it burns.", he: "אוויר נפרץ בערך ב־3 מיליון וולט למטר. בשדה כזה יש במטר מעוקב 40 ג׳אול, מספיק כדי להרים שקית סוכר של קילוגרם בארבעה מטרים. מטר מעוקב של בנזין משחרר בשרפה יותר משלושים מיליארד ג׳אול." },
        { en: "Solids do better, because they stand stronger fields and because the insulator itself takes up energy as its molecules are pulled out of shape. In a material the density is $\\tfrac12\\kappa\\varepsilon_0E^2$, with $\\kappa$ the [[term:dielectric-constant|dielectric constant]]. Mica at its limit of 118 million volts per metre reaches about 370 kilojoules per cubic metre. Inside atoms the fields are thousands of times stronger again, and it is there that chemical energy comes from.", he: "חומרים מוצקים מצליחים יותר, כי הם עומדים בשדות חזקים יותר, וכי המבודד עצמו קולט אנרגיה כשהמולקולות שלו נמתחות. בחומר הצפיפות היא $\\tfrac12\\kappa\\varepsilon_0E^2$, כאשר $\\kappa$ הוא [[term:dielectric-constant|המקדם הדיאלקטרי]]. נציץ, בגבול שלו, 118 מיליון וולט למטר, מגיע בערך ל־370 קילו־ג׳אול למטר מעוקב. בתוך אטומים השדות חזקים עוד פי אלפים, ומשם באה האנרגיה הכימית." },
      ],
    },
  ],
  formulas: [
    {
      tex: "u = \\tfrac12\\,\\varepsilon_0 E^2",
      text: { en: "The energy per cubic metre of an electric field E in empty space. Since 1 V/m = 1 N/C, the result is in J/m³.", he: "האנרגיה למטר מעוקב של שדה חשמלי E בחלל ריק. מכיוון ש־⁦1 V/m = 1 N/C⁩, התוצאה היא ב־⁦J/m³⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "u = \\tfrac12\\,\\kappa\\,\\varepsilon_0 E^2",
      text: { en: "The same inside an insulator with dielectric constant κ that responds in proportion to the field. It includes the energy stored in the material.", he: "אותו דבר בתוך מבודד עם מקדם דיאלקטרי κ, שמגיב ביחס ישר לשדה. הנוסחה כוללת את האנרגיה שנאגרת בחומר." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "U = \\int \\tfrac12\\,\\varepsilon_0 E^2\\, dV",
      text: { en: "The total energy of a field: the density added up over all of space. Here dV is a small piece of volume, not a voltage.", he: "כל האנרגיה של שדה: הצפיפות, מסוכמת על פני כל המרחב. כאן ⁦dV⁩ הוא חלק קטן של נפח, לא מתח." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "U = \\frac{Q^2}{8\\pi\\varepsilon_0 R}",
      text: { en: "The energy of the field around a ball of radius R whose charge Q sits on its surface.", he: "האנרגיה של השדה סביב כדור ברדיוס R שהמטען שלו, Q, נמצא על פניו." },
    },
    {
      tex: "u = \\tfrac12\\,\\varepsilon_0 E^2 + \\frac{B^2}{2\\mu_0}",
      text: { en: "Electric and magnetic field together, in empty space.", he: "שדה חשמלי ושדה מגנטי יחד, בחלל ריק." },
    },
  ],
  table: {
    title: { en: "How much energy a cubic metre of field holds", he: "כמה אנרגיה מחזיק מטר מעוקב של שדה" },
    intro: { en: "Calculated from the field strength with the formulas above.", he: "מחושב מעוצמת השדה לפי הנוסחאות שלמעלה." },
    header: [{ en: "Field", he: "שדה" }, { en: "Strength", he: "עוצמה" }, { en: "Energy per cubic metre", he: "אנרגיה במטר מעוקב" }],
    rows: [
      [{ en: "Air in fine weather, near the ground", he: "אוויר במזג אוויר נאה, קרוב לקרקע" }, "120 V/m", "6.4 × 10⁻⁸ J"],
      [{ en: "Sunlight above the atmosphere, both fields together", he: "אור השמש מעל האטמוספרה, שני השדות יחד" }, { en: "average flow 1361 W/m²", he: "שטף ממוצע ⁦1361 W/m²⁩" }, "4.5 × 10⁻⁶ J"],
      [{ en: "Two plates, 10 V across 1 mm", he: "שני לוחות, ⁦10 V⁩ על פני ⁦1 mm⁩" }, "10⁴ V/m", "4.4 × 10⁻⁴ J"],
      [{ en: "Air just before a spark", he: "אוויר רגע לפני ניצוץ" }, "3 × 10⁶ V/m", "40 J"],
      [{ en: "Mica at its limit (κ = 6)", he: "נציץ בגבול שלו (⁦κ = 6⁩)" }, "1.18 × 10⁸ V/m", "3.7 × 10⁵ J"],
      [{ en: "At 0.053 nm from a proton, the electron's distance in hydrogen", he: "במרחק ⁦0.053 nm⁩ מפרוטון, המרחק של האלקטרון במימן" }, "5.1 × 10¹¹ V/m", "1.2 × 10¹² J"],
    ],
  },
  timeline: [
    {
      year: "1837",
      title: { en: "Action through the medium", he: "פעולה דרך התווך" },
      text: { en: "[[person:michael-faraday|Michael Faraday]] finds that the insulator between two conductors takes part in the electric action. He pictures it as passed on from particle to particle and not across a void.", he: "[[person:michael-faraday|מייקל פאראדיי]] מוצא שהמבודד בין שני מוליכים משתתף בפעולה החשמלית. הוא מתאר אותה כעוברת מחלקיק לחלקיק, ולא מדלגת על פני ריק." },
    },
    {
      year: "1865",
      title: { en: "Energy in space", he: "אנרגיה במרחב" },
      text: { en: "[[person:james-clerk-maxwell|Maxwell]] publishes *A Dynamical Theory of the Electromagnetic Field*. It contains an expression for the energy in each part of the field, electric and magnetic.", he: "[[person:james-clerk-maxwell|מקסוול]] מפרסם את *A Dynamical Theory of the Electromagnetic Field*. יש בו ביטוי לאנרגיה בכל חלק של השדה, החשמלי והמגנטי." },
    },
    {
      year: "1884",
      title: { en: "How the energy moves", he: "איך האנרגיה נעה" },
      text: { en: "[[person:john-henry-poynting|John Henry Poynting]] shows how to calculate the flow of energy through the field, for example from the space around a wire into the wire.", he: "[[person:john-henry-poynting|ג׳ון הנרי פוינטינג]] מראה איך לחשב את זרימת האנרגיה דרך השדה, למשל מהמרחב שסביב תיל אל תוך התיל." },
    },
    {
      year: "1888",
      title: { en: "Waves in free space", he: "גלים בחלל הפתוח" },
      text: { en: "Heinrich Hertz publishes experiments with electromagnetic waves that travel through free space at a finite speed. The energy travels where there is no charge at all.", he: "היינריך הרץ מפרסם ניסויים בגלים אלקטרומגנטיים שנעים בחלל הפתוח במהירות סופית. האנרגיה נעה במקום שאין בו שום מטען." },
    },
  ],
  questions: [
    {
      question: { en: "What is the unit of energy density?", he: "מהי היחידה של צפיפות אנרגיה?" },
      answer: { en: "Joule per cubic metre. It is the same as newton per square metre, the pascal, so an energy density is also a pressure. The plates of a capacitor in air pull each other with exactly $\\tfrac12\\varepsilon_0E^2$ on each square metre.", he: "ג׳אול למטר מעוקב. זה אותו דבר כמו ניוטון למטר רבוע, כלומר פסקל, ולכן צפיפות אנרגיה היא גם לחץ. הלוחות של קבל אוויר מושכים זה את זה בכוח של $\\tfrac12\\varepsilon_0E^2$ בדיוק על כל מטר רבוע." },
    },
    {
      question: { en: "Why is there a factor of one half?", he: "למה יש בנוסחה חצי?" },
      answer: { en: "While a capacitor is charged, its field grows from zero to its final value. The first bits of charge are moved against almost no field and the last ones against the full field. On average it is half.", he: "כשקבל נטען, השדה שלו גדל מאפס עד לערך הסופי. את המנות הראשונות של המטען מעבירים כמעט בלי שדה שמתנגד, ואת האחרונות נגד השדה המלא. בממוצע זה חצי." },
    },
    {
      question: { en: "Do the energies of two fields add?", he: "האם האנרגיות של שני שדות מתחברות?" },
      answer: { en: "No, the *fields* add, and the energy follows the square of the sum. Two equal fields in the same direction hold four times the energy of one. In opposite directions they hold none. The difference is the work done in bringing the charges together.", he: "לא, *השדות* מתחברים, והאנרגיה הולכת לפי ריבוע הסכום. בשני שדות שווים באותו כיוון יש פי ארבעה אנרגיה מאשר באחד. בכיוונים מנוגדים אין בהם אנרגיה כלל. ההפרש הוא העבודה שנעשית כשמביאים את המטענים זה אל זה." },
    },
    {
      question: { en: "Is the energy in the plates or in the space between them?", he: "האם האנרגיה בלוחות או במרחב שביניהם?" },
      answer: { en: "In the space between them. The charges are on the plates, and moving them has built the field. If the gap is filled with an insulator, part of the energy is in the stretched molecules.", he: "במרחב שביניהם. המטענים נמצאים על הלוחות, והעברתם בנתה את השדה. אם המרווח מלא במבודד, חלק מהאנרגיה נמצא במולקולות המתוחות." },
    },
    {
      question: { en: "Is this the same as the energy density of a battery?", he: "האם זה אותו דבר כמו צפיפות האנרגיה של סוללה?" },
      answer: { en: "It is the same idea, energy per volume, for a different store. A battery keeps energy in chemical bonds and holds thousands of times more in the same volume than the field of an ordinary capacitor.", he: "זה אותו רעיון, אנרגיה ליחידת נפח, במאגר אחר. סוללה שומרת אנרגיה בקשרים כימיים, ובאותו נפח היא מחזיקה פי אלפים יותר מהשדה של קבל רגיל." },
    },
  ],
  related: ["electric-field", "capacitor", "capacitance-term", "permittivity", "magnetic-energy-density", "poynting-vector", "dielectric-constant", "dielectric-breakdown", "conservation-of-energy"],
  links: [
    {
      url: "https://archive.org/download/philtrans00041514/00041514_djvu.txt",
      label: { en: "Maxwell, A Dynamical Theory of the Electromagnetic Field (paragraphs 71 to 74)", he: "מקסוול, תאוריה דינמית של השדה האלקטרומגנטי (סעיפים 71 עד 74)" },
      publisher: "Philosophical Transactions, via the Internet Archive",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor",
      label: { en: "Energy stored in a capacitor, with the defibrillator", he: "האנרגיה שאגורה בקבל, עם הדפיברילטור" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric",
      label: { en: "Table of dielectric constants and strengths", he: "טבלה של מקדמים דיאלקטריים ושדות פריצה" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: { en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 1252 to 1274)", he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (סעיפים 1252 עד 1274)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Poynting_vector",
      label: { en: "The Poynting vector and the paper of 1884", he: "וקטור פוינטינג והמאמר מ־1884" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heinrich_Hertz",
      label: { en: "Heinrich Hertz and his waves", he: "היינריך הרץ והגלים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Energy_density",
      label: { en: "Energy density of fuels, batteries and fields", he: "צפיפות האנרגיה של דלקים, סוללות ושדות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Atmospheric_electricity",
      label: { en: "The field of the air in fine weather", he: "השדה של האוויר במזג אוויר נאה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Solar_constant",
      label: { en: "The power of sunlight above the atmosphere", he: "ההספק של אור השמש מעל האטמוספרה" },
      publisher: "Wikipedia",
    },
  ],
};
