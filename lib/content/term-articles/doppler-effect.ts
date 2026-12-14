import type { TermArticle } from "./types";

export const dopplerEffect: TermArticle = {
  seo: {
    title: {
      en: "Doppler Effect: Why a Siren Drops in Pitch as It Passes",
      he: "אפקט דופלר: למה צליל הסירנה צונח כשהיא חולפת",
    },
    description: {
      en: "The Doppler effect changes the pitch of a moving source. See why a siren drops as it passes, if it matters who moves, and how radar and ultrasound use it.",
      he: "אפקט דופלר משנה את גובה הצליל של מקור נע. ראו למה הסירנה צונחת כשהיא חולפת, האם חשוב מי נע, ואיך מכ״ם ואולטרסאונד משתמשים בו.",
    },
  },
  definition: [
    {
      en: "The Doppler effect is the change in the [[term:frequency|frequency]] of a wave when its source and the one receiving it move towards or away from each other. Coming closer raises the frequency, and moving apart lowers it. For sound, frequency is heard as pitch.",
      he: "אפקט דופלר הוא השינוי ב[[term:frequency|תדירות]] של גל כשהמקור שלו ומי שקולט אותו מתקרבים או מתרחקים זה מזה. התקרבות מעלה את התדירות, והתרחקות מורידה אותה. בקול, את התדירות שומעים כגובה הצליל.",
    },
    {
      en: "The siren itself does not change. A siren that sends out 700 pressure peaks each second keeps doing so, and the driver hears the same note all the way. But between one peak and the next the car moves forward, so the peaks ahead of it lie closer together and the peaks behind it lie further apart. They all cross the air at the same speed. Someone standing ahead therefore meets more of them each second, and someone behind meets fewer.",
      he: "הסירנה עצמה לא משתנה. סירנה ששולחת 700 שיאי לחץ בשנייה ממשיכה בכך, ומי שנוהג ברכב שומע את אותו צליל כל הדרך. אבל בין שיא אחד לבא אחריו המכונית מתקדמת, ולכן השיאים שלפניה צפופים יותר והשיאים שמאחוריה מרווחים יותר. כולם חוצים את האוויר באותה מהירות. לכן מי שעומד לפניה פוגש יותר מהם בכל שנייה, ומי שמאחוריה פוגש פחות.",
    },
    {
      scene: "DopplerScene",
      caption: {
        en: "Waves from a moving source crowd together ahead and spread out behind. Each ring is centred on the spot where it was sent, and all rings grow at the same speed. Raise the speed past that of the wave and the rings pile up on a cone.",
        he: "גלים ממקור נע מצטופפים לפניו ומתרווחים מאחוריו. המרכז של כל טבעת הוא הנקודה שבה נשלחה, וכל הטבעות גדלות באותה מהירות. העלו את המהירות מעל זו של הגל, והטבעות נערמות על חרוט.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a siren drops as it passes", he: "למה הסירנה צונחת כשהיא חולפת" },
      blocks: [
        {
          en: "Take a 700 Hz siren on a car at 100 km/h. Straight ahead of the car it is heard at 762 Hz, and straight behind it at 648 Hz. The drop from one to the other is nearly three semitones, the distance from the note C down to A.",
          he: "קחו סירנה של ⁦700 Hz⁩ על מכונית ב־⁦100 km/h⁩. ישר לפני המכונית שומעים אותה ב־⁦762 Hz⁩, וישר מאחוריה ב־⁦648 Hz⁩. הירידה מזה לזה היא כמעט שלושה חצאי טונים, המרחק מהצליל דו למטה אל לה.",
        },
        {
          en: "The speed of the car stays the same, so why does the pitch slide? What counts is only the part of the motion that points at you. While the car is far away, nearly all of its speed is directed at you. As it draws level, more and more of the motion goes sideways, and that part changes nothing. Then the car starts to move away. The closer it passes, the more sudden the drop. If it came straight at you, the note would stay steady until the last moment.",
          he: "מהירות המכונית לא משתנה, אז למה הצליל גולש? קובע רק החלק של התנועה שפונה אליכם. כשהמכונית רחוקה, כמעט כל המהירות שלה מכוונת אליכם. ככל שהיא מתקרבת לנקודה שמולכם, חלק גדול יותר ויותר מהתנועה פונה הצידה, והחלק הזה לא משנה דבר. אחר כך המכונית מתחילה להתרחק. ככל שהיא חולפת קרוב יותר, הצניחה פתאומית יותר. אילו באה ישר אליכם, הצליל היה נשאר קבוע עד הרגע האחרון.",
        },
        {
          scene: "PassingSirenScene",
          caption: {
            en: "A siren driving past, and the pitch you hear. The note is highest at the start, slides down through the pass and ends low. It never climbs. The hollow car shows where the sound you hear now was sent, because sound needs time to reach you.",
            he: "סירנה שחולפת, וגובה הצליל שאתם שומעים. הצליל גבוה ביותר בהתחלה, גולש למטה בזמן המעבר ומסתיים נמוך. הוא לא עולה אף פעם. המכונית החלולה מראה מאיפה נשלח הקול שאתם שומעים עכשיו, כי לקול לוקח זמן להגיע.",
          },
        },
        {
          en: "Many people are sure that the note rises while the car approaches. It does not: in steady motion the pitch can only fall. What rises is the loudness. In experiments described by the psychologists John Neuhoff and Michael McBeath in 1996, listeners reported a rising pitch while the frequency was in fact going down. They called this the *Doppler illusion*.",
          he: "אנשים רבים בטוחים שהצליל עולה כשהמכונית מתקרבת. הוא לא עולה: בתנועה קבועה גובה הצליל יכול רק לרדת. מה שעולה הוא העוצמה. בניסויים שתיארו הפסיכולוגים ג׳ון נויהוף ומייקל מקבת׳ ב־1996, מאזינים דיווחו על צליל עולה בזמן שהתדירות דווקא ירדה. הם קראו לזה *אשליית דופלר*.",
        },
        {
          en: "There is one more surprise. At the moment the car is right beside you, the sound that reaches you is slightly old, and it was sent while the car was still coming closer. So the pitch is still a little high, 705 Hz in this example. The true 700 Hz arrives a moment later.",
          he: "יש עוד הפתעה. ברגע שהמכונית בדיוק לידכם, הקול שמגיע אליכם קצת ישן, והוא נשלח כשהמכונית עוד התקרבה. לכן הצליל עדיין מעט גבוה, ⁦705 Hz⁩ בדוגמה הזאת. ⁦700 Hz⁩ האמיתיים מגיעים רגע אחר כך.",
        },
      ],
    },
    {
      title: { en: "Does it matter who moves?", he: "האם חשוב מי נע?" },
      blocks: [
        {
          en: "For sound it does, though at everyday speeds you would not notice. A moving source changes the [[term:wavelength|spacing of the waves]] in the air. A moving listener leaves the spacing alone and simply runs into the waves more often. At 100 km/h towards each other, the 700 Hz siren is heard at 762 Hz if the car moves and at 757 Hz if the listener does.",
          he: "בקול כן, אם כי במהירויות יומיומיות לא תשימו לב. מקור נע משנה את [[term:wavelength|המרווח בין הגלים]] באוויר. מאזין נע לא נוגע במרווח, אלא פשוט נתקל בגלים לעתים קרובות יותר. בהתקרבות ב־⁦100 km/h⁩, הסירנה של ⁦700 Hz⁩ נשמעת ב־⁦762 Hz⁩ אם המכונית נעה, וב־⁦757 Hz⁩ אם המאזין נע.",
        },
        {
          en: "At high speed the two cases part company. At half the speed of sound, a moving source doubles the frequency, and a moving listener hears it raised by only one half. The reason is that sound travels in air, and the air decides who is really moving. If source and listener travel together at the same speed, the two shifts cancel, which is why the driver hears no change.",
          he: "במהירות גבוהה שני המקרים נפרדים. בחצי ממהירות הקול, מקור נע מכפיל את התדירות, ומאזין נע שומע אותה גבוהה רק פי אחד וחצי. הסיבה היא שהקול עובר באוויר, והאוויר קובע מי באמת נע. אם המקור והמאזין נוסעים יחד באותה מהירות, שתי ההסחות מבטלות זו את זו, ולכן מי שנוהג לא שומע שינוי.",
        },
        {
          scene: "DopplerWhoMovesScene",
          caption: {
            en: "The source moves, the listener moves, or it is light. The three curves start out together and separate as the speed grows. For sound the two cases give different answers. Light has a single curve, which runs between them.",
            he: "המקור נע, המאזין נע, או שמדובר באור. שלוש העקומות מתחילות יחד ונפרדות ככל שהמהירות גדלה. בקול שני המקרים נותנים תשובות שונות. לאור יש עקומה אחת, שעוברת ביניהן.",
          },
        },
        {
          en: "The [[/classical-mechanics/doppler-and-shock-waves|topic on Doppler and shock waves]] derives both formulas from the spacing of the waves.",
          he: "[[/classical-mechanics/doppler-and-shock-waves|הנושא על דופלר וגלי הלם]] מפתח את שתי הנוסחאות מתוך המרווח בין הגלים.",
        },
      ],
    },
    {
      title: { en: "At the speed of sound and beyond", he: "במהירות הקול ומעבר לה" },
      blocks: [
        {
          en: "The formula for a moving source has no limit: as the source nears the speed of sound, the waves ahead are squeezed towards zero spacing. At exactly that speed they no longer get away from the source at all, and the simple picture ends. Faster still, the source outruns its own sound. Someone ahead hears nothing until it has gone by. The waves pile up on a cone, and when that cone sweeps over a listener it is heard as a [[term:sonic-boom|sonic boom]]. The ratio of the two speeds is the [[term:mach-number|Mach number]].",
          he: "לנוסחה של מקור נע אין גבול: כשהמקור מתקרב למהירות הקול, הגלים שלפניו נדחסים למרווח ששואף לאפס. בדיוק במהירות הזאת הם כבר לא מתרחקים מהמקור כלל, והתמונה הפשוטה נגמרת. מהר יותר מזה, המקור משיג את הקול של עצמו. מי שלפניו לא שומע כלום עד שהוא חולף. הגלים נערמים על חרוט, וכשהחרוט הזה עובר על פני מאזין הוא נשמע כ[[term:sonic-boom|בום על־קולי]]. היחס בין שתי המהירויות הוא [[term:mach-number|מספר מאך]].",
        },
      ],
    },
    {
      title: { en: "Light shifts too", he: "גם האור מוסח" },
      blocks: [
        {
          en: "Light from a source that moves away arrives with a lower frequency, a [[term:redshift|redshift]], and light from one that approaches with a higher one, a [[term:blueshift|blueshift]]. Light needs no air or any other medium, so only the relative speed counts, and it makes no difference who is said to move. Moving clocks also run slow, so there is a small shift even when the motion is purely sideways. The [[/relativity/relativistic-doppler|topic on the relativistic Doppler effect]] explains why.",
          he: "אור ממקור שמתרחק מגיע בתדירות נמוכה יותר, [[term:redshift|הסחה לאדום]], ואור ממקור שמתקרב בתדירות גבוהה יותר, [[term:blueshift|הסחה לכחול]]. האור לא צריך אוויר או תווך אחר, ולכן קובעת רק המהירות היחסית, ואין הבדל על מי אומרים שהוא נע. שעונים נעים גם מפגרים, ולכן יש הסחה קטנה גם כשהתנועה היא רק הצידה. [[/relativity/relativistic-doppler|הנושא על אפקט דופלר היחסותי]] מסביר למה.",
        },
      ],
    },
    {
      title: { en: "What it is used for", he: "במה משתמשים בו" },
      blocks: [
        {
          en: "A shift in frequency reveals a speed without anyone having to touch the moving thing. Most instruments send out a wave and study the echo. The shift then happens twice: the target meets the wave as a moving listener and sends it back as a moving source.",
          he: "הסחה בתדירות מגלה מהירות בלי שיהיה צורך לגעת בגוף הנע. רוב המכשירים שולחים גל ובוחנים את ההד. ההסחה קורית אז פעמיים: המטרה פוגשת את הגל כמאזין נע, ושולחת אותו בחזרה כמקור נע.",
        },
        {
          en: "**Speed checks.** A police radar working at 24.15 GHz gets an echo shifted by about 4.8 kHz from a car that approaches at 30 m/s. The device mixes the echo with the wave it sent and counts the [[term:beats|beats]] between them.",
          he: "**בדיקת מהירות.** מכ״ם משטרתי שעובד ב־⁦24.15 GHz⁩ מקבל הד שמוסח ב־⁦4.8 kHz⁩ בערך ממכונית שמתקרבת ב־⁦30 m/s⁩. המכשיר מערבב את ההד עם הגל ששלח וסופר את [[term:beats|הפעימות]] ביניהם.",
        },
        {
          en: "**Blood flow.** An ultrasound probe at 2.5 MHz receives an echo shifted by about 650 Hz from blood that moves towards it at 20 cm/s. That difference lies in the range we can hear, which is why a Doppler scan can be played through a loudspeaker.",
          he: "**זרימת דם.** מתמר אולטרסאונד של ⁦2.5 MHz⁩ קולט הד שמוסח ב־⁦650 Hz⁩ בערך מדם שנע לעברו ב־⁦20 cm/s⁩. ההפרש הזה נמצא בתחום השמיעה, ולכן אפשר להשמיע בדיקת דופלר ברמקול.",
        },
        {
          en: "**Weather.** Weather radars show how fast rain moves towards them or away. The radars of the US weather service find this from the change in the phase of their returning pulses, which is closely related to a frequency shift.",
          he: "**מזג אוויר.** מכ״מי מזג אוויר מראים כמה מהר הגשם מתקרב אליהם או מתרחק. המכ״מים של שירות מזג האוויר האמריקאי מוצאים זאת מהשינוי במופע של הפולסים החוזרים, שקשור קשר הדוק להסחה בתדירות.",
        },
        {
          en: "**Planets of other stars.** A planet pulls its star round in a small circle, and the star's light shifts back and forth by a tiny amount. Jupiter moves the Sun at about 12 m/s, the Earth at about 0.1 m/s. In 1995 Michel Mayor and Didier Queloz found the planet 51 Pegasi b this way. It swings its star to and fro at 56 m/s.",
          he: "**כוכבי לכת סביב כוכבים אחרים.** כוכב לכת מושך את הכוכב שלו במעגל קטן, והאור של הכוכב מוסח מעט הלוך ושוב. צדק מניע את השמש ב־⁦12 m/s⁩ בערך, וכדור הארץ ב־⁦0.1 m/s⁩ בערך. ב־1995 מצאו כך מישל מאיור ודידייה קלו את כוכב הלכת ⁦51 Pegasi b⁩. הוא מניע את הכוכב שלו הלוך ושוב ב־⁦56 m/s⁩.",
        },
      ],
    },
    {
      title: { en: "Doppler, his mistake, and the train", he: "דופלר, הטעות שלו והרכבת" },
      blocks: [
        {
          en: "[[person:christian-doppler|Christian Doppler]] read his paper to the Royal Bohemian Society of Sciences in Prague on 25 May 1842. Five regular members were present. The title was about the coloured light of double stars, not about sound. He argued that a star coming towards us should look bluer and one moving away redder.",
          he: "[[person:christian-doppler|כריסטיאן דופלר]] הציג את מאמרו בפני החברה המלכותית הבוהמית למדעים בפראג ב־25 במאי 1842. נכחו חמישה חברים מן המניין. הכותרת עסקה באור הצבעוני של כוכבים כפולים, לא בקול. הוא טען שכוכב שמתקרב אלינו צריך להיראות כחול יותר, וכוכב שמתרחק אדום יותר.",
        },
        {
          en: "The formula was right and the example was wrong. Doppler took all stars to be white and their colours to come from motion. In fact a star's colour depends mainly on its temperature. Stars move far too slowly to change colour visibly, and they also send out light beyond both ends of the visible range, which would shift in to fill the gap.",
          he: "הנוסחה הייתה נכונה והדוגמה שגויה. דופלר הניח שכל הכוכבים לבנים ושהצבעים שלהם באים מהתנועה. למעשה צבעו של כוכב תלוי בעיקר בטמפרטורה שלו. כוכבים נעים לאט מדי מכדי לשנות צבע באופן שרואים, והם גם שולחים אור מעבר לשני קצות התחום הנראה, שהיה מוסח פנימה וממלא את החסר.",
        },
        {
          en: "The Dutch scientist [[person:christophe-buys-ballot|Christophe Buys Ballot]] did not believe the part about stars and tested the idea on sound. In February 1845 he put musicians with horns on an open railway wagon between Utrecht and Maarssen, but hail and snow spoiled the attempt. In June it worked. Musicians beside the track heard the note about a semitone high as the train approached and a semitone low as it left. That fits a train at about 70 km/h. Accounts differ on details such as whether the instruments were horns or trumpets. Buys Ballot accepted the effect for sound and went on rejecting Doppler's star colours.",
          he: "המדען ההולנדי [[person:christophe-buys-ballot|כריסטוף בויס בלוט]] לא האמין לחלק על הכוכבים ובדק את הרעיון על קול. בפברואר 1845 הוא העלה נגנים עם קרנות על קרון רכבת פתוח בין אוטרכט למארסן, אבל ברד ושלג קלקלו את הניסיון. ביוני זה הצליח. נגנים ליד המסילה שמעו את הצליל גבוה בחצי טון בערך כשהרכבת התקרבה, ונמוך בחצי טון כשהתרחקה. זה מתאים לרכבת ב־⁦70 km/h⁩ בערך. התיאורים חלוקים בפרטים, למשל אם הכלים היו קרנות או חצוצרות. בויס בלוט קיבל את האפקט בקול, והמשיך לדחות את צבעי הכוכבים של דופלר.",
        },
        {
          en: "In 1848 [[person:hippolyte-fizeau|Hippolyte Fizeau]], who did not know of Doppler's work, pointed to what would really show the effect in starlight: a shift of narrow lines in the spectrum. Twenty years later William Huggins reported such a shift for Sirius. His method was right but his number was not. He had Sirius moving away at 40 to 50 km/s, and today it is known to approach at 5.5 km/s. Reliable speeds of stars came with Hermann Carl Vogel's photographs of spectra, published in 1892.",
          he: "ב־1848 הצביע [[person:hippolyte-fizeau|איפוליט פיזו]], שלא הכיר את עבודתו של דופלר, על מה שבאמת יראה את האפקט באור הכוכבים: הסחה של קווים צרים בספקטרום. עשרים שנה אחר כך דיווח ויליאם האגינס על הסחה כזאת בכוכב סיריוס. השיטה שלו הייתה נכונה, אבל המספר לא. לפיו סיריוס מתרחק ב־40 עד ⁦50 km/s⁩, והיום ידוע שהוא מתקרב ב־⁦5.5 km/s⁩. מהירויות אמינות של כוכבים הגיעו עם צילומי הספקטרום של הרמן קרל פוגל, שפורסמו ב־1892.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f = f_0\\,\\frac{c}{c \\mp v_s}",
      text: {
        en: "Frequency heard at rest when the source moves at speed v_s. Use minus when it approaches and plus when it moves away. c is the speed of the wave, 343 m/s for sound in air at 20 °C.",
        he: "התדירות ששומעים במנוחה כשהמקור נע במהירות ⁦v_s⁩. מינוס כשהוא מתקרב ופלוס כשהוא מתרחק. c היא מהירות הגל, ⁦343 m/s⁩ לקול באוויר ב־⁦20 °C⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    },
    {
      tex: "f = f_0\\,\\frac{c \\pm v_o}{c}",
      text: {
        en: "Frequency heard when the listener moves at speed v_o and the source is at rest. Use plus towards the source and minus away from it.",
        he: "התדירות ששומעים כשהמאזין נע במהירות ⁦v_o⁩ והמקור במנוחה. פלוס לעבר המקור ומינוס בהתרחקות ממנו.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    },
    {
      tex: "f = f_0\\,\\frac{c}{c - v_s\\cos\\theta}",
      text: {
        en: "A source that does not move straight at you. θ is the angle between its motion and the line to you, at the moment the sound was sent. At 90° there is no shift.",
        he: "מקור שלא נע ישר אליכם. θ היא הזווית בין התנועה שלו לקו שמוביל אליכם, ברגע שהקול נשלח. ב־90° אין הסחה.",
      },
    },
    {
      tex: "\\frac{\\Delta f}{f_0} \\approx \\frac{v}{c}",
      text: {
        en: "For speeds far below that of the wave, the shift as a share of the frequency is simply the relative speed divided by the wave's speed. It no longer matters who moves.",
        he: "במהירויות נמוכות בהרבה מזו של הגל, החלק היחסי שבו התדירות משתנה הוא פשוט המהירות היחסית חלקי מהירות הגל. כבר לא חשוב מי נע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    },
    {
      tex: "\\Delta f \\approx \\frac{2 v}{c}\\,f_0",
      text: {
        en: "The shift of an echo from a target that approaches at speed v, as in speed radar and ultrasound. The factor 2 is there because the wave is shifted on the way out and again on the way back.",
        he: "ההסחה של הד ממטרה שמתקרבת במהירות v, כמו במכ״ם מהירות ובאולטרסאונד. הגורם 2 מופיע כי הגל מוסח בדרך הלוך ושוב בדרך חזור.",
      },
    },
    {
      tex: "f = f_0\\,\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}",
      text: {
        en: "Light from a source that comes closer at the speed v, with β = v/c. For a source that moves away, change the sign of β.",
        he: "אור ממקור שמתקרב במהירות v, כש־⁦β = v/c⁩. למקור שמתרחק הפכו את הסימן של β.",
      },
      topic: { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
    },
  ],
  table: {
    title: { en: "How large the shift is, from a street to a star", he: "כמה גדולה ההסחה, מרחוב ועד כוכב" },
    intro: {
      en: "The siren rows are worked out for still air at 20 °C, with the listener straight ahead or straight behind. The train horn uses a speed of sound of 340 m/s. The last three rows give the change in frequency, not the frequency itself.",
      he: "שורות הסירנה חושבו לאוויר שקט ב־⁦20 °C⁩, כשהמאזין ישר לפניה או ישר מאחוריה. לצופר הרכבת נלקחה מהירות קול של ⁦340 m/s⁩. שלוש השורות האחרונות נותנות את השינוי בתדירות, לא את התדירות עצמה.",
    },
    header: [
      { en: "What moves", he: "מה נע" },
      { en: "Speed", he: "מהירות" },
      { en: "Frequency sent", he: "התדירות שנשלחה" },
      { en: "Coming closer", he: "בהתקרבות" },
      { en: "Moving away", he: "בהתרחקות" },
    ],
    rows: [
      [{ en: "A siren in town", he: "סירנה בעיר" }, "50 km/h", "700 Hz", "730 Hz", "673 Hz"],
      [
        { en: "A siren on a main road", he: "סירנה בכביש ראשי" },
        "100 km/h",
        "700 Hz",
        "762 Hz",
        "648 Hz",
      ],
      [{ en: "A train horn", he: "צופר של רכבת" }, "35 m/s", "150 Hz", "167 Hz", "136 Hz"],
      [
        {
          en: "The same siren at the speed of a fast train",
          he: "אותה סירנה במהירות של רכבת מהירה",
        },
        "300 km/h",
        "700 Hz",
        "925 Hz",
        "563 Hz",
      ],
      [
        { en: "Blood, by ultrasound echo", he: "דם, לפי הד אולטרסאונד" },
        "20 cm/s",
        "2.5 MHz",
        "+649 Hz",
        "−649 Hz",
      ],
      [
        { en: "A car, by police radar echo", he: "מכונית, לפי הד של מכ״ם משטרתי" },
        "30 m/s",
        "24.15 GHz",
        "+4.83 kHz",
        "−4.83 kHz",
      ],
      [
        {
          en: "The Sun as Jupiter pulls it, in green light",
          he: "השמש כשצדק מושך אותה, באור ירוק",
        },
        "12.4 m/s",
        "5.5 × 10¹⁴ Hz",
        "+23 MHz",
        "−23 MHz",
      ],
    ],
  },
  timeline: [
    {
      year: "1842",
      title: { en: "Doppler's paper in Prague", he: "המאמר של דופלר בפראג" },
      text: {
        en: "[[person:christian-doppler|Doppler]] derives the shift for a moving source and a moving observer, and uses it to explain the colours of double stars. The rule is right, the use is not.",
        he: "[[person:christian-doppler|דופלר]] מפתח את ההסחה למקור נע ולצופה נע, ומשתמש בה כדי להסביר את הצבעים של כוכבים כפולים. הכלל נכון, השימוש לא.",
      },
    },
    {
      year: "1845",
      title: { en: "Musicians on a train", he: "נגנים על רכבת" },
      text: {
        en: "[[person:christophe-buys-ballot|Buys Ballot]] tests the effect with sound on the railway near Utrecht. The Dutch weather institute, which he later founded, gives the date as 3 June.",
        he: "[[person:christophe-buys-ballot|בויס בלוט]] בודק את האפקט בקול על מסילת הרכבת ליד אוטרכט. המכון המטאורולוגי ההולנדי, שהוא ייסד אחר כך, נוקב בתאריך 3 ביוני.",
      },
    },
    {
      year: "1848",
      title: { en: "Fizeau looks to spectral lines", he: "פיזו פונה לקווי הספקטרום" },
      text: {
        en: "[[person:hippolyte-fizeau|Fizeau]] tells a learned society in Paris that the motion of stars should shift the lines in their spectra. In France the effect is often named after both men.",
        he: "[[person:hippolyte-fizeau|פיזו]] אומר לאגודה מדעית בפריז שתנועת הכוכבים צריכה להסיח את הקווים בספקטרום שלהם. בצרפת האפקט נקרא לעתים קרובות על שם שניהם.",
      },
    },
    {
      year: "1852",
      title: { en: "An academy votes against it", he: "אקדמיה מצביעה נגדו" },
      text: {
        en: "The mathematician Joseph Petzval attacks the principle in Vienna with a faulty argument, and the academy there sides with him. Later the young [[person:ernst-mach|Ernst Mach]] demonstrates it in the laboratory with a whirling reed.",
        he: "המתמטיקאי יוזף פצוואל תוקף את העיקרון בווינה בטיעון שגוי, והאקדמיה שם מצדדת בו. אחר כך [[person:ernst-mach|ארנסט מאך]] הצעיר מדגים אותו במעבדה בעזרת לשונית צליל מסתובבת.",
      },
    },
    {
      year: "1868",
      title: { en: "Huggins and Sirius", he: "האגינס וסיריוס" },
      text: {
        en: "William Huggins reports the first speed of a star from a shifted line. Both the size and the direction turn out to be wrong, but the method convinces astronomers.",
        he: "ויליאם האגינס מדווח על המהירות הראשונה של כוכב לפי קו מוסח. גם הגודל וגם הכיוון מתגלים כשגויים, אבל השיטה משכנעת את האסטרונומים.",
      },
    },
    {
      year: "1872",
      title: { en: "Vogel measures the turning Sun", he: "פוגל מודד את סיבוב השמש" },
      text: {
        en: "Hermann Carl Vogel compares light from opposite edges of the Sun. The speed of rotation he finds agrees with the motion of sunspots, the first solid proof of the effect in light.",
        he: "הרמן קרל פוגל משווה אור משני קצות השמש. מהירות הסיבוב שהוא מוצא מתאימה לתנועת כתמי השמש, ההוכחה המוצקה הראשונה לאפקט באור.",
      },
    },
    {
      year: "1892",
      title: { en: "Reliable speeds of stars", he: "מהירויות אמינות של כוכבים" },
      text: {
        en: "Vogel publishes the speeds of 51 stars, measured on photographs of their spectra at Potsdam.",
        he: "פוגל מפרסם את המהירויות של 51 כוכבים, שנמדדו בפוטסדאם על צילומים של הספקטרום שלהם.",
      },
    },
    {
      year: "1949",
      title: { en: "Speeding tickets by radar", he: "דוחות מהירות לפי מכ״ם" },
      text: {
        en: "The state police in Connecticut begin to issue speeding tickets on the readings of a Doppler radar, after a trial in 1947.",
        he: "משטרת המדינה בקונטיקט מתחילה לתת דוחות מהירות לפי קריאות של מכ״ם דופלר, אחרי ניסוי ב־1947.",
      },
    },
    {
      year: "1995",
      title: { en: "A planet round another star", he: "כוכב לכת סביב כוכב אחר" },
      text: {
        en: "Mayor and Queloz detect 51 Pegasi b from the shifting light of its star. The discovery brings them a share of the 2019 Nobel Prize in Physics.",
        he: "מאיור וקלו מגלים את ⁦51 Pegasi b⁩ לפי האור המוסח של הכוכב שלו. התגלית מזכה אותם בחלק מפרס נובל לפיזיקה לשנת 2019.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Doppler effect in simple terms?", he: "מהו אפקט דופלר במילים פשוטות?" },
      answer: {
        en: "Waves from something that moves towards you reach you more often, and waves from something that moves away reach you less often. With sound you hear this as a higher note that drops to a lower one.",
        he: "גלים ממשהו שמתקרב מגיעים אליכם לעתים קרובות יותר, וגלים ממשהו שמתרחק לעתים רחוקות יותר. בקול שומעים זאת כצליל גבוה שצונח לנמוך.",
      },
    },
    {
      question: {
        en: "Does the pitch of a siren rise as it comes closer?",
        he: "האם הצליל של סירנה עולה כשהיא מתקרבת?",
      },
      answer: {
        en: "No. If the car keeps a steady speed, the pitch is highest when it is far off and only falls from there. It gets louder, and many people hear that as a rising note. A siren that wails up and down by itself adds its own changes on top.",
        he: "לא. אם המכונית נוסעת במהירות קבועה, הצליל גבוה ביותר כשהיא רחוקה, ומשם הוא רק יורד. הוא נעשה חזק יותר, ואנשים רבים שומעים את זה כצליל עולה. סירנה שמייללת בעצמה למעלה ולמטה מוסיפה על כך שינויים משלה.",
      },
    },
    {
      question: { en: "Does the driver hear the Doppler effect?", he: "האם מי שנוהג שומע את אפקט דופלר?" },
      answer: {
        en: "No. The driver moves along with the siren, so the two shifts cancel. An echo from a wall ahead is another matter: it comes back higher.",
        he: "לא. מי שנוהג נע יחד עם הסירנה, ולכן שתי ההסחות מבטלות זו את זו. הד מקיר שנמצא לפנים הוא עניין אחר: הוא חוזר גבוה יותר.",
      },
    },
    {
      question: { en: "Does wind change the pitch?", he: "האם הרוח משנה את גובה הצליל?" },
      answer: {
        en: "Not if the source and the listener both stand still and the wind is steady. The waves are carried along, but they arrive as often as they were sent.",
        he: "לא, אם המקור והמאזין עומדים במקום והרוח קבועה. הרוח סוחפת את הגלים, אבל הם מגיעים באותו קצב שבו נשלחו.",
      },
    },
    {
      question: {
        en: "What is the difference between the Doppler effect and redshift?",
        he: "מה ההבדל בין אפקט דופלר להסחה לאדום?",
      },
      answer: {
        en: "The Doppler effect is one cause, and redshift is the result seen in light: a lower frequency. Motion away from us makes a redshift, but so do gravity and the expansion of space.",
        he: "אפקט דופלר הוא סיבה אחת, והסחה לאדום היא התוצאה שרואים באור: תדירות נמוכה יותר. התרחקות מאיתנו יוצרת הסחה לאדום, אבל כך גם הכבידה והתפשטות המרחב.",
      },
    },
  ],
  related: [
    "redshift",
    "blueshift",
    "sonic-boom",
    "mach-number",
    "frequency",
    "wavelength",
    "relativistic-doppler",
    "beats",
  ],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms",
      label: {
        en: "Doppler effect and sonic booms, with the train horn example",
        he: "אפקט דופלר ובומים על־קוליים, עם דוגמת צופר הרכבת",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/college-physics-2e/pages/17-7-ultrasound",
      label: {
        en: "Ultrasound, with a worked example on blood flow",
        he: "אולטרסאונד, עם דוגמה פתורה על זרימת דם",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://physicstoday.aip.org/features/the-fall-and-rise-of-the-doppler-effect",
      label: {
        en: "David Nolte, The fall and rise of the Doppler effect (2020)",
        he: "דייוויד נולטה, נפילתו ועלייתו של אפקט דופלר (2020)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Doppler.pdf",
      label: {
        en: "Christian Doppler, in the Dictionary of Scientific Biography",
        he: "כריסטיאן דופלר, מתוך המילון לביוגרפיה מדעית",
      },
      publisher: "University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/On_the_coloured_light_of_the_binary_stars_and_some_other_stars_of_the_heavens",
      label: {
        en: "Doppler's paper of 1842 and what it claims",
        he: "המאמר של דופלר מ־1842 ומה הוא טוען",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.knmi.nl/over-het-knmi/nieuws/doppler-experiment-buys-ballot-160-jaar-geleden",
      label: {
        en: "Buys Ballot's experiment of 3 June 1845 (in Dutch)",
        he: "הניסוי של בויס בלוט מ־3 ביוני 1845 (בהולנדית)",
      },
      publisher: "KNMI, Royal Netherlands Meteorological Institute",
    },
    {
      url: "https://muurformules.sites.uu.nl/mural-paintings/christophorus-buys-ballot/?lang=en",
      label: {
        en: "Buys Ballot and the horn players on the railway",
        he: "בויס בלוט ונגני הקרן על המסילה",
      },
      publisher: "Utrecht University",
    },
    {
      url: "https://acoustics.org/pressroom/httpdocs/133rd/4pppa3.html",
      label: {
        en: "The Doppler illusion: why we hear a falling pitch rise",
        he: "אשליית דופלר: למה אנחנו שומעים צליל יורד כעולה",
      },
      publisher: "Acoustical Society of America",
    },
    {
      url: "https://auditory.org/asamtgs/asa97pen/4pPPa/4pPPa3.html",
      label: {
        en: "How changing loudness bends the pitch we hear, citing the 1996 study",
        he: "איך שינוי בעוצמה משנה את גובה הצליל שאנחנו שומעים, עם המחקר מ־1996",
      },
      publisher: "Acoustical Society of America",
    },
    {
      url: "https://galileo-unbound.blog/tag/orion/",
      label: {
        en: "Sirius, with Huggins's speed and the modern one",
        he: "סיריוס, עם המהירות של האגינס והמהירות המודרנית",
      },
      publisher: "David Nolte, Galileo Unbound",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sirius",
      label: {
        en: "Sirius, with its speed along the line of sight",
        he: "סיריוס, עם מהירותו לאורך קו הראייה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hermann_Carl_Vogel",
      label: { en: "Hermann Carl Vogel and his star speeds", he: "הרמן קרל פוגל ומהירויות הכוכבים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Doppler_effect",
      label: {
        en: "Doppler effect, with the police radar example",
        he: "אפקט דופלר, עם דוגמת המכ״ם המשטרתי",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Radar_speed_gun",
      label: { en: "Radar speed gun, with its early history", he: "אקדח מהירות, עם ההיסטוריה המוקדמת שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.noaa.gov/jetstream/doppler/how-radar-works",
      label: { en: "How weather radar measures motion", he: "איך מכ״ם מזג אוויר מודד תנועה" },
      publisher: "NOAA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Doppler_spectroscopy",
      label: {
        en: "Finding planets from the shifting light of stars",
        he: "מציאת כוכבי לכת לפי האור המוסח של כוכבים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/51_Pegasi_b",
      label: { en: "51 Pegasi b and its discovery", he: "⁦51 Pegasi b⁩ וגילויו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Speed_of_sound",
      label: { en: "Speed of sound in air at 20 °C", he: "מהירות הקול באוויר ב־⁦20 °C⁩" },
      publisher: "Wikipedia",
    },
  ],
};
