import type { PlaygroundPage } from "./types";

export const gasLab: PlaygroundPage = {
  seoTitle: {
    en: "Gas Simulator: Free Expansion, Carnot and Otto Cycles",
    he: "סימולטור גז: התפשטות חופשית, מחזור קרנו ומחזור אוטו",
  },
  seoDescription: {
    en: "Watch gas molecules spread, mix and heat up under a piston, then run a Carnot or Otto cycle on p–V and T–S diagrams. Free, in your browser.",
    he: "צפו במולקולות גז מתפשטות, מתערבבות ומתחממות כשבוכנה דוחסת אותן, והפעילו מחזור קרנו או אוטו בדיאגרמות ⁦p–V⁩ ו־⁦T–S⁩. חינם, בדפדפן.",
  },
  tagline: { en: "Ideal gas and heat engine simulator", he: "סימולטור גז אידאלי ומנוע חום" },
  line: { en: "Molecules, pistons and engine cycles.", he: "מולקולות, בוכנות ומחזורי מנוע." },
  summary: {
    en: "Fill a box with argon and helium, take out the partition, move the piston or let Maxwell's demon sort the discs, and see temperature and pressure come out of nothing but collisions. Then take one gas round a closed cycle, as an engine or in reverse, and follow heat, work and entropy leg by leg.",
    he: "מלאו קופסה בארגון ובהליום, הוציאו את המחיצה, הזיזו את הבוכנה או תנו לשד של מקסוול למיין את הדסקיות, וראו איך טמפרטורה ולחץ נוצרים מהתנגשויות בלבד. אחר כך העבירו גז אחד במחזור סגור, כמנוע או בכיוון ההפוך, ועקבו אחרי החום, העבודה והאנטרופיה בכל שלב.",
  },
  tries: [
    {
      id: "free-expansion",
      title: { en: "Let a gas into an empty half", he: "תנו לגז להתפשט אל חצי ריק" },
      text: {
        en: "The partition goes after 10 ps and 80 discs spread through the box. No work, no heat: the whole gas stays at exactly 300 K.",
        he: "המחיצה נעלמת אחרי ⁦10 ps⁩, ו־80 דסקיות מתפזרות בכל הקופסה. אין עבודה ואין חום: הגז כולו נשאר בדיוק ב־⁦300 K⁩.",
      },
      state: { mode: "molecules", gas: "argon", count: 80, temperature: 300, start: "half", partition: "out", reversal: "never", walls: "insulated", volume: 1, graph: "share" },
    },
    {
      id: "turned-round",
      title: { en: "Turn every velocity round", he: "הפכו את כל המהירויות" },
      text: {
        en: "After 60 ps of spreading all velocities are reversed, and all 80 discs return to their half. With an error of 1% only 62 of them do.",
        he: "אחרי ⁦60 ps⁩ של התפשטות כל המהירויות מתהפכות, וכל 80 הדסקיות חוזרות לחצי שלהן. עם סטייה של 1% חוזרות רק 62.",
      },
      state: { mode: "molecules", gas: "argon", count: 80, temperature: 300, start: "half", partition: "out", reversal: "exact", walls: "insulated", volume: 1, graph: "share" },
    },
    {
      id: "demon",
      title: { en: "Let Maxwell's demon sort", he: "תנו לשד של מקסוול למיין" },
      text: {
        en: "It lets swift discs into B and slow ones into A. After 100 ps, B is near 420 K and A near 140 K, though no work was done on the gas.",
        he: "הוא מעביר דסקיות מהירות אל B ואיטיות אל A. אחרי ⁦100 ps⁩ הטמפרטורה ב־B היא בערך ⁦420 K⁩ וב־A בערך ⁦140 K⁩, אף שלא נעשתה עבודה על הגז.",
      },
      state: { mode: "molecules", gas: "argon", count: 80, temperature: 300, start: "all", partition: "sort", reversal: "never", walls: "insulated", volume: 1, graph: "temperature" },
    },
    {
      id: "carnot",
      title: { en: "Run the best possible engine", he: "הפעילו את המנוע הטוב ביותר שאפשר" },
      text: {
        en: "Between 600 K and 300 K a Carnot engine turns 1000 J of heat into 500 J of work. Switch to another loop: none gets more than half.",
        he: "בין ⁦600 K⁩ ל־⁦300 K⁩ מנוע קרנו הופך ⁦1000 J⁩ של חום ל־⁦500 J⁩ של עבודה. עברו למחזור אחר: אף אחד לא מגיע ליותר ממחצית.",
      },
      state: { mode: "cycle", cycle: "carnot", direction: "engine", working: "monatomic", tHot: 600, tCold: 300, ratio: 2, amount: 0.289 },
    },
    {
      id: "petrol",
      title: { en: "Squeeze a petrol engine harder", he: "דחסו חזק יותר במנוע בנזין" },
      text: {
        en: "At a compression of 6 to 1 the ideal Otto loop turns 51% of its heat into work. Take the ratio to 10 and it is 60%.",
        he: "ביחס דחיסה של 6 ל־1 מחזור אוטו האידאלי הופך 51% מהחום לעבודה. העלו את היחס ל־10 ותקבלו 60%.",
      },
      state: { mode: "cycle", cycle: "otto", direction: "engine", working: "diatomic", tHot: 2000, tCold: 293, ratio: 6, amount: 0.00985 },
    },
  ],
  how: [
    {
      title: { en: "Heat and pressure from collisions", he: "חום ולחץ מהתנגשויות" },
      text: {
        en: "The discs fly straight and bounce without loss. Their mean energy is the temperature, and their blows on the walls are the pressure. The lab measures that pressure and sets it beside NkT divided by the area. The measured value is a few per cent higher, because discs take up room.",
        he: "הדסקיות נעות בקו ישר ומתנגשות בלי איבוד אנרגיה. האנרגיה הממוצעת שלהן היא הטמפרטורה, והפגיעות שלהן בקירות הן הלחץ. המעבדה מודדת את הלחץ ומציגה לידו את ⁦NkT⁩ חלקי השטח. הערך הנמדד גבוה בכמה אחוזים, כי הדסקיות עצמן תופסות מקום.",
      },
    },
    {
      title: { en: "The piston does work", he: "הבוכנה עושה עבודה" },
      text: {
        en: "A disc that meets an approaching piston bounces off faster, so squeezing an insulated gas heats it. Pull the piston away and the gas cools. With a heat bath around it the gas gives the extra energy to the walls, and its temperature stays close to that of the bath.",
        he: "דסקית שפוגעת בבוכנה מתקרבת ניתזת ממנה מהר יותר, ולכן דחיסה של גז מבודד מחממת אותו. משכו את הבוכנה החוצה והגז יתקרר. כשיש סביבו אמבט חום, הגז מוסר את האנרגיה העודפת לקירות, והטמפרטורה שלו נשארת קרובה לזו של האמבט.",
      },
    },
    {
      title: { en: "Why the gas does not go back", he: "למה הגז לא חוזר" },
      text: {
        en: "Every collision could just as well run backwards. Yet a gas that has spread stays spread, because far more arrangements fill the whole box than half of it. Reversing every velocity does bring it back, but the smallest errors grow with each collision and spoil the return.",
        he: "כל התנגשות יכולה להתרחש גם בכיוון ההפוך. ובכל זאת, גז שהתפשט נשאר מפוזר, כי יש הרבה יותר סידורים שממלאים את כל הקופסה מאשר סידורים שממלאים את חציה. היפוך של כל המהירויות אכן מחזיר אותו, אבל גם שגיאות זעירות גדלות בכל התנגשות ומשבשות את החזרה.",
      },
    },
    {
      title: { en: "Round a cycle", he: "סיבוב שלם במחזור" },
      text: {
        en: "A gas that returns to its first state has its first energy again, so the net work of a round equals the net heat. On a diagram of pressure against volume that is the area of the loop, and so it is for temperature against entropy. Clockwise is an engine, anticlockwise needs work.",
        he: "גז שחוזר למצב ההתחלתי שלו חוזר גם לאנרגיה ההתחלתית, ולכן העבודה נטו בסיבוב שווה לחום נטו. בגרף של לחץ מול נפח זה שטח הלולאה, וכך גם בגרף של טמפרטורה מול אנטרופיה. בכיוון השעון זה מנוע, ונגד כיוון השעון צריך להשקיע עבודה.",
      },
    },
    {
      title: { en: "The limit of every engine", he: "הגבול של כל מנוע" },
      text: {
        en: "No engine between two temperatures beats 1 − T_c/T_h. Only the Carnot loop reaches it, since it takes in all its heat at the hottest point and gives it off at the coldest. For any other loop between the same two bodies the lab shows how much entropy a round makes.",
        he: "אף מנוע שפועל בין שתי טמפרטורות לא עובר את ⁦1 − T_c/T_h⁩. רק מחזור קרנו מגיע לגבול הזה, כי הוא קולט את כל החום בטמפרטורה הגבוהה ביותר ופולט אותו בנמוכה ביותר. בכל מחזור אחר בין אותם שני גופים המעבדה מראה כמה אנטרופיה נוצרת בסיבוב.",
      },
    },
  ],
  controls: [
    { en: "Choose argon, helium or both, how many discs and how hot.", he: "בחרו ארגון, הליום או שניהם, כמה דסקיות ובאיזו טמפרטורה." },
    { en: "Drag the piston, or set its place and its speed.", he: "גררו את הבוכנה, או קבעו את מקומה ואת מהירותה." },
    { en: "Take the partition out, shut it or give it to the demon.", he: "הוציאו את המחיצה, סגרו אותה או מסרו אותה לשד." },
    { en: "In Cycle, choose a loop and drag the point along it.", he: "במצב ״מחזור״ בחרו את סוג המחזור וגררו את הנקודה לאורך הלולאה." },
  ],
  faq: [
    {
      q: { en: "Are these real molecules?", he: "האם אלה מולקולות אמיתיות?" },
      a: {
        en: "They have the masses and sizes of argon and helium atoms, but they are hard discs in a flat box. In two dimensions the spread of speeds has another shape than in air, and γ is 2 instead of 1.4, so squeezing heats them much more.",
        he: "יש להן המסה והגודל של אטומי ארגון והליום, אבל הן דסקיות קשיחות בקופסה שטוחה. בשני ממדים להתפלגות המהירויות יש צורה אחרת מאשר באוויר, ו־γ הוא 2 ולא 1.4, ולכן דחיסה מחממת אותן הרבה יותר.",
      },
    },
    {
      q: { en: "Does the demon break the second law?", he: "האם השד מפר את החוק השני?" },
      a: {
        en: "No. A demon has to observe each molecule and remember what it saw, and wiping that memory makes at least as much entropy as the sorting removes. The lab shows only the gas, not that cost.",
        he: "לא. השד צריך לצפות בכל מולקולה ולזכור מה ראה, ומחיקת הזיכרון הזה יוצרת לפחות אותה כמות אנטרופיה שהמיון מפחית. המעבדה מציגה רק את הגז, לא את המחיר הזה.",
      },
    },
    {
      q: { en: "Why do real engines do worse than the loops?", he: "למה מנועים אמיתיים מגיעים לפחות מהמחזורים כאן?" },
      a: {
        en: "The loops are ideal: every step is reversible and nothing leaks. A real petrol engine loses heat to its walls, has friction and burns its fuel in a finite time, and turns about 25% of the heat into work.",
        he: "המחזורים כאן אידאליים: כל שלב הפיך ושום דבר לא דולף. במנוע בנזין אמיתי חום אובד לקירות, יש חיכוך, והדלק נשרף בזמן סופי, ולכן רק כ־25% מהחום הופכים לעבודה.",
      },
    },
  ],
};
