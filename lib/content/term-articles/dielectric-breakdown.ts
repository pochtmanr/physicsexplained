import type { TermArticle } from "./types";

export const dielectricBreakdown: TermArticle = {
  seo: {
    title: { en: "What Is Dielectric Breakdown? Air, Sparks, Paschen's Curve", he: "מהי פריצה חשמלית? אוויר, ניצוצות ועקומת פאשן" },
    description: {
      en: "Dielectric breakdown is when an insulator starts to conduct in a strong field. Why air gives way near 3 MV/m, Paschen's law, and a table of strengths.",
      he: "פריצה חשמלית היא הרגע שבו מבודד מתחיל להוליך בשדה חזק. למה האוויר נכנע ליד ⁦3 MV/m⁩, מהו חוק פאשן, וטבלת חוזק של חומרים.",
    },
  },
  definition: [
    {
      en: "Dielectric breakdown is the sudden change of an insulator into a conductor when the [[term:electric-field|electric field]] in it becomes too strong. In air it is seen as a spark or as lightning. In a solid, such as plastic or glass, it usually leaves a permanent hole or track.",
      he: "פריצה חשמלית היא הפיכה פתאומית של מבודד למוליך, כש[[term:electric-field|השדה החשמלי]] בתוכו נעשה חזק מדי. באוויר רואים אותה כניצוץ או כברק. במוצק, כמו פלסטיק או זכוכית, היא משאירה בדרך כלל חור או מסלול שרוף לתמיד.",
    },
    {
      en: "The greatest field a material can stand is its *dielectric strength*. For dry air at sea level it is about 3 million volts per metre, if the gap is around a centimetre wide. That is 30,000 volts for one centimetre.",
      he: "השדה הגדול ביותר שחומר עומד בו הוא *החוזק הדיאלקטרי* שלו. לאוויר יבש בגובה פני הים הוא בערך 3 מיליון וולט למטר, כשרוחב המרווח הוא סנטימטר בערך. אלה 30,000 וולט לסנטימטר אחד.",
    },
    {
      en: "The figure below is for air. It shows the voltage at which a spark jumps between two flat metal plates. The voltage depends on how far apart they are and on the pressure of the air, but only through the product of the two. This is *Paschen's law*.",
      he: "האיור הבא עוסק באוויר. הוא מראה באיזה מתח קופץ ניצוץ בין שני לוחות מתכת שטוחים. המתח תלוי במרחק ביניהם ובלחץ האוויר, אבל רק דרך המכפלה של השניים. זהו *חוק פאשן*.",
    },
    {
      scene: "PaschenCurveScene",
      caption: {
        en: "Air breaks down most easily at one product of pressure and gap. Change the two and see the voltage a spark needs. The curve has a lowest point at 327 volts: by this law no smaller voltage makes a spark. Both scales go in powers of ten.",
        he: "האוויר נפרץ הכי בקלות במכפלה אחת של לחץ ומרווח. שנו את שניהם וראו איזה מתח דרוש לניצוץ. הנקודה הנמוכה בעקומה היא ב־327 וולט: לפי החוק הזה, שום מתח קטן יותר לא יוצר ניצוץ. שני הצירים עולים בחזקות של עשר.",
      },
    },
    {
      en: "A spark from a door handle is the same process. To cross even one millimetre of air between flat surfaces takes some 4,600 volts. It does little harm because very little charge is behind it.",
      he: "ניצוץ מידית של דלת הוא אותו תהליך. כדי לחצות אפילו מילימטר אחד של אוויר בין משטחים שטוחים דרושים בערך 4,600 וולט. הנזק קטן כי יש מאחוריו מעט מאוד מטען.",
    },
  ],
  sections: [
    {
      title: { en: "How does air turn into a conductor?", he: "איך אוויר הופך למוליך?" },
      blocks: [
        {
          en: "There are always a few free electrons in air, set free by natural radioactivity and by radiation from space. A field speeds them up. An electron that gathers enough energy before its next collision knocks another electron out of a molecule. Now there are two, and both can do the same again. This growing crowd is an *electron avalanche*.",
          he: "באוויר יש תמיד כמה אלקטרונים חופשיים, ששחררו הרדיואקטיביות הטבעית והקרינה מהחלל. שדה מאיץ אותם. אלקטרון שצובר מספיק אנרגיה לפני ההתנגשות הבאה מעיף אלקטרון נוסף ממולקולה. עכשיו יש שניים, ושניהם יכולים לעשות אותו דבר. ההמון הגדל הזה נקרא *מפולת אלקטרונים*.",
        },
        {
          en: "One avalanche is over in a moment, when its electrons reach the positive plate. For a lasting current, something must start the next one. The molecules that lost an electron are now positive ions. They drift to the negative plate, and a few of them free a new electron there.",
          he: "מפולת אחת נגמרת בן רגע, כשהאלקטרונים שלה מגיעים ללוח החיובי. כדי שהזרם יימשך, משהו צריך להתחיל את המפולת הבאה. המולקולות שאיבדו אלקטרון הן עכשיו יונים חיוביים. הם נסחפים אל הלוח השלילי, וכמה מהם משחררים שם אלקטרון חדש.",
        },
        {
          scene: "AvalancheScene",
          caption: {
            en: "One electron starts an avalanche in thin air. Raise the voltage and see how many electrons arrive at the positive plate. The graph shows how many new starters the ions make. When that reaches one, the gas has broken down.",
            he: "אלקטרון אחד מתחיל מפולת באוויר דליל. העלו את המתח וראו כמה אלקטרונים מגיעים ללוח החיובי. הגרף מראה כמה אלקטרונים חדשים, שיכולים לפתוח מפולת נוספת, משחררים היונים. כשהמספר מגיע לאחד, הגז נפרץ.",
          },
        },
        {
          en: "The step is sharp because growth of this kind is exponential. In the figure, raising the voltage from 700 to 876 volts multiplies the electrons by about fifteen.",
          he: "המעבר חד, כי גידול כזה הוא אקספוננציאלי. באיור, העלאת המתח מ־700 ל־876 וולט מגדילה את מספר האלקטרונים בערך פי חמישה־עשר.",
        },
        {
          en: "In air at normal pressure and over longer gaps, breakdown is faster than this. The avalanche becomes so dense that its own field sets off more avalanches, and a thin conducting channel grows across the gap.",
          he: "באוויר בלחץ רגיל ובמרווחים ארוכים יותר, הפריצה מהירה יותר מזה. המפולת נעשית צפופה כל כך, שהשדה שלה עצמה מתחיל מפולות נוספות, וערוץ מוליך דק צומח לרוחב המרווח.",
        },
      ],
    },
    {
      title: { en: "Why is the limit of air not a single number?", he: "למה הגבול של האוויר אינו מספר אחד?" },
      blocks: [
        {
          en: "What counts is the energy an electron gains between two collisions. Its [[term:mean-free-path|free path]] is longer in thin air, so a weaker field is enough. A gap of a centimetre therefore sparks at a lower voltage on a high mountain than at sea level.",
          he: "מה שקובע הוא האנרגיה שאלקטרון צובר בין שתי התנגשויות. באוויר דליל [[term:mean-free-path|המהלך החופשי]] שלו ארוך יותר, ולכן מספיק שדה חלש יותר. לכן על הר גבוה, במרווח של סנטימטר, ניצוץ קופץ במתח נמוך יותר מאשר בגובה פני הים.",
        },
        {
          en: "The size of the gap matters too. An avalanche needs room to grow, so in a small gap the field has to be stronger. At sea level it is about 3.1 MV/m for a gap of 1 cm, 4.6 MV/m for 1 mm and nearly 9 MV/m for 0.1 mm. Over very long gaps between flat plates it falls to about 2.4 MV/m.",
          he: "גם גודל המרווח חשוב. מפולת צריכה מקום כדי לגדול, ולכן במרווח קטן השדה צריך להיות חזק יותר. בגובה פני הים הוא בערך ⁦3.1 MV/m⁩ למרווח של ⁦1 cm⁩, ‏⁦4.6 MV/m⁩ ל־⁦1 mm⁩ וכמעט ⁦9 MV/m⁩ ל־⁦0.1 mm⁩. במרווחים ארוכים מאוד בין לוחות שטוחים הוא יורד לכ־⁦2.4 MV/m⁩.",
        },
        {
          en: "In very thin gas, or in a gap that is shorter still, an electron crosses almost without a collision. Then the voltage needed goes up again. That is the steep branch of Paschen's curve, and one reason why a good vacuum insulates so well.",
          he: "בגז דליל מאוד, או במרווח קצר עוד יותר, אלקטרון חוצה כמעט בלי שום התנגשות. אז המתח הדרוש עולה שוב. זה הענף התלול של עקומת פאשן, וזו אחת הסיבות לכך שריק טוב מבודד כל כך היטב.",
        },
        {
          en: "All this is for smooth, flat plates. Near a sharp point the field is far stronger than the average over the gap. The air breaks down there first, with a faint glow called a *corona*, or with a spark. The [[term:lightning-rod|lightning rod]] is a well-known case. The [[/electromagnetism/conductors-and-shielding|topic on conductors]] shows why points have strong fields.",
          he: "כל זה נכון ללוחות חלקים ושטוחים. ליד חוד השדה חזק בהרבה מהממוצע במרווח. שם האוויר נפרץ ראשון, בזוהר חלש שנקרא *קורונה* או בניצוץ. [[term:lightning-rod|כליא ברק]] הוא דוגמה מוכרת. [[/electromagnetism/conductors-and-shielding|הנושא על מוליכים]] מראה למה השדה ליד חודים חזק.",
        },
      ],
    },
    {
      title: { en: "What happens in solids?", he: "מה קורה במוצקים?" },
      blocks: [
        {
          en: "Many solids are much stronger than air. Teflon and mica stand from tens of millions to more than a hundred million volts per metre. But the damage stays. The current melts, burns or cracks a path and the insulation is ruined, while air recovers when the spark is over.",
          he: "מוצקים רבים חזקים בהרבה מאוויר. טפלון ונציץ (מיקה) עומדים בעשרות מיליוני וולט למטר, ואפילו ביותר ממאה מיליון. אבל הנזק נשאר. הזרם מתיך, שורף או סודק לעצמו דרך, והבידוד נהרס. אוויר, לעומת זאת, מתאושש כשהניצוץ נגמר.",
        },
        {
          en: "Real samples fail well below the strength of the perfect material, because they contain tiny defects. Breakdown begins at the point where the field first exceeds what the material there can stand. The measured strength also depends on the thickness of the layer, the shape of the metal and how fast the voltage is raised.",
          he: "דגימות אמיתיות נכשלות הרבה מתחת לחוזק של החומר המושלם, כי יש בהן פגמים זעירים. הפריצה מתחילה בנקודה שבה השדה עובר ראשון את מה שהחומר עומד בו באותו מקום. החוזק שמודדים תלוי גם בעובי השכבה, בצורת המתכת ובמהירות שבה מעלים את המתח.",
        },
        {
          en: "This sets a limit to every [[term:capacitor|capacitor]]. The voltage it can take is the strength of its insulator times the thickness. A thinner layer gives more capacitance but takes less voltage. The [[/electromagnetism/capacitance-and-field-energy|topic on capacitance]] works out how much energy this allows.",
          he: "מכאן הגבול של כל [[term:capacitor|קבל]]. המתח שהוא עומד בו הוא החוזק של המבודד כפול העובי שלו. שכבה דקה יותר נותנת קיבול גדול יותר, אבל עומדת בפחות מתח. [[/electromagnetism/capacitance-and-field-energy|הנושא על קיבול]] מחשב כמה אנרגיה אפשר לאגור כך.",
        },
      ],
    },
    {
      title: { en: "Where does it matter?", he: "איפה זה חשוב?" },
      blocks: [
        {
          en: "It limits the voltage that a charged object can hold in air. A smooth metal ball with a radius of 15 cm cannot go much above 450,000 volts, because the field at its surface is then 3 MV/m. This is why the domes of electrostatic generators are large and round.",
          he: "הפריצה מגבילה את המתח שגוף טעון יכול להחזיק באוויר. כדור מתכת חלק ברדיוס ⁦15 cm⁩ לא יכול לעבור בהרבה את 450,000 הוולט, כי אז השדה על פניו הוא ⁦3 MV/m⁩. לכן הכיפות של גנרטורים אלקטרוסטטיים גדולות ועגולות.",
        },
        {
          en: "High-voltage switches are often filled with a gas that resists breakdown better than air. Sulphur hexafluoride stands about three times the field, so the equipment can be smaller. It is also the most potent greenhouse gas known.",
          he: "מפסקי מתח גבוה ממלאים לעיתים קרובות בגז שעמיד בפני פריצה יותר מאוויר. גופרית שש־פלואורית עומדת בשדה חזק בערך פי שלושה, ולכן הציוד יכול להיות קטן יותר. היא גם גז החממה החזק ביותר שמוכר לנו.",
        },
        {
          en: "Sometimes breakdown is wanted. Spark plugs light the fuel in petrol engines. Fluorescent and neon lamps glow because the thin gas in them has broken down. Surge protectors use a gap that conducts only when the voltage gets too high.",
          he: "לפעמים רוצים את הפריצה. מצתים מציתים את הדלק במנועי בנזין. נורות פלואורסצנטיות ונורות ניאון זוהרות כי הגז הדליל שבהן נפרץ. מגיני נחשולי מתח משתמשים במרווח שמוליך רק כשהמתח גבוה מדי.",
        },
        {
          en: "Lightning is breakdown on a scale of kilometres. The fields inside storm clouds are not usually strong enough to begin a flash by themselves, and how one gets started is still being studied.",
          he: "ברק הוא פריצה בקנה מידה של קילומטרים. השדות בתוך ענני סערה בדרך כלל לא חזקים מספיק כדי להתחיל ברק בעצמם, ואיך הוא בכל זאת מתחיל היא שאלה שעדיין חוקרים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V_{\\text{max}} = E_{\\text{max}}\\,d",
      text: {
        en: "Greatest voltage across a layer of thickness d between flat plates, with E the dielectric strength. For air use the strength that belongs to that gap.",
        he: "המתח הגדול ביותר על שכבה בעובי d בין לוחות שטוחים, כאשר E הוא החוזק הדיאלקטרי. לאוויר יש להציב את החוזק שמתאים למרווח הזה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "V = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\!\\left[\\ln\\!\\left(1 + \\frac{1}{\\gamma}\\right)\\right]}",
      text: {
        en: "Paschen's law. V is the breakdown voltage, p the pressure and d the gap. A and B are measured for each gas, and γ is the number of electrons that one ion frees at the negative plate. It fails for gaps in air below about 10 µm and for very long ones.",
        he: "חוק פאשן. V הוא מתח הפריצה, p הלחץ ו־d המרווח. A ו־B נמדדים לכל גז, ו־γ הוא מספר האלקטרונים שיון אחד משחרר בלוח השלילי. החוק לא נכון למרווחי אוויר קטנים מ־⁦10 µm⁩ בערך, וגם לא למרווחים ארוכים מאוד.",
      },
    },
    {
      tex: "\\gamma\\left(e^{\\alpha d} - 1\\right) = 1",
      text: {
        en: "Townsend's condition for breakdown. α is the number of ionising collisions that one electron makes per metre. The ions of each avalanche must free exactly one new electron.",
        he: "תנאי הפריצה של טאונסנד. α הוא מספר ההתנגשויות המייננות של אלקטרון אחד לכל מטר. היונים של כל מפולת צריכים לשחרר בדיוק אלקטרון חדש אחד.",
      },
    },
    {
      tex: "V_{\\text{max}} = E_{\\text{max}}\\,R",
      text: {
        en: "Greatest potential of a smooth metal ball of radius R standing alone in air, with E about 3 MV/m. For a radius of 1 cm it is about 30 kV. Very small balls and points stand a stronger field than this.",
        he: "הפוטנציאל הגבוה ביותר של כדור מתכת חלק ברדיוס R שעומד לבדו באוויר, כאשר E הוא בערך ⁦3 MV/m⁩. לרדיוס של ⁦1 cm⁩ הוא ⁦30 kV⁩ בערך. כדורים קטנים מאוד וחודים עומדים בשדה חזק מזה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
  ],
  table: {
    title: { en: "Dielectric strength of common materials", he: "החוזק הדיאלקטרי של חומרים נפוצים" },
    intro: {
      en: "Typical values from one textbook table. They depend on thickness, purity and how the test is done, so other tables differ. The last column is the strength times 0.1 mm.",
      he: "ערכים אופייניים מטבלה של ספר לימוד אחד. הם תלויים בעובי, בטוהר ובשיטת הבדיקה, ולכן בטבלאות אחרות יש ערכים אחרים. העמודה האחרונה היא החוזק כפול ⁦0.1 mm⁩.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Strength (MV/m)", he: "חוזק (⁦MV/m⁩)" },
      { en: "Dielectric constant", he: "המקדם הדיאלקטרי" },
      { en: "Voltage across 0.1 mm", he: "המתח על ⁦0.1 mm⁩" },
    ],
    rows: [
      [{ en: "Dry air (gap about 1 cm)", he: "אוויר יבש (מרווח של ⁦1 cm⁩ בערך)" }, "3.0", "1.0006", { en: "300 V by this rule; in fact about 900 V", he: "⁦300 V⁩ לפי הכלל הזה; בפועל ⁦900 V⁩ בערך" }],
      [{ en: "Paraffin", he: "פרפין" }, "11", "2.3", "1.1 kV"],
      [{ en: "Nylon", he: "ניילון" }, "14", "3.4", "1.4 kV"],
      [{ en: "Pyrex glass", he: "זכוכית פיירקס" }, "14", "5.6", "1.4 kV"],
      [{ en: "Paper", he: "נייר" }, "16", "3.7", "1.6 kV"],
      [{ en: "Polystyrene", he: "פוליסטירן" }, "19.7", "2.56", "2.0 kV"],
      [{ en: "Bakelite", he: "בקליט" }, "24", "4.9", "2.4 kV"],
      [{ en: "Teflon", he: "טפלון" }, "60 – 173", "2.1", "6 – 17 kV"],
      [{ en: "Mica", he: "נציץ (מיקה)" }, "118", "6.0", "12 kV"],
      [{ en: "Diamond", he: "יהלום" }, "2000", "5.5", "200 kV"],
    ],
  },
  timeline: [
    {
      year: "1752",
      title: { en: "Lightning is a spark", he: "ברק הוא ניצוץ" },
      text: {
        en: "On 10 May, at Marly near Paris, sparks are drawn from an iron rod under a storm cloud, as [[person:benjamin-franklin|Benjamin Franklin]] had proposed. The flash in the sky and the spark in the laboratory are the same thing.",
        he: "ב־10 במאי, במארלי שליד פריז, מפיקים ניצוצות ממוט ברזל מתחת לענן סערה, כפי שהציע [[person:benjamin-franklin|בנג׳מין פרנקלין]]. הברק בשמיים והניצוץ במעבדה הם אותו דבר.",
      },
    },
    {
      year: "1889",
      title: { en: "Paschen's law", he: "חוק פאשן" },
      text: {
        en: "Friedrich Paschen in Germany measures the sparking voltage in air, hydrogen and carbon dioxide, and finds that it depends on the product of pressure and gap.",
        he: "פרידריך פאשן בגרמניה מודד את המתח שבו קופץ ניצוץ באוויר, במימן ובפחמן דו־חמצני, ומוצא שהוא תלוי במכפלה של הלחץ והמרווח.",
      },
    },
    {
      year: { en: "about 1897", he: "1897 בערך" },
      title: { en: "Electrons that free electrons", he: "אלקטרונים שמשחררים אלקטרונים" },
      text: {
        en: "At the Cavendish Laboratory in Cambridge John Townsend begins the work in which he finds how the current in a gas grows: electrons free other electrons in collisions.",
        he: "במעבדת קוונדיש בקיימברידג׳ ג׳ון טאונסנד מתחיל את העבודה שבה הוא מגלה איך גדל הזרם בגז: אלקטרונים משחררים בהתנגשויות אלקטרונים אחרים.",
      },
    },
    {
      year: "1910",
      title: { en: "The law explained", he: "ההסבר לחוק" },
      text: {
        en: "Townsend's book *The Theory of Ionization of Gases by Collision* sets out the avalanche and the part played by the ions. Paschen's law follows from the two.",
        he: "ספרו של טאונסנד, *The Theory of Ionization of Gases by Collision*, מתאר את המפולת ואת חלקם של היונים. משני אלה נובע חוק פאשן.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How many volts does it take to jump 1 cm of air?", he: "כמה וולט דרושים כדי לקפוץ ⁦1 cm⁩ של אוויר?" },
      answer: {
        en: "About 30,000 volts between smooth, flat surfaces in dry air at sea level. Between sharp points it takes less.",
        he: "בערך 30,000 וולט בין משטחים חלקים ושטוחים באוויר יבש בגובה פני הים. בין חודים דרוש פחות.",
      },
    },
    {
      question: { en: "Can 230 volts from the mains jump across air?", he: "האם 230 וולט מהשקע יכולים לקפוץ באוויר?" },
      answer: {
        en: "Not between two flat contacts that are already clearly apart. Its peak is about 325 volts, just under the lowest point of the curve. The law fails for gaps of a few thousandths of a millimetre, and it says nothing about touching a live part, which can kill. An arc that starts while contacts are opening is another matter, because the current is already flowing.",
        he: "לא בין שני מגעים שטוחים שכבר יש ביניהם מרווח ברור. השיא של המתח הזה הוא 325 וולט בערך, קצת מתחת לנקודה הנמוכה בעקומה. החוק לא נכון למרווחים של כמה אלפיות המילימטר, והוא לא אומר דבר על נגיעה בחלק שנמצא תחת מתח: נגיעה כזאת יכולה להרוג. קשת שנוצרת בזמן שמגעים נפתחים היא עניין אחר, כי הזרם כבר זורם.",
      },
    },
    {
      question: { en: "What is the difference between dielectric strength and dielectric constant?", he: "מה ההבדל בין חוזק דיאלקטרי למקדם דיאלקטרי?" },
      answer: {
        en: "The strength is the field at which the insulator fails. The [[term:dielectric-constant|constant]] tells how much the insulator weakens a field that it withstands. A high value of one does not mean a high value of the other.",
        he: "החוזק הוא השדה שבו המבודד נכשל. [[term:dielectric-constant|המקדם]] אומר פי כמה המבודד מחליש שדה שהוא עומד בו. ערך גבוה של האחד לא אומר שגם השני גבוה.",
      },
    },
    {
      question: { en: "Does air recover after a spark?", he: "האם האוויר מתאושש אחרי ניצוץ?" },
      answer: {
        en: "Yes. When the current stops, electrons and ions find each other again and the air insulates as before. In a solid the damage is permanent.",
        he: "כן. כשהזרם נפסק, אלקטרונים ויונים מתחברים מחדש והאוויר מבודד כמו קודם. במוצק הנזק נשאר לתמיד.",
      },
    },
  ],
  related: ["electric-field", "electrical-conductor", "dielectric-constant", "dielectric-term", "capacitor", "lightning-rod", "mean-free-path", "volt"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Paschen%27s_law",
      label: { en: "Paschen's law, with the constants for air", he: "חוק פאשן, עם הקבועים לאוויר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://archive.nptel.ac.in/content/storage2/courses/108104048/lecture6/slide1.htm",
      label: { en: "High Voltage Engineering, lecture 6: breakdown of air in a uniform field", he: "הנדסת מתח גבוה, הרצאה 6: פריצת האוויר בשדה אחיד" },
      publisher: "NPTEL",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric",
      label: { en: "Table of dielectric constants and strengths", he: "טבלה של מקדמים דיאלקטריים וחוזק דיאלקטרי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_breakdown",
      label: { en: "Electrical breakdown in gases, liquids and solids", he: "פריצה חשמלית בגזים, בנוזלים ובמוצקים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dielectric_strength",
      label: { en: "Dielectric strength and what it depends on", he: "חוזק דיאלקטרי ובמה הוא תלוי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Townsend_discharge",
      label: { en: "Townsend's avalanche", he: "המפולת של טאונסנד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sulfur_hexafluoride",
      label: { en: "Sulphur hexafluoride in electrical equipment", he: "גופרית שש־פלואורית בציוד חשמלי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lightning",
      label: { en: "Lightning and how it starts", he: "ברק ואיך הוא מתחיל" },
      publisher: "Wikipedia",
    },
  ],
};
