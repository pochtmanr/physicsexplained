import type { TermArticle } from "./types";

export const conservationOfEnergy: TermArticle = {
  seo: {
    title: {
      en: "Conservation of Energy: Law, Formula and Examples",
      he: "חוק שימור האנרגיה: הסבר, נוסחה ודוגמאות",
    },
    description: {
      en: "Energy changes form but its total stays the same. See it balance in a bouncing ball, and learn why the law holds, who found it and what it does not say.",
      he: "אנרגיה מחליפה צורה, אבל הסכום שלה לא משתנה. ראו את המאזן בכדור קופץ, וגלו למה החוק נכון, מי מצא אותו ומה הוא לא אומר.",
    },
  },
  definition: [
    {
      en: "Conservation of energy is the law that the total energy of an isolated system never changes. Energy can move from one body to another or turn from one form into another, but none is ever created or destroyed.",
      he: "שימור האנרגיה הוא החוק שלפיו האנרגיה הכוללת של מערכת מבודדת לעולם אינה משתנה. אנרגיה יכולה לעבור מגוף לגוף או להפוך מצורה לצורה, אבל היא לא נוצרת ולא נעלמת.",
    },
    {
      en: "An *isolated* system is one that exchanges no energy with its surroundings. Inside it the forms can be [[term:kinetic-energy|kinetic]], gravitational, elastic, chemical, electrical, thermal, or the energy of light. Einstein added mass to the list: a body at rest has energy too, which is why [[term:mass-energy-equivalence|mass and energy]] share one account.",
      he: "מערכת *מבודדת* היא מערכת שלא מחליפה אנרגיה עם הסביבה. בתוכה האנרגיה יכולה להיות [[term:kinetic-energy|קינטית]], כבידתית, אלסטית, כימית, חשמלית, תרמית או אנרגיה של אור. איינשטיין הוסיף לרשימה את המסה: גם לגוף במנוחה יש אנרגיה, ולכן [[term:mass-energy-equivalence|מסה ואנרגיה]] נרשמות באותו חשבון.",
    },
    {
      en: "A ball in a bowl shows the simplest case. At the rim it has only [[term:potential-energy|potential energy]], the energy of height. At the bottom that has all become motion, and on the far side it is height again.",
      he: "כדור בתוך קערה מראה את המקרה הפשוט ביותר. בשפת הקערה יש לו רק [[term:potential-energy|אנרגיה פוטנציאלית]], אנרגיה של גובה. בתחתית כולה הפכה לתנועה, ובצד השני היא שוב גובה.",
    },
    {
      scene: "EnergyBowlScene",
      caption: {
        en: "Energy changes form in a bowl. The ball starts with 4.09 J of energy of height and trades it for motion and back, with none lost while friction is at 0. Add friction and a third share appears, heat, yet the bar stays full.",
        he: "האנרגיה מחליפה צורה בקערה. הכדור מתחיל עם 4.09 J של אנרגיית גובה וממיר אותה לתנועה ובחזרה, בלי לאבד דבר כל עוד החיכוך הוא 0. הוסיפו חיכוך ויופיע חלק שלישי, חום, אבל הפס יישאר מלא.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Following every joule", he: "לעקוב אחרי כל ג׳אול" },
      blocks: [
        {
          en: "The law works like bookkeeping. If a system is not isolated, its energy changes only by what crosses the boundary. A push that moves something transfers energy as [[term:work|work]], and a temperature difference transfers it as [[term:heat|heat]]. Count what went in and what came out, and the books must balance.",
          he: "החוק פועל כמו הנהלת חשבונות. אם המערכת אינה מבודדת, האנרגיה שלה משתנה רק לפי מה שחוצה את הגבול. דחיפה שמזיזה משהו מעבירה אנרגיה בצורת [[term:work|עבודה]], והפרש טמפרטורות מעביר אותה בצורת [[term:heat|חום]]. ספרו מה נכנס ומה יצא, והמאזן חייב להסתדר.",
        },
        {
          en: "Things that seem to lose energy have only passed it on. A sliding hockey puck stops because friction has warmed the ice and the puck. A skydiver at steady speed loses height without gaining speed, and the energy goes into stirring and warming the air. When dynamite explodes, chemical energy becomes heat, sound, light and the motion of gas.",
          he: "דברים שנראה כאילו הם מאבדים אנרגיה רק מעבירים אותה הלאה. דיסקית הוקי שמחליקה נעצרת כי החיכוך חימם את הקרח ואת הדיסקית. צנחן שנופל במהירות קבועה מאבד גובה בלי לצבור מהירות, והאנרגיה מערבלת את האוויר ומחממת אותו. כשדינמיט מתפוצץ, אנרגיה כימית הופכת לחום, לקול, לאור ולתנועה של גז.",
        },
        {
          en: "A bouncing ball makes this visible. Each bounce returns only part of the energy, so each peak is lower than the last. The missing part does not vanish. It ends up as warmth in the ball and the floor, with a little carried off as sound.",
          he: "כדור קופץ מראה את זה לעין. כל קפיצה מחזירה רק חלק מהאנרגיה, ולכן כל שיא נמוך מקודמו. החלק החסר לא נעלם. הוא הופך לחום בכדור וברצפה, ומעט ממנו יוצא כקול.",
        },
        {
          scene: "EnergyLedgerScene",
          caption: {
            en: "A bouncing ball and its energy ledger. Potential, kinetic and heat energy are stacked against time. Each bounce moves a step of energy into heat, and the top of the stack stays perfectly level until the ball lies still.",
            he: "כדור קופץ ומאזן האנרגיה שלו. האנרגיה הפוטנציאלית, הקינטית והחום מוצגים זה על גבי זה לאורך הזמן. כל קפיצה מעבירה עוד מדרגה של אנרגיה לחום, וראש הערימה נשאר ישר לגמרי עד שהכדור נח.",
          },
        },
      ],
    },
    {
      title: { en: "Why the law holds", he: "למה החוק נכון" },
      blocks: [
        {
          en: "For most of its history the law was a summary of experiments. In 1918 [[person:emmy-noether|Emmy Noether]] published a theorem that gave it a reason. Every [[term:continuous-symmetry|continuous symmetry]] of the laws of motion comes with a conserved quantity, and the symmetry behind energy is time. An experiment done today and the same experiment done tomorrow obey the same laws. From that alone it follows that something stays constant, and that something is energy.",
          he: "ברוב שנותיו היה החוק סיכום של ניסויים. ב־1918 פרסמה [[person:emmy-noether|אמי נתר]] משפט שנתן לו סיבה. לכל [[term:continuous-symmetry|סימטריה רציפה]] של חוקי התנועה מתאים גודל שנשמר, והסימטריה שמאחורי האנרגיה היא הזמן. ניסוי שנעשה היום ואותו ניסוי שייעשה מחר מצייתים לאותם חוקים. מזה בלבד נובע שמשהו נשאר קבוע, והמשהו הזה הוא האנרגיה.",
        },
        {
          en: "Physicists trust the law enough to predict new things from it. Around 1930 the electrons from beta decay seemed to carry away too little energy. Bohr was ready to give up exact conservation. Pauli proposed instead that an unseen particle took the rest. The neutrino was detected in 1956.",
          he: "הפיזיקאים סומכים על החוק עד כדי כך שהם מנבאים ממנו דברים חדשים. בסביבות 1930 נראה היה שהאלקטרונים מהתפרקות בטא נושאים מעט מדי אנרגיה. בוהר היה מוכן לוותר על שימור מדויק. פאולי הציע במקום זאת שחלקיק סמוי לוקח את היתרה. הנייטרינו התגלה ב־1956.",
        },
      ],
    },
    {
      title: { en: "What the law does not say", he: "מה החוק לא אומר" },
      blocks: [
        {
          en: "The law forbids [[term:perpetual-motion|perpetual motion]] machines of the first kind, which would give out more energy than they take in. Failed attempts were so common that in 1775 the Royal Academy of Sciences in Paris announced it would no longer examine them.",
          he: "החוק אוסר על מכונות [[term:perpetual-motion|תנועה נצחית]] מהסוג הראשון, שאמורות להפיק יותר אנרגיה ממה שהן מקבלות. הניסיונות הכושלים היו כה נפוצים, שב־1775 הודיעה האקדמיה המלכותית למדעים בפריז שלא תבדוק אותם עוד.",
        },
        {
          en: "It does not say that every process that balances will happen. A ball at rest on a warm floor could, by the ledger alone, gather that heat and leap up. It never does. That is the subject of the [[term:second-law-of-thermodynamics|second law of thermodynamics]]: energy tends to spread out, and spread-out energy is harder to use. So when people speak of *using up* energy, the amount is unchanged. What is used up is its ability to do work.",
          he: "החוק לא אומר שכל תהליך שהמאזן שלו תקין אכן יקרה. לפי המאזן בלבד, כדור שמונח על רצפה חמימה היה יכול לאסוף את החום הזה ולזנק למעלה. זה אף פעם לא קורה. בכך עוסק [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]: אנרגיה נוטה להתפזר, וקשה יותר לנצל אנרגיה מפוזרת. לכן כשמדברים על *בזבוז* אנרגיה, הכמות לא השתנתה. מה שהתבזבז הוא היכולת שלה לבצע עבודה.",
        },
        {
          en: "The law also needs a system whose surroundings do not change with time. For the expanding universe as a whole, general relativity gives no agreed way to define one total energy, so the question of whether that total is conserved has no simple answer.",
          he: "החוק גם דורש מערכת שהסביבה שלה לא משתנה עם הזמן. ליקום המתפשט כולו אין ביחסות הכללית דרך מוסכמת להגדיר אנרגיה כוללת אחת, ולכן לשאלה אם הסכום הזה נשמר אין תשובה פשוטה.",
        },
      ],
    },
    {
      title: { en: "How it was discovered", he: "איך גילו אותו" },
      blocks: [
        {
          en: "The idea took more than 150 years. In 1686 [[person:gottfried-wilhelm-leibniz|Leibniz]] argued that nature conserves mass times speed squared, which he called *vis viva*, living force. [[person:emilie-du-chatelet|Émilie du Châtelet]] defended his measure in 1740. One of the strongest pieces of evidence came from the Dutch physicist Willem 's Gravesande, who dropped brass balls into soft clay. Light and heavy balls made equal dents when their values of mass times speed squared were equal.",
          he: "הרעיון הבשיל במשך יותר מ־150 שנה. ב־1686 טען [[person:gottfried-wilhelm-leibniz|לייבניץ]] שהטבע שומר על המסה כפול ריבוע המהירות, גודל שהוא כינה *vis viva*, כוח חי. [[person:emilie-du-chatelet|אמילי דו שאטלה]] הגנה על המדד שלו ב־1740. אחת הראיות החזקות הגיעה מהפיזיקאי ההולנדי וילם ס׳חרבסנדה, שהפיל כדורי פליז לתוך חימר רך. כדורים קלים וכבדים השאירו שקעים שווים כשהמסה כפול ריבוע המהירות שלהם הייתה שווה.",
        },
        {
          en: "Heat was the missing entry. [[person:joseph-black|Joseph Black]] found in the early 1760s that melting ice takes in heat without getting warmer, but heat was then widely thought to be a substance. [[person:count-rumford|Count Rumford]], [[person:julius-von-mayer|Robert Mayer]] and [[person:james-prescott-joule|James Joule]] showed that work turns into heat, and Joule measured the rate of exchange. In 1847 [[person:hermann-von-helmholtz|Hermann von Helmholtz]] drew the pieces together into one law.",
          he: "החום היה השורה החסרה במאזן. [[person:joseph-black|ג׳וזף בלק]] גילה בתחילת שנות ה־60 של המאה ה־18 שקרח נמס קולט חום בלי להתחמם, אבל אז רווחה הדעה שחום הוא חומר. [[person:count-rumford|הרוזן רמפורד]], [[person:julius-von-mayer|רוברט מאייר]] ו[[person:james-prescott-joule|ג׳יימס ג׳אול]] הראו שעבודה הופכת לחום, וג׳אול מדד את שער ההמרה. ב־1847 חיבר [[person:hermann-von-helmholtz|הרמן פון הלמהולץ]] את החלקים לחוק אחד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_{\\text{total}} = \\text{const}",
      text: {
        en: "In an isolated system the sum of all forms of energy has the same value at every moment.",
        he: "במערכת מבודדת הסכום של כל צורות האנרגיה שווה בכל רגע.",
      },
    },
    {
      tex: "\\tfrac{1}{2}\\,m v^{2} + m g h = \\text{const}",
      text: {
        en: "With gravity alone at work, motion and height share a fixed total. Friction and air drag are left out, so a real ball falls a little short of this.",
        he: "כשרק הכובד פועל, התנועה והגובה חולקים סכום קבוע. החיכוך והתנגדות האוויר לא נכללים כאן, ולכן כדור אמיתי מגיע לקצת פחות מזה.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "energy-and-work",
      },
    },
    {
      tex: "v = \\sqrt{2 g h}",
      text: {
        en: "The speed after falling a height h from rest. The mass cancels, so a heavy ball and a light one arrive equally fast. A fall of 2 m gives 6.3 m/s.",
        he: "המהירות אחרי נפילה ממנוחה מגובה h. המסה מצטמצמת, ולכן כדור כבד וכדור קל מגיעים באותה מהירות. נפילה של 2 מ׳ נותנת 6.3 מ׳ לשנייה.",
      },
    },
    {
      tex: "\\Delta E = W + Q",
      text: {
        en: "For a system that is not isolated, the energy changes by the work done on it plus the heat that flows in. This is the first law of thermodynamics.",
        he: "במערכת שאינה מבודדת, האנרגיה משתנה לפי העבודה שנעשתה עליה ועוד החום שזרם אליה. זהו החוק הראשון של התרמודינמיקה.",
      },
    },
  ],
  table: {
    title: { en: "Energies from a molecule to the Sun", he: "אנרגיות, ממולקולה ועד השמש" },
    intro: {
      en: "One unit, the joule, covers them all. Lifting a small apple by one metre takes about one joule.",
      he: "יחידה אחת, הג׳אול, מתאימה לכולן. הרמה של תפוח קטן במטר אחד דורשת בערך ג׳אול אחד.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Energy", he: "אנרגיה" },
      { en: "Where the number comes from", he: "מאיפה המספר" },
    ],
    rows: [
      [
        { en: "Motion of one air molecule at 20 °C (average)", he: "תנועה של מולקולת אוויר אחת ב־20 °C (ממוצע)" },
        "6.1 × 10⁻²¹ J",
        { en: "³⁄₂ kT, with k from NIST", he: "³⁄₂ kT, עם k מ־NIST" },
      ],
      [
        { en: "One photon of green light, 555 nm", he: "פוטון אחד של אור ירוק, 555 nm" },
        "3.6 × 10⁻¹⁹ J",
        { en: "hc/λ, with h and c from NIST", he: "hc/λ, עם h ו־c מ־NIST" },
      ],
      [
        { en: "Fission of one uranium-235 nucleus", he: "ביקוע של גרעין אורניום־235 אחד" },
        "3.2 × 10⁻¹¹ J",
        { en: "About 200 MeV, standard nuclear data", he: "כ־200 MeV, נתונים גרעיניים מקובלים" },
      ],
      [
        { en: "One proton in the Large Hadron Collider", he: "פרוטון אחד במאיץ ההדרונים הגדול" },
        "1.1 × 10⁻⁶ J",
        { en: "6.8 TeV per proton, CERN", he: "6.8 TeV לפרוטון, CERN" },
      ],
      [{ en: "Lifting a 100 g apple by 1 m", he: "הרמת תפוח של 100 גרם במטר אחד" }, "0.98 J", { en: "mgh", he: "mgh" }],
      [
        { en: "One food calorie (1 kcal)", he: "קלוריה אחת במזון (1 קק״ל)" },
        "4.18 × 10³ J",
        { en: "NIST conversion table", he: "טבלת ההמרות של NIST" },
      ],
      [
        { en: "One kilowatt-hour of electricity", he: "קילוואט־שעה אחד של חשמל" },
        "3.6 × 10⁶ J",
        { en: "Exact, by definition", he: "מדויק, לפי ההגדרה" },
      ],
      [
        { en: "Burning one litre of petrol", he: "שרפה של ליטר בנזין" },
        { en: "About 3.4 × 10⁷ J", he: "כ־3.4 × 10⁷ J" },
        {
          en: "US Energy Information Administration, higher heating value",
          he: "מנהל המידע לאנרגיה של ארה״ב, ערך היסק עליון",
        },
      ],
      [
        { en: "Hiroshima bomb", he: "הפצצה על הירושימה" },
        { en: "About 6 × 10¹³ J", he: "כ־6 × 10¹³ J" },
        {
          en: "15 kilotons of TNT, give or take 20%, Los Alamos report LA-8819",
          he: "15 קילוטון TNT, פלוס מינוס 20%, דוח לוס אלמוס LA-8819",
        },
      ],
      [
        { en: "World primary energy use in 2023", he: "צריכת האנרגיה הראשונית בעולם ב־2023" },
        "6.2 × 10²⁰ J",
        { en: "Energy Institute, Statistical Review", he: "Energy Institute, Statistical Review" },
      ],
      [
        { en: "Sunlight sent out every second", he: "האור שהשמש פולטת בכל שנייה" },
        "3.8 × 10²⁶ J",
        { en: "NASA Sun Fact Sheet", he: "דף הנתונים של נאס״א על השמש" },
      ],
    ],
  },
  timeline: [
    {
      year: "1686",
      title: { en: "Leibniz counts speed squared", he: "לייבניץ סופר את ריבוע המהירות" },
      text: {
        en: "In a short paper against Descartes, Leibniz argues that the quantity nature conserves is mass times speed squared, not mass times speed.",
        he: "במאמר קצר נגד דקארט טוען לייבניץ שהגודל שהטבע שומר עליו הוא מסה כפול ריבוע המהירות, ולא מסה כפול מהירות.",
      },
    },
    {
      year: "1740",
      title: { en: "Du Châtelet takes his side", he: "דו שאטלה מתייצבת לצידו" },
      text: {
        en: "Her *Institutions de physique* defends living force in France and draws her into a public dispute with Jean-Jacques Dortous de Mairan.",
        he: "ספרה *Institutions de physique* מגן על הכוח החי בצרפת, ומכניס אותה לוויכוח פומבי עם ז׳אן־ז׳אק דורטו דה מראן.",
      },
    },
    {
      year: "1798",
      title: { en: "Rumford boils water with friction", he: "רמפורד מרתיח מים בעזרת חיכוך" },
      text: {
        en: "He reports on cannon boring at the Munich arsenal. A blunt borer turned by horses brings 8.5 kg of water to the boil in two and a half hours, and the supply of heat shows no sign of running out.",
        he: "הוא מדווח על קידוח תותחים במחסן הנשק של מינכן. מקדח קהה שסוסים מסובבים מרתיח 8.5 ק״ג מים בשעתיים וחצי, ואספקת החום לא מראה שום סימן שהיא נגמרת.",
      },
    },
    {
      year: "1842",
      title: { en: "Mayer states the equivalence", he: "מאייר מנסח את השקילות" },
      text: {
        en: "Robert Mayer publishes the claim that heat and work are the same thing in two forms, and works out an exchange rate from data on gases.",
        he: "רוברט מאייר מפרסם את הטענה שחום ועבודה הם אותו דבר בשתי צורות, ומחשב שער המרה מנתונים על גזים.",
      },
    },
    {
      year: "1843–1850",
      title: { en: "Joule measures the exchange rate", he: "ג׳אול מודד את שער ההמרה" },
      text: {
        en: "Joule turns work into heat by several routes. The most famous uses falling weights to drive a paddle wheel in water. His full account appears in 1850.",
        he: "ג׳אול הופך עבודה לחום בכמה דרכים. בניסוי המפורסם ביותר משקולות נופלות מסובבות גלגל כפות בתוך מים. הדיווח המלא שלו מתפרסם ב־1850.",
      },
    },
    {
      year: "1847",
      title: { en: "Helmholtz makes it a general law", he: "הלמהולץ הופך אותו לחוק כללי" },
      text: {
        en: "His essay *Über die Erhaltung der Kraft*, read in Berlin on 23 July, covers mechanics, heat, electricity and magnetism. A leading journal had turned it down, so he prints it as a pamphlet.",
        he: "מאמרו *Über die Erhaltung der Kraft*, שהוקרא בברלין ב־23 ביולי, מכסה מכניקה, חום, חשמל ומגנטיות. כתב עת מוביל דחה אותו, ולכן הוא מדפיס אותו כחוברת.",
      },
    },
    {
      year: "1918",
      title: { en: "Noether's theorem", he: "משפט נתר" },
      text: {
        en: "Emmy Noether links each conservation law to a symmetry. Energy belongs to the fact that the laws do not change with time.",
        he: "אמי נתר קושרת כל חוק שימור לסימטריה. האנרגיה שייכת לעובדה שהחוקים לא משתנים עם הזמן.",
      },
    },
    {
      year: "1930",
      title: { en: "Pauli saves the law", he: "פאולי מציל את החוק" },
      text: {
        en: "To balance the energy in beta decay, Pauli proposes a light, neutral, unseen particle. It is now called the neutrino.",
        he: "כדי לאזן את האנרגיה בהתפרקות בטא, פאולי מציע חלקיק קל, נייטרלי וסמוי. היום הוא נקרא נייטרינו.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the law of conservation of energy in simple terms?",
        he: "מהו חוק שימור האנרגיה במילים פשוטות?",
      },
      answer: {
        en: "Energy can change form or move around, but the total never changes. If some seems to be missing, it has gone somewhere else, usually into heat.",
        he: "אנרגיה יכולה להחליף צורה או לעבור ממקום למקום, אבל הסכום לעולם לא משתנה. אם נדמה שחלק ממנה חסר, הוא עבר למקום אחר, ובדרך כלל הפך לחום.",
      },
    },
    {
      question: {
        en: "If energy is conserved, why do we need to save it?",
        he: "אם האנרגיה נשמרת, למה צריך לחסוך בה?",
      },
      answer: {
        en: "Because useful energy becomes less useful. Burning fuel keeps every joule in existence but leaves most of it as lukewarm air, from which little work can be drawn.",
        he: "כי אנרגיה שימושית הופכת לפחות שימושית. בשרפת דלק כל ג׳אול ממשיך להתקיים, אבל רוב האנרגיה נשארת כאוויר פושר שאפשר להפיק ממנו מעט מאוד עבודה.",
      },
    },
    {
      question: {
        en: "Why does a bouncing ball stop if energy is conserved?",
        he: "למה כדור קופץ נעצר אם האנרגיה נשמרת?",
      },
      answer: {
        en: "Each bounce turns part of its energy into heat in the ball and the floor, with a little sound. When the ball lies still, all the energy it was dropped with has gone that way.",
        he: "כל קפיצה הופכת חלק מהאנרגיה שלו לחום בכדור וברצפה, ומעט ממנה לקול. כשהכדור נח, כל האנרגיה שאיתה הוא נפל כבר עברה לשם.",
      },
    },
    {
      question: { en: "Is mechanical energy always conserved?", he: "האם אנרגיה מכנית תמיד נשמרת?" },
      answer: {
        en: "No. Kinetic plus potential energy stays constant only when nothing such as friction or drag turns it into heat. The total, heat included, is what always stays constant.",
        he: "לא. האנרגיה הקינטית ועוד הפוטנציאלית נשארת קבועה רק כשחיכוך, התנגדות אוויר וכדומה לא הופכים אותה לחום. מה שתמיד נשאר קבוע הוא הסכום כולו, כולל החום.",
      },
    },
  ],
  related: [
    "first-law-of-thermodynamics",
    "kinetic-energy",
    "potential-energy",
    "work",
    "noethers-theorem",
    "mechanical-equivalent-of-heat",
    "second-law-of-thermodynamics",
    "perpetual-motion",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/hermann-helmholtz/",
      label: {
        en: "Helmholtz and the 1847 essay on the conservation of force",
        he: "הלמהולץ והמאמר מ־1847 על שימור הכוח",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://www.av8n.com/physics/refs/rumford-1798.html",
      label: {
        en: "Rumford's 1798 paper on heat from friction, full text",
        he: "המאמר של רמפורד מ־1798 על חום מחיכוך, הטקסט המלא",
      },
      publisher: "John Denker",
    },
    {
      url: "https://www.aps.org/apsnews/2015/06/joule-mechanical-equivalent-heat",
      label: { en: "Joule and the mechanical equivalent of heat", he: "ג׳אול והשקול המכני של החום" },
      publisher: "American Physical Society",
    },
    {
      url: "https://arxiv.org/abs/1902.01989",
      label: { en: "A Century of Noether's Theorem", he: "מאה שנה למשפט נתר" },
      publisher: "arXiv",
    },
    {
      url: "https://www.scientificamerican.com/article/is-the-universe-leaking-energy/",
      label: { en: "Is the Universe Leaking Energy?", he: "האם היקום מאבד אנרגיה?" },
      publisher: "Scientific American",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
      label: { en: "Sun Fact Sheet", he: "דף נתונים: השמש" },
      publisher: "NASA",
    },
  ],
};
