import type { TermArticle } from "./types";

export const isentropicProcess: TermArticle = {
  seo: {
    title: { en: "Isentropic vs Adiabatic Process: Meaning and Formulas", he: "תהליך איזנטרופי מול אדיאבטי: משמעות ונוסחאות" },
    description: {
      en: "In an isentropic process entropy stays the same. That takes no heat and no friction. See why adiabatic alone is not enough, with formulas and turbines.",
      he: "בתהליך איזנטרופי האנטרופיה אינה משתנה. לשם כך לא צריכים להיות בו חום וחיכוך. ראו למה אדיאבטי לבדו לא מספיק, עם נוסחאות וטורבינות.",
    },
  },
  definition: [
    {
      en: "An isentropic process is a change in which the [[term:entropy|entropy]] stays the same from start to finish. For a closed amount of gas this usually means two things at once: no [[term:heat|heat]] goes in or out, and nothing inside is wasted by [[term:friction|friction]] or turbulence.",
      he: "תהליך איזנטרופי הוא שינוי שבו [[term:entropy|האנטרופיה]] נשארת זהה מההתחלה ועד הסוף. בכמות סגורה של גז זה בדרך כלל אומר שני דברים בבת אחת: [[term:heat|חום]] לא נכנס ולא יוצא, ושום דבר בפנים לא מתבזבז ב[[term:friction|חיכוך]] או במערבולות.",
    },
    {
      en: "The first condition alone makes a process [[term:adiabatic-process|adiabatic]]. The second makes it [[term:reversible-process|reversible]]. A process that is both is isentropic. An adiabatic process that is not reversible makes entropy inside itself, although no heat has entered.",
      he: "התנאי הראשון לבדו עושה את התהליך [[term:adiabatic-process|אדיאבטי]]. השני עושה אותו [[term:reversible-process|הפיך]]. תהליך שהוא גם וגם הוא איזנטרופי. תהליך אדיאבטי שאינו הפיך יוצר אנטרופיה בתוך עצמו, אף ששום חום לא נכנס.",
    },
    {
      scene: "RubbingPistonScene",
      caption: {
        en: "A gas expands without heat behind a piston that may rub. Every setting is adiabatic. Only the one without rubbing keeps the entropy as it was. The more the piston rubs, the warmer the gas ends and the more entropy it has.",
        he: "גז מתפשט בלי חום מאחורי בוכנה שאולי משתפשפת. כל מצב שתקבעו הוא אדיאבטי. רק במצב בלי שפשוף האנטרופיה נשארת כפי שהייתה. ככל שהבוכנה משתפשפת יותר, הגז חם יותר בסוף ויש לו יותר אנטרופיה.",
      },
    },
    {
      en: "One mole of air at 300 K that doubles its volume behind a perfect piston cools to 227 K and delivers 1510 J. If half of its push is lost to rubbing, it ends at 261 K and delivers 807 J. No heat crossed the wall in either case, but the second time the entropy has grown by 2.88 J/K.",
      he: "מול אחד של אוויר ב־⁦300 K⁩ שמכפיל את נפחו מאחורי בוכנה מושלמת מתקרר ל־⁦227 K⁩ ומספק ⁦1510 J⁩. אם חצי מהדחיפה שלו הולך לאיבוד בשפשוף, הוא מסיים ב־⁦261 K⁩ ומספק ⁦807 J⁩. בשני המקרים שום חום לא חצה את הדופן, אבל בפעם השנייה האנטרופיה גדלה ב־⁦2.88 J/K⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Why adiabatic is not enough", he: "למה אדיאבטי לא מספיק" },
      blocks: [
        {
          en: "Entropy can change in two ways. Heat carries it across the boundary, and irreversible events make it on the spot. Insulation stops the first way only. Friction, a gas rushing into an empty space, a shock wave or the mixing of warm and cool gas all make entropy behind the best insulation.",
          he: "אנטרופיה יכולה להשתנות בשתי דרכים. חום נושא אותה דרך הגבול, ואירועים בלתי הפיכים יוצרים אותה במקום. בידוד עוצר רק את הדרך הראשונה. חיכוך, גז שפורץ לחלל ריק, גל הלם או ערבוב של גז חם וגז קר יוצרים כולם אנטרופיה גם מאחורי הבידוד הטוב ביותר.",
        },
        {
          en: "The clearest case is [[term:free-expansion|free expansion]]. A gas bursts into an empty flask, no heat is exchanged, and no work is done. The process is adiabatic, yet the entropy of a mole that doubles its volume grows by 5.76 J/K. Set the figure to 0 % and it ends in the same state.",
          he: "המקרה הברור ביותר הוא [[term:free-expansion|התפשטות חופשית]]. גז פורץ לכלי ריק, אין חילופי חום ולא נעשית עבודה. התהליך אדיאבטי, ובכל זאת האנטרופיה של מול שמכפיל את נפחו גדלה ב־⁦5.76 J/K⁩. קבעו את האיור ל־⁦0 %⁩ והוא מסתיים באותו מצב.",
        },
        {
          en: "Entropy made inside can never be negative, so an adiabatic process can keep the entropy or raise it, but not lower it. That is the [[term:second-law-of-thermodynamics|second law]] for an insulated system. The isentropic process is the limit in which nothing is made.",
          he: "האנטרופיה שנוצרה בפנים לא יכולה להיות שלילית, ולכן תהליך אדיאבטי יכול לשמור על האנטרופיה או להעלות אותה, אבל לא להוריד אותה. זהו [[term:second-law-of-thermodynamics|החוק השני]] למערכת מבודדת. התהליך האיזנטרופי הוא המקרה הגבולי שבו לא נוצר דבר.",
        },
        {
          en: "The names can also part company the other way. A piston that rubs, in a cylinder that gives away just enough heat, may leave the entropy of the gas unchanged. That process is isentropic by the letter and not adiabatic. In practice the word is nearly always used for the adiabatic, reversible case.",
          he: "השמות יכולים להיפרד גם בכיוון האחר. בוכנה שמשתפשפת, בגליל שמוסר בדיוק מספיק חום, יכולה להשאיר את האנטרופיה של הגז בלי שינוי. תהליך כזה הוא איזנטרופי לפי הגדרת המילה, ואינו אדיאבטי. במעשה משתמשים במילה כמעט תמיד למקרה האדיאבטי וההפיך.",
        },
      ],
    },
    {
      title: { en: "Measuring real machines against it", he: "מודדים מולו מכונות אמיתיות" },
      blocks: [
        {
          en: "Steam and air pass through a turbine or a compressor so fast that little heat escapes. The perfect machine is therefore an isentropic one. On a graph of [[term:temperature|temperature]] against entropy it moves straight up or down. A real machine leans towards larger entropy.",
          he: "קיטור ואוויר עוברים בטורבינה או במדחס מהר כל כך שמעט חום בורח. לכן המכונה המושלמת היא איזנטרופית. בגרף של [[term:temperature|טמפרטורה]] מול אנטרופיה היא נעה ישר מעלה או מטה. מכונה אמיתית נוטה אל אנטרופיה גדולה יותר.",
        },
        {
          scene: "IsentropicEfficiencyScene",
          caption: {
            en: "A perfect and a real turbine on a graph of temperature against entropy. Both take air from the same high pressure to the same low one. The perfect one follows the vertical line. The real one ends hotter, with more entropy and less work.",
            he: "טורבינה מושלמת ואמיתית בגרף של טמפרטורה מול אנטרופיה. שתיהן לוקחות אוויר מאותו לחץ גבוה לאותו לחץ נמוך. המושלמת עוקבת אחרי הקו האנכי. האמיתית מסיימת חמה יותר, עם יותר אנטרופיה ופחות עבודה.",
          },
        },
        {
          en: "Engineers call the ratio of the two works the *isentropic efficiency*. A turbine at 85 % takes 494 kJ from a kilogram of air where a perfect one would take 581 kJ. For steam turbines the figure ranges from about 20 % for some small ones to about 90 %. It is not the [[term:efficiency|efficiency]] of the whole engine: even a perfect turbine sits in a cycle that has to throw heat away.",
          he: "ליחס בין שתי העבודות מהנדסים קוראים *נצילות איזנטרופית*. טורבינה ב־⁦85 %⁩ מפיקה ⁦494 kJ⁩ מקילוגרם אוויר, כשטורבינה מושלמת הייתה מפיקה ⁦581 kJ⁩. בטורבינות קיטור המספר נע בין כ־⁦20 %⁩ בכמה קטנות לכ־⁦90 %⁩. זו אינה [[term:efficiency|הנצילות]] של המנוע כולו: גם טורבינה מושלמת נמצאת בתוך מחזור שחייב לזרוק חום.",
        },
      ],
    },
    {
      title: { en: "Where it is a good approximation", he: "איפה זה קירוב טוב" },
      blocks: [
        {
          en: "A process comes close to isentropic when it is too quick for heat to leak and still gentle enough for the gas to keep up. In a sound wave the air is squeezed and released hundreds of times a second, by tiny amounts, and both conditions hold very well. The flow through a smooth nozzle is another good case.",
          he: "תהליך קרוב לאיזנטרופי כשהוא מהיר מכדי שחום ידלוף, ועדיין עדין מספיק כדי שהגז יספיק לעקוב. בגל קול האוויר נדחס ומשתחרר מאות פעמים בשנייה, בשיעורים זעירים, ושני התנאים מתקיימים היטב. הזרימה בנחיר חלק היא עוד מקרה טוב.",
        },
        {
          en: "In ideal engine cycles it is the standard assumption. The [[term:carnot-cycle|Carnot]], [[term:otto-cycle|Otto]] and [[term:diesel-cycle|Diesel]] cycles each have an isentropic compression and an isentropic expansion, and in the [[term:rankine-cycle|Rankine cycle]] the pump and the turbine are isentropic. Our page on [[/thermodynamics/entropy-and-the-clausius-inequality|entropy as heat over temperature]] explains where the rule for entropy comes from.",
          he: "במחזורי מנוע אידאליים זו ההנחה המקובלת. ב[[term:carnot-cycle|מחזור קרנו]], ב[[term:otto-cycle|מחזור אוטו]] וב[[term:diesel-cycle|מחזור דיזל]] יש דחיסה איזנטרופית אחת והתפשטות איזנטרופית אחת, וב[[term:rankine-cycle|מחזור רנקין]] המשאבה והטורבינה איזנטרופיות. העמוד שלנו על [[/thermodynamics/entropy-and-the-clausius-inequality|אנטרופיה כחום חלקי טמפרטורה]] מסביר מאיפה בא הכלל לאנטרופיה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S = 0",
      text: {
        en: "The definition. It follows from zero heat only if the process is reversible as well.",
        he: "ההגדרה. היא נובעת מאפס חום רק אם התהליך גם הפיך.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "dS = \\frac{\\delta Q_{\\text{rev}}}{T} = 0",
      text: {
        en: "In a reversible process the change of entropy is the heat divided by the temperature. No heat then means no change.",
        he: "בתהליך הפיך השינוי באנטרופיה הוא החום חלקי הטמפרטורה. לכן בלי חום אין שינוי.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "p\\,V^{\\gamma} = \\text{const}, \\qquad T\\,V^{\\gamma-1} = \\text{const}",
      text: {
        en: "Pressure, volume and temperature of an ideal gas with constant heat capacities. These well-known adiabatic formulas hold only in the isentropic case.",
        he: "הלחץ, הנפח והטמפרטורה של גז אידאלי עם קיבולי חום קבועים. הנוסחאות האדיאבטיות המוכרות האלה נכונות רק במקרה האיזנטרופי.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "\\frac{T_2}{T_1} = \\left(\\frac{p_2}{p_1}\\right)^{(\\gamma-1)/\\gamma}",
      text: {
        en: "The form used for turbines, compressors and nozzles, where the pressures are known. For air γ = 1.4 and the exponent is 0.286. T is in kelvin.",
        he: "הצורה שמשתמשים בה לטורבינות, למדחסים ולנחירים, כשהלחצים ידועים. באוויר ⁦γ = 1.4⁩ והמעריך הוא 0.286. ⁦T⁩ בקלווין.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "\\eta_{\\text{turbine}} = \\frac{T_1 - T_2}{T_1 - T_{2s}}, \\qquad \\eta_{\\text{compressor}} = \\frac{T_{2s} - T_1}{T_2 - T_1}",
      text: {
        en: "Isentropic efficiency for a gas with a constant specific heat. T₂ₛ is the temperature a perfect machine would give.",
        he: "נצילות איזנטרופית לגז עם חום סגולי קבוע. ⁦T₂ₛ⁩ היא הטמפרטורה שמכונה מושלמת הייתה נותנת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
  ],
  table: {
    title: { en: "Adiabatic, isentropic or neither", he: "אדיאבטי, איזנטרופי או אף אחד מהם" },
    intro: { en: "One mole of ideal gas that starts at 300 K, unless something else is said.", he: "מול אחד של גז אידאלי שמתחיל ב־⁦300 K⁩, אלא אם נאמר אחרת." },
    header: [
      { en: "What happens", he: "מה קורה" },
      { en: "Heat", he: "חום" },
      { en: "Change of entropy", he: "השינוי באנטרופיה" },
      { en: "Isentropic?", he: "איזנטרופי?" },
    ],
    rows: [
      [
        { en: "Doubles its volume slowly, insulated, no rubbing", he: "מכפיל את נפחו לאט, מבודד, בלי שפשוף" },
        "0 J",
        "0 J/K",
        { en: "yes", he: "כן" },
      ],
      [
        { en: "The same, with half of the push lost to rubbing (air)", he: "אותו דבר, כשחצי מהדחיפה אובד בשפשוף (אוויר)" },
        "0 J",
        "+2.88 J/K",
        { en: "no", he: "לא" },
      ],
      [
        { en: "Bursts into an empty vessel of equal size", he: "פורץ לכלי ריק באותו גודל" },
        "0 J",
        "+5.76 J/K",
        { en: "no", he: "לא" },
      ],
      [
        { en: "Doubles its volume slowly at 300 K", he: "מכפיל את נפחו לאט ב־⁦300 K⁩" },
        { en: "1729 J in", he: "⁦1729 J⁩ נכנסים" },
        "+5.76 J/K",
        { en: "no", he: "לא" },
      ],
      [
        { en: "Halves its volume slowly at 300 K", he: "מקטין את נפחו לחצי לאט ב־⁦300 K⁩" },
        { en: "1729 J out", he: "⁦1729 J⁩ יוצאים" },
        "−5.76 J/K",
        { en: "no", he: "לא" },
      ],
      [
        { en: "Air in a sound wave", he: "אוויר בגל קול" },
        { en: "almost none", he: "כמעט אפס" },
        { en: "almost none", he: "כמעט אפס" },
        { en: "very nearly", he: "כמעט לגמרי" },
      ],
      [
        { en: "1 kg of air through a turbine of 85 %, from 1200 K at 10:1", he: "⁦1 kg⁩ של אוויר דרך טורבינה של ⁦85 %⁩, מ־⁦1200 K⁩ ב־⁦10:1⁩" },
        "0 J",
        "+131 J/K",
        { en: "no", he: "לא" },
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Steps without heat", he: "שלבים בלי חום" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] lets the air in his ideal engine expand and contract out of contact with any body. These are isentropic steps, decades before there is a word for entropy.",
        he: "[[person:sadi-carnot|סאדי קרנו]] נותן לאוויר במנוע האידאלי שלו להתפשט ולהתכווץ בלי מגע עם שום גוף. אלה שלבים איזנטרופיים, עשרות שנים לפני שיש מילה לאנטרופיה.",
      },
    },
    {
      year: "1859",
      title: { en: "Adiabatic", he: "אדיאבטי" },
      text: {
        en: "William Rankine names the curves of a gas that exchanges no heat *adiabatic*. He also uses a *thermodynamic function*, the quantity that is now called entropy.",
        he: "ויליאם רנקין קורא לעקומות של גז שאינו מחליף חום *אדיאבטיות*. הוא גם משתמש ב*פונקציה תרמודינמית*, הגודל שנקרא היום אנטרופיה.",
      },
    },
    {
      year: "1865",
      title: { en: "Entropy", he: "אנטרופיה" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] gives entropy its name.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] נותן לאנטרופיה את שמה." },
    },
    {
      year: "1873",
      title: { en: "Isentropic", he: "איזנטרופי" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] publishes his graphs of temperature and entropy. Whoever follows Clausius in saying entropy, he writes, should “go one step farther” and call the lines on which it is constant *isentropic*.",
        he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] מפרסם את הגרפים שלו של טמפרטורה ואנטרופיה. מי שאומר אנטרופיה בעקבות קלאוזיוס, הוא כותב, צריך ״להתקדם צעד אחד נוסף״ ולקרוא לקווים שבהם היא קבועה *איזנטרופיים*.",
      },
    },
    {
      year: "1884",
      title: { en: "The steam turbine", he: "טורבינת הקיטור" },
      text: {
        en: "Charles Parsons builds the first modern steam turbine, a machine of 7.5 kilowatts. The isentropic expansion becomes the measure by which turbines are judged.",
        he: "צ׳ארלס פרסונס בונה את טורבינת הקיטור המודרנית הראשונה, מכונה של 7.5 קילוואט. ההתפשטות האיזנטרופית נעשית אמת המידה ששופטים בה טורבינות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is an isentropic process the same as an adiabatic process?", he: "האם תהליך איזנטרופי הוא אותו דבר כמו תהליך אדיאבטי?" },
      answer: {
        en: "No. Adiabatic means no heat. Isentropic means no change of entropy, and that takes a process without heat *and* without friction or other losses. Every reversible adiabatic process is isentropic; an adiabatic process with losses is not.",
        he: "לא. אדיאבטי פירושו בלי חום. איזנטרופי פירושו בלי שינוי באנטרופיה, ולשם כך צריך תהליך בלי חום *וגם* בלי חיכוך או הפסדים אחרים. כל תהליך אדיאבטי הפיך הוא איזנטרופי; תהליך אדיאבטי עם הפסדים אינו כזה.",
      },
    },
    {
      question: { en: "Can a process be adiabatic but not isentropic?", he: "האם תהליך יכול להיות אדיאבטי אבל לא איזנטרופי?" },
      answer: {
        en: "Yes, and every real adiabatic process is. A gas that rushes into an empty vessel, or steam in a turbine with friction, exchanges no heat and still gains entropy.",
        he: "כן, וכל תהליך אדיאבטי אמיתי הוא כזה. גז שפורץ לכלי ריק, או קיטור בטורבינה עם חיכוך, אינם מחליפים חום ובכל זאת האנטרופיה שלהם גדלה.",
      },
    },
    {
      question: { en: "Is temperature constant in an isentropic process?", he: "האם הטמפרטורה קבועה בתהליך איזנטרופי?" },
      answer: {
        en: "No. The entropy is constant. When a gas is squeezed isentropically it gets hotter, and when it expands it gets colder. Constant temperature is an [[term:isothermal-process|isothermal process]].",
        he: "לא. האנטרופיה היא שקבועה. כשדוחסים גז באופן איזנטרופי הוא מתחמם, וכשהוא מתפשט הוא מתקרר. תהליך בטמפרטורה קבועה הוא [[term:isothermal-process|תהליך איזותרמי]].",
      },
    },
    {
      question: { en: "Why are turbines and compressors compared with an isentropic process?", he: "למה משווים טורבינות ומדחסים לתהליך איזנטרופי?" },
      answer: {
        en: "Because they are nearly adiabatic, and with no heat exchanged the isentropic path is the best there is. It gives the most work a turbine can deliver between two pressures, and the least work a compressor needs.",
        he: "כי הם כמעט אדיאבטיים, וכשאין חילופי חום המסלול האיזנטרופי הוא הטוב ביותר שיש. הוא נותן את העבודה הגדולה ביותר שטורבינה יכולה לספק בין שני לחצים, ואת העבודה הקטנה ביותר שמדחס צריך.",
      },
    },
    {
      question: { en: "What does an isentropic process look like on a T–S diagram?", he: "איך נראה תהליך איזנטרופי בדיאגרמת TS?" },
      answer: { en: "A vertical line. Temperature changes along it and entropy does not.", he: "קו אנכי. הטמפרטורה משתנה לאורכו והאנטרופיה לא." },
    },
  ],
  related: [
    "adiabatic-process",
    "entropy",
    "reversible-process",
    "irreversible-process",
    "free-expansion",
    "adiabatic-exponent",
    "carnot-cycle",
    "rankine-cycle",
  ],
  links: [
    {
      url: "https://en.wikisource.org/wiki/Scientific_Papers_of_Josiah_Willard_Gibbs,_Volume_1/Chapter_I",
      label: { en: "Gibbs, Graphical Methods in the Thermodynamics of Fluids, 1873", he: "גיבס, שיטות גרפיות בתרמודינמיקה של זורמים, 1873" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Isentropic_process",
      label: { en: "Isentropic process, with the efficiencies of machines", he: "תהליך איזנטרופי, עם הנצילויות של מכונות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Steam_turbine",
      label: { en: "Steam turbine: Parsons and isentropic efficiency", he: "טורבינת קיטור: פרסונס ונצילות איזנטרופית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.gutenberg.org/ebooks/78610",
      label: { en: "Carnot's Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Rankine.pdf",
      label: { en: "William Rankine", he: "ויליאם רנקין" },
      publisher: "Dictionary of Scientific Biography",
    },
  ],
};
