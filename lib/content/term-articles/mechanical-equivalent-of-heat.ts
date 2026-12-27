import type { TermArticle } from "./types";

export const mechanicalEquivalentOfHeat: TermArticle = {
  seo: {
    title: { en: "Mechanical Equivalent of Heat: 4.186 J per Calorie", he: "השקול המכני של החום: ⁦4.186 J⁩ לכל קלוריה" },
    description: {
      en: "The mechanical equivalent of heat is the work that makes one unit of heat: 4.186 joules per calorie. How Joule measured it, and what it proved.",
      he: "השקול המכני של החום הוא העבודה שיוצרת יחידה אחת של חום: 4.186 ג׳אול לקלוריה. איך מדד אותו ג׳ול, ומה המדידה הוכיחה.",
    },
  },
  definition: [
    {
      en: "The mechanical equivalent of heat is the amount of [[term:work|work]] that produces one unit of [[term:heat|heat]]. Its value is 4.186 [[term:joule|joules]] for each [[term:calorie|calorie]]: do 4.186 J of work on a gram of water by stirring or rubbing, and the water warms by one degree Celsius, exactly as if it had been given one calorie of heat.",
      he: "השקול המכני של החום הוא כמות ה[[term:work|עבודה]] שיוצרת יחידה אחת של [[term:heat|חום]]. ערכו 4.186 [[term:joule|ג׳אול]] לכל [[term:calorie|קלוריה]]: עשו ⁦4.186 J⁩ של עבודה על גרם מים, בבחישה או בשפשוף, והמים יתחממו במעלת צלזיוס אחת, בדיוק כאילו קיבלו קלוריה אחת של חום.",
    },
    {
      en: "The number mattered because of what it was not expected to be. Until the 1840s heat and work were measured in separate units and held to be separate things. Work was weight times height. Heat was counted by the warming of water. If heat were a fluid of its own, as the [[term:caloric-theory|caloric theory]] said, there would be no reason for a fixed rate of exchange between the two. There is one, and it is always the same.",
      he: "המספר היה חשוב כי לא ציפו שיהיה מספר כזה. עד שנות ה־40 של המאה ה־19 מדדו חום ועבודה ביחידות נפרדות וראו בהם דברים נפרדים. עבודה הייתה משקל כפול גובה. חום ספרו לפי ההתחממות של מים. אילו היה החום נוזל בפני עצמו, כפי שאמרה [[term:caloric-theory|תאוריית הקלוריק]], לא הייתה סיבה לשער חליפין קבוע בין השניים. יש שער כזה, והוא תמיד אותו שער.",
    },
    {
      en: "[[person:james-prescott-joule|James Prescott Joule]] measured it most carefully with falling weights. Two lead weights, 26.3 kg together, sank about 1.6 m and turned a paddle wheel in a copper vessel holding 6.04 kg of water. He wound them up and let them fall twenty times, and read the thermometer before and after.",
      he: "[[person:james-prescott-joule|ג׳יימס פרסקוט ג׳ול]] מדד אותו בקפדנות הרבה ביותר בעזרת משקולות נופלות. שתי משקולות עופרת, ⁦26.3 kg⁩ ביחד, ירדו בערך ⁦1.6 m⁩ וסובבו גלגל כפות בכלי נחושת שהכיל ⁦6.04 kg⁩ של מים. הוא הרים אותן והניח להן ליפול עשרים פעם, וקרא את מד־החום לפני ואחרי.",
    },
    {
      scene: "JoulePaddleScene",
      caption: {
        en: "Joule's paddle wheel, with the numbers of his 1850 paper. Two weights sink and stir the water; they are wound up and dropped again, up to twenty times. The readouts give the work from the weights, the heat from the thermometer, and their ratio. Not in real time, and the drawing is schematic.",
        he: "גלגל הכפות של ג׳ול, עם המספרים של המאמר שלו מ־1850. שתי משקולות יורדות ובוחשות את המים; מרימים אותן ומפילים שוב, עד עשרים פעם. התצוגות נותנות את העבודה לפי המשקולות, את החום לפי מד־החום ואת היחס ביניהם. לא בזמן אמיתי, והציור סכמטי.",
      },
    },
    {
      en: "The work comes from the weights alone: after his corrections, about 8.2 kJ. The heat comes from the thermometer alone: water, vessel and paddle together count as 6316 g of water, and they warmed by 0.563 °F, which is 0.313 K, so they had received about 1976 calories. Divide one by the other and the result is close to 4.16 J for each calorie. Joule gave it in the units of his day: 772 foot-pounds of work for the heat that warms a pound of water by 1 °F.",
      he: "העבודה נקבעת מהמשקולות לבדן: אחרי התיקונים שלו, בערך ⁦8.2 kJ⁩. החום נקבע ממד־החום לבדו: המים, הכלי והגלגל ביחד שקולים ל־⁦6316 g⁩ של מים, והם התחממו ב־⁦0.563 °F⁩, שהם ⁦0.313 K⁩, ולכן קיבלו בערך 1976 קלוריות. חלקו את האחד באחר, והתוצאה קרובה ל־⁦4.16 J⁩ לכל קלוריה. ג׳ול נתן אותה ביחידות של ימיו: 772 רגל־ליברה של עבודה לחום שמחמם ליברה של מים ב־⁦1 °F⁩.",
    },
  ],
  sections: [
    {
      title: { en: "The same number every time", he: "אותו מספר בכל פעם" },
      blocks: [
        {
          en: "One ratio proves nothing, since any two measurements have a ratio. The evidence is that it does not change with the method. Joule obtained it from an electromagnetic engine, from water forced through narrow tubes, from paddle wheels in water, in sperm oil and in mercury, and from cast-iron discs rubbed together. The figure collects the values he lists in his paper of 1850, with one earlier value by [[person:julius-von-mayer|Julius von Mayer]].",
          he: "יחס אחד אינו מוכיח דבר, כי לכל שתי מדידות יש יחס. הראיה היא שהוא אינו משתנה עם השיטה. ג׳ול קיבל אותו ממנוע אלקטרומגנטי, ממים שנדחפו דרך צינורות צרים, מגלגלי כפות במים, בשמן ראשתנים ובכספית, ומדסקות ברזל יצוק שהשתפשפו זו בזו. האיור אוסף את הערכים שהוא מונה במאמרו מ־1850, עם ערך מוקדם אחד של [[person:julius-von-mayer|יוליוס פון מאייר]].",
        },
        {
          scene: "EquivalentMeasurementsScene",
          caption: {
            en: "Ten published values of the mechanical equivalent, 1798 to 1850. Each point is one determination, in joules per calorie, in order of publication. The level line is today's 4.186. Joule's three results of 1850 lie within 0.3% of one another.",
            he: "עשרה ערכים שפורסמו לשקול המכני, מ־1798 עד 1850. כל נקודה היא קביעה אחת, בג׳אול לקלוריה, לפי סדר הפרסום. הקו האופקי הוא הערך של היום, 4.186. שלוש התוצאות של ג׳ול מ־1850 נמצאות בטווח של 0.3% זו מזו.",
          },
        },
        {
          en: "The early values scatter. Mayer's of 1842 is 14% low and Joule's first, of 1843, is 8% high. By 1850 three different substances give 4.157, 4.165 and 4.170 J for each calorie. Joule even applied the idea to [[person:count-rumford|Count Rumford]]'s cannon-boring experiment of 1798, taking the work of one horse for two and a half hours. He got 1034 foot-pounds, a third too high, as he expected, because Rumford had let heat escape. A fluid pressed out of matter would have no reason to appear in the same proportion to the work whether water is stirred or iron is rubbed. A conversion of one thing into another does.",
          he: "הערכים המוקדמים מפוזרים. הערך של מאייר מ־1842 נמוך ב־14%, והראשון של ג׳ול, מ־1843, גבוה ב־8%. עד 1850 שלושה חומרים שונים נותנים 4.157, ‏4.165 ו־⁦4.170 J⁩ לכל קלוריה. ג׳ול אפילו החיל את הרעיון על ניסוי קידוח התותחים של [[person:count-rumford|הרוזן רמפורד]] מ־1798, כשהניח עבודה של סוס אחד במשך שעתיים וחצי. הוא קיבל 1034 רגל־ליברה, גבוה מדי בשליש, כפי שציפה, כי רמפורד נתן לחום לברוח. לנוזל שנסחט מהחומר לא הייתה סיבה להופיע באותו יחס לעבודה גם כשבוחשים מים וגם כשמשפשפים ברזל. להמרה של דבר אחד לאחר יש.",
        },
      ],
    },
    {
      title: { en: "The value in today's units", he: "הערך ביחידות של היום" },
      blocks: [
        {
          en: "Joule's 772 foot-pounds are 4.157 J for each calorie. Today's figure is 4.186, or 778 foot-pounds, so he was 0.7% low. The comparison is with the *15 °C calorie*, the heat that warms a gram of water from 14.5 °C to 15.5 °C, which suits the temperature of his water. The thermochemical calorie is 4.184 J by definition.",
          he: "772 רגל־ליברה של ג׳ול הם ⁦4.157 J⁩ לכל קלוריה. הערך של היום הוא 4.186, או 778 רגל־ליברה, כלומר הוא היה נמוך ב־0.7%. ההשוואה היא עם *קלוריית ⁦15 °C⁩*, החום שמחמם גרם של מים מ־⁦14.5 °C⁩ ל־⁦15.5 °C⁩, שמתאימה לטמפרטורה של המים שלו. הקלוריה התרמוכימית היא ⁦4.184 J⁩ לפי ההגדרה.",
        },
        {
          en: "The quantity has changed its standing since. For Joule it was a constant of nature to be measured, like the speed of light. Today heat and work are both given in joules, and the old mechanical equivalent has become the [[term:specific-heat-capacity|specific heat]] of water: 4186 J for each kilogram and kelvin. What is measured now is a property of water, and it varies a little with temperature. The American physicist Henry Rowland found that out when he repeated Joule's paddle-wheel experiment with many improvements in Baltimore and published a value distinctly higher than Joule's in 1880. Joule had taken the specific heat of water to be the same at all temperatures.",
          he: "מאז השתנה מעמדו של הגודל. בשביל ג׳ול הוא היה קבוע טבע שצריך למדוד, כמו מהירות האור. היום גם חום וגם עבודה ניתנים בג׳אול, והשקול המכני הישן נעשה [[term:specific-heat-capacity|החום הסגולי]] של מים: ⁦4186 J⁩ לכל קילוגרם וקלווין. מה שמודדים עכשיו הוא תכונה של מים, והיא משתנה מעט עם הטמפרטורה. הפיזיקאי האמריקני הנרי רולנד גילה זאת כשחזר בבולטימור על ניסוי גלגל הכפות של ג׳ול עם שיפורים רבים, ופרסם ב־1880 ערך גבוה באופן ברור מזה של ג׳ול. ג׳ול הניח שהחום הסגולי של מים זהה בכל הטמפרטורות.",
        },
      ],
    },
    {
      title: { en: "What it settled", he: "מה הוא הכריע" },
      blocks: [
        {
          en: "The fixed ratio means that heat is not conserved by itself. Work can be turned into it, in any amount, always at the same price. What is conserved is the sum, and this is the [[term:first-law-of-thermodynamics|first law of thermodynamics]]: the [[term:internal-energy|internal energy]] of a body changes by the heat it receives less the work it does. The mechanical equivalent was the measurement on which that law was built, and with it the wider principle of the [[term:conservation-of-energy|conservation of energy]].",
          he: "משמעות היחס הקבוע היא שהחום לבדו אינו נשמר. אפשר להפוך אליו עבודה, בכל כמות, ותמיד באותו מחיר. מה שנשמר הוא הסכום, וזה [[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]]: [[term:internal-energy|האנרגיה הפנימית]] של גוף משתנה בחום שהוא מקבל פחות העבודה שהוא עושה. השקול המכני היה המדידה שעליה נבנה החוק הזה, ואיתו העיקרון הרחב יותר של [[term:conservation-of-energy|שימור האנרגיה]].",
        },
        {
          en: "It also gives a feeling for sizes. Heat is expensive in terms of work. To warm a cup of water by one degree takes about 1050 J, the work of lifting the same cup more than 400 metres. The other way round, a waterfall 100 m high warms its water by less than a quarter of a degree. That is why nobody notices the heat made by everyday motion, and why the connection stayed hidden for so long.",
          he: "הוא גם נותן תחושה של גדלים. חום הוא יקר במונחים של עבודה. כדי לחמם כוס מים במעלה אחת דרושים בערך ⁦1050 J⁩, העבודה שמרימה את אותה כוס ביותר מ־400 מטר. ובכיוון ההפוך, מפל בגובה ⁦100 m⁩ מחמם את מימיו בפחות מרבע מעלה. לכן איש אינו מבחין בחום שיוצרת התנועה היומיומית, ולכן הקשר נשאר נסתר זמן רב כל כך.",
        },
      ],
    },
    {
      title: { en: "Mayer, Joule and the question of who was first", he: "מאייר, ג׳ול והשאלה מי היה ראשון" },
      blocks: [
        {
          en: "Mayer, a German physician, published first. His paper in the *Annalen der Chemie und Pharmacie* of May 1842 states that the fall of a weight from about 365 metres corresponds to warming the same weight of water by one degree, which is 3.58 J for each calorie. He later raised the figure to 425. Joule began in 1840 with the heat of electric currents, gave his first value, 838 foot-pounds, in 1843, and spent the rest of the decade measuring. His final paper was read to the Royal Society on 21 June 1849 and printed in 1850.",
          he: "מאייר, רופא גרמני, פרסם ראשון. במאמר שלו ב־*Annalen der Chemie und Pharmacie* ממאי 1842 כתוב שנפילה של משקל מגובה של כ־365 מטר שקולה לחימום של אותו משקל מים במעלה אחת, כלומר ⁦3.58 J⁩ לכל קלוריה. מאוחר יותר העלה את המספר ל־425. ג׳ול התחיל ב־1840 בחום של זרמים חשמליים, נתן את הערך הראשון שלו, 838 רגל־ליברה, ב־1843, ומדד במשך כל שאר העשור. המאמר האחרון שלו נקרא לפני החברה המלכותית ב־21 ביוני 1849 ונדפס ב־1850.",
        },
        {
          en: "Mayer had the idea and one number; Joule had the experiments that made others believe it. The dispute over priority, and the parts played by Hermann von Helmholtz and others, belong to the story of [[/thermodynamics/internal-energy-and-the-first-law|the first law]]. The experiments themselves are described on the topic page [[/thermodynamics/heat-and-the-caloric-theory|heat and the caloric theory]].",
          he: "למאייר היו הרעיון ומספר אחד; לג׳ול היו הניסויים שגרמו לאחרים להאמין בו. המחלוקת על הבכורה, והחלק של הרמן פון הלמהולץ ושל אחרים, שייכים לסיפור של [[/thermodynamics/internal-energy-and-the-first-law|החוק הראשון]]. הניסויים עצמם מתוארים בעמוד הנושא [[/thermodynamics/heat-and-the-caloric-theory|חום ותאוריית הקלוריק]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "J = \\frac{W}{Q}",
      text: {
        en: "The mechanical equivalent: work W spent, divided by the heat Q that appears. With W in joules and Q in calories, J is 4.186.",
        he: "השקול המכני: העבודה W שהושקעה חלקי החום Q שמופיע. כאשר W בג׳אול ו־Q בקלוריות, J הוא 4.186.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "\\Delta T = \\frac{N\\,m\\,g\\,h}{m_w\\,c}",
      text: {
        en: "The rise in temperature of a mass m_w of water with specific heat c, stirred by weights of mass m that fall N times through a height h.",
        he: "עליית הטמפרטורה של מסת מים m_w שהחום הסגולי שלה c, כשבוחשות אותה משקולות במסה m שנופלות N פעמים מגובה h.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "1\\ \\text{cal} = 4.186\\ \\text{J}",
      text: {
        en: "The modern form of the mechanical equivalent: the 15 °C calorie as a number of joules.",
        he: "הצורה המודרנית של השקול המכני: קלוריית ⁦15 °C⁩ כמספר של ג׳אול.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "772\\ \\frac{\\text{ft·lb}}{\\text{lb·°F}} = 4.157\\ \\frac{\\text{J}}{\\text{cal}}",
      text: {
        en: "Joule's result of 1850 in modern units. One foot-pound is 1.3558 J, and a pound of water warmed by 1 °F takes 252 calories.",
        he: "התוצאה של ג׳ול מ־1850 ביחידות מודרניות. רגל־ליברה אחת היא ⁦1.3558 J⁩, וליברה של מים שמתחממת ב־⁦1 °F⁩ מקבלת 252 קלוריות.",
      },
    },
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "The first law, which the fixed ratio made possible: heat Q and work W are counted in one unit and change the same quantity, the internal energy U.",
        he: "החוק הראשון, שהיחס הקבוע אפשר אותו: חום Q ועבודה W נספרים באותה יחידה ומשנים אותו גודל, האנרגיה הפנימית U.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
  ],
  table: {
    title: { en: "Published values of the mechanical equivalent of heat", he: "ערכים שפורסמו לשקול המכני של החום" },
    intro: {
      en: "Joule's values are in foot-pounds for the heat that warms a pound of water by 1 °F, as listed in his paper of 1850. Mayer's is in kilogram-metres for a kilocalorie. The last column compares each with 4.186 J/cal.",
      he: "הערכים של ג׳ול הם ברגל־ליברה לחום שמחמם ליברה של מים ב־⁦1 °F⁩, כפי שהם מופיעים במאמרו מ־1850. הערך של מאייר הוא בקילוגרם־מטר לקילו־קלוריה. העמודה האחרונה משווה כל אחד ל־⁦4.186 J/cal⁩.",
    },
    header: [
      { en: "Year and method", he: "שנה ושיטה" },
      { en: "As published", he: "כפי שפורסם" },
      { en: "J/cal", he: "J/cal" },
      { en: "From today's value", he: "לעומת הערך של היום" },
    ],
    rows: [
      [{ en: "1842, Mayer", he: "1842, מאייר" }, "365 kgf·m/kcal", "3.579", "−14.5%"],
      [{ en: "1843, Joule, electromagnetic engine", he: "1843, ג׳ול, מנוע אלקטרומגנטי" }, "838 ft·lb", "4.509", "+7.7%"],
      [{ en: "1843, Joule, water through narrow tubes", he: "1843, ג׳ול, מים דרך צינורות צרים" }, "770 ft·lb", "4.143", "−1.0%"],
      [{ en: "1845–1847, Joule, paddle wheel in water", he: "1845–1847, ג׳ול, גלגל כפות במים" }, "781.5 ft·lb", "4.205", "+0.4%"],
      [{ en: "1845–1847, Joule, paddle wheel in sperm oil", he: "1845–1847, ג׳ול, גלגל כפות בשמן ראשתנים" }, "782.1 ft·lb", "4.208", "+0.5%"],
      [{ en: "1845–1847, Joule, paddle wheel in mercury", he: "1845–1847, ג׳ול, גלגל כפות בכספית" }, "787.6 ft·lb", "4.238", "+1.2%"],
      [{ en: "1850, Joule, friction of water", he: "1850, ג׳ול, חיכוך של מים" }, "772.692 ft·lb", "4.157", "−0.7%"],
      [{ en: "1850, Joule, friction of mercury", he: "1850, ג׳ול, חיכוך של כספית" }, "774.083 ft·lb", "4.165", "−0.5%"],
      [{ en: "1850, Joule, friction of cast iron", he: "1850, ג׳ול, חיכוך של ברזל יצוק" }, "774.987 ft·lb", "4.170", "−0.4%"],
      [
        { en: "1850, Joule's reading of Rumford's run of 1798", he: "1850, החישוב של ג׳ול לניסוי של רמפורד מ־1798" },
        "1034 ft·lb",
        "5.563",
        "+32.9%",
      ],
      [{ en: "Today, 15 °C calorie", he: "היום, קלוריית ⁦15 °C⁩" }, "778.0 ft·lb", "4.186", "0"],
    ],
  },
  timeline: [
    {
      year: "1798",
      title: { en: "Heat from work, without a number", he: "חום מעבודה, בלי מספר" },
      text: {
        en: "[[person:count-rumford|Count Rumford]] boils water by the friction of a borer and concludes that heat is motion. He does not measure the work.",
        he: "[[person:count-rumford|הרוזן רמפורד]] מרתיח מים בחיכוך של מקדח ומסיק שחום הוא תנועה. הוא אינו מודד את העבודה.",
      },
    },
    {
      year: "1842",
      title: { en: "Mayer's value", he: "הערך של מאייר" },
      text: {
        en: "In May [[person:julius-von-mayer|Julius von Mayer]] publishes the first figure for the equivalent, 365 kilogram-metres for a kilocalorie.",
        he: "במאי מפרסם [[person:julius-von-mayer|יוליוס פון מאייר]] את המספר הראשון לשקול, 365 קילוגרם־מטר לקילו־קלוריה.",
      },
    },
    {
      year: "1843",
      title: { en: "Joule's first values", he: "הערכים הראשונים של ג׳ול" },
      text: {
        en: "[[person:james-prescott-joule|Joule]] finds 838 foot-pounds from an electromagnetic engine and 770 from water forced through narrow tubes.",
        he: "[[person:james-prescott-joule|ג׳ול]] מוצא 838 רגל־ליברה ממנוע אלקטרומגנטי ו־770 ממים שנדחפים דרך צינורות צרים.",
      },
    },
    {
      year: "1845–1847",
      title: { en: "Paddle wheels", he: "גלגלי כפות" },
      text: {
        en: "Joule stirs water, sperm oil and mercury with a paddle wheel driven by falling weights and gets 781.5, 782.1 and 787.6 foot-pounds.",
        he: "ג׳ול בוחש מים, שמן ראשתנים וכספית בגלגל כפות שמשקולות נופלות מניעות, ומקבל 781.5, ‏782.1 ו־787.6 רגל־ליברה.",
      },
    },
    {
      year: "1850",
      title: { en: "772 foot-pounds", he: "772 רגל־ליברה" },
      text: {
        en: "Joule's paper *On the Mechanical Equivalent of Heat*, read to the Royal Society on 21 June 1849, is printed. Its result is within 1% of today's value.",
        he: "המאמר של ג׳ול *On the Mechanical Equivalent of Heat*, שנקרא לפני החברה המלכותית ב־21 ביוני 1849, יוצא בדפוס. התוצאה שלו קרובה לערך של היום עד כדי 1%.",
      },
    },
    {
      year: "1880",
      title: { en: "Rowland repeats it", he: "רולנד חוזר על הניסוי" },
      text: {
        en: "Henry Rowland in Baltimore publishes a more exact paddle-wheel determination and shows that the specific heat of water changes with temperature.",
        he: "הנרי רולנד בבולטימור מפרסם מדידה מדויקת יותר בגלגל כפות, ומראה שהחום הסגולי של מים משתנה עם הטמפרטורה.",
      },
    },
    {
      year: "1948",
      title: { en: "No longer a constant of nature", he: "כבר לא קבוע טבע" },
      text: {
        en: "The General Conference on Weights and Measures makes the joule the unit of heat. The equivalent becomes a conversion between two units.",
        he: "הוועידה הכללית למידות ולמשקלות קובעת את הג׳אול כיחידת החום. השקול נעשה המרה בין שתי יחידות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the mechanical equivalent of heat in simple words?", he: "מהו השקול המכני של החום במילים פשוטות?" },
      answer: {
        en: "The exchange rate between work and heat. It takes 4.186 joules of work to make one calorie of heat, whatever kind of work it is.",
        he: "שער החליפין בין עבודה לחום. דרושים 4.186 ג׳אול של עבודה כדי ליצור קלוריה אחת של חום, ולא משנה מאיזה סוג העבודה.",
      },
    },
    {
      question: { en: "What is the value of the mechanical equivalent of heat?", he: "מה ערכו של השקול המכני של החום?" },
      answer: {
        en: "4.186 J for each calorie, or 4186 J for each kilocalorie. In older units it is 778 foot-pounds for each British thermal unit, or 427 kilogram-metres for each kilocalorie.",
        he: "⁦4.186 J⁩ לכל קלוריה, או ⁦4186 J⁩ לכל קילו־קלוריה. ביחידות ישנות יותר הוא 778 רגל־ליברה לכל יחידת חום בריטית, או 427 קילוגרם־מטר לכל קילו־קלוריה.",
      },
    },
    {
      question: { en: "Who discovered the mechanical equivalent of heat?", he: "מי גילה את השקול המכני של החום?" },
      answer: {
        en: "[[person:julius-von-mayer|Julius von Mayer]] published the first value in 1842. [[person:james-prescott-joule|James Joule]] measured it independently from 1843 and far more exactly, and his experiments convinced other physicists.",
        he: "[[person:julius-von-mayer|יוליוס פון מאייר]] פרסם את הערך הראשון ב־1842. [[person:james-prescott-joule|ג׳יימס ג׳ול]] מדד אותו באופן עצמאי החל ב־1843 ובדיוק רב בהרבה, והניסויים שלו שכנעו פיזיקאים אחרים.",
      },
    },
    {
      question: { en: "Why is the mechanical equivalent of heat important?", he: "למה השקול המכני של החום חשוב?" },
      answer: {
        en: "It showed that heat is not a substance but a way of transferring energy, and it allowed heat and work to be added in one unit. The first law of thermodynamics rests on it.",
        he: "הוא הראה שחום אינו חומר אלא דרך להעביר אנרגיה, ואפשר לחבר חום ועבודה ביחידה אחת. החוק הראשון של התרמודינמיקה נשען עליו.",
      },
    },
    {
      question: { en: "Is the mechanical equivalent of heat still used?", he: "האם עדיין משתמשים בשקול המכני של החום?" },
      answer: {
        en: "Not as a separate constant. Since heat is measured in joules, the same fact is stated as the specific heat of water, about 4186 J/(kg·K), or as the definition of a calorie in joules.",
        he: "לא כקבוע נפרד. מאחר שחום נמדד בג׳אול, אותה עובדה נאמרת כחום הסגולי של מים, בערך ⁦4186 J/(kg·K)⁩, או כהגדרה של הקלוריה בג׳אול.",
      },
    },
  ],
  related: [
    "heat",
    "joule",
    "calorie",
    "caloric-theory",
    "work",
    "first-law-of-thermodynamics",
    "conservation-of-energy",
    "internal-energy",
    "specific-heat-capacity",
  ],
  links: [
    {
      url: "https://www.jstor.org/stable/108427",
      label: {
        en: "James Prescott Joule, On the Mechanical Equivalent of Heat, Philosophical Transactions 140 (1850): the apparatus, the tables and his list of earlier values",
        he: "ג׳יימס פרסקוט ג׳ול, On the Mechanical Equivalent of Heat, Philosophical Transactions 140 ‏(1850): המתקן, הטבלאות ורשימת הערכים המוקדמים שלו",
      },
      publisher: "Royal Society, via JSTOR",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mechanical_equivalent_of_heat",
      label: { en: "Mechanical equivalent of heat: Rumford, Mayer, Joule and the reception of the idea", he: "השקול המכני של החום: רמפורד, מאייר, ג׳ול ואיך התקבל הרעיון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Julius_von_Mayer",
      label: { en: "Julius von Mayer: the paper of May 1842 and the values 365 and 425", he: "יוליוס פון מאייר: המאמר ממאי 1842 והערכים 365 ו־425" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Henry_Augustus_Rowland",
      label: { en: "Henry Rowland's redetermination and the changing specific heat of water", he: "המדידה החוזרת של הנרי רולנד והחום הסגולי המשתנה של מים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.av8n.com/physics/refs/rumford-1798.html",
      label: { en: "Count Rumford's paper of 1798 on heat excited by friction", he: "המאמר של הרוזן רמפורד מ־1798 על חום שהחיכוך מעורר" },
      publisher: "av8n.com",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9",
      label: { en: "Calories, foot-pounds and British thermal units in joules (SP 811, Appendix B.9)", he: "קלוריות, רגל־ליברה ויחידות חום בריטיות בג׳אול (SP 811, נספח B.9)" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-3",
      label: { en: "The decision of 1948: the joule as the unit of quantity of heat", he: "ההחלטה מ־1948: הג׳אול כיחידה של כמות חום" },
      publisher: "BIPM",
    },
  ],
};
