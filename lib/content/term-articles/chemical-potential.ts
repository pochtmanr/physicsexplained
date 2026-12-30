import type { TermArticle } from "./types";

const FREE = { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" } as const;

export const chemicalPotential: TermArticle = {
  seo: {
    title: { en: "Chemical Potential: Meaning, Formula and Examples", he: "פוטנציאל כימי: משמעות, נוסחה ודוגמאות" },
    description: { en: "Chemical potential decides where particles go, as temperature decides where heat goes. What it means, why it is negative for a gas, and worked values.", he: "הפוטנציאל הכימי קובע לאן הולכים חלקיקים, כמו שהטמפרטורה קובעת לאן הולך חום. מה הוא אומר, למה הוא שלילי בגז, וערכים מחושבים." },
  },
  definition: [
    { en: "The chemical potential is what decides which way particles move. They go from where it is high to where it is low, and stop when it is the same everywhere. It does for matter what [[term:temperature|temperature]] does for heat. The symbol is $\\mu$, and it is an energy for each particle.", he: "הפוטנציאל הכימי הוא מה שקובע לאיזה כיוון נעים חלקיקים. הם הולכים מהמקום שבו הוא גבוה למקום שבו הוא נמוך, ונעצרים כשהוא שווה בכל מקום. הוא עושה לחומר מה שה[[term:temperature|טמפרטורה]] עושה לחום. הסימן שלו הוא $\\mu$, והוא אנרגיה לכל חלקיק." },
    { en: "Put as a number, it is the change in the [[term:gibbs-free-energy|Gibbs free energy]] when one particle is added while temperature and pressure stay the same. If a particle leaves a place with a high $\\mu$ for one with a low $\\mu$, the total free energy falls. So that is what happens by itself.", he: "כמספר, הוא השינוי ב[[term:gibbs-free-energy|אנרגיה החופשית של גיבס]] כשמוסיפים חלקיק אחד, והטמפרטורה והלחץ נשארים קבועים. אם חלקיק עוזב מקום שבו $\\mu$ גבוה ועובר למקום שבו $\\mu$ נמוך, האנרגיה החופשית הכוללת יורדת. לכן זה מה שקורה מעצמו." },
    {
      scene: "MatterFlowScene",
      caption: { en: "Atoms pass between two vessels until the chemical potentials meet. All start in the first vessel. The second one can be raised, so that getting there costs energy. In the end the numbers in the two vessels differ, and the curves below show what has become equal: not the number, not the density, but the chemical potential.", he: "אטומים עוברים בין שני כלים עד שהפוטנציאלים הכימיים נפגשים. כולם מתחילים בכלי הראשון. אפשר להגביה את השני, כך שההגעה לשם עולה אנרגיה. בסוף המספרים בשני הכלים שונים, והעקומות שמתחת מראות מה כן נעשה שווה: לא המספר, לא הצפיפות, אלא הפוטנציאל הכימי." },
    },
    { en: "Two things raise the chemical potential in a place: crowding, and energy. Particles leave a crowded place, and they leave a place where their energy is high. When the two pull in opposite directions, $\\mu$ holds the balance.", he: "שני דברים מעלים את הפוטנציאל הכימי במקום מסוים: צפיפות ואנרגיה. חלקיקים עוזבים מקום צפוף, והם עוזבים מקום שבו האנרגיה שלהם גבוהה. כשהשתיים מושכות לכיוונים מנוגדים, $\\mu$ שוקל אותן זו מול זו." },
  ],
  sections: [
    {
      title: { en: "Why equal density is not the rule", he: "למה צפיפות שווה אינה הכלל" },
      blocks: [
        { en: "The smell of coffee spreads until it is equally strong all over the room. That looks like a law: matter moves from dense to thin. But the air around the Earth does not even out. It is dense at the ground and thin on a mountain, and it stays so.", he: "ריח של קפה מתפשט עד שהוא חזק באותה מידה בכל החדר. זה נראה כמו חוק: חומר נע מהצפוף לדליל. אבל האוויר שסביב כדור הארץ לא מתאזן כך. הוא צפוף ליד הקרקע ודליל על הר, והוא נשאר כזה." },
        { en: "Up there a molecule has more energy, because it has been lifted. To balance that, there must be less crowding. In still air at 300 K throughout, nitrogen would thin out to 37% of its density at a height of 9.1 km, and its chemical potential would be the same from the ground to the top.", he: "למעלה יש למולקולה יותר אנרגיה, כי הרימו אותה. כדי לאזן את זה צריכה להיות שם פחות צפיפות. באוויר שקט שכולו ב־⁦300 K⁩ החנקן היה מתדלדל ל־37% מהצפיפות שלו בגובה של ⁦9.1 km⁩, והפוטנציאל הכימי שלו היה זהה מהקרקע ועד למעלה." },
        { en: "Water vapour offers another case. A dish of water in a closed box stops losing water when the vapour above it has reached a certain density. The liquid is still more than ten thousand times as dense as the vapour. The molecules in the liquid hold on to each other, and this lowers their energy. The chemical potentials are equal, and nothing moves on balance any more.", he: "אדי מים מציעים מקרה נוסף. צלחת מים בתיבה סגורה מפסיקה לאבד מים כשהאדים שמעליה מגיעים לצפיפות מסוימת. הנוזל עדיין צפוף מהאדים ביותר מפי עשרת אלפים. המולקולות בנוזל נאחזות זו בזו, וזה מוריד את האנרגיה שלהן. הפוטנציאלים הכימיים שווים, ובסך הכול שום דבר כבר לא עובר." },
      ],
    },
    {
      title: { en: "The chemical potential of a gas", he: "הפוטנציאל הכימי של גז" },
      blocks: [
        { en: "For a gas of single atoms there is a short formula, $\\mu = k_BT\\ln(n\\lambda^3)$. Here $n$ is the number of atoms per unit volume and $\\lambda$ the [[term:thermal-de-broglie-wavelength|thermal wavelength]]. For argon at 298 K and 1 bar it gives $-0.41$ eV.", he: "לגז חד־אטומי יש נוסחה קצרה, $\\mu = k_BT\\ln(n\\lambda^3)$. כאן $n$ הוא מספר האטומים ליחידת נפח ו־$\\lambda$ הוא [[term:thermal-de-broglie-wavelength|אורך הגל התרמי]]. בארגון ב־⁦298 K⁩ וב־⁦1 bar⁩ היא נותנת ⁦$-0.41$ eV⁩." },
        {
          scene: "GasPotentialScene",
          caption: { en: "Chemical potential of helium, argon and xenon gas. Zero stands for an atom at rest with nothing around it. All curves lie below zero and fall with temperature. Pressure lifts them, but slowly: ten times the pressure adds only 0.06 eV at room temperature.", he: "הפוטנציאל הכימי של גז הליום, ארגון וקסנון. האפס הוא אטום במנוחה שאין סביבו דבר. כל העקומות נמצאות מתחת לאפס ויורדות עם הטמפרטורה. הלחץ מעלה אותן, אבל לאט: לחץ גבוה פי עשרה מוסיף רק ⁦0.06 eV⁩ בטמפרטורת החדר." },
        },
        {
          heading: { en: "Why is it negative?", he: "למה הוא שלילי?" },
        },
        { en: "It seems odd that adding an atom should *lower* something, although a moving atom brings energy with it. The reason is [[term:entropy|entropy]]. A new atom in a thin gas has an immense number of places and speeds to choose from, and the entropy goes up a great deal. In the free energy, entropy counts with a minus sign, and it wins.", he: "מוזר שתוספת של אטום אמורה *להוריד* משהו, אף שאטום שנע מביא איתו אנרגיה. הסיבה היא [[term:entropy|אנטרופיה]]. לאטום חדש בגז דליל יש מספר עצום של מקומות ומהירויות לבחור מהם, והאנטרופיה עולה מאוד. באנרגיה החופשית האנטרופיה נכנסת בסימן מינוס, והיא מנצחת." },
        { en: "One can also put it this way. Suppose an atom is added and the entropy must not change. Then the gas has to be cooled to make up for the new possibilities, and energy must be taken out. The amount taken out is the chemical potential.", he: "אפשר לומר זאת גם כך. נניח שמוסיפים אטום והאנטרופיה חייבת לא להשתנות. אז צריך לקרר את הגז כדי לקזז את האפשרויות החדשות, ולשם כך להוציא ממנו אנרגיה. הכמות שיוצאת היא הפוטנציאל הכימי." },
        { en: "The value depends on where energy is counted from, as with height. Only differences between two places matter, and for these the zero drops out.", he: "הערך תלוי במקום שממנו סופרים את האנרגיה, כמו בגובה. חשובים רק הפרשים בין שני מקומות, ומהם האפס נעלם." },
      ],
    },
    {
      title: { en: "Ice, salt and membranes", he: "קרח, מלח וממברנות" },
      blocks: [
        { en: "A water molecule at the surface of an ice cube can stay in the ice or go into the water. Below 0 °C the chemical potential is lower in ice, so ice grows. Above 0 °C it is lower in water, and ice melts. At 0 °C the two are equal and both stay.", he: "מולקולת מים על פני קוביית קרח יכולה להישאר בקרח או לעבור למים. מתחת ל־⁦0 °C⁩ הפוטנציאל הכימי נמוך יותר בקרח, ולכן הקרח גדל. מעל ⁦0 °C⁩ הוא נמוך יותר במים, והקרח נמס. ב־⁦0 °C⁩ השניים שווים, ושניהם נשארים." },
        {
          scene: "GibbsCrossingScene",
          caption: { en: "Ice and water, and the temperature at which they are in balance. The curves are the free energy of one mole, which for a pure substance is the chemical potential of a mole of molecules. Dissolve something in the water and its curve sinks, so that the crossing moves to a lower temperature.", he: "קרח ומים, והטמפרטורה שבה הם בשיווי משקל. העקומות הן האנרגיה החופשית של מול אחד, ובחומר טהור זה הפוטנציאל הכימי של מול מולקולות. המסו משהו במים, והעקומה שלהם שוקעת, כך שנקודת החיתוך עוברת לטמפרטורה נמוכה יותר." },
        },
        { en: "Salt works on the water, not on the ice. Dissolved particles make room for more ways to mix, and the chemical potential of the water falls by about $k_BT$ times their share. The ice, which stays pure, now has the higher one, and it melts although the thermometer is below zero.", he: "המלח פועל על המים, לא על הקרח. חלקיקים מומסים פותחים עוד דרכים להתערבב, והפוטנציאל הכימי של המים יורד בערך ב־$k_BT$ כפול החלק שלהם. עכשיו הפוטנציאל של הקרח, שנשאר טהור, הוא הגבוה יותר, והוא נמס אף שמד־החום מראה פחות מאפס." },
        { en: "The same drop pulls fresh water through a membrane into salt water, which is called osmosis. It goes on until the pressure on the salty side has risen enough to bring its chemical potential back up. The [[/thermodynamics/free-energies-and-maxwells-demon|topic on free energies]] calculates the freezing point.", he: "אותה ירידה מושכת מים מתוקים דרך ממברנה אל מי מלח, וזו האוסמוזה. היא נמשכת עד שהלחץ בצד המלוח עולה מספיק כדי להחזיר את הפוטנציאל הכימי שלו למעלה. [[/thermodynamics/free-energies-and-maxwells-demon|העמוד על אנרגיות חופשיות]] מחשב את נקודת הקיפאון." },
      ],
    },
    {
      title: { en: "Electrons and voltage", he: "אלקטרונים ומתח" },
      blocks: [
        { en: "Charged particles feel the electric potential too, and its energy belongs into $\\mu$ in the same way as the energy of height. Some call the sum *electrochemical potential* and keep the word chemical for the part without the voltage. It pays to check which is meant.", he: "חלקיקים טעונים מרגישים גם את הפוטנציאל החשמלי, והאנרגיה שלו נכנסת ל־$\\mu$ בדיוק כמו האנרגיה של הגובה. יש שקוראים לסכום *פוטנציאל אלקטרוכימי* ושומרים את המילה כימי לחלק שבלי המתח. כדאי לבדוק למה מתכוונים." },
        { en: "For the electrons in a solid, the full $\\mu$ is known as the *Fermi level*. Join two different metals and electrons cross over until their Fermi levels agree. A voltmeter reads the difference between the Fermi levels of its two contacts, divided by the charge of the electron. So a 1.5 V battery is a device that keeps the chemical potential of electrons 1.5 eV higher at one end than at the other.", he: "באלקטרונים של מוצק ה־$\\mu$ המלא ידוע בשם *רמת פרמי*. חברו שתי מתכות שונות, ואלקטרונים יעברו מאחת לאחרת עד שרמות פרמי שלהן ישתוו. מד מתח קורא את ההפרש בין רמות פרמי של שני המגעים שלו, חלקי המטען של האלקטרון. לכן סוללה של ⁦1.5 V⁩ היא התקן ששומר על הפוטנציאל הכימי של האלקטרונים גבוה ב־⁦1.5 eV⁩ בקצה אחד לעומת האחר." },
        { en: "The chemical potential also stands in the [[term:fermi-dirac-distribution|Fermi–Dirac distribution]]. There it marks the energy at which a state is filled half of the time. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] shows where that law comes from.", he: "הפוטנציאל הכימי מופיע גם ב[[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]]. שם הוא מסמן את האנרגיה שבה מצב מלא חצי מהזמן. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] מראה מאין בא החוק הזה." },
        { en: "Light in an oven is the opposite extreme. Photons are made and absorbed at will, so no price can be put on one more. Their chemical potential is zero.", he: "אור בתנור הוא הקיצוניות האחרת. פוטונים נוצרים ונבלעים באופן חופשי, ולכן אי אפשר לקבוע מחיר לעוד אחד. הפוטנציאל הכימי שלהם הוא אפס." },
      ],
    },
    {
      title: { en: "A name that came later", he: "שם שהגיע מאוחר יותר" },
      blocks: [
        { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] introduced the quantity in his long paper on the equilibrium of substances, published in parts from 1875 to 1878. He called it simply the *potential*. [[person:james-clerk-maxwell|James Clerk Maxwell]], one of the first to see its worth, described it as \"the intensity with which it tends to expel that substance from its mass\".", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] הציג את הגודל במאמר הארוך שלו על שיווי המשקל של חומרים, שפורסם בחלקים מ־1875 עד 1878. הוא קרא לו פשוט *פוטנציאל*. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]], מהראשונים שהבינו את ערכו, תיאר אותו כ״עוצמה שבה הוא נוטה לדחוק את החומר ההוא מתוך המסה שלו״." },
        { en: "The word *chemical* seems to come from Wilder Bancroft, a chemist at Cornell University. He used it in letters to Gibbs in 1899, to keep it apart from the electric potential. A few months later he complained that \"the chemical potential is still a mere phrase to everyone\". Gibbs accepted the new name.", he: "המילה *כימי* באה כנראה מווילדר בנקרופט, כימאי באוניברסיטת קורנל. הוא השתמש בה במכתבים לגיבס ב־1899, כדי להבדיל אותו מהפוטנציאל החשמלי. כמה חודשים אחר כך התלונן ש״הפוטנציאל הכימי הוא עדיין צירוף מילים ריק בעיני כולם״. גיבס קיבל את השם החדש." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mu = \\left(\\frac{\\partial G}{\\partial N}\\right)_{T,P} = \\left(\\frac{\\partial F}{\\partial N}\\right)_{T,V}",
      text: { en: "The change in free energy for each particle added: Gibbs's G at fixed temperature and pressure, Helmholtz's F at fixed temperature and volume.", he: "השינוי באנרגיה החופשית לכל חלקיק שנוסף: G של גיבס בטמפרטורה ובלחץ קבועים, F של הלמהולץ בטמפרטורה ובנפח קבועים." },
      topic: FREE,
    },
    {
      tex: "dU = T\\,dS - P\\,dV + \\mu\\,dN",
      text: { en: "The energy of a system that can gain and lose particles. U is the energy, S the entropy, P the pressure and V the volume.", he: "האנרגיה של מערכת שיכולה לקבל ולאבד חלקיקים. U היא האנרגיה, S האנטרופיה, P הלחץ ו־V הנפח." },
      topic: FREE,
    },
    {
      tex: "\\mu_A = \\mu_B",
      text: { en: "The condition for balance between two places that can exchange particles, at the same temperature.", he: "התנאי לשיווי משקל בין שני מקומות שיכולים להחליף חלקיקים, באותה טמפרטורה." },
      topic: FREE,
    },
    {
      tex: "\\mu = k_BT\\ln(n\\lambda^3)",
      text: { en: "An ideal gas of single atoms, n per unit volume. λ is the thermal wavelength.", he: "גז אידאלי של אטומים בודדים, ⁦n⁩ ליחידת נפח. λ הוא אורך הגל התרמי." },
      topic: FREE,
    },
    {
      tex: "\\mu_2 - \\mu_1 = k_BT\\ln\\frac{P_2}{P_1}",
      text: { en: "What a change of pressure does to an ideal gas at a fixed temperature.", he: "מה ששינוי בלחץ עושה לגז אידאלי בטמפרטורה קבועה." },
      topic: FREE,
    },
    {
      tex: "\\Delta\\mu = -k_BT\\,x",
      text: { en: "The drop for a liquid in which a little of something is dissolved. x is the share of the dissolved particles among all particles.", he: "הירידה בנוזל שמומס בו מעט ממשהו. ⁦x⁩ הוא חלקם של החלקיקים המומסים מכל החלקיקים." },
      topic: FREE,
    },
  ],
  table: {
    title: { en: "Chemical potential of some gases", he: "הפוטנציאל הכימי של כמה גזים" },
    intro: { en: "Calculated for ideal gases of single atoms. Zero is an atom at rest with nothing around it. Multiply by 96.5 to get kilojoules per mole.", he: "מחושב לגזים אידאליים חד־אטומיים. האפס הוא אטום במנוחה שאין סביבו דבר. כפלו ב־96.5 כדי לקבל קילוג׳אול למול." },
    header: [{ en: "Gas", he: "גז" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Pressure", he: "לחץ" }, { en: "µ (eV)", he: "µ (⁦eV⁩)" }],
    rows: [
      [{ en: "Argon", he: "ארגון" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "−0.414", he: "⁦−0.414⁩" }],
      [{ en: "Argon", he: "ארגון" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "10 bar", he: "⁦10 bar⁩" }, { en: "−0.355", he: "⁦−0.355⁩" }],
      [{ en: "Argon", he: "ארגון" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "0.001 bar", he: "⁦0.001 bar⁩" }, { en: "−0.591", he: "⁦−0.591⁩" }],
      [{ en: "Argon", he: "ארגון" }, { en: "600 K", he: "⁦600 K⁩" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "−0.924", he: "⁦−0.924⁩" }],
      [{ en: "Helium", he: "הליום" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "−0.325", he: "⁦−0.325⁩" }],
      [{ en: "Xenon", he: "קסנון" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "−0.460", he: "⁦−0.460⁩" }],
    ],
  },
  timeline: [
    {
      year: "1875–1878",
      title: { en: "Gibbs's potential", he: "הפוטנציאל של גיבס" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] defines the quantity and shows that in equilibrium it must be the same throughout for every substance that can move about.", he: "[[person:josiah-willard-gibbs|גיבס]] מגדיר את הגודל ומראה שבשיווי משקל הוא חייב להיות שווה בכל מקום, לכל חומר שיכול לנוע ממקום למקום." },
    },
    {
      year: "1876",
      title: { en: "Maxwell explains it", he: "מקסוול מסביר אותו" },
      text: { en: "[[person:james-clerk-maxwell|Maxwell]] presents the idea to British chemists as the strength with which a mixture tends to push a substance out.", he: "[[person:james-clerk-maxwell|מקסוול]] מציג את הרעיון לכימאים בריטים כעוצמה שבה תערובת נוטה לדחוק חומר החוצה." },
    },
    {
      year: "1899",
      title: { en: "It becomes chemical", he: "הוא נעשה כימי" },
      text: { en: "Wilder Bancroft writes \"chemical potential\" in a letter to Gibbs, the earliest use that has been found.", he: "וילדר בנקרופט כותב ״פוטנציאל כימי״ במכתב לגיבס, השימוש המוקדם ביותר שנמצא." },
    },
    {
      year: "1926",
      title: { en: "Electrons", he: "אלקטרונים" },
      text: { en: "Enrico Fermi and Paul Dirac find the law for particles that exclude each other. The chemical potential of electrons in a solid now carries Fermi's name: the Fermi level.", he: "אנריקו פרמי ופול דיראק מוצאים את החוק לחלקיקים שמוציאים זה את זה. הפוטנציאל הכימי של אלקטרונים במוצק נושא היום את שמו של פרמי: רמת פרמי." },
    },
  ],
  questions: [
    {
      question: { en: "What is chemical potential in simple terms?", he: "מהו פוטנציאל כימי, במילים פשוטות?" },
      answer: { en: "A measure of how strongly particles tend to leave a place. They move from high chemical potential to low until it is the same everywhere.", he: "מידה לחוזק הנטייה של חלקיקים לעזוב מקום. הם נעים מפוטנציאל כימי גבוה לנמוך, עד שהוא שווה בכל מקום." },
    },
    {
      question: { en: "What is the unit of chemical potential?", he: "מה היחידה של פוטנציאל כימי?" },
      answer: { en: "Energy per particle, in joules or electronvolts. Chemists use energy per mole, in J/mol or kJ/mol. 1 eV per particle is 96.5 kJ/mol.", he: "אנרגיה לחלקיק, בג׳אולים או באלקטרון־וולטים. כימאים משתמשים באנרגיה למול, ב־⁦J/mol⁩ או ב־⁦kJ/mol⁩. ‏⁦1 eV⁩ לחלקיק הוא ⁦96.5 kJ/mol⁩." },
    },
    {
      question: { en: "Can the chemical potential be negative?", he: "האם הפוטנציאל הכימי יכול להיות שלילי?" },
      answer: { en: "Yes. For a thin gas it always is, if energy is counted from an atom at rest. Each added atom raises the entropy so much that the free energy falls.", he: "כן. בגז דליל הוא תמיד שלילי, אם סופרים את האנרגיה מאטום במנוחה. כל אטום שנוסף מעלה את האנטרופיה כל כך שהאנרגיה החופשית יורדת." },
    },
    {
      question: { en: "Is chemical potential the same as concentration?", he: "האם פוטנציאל כימי זהה לריכוז?" },
      answer: { en: "No. A higher concentration raises it, but the energy of the particles counts too. Water and its vapour have equal chemical potentials and very different densities.", he: "לא. ריכוז גבוה יותר מעלה אותו, אבל גם האנרגיה של החלקיקים נחשבת. למים ולאדים שלהם יש פוטנציאלים כימיים שווים וצפיפויות שונות מאוד." },
    },
    {
      question: { en: "What is the difference between chemical potential and Gibbs free energy?", he: "מה ההבדל בין פוטנציאל כימי לאנרגיה החופשית של גיבס?" },
      answer: { en: "The [[term:gibbs-free-energy|Gibbs free energy]] belongs to the whole sample, the chemical potential to one particle or one mole of one substance in it. For a pure substance $\\mu = G/N$.", he: "[[term:gibbs-free-energy|האנרגיה החופשית של גיבס]] שייכת לדגימה כולה, והפוטנציאל הכימי לחלקיק אחד או למול אחד של חומר אחד בה. בחומר טהור $\\mu = G/N$." },
    },
  ],
  related: ["gibbs-free-energy", "helmholtz-free-energy", "grand-canonical-ensemble", "thermal-de-broglie-wavelength", "diffusion", "fermi-dirac-distribution", "phase-transition", "entropy", "thermal-equilibrium"],
  links: [
    { url: "https://facultystaff.richmond.edu/~olipan/The%20elusive%20chemical%20potential.pdf", label: { en: "Baierlein, The elusive chemical potential, American Journal of Physics 69, 423 (2001)", he: "ביירליין, הפוטנציאל הכימי החמקמק, ⁦American Journal of Physics 69, 423⁩ (2001), באנגלית" }, publisher: "University of Richmond" },
    { url: "https://archive.org/stream/Onequilibriumhe00Gibb/Onequilibriumhe00Gibb_djvu.txt", label: { en: "Gibbs, On the Equilibrium of Heterogeneous Substances (1875–1878)", he: "גיבס, על שיווי המשקל של חומרים הטרוגניים (1875–1878), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Chemical_potential", label: { en: "Chemical potential", he: "פוטנציאל כימי, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Fermi_level", label: { en: "Fermi level, and what a voltmeter measures", he: "רמת פרמי, ומה מודד מד מתח, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Barometric_formula", label: { en: "How air thins out with height", he: "איך האוויר מתדלדל עם הגובה, באנגלית" }, publisher: "Wikipedia" },
  ],
};
