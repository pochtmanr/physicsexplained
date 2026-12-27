import type { TermArticle } from "./types";

export const equationOfState: TermArticle = {
  seo: {
    title: { en: "Equation of State: Meaning, Formulas and Examples", he: "משוואת מצב: הסבר, נוסחאות ודוגמאות" },
    description: { en: "An equation of state links pressure, volume and temperature, so two of them fix the third. Compare the ideal gas law and van der Waals with real data.", he: "משוואת מצב קושרת לחץ, נפח וטמפרטורה, ולכן שניים מהם קובעים את השלישי. השוו את חוק הגז האידאלי ואת ואן דר ואלס לנתונים אמיתיים." },
  },
  definition: [
    { en: "An equation of state is a relation between the pressure, volume and temperature of a substance at rest. Choose two of them for a given amount of the substance, and the equation gives the third. The best known is the [[term:ideal-gas-law|ideal gas law]], $PV = nRT$.", he: "משוואת מצב היא קשר בין הלחץ, הנפח והטמפרטורה של חומר במנוחה. בחרו שניים מהם לכמות נתונה של החומר, והמשוואה נותנת את השלישי. המוכרת ביותר היא [[term:ideal-gas-law|חוק הגז האידאלי]], $PV = nRT$." },
    { en: "Put one mole of gas into a two-litre bottle at 320 K, and you cannot also choose the pressure: it will be about 13 bar. That is the whole idea. The state is set by a few numbers, and nature supplies the rest, whatever happened to the gas before. Each quantity in it is a [[term:state-function|state function]].", he: "הכניסו מול אחד של גז לבקבוק של שני ליטר ב־⁦320 K⁩, ואת הלחץ כבר אי אפשר לבחור: הוא יהיה בערך ⁦13 bar⁩. זה כל הרעיון. כמה מספרים קובעים את המצב, והטבע משלים את השאר, ולא משנה מה עבר על הגז קודם. כל גודל במשוואה הוא [[term:state-function|פונקציית מצב]]." },
    {
      scene: "StateEquationScene",
      caption: { en: "One mole of carbon dioxide: two equations of state and the real gas. In a large volume all three pressures nearly agree. Squeeze the gas and the ideal gas law asks for far too much pressure. The van der Waals equation follows the data much further, then fails as well.", he: "מול אחד של פחמן דו־חמצני: שתי משוואות מצב והגז האמיתי. בנפח גדול שלושת הלחצים כמעט מסכימים. דחסו את הגז, וחוק הגז האידאלי דורש לחץ גבוה הרבה יותר מדי. משוואת ואן דר ואלס עוקבת אחרי הנתונים הרבה יותר רחוק, ואז נכשלת גם היא." },
    },
    { en: "The ideal gas law is only one such equation. Real gases, liquids, solids, even the matter inside stars have their own. None of them follows from the laws of thermodynamics alone. An equation of state has to be measured, or worked out from how the molecules behave.", he: "חוק הגז האידאלי הוא רק אחת המשוואות האלה. לגזים אמיתיים, לנוזלים, למוצקים ואפילו לחומר שבתוך כוכבים יש משוואות משלהם. אף אחת מהן אינה נובעת מחוקי התרמודינמיקה לבדם. משוואת מצב צריך למדוד, או לחשב מתוך ההתנהגות של המולקולות." },
  ],
  sections: [
    {
      title: { en: "From thin gas to dense gas", he: "מגז דליל לגז צפוף" },
      blocks: [
        { en: "The ideal gas law treats molecules as points that ignore one another. In a thin gas that is nearly true. At 320 K and 2 litres it puts the pressure of one mole of carbon dioxide at 13.3 bar, where the real gas has 12.6. In a tenth of that volume it says 133 bar, and the truth is 78.", he: "חוק הגז האידאלי מתייחס למולקולות כאל נקודות שמתעלמות זו מזו. בגז דליל זה כמעט נכון. ב־⁦320 K⁩ וב־2 ליטר הוא נותן למול אחד של פחמן דו־חמצני לחץ של ⁦13.3 bar⁩, ובגז האמיתי הוא 12.6. בעשירית מהנפח הזה הוא אומר ⁦133 bar⁩, והאמת היא 78." },
        { en: "[[person:johannes-van-der-waals|Johannes van der Waals]] made two repairs. Molecules take up room, so the space left for flight is smaller than the vessel. They also attract one another, which lowers the pressure on the walls. With one number for each effect his [[term:van-der-waals-equation|equation]] gives 78 bar as well, and it even hints that the gas can turn liquid.", he: "[[person:johannes-van-der-waals|יוהנס ואן דר ואלס]] הכניס שני תיקונים. מולקולות תופסות מקום, ולכן המרחב שנשאר להן לתעופה קטן מהכלי. הן גם מושכות זו את זו, וזה מוריד את הלחץ על הדפנות. עם מספר אחד לכל אפקט, גם [[term:van-der-waals-equation|המשוואה]] שלו נותנת ⁦78 bar⁩, והיא אפילו רומזת שהגז יכול להפוך לנוזל." },
        { en: "It is not exact. At 0.06 litres it is wrong by more than a factor of three. For accurate work engineers use long equations fitted to thousands of measurements. The reference data in the figure come from one of these, made for carbon dioxide alone.", he: "היא אינה מדויקת. ב־0.06 ליטר היא טועה ביותר מפי שלושה. לעבודה מדויקת מהנדסים משתמשים במשוואות ארוכות שהותאמו לאלפי מדידות. נתוני הייחוס שבאיור באים מאחת כזאת, שנבנתה לפחמן דו־חמצני בלבד." },
      ],
    },
    {
      title: { en: "One law at low density", he: "חוק אחד בצפיפות נמוכה" },
      blocks: [
        { en: "Every gas behaves ideally if it is thin enough. The way it departs from the ideal can be written as a series, the *virial equation*. Its first correction is proportional to the density, with a number $B$ that depends on the gas and on the temperature.", he: "כל גז מתנהג כגז אידאלי אם הוא דליל מספיק. את הסטייה שלו מהאידאלי אפשר לכתוב כטור, *המשוואה הוויריאלית*. התיקון הראשון בה פרופורציוני לצפיפות, עם מספר $B$ שתלוי בגז ובטמפרטורה." },
        {
          scene: "GasThermometerLimitScene",
          caption: { en: "Four real gases agree when there is almost nothing of them. Each line is a thermometer filled with a different gas and put into boiling water. At ordinary filling pressures they disagree slightly. Towards zero pressure all lines meet at one value.", he: "ארבעה גזים אמיתיים מסכימים כשכמעט לא נשאר מהם דבר. כל קו הוא מד־חום שמולא בגז אחר והוכנס למים רותחים. בלחצי מילוי רגילים הם חלוקים מעט. לקראת לחץ אפס כל הקווים נפגשים בערך אחד." },
        },
        { en: "The correction is small in everyday air. For nitrogen at 0 °C, $B$ is −10 cm³ per mole, while a mole at one atmosphere fills 22,400 cm³. The ideal gas law is then off by less than a twentieth of a per cent. This common limit of all gases is what makes a gas thermometer trustworthy.", he: "באוויר של חיי היום־יום התיקון קטן. בחנקן ב־⁦0 °C⁩ המקדם $B$ הוא ⁦−10 cm³⁩ למול, ומול באטמוספרה אחת ממלא ⁦22,400 cm³⁩. חוק הגז האידאלי טועה אז בפחות מחלק אחד מעשרים של אחוז. הגבול הזה, המשותף לכל הגזים, הוא שהופך מד־חום גז לאמין." },
      ],
    },
    {
      title: { en: "Liquids and solids", he: "נוזלים ומוצקים" },
      blocks: [
        { en: "Liquids and solids have equations of state too, with quite different numbers. Press on water at 20 °C with 200 bar and its volume shrinks by 0.9 %. The same pressure would squeeze an ideal gas that started at 1 bar to a two-hundredth of its volume. That is why water is often treated as if it could not be compressed at all.", he: "גם לנוזלים ולמוצקים יש משוואות מצב, עם מספרים שונים מאוד. לחצו על מים ב־⁦20 °C⁩ בלחץ של ⁦200 bar⁩, והנפח שלהם יקטן ב־⁦0.9 %⁩. אותו לחץ היה מכווץ גז אידאלי שהתחיל ב־⁦1 bar⁩ לחלק אחד ממאתיים של נפחו. לכן מתייחסים למים לעתים קרובות כאילו אי אפשר לדחוס אותם כלל." },
        { en: "At some temperatures and pressures a substance changes [[term:phase|phase]], and its volume jumps. In the figure, carbon dioxide at 280 K shows a flat stretch at 41.6 bar, where gas turns into liquid while the pressure stays the same. The [[term:phase-diagram|phase diagram]] maps where this happens.", he: "בטמפרטורות ובלחצים מסוימים חומר משנה [[term:phase|פאזה]], והנפח שלו קופץ. באיור, לפחמן דו־חמצני ב־⁦280 K⁩ יש קטע אופקי ב־⁦41.6 bar⁩, שבו הגז נעשה נוזל והלחץ אינו משתנה. [[term:phase-diagram|דיאגרמת הפאזות]] ממפה היכן זה קורה." },
      ],
    },
    {
      title: { en: "What an equation of state does not tell", he: "מה משוואת מצב אינה מספרת" },
      blocks: [
        { en: "It says nothing about how much energy the substance holds. Helium and nitrogen both follow $PV = nRT$ at ordinary pressure, yet warming a mole of nitrogen at constant volume takes 20.8 J per kelvin and a mole of helium only 12.5. To know a gas fully one needs its [[term:molar-heat-capacity|heat capacity]] as well.", he: "היא אינה אומרת כמה אנרגיה יש בחומר. גם הליום וגם חנקן מקיימים $PV = nRT$ בלחץ רגיל, ובכל זאת חימום של מול חנקן בנפח קבוע דורש ⁦20.8 J⁩ לקלווין, ושל מול הליום רק 12.5. כדי להכיר גז עד הסוף צריך לדעת גם את [[term:molar-heat-capacity|קיבול החום]] שלו." },
        { en: "It also holds only in balance. While a gas rushes through an open tap it has no single pressure, and there is nothing to put into the equation. A path on a [[term:pv-diagram|PV diagram]] assumes that the gas keeps to its equation of state at every step. Our page on [[/thermodynamics/the-ideal-gas-law|the ideal gas law]] shows how the simplest one was put together, and the [[/play/gas-lab|Gas Lab]] lets you try it.", he: "היא גם נכונה רק בשיווי משקל. כשגז פורץ דרך ברז פתוח אין לו לחץ אחד, ואין מה להציב במשוואה. מסלול ב[[term:pv-diagram|דיאגרמת PV]] מניח שהגז מקיים את משוואת המצב שלו בכל צעד. העמוד שלנו על [[/thermodynamics/the-ideal-gas-law|חוק הגז האידאלי]] מראה איך הורכבה הפשוטה מכולן, וב[[/play/gas-lab|מעבדת הגז]] אפשר לנסות אותה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "f(P, V, T) = 0",
      text: { en: "The general form for a fixed amount of one substance: one relation between three quantities, so two can be chosen freely.", he: "הצורה הכללית לכמות קבועה של חומר אחד: קשר אחד בין שלושה גדלים, ולכן אפשר לבחור שניים מהם בחופשיות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "PV = nRT",
      text: { en: "The ideal gas law, for a thin gas. R is 8.314 J/(mol·K) for every gas, and T must be in kelvin.", he: "חוק הגז האידאלי, לגז דליל. R הוא ⁦8.314 J/(mol·K)⁩ לכל גז, ו־T חייבת להיות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\left(P + \\frac{a}{V_m^2}\\right)(V_m - b) = RT",
      text: { en: "The van der Waals equation for one mole of volume V_m. The constant a stands for the attraction of the molecules and b for their size. For carbon dioxide they are 0.364 Pa·m⁶/mol² and 42.7 cm³/mol.", he: "משוואת ואן דר ואלס למול אחד בנפח ⁦V_m⁩. הקבוע a מייצג את המשיכה בין המולקולות, ו־b את הגודל שלהן. לפחמן דו־חמצני הם ⁦0.364 Pa·m⁶/mol²⁩ ו־⁦42.7 cm³/mol⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{P V_m}{R T} = 1 + \\frac{B(T)}{V_m} + \\frac{C(T)}{V_m^2} + \\dots",
      text: { en: "The virial equation. Each term is a correction that matters only in a denser gas. B is negative when attraction between the molecules wins and positive when their size does.", he: "המשוואה הוויריאלית. כל איבר הוא תיקון שיש לו משקל רק בגז צפוף יותר. B שלילי כשהמשיכה בין המולקולות גוברת, וחיובי כשהגודל שלהן גובר." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "One mole of carbon dioxide at 320 K", he: "מול אחד של פחמן דו־חמצני ב־⁦320 K⁩" },
    intro: { en: "Pressure in bar from the two simplest equations, beside the reference values of the NIST Chemistry WebBook.", he: "הלחץ בבר משתי המשוואות הפשוטות ביותר, לצד ערכי הייחוס של ⁦NIST Chemistry WebBook⁩." },
    header: [{ en: "Volume", he: "נפח" }, { en: "Ideal gas", he: "גז אידאלי" }, { en: "Van der Waals", he: "ואן דר ואלס" }, { en: "Reference", he: "ייחוס" }],
    rows: [
      [
        { en: "20 L", he: "⁦20 L⁩" },
        { en: "1.33", he: "1.33" },
        { en: "1.32", he: "1.32" },
        { en: "1.32", he: "1.32" },
      ],
      [
        { en: "2 L", he: "⁦2 L⁩" },
        { en: "13.3", he: "13.3" },
        { en: "12.7", he: "12.7" },
        { en: "12.6", he: "12.6" },
      ],
      [
        { en: "0.5 L", he: "⁦0.5 L⁩" },
        { en: "53.2", he: "53.2" },
        { en: "43.6", he: "43.6" },
        { en: "43.0", he: "43.0" },
      ],
      [
        { en: "0.2 L", he: "⁦0.2 L⁩" },
        { en: "133", he: "133" },
        { en: "78", he: "78" },
        { en: "78", he: "78" },
      ],
      [
        { en: "0.1 L", he: "⁦0.1 L⁩" },
        { en: "266", he: "266" },
        { en: "100", he: "100" },
        { en: "99", he: "99" },
      ],
      [
        { en: "0.06 L", he: "⁦0.06 L⁩" },
        { en: "443", he: "443" },
        { en: "527", he: "527" },
        { en: "153", he: "153" },
      ],
    ],
  },
  timeline: [
    {
      year: "1662",
      title: { en: "Pressure and volume", he: "לחץ ונפח" },
      text: { en: "[[person:robert-boyle|Robert Boyle]] traps air with mercury in a bent glass tube and publishes the rule that its volume falls in proportion as the pressure rises.", he: "[[person:robert-boyle|רוברט בויל]] כולא אוויר בעזרת כספית בצינור זכוכית כפוף, ומפרסם את הכלל שהנפח שלו קטן באותו יחס שבו הלחץ גדל." },
    },
    {
      year: "1802",
      title: { en: "Volume and temperature", he: "נפח וטמפרטורה" },
      text: { en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] publishes measurements showing that the volume of a gas grows evenly with its temperature. [[person:jacques-charles|Jacques Charles]] had found in 1787 that different gases expand alike.", he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] מפרסם מדידות שמראות שנפח הגז גדל באופן אחיד עם הטמפרטורה. [[person:jacques-charles|ז׳אק שארל]] מצא כבר ב־1787 שגזים שונים מתפשטים באותה מידה." },
    },
    {
      year: "1834",
      title: { en: "One equation", he: "משוואה אחת" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] joins the two rules into a single one. He counts temperature from −267 °C; today's figure is −273.15.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] מאחד את שני הכללים לכלל יחיד. הוא סופר את הטמפרטורה מ־⁦−267 °C⁩; הערך של היום הוא ⁦−273.15⁩." },
    },
    {
      year: "1869",
      title: { en: "Where gas and liquid meet", he: "היכן שגז ונוזל נפגשים" },
      text: { en: "[[person:thomas-andrews|Thomas Andrews]] measures carbon dioxide over a range of pressures and temperatures. Below about 31 °C it jumps from gas to liquid, above that it does not. No ideal gas behaves like that.", he: "[[person:thomas-andrews|תומס אנדרוז]] מודד פחמן דו־חמצני בטווח של לחצים וטמפרטורות. מתחת ל־⁦31 °C⁩ בערך הוא קופץ מגז לנוזל, ומעל לזה לא. שום גז אידאלי אינו מתנהג כך." },
    },
    {
      year: "1873",
      title: { en: "Van der Waals", he: "ואן דר ואלס" },
      text: { en: "In his doctoral thesis van der Waals gives an equation that covers both gas and liquid. The Nobel Prize in Physics of 1910 is for his work on the equation of state.", he: "בעבודת הדוקטור שלו נותן ואן דר ואלס משוואה שמכסה גם גז וגם נוזל. פרס נובל בפיזיקה של 1910 ניתן לו על עבודתו על משוואת המצב." },
    },
    {
      year: "1901",
      title: { en: "A series of corrections", he: "טור של תיקונים" },
      text: { en: "[[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] in Leiden writes the equation of state as a series, the form now called the virial equation.", he: "[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] בליידן כותב את משוואת המצב כטור, הצורה שנקראת היום המשוואה הוויריאלית." },
    },
    {
      year: "1949",
      title: { en: "Redlich and Kwong", he: "רדליך וקוונג" },
      text: { en: "Otto Redlich and Joseph Kwong, at the Shell company in California, improve on van der Waals with an equation that still has only two constants. Many equations used in chemical plants follow this pattern.", he: "אוטו רדליך וג׳וזף קוונג, מחברת ⁦Shell⁩ בקליפורניה, משפרים את ואן דר ואלס במשוואה שעדיין יש בה רק שני קבועים. משוואות רבות שמשתמשים בהן במפעלים כימיים בנויות לפי התבנית הזאת." },
    },
    {
      year: "1996",
      title: { en: "The reference for carbon dioxide", he: "הייחוס לפחמן דו־חמצני" },
      text: { en: "Roland Span and Wolfgang Wagner publish an equation that covers the gas and the liquid up to 1100 K and 800 MPa. The data in the first figure come from it.", he: "רולנד שפאן ווולפגנג וגנר מפרסמים משוואה שמכסה את הגז ואת הנוזל עד ⁦1100 K⁩ ו־⁦800 MPa⁩. הנתונים שבאיור הראשון באים ממנה." },
    },
  ],
  questions: [
    {
      question: { en: "What is an equation of state in simple terms?", he: "מהי משוואת מצב במילים פשוטות?" },
      answer: { en: "A rule that tells you how a substance answers when you squeeze or heat it. Give it the temperature and the volume, and it gives you the pressure.", he: "כלל שאומר איך חומר מגיב כשדוחסים או מחממים אותו. תנו לו את הטמפרטורה ואת הנפח, והוא נותן לכם את הלחץ." },
    },
    {
      question: { en: "Is the ideal gas law an equation of state?", he: "האם חוק הגז האידאלי הוא משוואת מצב?" },
      answer: { en: "Yes, the simplest one. It is accurate for thin gases well above the temperature at which they condense. For a dense gas or a liquid another equation is needed.", he: "כן, הפשוטה ביותר. הוא מדויק לגזים דלילים, הרבה מעל הטמפרטורה שבה הם מתעבים. לגז צפוף או לנוזל צריך משוואה אחרת." },
    },
    {
      question: { en: "What is the difference between a state function and an equation of state?", he: "מה ההבדל בין פונקציית מצב למשוואת מצב?" },
      answer: { en: "A [[term:state-function|state function]] is a quantity that depends only on the present state, such as pressure, volume or internal energy. An equation of state is a relation between several of them.", he: "[[term:state-function|פונקציית מצב]] היא גודל שתלוי רק במצב הנוכחי, כמו לחץ, נפח או אנרגיה פנימית. משוואת מצב היא קשר בין כמה גדלים כאלה." },
    },
    {
      question: { en: "Which equation of state is the most accurate?", he: "איזו משוואת מצב היא המדויקת ביותר?" },
      answer: { en: "None is best for everything. Reference equations made for a single substance agree with careful measurements to a small fraction of a per cent, but have dozens of terms. The van der Waals equation is rougher, and shows in two numbers why real gases differ from the ideal.", he: "אין אחת שהיא הטובה ביותר לכול. משוואות ייחוס שנבנו לחומר יחיד מסכימות עם מדידות קפדניות עד שבריר של אחוז, אבל יש בהן עשרות איברים. משוואת ואן דר ואלס גסה יותר, ומראה בשני מספרים למה גזים אמיתיים שונים מהאידאלי." },
    },
    {
      question: { en: "What does equation of state mean in cosmology?", he: "מה פירוש משוואת מצב בקוסמולוגיה?" },
      answer: { en: "The same idea for the contents of the universe: how pressure depends on energy density. It is usually given as one number, $w$, the ratio of the two. It is 0 for ordinary matter, 1/3 for radiation and −1 for a cosmological constant, the simplest form of [[term:dark-energy|dark energy]].", he: "אותו רעיון, לתוכן של היקום: איך הלחץ תלוי בצפיפות האנרגיה. בדרך כלל נותנים אותה כמספר אחד, $w$, היחס בין השניים. הוא 0 לחומר רגיל, ⁦1/3⁩ לקרינה ו־⁦−1⁩ לקבוע קוסמולוגי, הצורה הפשוטה ביותר של [[term:dark-energy|אנרגיה אפלה]]." },
    },
  ],
  related: [
    "ideal-gas-law",
    "van-der-waals-equation",
    "state-function",
    "compressibility-factor",
    "gas-constant",
    "pv-diagram",
    "critical-point",
    "phase-diagram",
  ],
  links: [
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Pressure, volume and temperature of carbon dioxide and water", he: "לחץ, נפח וטמפרטורה של פחמן דו־חמצני ושל מים" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://srd.nist.gov/jpcrdreprint/1.555991.pdf",
      label: { en: "Span and Wagner, 1996: a new equation of state for carbon dioxide", he: "שפאן ווגנר, 1996: משוואת מצב חדשה לפחמן דו־חמצני" },
      publisher: "Journal of Physical and Chemical Reference Data",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-1-thermodynamic-systems",
      label: { en: "Thermodynamic systems and the equation of state", he: "מערכות תרמודינמיות ומשוואת המצב" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Equation_of_state",
      label: { en: "Equation of state: history and forms", he: "משוואת מצב: תולדות וצורות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1910/waals/facts/",
      label: { en: "Johannes Diderik van der Waals", he: "יוהנס דידריק ואן דר ואלס" },
      publisher: "The Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Van_der_Waals_equation",
      label: { en: "The van der Waals equation", he: "משוואת ואן דר ואלס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thomas_Andrews_(scientist)",
      label: { en: "Thomas Andrews and carbon dioxide", he: "תומס אנדרוז ופחמן דו־חמצני" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Virial_expansion",
      label: { en: "The virial equation of Kamerlingh Onnes", he: "המשוואה הוויריאלית של קמרלינג אונס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Redlich%E2%80%93Kwong_equation_of_state",
      label: { en: "The equation of Redlich and Kwong", he: "המשוואה של רדליך וקוונג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Equation_of_state_(cosmology)",
      label: { en: "Equation of state in cosmology", he: "משוואת מצב בקוסמולוגיה" },
      publisher: "Wikipedia",
    },
  ],
};
