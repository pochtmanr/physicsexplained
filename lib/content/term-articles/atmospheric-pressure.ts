import type { TermArticle } from "./types";

export const atmosphericPressure: TermArticle = {
  seo: {
    title: {
      en: "Atmospheric Pressure: Value, Altitude Graph and Barometer",
      he: "לחץ אטמוספרי: ערך, גרף מול הגובה וברומטר",
    },
    description: {
      en: "Atmospheric pressure is the push of the air above us, 1013 hPa at sea level. See how a barometer weighs it and how it falls as you climb.",
      he: "לחץ אטמוספרי הוא הדחיפה של האוויר שמעלינו, ⁦1013 hPa⁩ בגובה פני הים. ראו איך ברומטר שוקל אותו ואיך הוא יורד כשעולים.",
    },
  },
  definition: [
    {
      en: "Atmospheric pressure is the force with which the air presses on each unit of area. In air at rest it equals the weight of all the air above that area, up to the edge of space.",
      he: "לחץ אטמוספרי הוא הכוח שבו האוויר לוחץ על כל יחידת שטח. באוויר במנוחה הוא שווה למשקל של כל האוויר שמעל אותו שטח, עד קצה החלל.",
    },
    {
      en: "At sea level the standard value is 101,325 [[term:pascal-unit|pascals]], which weather reports write as 1013 hectopascals (hPa). That is the weight of about ten tonnes on every square metre, or one kilogram on every square centimetre.",
      he: "בגובה פני הים הערך התקני הוא 101,325 [[term:pascal-unit|פסקל]], ובתחזיות מזג האוויר כותבים 1013 הקטופסקל (⁦hPa⁩). זה המשקל של כעשר טונות על כל מטר רבוע, או של קילוגרם אחד על כל סנטימטר רבוע.",
    },
    {
      en: "The barometer below weighs the air. Air presses on the mercury in the open dish. The top of the tube is closed and has no air in it, so nothing pushes back from there. The mercury in the tube rises until its own weight balances the air, at about 76 cm.",
      he: "הברומטר שלמטה שוקל את האוויר. האוויר לוחץ על הכספית שבכלי הפתוח. ראש הצינור סגור ואין בו אוויר, ולכן שום דבר לא דוחף משם בחזרה. הכספית בצינור עולה עד שהמשקל שלה מאזן את האוויר, בגובה של ⁦76 cm⁩ בערך.",
    },
    {
      scene: "BarometerScene",
      caption: {
        en: "A mercury barometer. The air on the dish holds up the column. Change the pressure and the height follows. Lean the tube and more mercury enters, but the level stays at the same height until the tube is full.",
        he: "ברומטר כספית. האוויר שלוחץ על הכלי מחזיק את העמודה. שנו את הלחץ והגובה משתנה איתו. הטו את הצינור ונכנסת אליו עוד כספית, אבל המפלס נשאר באותו גובה עד שהצינור מתמלא.",
      },
    },
    {
      en: "Leaning the tube shows what the instrument really measures. Only the height straight up counts, not the length or the width of the column. Mercury is used because it is so dense. The same air would hold up a column of water 10.3 m tall.",
      he: "הטיית הצינור מראה מה המכשיר באמת מודד. רק הגובה האנכי קובע, לא האורך של העמודה ולא הרוחב שלה. משתמשים בכספית כי היא צפופה מאוד. אותו אוויר היה מחזיק עמודת מים בגובה ⁦10.3 m⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Why we are not crushed", he: "למה אנחנו לא נמחצים" },
      blocks: [
        {
          en: "The air pushes on the palm of your hand with about 1000 N, the weight of a 100 kg person. You do not notice, because it pushes just as hard on the back of the hand. [[term:pressure|Pressure]] in a fluid at rest acts in every direction, so on a thing with air all round it the pushes almost cancel. The small remainder is the [[term:buoyancy|buoyancy]] that lifts a balloon.",
          he: "האוויר דוחף את כף היד בכוח של ⁦1000 N⁩ בערך, המשקל של אדם ששוקל ⁦100 kg⁩. לא מרגישים את זה, כי הוא דוחף באותה עוצמה גם את גב היד. [[term:pressure|לחץ]] בתוך נוזל או גז במנוחה פועל לכל הכיוונים, ולכן על גוף שמוקף באוויר הדחיפות כמעט מתקזזות. השארית הקטנה היא [[term:buoyancy|כוח הציפה]] שמרים בלון.",
        },
        {
          en: "The body does not collapse inwards either. The fluids in our tissues are at about the same pressure as the air around us, and the air in the lungs is connected to it through the mouth and nose. What we do feel is a *difference*. When a lift, a car or an aircraft changes height quickly, the air behind the eardrum lags behind. Swallowing or yawning opens the Eustachian tube, which joins the middle ear to the throat, and evens it out.",
          he: "גם פנימה הגוף לא קורס. הנוזלים ברקמות נמצאים בערך באותו לחץ כמו האוויר שמסביב, והאוויר שבריאות מחובר אליו דרך הפה והאף. מה שכן מרגישים הוא *הפרש*. כשמעלית, מכונית או מטוס משנים גובה מהר, האוויר שמאחורי עור התוף מפגר אחריהם. בליעה או פיהוק פותחים את חצוצרת השמע, שמחברת בין האוזן התיכונה ללוע, וההפרש נעלם.",
        },
        {
          heading: { en: "There is no pull in a vacuum", he: "ואקום לא מושך" },
        },
        {
          en: "A drinking straw, a suction cup and a vacuum cleaner all seem to pull. In each of them the air inside is thinned, and the ordinary air outside does the pushing. This sets a limit. However good the pump, suction at sea level cannot raise water by more than 10.3 m, because the outside air has no more push to give. Deeper wells need a pump at the bottom that pushes the water up.",
          he: "קשית, כוסית ואקום ושואב אבק נראים כאילו הם מושכים. בכל אחד מהם מדללים את האוויר שבפנים, והאוויר הרגיל שבחוץ הוא זה שדוחף. מכאן נובע גבול. גם המשאבה הטובה ביותר לא יכולה להעלות מים ביניקה ביותר מ־⁦10.3 m⁩ בגובה פני הים, כי לאוויר שבחוץ אין יותר כוח לתת. בבארות עמוקות יותר צריך משאבה בתחתית, שדוחפת את המים למעלה.",
        },
        {
          heading: { en: "The Magdeburg hemispheres", he: "חצאי הכדור של מגדבורג" },
        },
        {
          en: "Otto von Guericke, mayor of the German city of Magdeburg, showed in the 1650s how strong that push is. He fitted two copper hemispheres together with a leather ring soaked in wax and turpentine between them and pumped the air out with a pump he had invented. Teams of horses could not pull them apart. When a valve let the air back in, the halves separated easily.",
          he: "אוטו פון גריקה, ראש העיר מגדבורג שבגרמניה, הראה בשנות ה־50 של המאה ה־17 כמה חזקה הדחיפה הזאת. הוא הצמיד שני חצאי כדור מנחושת, עם טבעת עור ספוגה בשעווה ובטרפנטין ביניהם, ושאב את האוויר במשאבה שהמציא. צוותי סוסים לא הצליחו להפריד ביניהם. כששסתום הכניס את האוויר בחזרה, החצאים נפרדו בקלות.",
        },
        {
          picture: 1,
          size: [1600, 1289],
          focus: "50% 72%",
          caption: {
            en: "The Magdeburg hemispheres, in an illustration by Gaspar Schott. The plate is from Guericke's own book of 1672. Two teams of eight horses strain at the sphere in the middle, and the parts of the apparatus are drawn in the sky. Public domain, via Wikimedia Commons.",
            he: "חצאי הכדור של מגדבורג, באיור של גספר שוט. התחריט לקוח מהספר של גריקה עצמו, מ־1672. שני צוותים של שמונה סוסים מושכים בכדור שבאמצע, וחלקי המכשיר מצוירים בשמיים. נחלת הכלל, מתוך ⁦Wikimedia Commons⁩.",
          },
        },
        {
          en: "The force depends only on the circle where the halves meet. Modern accounts give its diameter as anything from 42 to 50 cm. With a perfect vacuum inside, that means a pull of 14,000 to 20,000 N, the weight of 1.4 to 2 tonnes. Guericke's pump left some air behind, so the real figure was lower. Two teams also pull no harder than one: tie one half to a wall, and the wall does the work of the second team.",
          he: "הכוח תלוי רק בעיגול שבו נפגשים שני החצאים. מקורות בני זמננו נותנים לו קוטר של ⁦42 cm⁩ עד ⁦50 cm⁩. עם ואקום מושלם בפנים דרוש כוח של ⁦14,000 N⁩ עד ⁦20,000 N⁩, המשקל של 1.4 עד 2 טונות. המשאבה של גריקה השאירה קצת אוויר, ולכן הערך האמיתי היה נמוך יותר. וגם, שני צוותים לא מושכים חזק יותר מאחד: אם קושרים חצי אחד לקיר, הקיר ממלא את מקומו של הצוות השני.",
        },
      ],
    },
    {
      title: { en: "How pressure falls with altitude", he: "איך הלחץ יורד עם הגובה" },
      blocks: [
        {
          en: "Climb, and there is less air left above you. Near the ground the pressure drops by about 12 hPa for every 100 m. The drop then slows down, because air is squeezed by its own weight and gets thinner with height. In water, which hardly squeezes, [[term:hydrostatic|pressure changes evenly with depth]]. In air it changes by about the same *fraction* with each step. Half of the atmosphere lies below 5.5 km.",
          he: "כשעולים, נשאר פחות אוויר מעלינו. קרוב לקרקע הלחץ יורד ב־⁦12 hPa⁩ בערך על כל ⁦100 m⁩. אחר כך הירידה מאטה, כי האוויר נדחס תחת משקלו שלו ונעשה דליל יותר עם הגובה. במים, שכמעט אינם נדחסים, [[term:hydrostatic|הלחץ משתנה באופן אחיד עם העומק]]. באוויר הוא משתנה בכל צעד בערך באותו *חלק יחסי*. מחצית מהאטמוספרה נמצאת מתחת ל־⁦5.5 km⁩.",
        },
        {
          scene: "PressureAltitudeScene",
          caption: {
            en: "Air pressure from below sea level up to 30 km. The solid curve is the U.S. Standard Atmosphere of 1976, a model of average air at middle latitudes. The dashed curve is the simple barometric formula, with the air at 15 °C all the way up. Switch to the logarithmic axis and the simple formula becomes a straight line.",
            he: "לחץ האוויר, מתחת לפני הים ועד ⁦30 km⁩. העקומה הרציפה היא האטמוספרה התקנית של ארצות הברית מ־1976, מודל של אוויר ממוצע בקווי רוחב בינוניים. העקומה המקווקוות היא הנוסחה הברומטרית הפשוטה, שבה האוויר ב־⁦15 °C⁩ לכל הגובה. עברו לציר הלוגריתמי והנוסחה הפשוטה נעשית קו ישר.",
          },
        },
        {
          en: "The two curves part because real air gets colder as you climb, by about 6.5 °C per kilometre up to 11 km. Cold air is denser, so its pressure runs out sooner. At the height of an airliner the simple formula already reads a fifth too high. The standard atmosphere follows the temperature layer by layer. In this form it is defined from 5 km below sea level up to 86 km. Higher still, the gases are no longer well mixed and a different calculation is needed.",
          he: "שתי העקומות נפרדות כי האוויר האמיתי מתקרר כשעולים, ב־⁦6.5 °C⁩ בערך לכל קילומטר עד ⁦11 km⁩. אוויר קר צפוף יותר, ולכן הלחץ שלו אוזל מוקדם יותר. בגובה של מטוס נוסעים הנוסחה הפשוטה כבר נותנת ערך גבוה מדי בחמישית. האטמוספרה התקנית עוקבת אחרי הטמפרטורה שכבה אחר שכבה. בצורה הזאת היא מוגדרת מ־⁦5 km⁩ מתחת לפני הים ועד ⁦86 km⁩. גבוה יותר הגזים כבר לא מעורבבים היטב, וצריך חישוב אחר.",
        },
        {
          en: "It is an average, not a forecast. On the summit of Everest the model gives 315 hPa, or 236 mm of mercury. In October 1981 the climber and doctor Chris Pizzo measured 253 mm there, 7% more. Everest is closer to the equator than the middle latitudes the model describes, and the pressure at that height is greater there. Physiologists think the difference decides whether the mountain can be climbed without bottled oxygen.",
          he: "זה ממוצע, לא תחזית. על פסגת האוורסט המודל נותן ⁦315 hPa⁩, שהם ⁦236 mm⁩ של כספית. באוקטובר 1981 מדד שם המטפס והרופא כריס פיצו ⁦253 mm⁩, יותר ב־7%. האוורסט קרוב לקו המשווה יותר מקווי הרוחב הבינוניים שהמודל מתאר, ובגובה הזה הלחץ שם גדול יותר. לדעת פיזיולוגים, ההפרש הזה קובע אם אפשר בכלל לטפס על ההר בלי בלוני חמצן.",
        },
        {
          heading: { en: "What thin air changes", he: "מה משתנה באוויר דליל" },
        },
        {
          en: "Water boils when its vapour can push the air aside, so lower pressure means a lower boiling point: about 92 °C in Mexico City, and 72 °C on Everest at the pressure Pizzo measured. Food boiled there cooks slowly. Breathing is harder too. Oxygen is about a fifth of the air at every height people reach, but each breath holds less of everything. Airliners are therefore kept under pressure. American rules allow the cabin air to be as thin as it is at 8,000 feet (2,440 m), about three quarters of the pressure at sea level.",
          he: "מים רותחים כשהאדים שלהם מצליחים לדחוק את האוויר, ולכן בלחץ נמוך נקודת הרתיחה נמוכה יותר: ⁦92 °C⁩ בערך במקסיקו סיטי, ו־⁦72 °C⁩ על האוורסט בלחץ שמדד פיצו. אוכל שמבשלים שם במים מתבשל לאט. גם הנשימה קשה יותר. החמצן הוא כחמישית מהאוויר בכל גובה שאנשים מגיעים אליו, אבל בכל נשימה יש פחות מהכול. לכן שומרים על לחץ בתא הנוסעים של מטוסים. התקנות בארצות הברית מתירות שהאוויר בתא יהיה דליל כמו בגובה 8,000 רגל (⁦2,440 m⁩), כשלושה רבעים מהלחץ בגובה פני הים.",
        },
      ],
    },
    {
      title: { en: "Pressure and the weather", he: "הלחץ ומזג האוויר" },
      blocks: [
        {
          en: "At any one place the pressure drifts up and down by a few per cent as air masses pass. Where air sinks, the pressure is high, clouds thin out and the weather is usually settled. Where air rises, the pressure is low, and the rising air cools and forms cloud and rain. Air is pushed from high pressure towards low, and the turning of the Earth [[term:coriolis-force|bends its path]], so the wind circles round these regions instead of blowing straight in.",
          he: "בכל מקום הלחץ עולה ויורד בכמה אחוזים כשגושי אוויר חולפים. במקום שבו האוויר שוקע הלחץ גבוה, העננים מתמעטים ומזג האוויר בדרך כלל יציב. במקום שבו האוויר עולה הלחץ נמוך, והאוויר העולה מתקרר ויוצר עננים וגשם. האוויר נדחף מלחץ גבוה לנמוך, וסיבוב כדור הארץ [[term:coriolis-force|מעקם את המסלול שלו]], ולכן הרוח חגה סביב האזורים האלה ולא נושבת ישר פנימה.",
        },
        {
          picture: 0,
          size: [960, 2880],
          focus: "50% 6%",
          works: "BarometerScene",
          caption: {
            en: "A household mercury barometer from 19th-century Germany. The scale is in Paris inches, from 27 to 29. High readings are marked for dry and fine weather, low ones for rain, wind and storm. The bulb at the foot takes the place of the dish. Photo: Franz van Duns, CC BY-SA 4.0, via Wikimedia Commons.",
            he: "ברומטר כספית ביתי מגרמניה של המאה ה־19. הסולם באינצ׳ים פריזאיים, מ־27 עד 29. קריאות גבוהות מסומנות כמזג אוויר יבש ונאה, ונמוכות כגשם, רוח וסערה. הבולבוס שלמטה ממלא את מקום הכלי הפתוח. צילום: ⁦Franz van Duns⁩, ברישיון ⁦CC BY-SA 4.0⁩, מתוך ⁦Wikimedia Commons⁩.",
          },
        },
        {
          en: "To compare a town in the hills with one on the coast, forecasters first remove the effect of height. Every reading on a weather map has been converted to what a barometer would show at sea level. Without that step, every mountain would look like a permanent storm.",
          he: "כדי להשוות עיירה בהרים לעיירה על החוף, החזאים מסלקים קודם את השפעת הגובה. כל קריאה במפת מזג אוויר מומרת למה שברומטר היה מראה בגובה פני הים. בלי השלב הזה, כל הר היה נראה כמו סערה קבועה.",
        },
        {
          en: "The records are kept by the World Meteorological Organization. The lowest sea-level pressure measured outside a tornado is 870 hPa, in the eye of Typhoon Tip in 1979. The highest at a low-lying station is 1083.8 hPa, at Agata in Siberia in 1968. Tosontsengel in Mongolia reported 1089.1 hPa in 2004, but it stands above 1700 m and the figure depends on the conversion, so it is listed separately. On the dish of the barometer these extremes are 65 cm and 81 cm.",
          he: "את השיאים רושם הארגון המטאורולוגי העולמי. הלחץ הנמוך ביותר בגובה פני הים שנמדד מחוץ לטורנדו הוא ⁦870 hPa⁩, בעין של הטייפון טיפ ב־1979. הגבוה ביותר בתחנה נמוכה הוא ⁦1083.8 hPa⁩, באגטה שבסיביר ב־1968. בטוסונצנגל שבמונגוליה דווח ב־2004 על ⁦1089.1 hPa⁩, אבל התחנה נמצאת מעל ⁦1700 m⁩ והערך תלוי בהמרה, ולכן הוא רשום בנפרד. בברומטר הכספית הקצוות האלה הם ⁦65 cm⁩ ו־⁦81 cm⁩.",
        },
      ],
    },
    {
      title: { en: "How we learned that air has weight", he: "איך גילו שלאוויר יש משקל" },
      blocks: [
        {
          en: "“We live immersed at the bottom of a sea of elemental air,” [[person:evangelista-torricelli|Evangelista Torricelli]] wrote to a friend in June 1644. He described tubes of mercury in which the column always stopped at the same height, whatever the shape of the closed end. Many scholars held that nature resists a vacuum and so pulls the mercury up. Torricelli answered that the cause is outside the tube: the weight of the air on the dish. The experiment itself was probably done by his colleague Vincenzo Viviani.",
          he: "״אנחנו חיים שקועים בתחתית של ים של אוויר״, כתב [[person:evangelista-torricelli|אוונג׳ליסטה טוריצ׳לי]] לידיד ביוני 1644. הוא תיאר צינורות כספית שבהם העמודה נעצרה תמיד באותו גובה, תהיה אשר תהיה צורת הקצה הסגור. מלומדים רבים סברו שהטבע מתנגד לוואקום ולכן מושך את הכספית למעלה. טוריצ׳לי השיב שהסיבה נמצאת מחוץ לצינור: משקל האוויר שעל הכלי. את הניסוי עצמו ביצע כנראה עמיתו וינצ׳נצו ויוויאני.",
        },
        {
          en: "[[person:blaise-pascal|Blaise Pascal]] saw how to test this. If the air holds up the mercury, the column must be shorter on a mountain. His brother-in-law Florin Périer carried a tube up the Puy de Dôme, a volcano in central France, on 19 September 1648. In the garden of a convent in the town below the mercury stood at 26 Paris inches and 3½ lines. At the top it stood at 23 inches and 2 lines, about 8.5 cm less. He repeated the reading five times in different spots on the summit. A second tube, watched all day in the garden by a friar, had not moved.",
          he: "[[person:blaise-pascal|בלז פסקל]] ראה איך לבדוק את זה. אם האוויר מחזיק את הכספית, העמודה צריכה להיות קצרה יותר על הר. גיסו פלורן פרייה נשא צינור אל פסגת הפואי דה דום, הר געש במרכז צרפת, ב־19 בספטמבר 1648. בגן של מנזר בעיר שלמטה עמדה הכספית על 26 אינצ׳ים פריזאיים ו־3½ קווים. בפסגה היא עמדה על 23 אינצ׳ים ו־2 קווים, פחות ב־⁦8.5 cm⁩ בערך. הוא חזר על המדידה חמש פעמים במקומות שונים בפסגה. צינור שני, שנזיר השגיח עליו כל היום בגן, לא זז.",
        },
        {
          en: "The [[/classical-mechanics/pressure-and-buoyancy|topic on pressure and buoyancy]] derives the law of the column step by step, and the [[/thermodynamics/the-ideal-gas-law|ideal gas law]] explains why air thins out as it does.",
          he: "[[/classical-mechanics/pressure-and-buoyancy|הנושא על לחץ וציפה]] מפתח את חוק העמודה צעד אחר צעד, ו[[/thermodynamics/the-ideal-gas-law|חוק הגז האידיאלי]] מסביר למה האוויר נעשה דליל בצורה הזאת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "p = \\rho\\,g\\,h",
      text: {
        en: "Reading a barometer. ρ is the density of the liquid, 13,595 kg/m³ for mercury at 0 °C, and h is the height of the column straight up. With h = 0.760 m it gives 101,325 Pa.",
        he: "קריאת ברומטר. ρ היא צפיפות הנוזל, ⁦13,595 kg/m³⁩ לכספית ב־⁦0 °C⁩, ו־h הוא הגובה האנכי של העמודה. עבור ⁦h = 0.760 m⁩ מתקבל ⁦101,325 Pa⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    },
    {
      tex: "p(h) = p_0\\,e^{-h/H}, \\qquad H = \\frac{R\\,T}{M\\,g}",
      text: {
        en: "The barometric formula for air at one temperature T. M is the mass of a mole of air, 0.029 kg, and H is the *scale height*, 8.4 km at 15 °C. Each climb of H divides the pressure by 2.72. Good to about 1% up to 3 km.",
        he: "הנוסחה הברומטרית לאוויר בטמפרטורה אחת T. M היא המסה של מול אוויר, ⁦0.029 kg⁩, ו־H הוא *גובה הסקלה*, ⁦8.4 km⁩ ב־⁦15 °C⁩. כל עלייה של H מחלקת את הלחץ ב־2.72. הדיוק הוא כ־1% עד ⁦3 km⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "p(h) = p_0 \\left(1 - \\frac{L\\,h}{T_0}\\right)^{\\frac{g M}{R L}}",
      text: {
        en: "The same law for air that cools steadily, as the standard atmosphere has it up to 11 km. T₀ is 288.15 K, L is 6.5 K per kilometre, and the exponent comes to 5.26. This is how an aircraft altimeter turns pressure into height.",
        he: "אותו חוק לאוויר שמתקרר בקצב קבוע, כמו באטמוספרה התקנית עד ⁦11 km⁩. ⁦T₀⁩ הוא ⁦288.15 K⁩, L הוא ⁦6.5 K⁩ לקילומטר, והמעריך יוצא 5.26. כך מד הגובה של מטוס הופך לחץ לגובה.",
      },
    },
    {
      tex: "F = (p_{\\text{out}} - p_{\\text{in}})\\,\\frac{\\pi d^2}{4}",
      text: {
        en: "The pull needed to part two hemispheres whose rims have diameter d, when the pressure is lower inside than outside. The same formula gives the grip of a suction cup.",
        he: "הכוח הדרוש כדי להפריד שני חצאי כדור ששפתם בקוטר d, כשהלחץ בפנים (⁦in⁩) נמוך מהלחץ בחוץ (⁦out⁩). אותה נוסחה נותנת את כוח האחיזה של כוסית ואקום.",
      },
    },
  ],
  table: {
    title: { en: "Air pressure at different altitudes", he: "לחץ האוויר בגבהים שונים" },
    intro: {
      en: "Calculated from the U.S. Standard Atmosphere of 1976, with the boiling point of pure water at that pressure. The real pressure on a given day can differ by several per cent.",
      he: "מחושב לפי האטמוספרה התקנית של ארצות הברית מ־1976, עם נקודת הרתיחה של מים טהורים בלחץ הזה. ביום נתון הלחץ האמיתי יכול להיות שונה בכמה אחוזים.",
    },
    header: [
      { en: "Place", he: "מקום" },
      { en: "Altitude (m)", he: "גובה (⁦m⁩)" },
      { en: "Pressure (hPa)", he: "לחץ (⁦hPa⁩)" },
      { en: "Share of sea level", he: "יחסית לפני הים" },
      { en: "Water boils at", he: "מים רותחים ב־" },
    ],
    rows: [
      [{ en: "Shore of the Dead Sea", he: "חוף ים המלח" }, "⁦−440⁩", "1,067", "105%", "⁦101.4 °C⁩"],
      [{ en: "Sea level", he: "פני הים" }, "0", "1,013", "100%", "⁦100.0 °C⁩"],
      [{ en: "Jerusalem", he: "ירושלים" }, "754", "926", "91%", "⁦97.5 °C⁩"],
      [{ en: "Mexico City", he: "מקסיקו סיטי" }, "2,240", "772", "76%", "⁦92.5 °C⁩"],
      [
        { en: "Thinnest air allowed in an airliner cabin", he: "האוויר הדליל ביותר שמותר בתא נוסעים" },
        "2,440",
        "753",
        "74%",
        "⁦91.9 °C⁩",
      ],
      [{ en: "La Paz", he: "לה פאס" }, "3,650", "645", "64%", "⁦87.8 °C⁩"],
      [{ en: "Summit of Everest", he: "פסגת האוורסט" }, "8,849", "315", "31%", "⁦70.2 °C⁩"],
      [{ en: "Outside an airliner", he: "מחוץ למטוס נוסעים" }, "11,000", "227", "22%", "⁦62.8 °C⁩"],
      [{ en: "Weather balloon", he: "בלון מטאורולוגי" }, "30,000", "12", "1.2%", "⁦9.6 °C⁩"],
    ],
  },
  timeline: [
    {
      year: "1644",
      title: { en: "The mercury tube", he: "צינור הכספית" },
      text: {
        en: "[[person:evangelista-torricelli|Torricelli]] describes the first mercury barometer in a letter to Michelangelo Ricci, and explains it by the weight of the air.",
        he: "[[person:evangelista-torricelli|טוריצ׳לי]] מתאר במכתב למיכלאנג׳לו ריצ׳י את ברומטר הכספית הראשון, ומסביר אותו במשקל האוויר.",
      },
    },
    {
      year: "1648",
      title: { en: "Up the Puy de Dôme", he: "אל הפואי דה דום" },
      text: {
        en: "Florin Périer tests the idea for [[person:blaise-pascal|Pascal]]. On the mountain the mercury stands about 8.5 cm lower than in the town.",
        he: "פלורן פרייה בודק את הרעיון בשביל [[person:blaise-pascal|פסקל]]. על ההר הכספית נמוכה ב־⁦8.5 cm⁩ בערך מאשר בעיר.",
      },
    },
    {
      year: "1657",
      title: { en: "Hemispheres and horses", he: "חצאי כדור וסוסים" },
      text: {
        en: "In a letter of August 1657 Guericke reports that he has tried the hemispheres with twelve horses. Popular accounts put horses in Regensburg in 1654, but the earliest known mention of the hemispheres is from 1656.",
        he: "במכתב מאוגוסט 1657 גריקה מדווח שניסה את חצאי הכדור עם שנים־עשר סוסים. סיפורים נפוצים מציבים את הסוסים ברגנסבורג ב־1654, אבל האזכור הידוע הראשון של חצאי הכדור הוא מ־1656.",
      },
    },
    {
      year: "1954",
      title: { en: "One atmosphere is fixed", he: "האטמוספרה נקבעת" },
      text: {
        en: "The General Conference on Weights and Measures defines the standard atmosphere as exactly 101,325 newtons per square metre.",
        he: "הוועידה הכללית למשקלות ולמידות מגדירה את האטמוספרה התקנית כ־101,325 ניוטון למטר רבוע בדיוק.",
      },
    },
    {
      year: "1976",
      title: { en: "The standard atmosphere", he: "האטמוספרה התקנית" },
      text: {
        en: "The United States publishes the model used in the graph above, with tables from below sea level to 1000 km.",
        he: "ארצות הברית מפרסמת את המודל שבגרף שלמעלה, עם טבלאות מתחת לפני הים ועד ⁦1000 km⁩.",
      },
    },
    {
      year: "1979",
      title: { en: "The lowest reading at sea level", he: "הקריאה הנמוכה ביותר בגובה פני הים" },
      text: {
        en: "870 hPa is measured in the eye of Typhoon Tip, over the western Pacific, on 12 October.",
        he: "⁦870 hPa⁩ נמדדים בעין של הטייפון טיפ, מעל מערב האוקיינוס השקט, ב־12 באוקטובר.",
      },
    },
    {
      year: "1981",
      title: { en: "A barometer on Everest", he: "ברומטר על האוורסט" },
      text: {
        en: "Chris Pizzo reads 253 mm of mercury on the summit, a third of the pressure at sea level and more than the standard model predicts.",
        he: "כריס פיצו קורא על הפסגה ⁦253 mm⁩ של כספית, שליש מהלחץ בגובה פני הים ויותר ממה שהמודל התקני חוזה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is normal atmospheric pressure?", he: "מהו לחץ אטמוספרי רגיל?" },
      answer: {
        en: "The standard value at sea level is 101,325 Pa. The same pressure is written 1013.25 hPa, 1013.25 millibars, 1 atmosphere, 760 mm of mercury, 29.92 inches of mercury or 14.7 pounds per square inch. Averaged over the real surface of the Earth, mountains included, it is about 985 hPa.",
        he: "הערך התקני בגובה פני הים הוא ⁦101,325 Pa⁩. אותו לחץ נכתב גם ⁦1013.25 hPa⁩, ‏1013.25 מיליבר, אטמוספרה אחת, ⁦760 mm⁩ של כספית, 29.92 אינץ׳ של כספית או ⁦14.7 psi⁩. בממוצע על פני כדור הארץ האמיתיים, כולל ההרים, הוא ⁦985 hPa⁩ בערך.",
      },
    },
    {
      question: {
        en: "Does atmospheric pressure increase or decrease with altitude?",
        he: "האם הלחץ האטמוספרי עולה או יורד עם הגובה?",
      },
      answer: {
        en: "It always decreases, because less air is left above. Near sea level it falls by about 1 hPa for every 8 m. It halves by 5.5 km and is down to a tenth by about 16 km. Below sea level it is higher: on the shore of the Dead Sea it is about 5% above the standard value.",
        he: "הוא תמיד יורד, כי נשאר פחות אוויר מלמעלה. קרוב לפני הים הוא יורד ב־⁦1 hPa⁩ בערך לכל ⁦8 m⁩. בגובה ⁦5.5 km⁩ נשאר חצי ממנו, ובגובה ⁦16 km⁩ בערך נשארת עשירית. מתחת לפני הים הוא גבוה יותר: בחוף ים המלח הוא גדול ב־5% בערך מהערך התקני.",
      },
    },
    {
      question: { en: "How much does the whole atmosphere weigh?", he: "כמה שוקלת האטמוספרה כולה?" },
      answer: {
        en: "Its mass is 5.15 × 10¹⁸ kg, about a millionth of the mass of the Earth. The figure comes from pressure itself: the average pressure on the ground, times the area of the Earth, gives the weight of all the air.",
        he: "המסה שלה היא ⁦5.15 × 10¹⁸ kg⁩, בערך מיליונית ממסת כדור הארץ. המספר מתקבל מהלחץ עצמו: הלחץ הממוצע על הקרקע, כפול שטח פני כדור הארץ, נותן את המשקל של כל האוויר.",
      },
    },
    {
      question: { en: "Can you drink through a straw 11 metres long?", he: "אפשר לשתות דרך קשית באורך 11 מטר?" },
      answer: {
        en: "Not if it stands upright. Even with a perfect vacuum at the top, the air can push water up only 10.3 m at sea level, and less on a mountain. Lay the straw on a slope so that its top is lower than that, and the length stops mattering.",
        he: "לא אם היא עומדת זקוף. גם עם ואקום מושלם בקצה העליון, האוויר יכול לדחוף מים רק עד ⁦10.3 m⁩ בגובה פני הים, ופחות מזה על הר. אם מניחים את הקשית בשיפוע כך שהקצה העליון נמוך יותר, האורך כבר לא משנה.",
      },
    },
  ],
  related: ["pressure", "hydrostatic", "pascal-unit", "buoyancy", "ideal-gas-law", "coriolis-force"],
  links: [
    {
      url: "https://ntrs.nasa.gov/citations/19770009539",
      label: { en: "U.S. Standard Atmosphere, 1976: constants, layers and tables", he: "האטמוספרה התקנית של ארצות הברית, 1976: קבועים, שכבות וטבלאות" },
      publisher: "NOAA, NASA, USAF",
    },
    {
      url: "https://web.lemoyne.edu/Giunta/torr.html",
      label: { en: "Torricelli's letter to Ricci, 11 June 1644, in English", he: "המכתב של טוריצ׳לי לריצ׳י, 11 ביוני 1644, באנגלית" },
      publisher: "Le Moyne College",
    },
    {
      url: "https://fr.wikisource.org/wiki/%C5%92uvres_de_Blaise_Pascal/Lettre_de_Florin_Perier_%C3%A0_Blaise_Pascal",
      label: { en: "Périer's letter to Pascal on the Puy de Dôme experiment, in French", he: "המכתב של פרייה לפסקל על הניסוי בפואי דה דום, בצרפתית" },
      publisher: "Wikisource",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3768090/",
      label: { en: "John B. West, Torricelli and the ocean of air", he: "ג׳ון ב׳ וסט, טוריצ׳לי ואוקיינוס האוויר" },
      publisher: "Physiology",
    },
    {
      url: "https://en.wikipedia.org/wiki/Otto_von_Guericke",
      label: { en: "Otto von Guericke: the letters of 1656 and 1657", he: "אוטו פון גריקה: המכתבים מ־1656 ומ־1657" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicstoday.aip.org/backscatter/magdeburg-hemispheres",
      label: { en: "The Magdeburg hemispheres and Schott's illustration", he: "חצאי הכדור של מגדבורג והאיור של שוט" },
      publisher: "Physics Today",
    },
    {
      url: "https://www.noaa.gov/jetstream/atmosphere/air-pressure",
      label: { en: "Air pressure, and why weather maps use sea level", he: "לחץ האוויר, ולמה מפות מזג האוויר משתמשות בגובה פני הים" },
      publisher: "NOAA",
    },
    {
      url: "https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/high-and-low-pressure",
      label: { en: "High and low pressure", he: "לחץ גבוה ולחץ נמוך" },
      publisher: "Met Office",
    },
    {
      url: "https://medlineplus.gov/ency/article/001064.htm",
      label: { en: "Ears and changes of pressure", he: "האוזניים ושינויי לחץ" },
      publisher: "MedlinePlus",
    },
    {
      url: "https://public.wmo.int/sites/default/files/2025-07/Table_Records_25Jul2025.pdf",
      label: { en: "World weather and climate extremes, July 2025", he: "שיאי מזג אוויר ואקלים בעולם, יולי 2025" },
      publisher: "World Meteorological Organization",
    },
    {
      url: "https://publications.americanalpineclub.org/articles/12198412600",
      label: { en: "John B. West, “Oxygenless” climbs and barometric pressure", he: "ג׳ון ב׳ וסט, טיפוס בלי חמצן והלחץ הברומטרי" },
      publisher: "American Alpine Club",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/10-1954/resolution-4",
      label: { en: "Definition of the standard atmosphere, 1954", he: "הגדרת האטמוספרה התקנית, 1954" },
      publisher: "BIPM",
    },
    {
      url: "https://journals.ametsoc.org/view/journals/clim/18/6/jcli-3299.1.xml",
      label: { en: "Trenberth and Smith, The mass of the atmosphere", he: "טרנברת׳ וסמית׳, המסה של האטמוספרה" },
      publisher: "Journal of Climate",
    },
    {
      url: "https://www.law.cornell.edu/cfr/text/14/25.841",
      label: { en: "U.S. rules for pressurized cabins", he: "התקנות בארצות הברית לתאי נוסעים מדוחסים" },
      publisher: "Cornell Law School",
    },
  ],
};
