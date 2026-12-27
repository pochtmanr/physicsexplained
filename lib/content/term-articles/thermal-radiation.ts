import type { TermArticle } from "./types";

export const thermalRadiation: TermArticle = {
  seo: {
    title: {
      en: "Thermal Radiation: Definition, T⁴ Law and Emissivity",
      he: "קרינת חום: הגדרה, חוק החזקה הרביעית ואמיסיביות",
    },
    description: {
      en: "Thermal radiation is the light, mostly infrared, that every object emits because of its temperature. How much, at what wavelength, and why colour misleads.",
      he: "קרינת חום היא האור, רובו תת־אדום, שכל גוף פולט בגלל הטמפרטורה שלו. כמה ממנו נפלט, באיזה אורך גל, ולמה הצבע מטעה.",
    },
  },
  definition: [
    {
      en: "Thermal radiation is the electromagnetic radiation that every body emits because of its [[term:temperature|temperature]]. It needs nothing to travel through, so it carries [[term:heat|heat]] across empty space, which is how the warmth of the Sun reaches the Earth.",
      he: "קרינת חום היא הקרינה האלקטרומגנטית שכל גוף פולט בגלל ה[[term:temperature|טמפרטורה]] שלו. היא אינה צריכה שום תווך, ולכן היא מעבירה [[term:heat|חום]] דרך חלל ריק. כך מגיע החום של השמש אל כדור הארץ.",
    },
    {
      en: "It is light, in the wide sense of the word. Things near room temperature emit it in the infrared, which the eye cannot see but the skin feels as warmth near a fire or a hot stove. Hotter things emit more of it and at shorter wavelengths. From about 525 °C a solid begins to glow a dull red, and the filament of a lamp, hotter still, looks nearly white. Thermal radiation is one of three ways in which heat travels. The other two, [[term:thermal-conduction|conduction]] and [[term:convection|convection]], need matter between the hot place and the cold one.",
      he: "זהו אור, במובן הרחב של המילה. דברים שקרובים לטמפרטורת החדר פולטים אותו בתת־אדום: העין אינה רואה אותו, אבל העור חש בו כחמימות ליד אש או תנור חם. דברים חמים יותר פולטים ממנו יותר, ובאורכי גל קצרים יותר. מ־⁦525 °C⁩ בערך מתחיל מוצק לזהור באדום עמום, וחוט הלהט של נורה, שחם עוד יותר, נראה כמעט לבן. קרינת חום היא אחת משלוש הדרכים שבהן חום עובר ממקום למקום. שתי האחרות, [[term:thermal-conduction|הולכה]] ו[[term:convection|הסעה]], צריכות חומר בין המקום החם למקום הקר.",
    },
    {
      en: "Every surface also absorbs radiation from whatever surrounds it. What a body loses by radiation is therefore a difference: what it emits minus what it takes in. A cup of tea in a room emits strongly, the walls of the room emit a little less strongly back, and the cup cools by the gap between the two.",
      he: "כל משטח גם בולע קרינה ממה שמקיף אותו. לכן מה שגוף מאבד בקרינה הוא הפרש: מה שהוא פולט פחות מה שהוא קולט. כוס תה בחדר פולטת חזק, קירות החדר פולטים אליה בחזרה קצת פחות חזק, והכוס מתקררת לפי הפער בין השניים.",
    },
    {
      scene: "RadiantExchangeScene",
      caption: {
        en: "One square metre of a surface: what it emits, absorbs and loses. The curve shows the power the surface radiates at each temperature. The round point is the surface, the square point is the surroundings on the same curve, and the thick bar between their heights is the net loss. Choose the surface and set the two temperatures.",
        he: "מטר רבוע אחד של משטח: מה הוא פולט, בולע ומאבד. העקומה מראה את ההספק שהמשטח קורן בכל טמפרטורה. הנקודה העגולה היא המשטח, המרובעת היא הסביבה על אותה עקומה, והפס העבה בין הגבהים שלהן הוא ההפסד נטו. בחרו את המשטח וקבעו את שתי הטמפרטורות.",
      },
    },
    {
      en: "With white paint at 80 °C in a room at 20 °C the figure gives 794 watts emitted by each square metre, 377 absorbed and 417 lost. Set both temperatures to 20 °C and the loss is zero, although the surface still emits 377 watts. Things in [[term:thermal-equilibrium|thermal equilibrium]] have not stopped radiating. They take in exactly as much as they give out.",
      he: "כשצבע לבן נמצא ב־⁦80 °C⁩ בחדר של ⁦20 °C⁩, האיור נותן לכל מטר רבוע 794 ואט שנפלטים, 377 שנבלעים ו־417 שאובדים. קבעו את שתי הטמפרטורות ל־⁦20 °C⁩, וההפסד הוא אפס, אף שהמשטח עדיין פולט 377 ואט. דברים שנמצאים ב[[term:thermal-equilibrium|שיווי משקל תרמי]] לא הפסיקו לקרון. הם קולטים בדיוק כמה שהם פולטים.",
    },
  ],
  sections: [
    {
      title: { en: "How much: the fourth-power law", he: "כמה: חוק החזקה הרביעית" },
      blocks: [
        {
          en: "The power radiated grows very steeply with temperature. One square metre of an ideal emitter gives out 316 watts at 0 °C, 419 watts at 20 °C and 1099 watts at 100 °C. The rule behind these numbers uses the absolute temperature, in kelvin: double it and the power rises 16 times, because the power is proportional to its fourth power.",
          he: "ההספק שנקרן גדל בתלילות רבה עם הטמפרטורה. מטר רבוע אחד של פולט אידאלי נותן 316 ואט ב־⁦0 °C⁩, ‏419 ואט ב־⁦20 °C⁩ ו־1099 ואט ב־⁦100 °C⁩. הכלל שמאחורי המספרים האלה משתמש בטמפרטורה המוחלטת, בקלווין: הכפילו אותה, וההספק גדל פי 16, מפני שהוא פרופורציוני לחזקה הרביעית שלה.",
        },
        {
          en: "In symbols, a surface of area $A$ at absolute temperature $T$ emits $P = \\varepsilon\\sigma A T^4$. The constant $\\sigma = 5.670374419 \\times 10^{-8}$ W/(m²·K⁴) is the Stefan–Boltzmann constant. The emissivity $\\varepsilon$ is a number between 0 and 1 that says how good an emitter the surface is. In surroundings at temperature $T_0$ the net loss is $P = \\varepsilon\\sigma A\\,(T^4 - T_0^4)$.",
          he: "בסימנים, משטח ששטחו $A$ בטמפרטורה מוחלטת $T$ פולט $P = \\varepsilon\\sigma A T^4$. הקבוע $\\sigma = 5.670374419 \\times 10^{-8}$ ⁦W/(m²·K⁴)⁩ הוא קבוע סטפן–בולצמן. האמיסיביות $\\varepsilon$ היא מספר בין 0 ל־1 שאומר כמה טוב המשטח פולט. בסביבה בטמפרטורה $T_0$ ההפסד נטו הוא $P = \\varepsilon\\sigma A\\,(T^4 - T_0^4)$.",
        },
        {
          en: "Josef Stefan found the fourth power in 1879, from other people's measurements, among them John Tyndall's on a glowing platinum wire. In 1884 [[person:ludwig-boltzmann|Ludwig Boltzmann]] derived the law from thermodynamics, by treating radiation in a box as the working substance of an engine. Stefan used it at once to estimate the temperature of the Sun's surface and got about 5700 K, close to the modern value. An earlier estimate, made by Claude Pouillet in 1838, had been 1800 °C.",
          he: "יוזף סטפן מצא את החזקה הרביעית ב־1879 ממדידות של אחרים, ובהן אלה של ג׳ון טינדל על תיל פלטינה זוהר. ב־1884 גזר [[person:ludwig-boltzmann|לודוויג בולצמן]] את החוק מהתרמודינמיקה, כשהתייחס לקרינה בתיבה כאל חומר העבודה של מנוע. סטפן השתמש בו מיד כדי להעריך את הטמפרטורה של פני השמש, וקיבל בערך ⁦5700 K⁩, קרוב לערך של היום. הערכה קודמת, של קלוד פוייה מ־1838, הייתה ⁦1800 °C⁩.",
        },
        {
          en: "For a small difference in temperature the law looks much simpler. Then $T^4 - T_0^4 \\approx 4T_0^3\\,(T - T_0)$, so the loss is nearly proportional to the difference, with about 5.7 W for each square metre and each kelvin at room temperature for a good emitter. That is about as much as still air carries away by convection. For a warm object in a room, radiation is not a small correction. It is roughly half of the heat loss.",
          he: "כשהפרש הטמפרטורות קטן, החוק נראה פשוט הרבה יותר. אז $T^4 - T_0^4 \\approx 4T_0^3\\,(T - T_0)$, וההפסד כמעט פרופורציוני להפרש: בערך ⁦5.7 W⁩ לכל מטר רבוע ולכל קלווין בטמפרטורת החדר, בפולט טוב. זה בערך כמו מה שאוויר עומד נושא בהסעה. בגוף חם בחדר הקרינה אינה תיקון קטן. היא בערך חצי מאובדן החום.",
        },
      ],
    },
    {
      title: { en: "Black, white and shiny: emissivity", he: "שחור, לבן ומבריק: האמיסיביות" },
      blocks: [
        {
          en: "A surface that absorbs all the radiation falling on it is called a [[term:black-body|black body]]. It is also the best possible emitter, with $\\varepsilon = 1$. The two go together for every surface: at each wavelength a body emits exactly as well as it absorbs. [[person:gustav-kirchhoff|Gustav Kirchhoff]] stated this in 1859. If it were not so, two bodies at the same temperature facing each other could make one of them warmer, with nothing driving the heat.",
          he: "משטח שבולע את כל הקרינה שנופלת עליו נקרא [[term:black-body|גוף שחור]]. הוא גם הפולט הטוב ביותר שאפשר, עם $\\varepsilon = 1$. השניים הולכים יחד בכל משטח: בכל אורך גל גוף פולט טוב בדיוק כמו שהוא בולע. [[person:gustav-kirchhoff|גוסטב קירכהוף]] קבע זאת ב־1859. אילולא כן, שני גופים באותה טמפרטורה שפונים זה אל זה היו יכולים לחמם אחד מהם בלי ששום דבר מניע את החום.",
        },
        {
          en: "The words black and white describe what a surface does to visible light. They say very little about the infrared, where things at ordinary temperatures radiate. White paint, paper, skin, water, ice and brick all have emissivities of 0.9 or more: in the infrared they are nearly black. A white radiator heats a room as well as a black one.",
          he: "המילים שחור ולבן מתארות מה משטח עושה לאור נראה. הן אומרות מעט מאוד על התת־אדום, שבו קורנים דברים בטמפרטורות רגילות. לצבע לבן, לנייר, לעור, למים, לקרח וללבנים יש אמיסיביות של 0.9 או יותר: בתת־אדום הם כמעט שחורים. רדיאטור לבן מחמם חדר לא פחות טוב משחור.",
        },
        {
          en: "The real exception is bare, polished metal, with emissivities of a few hundredths. It reflects infrared as it reflects light. This is why a vacuum flask is silvered, why rescue blankets are metal foil, and why the same foil at 80 °C radiates a thirtieth of what a painted surface does. It is also why an infrared thermometer pointed at a shiny pan gives a reading far too low. In 1804 John Leslie showed all of this with a metal cube full of hot water, each face finished differently: the blackened face radiated most and the polished one least, though all were at one temperature.",
          he: "היוצאת מן הכלל האמיתית היא מתכת חשופה ומלוטשת, עם אמיסיביות של כמה מאיות. היא מחזירה תת־אדום כמו שהיא מחזירה אור. לכן מכסיפים תרמוס, לכן שמיכות חירום עשויות מרדיד מתכת, ולכן אותו רדיד ב־⁦80 °C⁩ קורן חלק אחד מ־30 ממה שמשטח צבוע קורן. מהסיבה הזאת גם מד־חום תת־אדום שמכוונים אל סיר מבריק נותן קריאה נמוכה בהרבה מהאמת. ב־1804 הראה ג׳ון לסלי את כל זה בעזרת קובייה ממתכת מלאה מים חמים, שכל פאה שלה עובדה אחרת: הפאה המושחרת קרנה הכי הרבה והמלוטשת הכי מעט, אף שכולן היו באותה טמפרטורה.",
        },
        {
          en: "Sunlight is another matter, because most of its energy is visible and near-infrared light, where colour does count. A black car in the sun absorbs more than a white one. Both then get rid of the heat equally well, since in the far infrared their paints hardly differ.",
          he: "אור השמש הוא עניין אחר, מפני שרוב האנרגיה שלו היא אור נראה ותת־אדום קרוב, ושם הצבע כן חשוב. מכונית שחורה בשמש בולעת יותר מלבנה. אחר כך שתיהן נפטרות מהחום באותה מידה, כי בתת־אדום הרחוק הצבעים שלהן כמעט אינם נבדלים.",
        },
      ],
    },
    {
      title: { en: "At what wavelength: the spectrum", he: "באיזה אורך גל: הספקטרום" },
      blocks: [
        {
          en: "Thermal radiation is not a single wavelength. It is spread in a broad hump, and the top of the hump moves to shorter wavelengths as the temperature rises: the peak wavelength times the absolute temperature is a constant, 2.898 mm·K. This is [[term:wien-displacement-law|Wien's displacement law]], found by [[person:wilhelm-wien|Wilhelm Wien]] in 1893.",
          he: "קרינת חום אינה אורך גל יחיד. היא פרושה בגבעה רחבה, וראש הגבעה זז לאורכי גל קצרים יותר כשהטמפרטורה עולה: אורך הגל של השיא כפול הטמפרטורה המוחלטת הוא קבוע, ⁦2.898 mm·K⁩. זהו [[term:wien-displacement-law|חוק ההעתקה של וין]], ש[[person:wilhelm-wien|וילהלם וין]] מצא ב־1893.",
        },
        {
          scene: "PlanckSpectrumScene",
          caption: {
            en: "The spectrum of a black body, from room temperature to a hot star. Brightness against wavelength at the temperature set by the slider. The visible band is shaded. The solid curve is Planck's law, which fits the measurements. The other two are older formulas that each fail on one side.",
            he: "הספקטרום של גוף שחור, מטמפרטורת החדר עד כוכב חם. הבהירות כנגד אורך הגל בטמפרטורה שקובע המחוון. התחום הנראה מוצלל. העקומה הרציפה היא חוק פלאנק, שמתאים למדידות. שתי האחרות הן נוסחאות ישנות יותר, וכל אחת מהן נכשלת בצד אחד.",
          },
        },
        {
          en: "At 300 K the peak lies near 10 µm, deep in the infrared, and no part of the curve reaches the visible band. Slide to 1000 K and its short-wavelength tail just enters the band at the red end, which is why hot metal first glows red. Near 5800 K, the temperature of the Sun's surface, the peak sits at about 500 nm, in the middle of the range the eye can see.",
          he: "ב־⁦300 K⁩ השיא נמצא ליד ⁦10 µm⁩, עמוק בתת־אדום, ושום חלק של העקומה אינו מגיע לתחום הנראה. הזיזו את המחוון ל־⁦1000 K⁩, והזנב של אורכי הגל הקצרים רק נכנס לתחום בקצה האדום, ולכן מתכת חמה זוהרת תחילה באדום. ליד ⁦5800 K⁩, הטמפרטורה של פני השמש, השיא נמצא ב־⁦500 nm⁩ בערך, באמצע התחום שהעין רואה.",
        },
        {
          en: "The shape of the hump could not be explained by the physics of the 19th century, which predicted unlimited radiation at short wavelengths. [[person:max-planck|Max Planck]] found the right formula in 1900 by assuming that energy is exchanged in separate packets, and that was the beginning of quantum physics. The story, and the derivation of the fourth-power law from the spectrum, are told on the page about [[/quantum/black-body-radiation|black-body radiation]].",
          he: "הפיזיקה של המאה ה־19 לא יכלה להסביר את צורת הגבעה, וחזתה קרינה בלי גבול באורכי גל קצרים. [[person:max-planck|מקס פלאנק]] מצא את הנוסחה הנכונה ב־1900 כשהניח שאנרגיה מוחלפת במנות נפרדות, וכך התחילה פיזיקת הקוונטים. הסיפור, והגזירה של חוק החזקה הרביעית מהספקטרום, נמצאים בעמוד על [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
      ],
    },
    {
      title: { en: "Radiation in everyday life and beyond", he: "קרינה בחיי היום־יום ומעבר להם" },
      blocks: [
        {
          en: "**People.** A square metre of bare skin at 33 °C facing walls at 20 °C emits 488 watts and gets 410 back, a net loss of 78. Walls at 5 °C double that loss, which is why a room with cold walls feels chilly even when its air is warm.",
          he: "**אנשים.** מטר רבוע של עור חשוף ב־⁦33 °C⁩ מול קירות ב־⁦20 °C⁩ פולט 488 ואט ומקבל בחזרה 410, הפסד נטו של 78. קירות ב־⁦5 °C⁩ מכפילים את ההפסד, ולכן חדר שקירותיו קרים מרגיש קריר גם כשהאוויר שבו חמים.",
        },
        {
          en: "**Clear nights.** The night sky is a very cold surrounding. Under a clear sky the ground radiates more than it receives and can cool below the temperature of the air, so frost forms on grass and car roofs on nights when the air stays above freezing. Clouds send radiation back and prevent it.",
          he: "**לילות בהירים.** שמי הלילה הם סביבה קרה מאוד. תחת שמיים בהירים הקרקע קורנת יותר ממה שהיא מקבלת, ויכולה להתקרר אל מתחת לטמפרטורת האוויר. כך נוצר כפור על דשא ועל גגות של מכוניות בלילות שבהם האוויר נשאר מעל נקודת הקיפאון. עננים מחזירים קרינה ומונעים זאת.",
        },
        {
          en: "**The Earth.** A planet can lose heat only by radiation. The Earth absorbs about 238 watts of sunlight for each square metre of its surface, averaged over day and night. A black body radiates that much at 255 K, or −18 °C. The surface is in fact near 288 K. The difference is the greenhouse effect: gases in the atmosphere absorb part of the infrared on its way out. [[person:joseph-fourier|Joseph Fourier]] is generally credited with the idea, in the 1820s, that the atmosphere keeps the planet warmer in this way.",
          he: "**כדור הארץ.** כוכב לכת יכול לאבד חום רק בקרינה. כדור הארץ בולע בערך 238 ואט של אור שמש לכל מטר רבוע של פני השטח שלו, בממוצע על פני יום ולילה. גוף שחור קורן כמות כזאת ב־⁦255 K⁩, שהם ⁦−18 °C⁩. פני השטח נמצאים למעשה ליד ⁦288 K⁩. ההפרש הוא אפקט החממה: גזים באטמוספרה בולעים חלק מהתת־אדום בדרכו החוצה. בדרך כלל מייחסים ל[[person:joseph-fourier|ז׳וזף פורייה]] את הרעיון, משנות ה־20 של המאה ה־19, שהאטמוספרה שומרת כך על כוכב הלכת חם יותר.",
        },
        {
          en: "**The Universe.** Space itself is filled with thermal radiation left from its hot beginning, the [[term:cosmic-microwave-background|cosmic microwave background]]. Its spectrum is that of a black body at 2.725 K, and its peak lies at about a millimetre.",
          he: "**היקום.** גם החלל עצמו מלא בקרינת חום שנשארה מהראשית החמה שלו, [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]]. הספקטרום שלה הוא של גוף שחור ב־⁦2.725 K⁩, והשיא שלו נמצא במילימטר אחד בערך.",
        },
      ],
    },
    {
      title: { en: "What thermal radiation is not", he: "מה קרינת חום איננה" },
      blocks: [
        {
          en: "It is not radioactivity. The word radiation is also used for the particles and rays from atomic nuclei, which can damage living cells. Thermal radiation from things at everyday temperatures is infrared light, and it does nothing to matter except warm it.",
          he: "היא אינה רדיואקטיביות. במילה קרינה משתמשים גם לחלקיקים ולקרניים מגרעיני אטומים, שיכולים להזיק לתאים חיים. קרינת חום מדברים בטמפרטורות של יום־יום היא אור תת־אדום, והיא אינה עושה לחומר דבר מלבד לחמם אותו.",
        },
        {
          en: "It is not the same as infrared either. Infrared is a range of wavelengths; thermal radiation is radiation of any wavelength that comes from the heat of its source. The light of the Sun and of a candle flame is thermal radiation, and it is visible. The beam of a remote control is infrared and not thermal.",
          he: "היא גם אינה אותו דבר כמו תת־אדום. תת־אדום הוא תחום של אורכי גל; קרינת חום היא קרינה בכל אורך גל שמקורה בחום של מי שפולט אותה. האור של השמש ושל להבת נר הוא קרינת חום, והוא נראה לעין. האלומה של שלט רחוק היא תת־אדום ואינה קרינת חום.",
        },
        {
          en: "And cold does not radiate. In 1790 Marc-Auguste Pictet set a cold object at the focus of one metal mirror and a thermometer at the focus of another, and the thermometer fell, as if the cold object were sending out rays of cold. Pierre Prévost explained it the next year. Every body radiates all the time, the thermometer too. Facing something colder, it receives less than it gives out, so it cools.",
          he: "וקור אינו קורן. ב־1790 הציב מרק־אוגוסט פיקטה גוף קר במוקד של מראת מתכת אחת ומד־חום במוקד של אחרת, ומד־החום ירד, כאילו הגוף הקר שולח קרני קור. פייר פרבו הסביר זאת בשנה שאחריה. כל גוף קורן כל הזמן, וגם מד־החום. כשהוא מול משהו קר ממנו הוא מקבל פחות משהוא פולט, ולכן הוא מתקרר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P = \\varepsilon\\,\\sigma A\\,T^{4}, \\qquad \\sigma = 5.670374419\\times10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}",
      text: {
        en: "The Stefan–Boltzmann law. Power emitted by a surface of area A and emissivity ε at absolute temperature T. Since 2019 the value of σ is exact, because it follows from constants that are fixed by definition.",
        he: "חוק סטפן–בולצמן. ההספק שפולט משטח ששטחו A והאמיסיביות שלו ε בטמפרטורה מוחלטת T. מאז 2019 הערך של σ מדויק, מפני שהוא נובע מקבועים שנקבעו בהגדרה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    },
    {
      tex: "P = \\varepsilon\\,\\sigma A\\left(T^{4} - T_0^{4}\\right)",
      text: {
        en: "Net power lost by a surface at T in surroundings at T₀, both in kelvin. It is zero when the two are equal and negative when the surroundings are hotter.",
        he: "ההספק נטו שמאבד משטח ב־T בסביבה ב־T₀, שניהם בקלווין. הוא אפס כשהשניים שווים, ושלילי כשהסביבה חמה יותר.",
      },
    },
    {
      tex: "P \\approx 4\\,\\varepsilon\\,\\sigma\\,T_0^{3}\\,A\\,(T - T_0)",
      text: {
        en: "The same loss when the difference is small compared with T₀. At room temperature 4σT₀³ is about 5.7 W/(m²·K).",
        he: "אותו הפסד כשההפרש קטן לעומת T₀. בטמפרטורת החדר 4σT₀³ הוא בערך ⁦5.7 W/(m²·K)⁩.",
      },
    },
    {
      tex: "\\lambda_{\\max} = \\frac{b}{T}, \\qquad b = 2.898\\times10^{-3}\\ \\mathrm{m\\,K}",
      text: {
        en: "Wien's displacement law: the wavelength at which a black body at temperature T emits most strongly. It gives 9.7 µm at 300 K and about 500 nm at the temperature of the Sun's surface.",
        he: "חוק ההעתקה של וין: אורך הגל שבו גוף שחור בטמפרטורה T פולט הכי חזק. הוא נותן ⁦9.7 µm⁩ ב־⁦300 K⁩ ו־⁦500 nm⁩ בערך בטמפרטורה של פני השמש.",
      },
      topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    },
    {
      tex: "\\varepsilon_\\lambda = \\alpha_\\lambda",
      text: {
        en: "Kirchhoff's law of thermal radiation: at each wavelength the emissivity of a surface equals the fraction of incoming radiation that it absorbs. A good absorber is a good emitter, and a mirror is a poor one.",
        he: "חוק קירכהוף לקרינת חום: בכל אורך גל האמיסיביות של משטח שווה לחלק מהקרינה הנכנסת שהוא בולע. בולע טוב הוא פולט טוב, ומראה היא פולט גרוע.",
      },
    },
    {
      tex: "T = \\left(\\frac{S\\,(1 - a)}{4\\,\\sigma}\\right)^{1/4}",
      text: {
        en: "Temperature at which a turning planet radiates away what it absorbs. S is the power of sunlight on each square metre facing the Sun and a the fraction reflected. With S = 1361 W/m² and a = 0.3 it gives 255 K for the Earth.",
        he: "הטמפרטורה שבה כוכב לכת מסתובב קורן כמה שהוא בולע. S הוא ההספק של אור השמש על כל מטר רבוע שפונה אל השמש, ו־a הוא החלק שמוחזר. עם ⁦S = 1361 W/m²⁩ ו־⁦a = 0.3⁩ מתקבלים לכדור הארץ ⁦255 K⁩.",
      },
    },
  ],
  table: {
    title: { en: "Emissivity of common surfaces near room temperature", he: "האמיסיביות של משטחים נפוצים ליד טמפרטורת החדר" },
    intro: {
      en: "The last column is the net loss of one square metre at 80 °C facing surroundings at 20 °C, computed from the emissivity. Where a range is given, the middle is used.",
      he: "העמודה האחרונה היא ההפסד נטו של מטר רבוע אחד ב־⁦80 °C⁩ מול סביבה ב־⁦20 °C⁩, מחושב מהאמיסיביות. כשנתון טווח, החישוב משתמש באמצע שלו.",
    },
    header: [
      { en: "Surface", he: "משטח" },
      { en: "Emissivity", he: "אמיסיביות" },
      { en: "Net loss, W/m²", he: "הפסד נטו, ⁦W/m²⁩" },
    ],
    rows: [
      [{ en: "Black body (the ideal)", he: "גוף שחור (האידאל)" }, "1", "463"],
      [{ en: "Human skin", he: "עור אדם" }, "0.97–0.999", "454"],
      [{ en: "Ice", he: "קרח" }, "0.97–0.99", "–"],
      [{ en: "Water", he: "מים" }, "0.96", "445"],
      [{ en: "Glass, smooth", he: "זכוכית חלקה" }, "0.95", "440"],
      [{ en: "Asphalt", he: "אספלט" }, "0.93", "431"],
      [{ en: "Concrete, rough", he: "בטון מחוספס" }, "0.91", "422"],
      [{ en: "Paint, white included", he: "צבע, גם לבן" }, "0.9", "417"],
      [{ en: "Brick", he: "לבנים" }, "0.90", "417"],
      [{ en: "Copper, oxidised", he: "נחושת מחומצנת" }, "0.87", "403"],
      [{ en: "Snow", he: "שלג" }, "0.8–0.9", "–"],
      [{ en: "Copper, polished", he: "נחושת מלוטשת" }, "0.04", "19"],
      [{ en: "Aluminium foil", he: "רדיד אלומיניום" }, "0.03", "14"],
      [{ en: "Silver, polished", he: "כסף מלוטש" }, "0.02", "9"],
    ],
  },
  timeline: [
    {
      year: "1790–1791",
      title: { en: "Rays of cold, explained", he: "ההסבר לקרני הקור" },
      text: {
        en: "Marc-Auguste Pictet finds that a cold object in front of a mirror cools a distant thermometer. Pierre Prévost answers that all bodies radiate and absorb at all times, and only the balance changes.",
        he: "מרק־אוגוסט פיקטה מוצא שגוף קר מול מראה מקרר מד־חום רחוק. פייר פרבו משיב שכל הגופים קורנים ובולעים כל הזמן, ורק המאזן משתנה.",
      },
    },
    {
      year: "1800",
      title: { en: "Heat beyond the red", he: "חום מעבר לאדום" },
      text: {
        en: "William Herschel moves a thermometer through the spectrum of sunlight and finds that it warms even past the red end, where nothing is seen. It is the discovery of infrared radiation.",
        he: "ויליאם הרשל מעביר מד־חום על פני הספקטרום של אור השמש, ומוצא שהוא מתחמם גם מעבר לקצה האדום, במקום שלא רואים בו דבר. זוהי התגלית של הקרינה התת־אדומה.",
      },
    },
    {
      year: "1804",
      title: { en: "Leslie's cube", he: "הקובייה של לסלי" },
      text: {
        en: "John Leslie fills a metal cube with hot water and shows that its blackened face radiates far more than its polished one at the same temperature.",
        he: "ג׳ון לסלי ממלא קובייה ממתכת במים חמים, ומראה שהפאה המושחרת שלה קורנת הרבה יותר מהמלוטשת באותה טמפרטורה.",
      },
    },
    {
      year: "1859",
      title: { en: "Good absorbers are good emitters", he: "בולעים טובים הם פולטים טובים" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] states his law of thermal radiation: at each wavelength a body emits exactly as well as it absorbs. A body that absorbs everything, the [[term:black-body|black body]], is therefore the best emitter.",
        he: "[[person:gustav-kirchhoff|גוסטב קירכהוף]] קובע את חוק קרינת החום שלו: בכל אורך גל גוף פולט טוב בדיוק כמו שהוא בולע. לכן גוף שבולע הכול, [[term:black-body|גוף שחור]], הוא הפולט הטוב ביותר.",
      },
    },
    {
      year: "1879",
      title: { en: "The fourth power", he: "החזקה הרביעית" },
      text: {
        en: "Josef Stefan deduces from published measurements that the radiated power grows as the fourth power of the absolute temperature, and estimates the Sun's surface at about 5700 K.",
        he: "יוזף סטפן מסיק ממדידות שפורסמו שההספק שנקרן גדל כמו החזקה הרביעית של הטמפרטורה המוחלטת, ומעריך את פני השמש ב־⁦5700 K⁩ בערך.",
      },
    },
    {
      year: "1884",
      title: { en: "Boltzmann's derivation", he: "הגזירה של בולצמן" },
      text: {
        en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] derives Stefan's law from thermodynamics and the pressure of light.",
        he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] גוזר את חוק סטפן מהתרמודינמיקה ומלחץ האור.",
      },
    },
    {
      year: "1893",
      title: { en: "The peak moves", he: "השיא זז" },
      text: {
        en: "[[person:wilhelm-wien|Wilhelm Wien]] shows that the wavelength of the strongest radiation is inversely proportional to the temperature.",
        he: "[[person:wilhelm-wien|וילהלם וין]] מראה שאורך הגל של הקרינה החזקה ביותר נמצא ביחס הפוך לטמפרטורה.",
      },
    },
    {
      year: "1900",
      title: { en: "Planck's law", he: "חוק פלאנק" },
      text: {
        en: "[[person:max-planck|Max Planck]] gives the formula for the whole spectrum, and to derive it introduces the quantum of energy.",
        he: "[[person:max-planck|מקס פלאנק]] נותן את הנוסחה לספקטרום כולו, וכדי לגזור אותה מכניס לפיזיקה את קוונט האנרגיה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is thermal radiation in simple terms?", he: "מהי קרינת חום במילים פשוטות?" },
      answer: {
        en: "The invisible light that warm things give off. Everything emits it all the time, more strongly the hotter it is. You feel it as the warmth on your face from a fire or from the Sun.",
        he: "האור הבלתי נראה שדברים חמים פולטים. הכול פולט אותו כל הזמן, וככל שהגוף חם יותר הוא פולט חזק יותר. אתם חשים בו כחמימות על הפנים מאש או מהשמש.",
      },
    },
    {
      question: { en: "Do cold objects emit thermal radiation?", he: "האם גם גופים קרים פולטים קרינת חום?" },
      answer: {
        en: "Yes, everything above [[term:absolute-zero|absolute zero]] does. A square metre of ice at 0 °C emits about 310 watts. It feels cold to stand near because your skin emits more than that towards it and gets less back.",
        he: "כן, כל מה שמעל [[term:absolute-zero|האפס המוחלט]]. מטר רבוע של קרח ב־⁦0 °C⁩ פולט בערך 310 ואט. לידו מרגישים קור מפני שהעור שלכם פולט אליו יותר מזה ומקבל בחזרה פחות.",
      },
    },
    {
      question: { en: "Can thermal radiation travel through a vacuum?", he: "האם קרינת חום עוברת דרך ריק?" },
      answer: {
        en: "Yes. It is electromagnetic radiation, like light, and needs no material to carry it. It is the only way heat crosses empty space, and the only way the Earth loses heat.",
        he: "כן. זו קרינה אלקטרומגנטית, כמו אור, והיא אינה צריכה שום חומר שיישא אותה. זו הדרך היחידה שבה חום חוצה חלל ריק, והדרך היחידה שבה כדור הארץ מאבד חום.",
      },
    },
    {
      question: { en: "Do black objects radiate more heat than white ones?", he: "האם גופים שחורים קורנים יותר חום מלבנים?" },
      answer: {
        en: "Not at everyday temperatures. Black and white paint both have an emissivity of about 0.9 in the infrared, so they radiate alike. Colour matters for absorbing sunlight, which is mostly visible. Bare shiny metal is what really radiates less.",
        he: "לא בטמפרטורות של יום־יום. גם לצבע שחור וגם לצבע לבן יש אמיסיביות של 0.9 בערך בתת־אדום, ולכן הם קורנים באותה מידה. הצבע חשוב בבליעה של אור השמש, שרובו אור נראה. מה שבאמת קורן פחות הוא מתכת חשופה ומבריקה.",
      },
    },
    {
      question: { en: "Is thermal radiation harmful?", he: "האם קרינת חום מזיקה?" },
      answer: {
        en: "Not in itself. From bodies at ordinary temperatures it is infrared light, which only warms what absorbs it. It is unrelated to the radiation of radioactive materials. Very hot sources such as the Sun or a welding arc also emit ultraviolet, which does burn skin and eyes.",
        he: "כשלעצמה, לא. מגופים בטמפרטורות רגילות היא אור תת־אדום, שרק מחמם את מה שבולע אותו. אין לה קשר לקרינה של חומרים רדיואקטיביים. מקורות חמים מאוד, כמו השמש או קשת ריתוך, פולטים גם על־סגול, והוא כן צורב עור ועיניים.",
      },
    },
  ],
  related: [
    "black-body",
    "thermal-conduction",
    "convection",
    "heat",
    "temperature",
    "wien-displacement-law",
    "planck-radiation-law",
    "ultraviolet-catastrophe",
    "em-spectrum",
    "cosmic-microwave-background",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermal_radiation",
      label: {
        en: "Thermal radiation: Pictet, Prévost, Herschel, Leslie, the glow from 525 °C and paints in the infrared",
        he: "קרינת חום: פיקטה, פרבו, הרשל, לסלי, הזוהר מ־⁦525 °C⁩ וצבעים בתת־אדום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law",
      label: {
        en: "The Stefan–Boltzmann law: Stefan 1879, Boltzmann 1884, the Sun at 5700 K, the Earth at 255 K and 288 K",
        he: "חוק סטפן–בולצמן: סטפן 1879, בולצמן 1884, השמש ב־⁦5700 K⁩, כדור הארץ ב־⁦255 K⁩ וב־⁦288 K⁩",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Emissivity",
      label: {
        en: "Emissivity: the table of surfaces, white paint in the infrared and Kirchhoff's law of 1859",
        he: "אמיסיביות: טבלת המשטחים, צבע לבן בתת־אדום וחוק קירכהוף מ־1859",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Vacuum_flask",
      label: { en: "Why the walls of a vacuum flask are silvered", he: "למה מכסיפים את הדפנות של תרמוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Fourier",
      label: { en: "Fourier's papers of 1824 and 1827 on the warmth of the Earth", he: "המאמרים של פורייה מ־1824 ומ־1827 על החום של כדור הארץ" },
      publisher: "Wikipedia",
    },
  ],
};
