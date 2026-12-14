import type { TermArticle } from "./types";

export const faradayCage: TermArticle = {
  seo: {
    title: {
      en: "What Is a Faraday Cage? How It Works and What It Blocks",
      he: "מהו כלוב פאראדיי? איך הוא עובד ומה הוא חוסם",
    },
    description: {
      en: "A Faraday cage is a metal enclosure that keeps electric fields out. Why a car protects you from lightning, how big the holes may be, and what gets through.",
      he: "כלוב פאראדיי הוא מעטפת מתכת שלא נותנת לשדות חשמליים להיכנס. למה מכונית מגינה מברק, כמה גדולים יכולים להיות החורים, ומה בכל זאת עובר.",
    },
  },
  definition: [
    {
      en: "A Faraday cage is an enclosure made of metal, or of another material that conducts, that shields whatever is inside it from electric fields outside. It can be a closed box or a mesh. It also weakens radio waves, provided its holes are much smaller than the wave.",
      he: "כלוב פאראדיי הוא מעטפת ממתכת, או מחומר מוליך אחר, שמגינה על מה שבתוכה משדות חשמליים שבחוץ. הוא יכול להיות תיבה סגורה או רשת. הוא גם מחליש גלי רדיו, בתנאי שהחורים שלו קטנים בהרבה מהגל.",
    },
    {
      en: "It works because some of the electrons in a metal are free to move. An [[term:electric-field|electric field]] from outside pushes them along the walls until their own field cancels it in the space within. Nothing has to be switched on.",
      he: "הוא עובד כי חלק מהאלקטרונים במתכת חופשיים לנוע. [[term:electric-field|שדה חשמלי]] מבחוץ דוחף אותם לאורך הדפנות עד שהשדה שלהם מבטל אותו בחלל הפנימי. לא צריך להפעיל שום דבר.",
    },
    {
      en: "The figure shows this for a metal tube seen end-on, slowed down so that it can be followed. Electrons gather on the left side and leave the right side short of them. As the [[term:induced-charge|charge on the walls]] grows, the lines inside thin out and disappear.",
      he: "האיור מראה זאת בצינור מתכת שרואים מהקצה, בהאטה שמאפשרת לעקוב. אלקטרונים מצטברים בצד שמאל וחסרים בצד ימין. ככל [[term:induced-charge|שהמטען על הדפנות]] גדל, הקווים בפנים מידלדלים ונעלמים.",
    },
    {
      scene: "FaradayCageScene",
      caption: {
        en: "A metal tube cancels the field inside it. Play it and watch the blue lines vanish while charge gathers on the walls. The graph follows the field along the middle line. It falls to zero between the walls and rises to twice its first value just outside them.",
        he: "צינור מתכת מבטל את השדה שבתוכו. הריצו וראו איך הקווים הכחולים נעלמים בזמן שמטען מצטבר על הדפנות. הגרף עוקב אחר השדה לאורך הקו האמצעי. הוא יורד לאפס בין הדפנות ועולה לפי שניים מערכו הראשון ממש מחוץ להן.",
      },
    },
    {
      en: "The name honours [[person:michael-faraday|Michael Faraday]], who built a cage the size of a small room in the 1830s and sat in it while sparks flew from its outside.",
      he: "הכלוב קרוי על שם [[person:michael-faraday|מייקל פאראדיי]], שבנה בשנות השלושים של המאה ה־19 כלוב בגודל של חדר קטן וישב בתוכו בזמן שניצוצות עפו מצידו החיצוני.",
    },
  ],
  sections: [
    {
      title: { en: "How does a Faraday cage work?", he: "איך עובד כלוב פאראדיי?" },
      blocks: [
        {
          en: "Suppose there were still some field inside the metal of the wall. It would push on the free electrons there, and they would move. They stop only when there is no field left to push them. In everyday metals this takes far less than a billionth of a second.",
          he: "נניח שנשאר שדה כלשהו בתוך המתכת של הדופן. הוא היה דוחף את האלקטרונים החופשיים שם, והם היו נעים. הם נעצרים רק כשלא נשאר שדה שידחף אותם. במתכות רגילות זה לוקח הרבה פחות ממיליארדית השנייה.",
        },
        {
          en: "The electrons do not have to know anything about what is outside. Bring a charge near a lump of metal and its own charge shifts: the opposite kind towards the visitor, the same kind away from it. The total stays zero.",
          he: "האלקטרונים לא צריכים לדעת דבר על מה שבחוץ. קרבו מטען לגוש מתכת, והמטען שבו יזוז: הסוג ההפוך לכיוון האורח, והסוג הזהה הרחק ממנו. הסכום נשאר אפס.",
        },
        {
          scene: "ConductorChargeDistributionScene",
          caption: {
            en: "Charge rearranges itself on a piece of metal. A positive charge stands on the right. Bars on the rim show the negative charge it draws to the near side and the positive charge left on the far side. Bring it closer and the near side becomes much denser, while the total stays zero.",
            he: "המטען מסתדר מחדש על חתיכת מתכת. מטען חיובי עומד מימין. עמודות על השפה מראות את המטען השלילי שהוא מושך לצד הקרוב ואת המטען החיובי שנשאר בצד הרחוק. קרבו אותו, והצד הקרוב ייעשה צפוף בהרבה, והסכום יישאר אפס.",
          },
        },
        {
          en: "The surprise is that the metal can be hollow. All of this happens on the surface, so the middle is not needed. Scoop it out and the charges on the outside stay where they were, with no field in the hollow. The [[/electromagnetism/conductors-and-shielding|topic on conductors and shielding]] shows why this holds for a closed shell of any shape.",
          he: "ההפתעה היא שהמתכת יכולה להיות חלולה. כל זה קורה על פני השטח, ולכן לא צריך את האמצע. רוקנו אותו, והמטענים שבחוץ יישארו במקומם, בלי שדה בחלל. [[/electromagnetism/conductors-and-shielding|הנושא על מוליכים וסיכוך]] מראה למה זה נכון למעטפת סגורה בכל צורה.",
        },
      ],
    },
    {
      title: { en: "Does a Faraday cage have to be earthed?", he: "האם כלוב פאראדיי חייב הארקה?" },
      blocks: [
        {
          en: "To keep outside fields *out*, no. The charges in the walls rearrange themselves with or without a wire to the ground. Aircraft in flight are not earthed, and their cabins are shielded.",
          he: "כדי ששדות מבחוץ *לא ייכנסו*, לא. המטענים בדפנות מסתדרים מחדש עם תיל לאדמה או בלעדיו. מטוסים בטיסה אינם מוארקים, ותא הנוסעים שלהם מוגן.",
        },
        {
          en: "To keep the field of a charge *in*, yes. A cage is not the same in both directions. Put a positive charge inside a cage that stands on an insulator. It draws negative charge to the inner wall, and an equal positive charge is left on the outer wall. That charge has a field of its own, so people outside can still tell that something is there. A wire to the ground lets it drain away.",
          he: "כדי שהשדה של מטען *לא ייצא*, כן. כלוב לא פועל באותה דרך בשני הכיוונים. שימו מטען חיובי בתוך כלוב שעומד על מבודד. הוא מושך מטען שלילי לדופן הפנימית, ומטען חיובי שווה נשאר על הדופן החיצונית. למטען הזה יש שדה משלו, ולכן מי שבחוץ עדיין יכול לדעת שיש שם משהו. תיל לאדמה נותן לו להתנקז.",
        },
        {
          scene: "ChargeInsideCageScene",
          caption: {
            en: "A charge shut inside a metal tube. Move it from side to side: the lines inside crowd towards the nearer wall, and the lines outside do not change. Then earth the tube, and the field outside disappears.",
            he: "מטען סגור בתוך צינור מתכת. הזיזו אותו מצד לצד: הקווים בפנים מצטופפים אל הדופן הקרובה, והקווים בחוץ לא משתנים. אחר כך האריקו את הצינור, והשדה בחוץ ייעלם.",
          },
        },
        {
          en: "Faraday tested this in 1843 with a pewter ice pail and a charged brass ball on a silk thread. An electrometer joined to the outside of the pail showed the same reading wherever the ball hung inside, as long as it was deep enough. The reading did not change even when the ball touched the bottom and gave up its charge. So the charge drawn out on the pail is exactly as large as the charge on the ball.",
          he: "פאראדיי בדק זאת ב־1843 עם דלי קרח מסגסוגת בדיל וכדור פליז טעון על חוט משי. אלקטרומטר שחובר לצד החיצוני של הדלי הראה אותה קריאה בכל מקום שבו הכדור נתלה בפנים, כל עוד היה עמוק מספיק. הקריאה לא השתנתה גם כשהכדור נגע בתחתית ומסר את מטענו. כלומר, המטען שמופיע בחוץ על הדלי שווה בדיוק למטען שעל הכדור.",
        },
        {
          en: "Metal cases on mains equipment are earthed for another reason. If a live wire comes loose and touches the case, the current then has a safe way to the ground.",
          he: "מארזי מתכת של מכשירי חשמל ביתיים מוארקים מסיבה אחרת. אם תיל חי משתחרר ונוגע במארז, יש לזרם דרך בטוחה אל האדמה.",
        },
      ],
    },
    {
      title: { en: "How big can the holes be?", he: "כמה גדולים יכולים להיות החורים?" },
      blocks: [
        {
          en: "It depends on the [[term:wavelength-em|wavelength]]. A hole much smaller than the wave lets very little through. For holes of a fixed size, a wave ten times longer is weakened about a hundred times more. Once the hole is wider than the wave, the sheet hardly acts as a shield. Whatever meets an opening goes through.",
          he: "זה תלוי [[term:wavelength-em|באורך הגל]]. חור קטן בהרבה מהגל מעביר מעט מאוד. בחורים בגודל קבוע, גל ארוך פי עשרה נחלש פי מאה בערך יותר. כשהחור רחב מהגל, הלוח כמעט לא מגן. כל מה שפוגש פתח עובר.",
        },
        {
          en: "The window of a microwave oven makes use of this. The waves in the oven are 12.2 cm long, and the holes in the metal screen are tiny beside them. Green light has waves of about 0.0005 mm, tiny beside the holes. You can see your food while the microwaves stay in. In the figure, a sheet with holes of 1.5 mm lets about 1 part in 44,000 of the microwaves through, and half of the light.",
          he: "החלון של תנור מיקרוגל מנצל את זה. אורך הגלים בתנור הוא ⁦12.2 cm⁩, והחורים ברשת המתכת זעירים לעומתם. לאור ירוק יש גלים של ⁦0.0005 mm⁩ בערך, זעירים לעומת החורים. אפשר לראות את האוכל, והמיקרוגל נשאר בפנים. באיור, לוח עם חורים של ⁦1.5 mm⁩ מעביר חלק אחד מ־44,000 בערך מהמיקרוגל, וחצי מהאור.",
        },
        {
          scene: "MeshLeakageScene",
          caption: {
            en: "How much of a wave gets through a sheet with holes. Choose a wave and the width of the holes. The sheet and the wave are drawn to the same scale. On the graph every step of 20 dB means a hundred times less power, and no simple rule covers the grey band, where wave and hole are alike in size.",
            he: "כמה מהגל עובר דרך לוח עם חורים. בחרו גל ואת רוחב החורים. הלוח והגל מצוירים באותו קנה מידה. בגרף כל צעד של ⁦20 dB⁩ פירושו הספק קטן פי מאה, ואין כלל פשוט לפס האפור, שבו הגל והחור דומים בגודלם.",
          },
        },
        {
          en: "There is no sharp limit, and what counts as enough depends on the job. Gaps count as holes too. A long, thin slit at the edge of a door can let far more through than a round hole of the same area, because its length matters more than its width. Shielded rooms therefore have metal fingers or conducting gaskets round the door.",
          he: "אין גבול חד, ומה שנחשב מספיק תלוי במשימה. גם מרווחים הם חורים. חריץ ארוך ודק בשולי דלת יכול להעביר הרבה יותר מחור עגול באותו שטח, כי האורך שלו חשוב יותר מהרוחב. לכן בחדרים מסוככים יש סביב הדלת אצבעות מתכת או אטמים מוליכים.",
        },
        {
          heading: { en: "Is a wire cage as good as solid metal?", he: "האם כלוב תילים טוב כמו מתכת אטומה?" },
        },
        {
          en: "No, and the difference is larger than many textbooks suggest. [[person:richard-feynman|Feynman]] told his students that the field behind a wire grid dies away exponentially. In 2015 the Oxford mathematicians Jonathan Chapman, David Hewett and Nick Trefethen showed that his argument does not describe a real cage. It spreads equal charges over the wires, while in a cage the wires share one [[term:equipotential|potential]], and it takes work to crowd charge onto a thin wire.",
          he: "לא, וההבדל גדול ממה שנרמז בספרי לימוד רבים. [[person:richard-feynman|פיינמן]] אמר לסטודנטים שלו שהשדה מאחורי סורג תילים דועך אקספוננציאלית. ב־2015 הראו המתמטיקאים ג׳ונתן צ׳פמן, דייוויד יואיט וניק טרפתן מאוקספורד שהטיעון שלו לא מתאר כלוב אמיתי. הוא מחלק מטענים שווים בין התילים, אבל בכלוב לכל התילים יש אותו [[term:equipotential|פוטנציאל]], וצריך להשקיע עבודה כדי לדחוס מטען על תיל דק.",
        },
        {
          en: "They worked out the field in the middle of a ring of wires, each as thick as a hundredth of the width of the ring, with a charge standing outside. With 10 wires, 32% of the field is left, with 20 wires 14%, and with 40 wires 5%. Doubling the number of wires cuts the field only to a half or a third. Thicker wires help as well. Faraday himself covered his wire frame with paper and bands of tin foil.",
          he: "הם חישבו את השדה באמצע טבעת של תילים, שעובי כל אחד מהם מאית מרוחב הטבעת, כשמטען עומד בחוץ. עם 10 תילים נשארים 32% מהשדה, עם 20 תילים 14%, ועם 40 תילים 5%. הכפלת מספר התילים מורידה את השדה רק לחצי או לשליש. גם תילים עבים יותר עוזרים. פאראדיי עצמו כיסה את מסגרת התילים שלו בנייר וברצועות של רדיד בדיל.",
        },
      ],
    },
    {
      title: { en: "Why is a car safe in a thunderstorm?", he: "למה מכונית בטוחה בסופת ברקים?" },
      blocks: [
        {
          en: "Because of its metal body, not its tyres. Lightning has already crossed a long stretch of air, and a little rubber will not stop it. It usually strikes the aerial or the roof, runs through the metal shell and reaches the ground through the tyres. The people inside sit in a space that the current goes round.",
          he: "בזכות גוף המתכת שלה, לא בזכות הצמיגים. הברק כבר חצה מרחק גדול באוויר, וקצת גומי לא יעצור אותו. הוא פוגע בדרך כלל באנטנה או בגג, עובר במעטפת המתכת ומגיע לקרקע דרך הצמיגים. האנשים שבפנים יושבים בחלל שהזרם עוקף.",
        },
        {
          en: "The US National Weather Service attaches conditions to this. The car needs a hard metal roof, the windows should be closed, and you should not touch metal parts. A soft top or an open vehicle does not protect you. The car itself can suffer. Lightning often ruins tyres, electronics, the aerial or the rear window.",
          he: "שירות מזג האוויר הלאומי של ארצות הברית מציב לכך תנאים. למכונית צריך להיות גג מתכת קשיח, החלונות צריכים להיות סגורים, ואסור לגעת בחלקי מתכת. גג בד או רכב פתוח לא מגינים. המכונית עצמה עלולה להיפגע. ברק הורס לעיתים קרובות צמיגים, אלקטרוניקה, את האנטנה או את החלון האחורי.",
        },
        {
          en: "Airliners are struck once or twice a year on average. Most have an aluminium skin, which carries the current from one end to the other. Parts made of composites conduct poorly, so a layer of conducting fibres or a metal screen is built into them.",
          he: "במטוסי נוסעים פוגע ברק פעם או פעמיים בשנה בממוצע. לרובם מעטפת אלומיניום, שמעבירה את הזרם מקצה לקצה. חלקים מחומרים מרוכבים מוליכים גרוע, ולכן בונים לתוכם שכבה של סיבים מוליכים או רשת מתכת.",
        },
      ],
    },
    {
      title: {
        en: "Why does a phone sometimes ring inside one?",
        he: "למה טלפון מצלצל לפעמים בתוך כלוב?",
      },
      blocks: [
        {
          en: "A phone does not need much. The signal strengths it reports run from about −44 dBm beside a mast to −140 dBm at the limit, which is a range of several billion in power. A wrapping that stops 99.99% of the signal takes off only 40 dB. Near a mast that may leave plenty.",
          he: "טלפון לא צריך הרבה. עוצמות האות שהוא מדווח נעות מ־⁦−44 dBm⁩ בערך ליד אנטנה סלולרית ועד ⁦−140 dBm⁩ בקצה הגבול, טווח של פי כמה מיליארדים בהספק. עטיפה שעוצרת 99.99% מהאות מורידה רק ⁦40 dB⁩. ליד אנטנה זה עדיין יכול להשאיר די והותר.",
        },
        {
          en: "So a lift, a tin or a sheet of kitchen foil may silence a phone in one place and not in another. Foil is thick enough in itself. At 900 MHz radio waves fade within about 0.003 mm of aluminium, the [[term:skin-depth|skin depth]], and household foil is some six times thicker. The waves come in through folds and gaps. A physics teacher who tested this with pupils found that a closed tin was fairly reliable, but that near a mast neither foil nor tin always worked.",
          he: "לכן מעלית, קופסת פח או נייר אלומיניום יכולים להשתיק טלפון במקום אחד ולא באחר. נייר האלומיניום עצמו עבה מספיק. ב־⁦900 MHz⁩ גלי רדיו דועכים בתוך ⁦0.003 mm⁩ בערך של אלומיניום, [[term:skin-depth|עומק החדירה]], ונייר אלומיניום ביתי עבה מזה פי שישה בערך. הגלים נכנסים דרך קפלים ומרווחים. מורה לפיזיקה שבדק זאת עם תלמידים מצא שקופסת פח סגורה הייתה אמינה למדי, אבל ליד אנטנה לא נייר האלומיניום ולא הפח עבדו תמיד.",
        },
        {
          en: "The Oxford authors point out that a phone will ring inside a microwave oven that is switched off and shut. The door is built to hold back one wavelength, and to keep the leak below a safety limit. Silencing a phone is a different and harder task. (Never run an oven with a phone in it.)",
          he: "החוקרים מאוקספורד מציינים שטלפון יצלצל בתוך תנור מיקרוגל כבוי וסגור. הדלת בנויה לעצור אורך גל אחד, ולשמור את הדליפה מתחת לגבול בטיחות. להשתיק טלפון זו משימה אחרת וקשה יותר. (לעולם אל תפעילו תנור כשבתוכו טלפון.)",
        },
      ],
    },
    {
      title: {
        en: "Does a Faraday cage block magnetic fields?",
        he: "האם כלוב פאראדיי חוסם שדות מגנטיים?",
      },
      blocks: [
        {
          en: "Not steady ones. A compass works perfectly well inside a copper or aluminium box. There are no free magnetic charges that could gather on the walls and cancel the field.",
          he: "שדות קבועים לא. מצפן עובד מצוין בתוך תיבת נחושת או אלומיניום. אין מטענים מגנטיים חופשיים שיכולים להצטבר על הדפנות ולבטל את השדה.",
        },
        {
          en: "Against steady fields, engineers use metals such as mu-metal, an alloy of nickel and iron with a very high [[term:magnetic-permeability|permeability]]. It does not block the field. It offers it an easier path, so that the lines run through the wall and round the space inside.",
          he: "נגד שדות קבועים מהנדסים משתמשים במתכות כמו מו־מטאל, סגסוגת של ניקל וברזל עם [[term:magnetic-permeability|חדירות מגנטית]] גבוהה מאוד. היא לא חוסמת את השדה. היא מציעה לו דרך קלה יותר, כך שהקווים עוברים בדופן ועוקפים את החלל שבפנים.",
        },
        {
          en: "A changing magnetic field is another matter. It drives [[term:eddy-current|eddy currents]] in the walls, and these oppose the change. The faster the change and the thicker the metal, the better it works. At the 50 Hz of the mains, aluminium would have to be more than a centimetre thick, so foil does nothing against the hum of a transformer. At radio frequencies a thin sheet is plenty.",
          he: "שדה מגנטי משתנה הוא עניין אחר. הוא יוצר בדפנות [[term:eddy-current|זרמי מערבולת]], והם מתנגדים לשינוי. ככל שהשינוי מהיר יותר והמתכת עבה יותר, זה עובד טוב יותר. ב־⁦50 Hz⁩ של רשת החשמל האלומיניום היה צריך להיות עבה מסנטימטר, ולכן נייר אלומיניום לא עושה דבר נגד השדה של שנאי. בתדרי רדיו מספיק לוח דק.",
        },
      ],
    },
    {
      title: { en: "Where are Faraday cages used?", he: "איפה משתמשים בכלובי פאראדיי?" },
      blocks: [
        {
          en: "**MRI rooms.** The scanner listens for very faint radio signals from the body, so its room is lined with copper or another metal on all sides. Makers usually ask for radio noise to be cut by 90 to 100 dB. What limits this is the quality of the seams and the door. The shield is there for radio waves, and the strong steady field of the magnet passes through it.",
          he: "**חדרי ⁦MRI⁩.** הסורק מאזין לאותות רדיו חלשים מאוד מהגוף, ולכן החדר שלו מצופה נחושת או מתכת אחרת מכל הצדדים. היצרנים דורשים בדרך כלל להחליש את רעש הרדיו ב־90 עד ⁦100 dB⁩. מה שמגביל זאת הוא איכות התפרים והדלת. הסיכוך נועד לגלי רדיו, והשדה החזק והקבוע של המגנט עובר דרכו.",
        },
        {
          en: "**Cables.** The braid around the core of a coaxial cable is a long, thin cage. It keeps outside noise away from the signal, and keeps the signal from leaking out.",
          he: "**כבלים.** הצמה שסביב הליבה של כבל קואקסיאלי היא כלוב ארוך ודק. היא מרחיקה רעש חיצוני מהאות, ולא נותנת לאות לדלוף החוצה.",
        },
        {
          en: "**Passports and cards.** The chip in a passport answers to a reader held close to it. When the United States introduced such passports, the rule of 2005 called for shielding material in the front cover and spine, so that a closed booklet is hard to read. Metal-lined sleeves for bank cards do the same.",
          he: "**דרכונים וכרטיסים.** השבב בדרכון עונה לקורא שמחזיקים קרוב אליו. כשארצות הברית הנהיגה דרכונים כאלה, התקנה מ־2005 דרשה חומר מסוכך בכריכה הקדמית ובשדרה, כך שקשה לקרוא חוברת סגורה. נרתיקים עם שכבת מתכת לכרטיסי אשראי עושים אותו דבר.",
        },
        {
          en: "**Suits for power lines.** People who repair live high-voltage lines wear overalls woven with metal thread. The suit keeps the whole body at one potential, so almost no current is driven through it.",
          he: "**חליפות לקווי מתח.** מי שמתקנים קווי מתח גבוה פעילים לובשים סרבל שארוגים בו חוטי מתכת. החליפה שומרת את כל הגוף באותו פוטנציאל, ולכן כמעט לא עובר בו זרם.",
        },
      ],
    },
    {
      title: { en: "Franklin's can and Faraday's cube", he: "הקנקן של פרנקלין והקובייה של פאראדיי" },
      blocks: [
        {
          en: "In a letter dated 18 March 1755, [[person:benjamin-franklin|Benjamin Franklin]] described a puzzle. He charged a silver can and lowered a cork ball into it on a silk string. The cork was not drawn to the inside as it would have been to the outside, and it came out with no charge even after touching the bottom. “You require the reason; I do not know it,” he wrote.",
          he: "במכתב מ־18 במרץ 1755 תיאר [[person:benjamin-franklin|בנג׳מין פרנקלין]] חידה. הוא טען קנקן כסף והוריד לתוכו כדור שעם על חוט משי. השעם לא נמשך אל הצד הפנימי כפי שהיה נמשך אל החיצוני, ויצא בלי מטען גם אחרי שנגע בתחתית. ״אתה דורש את הסיבה; איני יודע אותה״, כתב.",
        },
        {
          en: "Faraday went further. He had a cube built, twelve feet (3.7 m) on each edge: a light wooden frame crossed with copper wire, covered with paper and bands of tin foil. It stood on insulators in the lecture room of the Royal Institution, and a large electrical machine charged it. “I went into the cube and lived in it,” he reported. With lighted candles and electrometers he could find no effect, “though all the time the outside of the cube was powerfully charged, and large sparks and brushes were darting off from every part of its outer surface.”",
          he: "פאראדיי הרחיק לכת. הוא הזמין בניית קובייה שאורך כל צלע שלה שתים עשרה רגל (⁦3.7 m⁩): מסגרת עץ קלה שתילי נחושת מצטלבים בה, מכוסה בנייר וברצועות של רדיד בדיל. היא עמדה על מבודדים באולם ההרצאות של המוסד המלכותי, ומכונת חשמל גדולה טענה אותה. ״נכנסתי לקובייה וחייתי בה״, דיווח. עם נרות דולקים ואלקטרומטרים הוא לא מצא שום השפעה, ״אף שכל אותו זמן היה צידה החיצוני של הקובייה טעון בעוצמה, וניצוצות והתפרקויות גדולות זינקו מכל חלק של פניה החיצוניים״.",
        },
        {
          en: "He was not trying to invent a shield. He wanted to know whether air or any other matter could be given a charge of one kind only, and concluded that it could not. The experiment is usually dated to 1836. The report was read to the Royal Society in December 1837.",
          he: "הוא לא ניסה להמציא מגן. הוא רצה לדעת אם אפשר לתת לאוויר או לחומר אחר מטען מסוג אחד בלבד, והסיק שאי אפשר. נהוג לתארך את הניסוי ל־1836. הדוח הוקרא בחברה המלכותית בדצמבר 1837.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\vec E_{\\text{inside}} = \\vec E_{\\text{outside}} + \\vec E_{\\text{walls}} = 0",
      text: {
        en: "What the cage does. The charges that gather on the walls make a field equal and opposite to the one from outside, everywhere in the space within. It is exact for a closed metal shell and charges at rest.",
        he: "מה שהכלוב עושה. המטענים שמצטברים על הדפנות יוצרים שדה שווה והפוך לשדה שמבחוץ, בכל מקום בחלל הפנימי. זה מדויק למעטפת מתכת סגורה ולמטענים במנוחה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "\\sigma = \\varepsilon_0\\,E",
      text: {
        en: "The charge σ on each square metre of the outer wall, where the field just outside is E. Even a strong field of 100,000 V/m needs less than a millionth of a coulomb per square metre.",
        he: "המטען σ על כל מטר רבוע של הדופן החיצונית, במקום שבו השדה ממש בחוץ הוא E. גם שדה חזק של ⁦100,000 V/m⁩ דורש פחות ממיליונית הקולון למטר רבוע.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "Q_{\\text{inner}} = -Q, \\qquad Q_{\\text{outer}} = +Q",
      text: {
        en: "A charge Q shut inside an insulated, neutral cage draws an equal and opposite charge to the inner wall and leaves its own amount on the outer wall. If the cage is earthed, the outer charge is zero.",
        he: "מטען Q שסגור בתוך כלוב מבודד וניטרלי מושך מטען שווה והפוך אל הדופן הפנימית ומשאיר כמות כמו שלו על הדופן החיצונית. אם הכלוב מוארק, המטען החיצוני הוא אפס.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "\\frac{P_{\\text{through}}}{P} \\approx \\left(\\frac{8\\,p\\,d}{3\\,\\lambda}\\right)^{2} 10^{-3.2\\,t/d}",
      text: {
        en: "The share of the power of a wave that gets through a metal sheet with round holes of width d. λ is the wavelength, p the open share of the sheet and t its thickness. It holds only when the wave is much longer than the holes, and was tested up to a hole of about an eighth of a wavelength.",
        he: "החלק מהספק הגל שעובר דרך לוח מתכת עם חורים עגולים ברוחב d. λ הוא אורך הגל, p החלק הפתוח של הלוח ו־t העובי שלו. זה נכון רק כשהגל ארוך בהרבה מהחורים, ונבדק עד חור של שמינית אורך גל בערך.",
      },
    },
  ],
  table: {
    title: {
      en: "How many times weaker a sheet with holes makes a signal",
      he: "פי כמה לוח עם חורים מחליש אות",
    },
    intro: {
      en: "Power, calculated with the last formula above for a metal sheet 0.5 mm thick, half of it open. 44,000 means that 1 part in 44,000 gets through. A real enclosure does worse, because it also leaks at its seams.",
      he: "הספק, מחושב לפי הנוסחה האחרונה למעלה ללוח מתכת בעובי ⁦0.5 mm⁩ שחציו פתוח. 44,000 פירושו שעובר חלק אחד מ־44,000. מעטפת אמיתית טובה פחות, כי היא דולפת גם בתפרים.",
    },
    header: [
      { en: "Width of the holes", he: "רוחב החורים" },
      { en: "FM radio (3.0 m)", he: "רדיו ⁦FM (3.0 m)⁩" },
      { en: "Phone, 900 MHz (33 cm)", he: "טלפון, ⁦900 MHz (33 cm)⁩" },
      { en: "Microwave oven, Wi-Fi (12 cm)", he: "תנור מיקרוגל, ⁦Wi-Fi (12 cm)⁩" },
      { en: "Wi-Fi, 5.5 GHz (5.5 cm)", he: "⁦Wi-Fi, 5.5 GHz (5.5 cm)⁩" },
    ],
    rows: [
      ["1.5 mm", "26,000,000", "320,000", "44,000", "8,700"],
      ["3 mm", "1,900,000", "24,000", "3,200", "640"],
      ["5 mm", "420,000", "5,200", "710", "140"],
      ["10 mm", "73,000", "900", "120", { en: "no simple rule", he: "אין כלל פשוט" }],
      [
        "20 mm",
        "15,000",
        "190",
        { en: "no simple rule", he: "אין כלל פשוט" },
        { en: "no simple rule", he: "אין כלל פשוט" },
      ],
    ],
  },
  timeline: [
    {
      year: "1755",
      title: { en: "A cork in a silver can", he: "שעם בקנקן כסף" },
      text: {
        en: "[[person:benjamin-franklin|Franklin]] reports that a charged can does not attract a cork hung inside it. In a later footnote he suggests that the charges on facing walls push each other to the outside.",
        he: "[[person:benjamin-franklin|פרנקלין]] מדווח שקנקן טעון לא מושך שעם שתלוי בתוכו. בהערת שוליים מאוחרת יותר הוא מציע שהמטענים על דפנות מנוגדות דוחפים זה את זה החוצה.",
      },
    },
    {
      year: "1836",
      title: { en: "Faraday's cube", he: "הקובייה של פאראדיי" },
      text: {
        en: "The usual date for the twelve-foot cube at the Royal Institution. [[person:michael-faraday|Faraday]] publishes it in the eleventh series of his *Experimental Researches*, read in December 1837.",
        he: "התאריך המקובל לקובייה של שתים עשרה רגל במוסד המלכותי. [[person:michael-faraday|פאראדיי]] מפרסם אותה בסדרה האחת עשרה של *מחקרים ניסויים בחשמל*, שהוקראה בדצמבר 1837.",
      },
    },
    {
      year: "1843",
      title: { en: "The ice pail", he: "דלי הקרח" },
      text: {
        en: "Faraday shows that a charge inside a metal vessel calls up an equal charge on its outside, wherever it hangs.",
        he: "פאראדיי מראה שמטען בתוך כלי מתכת מעורר מטען שווה בצידו החיצוני, בכל מקום שבו הוא תלוי.",
      },
    },
    {
      year: "1876",
      title: { en: "Maxwell's powder mill", he: "בית החרושת לאבק שרפה של מקסוול" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] advises that a gunpowder works sheathed in copper would be safe from lightning with no connection to the earth at all, and that a network of wires would do nearly as well.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] כותב שבית חרושת לאבק שרפה שעטוף בנחושת יהיה בטוח מברקים גם בלי שום חיבור לאדמה, ושרשת תילים תהיה טובה כמעט באותה מידה.",
      },
    },
    {
      year: "1971",
      title: { en: "A formula for holes", he: "נוסחה לחורים" },
      text: {
        en: "T. Y. Otoshi of the Jet Propulsion Laboratory publishes a simple formula for waves leaking through perforated metal and checks it against measurements. Such plates were used on the dishes of antennas that talk to spacecraft.",
        he: "ט׳ י׳ אוטושי מהמעבדה להנעה סילונית מפרסם נוסחה פשוטה לגלים שדולפים דרך מתכת מחוררת ובודק אותה מול מדידות. לוחות כאלה שימשו בצלחות של אנטנות שמתקשרות עם חלליות.",
      },
    },
    {
      year: "2005",
      title: { en: "Shielded passports", he: "דרכונים מסוככים" },
      text: {
        en: "The United States decides to put shielding material in the cover of its new passports with chips.",
        he: "ארצות הברית מחליטה לשים חומר מסוכך בכריכה של הדרכונים החדשים שלה עם שבב.",
      },
    },
    {
      year: "2015",
      title: { en: "The wire cage, worked out at last", he: "כלוב התילים מחושב סוף סוף" },
      text: {
        en: "Chapman, Hewett and Trefethen publish “Mathematics of the Faraday Cage”. A cage of thin wires shields much less well than an ideal shell, and the field inside shrinks only in step with the spacing of the wires.",
        he: "צ׳פמן, יואיט וטרפתן מפרסמים את ״המתמטיקה של כלוב פאראדיי״. כלוב של תילים דקים מגן הרבה פחות טוב ממעטפת אידאלית, והשדה בפנים קטן רק ביחס למרווח בין התילים.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is a Faraday cage in simple terms?",
        he: "מהו כלוב פאראדיי במילים פשוטות?",
      },
      answer: {
        en: "It is a metal box or mesh that keeps electric fields and radio waves away from what is inside. Charges in the metal move until they cancel the field in the box.",
        he: "זו תיבה או רשת ממתכת שמרחיקה שדות חשמליים וגלי רדיו ממה שבתוכה. מטענים במתכת נעים עד שהם מבטלים את השדה בתיבה.",
      },
    },
    {
      question: {
        en: "Does aluminium foil work as a Faraday cage?",
        he: "האם נייר אלומיניום פועל ככלוב פאראדיי?",
      },
      answer: {
        en: "Yes, if it is closed on every side. The foil is thick enough to stop radio waves, but they slip in through gaps and loose folds. Wrapping a phone well may still not silence it close to a mast.",
        he: "כן, אם הוא סגור מכל הצדדים. הוא עבה מספיק לעצור גלי רדיו, אבל הם מתגנבים דרך מרווחים וקפלים רופפים. גם עטיפה טובה של טלפון עלולה לא להשתיק אותו קרוב לאנטנה.",
      },
    },
    {
      question: {
        en: "Can a phone or Wi-Fi signal get through a Faraday cage?",
        he: "האם אות של טלפון או ⁦Wi-Fi⁩ יכול לעבור כלוב פאראדיי?",
      },
      answer: {
        en: "A cage weakens a signal, and whether that is enough depends on how strong the signal was. Small holes and tight seams matter most. Wi-Fi has shorter waves than most phone signals, so the same mesh holds it back less well.",
        he: "כלוב מחליש אות, והשאלה אם זה מספיק תלויה בעוצמת האות מלכתחילה. הכי חשובים חורים קטנים ותפרים אטומים. ל־⁦Wi-Fi⁩ יש גלים קצרים יותר מרוב אותות הטלפון, ולכן אותה רשת עוצרת אותו פחות טוב.",
      },
    },
    {
      question: {
        en: "Is a microwave oven a Faraday cage?",
        he: "האם תנור מיקרוגל הוא כלוב פאראדיי?",
      },
      answer: {
        en: "Yes, one built to keep waves in. Its walls are metal and its window has a metal screen. In the United States the leak may be at most 5 milliwatts per square centimetre, measured about 5 cm from the oven.",
        he: "כן, כזה שנבנה כדי שהגלים לא ייצאו. הדפנות שלו ממתכת ובחלון שלו יש רשת מתכת. בארצות הברית הדליפה המותרת היא לכל היותר 5 מיליוואט לסנטימטר רבוע, במדידה של ⁦5 cm⁩ בערך מהתנור.",
      },
    },
    {
      question: {
        en: "Can you get a shock inside a Faraday cage?",
        he: "האם אפשר להתחשמל בתוך כלוב פאראדיי?",
      },
      answer: {
        en: "Not from the charge on its outside, as long as the cage is well closed. A wire that enters from outside is dangerous, because it can carry current in. Maxwell warned of this in 1876: pipes and wires that enter a protected building must be joined to its shield.",
        he: "לא מהמטען שעל צידו החיצוני, כל עוד הכלוב סגור היטב. תיל שנכנס מבחוץ מסוכן, כי הוא יכול להכניס זרם. מקסוול הזהיר מזה ב־1876: צינורות ותילים שנכנסים לבניין מוגן חייבים להיות מחוברים למגן שלו.",
      },
    },
    {
      question: {
        en: "Does a Faraday cage block gravity or sound?",
        he: "האם כלוב פאראדיי חוסם כבידה או קול?",
      },
      answer: {
        en: "No. Electric charge comes in two kinds that can cancel, but mass comes in only one, so nothing in the walls can cancel gravity. Sound is stopped by heavy, airtight walls, whether or not they conduct.",
        he: "לא. למטען חשמלי יש שני סוגים שיכולים לבטל זה את זה, אבל למסה יש רק אחד, ולכן שום דבר בדפנות לא יכול לבטל את הכבידה. קול נעצר בקירות כבדים ואטומים לאוויר, בין שהם מוליכים ובין שלא.",
      },
    },
  ],
  related: [
    "induced-charge",
    "electric-field",
    "skin-depth",
    "equipotential",
    "electric-charge",
    "gaussian-surface",
    "wavelength-em",
    "magnetic-permeability",
  ],
  links: [
    {
      url: "https://people.maths.ox.ac.uk/trefethen/faraday_published.pdf",
      label: {
        en: "Mathematics of the Faraday Cage, the paper of 2015",
        he: "המתמטיקה של כלוב פאראדיי, המאמר מ־2015",
      },
      publisher: "SIAM Review, via the University of Oxford",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: {
        en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 1173 and 1174)",
        he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (פסקאות 1173 ו־1174)",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2023/06/Experimental_Researches_in_Electricity_2.pdf",
      label: {
        en: "Faraday, Experimental Researches, volume 2, with the ice pail (page 279)",
        he: "פאראדיי, מחקרים ניסויים, כרך 2, עם דלי הקרח (עמוד 279)",
      },
      publisher: "Princeton University",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/48136/pg48136.txt",
      label: {
        en: "Franklin's complete works, volume 1, with the letter of 18 March 1755",
        he: "כל כתבי פרנקלין, כרך 1, עם המכתב מ־18 במרץ 1755",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_10/December_1876/The_Protection_of_Buildings_from_Lightning",
      label: {
        en: "Maxwell, The Protection of Buildings from Lightning",
        he: "מקסוול, הגנה על בניינים מפני ברקים",
      },
      publisher: "Popular Science Monthly, via Wikisource",
    },
    {
      url: "https://ipnpr.jpl.nasa.gov/progress_report/II/IIO.PDF",
      label: {
        en: "Otoshi, Microwave Transmission Through Perforated Flat Plates",
        he: "אוטושי, מעבר מיקרוגל דרך לוחות שטוחים מחוררים",
      },
      publisher: "Jet Propulsion Laboratory, NASA",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/6-4-conductors-in-electrostatic-equilibrium",
      label: {
        en: "Conductors in equilibrium, and a charge in a cavity",
        he: "מוליכים בשיווי משקל, ומטען בתוך חלל",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://www.weather.gov/safety/lightning-cars",
      label: { en: "Lightning and cars", he: "ברקים ומכוניות" },
      publisher: "US National Weather Service",
    },
    {
      url: "https://www.weather.gov/fwd/ltgmythvfact",
      label: {
        en: "Lightning myths and facts, on tyres and touching metal",
        he: "מיתוסים ועובדות על ברקים, על צמיגים ועל נגיעה במתכת",
      },
      publisher: "US National Weather Service",
    },
    {
      url: "https://www.weather.gov/safety/lightning-planes",
      label: { en: "Lightning and planes", he: "ברקים ומטוסים" },
      publisher: "US National Weather Service",
    },
    {
      url: "https://www.scientificamerican.com/article/what-happens-when-lightni/",
      label: {
        en: "What happens when lightning strikes an airplane",
        he: "מה קורה כשברק פוגע במטוס",
      },
      publisher: "Scientific American",
    },
    {
      url: "https://arxiv.org/pdf/1112.5495",
      label: {
        en: "Mobile phone Faraday cage, with tins and foil in the classroom",
        he: "כלוב פאראדיי לטלפון נייד, עם קופסאות פח ונייר אלומיניום בכיתה",
      },
      publisher: "M. M. J. French, via arXiv",
    },
    {
      url: "https://www.digi.com/support/knowledge-base/understanding-lte-signal-strength-values",
      label: {
        en: "The range of signal strengths a phone network uses",
        he: "טווח עוצמות האות ברשת טלפונים",
      },
      publisher: "Digi",
    },
    {
      url: "https://mriquestions.com/why-rf-shielding.html",
      label: { en: "Why MRI rooms are shielded", he: "למה מסוככים חדרי ⁦MRI⁩" },
      publisher: "Questions and Answers in MRI",
    },
    {
      url: "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens",
      label: {
        en: "Microwave ovens and the limit on leakage",
        he: "תנורי מיקרוגל והגבול על הדליפה",
      },
      publisher: "US Food and Drug Administration",
    },
    {
      url: "https://en.wikipedia.org/wiki/Microwave_oven",
      label: {
        en: "The microwave oven, its wavelength and its door",
        he: "תנור המיקרוגל, אורך הגל והדלת שלו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.govinfo.gov/content/pkg/FR-2005-10-25/html/05-21284.htm",
      label: {
        en: "The rule of 2005 on electronic passports",
        he: "התקנה מ־2005 על דרכונים אלקטרוניים",
      },
      publisher: "US Federal Register",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mu-metal",
      label: {
        en: "Mu-metal, and how it guides magnetic fields",
        he: "מו־מטאל, ואיך הוא מוביל שדות מגנטיים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Aluminium_foil",
      label: { en: "The thickness of aluminium foil", he: "העובי של נייר אלומיניום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Live-line_working",
      label: {
        en: "Work on live power lines, and the conductive suit",
        he: "עבודה על קווי מתח פעילים, והחליפה המוליכה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electromagnetic_shielding",
      label: {
        en: "Electromagnetic shielding, cables and holes",
        he: "סיכוך אלקטרומגנטי, כבלים וחורים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Faraday_cage",
      label: {
        en: "The Faraday cage, its uses, earthing and magnetic fields",
        he: "כלוב פאראדיי, שימושים, הארקה ושדות מגנטיים",
      },
      publisher: "Wikipedia",
    },
  ],
};
