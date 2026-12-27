import type { TermArticle } from "./types";

export const molarHeatCapacity: TermArticle = {
  seo: {
    title: {
      en: "Molar Heat Capacity: Definition, Units, C_P and C_V Values",
      he: "קיבול חום מולרי: הגדרה, יחידות וערכי C_P ו־C_V",
    },
    description: {
      en: "Molar heat capacity is the heat that warms one mole of a substance by one kelvin, in J/(mol·K). Why gases have two values, solids about 3R, with a table.",
      he: "קיבול חום מולרי הוא החום שמחמם מול אחד של חומר בקלווין אחד, ב־⁦J/(mol·K)⁩. למה לגזים יש שני ערכים ולמוצקים בערך 3R, עם טבלה.",
    },
  },
  definition: [
    {
      en: "Molar heat capacity is the heat needed to warm one [[term:mole|mole]] of a substance by one kelvin. Its unit is the joule per mole and kelvin, J/(mol·K), and its usual symbol is a capital $C$. It is the [[term:specific-heat-capacity|specific heat capacity]] multiplied by the mass of one mole.",
      he: "קיבול חום מולרי הוא החום שדרוש כדי לחמם [[term:mole|מול]] אחד של חומר בקלווין אחד. היחידה שלו היא ג׳אול למול ולקלווין, ⁦J/(mol·K)⁩, והסימן הרגיל שלו הוא $C$ גדולה. הוא [[term:specific-heat-capacity|קיבול החום הסגולי]] כפול המסה של מול אחד.",
    },
    {
      en: "A mole is a fixed number of particles, $6.022 \\times 10^{23}$, so a molar heat capacity compares substances particle for particle and not gram for gram. That is the comparison in which nature turns out to be simple. Per gram, helium takes ten times the heat of argon. Per mole the two are identical, 12.5 J/(mol·K), because an atom of either gas does the same thing with heat: it moves faster.",
      he: "מול הוא מספר קבוע של חלקיקים, $6.022 \\times 10^{23}$, ולכן קיבול חום מולרי משווה חומרים חלקיק מול חלקיק ולא גרם מול גרם. בהשוואה הזאת הטבע מתגלה כפשוט. לגרם, הליום צריך פי עשרה חום מארגון. למול השניים זהים, ⁦12.5 J/(mol·K)⁩, כי אטום של כל אחד מהגזים עושה עם החום אותו דבר: הוא נע מהר יותר.",
    },
    {
      en: "One mole of liquid water is 18 grams, and warming it by one kelvin takes $18.0 \\times 4.186 = 75.4$ joules. One mole of copper is 63.5 grams and takes 24.5 joules. For a gas a single number is not enough, because the answer depends on whether the gas is allowed to expand while it is warmed.",
      he: "מול אחד של מים נוזליים הוא 18 גרם, וחימום שלו בקלווין אחד דורש $18.0 \\times 4.186 = 75.4$ ג׳אול. מול אחד של נחושת הוא 63.5 גרם ודורש 24.5 ג׳אול. בגז מספר אחד אינו מספיק, כי התשובה תלויה בשאלה אם נותנים לגז להתפשט בזמן החימום.",
    },
    {
      scene: "CvCpPistonScene",
      caption: {
        en: "The same heat into one mole of gas, two ways. With the piston pinned, all the heat raises the temperature. Under a free piston part of it leaves as work, so the gas warms less. A gas therefore has two molar heat capacities, and the one at constant pressure is the larger.",
        he: "אותו חום לתוך מול אחד של גז, בשתי דרכים. כשהבוכנה נעולה, כל החום מעלה את הטמפרטורה. מתחת לבוכנה חופשית חלק ממנו יוצא כעבודה, ולכן הגז מתחמם פחות. לגז יש אפוא שני קיבולי חום מולריים, וזה שבלחץ קבוע הוא הגדול מביניהם.",
      },
    },
    {
      en: "In the figure, 1000 J warm a mole of single atoms by 80 K when the volume is fixed and by 48 K when the pressure is fixed. Dividing the heat by the rise gives the two molar heat capacities of the gas: 12.5 and 20.8 J/(mol·K).",
      he: "באיור, ⁦1000 J⁩ מחממים מול של אטומים בודדים ב־⁦80 K⁩ כשהנפח קבוע וב־⁦48 K⁩ כשהלחץ קבוע. חלוקת החום בעליית הטמפרטורה נותנת את שני קיבולי החום המולריים של הגז: 12.5 ו־⁦20.8 J/(mol·K)⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Gases: two values that differ by R", he: "גזים: שני ערכים שנבדלים ב־R" },
      blocks: [
        {
          en: "The two values are written $C_V$, for constant volume, and $C_P$, for constant pressure; together they are the [[term:cv-cp|two heat capacities of a gas]]. In a rigid vessel the gas does no work and every joule stays in it as [[term:internal-energy|internal energy]]. Under a free piston the gas expands as it warms and pushes the piston out, and that work has to be paid for by extra heat. For one mole of an ideal gas the work per kelvin is exactly the [[term:gas-constant|gas constant]] $R = 8.314$ J/(mol·K), so $C_P - C_V = R$. The relation is named after [[person:julius-von-mayer|Julius von Mayer]], who used it in 1842 to work out how much mechanical work a unit of heat is worth.",
          he: "את שני הערכים כותבים $C_V$, לנפח קבוע, ו־$C_P$, ללחץ קבוע; ביחד הם [[term:cv-cp|שני קיבולי החום של גז]]. בכלי קשיח הגז אינו עושה עבודה, וכל ג׳אול נשאר בו כ[[term:internal-energy|אנרגיה פנימית]]. מתחת לבוכנה חופשית הגז מתפשט כשהוא מתחמם ודוחף את הבוכנה החוצה, ועל העבודה הזאת צריך לשלם בחום נוסף. במול אחד של גז אידאלי העבודה לכל קלווין היא בדיוק [[term:gas-constant|קבוע הגזים]] $R = 8.314$ ⁦J/(mol·K)⁩, ולכן $C_P - C_V = R$. היחס קרוי על שם [[person:julius-von-mayer|יוליוס פון מאייר]], שהשתמש בו ב־1842 כדי לחשב כמה עבודה מכנית שווה יחידת חום.",
        },
        {
          en: "The size of $C_V$ counts the ways a molecule can hold energy. Classical physics gives each way $\\tfrac12 R$ per mole; this is the [[term:equipartition-theorem|equipartition theorem]]. A single atom can only move, in three directions, which gives $C_V = \\tfrac32 R = 12.5$ J/(mol·K). Helium, neon and argon all have this value. A molecule of two atoms, such as nitrogen, can also tumble about two axes, and has $\\tfrac52 R = 20.8$ J/(mol·K) near room temperature.",
          he: "הגודל של $C_V$ סופר את הדרכים שבהן מולקולה יכולה להחזיק אנרגיה. הפיזיקה הקלאסית נותנת לכל דרך $\\tfrac12 R$ למול; זהו [[term:equipartition-theorem|משפט החלוקה השווה]]. אטום בודד יכול רק לנוע, בשלושה כיוונים, וזה נותן $C_V = \\tfrac32 R = 12.5$ ⁦J/(mol·K)⁩. להליום, לנאון ולארגון יש הערך הזה. מולקולה של שני אטומים, כמו חנקן, יכולה גם להסתובב סביב שני צירים, ויש לה $\\tfrac52 R = 20.8$ ⁦J/(mol·K)⁩ קרוב לטמפרטורת החדר.",
        },
        {
          en: "The count is not fixed for all temperatures. Hydrogen has $C_V = 2.46R$ at 300 K but only $1.71R$ at 100 K: in the cold its molecules stop tumbling, because a rotation can only take energy in quanta and the collisions no longer supply them. Vibration of the two atoms against each other needs larger quanta still and joins in only at high temperature. The ratio $\\gamma = C_P/C_V$, the [[term:adiabatic-exponent|adiabatic exponent]], is $5/3$ for single atoms and $7/5$ for air.",
          he: "הספירה אינה קבועה בכל הטמפרטורות. למימן יש $C_V = 2.46R$ ב־⁦300 K⁩ אבל רק $1.71R$ ב־⁦100 K⁩: בקור המולקולות שלו מפסיקות להסתובב, כי סיבוב יכול לקבל אנרגיה רק בקוונטים, וההתנגשויות כבר אינן מספקות אותם. תנודה של שני האטומים זה מול זה צריכה קוונטים גדולים עוד יותר, ומצטרפת רק בטמפרטורה גבוהה. היחס $\\gamma = C_P/C_V$, [[term:adiabatic-exponent|המעריך האדיאבטי]], הוא $5/3$ לאטומים בודדים ו־$7/5$ לאוויר.",
        },
      ],
    },
    {
      title: { en: "Solids: about 3R per mole of atoms", he: "מוצקים: בערך 3R למול אטומים" },
      blocks: [
        {
          en: "A solid hardly expands when it is warmed, so one value is enough for most purposes. For solid elements near room temperature that value is nearly always close to $3R = 24.9$ J/(mol·K). This is the [[term:dulong-petit-law|Dulong–Petit law]], found in 1819 by multiplying specific heats by atomic weights. The reason is again a count: an atom in a solid vibrates in three directions, and each vibration holds energy of motion and energy of position, six shares of $\\tfrac12 R$ in all.",
          he: "מוצק כמעט אינו מתפשט כשמחממים אותו, ולכן ערך אחד מספיק לרוב הצרכים. ביסודות מוצקים קרוב לטמפרטורת החדר הערך הזה קרוב כמעט תמיד ל־$3R = 24.9$ ⁦J/(mol·K)⁩. זהו [[term:dulong-petit-law|חוק דולון–פטי]], שנמצא ב־1819 בהכפלת חום סגולי במשקל אטומי. גם כאן הסיבה היא ספירה: אטום במוצק מתנודד בשלושה כיוונים, וכל תנודה מחזיקה אנרגיית תנועה ואנרגיית מיקום, שישה חלקים של $\\tfrac12 R$ בסך הכול.",
        },
        {
          en: "The law fails when the solid is too cold for its vibrations to be excited, and how cold that is depends on the solid. The next figure shows the molar heat capacity against temperature in the simplest quantum model, [[person:albert-einstein|Einstein's]] of 1907.",
          he: "החוק נכשל כשהמוצק קר מכדי שהתנודות שלו יתעוררו, וכמה קר זה תלוי במוצק. האיור הבא מראה את קיבול החום המולרי לעומת הטמפרטורה במודל הקוונטי הפשוט ביותר, זה של [[person:albert-einstein|איינשטיין]] מ־1907.",
        },
        {
          scene: "EinsteinSolidScene",
          caption: {
            en: "Molar heat capacity of four solids against temperature. Each curve rises from zero to 3R, the dashed line, at its own pace. Lead is at 3R well below room temperature; diamond has a quarter of it at 300 K. Rings mark measured values at 25 °C. The curves are Einstein's model.",
            he: "קיבול החום המולרי של ארבעה מוצקים לעומת הטמפרטורה. כל עקומה עולה מאפס אל 3R, הקו המקווקו, בקצב שלה. עופרת מגיעה ל־3R הרבה מתחת לטמפרטורת החדר; ליהלום יש רבע מזה ב־⁦300 K⁩. הטבעות מסמנות ערכים מדודים ב־⁦25 °C⁩. העקומות הן המודל של איינשטיין.",
          },
        },
        {
          en: "A molar heat capacity is therefore not a constant of a substance. It is a function of temperature that starts at zero at [[term:absolute-zero|absolute zero]] and levels off, and the tabulated value is the one at 25 °C.",
          he: "קיבול חום מולרי אינו אפוא קבוע של החומר. הוא פונקציה של הטמפרטורה, שמתחילה מאפס ב[[term:absolute-zero|אפס המוחלט]] ומתיישרת, והערך שבטבלאות הוא זה שב־⁦25 °C⁩.",
        },
      ],
    },
    {
      title: { en: "Compounds and liquids: per molecule or per atom", he: "תרכובות ונוזלים: למולקולה או לאטום" },
      blocks: [
        {
          en: "For a compound, one mole means one mole of molecules or formula units, and a big molecule takes more heat per kelvin than a small one. Ethanol has 112 J/(mol·K), and paraffin wax, with molecules of 77 atoms, has about 900. Such values say more when they are divided by the number of atoms in the molecule. Water has three atoms, and 75.4 ÷ 3 is 25.1 J/(mol·K) per mole of atoms, the same as a metal. Ice has 37.7 J/(mol·K) per mole of molecules, or 12.6 per mole of atoms.",
          he: "בתרכובת, מול אחד פירושו מול אחד של מולקולות או של יחידות נוסחה, ומולקולה גדולה צריכה יותר חום לכל קלווין ממולקולה קטנה. לאתנול יש ⁦112 J/(mol·K)⁩, ולשעוות פרפין, שבמולקולות שלה 77 אטומים, יש בערך 900. ערכים כאלה אומרים יותר כשמחלקים אותם במספר האטומים שבמולקולה. במולקולת מים שלושה אטומים, ו־⁦75.4 ÷ 3⁩ הם ⁦25.1 J/(mol·K)⁩ למול אטומים, כמו במתכת. לקרח יש ⁦37.7 J/(mol·K)⁩ למול מולקולות, או 12.6 למול אטומים.",
        },
        {
          en: "This is why water leads the tables of specific heat. Its atoms are light, so a gram of water contains many of them: 18 grams hold three moles of atoms, where 18 grams of iron hold a third of a mole. The page on [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]] takes the argument further.",
          he: "לכן המים עומדים בראש טבלאות החום הסגולי. האטומים שלהם קלים, ולכן יש רבים מהם בגרם מים: ב־18 גרם יש שלושה מולים של אטומים, וב־18 גרם ברזל רק שליש מול. העמוד על [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]] ממשיך את הטיעון.",
        },
      ],
    },
    {
      title: { en: "How it is used", he: "איך משתמשים בו" },
      blocks: [
        {
          en: "Chemists and engineers who work with gases count in moles, because the gas law does: $PV = nRT$. With $n$ moles the heat for a temperature change $\\Delta T$ is $Q = nC\\,\\Delta T$, with $C_V$ or $C_P$ as the case requires. To warm the air of a room, about 2000 moles for 50 cubic metres, by 10 K at constant pressure takes $2000 \\times 29.1 \\times 10 \\approx 580\\ \\text{kJ}$.",
          he: "כימאים ומהנדסים שעובדים עם גזים סופרים במולים, כי כך עושה חוק הגזים: $PV = nRT$. עבור $n$ מולים החום לשינוי טמפרטורה $\\Delta T$ הוא $Q = nC\\,\\Delta T$, עם $C_V$ או $C_P$ לפי המקרה. כדי לחמם את האוויר של חדר, בערך 2000 מולים ל־50 מטר מעוקב, ב־⁦10 K⁩ בלחץ קבוע נדרשים $2000 \\times 29.1 \\times 10 \\approx 580\\ \\text{kJ}$.",
        },
        {
          en: "To pass between the two ways of counting, multiply or divide by the molar mass $M$: $C = Mc$. Take care with units: with $c$ in J/(g·K) the molar mass goes in grams per mole, and with $c$ in J/(kg·K) it goes in kilograms per mole.",
          he: "כדי לעבור בין שתי דרכי הספירה, הכפילו או חלקו במסה המולרית $M$: $C = Mc$. היזהרו ביחידות: כאשר $c$ ב־⁦J/(g·K)⁩ המסה המולרית היא בגרמים למול, וכאשר $c$ ב־⁦J/(kg·K)⁩ היא בקילוגרמים למול.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = n\\,C\\,\\Delta T",
      text: {
        en: "Heat that warms n moles by ΔT. C is the molar heat capacity, in J/(mol·K); for a gas use C_V at fixed volume and C_P at fixed pressure.",
        he: "החום שמחמם n מולים ב־ΔT. ‏C הוא קיבול החום המולרי, ב־⁦J/(mol·K)⁩; בגז השתמשו ב־C_V בנפח קבוע וב־C_P בלחץ קבוע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "C = M\\,c",
      text: {
        en: "Molar heat capacity from the specific heat c and the molar mass M. For copper, 63.5 g/mol × 0.385 J/(g·K) = 24.5 J/(mol·K).",
        he: "קיבול החום המולרי מתוך החום הסגולי c והמסה המולרית M. בנחושת, ⁦63.5 g/mol × 0.385 J/(g·K) = 24.5 J/(mol·K)⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "C_P - C_V = R",
      text: {
        en: "Mayer's relation for one mole of an ideal gas. The difference is the work the gas does on its surroundings when it warms by one kelvin at constant pressure.",
        he: "יחס מאייר למול אחד של גז אידאלי. ההפרש הוא העבודה שהגז עושה על סביבתו כשהוא מתחמם בקלווין אחד בלחץ קבוע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "C_V = \\frac{f}{2}\\,R",
      text: {
        en: "Equipartition for an ideal gas whose molecules hold energy in f ways: f = 3 for single atoms, f = 5 for molecules of two atoms near room temperature.",
        he: "חלוקה שווה של האנרגיה בגז אידאלי שהמולקולות שלו מחזיקות אנרגיה ב־f דרכים: ⁦f = 3⁩ לאטומים בודדים, ⁦f = 5⁩ למולקולות של שני אטומים קרוב לטמפרטורת החדר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\gamma = \\frac{C_P}{C_V}",
      text: {
        en: "The adiabatic exponent: 5/3 for single atoms, 7/5 for air. It decides how much a gas warms when it is compressed quickly.",
        he: "המעריך האדיאבטי: ⁦5/3⁩ לאטומים בודדים, ⁦7/5⁩ לאוויר. הוא קובע בכמה מתחמם גז כשדוחסים אותו במהירות.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "C \\approx 3R \\approx 24.9\\ \\text{J/(mol·K)}",
      text: {
        en: "The Dulong–Petit law for a mole of atoms of a solid element near room temperature.",
        he: "חוק דולון–פטי למול אטומים של יסוד מוצק קרוב לטמפרטורת החדר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
  ],
  table: {
    title: {
      en: "Molar heat capacities at 25 °C and atmospheric pressure, in J/(mol·K)",
      he: "קיבולי חום מולריים ב־⁦25 °C⁩ ובלחץ אטמוספרי, ב־⁦J/(mol·K)⁩",
    },
    intro: {
      en: "For the gases the two columns differ by about R = 8.31 J/(mol·K); steam, which is far from ideal, differs by more. For solids and liquids only the value at constant pressure is tabulated. The last column is that value in units of R.",
      he: "בגזים שתי העמודות נבדלות בערך ב־⁦R = 8.31 J/(mol·K)⁩; בקיטור, שרחוק מגז אידאלי, ההפרש גדול יותר. למוצקים ולנוזלים מופיע בטבלאות רק הערך בלחץ קבוע. העמודה האחרונה היא הערך הזה ביחידות של R.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "At constant pressure", he: "בלחץ קבוע" },
      { en: "At constant volume", he: "בנפח קבוע" },
      { en: "In units of R", he: "ביחידות של R" },
    ],
    rows: [
      [{ en: "Helium, neon, argon (gases)", he: "הליום, נאון, ארגון (גזים)" }, "20.8", "12.5", "2.50"],
      [{ en: "Hydrogen (gas)", he: "מימן (גז)" }, "28.8", "20.5", "3.47"],
      [{ en: "Nitrogen (gas)", he: "חנקן (גז)" }, "29.1", "20.8", "3.50"],
      [{ en: "Oxygen (gas)", he: "חמצן (גז)" }, "29.4", "21.0", "3.53"],
      [{ en: "Carbon dioxide (gas)", he: "פחמן דו־חמצני (גז)" }, "36.9", "28.5", "4.44"],
      [{ en: "Steam at 100 °C", he: "קיטור ב־⁦100 °C⁩" }, "36.5", "27.5", "4.39"],
      [{ en: "Water (liquid)", he: "מים (נוזל)" }, "75.4", "–", "9.07"],
      [{ en: "Ethanol (liquid)", he: "אתנול (נוזל)" }, "112", "–", "13.5"],
      [{ en: "Mercury (liquid)", he: "כספית (נוזל)" }, "28.1", "–", "3.38"],
      [{ en: "Ice, just below 0 °C", he: "קרח, מעט מתחת ל־⁦0 °C⁩" }, "37.7", "–", "4.53"],
      [{ en: "Aluminium", he: "אלומיניום" }, "24.2", "–", "2.91"],
      [{ en: "Iron", he: "ברזל" }, "25.1", "–", "3.02"],
      [{ en: "Copper", he: "נחושת" }, "24.5", "–", "2.94"],
      [{ en: "Lead", he: "עופרת" }, "26.9", "–", "3.24"],
      [{ en: "Diamond", he: "יהלום" }, "6.1", "–", "0.74"],
    ],
  },
  timeline: [
    {
      year: "1760",
      title: { en: "Capacity for heat", he: "קיבול לחום" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] in Glasgow concludes that each substance has its own capacity for heat, to be found by measurement.",
        he: "[[person:joseph-black|ג׳וזף בלק]] בגלזגו מסיק שלכל חומר יש קיבול חום משלו, שצריך למצוא במדידה.",
      },
    },
    {
      year: "1819",
      title: { en: "Counting by atoms", he: "ספירה לפי אטומים" },
      text: {
        en: "[[person:alexis-petit|Alexis Petit]] and [[person:pierre-louis-dulong|Pierre Louis Dulong]] multiply the specific heats of thirteen solid elements by their atomic weights and get the same product each time. In modern terms the product is a molar heat capacity.",
        he: "[[person:alexis-petit|אלכסיס פטי]] ו[[person:pierre-louis-dulong|פייר לואי דולון]] מכפילים את החום הסגולי של שלושה־עשר יסודות מוצקים במשקל האטומי שלהם ומקבלים בכל פעם אותה מכפלה. במונחים של היום המכפלה היא קיבול חום מולרי.",
      },
    },
    {
      year: "1842",
      title: { en: "The difference is work", he: "ההפרש הוא עבודה" },
      text: {
        en: "[[person:julius-von-mayer|Julius von Mayer]] argues that the extra heat a gas takes at constant pressure is the work of its expansion, and computes the mechanical value of heat from it.",
        he: "[[person:julius-von-mayer|יוליוס פון מאייר]] טוען שהחום הנוסף שגז מקבל בלחץ קבוע הוא העבודה של ההתפשטות שלו, ומחשב מזה את הערך המכני של החום.",
      },
    },
    {
      year: "1865",
      title: { en: "Compounds", he: "תרכובות" },
      text: {
        en: "Hermann Kopp shows that the molar heat capacity of a solid compound is roughly the sum of the values of its atoms.",
        he: "הרמן קופ מראה שקיבול החום המולרי של תרכובת מוצקה הוא בערך סכום הערכים של האטומים שלה.",
      },
    },
    {
      year: "1907",
      title: { en: "Heat capacities fall in the cold", he: "קיבולי החום יורדים בקור" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] explains with quanta of vibration why the molar heat capacity of a solid drops below $3R$ at low temperature.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מסביר בעזרת קוונטים של תנודה למה קיבול החום המולרי של מוצק יורד מתחת ל־$3R$ בטמפרטורה נמוכה.",
      },
    },
    {
      year: "1912",
      title: { en: "The cube law", he: "חוק החזקה השלישית" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] derives that near absolute zero the molar heat capacity of a solid is proportional to $T^3$.",
        he: "[[person:peter-debye|פטר דביי]] מוצא שליד האפס המוחלט קיבול החום המולרי של מוצק פרופורציוני ל־$T^3$.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between specific heat and molar heat capacity?",
        he: "מה ההבדל בין חום סגולי לקיבול חום מולרי?",
      },
      answer: {
        en: "Specific heat is counted per unit of mass, in J/(kg·K) or J/(g·K). Molar heat capacity is counted per mole, in J/(mol·K). The second is the first times the molar mass: $C = Mc$.",
        he: "חום סגולי סופרים ליחידת מסה, ב־⁦J/(kg·K)⁩ או ב־⁦J/(g·K)⁩. קיבול חום מולרי סופרים למול, ב־⁦J/(mol·K)⁩. השני הוא הראשון כפול המסה המולרית: $C = Mc$.",
      },
    },
    {
      question: { en: "What is the molar heat capacity of water?", he: "מהו קיבול החום המולרי של מים?" },
      answer: {
        en: "About 75.4 J/(mol·K) for the liquid: 18.0 g/mol times 4.186 J/(g·K). Ice has about 37.7 J/(mol·K) and steam at 100 °C about 36.5 at constant pressure.",
        he: "בערך ⁦75.4 J/(mol·K)⁩ בנוזל: ⁦18.0 g/mol⁩ כפול ⁦4.186 J/(g·K)⁩. לקרח יש בערך ⁦37.7 J/(mol·K)⁩, ולקיטור ב־⁦100 °C⁩ בערך 36.5 בלחץ קבוע.",
      },
    },
    {
      question: { en: "Why is C_P larger than C_V?", he: "למה C_P גדול מ־C_V?" },
      answer: {
        en: "At constant pressure the gas expands as it warms and does work on its surroundings. The heat has to supply that work as well as the rise in internal energy. For an ideal gas the difference is $R$ per mole.",
        he: "בלחץ קבוע הגז מתפשט כשהוא מתחמם ועושה עבודה על סביבתו. החום צריך לספק גם את העבודה הזאת וגם את העלייה באנרגיה הפנימית. בגז אידאלי ההפרש הוא $R$ למול.",
      },
    },
    {
      question: { en: "What is the molar heat capacity of an ideal monatomic gas?", he: "מהו קיבול החום המולרי של גז אידאלי חד־אטומי?" },
      answer: {
        en: "$C_V = \\tfrac32 R = 12.5$ J/(mol·K) and $C_P = \\tfrac52 R = 20.8$ J/(mol·K). Helium, neon and argon have these values over a wide range of temperature.",
        he: "$C_V = \\tfrac32 R = 12.5$ ⁦J/(mol·K)⁩ ו־$C_P = \\tfrac52 R = 20.8$ ⁦J/(mol·K)⁩. להליום, לנאון ולארגון יש הערכים האלה בטווח רחב של טמפרטורות.",
      },
    },
    {
      question: { en: "Does molar heat capacity depend on temperature?", he: "האם קיבול חום מולרי תלוי בטמפרטורה?" },
      answer: {
        en: "Yes. For solids it falls towards zero in the cold, and for gases of molecules it rises in steps as rotation and vibration join in. Over a few tens of kelvin near room temperature it can usually be taken as constant.",
        he: "כן. במוצקים הוא יורד לעבר אפס בקור, ובגזים של מולקולות הוא עולה במדרגות כשהסיבוב והתנודה מצטרפים. בטווח של כמה עשרות קלווין סביב טמפרטורת החדר אפשר בדרך כלל לראות בו קבוע.",
      },
    },
  ],
  related: [
    "specific-heat-capacity",
    "dulong-petit-law",
    "cv-cp",
    "mole",
    "gas-constant",
    "equipartition-theorem",
    "adiabatic-exponent",
    "calorimetry",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Molar_heat_capacity",
      label: {
        en: "Molar heat capacity: definition, units and physical basis",
        he: "קיבול חום מולרי: הגדרה, יחידות ובסיס פיזיקלי",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities",
      label: {
        en: "Specific and molar heat capacities of gases, liquids and solids at 25 °C",
        he: "קיבול חום סגולי ומולרי של גזים, נוזלים ומוצקים ב־⁦25 °C⁩",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.lemoyne.edu/~giunta/PETIT.html",
      label: {
        en: "Petit and Dulong's paper of 1819, in English",
        he: "המאמר של פטי ודולון מ־1819, באנגלית",
      },
      publisher: "Le Moyne College, Classic Chemistry",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dulong%E2%80%93Petit_law",
      label: { en: "The Dulong–Petit law and its history", he: "חוק דולון–פטי וההיסטוריה שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kopp%27s_law",
      label: { en: "Kopp's law for solid compounds", he: "חוק קופ לתרכובות מוצקות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Einstein_solid",
      label: { en: "Einstein's model of the heat capacity of a solid", he: "המודל של איינשטיין לקיבול החום של מוצק" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Debye_model",
      label: { en: "Debye's model and the cube law", he: "המודל של דביי וחוק החזקה השלישית" },
      publisher: "Wikipedia",
    },
  ],
};
