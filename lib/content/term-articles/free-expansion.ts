import type { TermArticle } from "./types";

export const freeExpansion: TermArticle = {
  seo: {
    title: { en: "Free Expansion: Does a Gas Cool in a Vacuum?", he: "התפשטות חופשית: האם גז מתקרר בריק?" },
    description: { en: "In a free expansion a gas rushes into a vacuum. It does no work and takes in no heat, so an ideal gas keeps its temperature. See what real gases do.", he: "בהתפשטות חופשית גז פורץ אל ריק. הוא אינו עושה עבודה ואינו קולט חום, ולכן גז אידאלי שומר על הטמפרטורה שלו. ראו מה קורה בגזים אמיתיים." },
  },
  definition: [
    { en: "Free expansion is the rush of a gas into an empty space. Join a full vessel to one that has been pumped empty, open the tap, and the gas fills both. It has nothing to push against, so it does no [[term:work-thermodynamic|work]] on anything outside. It is also called Joule expansion.", he: "התפשטות חופשית היא פריצה של גז אל מקום ריק. חברו כלי מלא לכלי שהאוויר נשאב ממנו, פתחו את הברז, והגז ימלא את שניהם. אין לו כנגד מה לדחוף, ולכן הוא אינו עושה [[term:work-thermodynamic|עבודה]] על שום דבר בחוץ. קוראים לה גם התפשטות ג׳ול." },
    { en: "If the vessels are insulated, no [[term:heat|heat]] comes in either. By the [[term:first-law-of-thermodynamics|first law of thermodynamics]] the [[term:internal-energy|internal energy]] of the gas is then the same after as before. For an ideal gas that means the same [[term:temperature|temperature]]: the pressure falls, the volume grows, and the gas is as warm as it was.", he: "אם הכלים מבודדים, גם [[term:heat|חום]] אינו נכנס. לפי [[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]] [[term:internal-energy|האנרגיה הפנימית]] של הגז בסוף שווה אפוא לזו שבהתחלה. בגז אידאלי פירוש הדבר אותה [[term:temperature|טמפרטורה]]: הלחץ יורד, הנפח גדל, והגז חם בדיוק כפי שהיה." },
    {
      scene: "JouleFreeExpansionScene",
      caption: { en: "Air let into an empty vessel under water, as Joule did it in 1845. The first vessel turns cold and the second hot, and the two nearly cancel. Real air should end about 3 K colder, but shared with 7.5 kg of water that is only 0.004 K.", he: "אוויר פורץ אל כלי ריק בתוך מים, כמו בניסוי של ג׳ול מ־1845. הכלי הראשון נעשה קר והשני חם, והשניים כמעט מתקזזים. אוויר אמיתי אמור להתקרר בסך הכול בכ־⁦3 K⁩, אבל כשהקירור מתחלק עם ⁦7.5 kg⁩ של מים הוא רק ⁦0.004 K⁩." },
    },
    { en: "The two vessels do not behave alike on the way. The gas that stays behind pushes the rest out and cools. The gas that arrives is pushed in from behind and ends up hotter. The statement about equal temperature is about the whole gas, once it has settled.", he: "בדרך, שני הכלים אינם מתנהגים אותו דבר. הגז שנשאר מאחור דוחף החוצה את השאר ומתקרר. את הגז שמגיע דוחפים מאחור, והוא מסיים חם יותר. הקביעה שהטמפרטורה שווה נוגעת לגז כולו, אחרי שנרגע." },
  ],
  sections: [
    {
      title: { en: "Why an ideal gas does not cool", he: "למה גז אידאלי אינו מתקרר" },
      blocks: [
        { en: "A gas that pushes a piston cools, because each molecule that hits the retreating piston bounces off a little slower than it came. In a free expansion there is no retreating wall. The molecules fly on through the open tap at the speed they had. Their average energy, and so the temperature, stays the same.", he: "גז שדוחף בוכנה מתקרר, כי כל מולקולה שפוגעת בבוכנה הנסוגה ניתזת ממנה קצת לאט יותר משהגיעה. בהתפשטות חופשית אין דופן שנסוגה. המולקולות ממשיכות לעוף דרך הברז הפתוח במהירות שהייתה להן. האנרגיה הממוצעת שלהן, ולכן גם הטמפרטורה, נשארת כפי שהייתה." },
        { en: "This tells us something about the gas itself. Its volume has changed and its energy has not, so the internal energy of an ideal gas depends on the temperature alone. The page on [[/thermodynamics/isothermal-and-adiabatic-processes|isothermal and adiabatic processes]] builds both of its curves on that result.", he: "זה מלמד משהו על הגז עצמו. הנפח שלו השתנה והאנרגיה שלו לא, ולכן האנרגיה הפנימית של גז אידאלי תלויה בטמפרטורה בלבד. העמוד על [[/thermodynamics/isothermal-and-adiabatic-processes|תהליכים איזותרמיים ואדיאבטיים]] בונה על התוצאה הזאת את שתי העקומות שלו." },
      ],
    },
    {
      title: { en: "Three ways to the same volume", he: "שלוש דרכים לאותו נפח" },
      blocks: [
        { en: "The formula $PV^{\\gamma} = \\text{const}$ does not apply here, although no heat is exchanged. It needs a gas that has one pressure at every moment and pushes a piston as it goes. A gas in full rush has no single pressure, and a [[term:pv-diagram|PV diagram]] can show only where it starts and where it ends.", he: "הנוסחה $PV^{\\gamma} = \\text{const}$ אינה חלה כאן, אף שאין חילופי חום. היא דורשת גז שיש לו לחץ אחד בכל רגע ושדוחף בוכנה תוך כדי התפשטות. לגז בעיצומה של פריצה אין לחץ אחד, ו[[term:pv-diagram|דיאגרמת PV]] יכולה להראות רק היכן הוא מתחיל והיכן הוא מסיים." },
        {
          scene: "ThreeExpansionsScene",
          caption: { en: "Free, isothermal and adiabatic expansion of the same gas. The free expansion ends where the isothermal one does, with no curve between and no work done. The adiabatic one ends colder. Only in the free expansion does the total entropy grow.", he: "התפשטות חופשית, איזותרמית ואדיאבטית של אותו גז. החופשית מסתיימת באותה נקודה כמו האיזותרמית, בלי עקומה ביניהן ובלי עבודה. האדיאבטית מסתיימת קרה יותר. רק בהתפשטות החופשית האנטרופיה הכוללת גדלה." },
        },
        { en: "One mole at 300 K that goes from 10 to 25 litres shows the difference. In a slow [[term:isothermal-process|isothermal]] expansion it does 2286 J of work and takes 2286 J of heat from a [[term:heat-reservoir|reservoir]]. In a slow [[term:adiabatic-process|adiabatic]] one, for a gas of single atoms, it does 1710 J and cools to 163 K. In a free expansion the work and the heat are zero and the temperature is still 300 K.", he: "מול אחד ב־⁦300 K⁩ שעובר מ־10 ל־25 ליטר מראה את ההבדל. בהתפשטות [[term:isothermal-process|איזותרמית]] איטית הוא עושה ⁦2286 J⁩ של עבודה וקולט ⁦2286 J⁩ של חום מ[[term:heat-reservoir|מאגר]]. בהתפשטות [[term:adiabatic-process|אדיאבטית]] איטית, בגז של אטומים בודדים, הוא עושה ⁦1710 J⁩ ומתקרר ל־⁦163 K⁩. בהתפשטות חופשית העבודה והחום הם אפס והטמפרטורה עדיין ⁦300 K⁩." },
      ],
    },
    {
      title: { en: "Why the gas never goes back", he: "למה הגז לעולם אינו חוזר" },
      blocks: [
        { en: "A free expansion is an [[term:irreversible-process|irreversible process]]. No energy has been lost, but the gas will not return to the first vessel by itself. Its [[term:entropy|entropy]] has grown by $nR\\ln(V_2/V_1)$, or 7.62 J/K in the example, and nothing outside has lost any.", he: "התפשטות חופשית היא [[term:irreversible-process|תהליך בלתי הפיך]]. שום אנרגיה לא אבדה, אבל הגז לא יחזור מעצמו לכלי הראשון. [[term:entropy|האנטרופיה]] שלו גדלה ב־$nR\\ln(V_2/V_1)$, שהם ⁦7.62 J/K⁩ בדוגמה, ושום דבר בחוץ לא איבד אנטרופיה." },
        {
          scene: "GasSpreadingScene",
          caption: { en: "Particles let out of one half of a box, with their entropy. With 4 particles they all come back now and then. With 100 they never do in the time shown, because the ways to be spread out outnumber the ways to be all on one side.", he: "חלקיקים שמשתחררים מחצי אחד של תיבה, והאנטרופיה שלהם. ב־4 חלקיקים כולם חוזרים מדי פעם. ב־100 זה לא קורה אף פעם בזמן המוצג, כי הדרכים להיות מפוזרים רבות בהרבה מהדרכים להיות כולם בצד אחד." },
        },
        { en: "Each particle is in the first half about half of the time. All of $N$ are there together once in $2^N$ looks. For 10 that is about one in a thousand. For the $6 \\times 10^{23}$ in a mole it is never, for all practical purposes.", he: "כל חלקיק נמצא בחצי הראשון בערך חצי מהזמן. כל $N$ החלקיקים נמצאים שם יחד פעם אחת מתוך $2^N$ הצצות. ב־10 חלקיקים זה בערך אחת לאלף. ב־$6 \\times 10^{23}$ החלקיקים שבמול זה אף פעם, לכל צורך מעשי." },
      ],
    },
    {
      title: { en: "What real gases do", he: "מה קורה בגזים אמיתיים" },
      blocks: [
        { en: "The molecules of a real gas attract one another weakly. Moving apart costs them some of their energy of motion, and the gas cools. The denser the gas and the stronger the attraction, the larger the effect. Carbon dioxide that doubles its volume from 10 bar cools by 5 K, nitrogen by 1.4 K.", he: "המולקולות של גז אמיתי מושכות זו את זו משיכה חלשה. ההתרחקות עולה להן חלק מאנרגיית התנועה שלהן, והגז מתקרר. ככל שהגז צפוף יותר והמשיכה חזקה יותר, האפקט גדול יותר. פחמן דו־חמצני שמכפיל את נפחו מ־⁦10 bar⁩ מתקרר ב־⁦5 K⁩, וחנקן ב־⁦1.4 K⁩." },
        { en: "Helium is the exception at room temperature. Its atoms attract each other so little that the push of close collisions decides, and it warms by a few hundredths of a degree. Hydrogen still cools, but by much less than nitrogen.", he: "הליום הוא היוצא מן הכלל בטמפרטורת החדר. האטומים שלו מושכים זה את זה כל כך מעט, שהדחייה בהתנגשויות קרובות היא שמכריעה, והוא מתחמם בכמה מאיות המעלה. מימן עדיין מתקרר, אבל הרבה פחות מחנקן." },
        { en: "This is not the [[term:joule-thomson-effect|Joule–Thomson effect]], which cools the gas in a refrigerator or an air liquefier. There the gas is pressed steadily through a narrow opening, work is done on it on one side and by it on the other, and hydrogen at room temperature does warm. In a free expansion no work is done at all.", he: "זה אינו [[term:joule-thomson-effect|אפקט ג׳ול–תומסון]], שמקרר את הגז במקרר או במתקן להנזלת אוויר. שם הגז נדחס בזרם קבוע דרך פתח צר, מצד אחד נעשית עליו עבודה ומהצד האחר הוא עושה עבודה, ומימן בטמפרטורת החדר אכן מתחמם. בהתפשטות חופשית אין עבודה כלל." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = 0,\\quad W = 0 \\;\\Longrightarrow\\; \\Delta U = 0",
      text: { en: "Free expansion in insulated vessels, for any gas. It is true of the start and the end, not of each part of the gas on the way.", he: "התפשטות חופשית בכלים מבודדים, לכל גז. זה נכון להתחלה ולסוף, ולא לכל חלק של הגז בדרך." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "T_2 = T_1, \\qquad P_2 = P_1\\,\\frac{V_1}{V_2}",
      text: { en: "The end state of an ideal gas. Twice the volume means half the pressure, at the same temperature.", he: "המצב הסופי של גז אידאלי. פי שניים נפח פירושו חצי מהלחץ, באותה טמפרטורה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "\\Delta S = nR\\ln\\frac{V_2}{V_1}",
      text: { en: "Entropy made by an ideal gas. One mole that doubles its volume makes 5.76 J/K.", he: "האנטרופיה שנוצרת בגז אידאלי. מול אחד שמכפיל את נפחו יוצר ⁦5.76 J/K⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "\\Delta T = -\\frac{a\\,n}{C_V}\\left(\\frac{1}{V_1} - \\frac{1}{V_2}\\right)",
      text: { en: "Cooling of a real gas by the van der Waals equation. The constant a measures the attraction between the molecules and C_V is the heat capacity of one mole. The formula leaves out the slight warming of helium.", he: "ההתקררות של גז אמיתי לפי משוואת ואן דר ואלס. הקבוע a מודד את המשיכה בין המולקולות, ו־⁦C_V⁩ הוא קיבול החום של מול אחד. הנוסחה אינה כוללת את ההתחממות הקלה של הליום." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
  ],
  table: {
    title: { en: "How much do real gases cool?", he: "בכמה מתקררים גזים אמיתיים?" },
    intro: { en: "Each gas starts at 300 K and 10 bar and doubles its volume in an insulated vessel. Worked out from the internal energies in the NIST Chemistry WebBook.", he: "כל גז מתחיל ב־⁦300 K⁩ וב־⁦10 bar⁩ ומכפיל את נפחו בכלי מבודד. מחושב מהאנרגיות הפנימיות שב־⁦NIST Chemistry WebBook⁩." },
    header: [{ en: "Gas", he: "גז" }, { en: "Change of temperature", he: "שינוי הטמפרטורה" }],
    rows: [
      [
        { en: "Ideal gas", he: "גז אידאלי" },
        { en: "0 K", he: "⁦0 K⁩" },
      ],
      [
        { en: "Helium", he: "הליום" },
        { en: "+0.05 K", he: "⁦+0.05 K⁩" },
      ],
      [
        { en: "Hydrogen", he: "מימן" },
        { en: "−0.14 K", he: "⁦−0.14 K⁩" },
      ],
      [
        { en: "Nitrogen", he: "חנקן" },
        { en: "−1.4 K", he: "⁦−1.4 K⁩" },
      ],
      [
        { en: "Oxygen", he: "חמצן" },
        { en: "−1.5 K", he: "⁦−1.5 K⁩" },
      ],
      [
        { en: "Methane", he: "מתאן" },
        { en: "−2.1 K", he: "⁦−2.1 K⁩" },
      ],
      [
        { en: "Argon", he: "ארגון" },
        { en: "−2.4 K", he: "⁦−2.4 K⁩" },
      ],
      [
        { en: "Carbon dioxide", he: "פחמן דו־חמצני" },
        { en: "−5.0 K", he: "⁦−5.0 K⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1807",
      title: { en: "Gay-Lussac's two flasks", he: "שני הבקבוקים של גה־ליסאק" },
      text: { en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] lets air pass from one flask into an empty one of equal size. The first cools by 0.61 degrees and the second warms by 0.58. He concludes that the two changes are the same. The heavy glass and thermometer hide most of the true swing.", he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] נותן לאוויר לעבור מבקבוק אחד לבקבוק ריק באותו גודל. הראשון מתקרר ב־0.61 מעלות והשני מתחמם ב־0.58. הוא מסיק ששני השינויים שווים. הזכוכית הכבדה ומד־החום מסתירים את רוב התנודה האמיתית." },
    },
    {
      year: "1845",
      title: { en: "Joule's water bath", he: "אמבט המים של ג׳ול" },
      text: { en: "[[person:james-prescott-joule|James Joule]], who does not know of Gay-Lussac's work, repeats it with air at 22 atmospheres and the vessels under water. He finds no change of temperature. His water was too much to show the small cooling.", he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]], שאינו מכיר את העבודה של גה־ליסאק, חוזר עליה עם אוויר ב־22 אטמוספרות וכשהכלים בתוך מים. הוא אינו מוצא שינוי בטמפרטורה. היו לו יותר מדי מים מכדי לראות את ההתקררות הקטנה." },
    },
    {
      year: "1853",
      title: { en: "The porous plug", he: "הפקק הנקבובי" },
      text: { en: "Joule and William Thomson, later [[person:lord-kelvin|Lord Kelvin]], publish the first part of a long study in which gas is pressed steadily through a plug. This more sensitive method shows that air cools a little.", he: "ג׳ול וויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מפרסמים את החלק הראשון של מחקר ארוך שבו גז נדחס בזרם קבוע דרך פקק. השיטה הזאת, הרגישה יותר, מראה שאוויר מתקרר במעט." },
    },
    {
      year: "1865",
      title: { en: "The missing quantity", he: "הגודל החסר" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] names entropy. With it one can say what does change in a free expansion that leaves energy and temperature alone.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] נותן שם לאנטרופיה. בעזרתה אפשר לומר מה כן משתנה בהתפשטות חופשית, שאינה משנה את האנרגיה ואת הטמפרטורה." },
    },
    {
      year: "1932",
      title: { en: "Energy against pressure", he: "אנרגיה מול לחץ" },
      text: { en: "Edward Washburn at the US Bureau of Standards proposes to let a gas out of a strong closed vessel slowly and to make up for its cooling with a measured electric current. That gives the energy of a real gas at each pressure without Joule's difficulty.", he: "אדוארד וושבורן מלשכת התקנים של ארצות הברית מציע לתת לגז לצאת לאט מכלי סגור וחזק, ולפצות על ההתקררות שלו בזרם חשמלי מדוד. כך מתקבלת האנרגיה של גז אמיתי בכל לחץ, בלי הקושי של ג׳ול." },
    },
  ],
  questions: [
    {
      question: { en: "Does temperature change in a free expansion?", he: "האם הטמפרטורה משתנה בהתפשטות חופשית?" },
      answer: { en: "Not for an ideal gas. Most real gases cool slightly, because their molecules must be pulled apart: nitrogen at 300 K and 10 bar by 1.4 K when its volume doubles. Helium warms by a few hundredths of a degree.", he: "בגז אידאלי לא. רוב הגזים האמיתיים מתקררים מעט, כי צריך להרחיק את המולקולות שלהם זו מזו: חנקן ב־⁦300 K⁩ וב־⁦10 bar⁩ מתקרר ב־⁦1.4 K⁩ כשהנפח שלו מוכפל. הליום מתחמם בכמה מאיות המעלה." },
    },
    {
      question: { en: "Why is the work zero in a free expansion?", he: "למה העבודה בהתפשטות חופשית היא אפס?" },
      answer: { en: "Work needs something that is pushed and gives way. The gas expands into nothing, and the walls of the vessels do not move. One part of the gas does push another, but that stays inside the gas.", he: "עבודה דורשת משהו שדוחפים אותו והוא זז. הגז מתפשט אל תוך ריק, ודופנות הכלים אינן זזות. חלק אחד של הגז אכן דוחף חלק אחר, אבל זה נשאר בתוך הגז." },
    },
    {
      question: { en: "Is free expansion isothermal or adiabatic?", he: "האם התפשטות חופשית היא איזותרמית או אדיאבטית?" },
      answer: { en: "It is adiabatic in the sense that no heat flows. For an ideal gas the last temperature equals the first, but the process is not isothermal: in between, different parts of the gas have different temperatures. The formulas for slow isothermal and adiabatic processes do not hold for it.", he: "היא אדיאבטית במובן שחום אינו זורם. בגז אידאלי הטמפרטורה בסוף שווה לטמפרטורה בהתחלה, אבל התהליך אינו איזותרמי: בדרך יש לחלקים שונים של הגז טמפרטורות שונות. הנוסחאות של תהליכים איזותרמיים ואדיאבטיים איטיים אינן חלות עליה." },
    },
    {
      question: { en: "Is free expansion reversible?", he: "האם התפשטות חופשית היא הפיכה?" },
      answer: { en: "No. To get the gas back you must squeeze it. That takes work, 2286 J at the least for one mole at 300 K from 25 back to 10 litres, and the same amount goes to the surroundings as heat.", he: "לא. כדי להחזיר את הגז צריך לדחוס אותו. זה דורש עבודה, לפחות ⁦2286 J⁩ למול אחד ב־⁦300 K⁩ מ־25 בחזרה ל־10 ליטר, ואותה כמות עוברת לסביבה כחום." },
    },
    {
      question: { en: "Why does entropy increase if no heat is added?", he: "למה האנטרופיה גדלה אם לא הוסיפו חום?" },
      answer: { en: "Heat is one way to raise the entropy, not the only one. Here each molecule simply has more room, so the gas has far more possible arrangements. The rule that entropy change is heat divided by temperature holds only for reversible steps.", he: "חום הוא דרך אחת להעלות את האנטרופיה, ולא היחידה. כאן יש לכל מולקולה פשוט יותר מקום, ולכן לגז יש הרבה יותר סידורים אפשריים. הכלל ששינוי האנטרופיה הוא חום חלקי טמפרטורה נכון רק בצעדים הפיכים." },
    },
  ],
  related: [
    "irreversible-process",
    "internal-energy",
    "adiabatic-process",
    "isothermal-process",
    "joule-thomson-effect",
    "entropy",
    "first-law-of-thermodynamics",
    "pv-diagram",
  ],
  links: [
    {
      url: "https://archive.org/details/cu31924012329300",
      label: { en: "The Free Expansion of Gases: the memoirs of Gay-Lussac, Joule, and Joule and Thomson, in English (Ames, 1898)", he: "ההתפשטות החופשית של גזים: המאמרים של גה־ליסאק, של ג׳ול, ושל ג׳ול ותומסון, באנגלית (איימס, 1898)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Internal energy of gases, used for the table", he: "האנרגיה הפנימית של גזים, ששימשה לטבלה" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule_expansion",
      label: { en: "Joule expansion", he: "התפשטות ג׳ול" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/jres/9/jresv9n4p521_A2b.pdf",
      label: { en: "Washburn, 1932: the energy of a gas as a function of pressure", he: "וושבורן, 1932: האנרגיה של גז כתלות בלחץ" },
      publisher: "National Bureau of Standards",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule%E2%80%93Thomson_effect",
      label: { en: "The Joule–Thomson effect, a different process", he: "אפקט ג׳ול–תומסון, תהליך אחר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Entropy",
      label: { en: "Entropy: the history of the word", he: "אנטרופיה: תולדות המילה" },
      publisher: "Wikipedia",
    },
  ],
};
