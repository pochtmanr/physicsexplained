import type { TermArticle } from "./types";

export const enthalpy: TermArticle = {
  seo: {
    title: { en: "Enthalpy: Definition, Formula H = U + PV and Examples", he: "אנתלפיה: הגדרה, הנוסחה H = U + PV ודוגמאות" },
    description: {
      en: "Enthalpy, H = U + PV, is the energy whose change equals the heat at constant pressure. What it means, exothermic and endothermic reactions, and a table.",
      he: "אנתלפיה, H = U + PV, היא אנרגיה שהשינוי שלה שווה לחום בלחץ קבוע. מה פירושה, תגובות אקסותרמיות ואנדותרמיות, וטבלה.",
    },
  },
  definition: [
    {
      en: "Enthalpy is the internal energy of a system plus the work of making room for it against the pressure around it. Its symbol is $H$, its unit the [[term:joule|joule]]. It is useful for one reason above all: when something is heated in the open air, at constant pressure, the [[term:heat|heat]] it takes in equals the rise of its enthalpy.",
      he: "אנתלפיה היא האנרגיה הפנימית של מערכת ועוד העבודה הדרושה כדי לפנות לה מקום כנגד הלחץ שסביבה. מסמנים אותה ב־$H$, והיחידה שלה היא [[term:joule|ג׳אול]]. היא שימושית בעיקר מסיבה אחת: כשמחממים משהו באוויר הפתוח, בלחץ קבוע, [[term:heat|החום]] שהוא קולט שווה לעלייה באנתלפיה שלו.",
    },
    {
      en: "Take a kettle. To turn one mole of water, 18 grams, into steam at 100 °C you must supply 40.65 kJ. Of this, 37.5 kJ goes into pulling the molecules apart, which raises the [[term:internal-energy|internal energy]]. The steam also needs space: about 31 litres where the water filled a fiftieth of one. Pushing the atmosphere out of the way costs the other 3.1 kJ. The enthalpy counts both parts.",
      he: "קחו קומקום. כדי להפוך מול אחד של מים, 18 גרם, לקיטור ב־⁦100 °C⁩ צריך לספק ⁦40.65 kJ⁩. מתוכם ⁦37.5 kJ⁩ הולכים להפרדת המולקולות זו מזו, וזה מעלה את [[term:internal-energy|האנרגיה הפנימית]]. הקיטור צריך גם מקום: בערך 31 ליטר, במקום שבו המים מילאו חלק החמישים של ליטר. דחיפת האטמוספרה הצידה עולה את ⁦3.1 kJ⁩ הנותרים. האנתלפיה סופרת את שני החלקים.",
    },
    {
      en: "In symbols, $H = U + PV$, where $P$ is the pressure and $V$ the volume. At constant pressure $\\Delta H = \\Delta U + P\\,\\Delta V$: energy kept inside, plus work done on the surroundings.",
      he: "בסימונים, $H = U + PV$, כש־$P$ הוא הלחץ ו־$V$ הנפח. בלחץ קבוע $\\Delta H = \\Delta U + P\\,\\Delta V$: האנרגיה שנשארת בפנים, ועוד העבודה שנעשית על הסביבה.",
    },
    {
      scene: "VaporisationHeatScene",
      caption: {
        en: "The enthalpy of boiling, split into its two parts. The upper curve is the heat that turns a kilogram of water into vapour at each temperature. The band beneath it is the work of making room, and the rest is internal energy. Move the temperature from the freezing point to the critical point.",
        he: "אנתלפיית הרתיחה, מחולקת לשני חלקיה. העקומה העליונה היא החום שהופך קילוגרם מים לאדים בכל טמפרטורה. הרצועה שמתחתיה היא העבודה של פינוי המקום, והשאר הוא אנרגיה פנימית. הזיזו את הטמפרטורה מנקודת הקיפאון עד הנקודה הקריטית.",
      },
    },
    {
      en: "At 100 °C the work is about 8 % of the whole. At the [[term:critical-point|critical point]], where liquid and vapour have become the same, both parts are zero.",
      he: "ב־⁦100 °C⁩ העבודה היא בערך 8% מהכול. ב[[term:critical-point|נקודה הקריטית]], שבה הנוזל והאדים נעשו אותו דבר, שני החלקים הם אפס.",
    },
  ],
  sections: [
    {
      title: { en: "Why chemists use it", he: "למה כימאים משתמשים בה" },
      blocks: [
        {
          en: "Most reactions run in open vessels under the steady pressure of the air. The heat they give off or take in is then a change of enthalpy, and it can be read from tables. If $\\Delta H$ is negative, heat comes out and the reaction is *exothermic*, like burning. If it is positive, heat goes in and it is *endothermic*, like melting or the baking of limestone.",
          he: "רוב התגובות מתרחשות בכלים פתוחים, תחת הלחץ הקבוע של האוויר. החום שהן פולטות או קולטות הוא אז שינוי באנתלפיה, ואפשר לקרוא אותו מטבלאות. אם $\\Delta H$ שלילי, חום יוצא והתגובה *אקסותרמית*, כמו בעירה. אם הוא חיובי, חום נכנס והיא *אנדותרמית*, כמו התכה או שריפת אבן גיר לסיד.",
        },
        {
          en: "Enthalpy is a [[term:state-function|state function]], so the route does not matter. Carbon can burn to carbon dioxide at once, or first to carbon monoxide and then on to carbon dioxide. The totals agree.",
          he: "אנתלפיה היא [[term:state-function|פונקציית מצב]], ולכן המסלול לא משנה. פחמן יכול להישרף ישר לפחמן דו־חמצני, או קודם לפחמן חד־חמצני ומשם לפחמן דו־חמצני. הסכומים מסכימים.",
        },
        {
          scene: "EnthalpyLevelsScene",
          caption: {
            en: "Two ways to burn carbon, between the same levels of enthalpy. The long arrow goes straight to carbon dioxide; the two short ones stop at carbon monoxide. Whatever the amount of carbon, the short arrows add up to the long one. Choose a reaction to see its enthalpy, work and internal energy.",
            he: "שתי דרכים לשרוף פחמן, בין אותם מפלסים של אנתלפיה. החץ הארוך הולך ישר לפחמן דו־חמצני; שני הקצרים עוצרים בפחמן חד־חמצני. בכל כמות של פחמן, החצים הקצרים מסתכמים בארוך. בחרו תגובה כדי לראות את האנתלפיה, העבודה והאנרגיה הפנימית שלה.",
          },
        },
        {
          en: "Twelve grams of carbon give 393.1 kJ on either route, 110.4 and 282.7 in the two steps. This is Hess's law, and it is of practical use. Burning carbon to pure carbon monoxide is hard to do in a calorimeter, since some always burns further. The other two reactions are easy to measure, and the first is their difference.",
          he: "שנים עשר גרם של פחמן נותנים ⁦393.1 kJ⁩ בכל אחד מהמסלולים, 110.4 ו־282.7 בשני השלבים. זהו חוק הס, ויש לו שימוש מעשי. קשה לשרוף בקלורימטר פחמן לפחמן חד־חמצני טהור, כי תמיד חלק ממשיך להישרף. את שתי התגובות האחרות קל למדוד, והראשונה היא ההפרש ביניהן.",
        },
      ],
    },
    {
      title: { en: "Enthalpy or internal energy?", he: "אנתלפיה או אנרגיה פנימית?" },
      blocks: [
        {
          en: "The two differ by $PV$. For solids and liquids that is next to nothing: a litre of water at atmospheric pressure has $PV = 101$ J, the heat that warms it by a fortieth of a degree. For gases it counts. One mole at room temperature has $PV = RT$, about 2.5 kJ.",
          he: "ההבדל בין השתיים הוא $PV$. במוצקים ובנוזלים זה כמעט כלום: לליטר מים בלחץ אטמוספרי יש $PV = 101$ ג׳אול, החום שמחמם אותו בחלק הארבעים של מעלה. בגזים זה כן נחשב. למול אחד בטמפרטורת החדר יש $PV = RT$, בערך ⁦2.5 kJ⁩.",
        },
        {
          en: "Which one you measure depends on the vessel. In a sealed steel bomb nothing expands, and the heat is $\\Delta U$. In an open cup it is $\\Delta H$. For the burning of carbon monoxide the two are −281.7 and −283.0 kJ per mole. Three molecules of gas become two, the air moves in, and its work adds a little heat.",
          he: "איזו מהן מודדים, זה תלוי בכלי. בפצצת פלדה אטומה שום דבר לא מתפשט, והחום הוא $\\Delta U$. בכוס פתוחה הוא $\\Delta H$. בשריפת פחמן חד־חמצני השניים הם −281.7 ו־⁦−283.0 kJ⁩ למול. שלוש מולקולות גז נעשות שתיים, האוויר נכנס למקום שהתפנה, והעבודה שלו מוסיפה מעט חום.",
        },
        {
          en: "The same difference gives a gas two [[term:cv-cp|heat capacities]]. Warmed in a closed box, it takes $C_V$ per mole and kelvin; warmed under a free piston, $C_P$, which is larger by $R$ for an ideal gas. $C_P$ is the slope of the enthalpy against the temperature.",
          he: "אותו הבדל נותן לגז שני [[term:cv-cp|קיבולי חום]]. כשמחממים אותו בתיבה סגורה, הוא קולט $C_V$ למול ולקלווין; כשמחממים אותו מתחת לבוכנה חופשית, $C_P$, שגדול יותר ב־$R$ בגז אידאלי. $C_P$ הוא השיפוע של האנתלפיה מול הטמפרטורה.",
        },
      ],
    },
    {
      title: { en: "Flowing steam and cooling gases", he: "קיטור זורם וגזים מתקררים" },
      blocks: [
        {
          en: "Enthalpy is also the right account for matter in motion. A kilogram of steam that enters a turbine brings its internal energy, and the steam behind it does the work $PV$ of pushing it in. What enters is $U + PV$. The work a well-insulated turbine gives is the enthalpy of the steam that goes in, less that of the steam that comes out.",
          he: "אנתלפיה היא גם החשבון הנכון לחומר בתנועה. קילוגרם של קיטור שנכנס לטורבינה מביא את האנרגיה הפנימית שלו, והקיטור שמאחוריו עושה עבודה $PV$ כדי לדחוף אותו פנימה. מה שנכנס הוא $U + PV$. העבודה שנותנת טורבינה מבודדת היטב היא האנתלפיה של הקיטור שנכנס, פחות זו של הקיטור שיוצא.",
        },
        {
          en: "Let a gas stream through a valve or a porous plug, with no heat and no work taken out, and its enthalpy is the same on both sides. For a real gas the temperature is not. By this route nitrogen that starts at 200 bar and 300 K leaves at 1 bar and about 270 K. This is the [[term:joule-thomson-effect|Joule–Thomson effect]], used to make liquid air.",
          he: "תנו לגז לזרום דרך שסתום או דרך פקק נקבובי, בלי להוציא ממנו חום או עבודה, והאנתלפיה שלו זהה בשני הצדדים. בגז אמיתי הטמפרטורה לא זהה. בדרך הזאת חנקן שמתחיל ב־⁦200 bar⁩ וב־⁦300 K⁩ יוצא ב־⁦1 bar⁩ ובערך ב־⁦270 K⁩. זהו [[term:joule-thomson-effect|אפקט ג׳ול–תומסון]], שמשתמשים בו כדי לייצר אוויר נוזלי.",
        },
      ],
    },
    {
      title: { en: "It is not heat content", he: "היא אינה תכולת חום" },
      blocks: [
        {
          en: "An old name for $H$ is \"heat content\", and it misleads. No body contains heat. Enthalpy can be raised with no heat at all, by stirring for example, and if the pressure changes, its change is not equal to the heat.",
          he: "שם ישן של $H$ הוא ״תכולת חום״, והוא מטעה. שום גוף לא מכיל חום. אפשר להעלות אנתלפיה בלי שום חום, למשל בבחישה, ואם הלחץ משתנה, השינוי שלה אינו שווה לחום.",
        },
        {
          en: "Like internal energy, enthalpy has no natural zero. Tables count from an agreed one: every element in its usual form at 25 °C and 1 bar has enthalpy of formation zero. Only differences are used.",
          he: "כמו לאנרגיה הפנימית, גם לאנתלפיה אין אפס טבעי. הטבלאות סופרות מאפס מוסכם: לכל יסוד בצורתו הרגילה ב־⁦25 °C⁩ וב־⁦1 bar⁩ יש אנתלפיית היווצרות אפס. משתמשים רק בהפרשים.",
        },
        {
          en: "Nor does a negative $\\Delta H$ decide whether a reaction happens by itself. Ice melts in a warm room although melting is endothermic. The entropy has a say as well, and the two are weighed in the [[term:gibbs-free-energy|Gibbs free energy]], $G = H - TS$. The law behind all this is derived on the page about [[/thermodynamics/internal-energy-and-the-first-law|internal energy and the first law]].",
          he: "$\\Delta H$ שלילי גם לא קובע אם תגובה תקרה מעצמה. קרח ניתך בחדר חם אף שההתכה אנדותרמית. גם לאנטרופיה יש מה לומר, ושוקלים את השתיים ב[[term:gibbs-free-energy|אנרגיה החופשית של גיבס]], $G = H - TS$. החוק שמאחורי כל זה נגזר בעמוד על [[/thermodynamics/internal-energy-and-the-first-law|אנרגיה פנימית והחוק הראשון]].",
        },
      ],
    },
    {
      title: { en: "Where the word comes from", he: "מאיפה באה המילה" },
      blocks: [
        {
          en: "[[person:josiah-willard-gibbs|Willard Gibbs]] used the quantity in his great paper of 1875–1878, under the letter χ. He called it the \"heat function for constant pressure\", and remarked that the energy might be called the heat function for constant volume.",
          he: "[[person:josiah-willard-gibbs|וילארד גיבס]] השתמש בגודל הזה במאמרו הגדול מ־1875–1878, באות χ. הוא קרא לו ״פונקציית החום ללחץ קבוע״, והעיר שלאנרגיה אפשר לקרוא פונקציית החום לנפח קבוע.",
        },
        {
          en: "The word *enthalpy* came a generation later, from the Greek *thalpos*, warmth. It appears in a paper by J. P. Dalton, written in the laboratory of [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] in Leiden and presented to the Amsterdam academy in March 1909. A footnote says that the name \"has been suggested by Kamerlingh Onnes\" for the heat function of Gibbs. The symbol $H$ was proposed for it by the English physicist Alfred Porter in 1922.",
          he: "המילה *אנתלפיה* הגיעה דור אחר כך, מהמילה היוונית *thalpos*, חמימות. היא מופיעה במאמר של ג׳יי פי דלטון, שנכתב במעבדה של [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] בליידן והוצג לאקדמיה באמסטרדם במרץ 1909. הערת שוליים אומרת שהשם ״הוצע על ידי קמרלינג אונס״ לפונקציית החום של גיבס. את הסימן $H$ הציע עבורה הפיזיקאי האנגלי אלפרד פורטר ב־1922.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "H = U + PV",
      text: { en: "Definition. U: internal energy, P: pressure, V: volume.", he: "ההגדרה. U: אנרגיה פנימית, P: לחץ, V: נפח." },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "Q_P = \\Delta H",
      text: {
        en: "At constant pressure, when expansion is the only work, the heat taken in equals the change of enthalpy.",
        he: "בלחץ קבוע, כשההתפשטות היא העבודה היחידה, החום שנקלט שווה לשינוי באנתלפיה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\Delta H = \\Delta U + \\Delta n_{\\text{gas}}\\,RT",
      text: {
        en: "For a reaction at constant temperature and pressure. The last term is the work of making room when the moles of gas change by Δn; solids and liquids are neglected.",
        he: "לתגובה בטמפרטורה ובלחץ קבועים. האיבר האחרון הוא העבודה של פינוי המקום כשמספר המולים של הגז משתנה ב־Δn; מוצקים ונוזלים מוזנחים.",
      },
    },
    {
      tex: "\\Delta H = n\\,C_P\\,\\Delta T",
      text: {
        en: "Warming n moles without a change of phase. C_P is the molar heat capacity at constant pressure.",
        he: "חימום של n מולים בלי מעבר פאזה. C_P הוא קיבול החום המולרי בלחץ קבוע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "dH = T\\,dS + V\\,dP",
      text: {
        en: "How enthalpy changes with entropy S and pressure in a reversible step of a closed system.",
        he: "איך האנתלפיה משתנה עם האנטרופיה S ועם הלחץ בצעד הפיך של מערכת סגורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    },
  ],
  table: {
    title: { en: "Enthalpy changes worth knowing", he: "שינויי אנתלפיה שכדאי להכיר" },
    intro: {
      en: "In kJ per mole. Reactions are at 25 °C and 1 bar, melting and boiling at the normal melting and boiling points. A minus sign means that heat comes out.",
      he: "ב־kJ למול. התגובות הן ב־⁦25 °C⁩ וב־⁦1 bar⁩, ההתכה והרתיחה בנקודות ההתכה והרתיחה הרגילות. סימן מינוס פירושו שחום יוצא.",
    },
    header: [
      { en: "Change", he: "השינוי" },
      { en: "ΔH, kJ/mol", he: "ΔH, ⁦kJ/mol⁩" },
      { en: "Kind", he: "סוג" },
    ],
    rows: [
      [{ en: "Ice melts at 0 °C", he: "קרח ניתך ב־⁦0 °C⁩" }, "+6.01", { en: "endothermic", he: "אנדותרמי" }],
      [{ en: "Water boils at 100 °C", he: "מים רותחים ב־⁦100 °C⁩" }, "+40.65", { en: "endothermic", he: "אנדותרמי" }],
      [{ en: "Carbon burns to carbon monoxide", he: "פחמן נשרף לפחמן חד־חמצני" }, "−110.5", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Carbon monoxide burns to carbon dioxide", he: "פחמן חד־חמצני נשרף לפחמן דו־חמצני" }, "−283.0", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Carbon burns to carbon dioxide", he: "פחמן נשרף לפחמן דו־חמצני" }, "−393.5", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Hydrogen burns to water vapour", he: "מימן נשרף לאדי מים" }, "−241.8", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Hydrogen burns to liquid water", he: "מימן נשרף למים נוזליים" }, "−285.8", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Methane burns, water liquid", he: "מתאן נשרף, המים נוזליים" }, "−890.7", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Propane burns, water liquid", he: "פרופאן נשרף, המים נוזליים" }, "−2219", { en: "exothermic", he: "אקסותרמי" }],
      [{ en: "Nitrogen and oxygen form nitric oxide, per mole of NO", he: "חנקן וחמצן יוצרים חנקן חד־חמצני, למול של NO" }, "+90.3", { en: "endothermic", he: "אנדותרמי" }],
    ],
  },
  timeline: [
    {
      year: "1840",
      title: { en: "Hess's law", he: "חוק הס" },
      text: {
        en: "Germain Hess in St Petersburg finds that the heat of a chemical combination is the same whether it is made directly or in several steps.",
        he: "גרמן הס מסנקט פטרבורג מוצא שהחום של התרכבות כימית זהה בין שהיא נעשית ישירות ובין שהיא נעשית בכמה שלבים.",
      },
    },
    {
      year: "1852",
      title: { en: "Through a porous plug", he: "דרך פקק נקבובי" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] and [[person:lord-kelvin|William Thomson]] let gases expand through a plug and find that they change temperature. In today's words, the enthalpy stays the same.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] ו[[person:lord-kelvin|ויליאם תומסון]] נותנים לגזים להתפשט דרך פקק ומגלים שהטמפרטורה שלהם משתנה. במילים של היום, האנתלפיה לא משתנה.",
      },
    },
    {
      year: "1875–1878",
      title: { en: "Gibbs's heat function", he: "פונקציית החום של גיבס" },
      text: {
        en: "Willard Gibbs defines the quantity, writes it χ, and shows that at constant pressure its change is the heat.",
        he: "וילארד גיבס מגדיר את הגודל, כותב אותו χ, ומראה שבלחץ קבוע השינוי שלו הוא החום.",
      },
    },
    {
      year: "1904",
      title: { en: "Diagrams for engineers", he: "דיאגרמות למהנדסים" },
      text: {
        en: "Richard Mollier of Dresden publishes new graphs for thermodynamics. Charts with enthalpy on one axis are still named after him.",
        he: "ריכרד מולייה מדרזדן מפרסם גרפים חדשים לתרמודינמיקה. דיאגרמות שהאנתלפיה על אחד הצירים שלהן נקראות עד היום על שמו.",
      },
    },
    {
      year: "1909",
      title: { en: "The word appears", he: "המילה מופיעה" },
      text: {
        en: "J. P. Dalton prints *enthalpy* in the Proceedings of the Amsterdam academy and credits it to Heike Kamerlingh Onnes.",
        he: "ג׳יי פי דלטון מדפיס את המילה *enthalpy* בכתבי האקדמיה של אמסטרדם ומייחס אותה להייקה קמרלינג אונס.",
      },
    },
    {
      year: "1922",
      title: { en: "The letter H", he: "האות H" },
      text: {
        en: "Alfred Porter proposes the symbol $H$ for enthalpy alone. Until then it had been used loosely for heat.",
        he: "אלפרד פורטר מציע את הסימן $H$ לאנתלפיה בלבד. עד אז השתמשו בו באופן חופשי לחום.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is enthalpy in simple words?", he: "מהי אנתלפיה במילים פשוטות?" },
      answer: {
        en: "The energy inside a thing plus the energy it took to make room for it. When you heat something in the open, its enthalpy rises by exactly the heat you put in.",
        he: "האנרגיה שבתוך דבר, ועוד האנרגיה שנדרשה כדי לפנות לו מקום. כשמחממים משהו באוויר הפתוח, האנתלפיה שלו עולה בדיוק בחום שהכנסתם.",
      },
    },
    {
      question: {
        en: "What is the difference between enthalpy and internal energy?",
        he: "מה ההבדל בין אנתלפיה לאנרגיה פנימית?",
      },
      answer: {
        en: "The term $PV$. It hardly matters for liquids and solids. For a gas it is the work of pushing the surroundings back, about 2.5 kJ per mole at room temperature.",
        he: "האיבר $PV$. בנוזלים ובמוצקים הוא כמעט לא חשוב. בגז הוא העבודה של דחיפת הסביבה לאחור, בערך ⁦2.5 kJ⁩ למול בטמפרטורת החדר.",
      },
    },
    {
      question: { en: "What does a negative enthalpy change mean?", he: "מה פירושו של שינוי אנתלפיה שלילי?" },
      answer: {
        en: "The system gives heat to its surroundings: the change is exothermic. Burning, condensing and freezing have a negative $\\Delta H$.",
        he: "המערכת נותנת חום לסביבה: השינוי אקסותרמי. לבעירה, לעיבוי ולקיפאון יש $\\Delta H$ שלילי.",
      },
    },
    {
      question: { en: "Is enthalpy the same as heat?", he: "האם אנתלפיה היא אותו דבר כמו חום?" },
      answer: {
        en: "No. Enthalpy is a property of the state; heat is energy crossing a boundary. The change of one equals the other only at constant pressure and when no other work, such as stirring or electrical work, is done.",
        he: "לא. אנתלפיה היא תכונה של המצב; חום הוא אנרגיה שחוצה גבול. השינוי של האחת שווה לאחר רק בלחץ קבוע וכשלא נעשית שום עבודה אחרת, כמו בחישה או עבודה חשמלית.",
      },
    },
    {
      question: { en: "What is the difference between enthalpy and entropy?", he: "מה ההבדל בין אנתלפיה לאנטרופיה?" },
      answer: {
        en: "Enthalpy is an energy, in joules. [[term:entropy|Entropy]] measures how many ways the energy and the molecules can be arranged, in joules per kelvin. The names are alike and the things are not.",
        he: "אנתלפיה היא אנרגיה, בג׳אול. [[term:entropy|אנטרופיה]] מודדת בכמה דרכים אפשר לסדר את האנרגיה והמולקולות, בג׳אול לקלווין. השמות דומים, והדברים לא.",
      },
    },
  ],
  related: [
    "internal-energy",
    "heat",
    "latent-heat",
    "gibbs-free-energy",
    "state-function",
    "first-law-of-thermodynamics",
    "cv-cp",
    "joule-thomson-effect",
    "isobaric-process",
    "entropy",
  ],
  links: [
    {
      url: "https://archive.org/details/scientificpaper00gibbgoog",
      label: {
        en: "J. Willard Gibbs, Scientific Papers: On the Equilibrium of Heterogeneous Substances, the heat function for constant pressure",
        he: "ג׳ וילארד גיבס, כתבים מדעיים: על שיווי המשקל של חומרים הטרוגניים, פונקציית החום ללחץ קבוע",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://dwc.knaw.nl/DL/publications/PU00013601.pdf",
      label: {
        en: "J. P. Dalton, Researches on the Joule–Kelvin effect (1909): the word enthalpy and the footnote on its origin",
        he: "ג׳יי פי דלטון, מחקרים על אפקט ג׳ול–קלווין (1909): המילה אנתלפיה והערת השוליים על מקורה",
      },
      publisher: "Royal Netherlands Academy of Arts and Sciences",
    },
    {
      url: "https://www.chemteam.info/Chem-History/Hess-1840.html",
      label: {
        en: "Germain Hess, Recherches thermochimiques (1840), in English translation",
        he: "גרמן הס, Recherches thermochimiques ‏(1840), בתרגום לאנגלית",
      },
      publisher: "ChemTeam",
    },
    {
      url: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
      label: {
        en: "Carbon dioxide: enthalpy of formation (the pages for CO, H₂O, CH₄, C₃H₈ and NO give the other values)",
        he: "פחמן דו־חמצני: אנתלפיית ההיווצרות (העמודים של CO, H₂O, CH₄, C₃H₈ ו־NO נותנים את הערכים האחרים)",
      },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://en.wikipedia.org/wiki/Enthalpy",
      label: {
        en: "Enthalpy: definition, history of the name and Porter's symbol",
        he: "אנתלפיה: הגדרה, תולדות השם והסימן של פורטר",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule%E2%80%93Thomson_effect",
      label: { en: "Joule–Thomson effect: the example with nitrogen", he: "אפקט ג׳ול–תומסון: הדוגמה עם חנקן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Richard_Mollier",
      label: { en: "Richard Mollier and his diagrams of 1904", he: "ריכרד מולייה והדיאגרמות שלו מ־1904" },
      publisher: "Wikipedia",
    },
  ],
};
