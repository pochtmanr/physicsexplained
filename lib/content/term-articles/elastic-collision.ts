import type { TermArticle } from "./types";

export const elasticCollision: TermArticle = {
  seo: {
    title: {
      en: "Elastic Collision: Formulas, Examples and the 90° Rule",
      he: "התנגשות אלסטית: נוסחאות, דוגמאות וכלל ה־90°",
    },
    description: {
      en: "In an elastic collision kinetic energy survives as well as momentum. Change the mass ratio, see who bounces, and learn where such collisions really exist.",
      he: "בהתנגשות אלסטית נשמרת גם האנרגיה הקינטית, לא רק התנע. שנו את יחס המסות, ראו מי קופץ אחורה, וגלו איפה התנגשויות כאלה באמת קיימות.",
    },
  },
  definition: [
    {
      en: "An elastic collision is one in which the total [[term:kinetic-energy|kinetic energy]] of the bodies is the same after the hit as before. Total [[term:momentum|momentum]] is conserved as well, as it is in every collision between bodies that no outside force disturbs.",
      he: "התנגשות אלסטית היא התנגשות שבה [[term:kinetic-energy|האנרגיה הקינטית]] הכוללת של הגופים אחרי הפגיעה שווה לזו שלפניה. גם [[term:momentum|התנע]] הכולל נשמר, כמו בכל התנגשות בין גופים ששום כוח חיצוני לא מפריע להם.",
    },
    {
      en: "For a moment during the contact some of the motion is stored in squeezed material, like energy in a spring. In an elastic collision all of it comes back. Nothing is left behind as heat, sound or a dent. In an [[term:inelastic-collision|inelastic collision]] some of it stays behind, and in the extreme case the bodies stick together.",
      he: "לרגע, בזמן המגע, חלק מהתנועה נאגר בחומר הדחוס, כמו אנרגיה בקפיץ. בהתנגשות אלסטית כולו חוזר. שום דבר לא נשאר מאחור כחום, כקול או כשקע. ב[[term:inelastic-collision|התנגשות לא אלסטית]] חלק ממנו נשאר, ובמקרה הקיצוני הגופים נדבקים זה לזה.",
    },
    {
      en: "There is a simple test for a head-on hit: the bodies separate exactly as fast as they approached. The ratio of the two speeds is the [[term:coefficient-of-restitution|coefficient of restitution]], and for an elastic collision it equals 1.",
      he: "יש מבחן פשוט לפגיעה חזיתית: הגופים מתרחקים בדיוק באותה מהירות שבה התקרבו. היחס בין שתי המהירויות הוא [[term:coefficient-of-restitution|מקדם השיבה]], ובהתנגשות אלסטית הוא שווה ל־1.",
    },
    {
      scene: "CollisionScene",
      caption: {
        en: "Equal masses swap velocities. Restitution starts at 1, a perfectly elastic hit, so A stops dead and B leaves at the 2 m/s A arrived with. Lower the restitution and kinetic energy goes missing, while the momentum stays the same.",
        he: "מסות שוות מחליפות מהירויות. מקדם השיבה מתחיל ב־1, פגיעה אלסטית לגמרי, ולכן A נעצר במקום ו־B יוצא במהירות 2 m/s שבה A הגיע. הורידו את מקדם השיבה וחלק מהאנרגיה הקינטית ייעלם, אבל התנע יישאר זהה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What the mass ratio decides", he: "מה קובע יחס המסות" },
      blocks: [
        {
          en: "Two conservation laws and two unknown velocities leave only one answer for a head-on hit. If the target starts at rest, the result depends on nothing but the ratio of the masses.",
          he: "שני חוקי שימור ושתי מהירויות לא ידועות משאירים תשובה אחת בלבד לפגיעה חזיתית. אם המטרה מתחילה במנוחה, התוצאה תלויה רק ביחס המסות.",
        },
        {
          en: "Three cases are worth remembering. Equal masses swap velocities: this is the trick of [[person:isaac-newton|Newton's]] cradle. A heavy body striking a light one barely slows, and the light one leaves at up to twice its speed. A light body striking a heavy one bounces straight back with almost all its speed, like a rubber ball from a wall. Energy passes across best when the masses match, and poorly when they differ, whichever is the heavier.",
          he: "כדאי לזכור שלושה מקרים. מסות שוות מחליפות מהירויות: זה הסוד של עריסת [[person:isaac-newton|ניוטון]]. גוף כבד שפוגע בגוף קל כמעט לא מאט, והקל יוצא במהירות של עד פי שניים ממהירות הכבד. גוף קל שפוגע בגוף כבד קופץ ישר אחורה כמעט בכל מהירותו, כמו כדור גומי מקיר. האנרגיה עוברת הכי טוב כשהמסות שוות, ועוברת גרוע כשהן שונות, ולא משנה מי הכבד מביניהם.",
        },
        {
          scene: "CollisionOutcomeScene",
          caption: {
            en: "The mass ratio decides everything. The curves give both outgoing velocities as fractions of the incoming one, and the share of kinetic energy handed over. The share reaches 100% only where the masses are equal.",
            he: "יחס המסות קובע הכול. העקומות מראות את שתי המהירויות אחרי הפגיעה כחלק מהמהירות הנכנסת, ואת חלק האנרגיה הקינטית שעבר למטרה. החלק הזה מגיע ל־100% רק כשהמסות שוות.",
          },
        },
        {
          en: "Golf shows the limits of the ideal. A 200 g driver head striking a 46 g ball would send it off at 1.63 times the speed of the club if the hit were elastic. The rules of golf hold drivers to a restitution of about 0.83, which brings the figure down to about 1.49.",
          he: "הגולף מראה את גבולות האידיאל. ראש מחבט של 200 גרם שפוגע בכדור של 46 גרם היה שולח אותו במהירות של פי 1.63 ממהירות המחבט, אילו הפגיעה הייתה אלסטית. חוקי הגולף מגבילים את מקדם השיבה של מחבטים כאלה לכ־0.83, והמספר יורד לכ־1.49.",
        },
      ],
    },
    {
      title: { en: "Off-centre hits and the right angle", he: "פגיעה מהצד והזווית הישרה" },
      blocks: [
        {
          en: "Most collisions are not head-on. When one smooth ball clips another, the push acts along the line joining their centres. The target leaves along that line and the projectile is turned the other way. How far off centre the hit is, the [[term:impact-parameter|impact parameter]], sets both directions.",
          he: "רוב ההתנגשויות אינן חזיתיות. כשכדור חלק פוגע בכדור אחר מהצד, הדחיפה פועלת לאורך הקו שמחבר את המרכזים. המטרה יוצאת לאורך הקו הזה, והקליע מוסט לצד השני. המרחק של הפגיעה מהמרכז, [[term:impact-parameter|פרמטר הפגיעה]], קובע את שני הכיוונים.",
        },
        {
          en: "If the masses are equal and the target was at rest, the two paths always part at 90°. The reason is Pythagoras. Momentum makes the two outgoing velocities add up to the incoming one, as sides of a triangle. Energy makes their squares add up too, and that happens only in a right-angled triangle. The one exception is a head-on hit, where the projectile stops and has no direction. Pool and snooker players use the rule, though spin bends the real path of the cue ball.",
          he: "אם המסות שוות והמטרה הייתה במנוחה, שני המסלולים תמיד נפרדים בזווית של 90°. הסיבה היא משפט פיתגורס. שימור התנע דורש ששתי המהירויות היוצאות יסתכמו למהירות הנכנסת, כמו צלעות של משולש. שימור האנרגיה דורש שגם הריבועים שלהן יסתכמו, וזה קורה רק במשולש ישר זווית. היוצא מן הכלל היחיד הוא פגיעה חזיתית, שבה הקליע נעצר ואין לו כיוון. שחקני ביליארד וסנוקר משתמשים בכלל הזה, אם כי הסיבוב מעקם את המסלול האמיתי של הכדור הלבן.",
        },
        {
          scene: "GlancingCollisionScene",
          caption: {
            en: "Equal masses part at a right angle. The table shows both tracks, and the diagram shows the two outgoing momenta adding up to the incoming one. Change the mass ratio and the angle is no longer 90°.",
            he: "מסות שוות נפרדות בזווית ישרה. השולחן מראה את שני המסלולים, והתרשים מראה איך שני התנעים היוצאים מסתכמים לתנע הנכנס. שנו את יחס המסות והזווית כבר לא תהיה 90°.",
          },
        },
      ],
    },
    {
      title: { en: "Where elastic collisions really exist", he: "איפה התנגשויות אלסטיות באמת קיימות" },
      blocks: [
        {
          en: "Between everyday objects a perfectly elastic collision is an ideal. Hard steel balls come close. A Super Ball springs back to about 92% of the height it was dropped from, so 8% of the energy is gone in a single bounce.",
          he: "בין חפצים יומיומיים התנגשות אלסטית לגמרי היא אידיאל. כדורי פלדה קשים מתקרבים אליו. כדור סופר־בול קופץ חזרה לכ־92% מהגובה שממנו נפל, כך ש־8% מהאנרגיה הולכים לאיבוד בקפיצה אחת.",
        },
        {
          en: "Among atoms the ideal becomes real. An atom can take in energy only in fixed steps. If the collision cannot supply the smallest step, the atom takes none, and the hit is elastic. In 1914 James Franck and Gustav Hertz watched electrons bounce off mercury atoms with almost no loss until they carried 4.9 electronvolts. From there on they could hand that amount over. In the air around you molecules collide billions of times a second, and on average the energy of motion is kept. The [[term:kinetic-theory|kinetic theory]] of gases starts from this picture.",
          he: "בעולם האטומים האידיאל הופך למציאות. אטום יכול לקלוט אנרגיה רק במנות קבועות. אם ההתנגשות לא יכולה לספק את המנה הקטנה ביותר, האטום לא לוקח כלום, והפגיעה אלסטית. ב־1914 ראו ג׳יימס פרנק וגוסטב הרץ אלקטרונים קופצים מאטומי כספית כמעט בלי הפסד, עד שהגיעו ל־4.9 אלקטרון־וולט. משם והלאה הם כבר יכלו למסור את הכמות הזאת. באוויר שסביבכם כל מולקולה מתנגשת מיליארדי פעמים בשנייה, ובממוצע אנרגיית התנועה נשמרת. [[term:kinetic-theory|התאוריה הקינטית]] של הגזים יוצאת מהתמונה הזאת.",
        },
        {
          en: "Scattering experiments read the hidden target from the way projectiles bounce. In 1909 Hans Geiger and Ernest Marsden, working under Ernest Rutherford, saw a few alpha particles turned back by gold foil. Rutherford's analysis of 1911, which treats each encounter as elastic, showed that the atom has a tiny, heavy nucleus. The method is still in use. At the Large Hadron Collider about 28% of proton collisions are elastic: at 13 TeV the TOTEM experiment measured 31.0 of 110.6 millibarns. The rest are inelastic, and most of them make new particles.",
          he: "ניסויי פיזור לומדים על מטרה נסתרת מהאופן שבו קליעים ניתזים ממנה. ב־1909 ראו הנס גייגר וארנסט מרסדן, שעבדו אצל ארנסט רתרפורד, חלקיקי אלפא בודדים שחזרו אחורה מעלה זהב. הניתוח של רתרפורד מ־1911, שמתייחס לכל מפגש כאלסטי, הראה שלאטום יש גרעין זעיר וכבד. השיטה עדיין בשימוש. במאיץ ההדרונים הגדול כ־28% מהתנגשויות הפרוטונים הן אלסטיות: ב־13 TeV מדד ניסוי TOTEM ‏31.0 מתוך 110.6 מיליבארן. השאר אינן אלסטיות, וברובן נוצרים חלקיקים חדשים.",
        },
      ],
    },
    {
      title: { en: "Slowing neutrons", he: "להאט נייטרונים" },
      blocks: [
        {
          en: "Many nuclear reactors need slow neutrons, and elastic collisions do the slowing. A neutron loses most energy to a nucleus of its own mass, so light nuclei work best. This is why reactors use water, heavy water or graphite as a *moderator*. Heavy nuclei barely slow a neutron at all, just as a ball keeps its speed when it bounces off a wall.",
          he: "כורים גרעיניים רבים צריכים נייטרונים איטיים, והתנגשויות אלסטיות הן שמאטות אותם. נייטרון מאבד הכי הרבה אנרגיה לגרעין שמסתו כמו שלו, ולכן גרעינים קלים עובדים הכי טוב. זו הסיבה שכורים משתמשים במים, במים כבדים או בגרפיט כ*מאט*. גרעינים כבדים כמעט לא מאטים נייטרון, בדיוק כמו שכדור שומר על מהירותו כשהוא קופץ מקיר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_1' = \\frac{m_1 - m_2}{m_1 + m_2}\\,v_1",
      text: {
        en: "Velocity of the projectile after a head-on hit on a target at rest. It is zero for equal masses and negative, a bounce back, when the target is heavier.",
        he: "מהירות הקליע אחרי פגיעה חזיתית במטרה נחה. היא אפס כשהמסות שוות, ושלילית, כלומר קפיצה אחורה, כשהמטרה כבדה יותר.",
      },
      topic: {
        branchSlug: "classical-mechanics",
        topicSlug: "momentum-and-collisions",
      },
    },
    {
      tex: "v_2' = \\frac{2 m_1}{m_1 + m_2}\\,v_1",
      text: {
        en: "Velocity of the target. It can never exceed twice the velocity of the projectile.",
        he: "מהירות המטרה. היא לעולם לא עולה על פי שניים ממהירות הקליע.",
      },
    },
    {
      tex: "v_1 - v_2 = v_2' - v_1'",
      text: {
        en: "The speed of approach equals the speed of separation. This holds for any head-on elastic collision, whether or not the target was at rest.",
        he: "מהירות ההתקרבות שווה למהירות ההתרחקות. זה נכון לכל התנגשות אלסטית חזיתית, גם אם המטרה לא הייתה במנוחה.",
      },
    },
    {
      tex: "\\frac{K_2}{K_1} = \\frac{4\\,m_1 m_2}{(m_1 + m_2)^{2}}",
      text: {
        en: "The share of kinetic energy handed to a target at rest in a head-on hit. Swap the two masses and it stays the same.",
        he: "חלק האנרגיה הקינטית שעובר למטרה נחה בפגיעה חזיתית. אם מחליפים בין שתי המסות, הוא לא משתנה.",
      },
    },
  ],
  table: {
    title: { en: "How nuclei slow a neutron", he: "איך גרעינים מאטים נייטרון" },
    intro: {
      en: "A fission neutron starts at about 2 MeV and is slowed to 0.025 eV, the energy of thermal motion at room temperature. The last column is ln(2 MeV / 0.025 eV) divided by the average logarithmic loss per hit. Only elastic hits on nuclei at rest are counted. Measured or simulated averages differ a little, and a good moderator must also absorb few neutrons.",
      he: "נייטרון מביקוע מתחיל בכ־2 MeV ומואט ל־0.025 eV, אנרגיית התנועה התרמית בטמפרטורת החדר. העמודה האחרונה היא ln(2 MeV / 0.025 eV) חלקי ההפסד הלוגריתמי הממוצע בפגיעה. נספרות רק פגיעות אלסטיות בגרעינים נחים. ממוצעים שנמדדו או חושבו בסימולציה שונים במקצת, ומאט טוב צריך גם לבלוע מעט נייטרונים.",
    },
    header: [
      { en: "Nucleus", he: "גרעין" },
      { en: "Mass number", he: "מספר מסה" },
      { en: "Largest energy loss in one hit", he: "הפסד האנרגיה הגדול ביותר בפגיעה אחת" },
      { en: "Average logarithmic loss per hit", he: "הפסד לוגריתמי ממוצע בפגיעה" },
      { en: "Hits needed", he: "מספר הפגיעות הדרוש" },
    ],
    rows: [
      [{ en: "Hydrogen", he: "מימן" }, "1", "100%", "1.000", "18"],
      [{ en: "Deuterium", he: "דאוטריום" }, "2", "88.9%", "0.725", "25"],
      [{ en: "Beryllium", he: "בריליום" }, "9", "36.0%", "0.207", "88"],
      [{ en: "Carbon", he: "פחמן" }, "12", "28.4%", "0.158", "115"],
      [{ en: "Iron", he: "ברזל" }, "56", "6.9%", "0.035", "516"],
      [{ en: "Uranium", he: "אורניום" }, "238", "1.7%", "0.008", "2172"],
    ],
  },
  timeline: [
    {
      year: "1668–1669",
      title: { en: "Three answers for the Royal Society", he: "שלוש תשובות לחברה המלכותית" },
      text: {
        en: "The Society asks for the laws of collision. [[person:john-wallis|John Wallis]] treats bodies that do not rebound. Christopher Wren and [[person:christiaan-huygens|Christiaan Huygens]] separately find the rules for elastic ones, and Huygens notes that mass times speed squared adds up to the same total before and after.",
        he: "החברה מבקשת את חוקי ההתנגשות. [[person:john-wallis|ג׳ון ואליס]] מטפל בגופים שלא קופצים חזרה. כריסטופר רן ו[[person:christiaan-huygens|כריסטיאן הויגנס]] מוצאים, כל אחד לחוד, את הכללים לגופים אלסטיים, והויגנס מציין שהסכום של מסה כפול ריבוע המהירות שווה לפני הפגיעה ואחריה.",
      },
    },
    {
      year: "1673",
      title: { en: "Mariotte swings colliding balls", he: "מריוט מנדנד כדורים מתנגשים" },
      text: {
        en: "Edme Mariotte publishes his experiments with balls hung as pendulums. Newton credits him in the *Principia*.",
        he: "אדם מריוט מפרסם את ניסוייו בכדורים תלויים כמטוטלות. ניוטון מזכיר אותו ב*פרינקיפיה*.",
      },
    },
    {
      year: "1860",
      title: { en: "Maxwell builds a gas from elastic spheres", he: "מקסוול בונה גז מכדורים אלסטיים" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] works out how the speeds of countless perfectly elastic spheres are shared out, and the result describes a real gas.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מחשב איך מתחלקות המהירויות בין אינספור כדורים אלסטיים לגמרי, והתוצאה מתארת גז אמיתי.",
      },
    },
    {
      year: "1909–1911",
      title: { en: "The nucleus is found", he: "הגרעין מתגלה" },
      text: {
        en: "Geiger and Marsden see alpha particles scattered back from gold. Two years later Rutherford explains it with a small, heavy nucleus.",
        he: "גייגר ומרסדן רואים חלקיקי אלפא שניתזים חזרה מזהב. שנתיים אחר כך רתרפורד מסביר זאת בגרעין קטן וכבד.",
      },
    },
    {
      year: "1923",
      title: { en: "Light bounces like a ball", he: "האור ניתז כמו כדור" },
      text: {
        en: "[[person:arthur-compton|Arthur Compton]] explains the change of wavelength of scattered X-rays as a collision of one photon with one electron, with energy and momentum both conserved.",
        he: "[[person:arthur-compton|ארתור קומפטון]] מסביר את השינוי באורך הגל של קרני X מפוזרות כהתנגשות של פוטון אחד באלקטרון אחד, שבה נשמרים גם האנרגיה וגם התנע.",
      },
    },
    {
      year: "1932",
      title: { en: "Chadwick weighs the neutron", he: "צ׳דוויק שוקל את הנייטרון" },
      text: {
        en: "James Chadwick studies the nuclei knocked loose by an unknown radiation. The way light and heavier nuclei recoil shows that it is made of neutral particles about as heavy as a proton.",
        he: "ג׳יימס צ׳דוויק חוקר גרעינים שקרינה לא מוכרת מעיפה ממקומם. הרתיעה של גרעינים קלים וכבדים יותר מראה שהקרינה עשויה מחלקיקים נייטרליים שמסתם בערך כמסת הפרוטון.",
      },
    },
    {
      year: "1934",
      title: { en: "Fermi slows neutrons", he: "פרמי מאט נייטרונים" },
      text: {
        en: "In Rome Enrico Fermi's group finds that paraffin, rich in hydrogen, slows neutrons by collisions and makes them far better at causing some nuclear reactions.",
        he: "ברומא מגלה הקבוצה של אנריקו פרמי שפרפין, שעשיר במימן, מאט נייטרונים בהתנגשויות, ושנייטרונים איטיים גורמים לתגובות גרעיניות מסוימות הרבה יותר טוב.",
      },
    },
    {
      year: "1967",
      title: { en: "Newton's cradle gets its name", he: "עריסת ניוטון מקבלת את שמה" },
      text: {
        en: "The English actor Simon Prebble gives the name to a desk toy. The physics in it goes back to Mariotte and Huygens, not to Newton alone.",
        he: "השחקן האנגלי סיימון פרבל נותן את השם לצעצוע שולחני. הפיזיקה שבו מגיעה ממריוט ומהויגנס, לא רק מניוטון.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between elastic and inelastic collisions?",
        he: "מה ההבדל בין התנגשות אלסטית להתנגשות לא אלסטית?",
      },
      answer: {
        en: "Both conserve momentum. An elastic collision also conserves kinetic energy, while an inelastic one turns part of it into heat, sound or deformation.",
        he: "בשתיהן התנע נשמר. בהתנגשות אלסטית נשמרת גם האנרגיה הקינטית, ובהתנגשות לא אלסטית חלק ממנה הופך לחום, לקול או לעיוות.",
      },
    },
    {
      question: { en: "Is Newton's cradle an elastic collision?", he: "האם עריסת ניוטון היא התנגשות אלסטית?" },
      answer: {
        en: "Very nearly. Steel balls return most of the energy at each click, but a little is lost every time, so the cradle comes to rest after a while.",
        he: "כמעט. כדורי פלדה מחזירים את רוב האנרגיה בכל נקישה, אבל מעט הולך לאיבוד בכל פעם, ולכן העריסה נעצרת אחרי זמן מה.",
      },
    },
    {
      question: { en: "Why do equal masses exchange velocities?", he: "למה מסות שוות מחליפות מהירויות?" },
      answer: {
        en: "It is the only result, apart from missing each other, that keeps both the momentum and the kinetic energy. The moving ball stops and the other leaves with its velocity.",
        he: "זו התוצאה היחידה, מלבד החמצה, ששומרת גם על התנע וגם על האנרגיה הקינטית. הכדור הנע נעצר, והשני יוצא במהירות שלו.",
      },
    },
    {
      question: { en: "Are collisions between gas molecules elastic?", he: "האם התנגשויות בין מולקולות גז הן אלסטיות?" },
      answer: {
        en: "On average, yes. Single hits can trade motion for rotation or vibration, but in a gas at a steady temperature as much comes back as goes in.",
        he: "בממוצע, כן. פגיעה בודדת יכולה להמיר תנועה לסיבוב או לתנודה, אבל בגז בטמפרטורה קבועה חוזר בדיוק כמה שנכנס.",
      },
    },
  ],
  related: [
    "inelastic-collision",
    "coefficient-of-restitution",
    "momentum",
    "kinetic-energy",
    "impact-parameter",
    "kinetic-theory",
    "compton-shift",
    "conservation-of-energy",
  ],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/8-6-collisions-of-point-masses-in-two-dimensions",
      label: { en: "Collisions of point masses in two dimensions", he: "התנגשויות של מסות נקודתיות בשני ממדים" },
      publisher: "OpenStax",
    },
    {
      url: "https://makingscience.royalsociety.org/items/clp_3i_43/paper-lex-naturae-de-collisione-corporum-the-law-of-nature-concerning-the-collision-of-bodies-by-christopher-wren",
      label: { en: "Wren's paper on the law of collision, 1668", he: "המאמר של רן על חוק ההתנגשות, 1668" },
      publisher: "The Royal Society",
    },
    {
      url: "https://history.aip.org/exhibits/rutherford/sections/alpha-particles-atom.html",
      label: { en: "Alpha Particles and the Atom", he: "חלקיקי אלפא והאטום" },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://www.aps.org/apsnews/2007/05/may-1932-chadwick-discovery-neutron",
      label: { en: "Chadwick and the discovery of the neutron", he: "צ׳דוויק וגילוי הנייטרון" },
      publisher: "American Physical Society",
    },
    {
      url: "https://arxiv.org/abs/1712.06153",
      label: {
        en: "Elastic, inelastic and total proton cross-sections at 13 TeV, TOTEM",
        he: "חתכי פעולה אלסטיים, לא אלסטיים וכוללים של פרוטונים ב־13 TeV, TOTEM",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.nuclear-power.com/glossary/neutron-moderatoraverage-logarithmic-energy-decrement",
      label: { en: "Average logarithmic energy decrement", he: "ההפסד הלוגריתמי הממוצע של אנרגיה" },
      publisher: "Nuclear Power",
    },
  ],
};
