import type { TermArticle } from "./types";

export const acFrequency: TermArticle = {
  seo: {
    title: {
      en: "AC Frequency: 50 Hz and 60 Hz, and Why There Are Two",
      he: "תדירות זרם חילופין: ⁦50 Hz⁩ או ⁦60 Hz⁩, ולמה יש שתיים",
    },
    description: {
      en: "AC frequency is the number of times per second that mains current completes a cycle. See why there are 50 and 60 Hz, what hums, and what a blackout does.",
      he: "תדירות זרם החילופין היא מספר המחזורים של זרם הרשת בשנייה. ראו למה יש 50 ו־⁦60 Hz⁩, מה מזמזם, ומה קורה לתדירות בהפסקת חשמל.",
    },
  },
  definition: [
    {
      en: "AC frequency is the number of full cycles that an alternating current completes in one second: there, back, and to the start again. It is measured in hertz (Hz). The mains run at 50 Hz in most of the world and at 60 Hz in North America and some other countries.",
      he: "תדירות של זרם חילופין היא מספר המחזורים המלאים שהזרם משלים בשנייה אחת: הלוך, חזור, ושוב להתחלה. מודדים אותה בהרץ (⁦Hz⁩). רשת החשמל פועלת ב־⁦50 Hz⁩ ברוב העולם, וב־⁦60 Hz⁩ בצפון אמריקה ובעוד כמה מדינות.",
    },
    {
      en: "The number comes from a machine that turns. In a power station a magnet spins inside coils of wire, and [[term:electromagnetic-induction|induction]] makes a voltage that rises and falls once for every pair of poles that passes. A two-pole rotor on a 50 Hz grid therefore turns exactly 50 times a second, 3000 times a minute.",
      he: "המספר מגיע ממכונה מסתובבת. בתחנת כוח מגנט מסתובב בתוך סלילי תיל, ו[[term:electromagnetic-induction|השראה אלקטרומגנטית]] יוצרת מתח שעולה ויורד פעם אחת לכל זוג קטבים שעובר. לכן רוטור עם שני קטבים ברשת של ⁦50 Hz⁩ מסתובב בדיוק 50 פעמים בשנייה, 3000 פעמים בדקה.",
    },
    {
      scene: "MainsFrequencyScene",
      caption: {
        en: "One turn of the magnet makes one cycle and two flashes. The film is a hundred times slower than reality. A lamp takes power whichever way the current flows, so at 50 Hz it gets 100 pulses a second.",
        he: "סיבוב אחד של המגנט יוצר מחזור אחד ושני הבזקים. הסרט איטי פי מאה מהמציאות. נורה מקבלת הספק בשני כיווני הזרם, ולכן ב־⁦50 Hz⁩ היא מקבלת 100 פעימות בשנייה.",
      },
    },
    {
      en: "Those doubled pulses are what you notice of the mains. A transformer hums at 100 Hz on a 50 Hz grid and at 120 Hz on a 60 Hz one, because its iron core changes shape very slightly each time it is magnetised, in either direction. Cheap lamps flicker at the same rate, too fast to see directly but visible in a slow-motion film from a phone.",
      he: "הפעימות הכפולות האלה הן מה שמרגישים מהרשת. שנאי מזמזם ב־⁦100 Hz⁩ ברשת של ⁦50 Hz⁩, וב־⁦120 Hz⁩ ברשת של ⁦60 Hz⁩, כי ליבת הברזל שלו משנה מעט מאוד את צורתה בכל פעם שהיא מתמגנטת, בכל אחד מהכיוונים. נורות זולות מהבהבות באותו קצב, מהר מכדי לראות ישירות, אבל רואים את זה בסרטון הילוך איטי מהטלפון.",
    },
  ],
  sections: [
    {
      title: { en: "Why 50 and 60", he: "למה 50 ו־60" },
      blocks: [
        {
          en: "Neither number is a law of nature. In the first years every builder chose his own: 133, 125, 83, 42, 40, 25 Hz and many more. In 1918 London alone still had ten frequencies.",
          he: "אף אחד מהמספרים אינו חוק טבע. בשנים הראשונות כל יצרן בחר לעצמו: 133, 125, 83, 42, 40, ⁦25 Hz⁩ ועוד רבים. עוד ב־1918 היו בלונדון לבדה עשר תדירויות.",
        },
        {
          en: "The choice was a compromise. Motors and long lines work better at a low frequency, near 25 Hz. Lamps need at least about 42 Hz, or the light flickers. Transformers like a high frequency, because then they can be small. Something between 40 and 60 suits all three.",
          he: "הבחירה הייתה פשרה. מנועים וקווים ארוכים עובדים טוב יותר בתדירות נמוכה, סביב ⁦25 Hz⁩. נורות צריכות לפחות ⁦42 Hz⁩ בערך, אחרת האור מהבהב. שנאים אוהבים תדירות גבוהה, כי אז הם יכולים להיות קטנים. משהו בין 40 ל־60 מתאים לשלושתם.",
        },
        {
          en: "In 1891 two companies settled the matter without agreeing with each other: Westinghouse in Pittsburgh chose 60 Hz and AEG in Berlin chose 50 Hz. Each sold machines across its own continent, and the customers followed.",
          he: "ב־1891 שתי חברות הכריעו בעניין בלי להסכים זו עם זו: וסטינגהאוס בפיטסבורג בחרה ב־⁦60 Hz⁩, ו־⁦AEG⁩ בברלין בחרה ב־⁦50 Hz⁩. כל אחת מכרה מכונות ביבשת שלה, והלקוחות הלכו אחריה.",
        },
        {
          en: "The popular explanations are weaker than they sound. That 50 was picked because it fits the metric system is speculation: Gerhard Neidhöfer, an engineer who wrote the history of the number, could not confirm it. That [[person:nikola-tesla|Nikola Tesla]] fixed 60 Hz by calculation is often told as well, but the engineers usually named in the histories are Westinghouse's own, among them Charles Scott, Benjamin Lamme and Lewis Stillwell.",
          he: "ההסברים הנפוצים חלשים ממה שנדמה. הטענה ש־50 נבחר כי הוא מתאים לשיטה המטרית היא השערה: גרהרד ניידהפר, מהנדס שכתב את תולדות המספר, לא הצליח לאשר אותה. מספרים גם ש[[person:nikola-tesla|ניקולה טסלה]] קבע את ⁦60 Hz⁩ בחישוב, אבל המהנדסים שמוזכרים בדרך כלל במחקרים הם אנשי וסטינגהאוס עצמם, ובהם צ׳ארלס סקוט, בנג׳מין לאם ולואיס סטילוול.",
        },
        { heading: { en: "One country, two frequencies", he: "מדינה אחת, שתי תדירויות" } },
        {
          en: "Japan bought from both. Tokyo's first large generators came from AEG, and Osaka's from General Electric. To this day the east runs at 50 Hz and the west at 60 Hz, and power can cross only through a few converter stations. After the earthquake of 2011 this narrow passage kept the west from helping the east as much as it could have.",
          he: "יפן קנתה משתיהן. הגנרטורים הגדולים הראשונים של טוקיו הגיעו מ־⁦AEG⁩, ואלה של אוסקה מג׳נרל אלקטריק. עד היום המזרח פועל ב־⁦50 Hz⁩ והמערב ב־⁦60 Hz⁩, והספק יכול לעבור ביניהם רק דרך כמה תחנות המרה. אחרי רעידת האדמה של 2011 המעבר הצר הזה מנע מהמערב לעזור למזרח ככל שיכול היה.",
        },
      ],
    },
    {
      title: { en: "The frequency tells if there is enough power", he: "התדירות מגלה אם יש די חשמל" },
      blocks: [
        {
          en: "A grid stores almost nothing. What the customers use has to be generated at the same moment. If a power station fails, the missing energy comes out of the only store at hand, the [[term:kinetic-energy|kinetic energy]] of all the turning rotors. They slow down, and the frequency falls in the whole grid at once.",
          he: "רשת חשמל לא אוגרת כמעט כלום. מה שהצרכנים משתמשים בו חייב להיות מיוצר באותו רגע. אם תחנת כוח נופלת, האנרגיה החסרה נלקחת מהמאגר היחיד שבהישג יד, [[term:kinetic-energy|האנרגיה הקינטית]] של כל הרוטורים המסתובבים. הם מאטים, והתדירות יורדת בכל הרשת בבת אחת.",
        },
        {
          scene: "GridBalanceScene",
          caption: {
            en: "Lose a power station and the whole grid slows down. The reserve stops the fall within seconds if it is large enough. If not, the frequency reaches the dashed line and customers are cut off to save the rest.",
            he: "כשתחנת כוח נופלת, הרשת כולה מאטה. הרזרבה עוצרת את הירידה בתוך שניות, אם היא גדולה מספיק. אם לא, התדירות מגיעה לקו המקווקו, ומנתקים צרכנים כדי להציל את השאר.",
          },
        },
        {
          en: "This happened in Britain on 9 August 2019. A lightning strike, a wind farm and a gas power station took away more than the reserve could cover, and the frequency sank to 48.8 Hz. Relays then disconnected about 5% of the demand, 1.1 million customers, for 15 to 45 minutes. Less than five minutes after the first fault the grid was back at 50 Hz.",
          he: "זה קרה בבריטניה ב־9 באוגוסט 2019. פגיעת ברק, חוות רוח ותחנת כוח בגז לקחו יותר ממה שהרזרבה יכלה לכסות, והתדירות שקעה ל־⁦48.8 Hz⁩. אז ניתקו ממסרים בערך 5% מהצריכה, 1.1 מיליון צרכנים, למשך 15 עד 45 דקות. פחות מחמש דקות אחרי התקלה הראשונה הרשת חזרה ל־⁦50 Hz⁩.",
        },
        {
          en: "A small error matters too, if it lasts. Early in 2018 a dispute between Serbia and Kosovo left the grid of continental Europe slightly short, at 49.996 Hz on average. Oven clocks that count the cycles of the mains fell almost six minutes behind, from Spain to Turkey.",
          he: "גם סטייה קטנה משנה, אם היא נמשכת. בתחילת 2018 השאיר סכסוך בין סרביה לקוסובו את הרשת של יבשת אירופה במחסור קל, בתדירות ממוצעת של ⁦49.996 Hz⁩. שעוני תנור שסופרים את מחזורי הרשת פיגרו בכמעט שש דקות, מספרד ועד טורקיה.",
        },
      ],
    },
    {
      title: { en: "What the frequency changes in a circuit", he: "מה התדירות משנה במעגל" },
      blocks: [
        {
          en: "A plain resistor, such as a kettle, does not care about the frequency. Coils and capacitors do. The [[term:reactance|reactance]] of a coil grows with the frequency, because the current has to change faster. That of a capacitor shrinks. Formulas use the *angular frequency* $\\omega = 2\\pi f$, which is 314 radians per second at 50 Hz and 377 at 60 Hz.",
          he: "לנגד פשוט, כמו קומקום, לא אכפת מהתדירות. לסלילים ולקבלים אכפת. ה[[term:reactance|היגב]] של סליל גדל עם התדירות, כי הזרם צריך להשתנות מהר יותר. ההיגב של קבל קטן. בנוסחאות משתמשים ב*תדירות הזוויתית* $\\omega = 2\\pi f$, שהיא 314 רדיאנים לשנייה ב־⁦50 Hz⁩ ו־377 ב־⁦60 Hz⁩.",
        },
        {
          en: "That is why an old appliance can suffer abroad even when the voltage is right. A simple motor made for 60 Hz runs about 17% slower on 50 Hz. A [[term:transformer|transformer]] made for 60 Hz may overheat there, because its core is magnetised for longer in each half cycle. Phone and laptop chargers turn the current into DC first and accept both.",
          he: "לכן מכשיר ישן יכול לסבול בחוץ לארץ גם כשהמתח נכון. מנוע פשוט שנבנה ל־⁦60 Hz⁩ מסתובב לאט יותר בכ־17% ב־⁦50 Hz⁩. [[term:transformer|שנאי]] שנבנה ל־⁦60 Hz⁩ עלול להתחמם שם יותר מדי, כי הליבה שלו מתמגנטת זמן ארוך יותר בכל חצי מחזור. מטענים של טלפונים ומחשבים הופכים קודם את הזרם לזרם ישר ומקבלים את שתיהן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f = \\frac{1}{T}, \\qquad \\omega = 2\\pi f",
      text: {
        en: "Frequency f from the time T of one cycle, and the angular frequency ω. At 50 Hz a cycle takes 20 ms.",
        he: "תדירות f מתוך הזמן T של מחזור אחד, והתדירות הזוויתית ω. ב־⁦50 Hz⁩ מחזור נמשך ⁦20 ms⁩.",
      },
    },
    {
      tex: "n = \\frac{120\\,f}{p}",
      text: {
        en: "Speed n of a synchronous generator in turns per minute, with p poles. On 50 Hz: 3000 for two poles, 1500 for four.",
        he: "מהירות n של גנרטור סינכרוני בסיבובים לדקה, עם p קטבים. ב־⁦50 Hz⁩: 3000 לשני קטבים, 1500 לארבעה.",
      },
    },
    {
      tex: "X_L = \\omega L, \\qquad X_C = \\frac{1}{\\omega C}",
      text: {
        en: "Reactance of a coil L and of a capacitor C. The first grows with the frequency and the second falls.",
        he: "היגב של סליל L ושל קבל C. הראשון גדל עם התדירות והשני קטן.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
    },
    {
      tex: "\\frac{df}{dt} = \\frac{f_0}{2H}\\,\\frac{P_{\\text{made}} - P_{\\text{used}}}{P_{\\text{used}}}",
      text: {
        en: "How fast the frequency of a grid changes when generation and demand differ. H is the energy of the rotors divided by the demand, a few seconds.",
        he: "כמה מהר משתנה התדירות של רשת כשהייצור והצריכה שונים. H היא האנרגיה של הרוטורים חלקי הצריכה, כמה שניות.",
      },
    },
  ],
  table: {
    title: { en: "50 Hz and 60 Hz side by side", he: "⁦50 Hz⁩ מול ⁦60 Hz⁩" },
    intro: {
      en: "The last two rows are for a coil of 0.1 H and a capacitor of 10 µF.",
      he: "שתי השורות האחרונות הן לסליל של ⁦0.1 H⁩ ולקבל של ⁦10 µF⁩.",
    },
    header: [{ en: "Quantity", he: "גודל" }, { en: "50 Hz", he: "⁦50 Hz⁩" }, { en: "60 Hz", he: "⁦60 Hz⁩" }],
    rows: [
      [
        { en: "Where", he: "איפה" },
        {
          en: "Europe, Israel, India, China, most of Asia and Africa, eastern Japan",
          he: "אירופה, ישראל, הודו, סין, רוב אסיה ואפריקה, מזרח יפן",
        },
        {
          en: "United States, Canada, Mexico, Brazil, South Korea, Taiwan, Saudi Arabia, western Japan",
          he: "ארצות הברית, קנדה, מקסיקו, ברזיל, דרום קוריאה, טאיוואן, ערב הסעודית, מערב יפן",
        },
      ],
      [{ en: "One cycle", he: "מחזור אחד" }, "20 ms", "16.7 ms"],
      [{ en: "Angular frequency", he: "תדירות זוויתית" }, "314 rad/s", "377 rad/s"],
      [{ en: "Two-pole rotor, turns per minute", he: "רוטור דו־קוטבי, סיבובים לדקה" }, "3000", "3600"],
      [{ en: "Hum and flicker", he: "זמזום והבהוב" }, "100 Hz", "120 Hz"],
      [{ en: "Reactance of the coil", he: "היגב הסליל" }, "31.4 Ω", "37.7 Ω"],
      [{ en: "Reactance of the capacitor", he: "היגב הקבל" }, "318 Ω", "265 Ω"],
    ],
  },
  timeline: [
    {
      year: "1886",
      title: { en: "133 cycles a second", he: "133 מחזורים בשנייה" },
      text: {
        en: "Westinghouse in the United States builds its first practical AC generator. It has eight poles and is driven by a belt at 2000 turns a minute, and from this comes the odd number 133⅓ Hz.",
        he: "וסטינגהאוס בארצות הברית בונה את גנרטור זרם החילופין המעשי הראשון שלה. יש לו שמונה קטבים, ורצועה מסובבת אותו 2000 פעמים בדקה. מכאן המספר המוזר ⁦133⅓ Hz⁩.",
      },
    },
    {
      year: "1891",
      title: { en: "Two choices in one year", he: "שתי בחירות בשנה אחת" },
      text: {
        en: "A line 175 km long carries power from Lauffen to an exhibition in Frankfurt, at 40 Hz. In the same year Westinghouse chooses 60 Hz and AEG chooses 50 Hz.",
        he: "קו באורך ⁦175 km⁩ מעביר הספק מלאופן לתערוכה בפרנקפורט, ב־⁦40 Hz⁩. באותה שנה בוחרת וסטינגהאוס ב־⁦60 Hz⁩ ו־⁦AEG⁩ ב־⁦50 Hz⁩.",
      },
    },
    {
      year: "1896",
      title: { en: "Japan is divided", he: "יפן נחלקת" },
      text: {
        en: "The Tokyo Electric Light Company installs six generators from AEG, at 50 Hz. Machines from America have already brought 60 Hz to other parts of the country.",
        he: "חברת החשמל של טוקיו מתקינה שישה גנרטורים של ⁦AEG⁩, ב־⁦50 Hz⁩. מכונות מאמריקה כבר הביאו ⁦60 Hz⁩ לחלקים אחרים של המדינה.",
      },
    },
    {
      year: "1918",
      title: { en: "The mains tell the time", he: "הרשת מראה את השעה" },
      text: {
        en: "Henry Warren patents an electric clock that counts the cycles of the grid. From now on power companies have a reason to keep the frequency exact.",
        he: "הנרי וורן רושם פטנט על שעון חשמלי שסופר את מחזורי הרשת. מעכשיו יש לחברות החשמל סיבה לשמור על תדירות מדויקת.",
      },
    },
    {
      year: "2018",
      title: { en: "Six lost minutes", he: "שש דקות שאבדו" },
      text: {
        en: "For weeks the grid of continental Europe runs a few thousandths of a hertz too slow. Clocks that rely on it fall almost six minutes behind.",
        he: "במשך שבועות פועלת הרשת של יבשת אירופה לאט מדי, בכמה אלפיות הרץ. שעונים שנסמכים עליה מפגרים בכמעט שש דקות.",
      },
    },
    {
      year: "2019",
      title: { en: "Britain drops to 48.8 Hz", he: "בריטניה יורדת ל־⁦48.8 Hz⁩" },
      text: {
        en: "On 9 August several generators fail within a minute and a half, and 1.1 million customers are cut off automatically to save the rest of the grid.",
        he: "ב־9 באוגוסט נופלים כמה גנרטורים בתוך דקה וחצי, ו־1.1 מיליון צרכנים מנותקים אוטומטית כדי להציל את שאר הרשת.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is 50 Hz or 60 Hz better?", he: "מה עדיף, ⁦50 Hz⁩ או ⁦60 Hz⁩?" },
      answer: {
        en: "Neither by much. At 60 Hz motors and transformers can be a little smaller. At 50 Hz long lines lose a little less voltage. The gain would never pay for replacing the machines of a whole country.",
        he: "אף אחת לא עדיפה בהרבה. ב־⁦60 Hz⁩ מנועים ושנאים יכולים להיות קצת יותר קטנים. ב־⁦50 Hz⁩ קווים ארוכים מאבדים קצת פחות מתח. הרווח לעולם לא היה מכסה את ההחלפה של כל המכונות במדינה.",
      },
    },
    {
      question: { en: "Can I use a 60 Hz appliance on 50 Hz?", he: "אפשר להשתמש במכשיר של ⁦60 Hz⁩ ברשת של ⁦50 Hz⁩?" },
      answer: {
        en: "Read the label. If it says 50/60 Hz and the voltage fits, yes. Most chargers and electronics do. Appliances with a simple motor, a transformer or a mains clock may run slowly, get hot or lose time.",
        he: "קראו את התווית. אם כתוב ⁦50/60 Hz⁩ והמתח מתאים, כן. כך ברוב המטענים והמכשירים האלקטרוניים. מכשירים עם מנוע פשוט, שנאי או שעון שנסמך על הרשת עלולים לפעול לאט, להתחמם או לפגר.",
      },
    },
    {
      question: { en: "Why do planes use 400 Hz?", he: "למה מטוסים משתמשים ב־⁦400 Hz⁩?" },
      answer: {
        en: "To save weight. At a higher frequency transformers and motors need much less iron. The price is a larger voltage loss along the wires, but in a plane the wires are short.",
        he: "כדי לחסוך במשקל. בתדירות גבוהה יותר שנאים ומנועים צריכים הרבה פחות ברזל. המחיר הוא אובדן מתח גדול יותר לאורך החוטים, אבל במטוס החוטים קצרים.",
      },
    },
    {
      question: { en: "Why do some trains run on 16.7 Hz?", he: "למה יש רכבות שפועלות ב־⁦16.7 Hz⁩?" },
      answer: {
        en: "It is an inheritance. Early railway motors worked poorly at 50 Hz, so Germany, Austria, Switzerland, Sweden and Norway built their lines for a third of it. Modern locomotives would not need it, but replacing the whole supply would cost too much.",
        he: "זו ירושה. מנועי הרכבת הראשונים עבדו רע ב־⁦50 Hz⁩, ולכן גרמניה, אוסטריה, שווייץ, שוודיה ונורווגיה בנו את הקווים שלהן לשליש ממנה. קטרים מודרניים לא היו צריכים אותה, אבל החלפה של כל האספקה הייתה עולה יותר מדי.",
      },
    },
  ],
  related: ["frequency", "reactance", "impedance", "phasor", "transformer", "electromagnetic-induction", "resonance"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Utility_frequency",
      label: { en: "Utility frequency: history and countries", he: "תדירות הרשת: היסטוריה ומדינות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ocw.uc3m.es/pluginfile.php/542/mod_page/content/15/50Hz_Frequency_History.pdf",
      label: {
        en: "Gerhard Neidhöfer: how the 50 Hz standard emerged",
        he: "גרהרד ניידהפר: איך נולד התקן של ⁦50 Hz⁩",
      },
      publisher: "IEEE Power & Energy Magazine",
    },
    {
      url: "https://manuscript.isc.ac/Inventory/49/1271745.htm",
      label: { en: "Edward Owen: the origins of 60 Hz (abstract)", he: "אדוארד אוון: המקורות של ⁦60 Hz⁩ (תקציר)" },
      publisher: "IEEE Industry Applications Magazine",
    },
    {
      url: "https://www.ofgem.gov.uk/sites/default/files/docs/eso_technical_report_-_final.pdf",
      label: { en: "Report on the events of 9 August 2019", he: "דוח על האירועים של 9 באוגוסט 2019" },
      publisher: "National Grid ESO",
    },
    {
      url: "https://www.entsoe.eu/news/2018/03/06/press-release-continuing-frequency-deviation-in-the-continental-european-power-system-originating-in-serbia-kosovo-political-solution-urgently-needed-in-addition-to-technical/",
      label: { en: "The slow clocks of 2018", he: "השעונים המפגרים של 2018" },
      publisher: "ENTSO-E",
    },
    {
      url: "https://en.wikipedia.org/wiki/15_kV_AC_railway_electrification",
      label: { en: "Why some railways use 16.7 Hz", he: "למה יש מסילות שמשתמשות ב־⁦16.7 Hz⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electricity_sector_in_Japan",
      label: { en: "The two grids of Japan", he: "שתי הרשתות של יפן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mains_hum",
      label: { en: "Mains hum", he: "זמזום הרשת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mains_electricity_by_country",
      label: { en: "Mains electricity by country", he: "חשמל הרשת לפי מדינות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Henry_E._Warren",
      label: { en: "Henry Warren and the electric clock", he: "הנרי וורן והשעון החשמלי" },
      publisher: "Wikipedia",
    },
  ],
};
