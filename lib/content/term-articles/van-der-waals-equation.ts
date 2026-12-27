import type { TermArticle } from "./types";

export const vanDerWaalsEquation: TermArticle = {
  seo: {
    title: { en: "Van der Waals Equation: What a and b Mean", he: "משוואת ואן דר ואלס: מה פירוש a ו־b" },
    description: { en: "The van der Waals equation corrects the ideal gas law for the size and attraction of molecules. What a and b mean, a table of values and a worked example.", he: "משוואת ואן דר ואלס מתקנת את חוק הגז האידאלי לפי הגודל של המולקולות והמשיכה ביניהן. מה פירוש a ו־b, טבלת ערכים ודוגמה פתורה." },
  },
  definition: [
    { en: "The van der Waals equation is the [[term:ideal-gas-law|ideal gas law]] with two corrections, one for the size of the molecules and one for their attraction. It describes a real gas better than the ideal law, and it covers gas and liquid with one formula.", he: "משוואת ואן דר ואלס היא [[term:ideal-gas-law|חוק הגז האידאלי]] עם שני תיקונים, אחד בגלל גודל המולקולות ואחד בגלל המשיכה ביניהן. היא מתארת גז אמיתי טוב יותר מהחוק האידאלי, ומכסה גז ונוזל בנוסחה אחת." },
    { en: "The ideal law treats molecules as points that ignore each other. Real ones take up room, so a gas has less space to move in than the vessel seems to offer. And they pull on one another at short range, so the gas presses on the walls less strongly than it would otherwise. Each gas gets two constants: $b$ for the room, $a$ for the pull.", he: "החוק האידאלי מתייחס למולקולות כאל נקודות שמתעלמות זו מזו. מולקולות אמיתיות תופסות מקום, ולכן לגז יש פחות מקום לנוע ממה שנראה לפי הכלי. והן מושכות זו את זו בטווח קצר, ולכן הגז לוחץ על הקירות פחות ממה שהיה לוחץ בלי זה. כל גז מקבל שני קבועים: $b$ למקום, $a$ למשיכה." },
    {
      scene: "ExcludedVolumeScene",
      caption: { en: "Why the lost room is four times the molecules themselves. Two balls cannot bring their centres closer than one diameter. Around each there is a larger ball closed to the centre of the other. The bar shows what this costs a whole vessel.", he: "למה המקום שאבד גדול פי ארבעה מהמולקולות עצמן. המרכזים של שני כדורים לא יכולים להתקרב יותר מקוטר אחד. סביב כל כדור יש כדור גדול יותר, שסגור בפני המרכז של האחר. העמודה מראה כמה זה עולה לכלי שלם." },
    },
  ],
  sections: [
    {
      title: { en: "What b means", he: "מה פירוש b" },
      blocks: [
        { en: "Think of the molecules as hard balls. When two of them touch, their centres are one diameter apart. So around the centre of each molecule there is a ball, with a radius of one full diameter, that the centre of another cannot enter. This ball has eight times the volume of a molecule. The pair shares the loss, which leaves four times its own volume for each.", he: "חשבו על המולקולות ככדורים קשים. כששתיים מהן נוגעות, המרחק בין המרכזים שלהן הוא קוטר אחד. לכן סביב המרכז של כל מולקולה יש כדור, שהרדיוס שלו הוא קוטר שלם, והמרכז של מולקולה אחרת לא יכול להיכנס אליו. הנפח של הכדור הזה גדול פי שמונה מנפח של מולקולה. הזוג מתחלק באובדן, ולכל אחת יוצא פי ארבעה מהנפח של עצמה." },
        { en: "The constant $b$ is this loss for one [[term:mole|mole]]. For nitrogen it is 0.0387 litres, two or three tablespoons, in a gas that fills about 25 litres in a room. [[person:johannes-van-der-waals|Johannes van der Waals]] had expected to subtract simply the volume of the molecules, and was surprised to find four times as much. He also knew that the factor falls when the gas is squeezed, because the closed balls then overlap. In his Nobel lecture he called this the weak point of his theory.", he: "הקבוע $b$ הוא האובדן הזה ל[[term:mole|מול]] אחד. בחנקן הוא 0.0387 ליטר, שתיים או שלוש כפות, בגז שממלא בחדר בערך 25 ליטר. [[person:johannes-van-der-waals|יוהנס דידריק ואן דר ואלס]] ציפה להחסיר פשוט את נפח המולקולות, והופתע לגלות שצריך פי ארבעה. הוא גם ידע שהגורם קטן כשדוחסים את הגז, כי אז הכדורים הסגורים חופפים. בהרצאת נובל שלו הוא קרא לזה נקודת החולשה של התאוריה שלו." },
      ],
    },
    {
      title: { en: "What a means", he: "מה פירוש a" },
      blocks: [
        { en: "A molecule deep inside the gas is pulled to all sides, and the pulls cancel. One that is about to strike the wall has neighbours only behind it, and they hold it back. The more neighbours there are, the stronger the pull. And the more molecules arrive at the wall, the more of them are held back. The pressure therefore falls by an amount that grows with the *square* of the density: $an^2/V^2$.", he: "מולקולה עמוק בתוך הגז נמשכת לכל הצדדים, והמשיכות מתקזזות. למולקולה שעומדת לפגוע בקיר יש שכנות רק מאחוריה, והן מעכבות אותה. ככל שיש יותר שכנות, המשיכה חזקה יותר. וככל שמגיעות לקיר יותר מולקולות, כך יותר מהן מעוכבות. לכן הלחץ יורד במידה שגדלה עם *ריבוע* הצפיפות: $an^2/V^2$." },
        { en: "The constant $a$ is large for molecules that attract strongly, such as water and ammonia, and tiny for helium. These attractions between neutral molecules now carry his name: van der Waals forces.", he: "הקבוע $a$ גדול במולקולות שמושכות חזק, כמו מים ואמוניה, וזעיר בהליום. המשיכות האלה בין מולקולות ניטרליות נושאות היום את שמו: כוחות ואן דר ואלס." },
        {
          scene: "VdwCorrectionsScene",
          caption: { en: "What each correction does to the pressure as a gas gets denser. Size adds pressure and attraction takes it away. Where the curves cross, the two cancel. Warming the gas strengthens the first and leaves the second as it is.", he: "מה כל תיקון עושה ללחץ כשהגז נעשה צפוף יותר. הגודל מוסיף לחץ והמשיכה גורעת ממנו. במקום שבו העקומות נחתכות, השניים מתבטלים. חימום הגז מחזק את הראשון ומשאיר את השני כמו שהוא." },
        },
        { en: "Heat decides which one wins. The size correction grows with the temperature, the attraction does not. In a warm gas the size of the molecules wins and in a cold one their pull. A single number, the [[term:compressibility-factor|compressibility factor]], records the outcome.", he: "החום מחליט מי מנצח. התיקון על הגודל גדל עם הטמפרטורה, והמשיכה לא. בגז חם מנצח גודל המולקולות, ובגז קר המשיכה ביניהן. מספר אחד, [[term:compressibility-factor|גורם הדחיסות]], רושם את התוצאה." },
      ],
    },
    {
      title: { en: "How good is it?", he: "כמה היא טובה?" },
      blocks: [
        { en: "Put one mole of carbon dioxide into one litre at 300 K. The ideal gas law gives 24.9 bar. Van der Waals first takes off the lost room, $24.9/(1-0.0427) = 26.1$ bar, and then subtracts the attraction, 3.64 bar. That leaves 22.4 bar. The real pressure is 22.0.", he: "הכניסו מול אחד של פחמן דו־חמצני לליטר אחד ב־⁦300 K⁩. חוק הגז האידאלי נותן ⁦24.9 bar⁩. ואן דר ואלס מוריד קודם את המקום שאבד, $24.9/(1-0.0427) = 26.1$ בר, ואחר כך מחסיר את המשיכה, ⁦3.64 bar⁩. נשארים ⁦22.4 bar⁩. הלחץ האמיתי הוא 22.0." },
        { en: "In a denser gas the agreement gets worse, because real molecules are not hard balls and $b$ is not constant. The equation puts the Boyle temperature of nitrogen, where the two corrections cancel in a thin gas, at 426 K. The measured one is near 325 K. For exact work engineers use equations with more constants, fitted to measurements. The value of this one is that every term has a meaning.", he: "בגז צפוף יותר ההתאמה נעשית גרועה יותר, כי מולקולות אמיתיות אינן כדורים קשים ו־$b$ אינו קבוע. לפי המשוואה, טמפרטורת בויל של חנקן, שבה שני התיקונים מתבטלים בגז דליל, היא ⁦426 K⁩. הערך שנמדד קרוב ל־⁦325 K⁩. לעבודה מדויקת משתמשים מהנדסים במשוואות עם יותר קבועים, שמותאמות למדידות. הערך של המשוואה הזאת הוא שלכל איבר בה יש משמעות." },
      ],
    },
    {
      title: { en: "Gas and liquid in one equation", he: "גז ונוזל במשוואה אחת" },
      blocks: [
        { en: "Below a certain temperature the equation gives three volumes for the same pressure. The largest is the gas, the smallest the liquid. The one in between, where squeezing the fluid would lower its pressure, cannot last. In 1875 [[person:james-clerk-maxwell|James Clerk Maxwell]] showed how to find the pressure at which gas and liquid exist side by side.", he: "מתחת לטמפרטורה מסוימת המשוואה נותנת שלושה נפחים לאותו לחץ. הגדול הוא הגז, הקטן הוא הנוזל. זה שביניהם, שבו דחיסה של הזורם הייתה מורידה את הלחץ שלו, לא יכול להתקיים לאורך זמן. ב־1875 הראה [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] איך למצוא את הלחץ שבו גז ונוזל קיימים זה לצד זה." },
        { en: "The temperature at which the three volumes become one is the critical temperature. Above it no pressure can turn the gas into a liquid. The equation thus explained the [[term:critical-point|critical point]] that [[person:thomas-andrews|Thomas Andrews]] had found in carbon dioxide. It also led van der Waals to his law of corresponding states, which guided the first liquefaction of hydrogen and helium.", he: "הטמפרטורה שבה שלושת הנפחים נעשים אחד היא הטמפרטורה הקריטית. מעליה שום לחץ לא יכול להפוך את הגז לנוזל. כך הסבירה המשוואה את [[term:critical-point|הנקודה הקריטית]] ש[[person:thomas-andrews|תומס אנדרוז]] מצא בפחמן דו־חמצני. היא גם הובילה את ואן דר ואלס לחוק המצבים המתאימים שלו, שהנחה את ההנזלה הראשונה של מימן ושל הליום." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT",
      text: { en: "The equation for n moles. The first bracket is the pressure with the attraction added back, the second the volume with the lost room taken off. With a = b = 0 it is the ideal gas law.", he: "המשוואה ל־n מולים. הסוגריים הראשונים הם הלחץ אחרי שהחזירו לו את המשיכה, והשניים הם הנפח אחרי שהורידו ממנו את המקום שאבד. עם a = b = 0 זה חוק הגז האידאלי." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "P = \\frac{nRT}{V - nb} - \\frac{a n^2}{V^2}",
      text: { en: "Solved for the pressure, the form to use in calculations.", he: "אותה משוואה, פתורה עבור הלחץ. זו הצורה לחישובים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "b = 4 N_A \\cdot \\frac{\\pi}{6} d^3",
      text: { en: "The lost room of one mole of hard balls of diameter d: four times their own volume. Turned round, a measured b gives a size for the molecules.", he: "המקום שאבד למול אחד של כדורים קשים בקוטר d: פי ארבעה מהנפח שלהם עצמם. בכיוון ההפוך, b שנמדד נותן גודל למולקולות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}, \\qquad V_c = 3nb",
      text: { en: "The critical point that follows from the equation. In practice a and b are worked out from the measured critical temperature and pressure with these formulas.", he: "הנקודה הקריטית שנובעת מהמשוואה. בפועל מחשבים את a ו־b מהטמפרטורה ומהלחץ הקריטיים שנמדדו, בעזרת הנוסחאות האלה." },
    },
    {
      tex: "T_B = \\frac{a}{Rb}",
      text: { en: "The Boyle temperature, at which the two corrections cancel in a thin gas.", he: "טמפרטורת בויל, שבה שני התיקונים מתבטלים בגז דליל." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "Van der Waals constants", he: "קבועי ואן דר ואלס" },
    intro: { en: "a and b as usually listed, worked out from the critical point. The diameter is the one that gives b for hard balls. Other tables may differ a little.", he: "הערכים של a ו־b כפי שהם מופיעים בדרך כלל בטבלאות, מחושבים מהנקודה הקריטית. הקוטר הוא זה שנותן את b לכדורים קשים. בטבלאות אחרות ייתכנו הבדלים קטנים." },
    header: [{ en: "Gas", he: "גז" }, { en: "a (bar·L²/mol²)", he: "⁦a (bar·L²/mol²)⁩" }, { en: "b (L/mol)", he: "⁦b (L/mol)⁩" }, { en: "Diameter from b", he: "קוטר לפי b" }],
    rows: [
      [{ en: "Helium", he: "הליום" }, { en: "0.0346", he: "0.0346" }, { en: "0.0238", he: "0.0238" }, { en: "0.27 nm", he: "⁦0.27 nm⁩" }],
      [{ en: "Hydrogen", he: "מימן" }, { en: "0.248", he: "0.248" }, { en: "0.0266", he: "0.0266" }, { en: "0.28 nm", he: "⁦0.28 nm⁩" }],
      [{ en: "Nitrogen", he: "חנקן" }, { en: "1.37", he: "1.37" }, { en: "0.0387", he: "0.0387" }, { en: "0.31 nm", he: "⁦0.31 nm⁩" }],
      [{ en: "Oxygen", he: "חמצן" }, { en: "1.38", he: "1.38" }, { en: "0.0319", he: "0.0319" }, { en: "0.29 nm", he: "⁦0.29 nm⁩" }],
      [{ en: "Methane", he: "מתאן" }, { en: "2.28", he: "2.28" }, { en: "0.0428", he: "0.0428" }, { en: "0.32 nm", he: "⁦0.32 nm⁩" }],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, { en: "3.64", he: "3.64" }, { en: "0.0427", he: "0.0427" }, { en: "0.32 nm", he: "⁦0.32 nm⁩" }],
      [{ en: "Ammonia", he: "אמוניה" }, { en: "4.23", he: "4.23" }, { en: "0.0371", he: "0.0371" }, { en: "0.31 nm", he: "⁦0.31 nm⁩" }],
      [{ en: "Water", he: "מים" }, { en: "5.54", he: "5.54" }, { en: "0.0305", he: "0.0305" }, { en: "0.29 nm", he: "⁦0.29 nm⁩" }],
    ],
  },
  timeline: [
    {
      year: "1857",
      title: { en: "A gas made of points", he: "גז שעשוי מנקודות" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] derives Boyle's law from molecules treated as moving points. Van der Waals reads the paper after his studies, and later calls it a revelation.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] גוזר את חוק בויל ממולקולות שהן נקודות נעות. ואן דר ואלס קורא את המאמר אחרי לימודיו, ומאוחר יותר קורא לו התגלות." },
    },
    {
      year: "1869",
      title: { en: "The critical point", he: "הנקודה הקריטית" },
      text: { en: "Andrews publishes his curves for carbon dioxide, on which gas and liquid pass into each other without a break.", he: "אנדרוז מפרסם את העקומות שלו לפחמן דו־חמצני, שבהן גז ונוזל עוברים זה לזה בלי קפיצה." },
    },
    {
      year: "1873",
      title: { en: "The thesis", he: "עבודת הדוקטור" },
      text: { en: "On 14 June van der Waals, a schoolteacher aged 35, defends his thesis at Leiden, *On the continuity of the gaseous and liquid state*. Maxwell writes in Nature that his name will soon be among the foremost in molecular science.", he: "ב־14 ביוני מגן ואן דר ואלס, מורה בבית ספר בן 35, על עבודת הדוקטור שלו בליידן, *על הרציפות של מצב הגז ומצב הנוזל*. מקסוול כותב ב־Nature ששמו יהיה בקרוב בין הראשונים במדע המולקולות." },
    },
    {
      year: "1875",
      title: { en: "Maxwell completes the curves", he: "מקסוול משלים את העקומות" },
      text: { en: "In a lecture to the Chemical Society in London, Maxwell gives the rule that fixes the pressure at which gas and liquid exist together.", he: "בהרצאה בפני האגודה הכימית בלונדון נותן מקסוול את הכלל שקובע את הלחץ שבו גז ונוזל קיימים יחד." },
    },
    {
      year: "1880",
      title: { en: "Corresponding states", he: "מצבים מתאימים" },
      text: { en: "Van der Waals measures everything against the critical point. The constants a and b drop out, and one equation serves all substances, at least roughly.", he: "ואן דר ואלס מודד הכול ביחס לנקודה הקריטית. הקבועים a ו־b נעלמים, ומשוואה אחת מתאימה לכל החומרים, לפחות בערך." },
    },
    {
      year: { en: "1898 and 1908", he: "1898 ו־1908" },
      title: { en: "Hydrogen and helium turn liquid", he: "מימן והליום הופכים לנוזל" },
      text: { en: "[[person:james-dewar|James Dewar]] liquefies hydrogen and [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] helium, both guided by corresponding states.", he: "[[person:james-dewar|ג׳יימס דיואר]] מנזיל מימן ו[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] מנזיל הליום, ושניהם נעזרים במצבים המתאימים." },
    },
    {
      year: "1910",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: { en: "Van der Waals receives the prize in physics for his work on the equation of state for gases and liquids.", he: "ואן דר ואלס מקבל את הפרס בפיזיקה על עבודתו על משוואת המצב של גזים ונוזלים." },
    },
  ],
  questions: [
    {
      question: { en: "What do a and b stand for?", he: "מה מייצגים a ו־b?" },
      answer: { en: "The constant $a$ measures how strongly the molecules attract one another. The constant $b$ is the room that a mole of them closes to each other, four times their own volume for hard balls. Each gas has its own pair.", he: "הקבוע $a$ מודד כמה חזק המולקולות מושכות זו את זו. הקבוע $b$ הוא המקום שמול אחד של מולקולות סוגר בפני עצמו, פי ארבעה מנפחן בכדורים קשים. לכל גז יש זוג משלו." },
    },
    {
      question: { en: "When does it turn into the ideal gas law?", he: "מתי היא נעשית חוק הגז האידאלי?" },
      answer: { en: "When the gas is thin. At a large volume both $nb$ and $an^2/V^2$ become negligible. A high temperature helps against the attraction, but not against the lost room.", he: "כשהגז דליל. בנפח גדול גם $nb$ וגם $an^2/V^2$ נעשים זניחים. טמפרטורה גבוהה עוזרת נגד המשיכה, אבל לא נגד המקום שאבד." },
    },
    {
      question: { en: "Is the van der Waals equation accurate?", he: "האם משוואת ואן דר ואלס מדויקת?" },
      answer: { en: "It is good for a moderately dense gas and rough near the critical point and in liquids. It gets the behaviour right: the dip, the rise and the condensation. The numbers can be off by a quarter or more, as with nitrogen's Boyle temperature.", he: "היא טובה לגז צפוף במידה בינונית, וגסה ליד הנקודה הקריטית ובנוזלים. את ההתנהגות היא מתארת נכון: את הירידה, את העלייה ואת העיבוי. המספרים יכולים לסטות ברבע ויותר, כמו בטמפרטורת בויל של חנקן." },
    },
    {
      question: { en: "Why is the attraction term added to the pressure?", he: "למה מוסיפים את איבר המשיכה ללחץ?" },
      answer: { en: "Because the equation needs the pressure the molecules would exert without the pull. The gauge shows the smaller, real pressure $P$. Adding $an^2/V^2$ restores what the attraction has taken away.", he: "כי המשוואה צריכה את הלחץ שהמולקולות היו מפעילות בלי המשיכה. מד הלחץ מראה את הלחץ האמיתי $P$, שקטן יותר. הוספת $an^2/V^2$ מחזירה את מה שהמשיכה לקחה." },
    },
    {
      question: { en: "How is it related to van der Waals forces?", he: "מה הקשר לכוחות ואן דר ואלס?" },
      answer: { en: "The forces are the attractions between neutral molecules that the constant $a$ sums up. Van der Waals inferred them from the behaviour of gases. Their cause was not known in his time.", he: "הכוחות הם המשיכות בין מולקולות ניטרליות, שהקבוע $a$ מסכם. ואן דר ואלס הסיק עליהם מההתנהגות של גזים. הסיבה שלהם לא הייתה ידועה בזמנו." },
    },
  ],
  related: ["compressibility-factor", "ideal-gas-law", "equation-of-state", "critical-point", "kinetic-theory", "mole", "joule-thomson-effect", "gas-constant"],
  links: [
    { url: "https://www.nobelprize.org/uploads/2018/06/waals-lecture.pdf", label: { en: "Van der Waals, The equation of state for gases and liquids, Nobel lecture (1910)", he: "ואן דר ואלס, משוואת המצב לגזים ולנוזלים, הרצאת נובל (1910)" }, publisher: "The Nobel Prize" },
    { url: "https://www.nobelprize.org/prizes/physics/1910/waals/biographical/", label: { en: "Johannes Diderik van der Waals: biography, with Maxwell's remark in Nature", he: "יוהנס דידריק ואן דר ואלס: ביוגרפיה, עם דברי מקסוול ב־Nature" }, publisher: "The Nobel Prize" },
    { url: "https://en.wikipedia.org/wiki/Van_der_Waals_equation", label: { en: "Van der Waals equation: derivation, critical point, history", he: "משוואת ואן דר ואלס: גזירה, נקודה קריטית, היסטוריה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Van_der_Waals_constants_(data_page)", label: { en: "Van der Waals constants (data page)", he: "קבועי ואן דר ואלס (עמוד נתונים)" }, publisher: "Wikipedia" },
    { url: "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas", label: { en: "University Physics 2: the van der Waals equation of state", he: "פיזיקה לאוניברסיטה 2: משוואת המצב של ואן דר ואלס" }, publisher: "OpenStax" },
    { url: "https://en.wikipedia.org/wiki/Maxwell_construction", label: { en: "Maxwell construction, first presented in 1875", he: "הבנייה של מקסוול, שהוצגה לראשונה ב־1875" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Johannes_Diderik_van_der_Waals", label: { en: "Johannes Diderik van der Waals", he: "יוהנס דידריק ואן דר ואלס" }, publisher: "Wikipedia" },
    { url: "https://webbook.nist.gov/chemistry/fluid/", label: { en: "Thermophysical properties of fluid systems: volumes and viscosities of real gases", he: "תכונות תרמופיזיקליות של זורמים: נפחים וצמיגויות של גזים אמיתיים" }, publisher: "NIST Chemistry WebBook" },
  ],
};
