import type { TermArticle } from "./types";

export const phaseTransition: TermArticle = {
  seo: {
    title: { en: "Phase Transition: Meaning, Types and Examples", he: "מעבר פאזה: משמעות, סוגים ודוגמאות" },
    description: {
      en: "A phase transition is the change of a substance from one phase to another, such as melting or boiling. The six names, first-order and continuous kinds.",
      he: "מעבר פאזה הוא שינוי של חומר מפאזה אחת לאחרת, כמו התכה או רתיחה. ששת השמות, מעברים מסדר ראשון ומעברים רציפים.",
    },
  },
  definition: [
    {
      en: "A phase transition is the change of a substance from one [[term:phase|phase]] to another: ice to water, water to steam, steam back to water. The substance stays the same; what changes is how its molecules are arranged. At a given pressure the change happens at one definite [[term:temperature|temperature]].",
      he: "מעבר פאזה הוא שינוי של חומר מ[[term:phase|פאזה]] אחת לאחרת: קרח למים, מים לקיטור, קיטור בחזרה למים. החומר נשאר אותו חומר; מה שמשתנה הוא הסידור של המולקולות שלו. בלחץ נתון השינוי מתרחש ב[[term:temperature|טמפרטורה]] אחת מוגדרת.",
    },
    {
      en: "The transitions between solid, liquid and gas have six names. Solid to liquid is melting, and the reverse is freezing. Liquid to gas is vaporisation, and the reverse is condensation. Solid straight to gas is sublimation, and gas straight to solid is deposition. On a [[term:phase-diagram|phase diagram]], a map of pressure against temperature, each pair is one line, and a transition is what happens when the state of the substance crosses it.",
      he: "למעברים בין מוצק, נוזל וגז יש שישה שמות. ממוצק לנוזל זו התכה, ובכיוון ההפוך קיפאון. מנוזל לגז זה אידוי, ובכיוון ההפוך עיבוי. ממוצק ישר לגז זו המראה, ומגז ישר למוצק זה ריבוץ. ב[[term:phase-diagram|דיאגרמת פאזות]], מפה של לחץ מול טמפרטורה, כל זוג הוא קו אחד, ומעבר הוא מה שקורה כשהמצב של החומר חוצה אותו.",
    },
    {
      scene: "PhaseDiagramScene",
      caption: {
        en: "The phase diagram of water and of carbon dioxide. Each line is a transition. Move the point across a line and the phase named in the readout changes; on the line itself the two phases exist together. The lines are published fits to measurements.",
        he: "דיאגרמת הפאזות של מים ושל פחמן דו־חמצני. כל קו הוא מעבר. העבירו את הנקודה מעבר לקו, והפאזה שרשומה בקריאה משתנה; על הקו עצמו שתי הפאזות קיימות יחד. הקווים הם התאמות שפורסמו למדידות.",
      },
    },
    {
      en: "The familiar 0 °C and 100 °C are where water crosses its lines at one atmosphere. At 200 kPa it boils at 120 °C, and under 200 MPa ice melts at −21 °C. Carbon dioxide at one atmosphere never meets its liquid: it crosses from solid to gas at −78.5 °C.",
      he: "⁦0 °C⁩ ו־⁦100 °C⁩ המוכרים הם המקומות שבהם המים חוצים את הקווים שלהם בלחץ של אטמוספרה אחת. ב־⁦200 kPa⁩ הם רותחים ב־⁦120 °C⁩, ותחת ⁦200 MPa⁩ קרח ניתך ב־⁦−21 °C⁩. פחמן דו־חמצני באטמוספרה אחת אינו פוגש את הנוזל שלו לעולם: הוא עובר ממוצק לגז ב־⁦−78.5 °C⁩.",
    },
  ],
  sections: [
    {
      title: { en: "With a jump, or without", he: "עם קפיצה או בלעדיה" },
      blocks: [
        {
          en: "Melting, boiling and sublimation share two marks. The density changes at once, by a finite amount, and heat is taken in or given out while the temperature holds still. That heat is the [[term:latent-heat|latent heat]]. Part-way through, the two phases sit side by side, like ice floating in water. Transitions of this kind are called *first-order*.",
          he: "להתכה, לרתיחה ולהמראה יש שני סימנים משותפים. הצפיפות משתנה בבת אחת, בכמות סופית, וחום נקלט או נפלט בזמן שהטמפרטורה עומדת במקומה. החום הזה הוא ה[[term:latent-heat|חום הכמוס]]. באמצע הדרך שתי הפאזות נמצאות זו לצד זו, כמו קרח שצף במים. מעברים מהסוג הזה נקראים מעברים *מסדר ראשון*.",
        },
        {
          en: "The jump is not the same everywhere along a line. Follow liquid water and its vapour up the line between them, to higher temperature and pressure, and plot the density of each.",
          he: "הקפיצה אינה זהה לכל אורך הקו. עקבו אחרי מים נוזליים והאדים שלהם במעלה הקו שביניהם, אל טמפרטורה ולחץ גבוהים יותר, ושרטטו את הצפיפות של כל אחד מהם.",
        },
        {
          scene: "CoexistenceDomeScene",
          caption: {
            en: "Liquid water and its vapour closing on each other. The two curves are their densities where they exist together. The bar between them is the jump across the transition. It shrinks as the temperature rises and is gone at the critical point, and the latent heat goes with it.",
            he: "מים נוזליים והאדים שלהם מתקרבים זה לזה. שתי העקומות הן הצפיפויות שלהם כשהם קיימים יחד. הקו שמחבר ביניהן הוא הקפיצה במעבר. היא מתכווצת כשהטמפרטורה עולה ונעלמת בנקודה הקריטית, והחום הכמוס נעלם איתה.",
          },
        },
        {
          en: "At 100 °C the liquid is 1600 times as dense as the vapour. At 300 °C the densities are 712 and 46 kg/m³. At 374 °C they meet at 322 kg/m³: this is the [[term:critical-point|critical point]]. There the transition is *continuous*. Nothing jumps, there is no latent heat, and above that temperature there is one fluid and no transition at all.",
          he: "ב־⁦100 °C⁩ הנוזל צפוף פי 1600 מהאדים. ב־⁦300 °C⁩ הצפיפויות הן 712 ו־⁦46 kg/m³⁩. ב־⁦374 °C⁩ הן נפגשות ב־⁦322 kg/m³⁩: זוהי [[term:critical-point|הנקודה הקריטית]]. שם המעבר *רציף*. שום דבר אינו קופץ, אין חום כמוס, ומעל הטמפרטורה הזאת יש זורם אחד ואין מעבר כלל.",
        },
        {
          en: "Other transitions are continuous everywhere. Iron stops being a magnet at its [[term:curie-temperature|Curie temperature]], 1043 K: its magnetisation fades smoothly to zero, with no heat hidden. Liquid helium becomes a [[term:superfluidity|superfluid]] at 2.17 K in the same way. The quantity that fades to zero, the difference in density or the magnetisation, is called the [[term:order-parameter|order parameter]]. How it fades is described by [[term:critical-exponent|critical exponents]], the subject of our page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]].",
          he: "יש מעברים שהם רציפים בכל מקום. ברזל מפסיק להיות מגנט ב[[term:curie-temperature|טמפרטורת קירי]] שלו, ⁦1043 K⁩: המגנוט שלו דועך בהדרגה לאפס, בלי שום חום חבוי. הליום נוזלי הופך ל[[term:superfluidity|נוזל־על]] ב־⁦2.17 K⁩ באותה דרך. הגודל שדועך לאפס, הפרש הצפיפויות או המגנוט, נקרא [[term:order-parameter|פרמטר הסדר]]. את אופן הדעיכה מתארים [[term:critical-exponent|מעריכים קריטיים]], הנושא של העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]].",
        },
        {
          en: "The older names are first-order and second-order, from a scheme of Paul Ehrenfest that sorts transitions by which derivative of the free energy jumps. The rule that ties the slope of a line on the map to the latent heat, the [[term:clausius-clapeyron-relation|Clausius–Clapeyron relation]], applies only to first-order transitions. A continuous one has no latent heat to put into it. The page on [[/thermodynamics/the-clausius-clapeyron-relation|the Clausius–Clapeyron relation]] derives the rule.",
          he: "השמות הישנים הם סדר ראשון וסדר שני, מתוך שיטה של פאול ארנפסט שממיינת מעברים לפי הנגזרת של האנרגיה החופשית שקופצת. הכלל שקושר את השיפוע של קו במפה לחום הכמוס, [[term:clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]], חל רק על מעברים מסדר ראשון. במעבר רציף אין חום כמוס להציב בה. העמוד על [[/thermodynamics/the-clausius-clapeyron-relation|משוואת קלאוזיוס–קלפרון]] גוזר את הכלל.",
        },
      ],
    },
    {
      title: { en: "Why the change is sharp", he: "למה השינוי חד" },
      blocks: [
        {
          en: "Two things pull on a substance. Its molecules attract each other, which favours the close-packed, low-energy phase. A higher temperature favours the phase with more ways to arrange the molecules, the one with more [[term:entropy|entropy]]. The quantity that weighs the two is the [[term:gibbs-free-energy|Gibbs free energy]], and at each temperature and pressure the phase with the lower value is the stable one.",
          he: "שני דברים מושכים את החומר לכיוונים שונים. המולקולות שלו נמשכות זו לזו, וזה מעדיף את הפאזה הצפופה שהאנרגיה שלה נמוכה. טמפרטורה גבוהה יותר מעדיפה את הפאזה שיש בה יותר דרכים לסדר את המולקולות, זו שה[[term:entropy|אנטרופיה]] שלה גדולה יותר. הגודל ששוקל את השניים זה מול זה הוא [[term:gibbs-free-energy|האנרגיה החופשית של גיבס]], ובכל טמפרטורה ולחץ הפאזה היציבה היא זו שהערך שלה נמוך יותר.",
        },
        {
          en: "On a line of the map the two phases have the same Gibbs free energy, so neither wins and they can exist together. The latent heat is then the temperature times the difference in entropy, $L = T\\,\\Delta S$. For water that is 22 J/(mol·K) on melting and 109 J/(mol·K) on boiling.",
          he: "על קו במפה לשתי הפאזות אותה אנרגיה חופשית של גיבס, ולכן אף אחת אינה מנצחת והן יכולות להתקיים יחד. החום הכמוס הוא אז הטמפרטורה כפול הפרש האנטרופיה, $L = T\\,\\Delta S$. במים ההפרש הוא ⁦22 J/(mol·K)⁩ בהתכה ו־⁦109 J/(mol·K)⁩ ברתיחה.",
        },
      ],
    },
    {
      title: { en: "A transition needs a start", he: "מעבר צריך התחלה" },
      blocks: [
        {
          en: "The map says which phase is stable. It does not say that the change will begin on time. A crystal of ice has to start somewhere, usually on a speck of dust or a scratch. Clean water in a smooth vessel can be cooled below 0 °C and stay liquid. It is [[term:supercooling|supercooled]]: not stable, but waiting.",
          he: "המפה אומרת איזו פאזה יציבה. היא אינה אומרת שהשינוי יתחיל בזמן. גביש קרח צריך להתחיל במקום כלשהו, בדרך כלל על גרגר אבק או שריטה. מים נקיים בכלי חלק אפשר לקרר מתחת ל־⁦0 °C⁩ והם יישארו נוזל. הם ב[[term:supercooling|קירור יתר]]: לא יציבים, אלא ממתינים.",
        },
        {
          scene: "SupercoolingScene",
          caption: {
            en: "Supercooled water, seeded with a crystal of ice. The transition that was overdue runs in seconds. Ice spreads, the latent heat it gives out warms the water to 0 °C, and there the freezing stops with only part of the water frozen. Set how cold the water starts.",
            he: "מים בקירור יתר שהוכנס אליהם גביש קרח. המעבר שהתעכב מתרחש בשניות. הקרח מתפשט, החום הכמוס שהוא פולט מחמם את המים ל־⁦0 °C⁩, ושם הקיפאון נעצר כשרק חלק מהמים קפא. קבעו כמה קרים המים בהתחלה.",
          },
        },
        {
          en: "The same delay exists at the boiling point, where it is called [[term:supercooling|superheating]]. Only first-order transitions can be delayed like this.",
          he: "אותו עיכוב קיים גם בנקודת הרתיחה, ושם הוא נקרא [[term:supercooling|חימום יתר]]. רק מעברים מסדר ראשון יכולים להתעכב כך.",
        },
      ],
    },
    {
      title: { en: "Beyond solid, liquid and gas", he: "מעבר למוצק, לנוזל ולגז" },
      blocks: [
        {
          en: "A solid can change into another solid. Squeezed to about 210 MPa near −22 °C, ordinary ice turns into a denser crystal, ice III, and more than twenty crystal forms of ice have been reported. Metals change from [[term:ferromagnetism|ferromagnetic]] to non-magnetic, and many become superconducting below a [[term:critical-temperature|critical temperature]]. A gas heated until its atoms lose electrons becomes a plasma; that change is called ionisation.",
          he: "מוצק יכול להפוך למוצק אחר. כשדוחסים קרח רגיל לכ־⁦210 MPa⁩ ליד ⁦−22 °C⁩ הוא הופך לגביש צפוף יותר, קרח III, ודווח על יותר מעשרים צורות גביש של קרח. מתכות עוברות ממצב [[term:ferromagnetism|פרומגנטי]] למצב לא מגנטי, ורבות מהן נעשות מוליכות־על מתחת ל[[term:critical-temperature|טמפרטורה קריטית]]. גז שמחממים עד שהאטומים שלו מאבדים אלקטרונים הופך לפלזמה; השינוי הזה נקרא יינון.",
        },
        {
          en: "The page on [[/thermodynamics/phase-changes-and-latent-heat|phase changes and latent heat]] follows the everyday transitions of water in detail, with the measurements that first counted the heat they hide.",
          he: "העמוד על [[/thermodynamics/phase-changes-and-latent-heat|מעברי פאזה וחום כמוס]] עוקב בפירוט אחרי המעברים היומיומיים של המים, עם המדידות שספרו לראשונה את החום שהם מסתירים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,L",
      text: {
        en: "Heat Q taken in or given out when a mass m goes through a first-order transition. L is the latent heat of that transition.",
        he: "החום Q שנקלט או נפלט כשמסה m עוברת מעבר מסדר ראשון. L הוא החום הכמוס של המעבר הזה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "L = T\\,\\Delta S",
      text: {
        en: "The latent heat is the transition temperature T, in kelvin, times the difference in entropy between the two phases.",
        he: "החום הכמוס הוא טמפרטורת המעבר T, בקלווין, כפול הפרש האנטרופיה בין שתי הפאזות.",
      },
    },
    {
      tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
      text: {
        en: "Slope of a transition line on the pressure–temperature map, from the latent heat and the change of volume. For first-order transitions only.",
        he: "השיפוע של קו מעבר במפת הלחץ והטמפרטורה, מתוך החום הכמוס ושינוי הנפח. רק למעברים מסדר ראשון.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "\\Delta\\rho = \\rho_{\\text{liquid}} - \\rho_{\\text{vapour}} \\;\\to\\; 0 \\quad \\text{as } T \\to T_c",
      text: {
        en: "The jump in density between liquid and vapour shrinks to zero at the critical temperature T_c. It is the order parameter of that transition.",
        he: "הקפיצה בצפיפות בין הנוזל לאדים מתכווצת לאפס בטמפרטורה הקריטית T_c. היא פרמטר הסדר של המעבר הזה.",
      },
    },
  ],
  table: {
    title: { en: "Phase transitions and their latent heats", he: "מעברי פאזה והחום הכמוס שלהם" },
    intro: {
      en: "The first three are first-order. The last three are continuous: nothing jumps and no heat is hidden.",
      he: "שלושת הראשונים הם מסדר ראשון. שלושת האחרונים רציפים: שום דבר אינו קופץ ושום חום אינו נחבא.",
    },
    header: [
      { en: "Transition", he: "מעבר" },
      { en: "Example", he: "דוגמה" },
      { en: "Where", he: "היכן" },
      { en: "Latent heat", he: "חום כמוס" },
    ],
    rows: [
      [
        { en: "Melting, freezing", he: "התכה, קיפאון" },
        { en: "Ice and water", he: "קרח ומים" },
        { en: "0 °C at 1 atm", he: "⁦0 °C⁩ ב־⁦1 atm⁩" },
        "334 kJ/kg",
      ],
      [
        { en: "Vaporisation, condensation", he: "אידוי, עיבוי" },
        { en: "Water and steam", he: "מים וקיטור" },
        { en: "100 °C at 1 atm", he: "⁦100 °C⁩ ב־⁦1 atm⁩" },
        "2260 kJ/kg",
      ],
      [
        { en: "Sublimation, deposition", he: "המראה, ריבוץ" },
        { en: "Dry ice and carbon dioxide gas", he: "קרח יבש וגז פחמן דו־חמצני" },
        { en: "−78.5 °C at 1 atm", he: "⁦−78.5 °C⁩ ב־⁦1 atm⁩" },
        "570 kJ/kg",
      ],
      [
        { en: "Liquid and vapour become one", he: "נוזל ואדים נעשים אחד" },
        { en: "Water at its critical point", he: "מים בנקודה הקריטית שלהם" },
        "374 °C, 22.06 MPa",
        { en: "None", he: "אין" },
      ],
      [
        { en: "Magnet to non-magnet", he: "ממגנט ללא מגנט" },
        { en: "Iron at its Curie temperature", he: "ברזל בטמפרטורת קירי שלו" },
        "1043 K",
        { en: "None", he: "אין" },
      ],
      [
        { en: "Liquid to superfluid", he: "מנוזל לנוזל־על" },
        { en: "Helium-4", he: "הליום־4" },
        "2.17 K",
        { en: "None", he: "אין" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "About 1761", he: "בערך 1761" },
      title: { en: "Heat without warming", he: "חום בלי התחממות" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] shows that melting ice takes in a large amount of heat at a fixed temperature, and names it latent heat.",
        he: "[[person:joseph-black|ג׳וזף בלק]] מראה שקרח נמס קולט כמות גדולה של חום בטמפרטורה קבועה, וקורא לו חום כמוס.",
      },
    },
    {
      year: "1822",
      title: { en: "A liquid that stops being one", he: "נוזל שמפסיק להיות נוזל" },
      text: {
        en: "Charles Cagniard de la Tour discovers that above a certain temperature a liquid and its vapour can no longer be told apart.",
        he: "שארל קאניאר דה לה טור מגלה שמעל טמפרטורה מסוימת כבר אי אפשר להבדיל בין נוזל לאדים שלו.",
      },
    },
    {
      year: "1869",
      title: { en: "The critical point is named", he: "הנקודה הקריטית מקבלת שם" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]], working with carbon dioxide, describes the continuity of the gaseous and liquid states and gives the critical point its name.",
        he: "[[person:thomas-andrews|תומס אנדרוז]], שעובד עם פחמן דו־חמצני, מתאר את הרציפות בין המצב הגזי למצב הנוזלי ונותן לנקודה הקריטית את שמה.",
      },
    },
    {
      year: "1875–1878",
      title: { en: "Gibbs's phase rule", he: "כלל הפאזות של גיבס" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] publishes *On the Equilibrium of Heterogeneous Substances*, which says when phases can exist together and how many.",
        he: "[[person:josiah-willard-gibbs|ג׳וזיה וילארד גיבס]] מפרסם את *On the Equilibrium of Heterogeneous Substances*, שאומר מתי פאזות יכולות להתקיים יחד וכמה מהן.",
      },
    },
    {
      year: "1895",
      title: { en: "Magnetism has a transition too", he: "גם למגנטיות יש מעבר" },
      text: {
        en: "[[person:pierre-curie|Pierre Curie]] shows that a magnet loses its magnetism at a definite temperature.",
        he: "[[person:pierre-curie|פייר קירי]] מראה שמגנט מאבד את המגנטיות שלו בטמפרטורה מוגדרת.",
      },
    },
    {
      year: "1944",
      title: { en: "A transition solved exactly", he: "מעבר שנפתר במדויק" },
      text: {
        en: "[[person:lars-onsager|Lars Onsager]] solves the two-dimensional [[term:ising-model|Ising model]] and finds a continuous transition whose heat capacity grows without limit at the critical temperature.",
        he: "[[person:lars-onsager|לארס אונסאגר]] פותר את [[term:ising-model|מודל איזינג]] הדו־ממדי ומוצא מעבר רציף שקיבול החום שלו גדל בלי גבול בטמפרטורה הקריטית.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a phase transition in simple words?", he: "מהו מעבר פאזה במילים פשוטות?" },
      answer: {
        en: "A substance changing its state while staying the same substance: ice melting, water boiling, steam condensing on a cold window.",
        he: "חומר שמשנה את המצב שלו ונשאר אותו חומר: קרח שניתך, מים שרותחים, קיטור שמתעבה על חלון קר.",
      },
    },
    {
      question: { en: "What are the six phase changes?", he: "מהם ששת מעברי הפאזה?" },
      answer: {
        en: "Melting and freezing between solid and liquid, vaporisation and condensation between liquid and gas, sublimation and deposition between solid and gas.",
        he: "התכה וקיפאון בין מוצק לנוזל, אידוי ועיבוי בין נוזל לגז, המראה וריבוץ בין מוצק לגז.",
      },
    },
    {
      question: { en: "What is the difference between a first-order and a second-order transition?", he: "מה ההבדל בין מעבר מסדר ראשון למעבר מסדר שני?" },
      answer: {
        en: "A first-order transition has a [[term:latent-heat|latent heat]] and a jump in density, and the two phases can sit side by side. A second-order, or continuous, transition has neither: one phase turns smoothly into the other.",
        he: "במעבר מסדר ראשון יש [[term:latent-heat|חום כמוס]] וקפיצה בצפיפות, ושתי הפאזות יכולות להימצא זו לצד זו. במעבר מסדר שני, או רציף, אין אף אחד מהם: פאזה אחת הופכת בהדרגה לאחרת.",
      },
    },
    {
      question: { en: "Does the temperature change during a phase transition?", he: "האם הטמפרטורה משתנה בזמן מעבר פאזה?" },
      answer: {
        en: "Not in a first-order transition at fixed pressure. While both phases are present the temperature stays at the transition point, and the heat supplied changes only how much there is of each.",
        he: "לא במעבר מסדר ראשון בלחץ קבוע. כל עוד שתי הפאזות נמצאות יחד הטמפרטורה נשארת בנקודת המעבר, והחום שמסופק משנה רק כמה יש מכל אחת.",
      },
    },
    {
      question: { en: "Is evaporation a phase transition?", he: "האם אידוי הוא מעבר פאזה?" },
      answer: {
        en: "Yes. It is vaporisation from the surface of a liquid below its boiling point, and it takes the same [[term:latent-heat-of-vaporisation|latent heat]] as boiling would at that temperature.",
        he: "כן. זהו מעבר מנוזל לאדים על פני השטח של נוזל שנמצא מתחת לנקודת הרתיחה שלו, והוא קולט אותו [[term:latent-heat-of-vaporisation|חום כמוס]] שהרתיחה הייתה קולטת בטמפרטורה הזאת.",
      },
    },
  ],
  related: [
    "phase",
    "phase-diagram",
    "latent-heat",
    "critical-point",
    "triple-point",
    "supercooling",
    "order-parameter",
    "clausius-clapeyron-relation",
    "curie-temperature",
    "gibbs-free-energy",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Phase_transition",
      label: { en: "Phase transition: names, Ehrenfest's scheme, first-order and continuous kinds", he: "מעבר פאזה: שמות, השיטה של ארנפסט, מעברים מסדר ראשון ומעברים רציפים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_point_(thermodynamics)",
      label: { en: "The critical point: Cagniard de la Tour, Andrews and the values for water", he: "הנקודה הקריטית: קאניאר דה לה טור, אנדרוז והערכים למים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Phase_rule",
      label: { en: "Gibbs's phase rule and the paper of 1875 to 1878", he: "כלל הפאזות של גיבס והמאמר מ־1875 עד 1878" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Curie_temperature",
      label: { en: "The Curie temperature and Pierre Curie's work of 1895", he: "טמפרטורת קירי ועבודתו של פייר קירי מ־1895" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Phases_of_ice",
      label: { en: "The crystal forms of ice", he: "צורות הגביש של קרח" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Triple_point",
      label: { en: "Where ordinary ice, ice III and liquid water meet", he: "היכן נפגשים קרח רגיל, קרח III ומים נוזליים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Culture/Original_Writings_of_Joseph_Black_on_the_Melting_of_Ice",
      label: { en: "Joseph Black on the heat taken in by melting ice", he: "ג׳וזף בלק על החום שקרח נמס קולט" },
      publisher: "Chemistry LibreTexts",
    },
  ],
};
