import type { PlaygroundPage } from "./types";

export const phaseLab: PlaygroundPage = {
  seoTitle: {
    en: "Phase Diagram and Ising Model Simulator: Phase Lab",
    he: "סימולטור דיאגרמת פאזות ומודל איזינג: מעבדת הפאזות",
  },
  seoDescription: {
    en: "Heat water or CO₂ across its real phase diagram at any pressure or altitude, then cool a 2D Ising magnet through its critical point. Free, in your browser.",
    he: "חממו מים או ⁦CO₂⁩ לרוחב דיאגרמת הפאזות האמיתית בכל לחץ או גובה, וקררו מגנט איזינג דו־ממדי דרך הנקודה הקריטית. חינם, בדפדפן.",
  },
  tagline: { en: "Phase diagram and Ising model simulator", he: "סימולטור דיאגרמת פאזות ומודל איזינג" },
  line: { en: "Boil water anywhere, order a magnet.", he: "הרתיחו מים בכל גובה, סדרו מגנט." },
  summary: {
    en: "Choose a pressure or a mountain, heat a kilogram of ice and watch it cross the melting and boiling lines of the measured phase diagram, with the heat of every change. Then set the temperature and field of a lattice of up to 16,384 spins and see order appear below 2.269 J/k, exactly where theory puts it.",
    he: "בחרו לחץ או הר, חממו קילוגרם של קרח וראו אותו חוצה את קווי ההתכה והרתיחה בדיאגרמת הפאזות המדודה, עם החום של כל מעבר. אחר כך קבעו את הטמפרטורה ואת השדה של סריג עם עד 16,384 ספינים, וראו סדר מופיע מתחת ל־⁦2.269 J/k⁩, בדיוק היכן שהתאוריה קובעת.",
  },
  tries: [
    {
      id: "everest",
      title: { en: "Boil water on Everest", he: "הרתיחו מים על האוורסט" },
      text: {
        en: "At 8,848 m the air presses with a third of its usual pressure, and water boils at about 70 °C instead of 100 °C.",
        he: "בגובה ⁦8,848 m⁩ לחץ האוויר הוא שליש מהרגיל, ומים רותחים בערך ב־⁦70 °C⁩ במקום ב־⁦100 °C⁩.",
      },
      state: { mode: "water", substance: "water", by: "altitude", altitude: 8848 },
    },
    {
      id: "dry-ice",
      title: { en: "Skip the liquid", he: "דלגו על הנוזל" },
      text: {
        en: "In open air solid carbon dioxide turns straight into gas at −78 °C. Raise the pressure above 0.52 MPa and it melts like anything else.",
        he: "באוויר הפתוח פחמן דו־חמצני מוצק הופך ישר לגז ב־⁦−78 °C⁩. העלו את הלחץ מעל ⁦0.52 MPa⁩, והוא נמס כמו כל חומר אחר.",
      },
      state: { mode: "water", substance: "co2", by: "altitude", altitude: 0 },
    },
    {
      id: "no-boiling",
      title: { en: "Make steam without boiling", he: "הפיקו אדים בלי רתיחה" },
      text: {
        en: "At 25 MPa the pressure line passes above the critical point. The water becomes gas with no bubbles and no level stretch in the curve.",
        he: "בלחץ ⁦25 MPa⁩ קו הלחץ עובר מעל הנקודה הקריטית. המים הופכים לגז בלי בועות ובלי קטע אופקי בעקומה.",
      },
      state: { mode: "water", substance: "water", by: "pressure", pressure: 25e6 },
    },
    {
      id: "quench",
      title: { en: "Cool a magnet at once", he: "קררו מגנט בבת אחת" },
      text: {
        en: "Spins that start at random agree with their neighbours within a few sweeps. Then patches of up and down compete until one direction wins.",
        he: "ספינים שמתחילים באקראי מסכימים עם שכניהם אחרי מעברים ספורים. אחר כך אזורים של ״למעלה״ ו״למטה״ מתחרים, עד שכיוון אחד מנצח.",
      },
      state: { mode: "magnet", size: "64", start: "random", temperature: 1.5, field: 0 },
    },
    {
      id: "critical",
      title: { en: "Stop at the critical point", he: "עצרו בנקודה הקריטית" },
      text: {
        en: "At 2.269 J/k patches of every size sit inside one another and the magnetisation never comes to rest.",
        he: "ב־⁦2.269 J/k⁩ אזורים בכל גודל נמצאים זה בתוך זה, והמגנטיזציה לא נחה לרגע.",
      },
      state: { mode: "magnet", size: "128", start: "random", temperature: 2.269, field: 0 },
    },
  ],
  how: [
    {
      title: { en: "A map of phases", he: "מפה של פאזות" },
      text: {
        en: "Every point of the map is a temperature and a pressure, and the areas say what the substance is there. Three lines part them, and on a line two phases exist together. The lines meet at the triple point: for water that is 273.16 K and 612 Pa. All of them are drawn from measured data.",
        he: "כל נקודה במפה היא טמפרטורה ולחץ, והאזורים אומרים מה מצב החומר שם. שלושה קווים מפרידים ביניהם, ועל קו מתקיימות שתי פאזות יחד. הקווים נפגשים בנקודה המשולשת: למים היא ב־⁦273.16 K⁩ וב־⁦612 Pa⁩. כל הקווים מצוירים לפי נתונים מדודים.",
      },
    },
    {
      title: { en: "Why the temperature stops", he: "למה הטמפרטורה נעצרת" },
      text: {
        en: "To melt or boil, molecules have to be pulled away from their neighbours, and that takes energy without making anything hotter. At sea level a kilogram of water needs 2.26 MJ to boil away. This latent heat gets smaller as the pressure rises and is zero at the critical point, 22.064 MPa.",
        he: "כדי שחומר יימס או ירתח צריך להרחיק מולקולות משכנותיהן, וזה דורש אנרגיה בלי לחמם דבר. בגובה פני הים קילוגרם של מים צריך ⁦2.26 MJ⁩ כדי להתאדות ברתיחה. החום הכמוס הזה קטן ככל שהלחץ עולה, ובנקודה הקריטית, ⁦22.064 MPa⁩, הוא אפס.",
      },
    },
    {
      title: { en: "A magnet made of neighbours", he: "מגנט שעשוי משכנים" },
      text: {
        en: "In the Ising model each spin is up or down, and the energy falls when it agrees with its four neighbours. No spin knows about the whole lattice. Still, below one sharp temperature most of them point the same way, and above it they do not. This change is a phase transition too, but one without latent heat.",
        he: "במודל איזינג כל ספין פונה למעלה או למטה, והאנרגיה יורדת כשהוא מסכים עם ארבעת שכניו. אף ספין לא יודע דבר על הסריג כולו. ובכל זאת, מתחת לטמפרטורה חדה אחת רובם פונים לאותו כיוון, ומעליה לא. גם זה מעבר פאזה, אבל בלי חום כמוס.",
      },
    },
    {
      title: { en: "Held against exact results", he: "מול תוצאות מדויקות" },
      text: {
        en: "The two-dimensional model without a field is one of the few with an exact solution: Lars Onsager found it in 1944. The lab sets each spin at random with the right probabilities, thousands of times a second, and shows its means beside his curve. Away from the critical temperature they agree to about a hundredth.",
        he: "המודל הדו־ממדי בלי שדה הוא אחד המעטים שיש להם פתרון מדויק: לארס אונסאגר מצא אותו ב־1944. המעבדה קובעת כל ספין באקראי לפי ההסתברויות הנכונות, אלפי פעמים בשנייה, ומציגה את הממוצעים לצד העקומה שלו. רחוק מהטמפרטורה הקריטית הם מסכימים עד כדי מאית בערך.",
      },
    },
  ],
  controls: [
    { en: "Choose water or carbon dioxide, and a pressure or an altitude.", he: "בחרו מים או פחמן דו־חמצני, ולחץ או גובה." },
    { en: "Drag the point across the map, or use the heat slider.", he: "גררו את הנקודה לרוחב המפה, או השתמשו במחוון החום." },
    { en: "In Magnet, set the temperature, the field and the size of the lattice.", he: "במצב ״מגנט״ קבעו את הטמפרטורה, את השדה ואת גודל הסריג." },
    { en: "Begin at random or with every spin up, and compare.", he: "התחילו באקראי או כשכל הספינים למעלה, והשוו." },
  ],
  faq: [
    {
      q: { en: "Why does water boil sooner on a mountain?", he: "למה מים רותחים בטמפרטורה נמוכה יותר על הר?" },
      a: {
        en: "Water boils when the pressure of its vapour reaches the pressure of the air above it. On a mountain that air pressure is lower, so a lower temperature is enough: about 95 °C at 1,600 m and 70 °C on top of Everest.",
        he: "מים רותחים כשלחץ האדים שלהם מגיע ללחץ האוויר שמעליהם. על הר לחץ האוויר נמוך יותר, ולכן מספיקה טמפרטורה נמוכה יותר: בערך ⁦95 °C⁩ בגובה ⁦1,600 m⁩ ו־⁦70 °C⁩ בפסגת האוורסט.",
      },
    },
    {
      q: { en: "What is supercritical water?", he: "מה הם מים על־קריטיים?" },
      a: {
        en: "Water hotter than 374 °C and under more than 22 MPa. Liquid and vapour have become the same there: there is one fluid whose density changes smoothly, and no surface or bubbles.",
        he: "מים חמים מ־⁦374 °C⁩ בלחץ גבוה מ־⁦22 MPa⁩. שם הנוזל והאדים נעשו זהים: יש זורם אחד שהצפיפות שלו משתנה ברציפות, בלי פני שטח ובלי בועות.",
      },
    },
    {
      q: { en: "Is the Ising model a real magnet?", he: "האם מודל איזינג הוא מגנט אמיתי?" },
      a: {
        en: "It is a very simple one. Iron has spins that can point anywhere in three dimensions, so its numbers differ. But the model shows how order arises from neighbours alone, and in three dimensions it describes the critical points of ordinary fluids as well.",
        he: "הוא מגנט פשוט מאוד. בברזל הספינים יכולים לפנות לכל כיוון בשלושה ממדים, ולכן המספרים שלו אחרים. אבל המודל מראה איך סדר נוצר משכנים בלבד, ובשלושה ממדים הוא מתאר גם את הנקודות הקריטיות של זורמים רגילים.",
      },
    },
  ],
};
