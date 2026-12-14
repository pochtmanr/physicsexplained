import type { TermArticle } from "./types";

export const buoyancy: TermArticle = {
  seo: {
    title: {
      en: "What Is Buoyancy? Why Things Float, Sink or Hover",
      he: "מהי ציפה? למה דברים צפים, שוקעים או מרחפים במים",
    },
    description: {
      en: "Buoyancy is the upward push of a fluid, equal to the weight of fluid pushed aside. Why ships float, how deep icebergs sit, and how submarines hover.",
      he: "ציפה היא הדחיפה של נוזל או גז כלפי מעלה, ששווה למשקל שנדחק הצידה. למה ספינות צפות, כמה מהקרחון מתחת למים ואיך צוללות מרחפות.",
    },
  },
  definition: [
    {
      en: "Buoyancy is the upward push that a liquid or a gas gives to anything placed in it. The push, also called *upthrust*, is as strong as the weight of the fluid that the object pushes aside. That rule is known as Archimedes' principle.",
      he: "ציפה היא הדחיפה כלפי מעלה שנוזל או גז מפעיל על כל מה שנמצא בתוכו. הדחיפה, שנקראת *כוח הציפה*, חזקה כמו המשקל של הנוזל או הגז שהגוף דוחק הצידה. הכלל הזה ידוע כחוק ארכימדס.",
    },
    {
      en: "So two weights decide what happens. If the object weighs more than the fluid it can push aside, it sinks. If it weighs less, it rises to the surface and comes to rest partly out of the water. If the two are equal, it hovers. Comparing densities gives the same answer without weighing anything: an object floats when its average density is lower than that of the fluid.",
      he: "לכן שני משקלים קובעים מה יקרה. אם הגוף שוקל יותר מהנוזל שהוא יכול לדחוק, הוא שוקע. אם הוא שוקל פחות, הוא עולה אל פני המים ונח כשחלק ממנו בחוץ. אם השניים שווים, הוא מרחף. השוואת צפיפויות נותנת אותה תשובה בלי לשקול דבר: גוף צף כשהצפיפות הממוצעת שלו נמוכה מזו של הנוזל.",
    },
    {
      en: "A floating object is never pushed up harder than it is pulled down. It settles at the depth where the water it pushes aside weighs exactly as much as it does. A block with six tenths of the density of water floats with six tenths of its volume under the surface.",
      he: "גוף שצף במנוחה לא נדחף למעלה חזק יותר משהוא נמשך למטה. הוא מתייצב בעומק שבו המים שהוא דוחק שוקלים בדיוק כמוהו. גוש שצפיפותו שש עשיריות מצפיפות המים צף כששש עשיריות מנפחו מתחת לפני המים.",
    },
    {
      scene: "BuoyancyScene",
      caption: {
        en: "Ice in fresh water, with the two forces on it. The block is one litre. It settles with 92% of its volume under water, where the upthrust equals its weight of 9.0 N. Make it denser than the liquid and it goes to the floor, but the upthrust does not vanish. Try steel in mercury.",
        he: "קרח במים מתוקים, עם שני הכוחות שפועלים עליו. נפח הגוש ליטר אחד. הוא מתייצב כש־92% מנפחו מתחת למים, שם כוח הציפה שווה למשקל שלו, ⁦9.0 N⁩. הפכו אותו לצפוף מהנוזל והוא יורד לקרקעית, אבל כוח הציפה לא נעלם. נסו פלדה בכספית.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the upward push comes from", he: "מאיפה באה הדחיפה כלפי מעלה" },
      blocks: [
        {
          en: "Pressure in a fluid [[term:hydrostatic|grows with depth]], because deeper water carries the weight of more water above it. An object under water is therefore pressed harder on its underside than on its top. The pushes on its sides cancel, and the difference between bottom and top is the buoyant force.",
          he: "הלחץ בנוזל [[term:hydrostatic|גדל עם העומק]], כי מים עמוקים יותר נושאים משקל של יותר מים מעליהם. לכן גוף מתחת למים נלחץ מלמטה חזק יותר מאשר מלמעלה. הדחיפות בצדדים מתקזזות, וההפרש בין התחתית לראש הוא כוח הציפה.",
        },
        {
          en: "Why should that difference be the weight of the fluid pushed aside? Imagine taking the object away and letting water fill the space it left. That water would stay where it is, so the water around it must be holding up exactly its weight. The surrounding water cannot tell what is inside the space. It pushes just as hard on a stone of the same shape.",
          he: "למה שההפרש הזה יהיה המשקל של הנוזל שנדחק? דמיינו שהוצאתם את הגוף ונתתם למים למלא את המקום שהתפנה. המים האלה היו נשארים במקומם, ולכן המים שסביבם חייבים להחזיק בדיוק את המשקל שלהם. המים מסביב לא יודעים מה נמצא בתוך המקום הזה. הם דוחפים באותה עוצמה גם אבן באותה צורה.",
        },
        {
          heading: {
            en: "Does the push get stronger with depth?",
            he: "האם הדחיפה מתחזקת עם העומק?",
          },
        },
        {
          en: "Only while the object is still going under. In the figure a block of aluminium, 10 cm on each edge, is lowered into water on a scale. Until its top is covered, it pushes aside more water with every centimetre and the scale reads less and less. After that, the [[term:pressure|pressure]] on both faces goes on rising, but by the same amount. The difference stays at 9.8 N.",
          he: "רק כל עוד הגוף עדיין נכנס למים. באיור מורידים למים גוש אלומיניום, ⁦10 cm⁩ בכל צלע, שתלוי על מאזני קפיץ. עד שהראש שלו מתכסה, הוא דוחק עוד מים בכל סנטימטר והמאזניים מראים פחות ופחות. אחר כך [[term:pressure|הלחץ]] על שתי הפאות ממשיך לעלות, אבל באותה מידה. ההפרש נשאר ⁦9.8 N⁩.",
        },
        {
          scene: "WeighedInWaterScene",
          caption: {
            en: "A block on a spring scale, lowered into water. The reading falls from 26.5 N to 16.7 N while the block goes under, and then stays put. The upper graph shows why: the pushes on the bottom and top faces both keep growing, with a constant gap between them.",
            he: "גוש על מאזני קפיץ שמורידים למים. הקריאה יורדת מ־⁦26.5 N⁩ ל־⁦16.7 N⁩ בזמן שהגוש נכנס, ואחר כך לא משתנה. הגרף העליון מראה למה: הדחיפות על הפאה התחתונה ועל העליונה ממשיכות לגדול, עם פער קבוע ביניהן.",
          },
        },
        {
          en: "This holds for things that keep their size. A bubble, a wetsuit or a lungful of air is squeezed as it goes down, pushes aside less water and loses upthrust. In the toy called a Cartesian diver, squeezing the bottle does the same to a trapped bubble, and the diver sinks. Water itself hardly shrinks. Even deep in the ocean it is only about 2 to 3% denser than at the surface.",
          he: "זה נכון לדברים ששומרים על גודלם. בועה, חליפת צלילה או אוויר בריאות נדחסים בירידה, דוחקים פחות מים ומאבדים כוח ציפה. בצעצוע שנקרא הצוללן של דקארט, לחיצה על הבקבוק עושה אותו דבר לבועה כלואה, והצוללן שוקע. המים עצמם כמעט לא מתכווצים. גם עמוק באוקיינוס הם צפופים רק ב־2 עד 3% יותר מאשר למעלה.",
        },
        {
          heading: {
            en: "Does something lying on the bottom still feel it?",
            he: "האם גוף שמונח על הקרקעית עדיין מרגיש אותה?",
          },
        },
        {
          en: "Nearly always, yes. A stone on a lake bed touches the ground at a few points, and water gets in under the rest and pushes up. If no water can get underneath, nothing pushes up from below. Then the water only presses the object down, and harder the deeper it lies. A rubber suction cup works this way, and experiments with well-sealed blocks have measured it. Archimedes' principle is about objects with fluid around them.",
          he: "כמעט תמיד כן. אבן על קרקעית של אגם נוגעת בקרקע בכמה נקודות, והמים נכנסים מתחת לשאר ודוחפים למעלה. אם מים לא יכולים להיכנס מתחת, שום דבר לא דוחף מלמטה. אז המים רק לוחצים את הגוף כלפי מטה, וחזק יותר ככל שהוא עמוק יותר. כך עובדת כוסית ואקום מגומי, וניסויים עם גושים אטומים היטב מדדו זאת. חוק ארכימדס עוסק בגופים שהנוזל מקיף אותם.",
        },
      ],
    },
    {
      title: { en: "Ships, icebergs and the Dead Sea", he: "ספינות, קרחונים וים המלח" },
      blocks: [
        {
          heading: {
            en: "Why does a steel ship float when a steel nail sinks?",
            he: "למה ספינת פלדה צפה ומסמר פלדה שוקע?",
          },
        },
        {
          en: "A nail is steel all through. Steel is nearly eight times as dense as water, so the nail cannot push aside anything like its own weight. A ship is mostly air inside a steel skin, and what counts is the average over the whole hull. Take an open box 1 m on each edge, made of steel plate 5 mm thick. It weighs about 195 kg and floats with the lowest 20 cm under water. Crush it into a lump and it pushes aside only 25 kg of water, and sinks. So does the whole box if water gets in and replaces the air.",
          he: "מסמר הוא פלדה לכל עומקו. פלדה צפופה כמעט פי שמונה ממים, ולכן המסמר לא יכול לדחוק כמות מים שקרובה למשקל שלו. ספינה היא ברובה אוויר בתוך מעטפת פלדה, ומה שקובע הוא הממוצע על כל הגוף שלה. קחו תיבה פתוחה של ⁦1 m⁩ בכל צלע, מלוחות פלדה בעובי ⁦5 mm⁩. היא שוקלת ⁦195 kg⁩ בערך וצפה כש־⁦20 cm⁩ התחתונים מתחת למים. מעכו אותה לגוש, והיא דוחקת רק ⁦25 kg⁩ של מים ושוקעת. כך גם התיבה השלמה, אם מים נכנסים ומחליפים את האוויר.",
        },
        {
          heading: {
            en: "How much of an iceberg is under water?",
            he: "כמה מקרחון נמצא מתחת למים?",
          },
        },
        {
          en: "About nine tenths. Pure ice has a density of 917 kg/m³ and sea water about 1025 kg/m³. A cubic metre of ice therefore has to push aside 917 ÷ 1025 = 0.89 cubic metres of sea water to be held up. That leaves 11% in the air. The share is one of volume, not of height, so a flat berg and a pointed one can stand very differently above the sea. Real glacier ice also holds air bubbles, which makes it a little lighter and lifts it a little higher.",
          he: "בערך תשע עשיריות. צפיפות קרח טהור היא ⁦917 kg/m³⁩ וצפיפות מי ים ⁦1025 kg/m³⁩ בערך. לכן מטר מעוקב של קרח צריך לדחוק ⁦917 ÷ 1025 = 0.89⁩ מטר מעוקב של מי ים כדי להישאר למעלה. כך נשארים 11% באוויר. זה חלק מהנפח, לא מהגובה, ולכן קרחון שטוח וקרחון מחודד יכולים לבלוט מעל הים באופן שונה מאוד. בקרח אמיתי של קרחונים יש גם בועות אוויר, שעושות אותו מעט קל יותר ומרימות אותו מעט.",
        },
        {
          heading: {
            en: "Why is it so easy to float in the Dead Sea?",
            he: "למה כל כך קל לצוף בים המלח?",
          },
        },
        {
          en: "Because its water is heavy. It holds nearly ten times as much salt as the ocean, and has a density of about 1240 kg/m³. A person with full lungs averages close to 970 kg/m³. That body floats with 97% under in a lake, 95% in the ocean and only 78% in the Dead Sea. Ships feel the same effect on a smaller scale. One that sails from the sea into a river sinks a little deeper, and its load line has separate marks for salt water and fresh.",
          he: "כי המים שלו כבדים. יש בהם כמעט פי עשרה מלח מאשר באוקיינוס, וצפיפותם ⁦1240 kg/m³⁩ בערך. הצפיפות הממוצעת של אדם עם ריאות מלאות קרובה ל־⁦970 kg/m³⁩. הגוף הזה צף כש־97% ממנו מתחת למים באגם, 95% באוקיינוס ורק 78% בים המלח. ספינות מרגישות את אותה תופעה במידה קטנה יותר. ספינה שעוברת מהים לנהר שוקעת מעט יותר, ובקו הטעינה שלה יש סימנים נפרדים למים מלוחים ולמים מתוקים.",
        },
      ],
    },
    {
      title: { en: "Submarines, fish and balloons", he: "צוללות, דגים ובלונים" },
      blocks: [
        {
          en: "To hover under water, an object has to match the density of the water around it. A submarine does it by changing its weight. To dive it lets sea water into its ballast tanks until it weighs about as much as the water it pushes aside. Smaller tanks make the fine adjustments, and fins steer it up or down as it moves. To surface, compressed air blows the water out again.",
          he: "כדי לרחף מתחת למים, גוף צריך להתאים את צפיפותו למים שסביבו. צוללת עושה זאת בשינוי המשקל שלה. כדי לצלול היא מכניסה מי ים למכלי הנטל עד שהיא שוקלת בערך כמו המים שהיא דוחקת. מכלים קטנים יותר עושים את הכוונון העדין, וסנפירים מכוונים אותה למעלה או למטה תוך כדי תנועה. כדי לעלות, אוויר דחוס מוציא את המים החוצה.",
        },
        {
          en: "Many bony fish change their size instead. They have a swim bladder, a bag of gas that shrinks as the fish goes deeper. The fish adds gas to keep its volume, or removes some on the way up. Sharks and rays have no swim bladder. Most of them have to keep swimming to hold their depth, and some are helped by light oils in the body.",
          he: "דגי גרם רבים משנים במקום זה את הנפח שלהם. יש להם שלפוחית שחייה, שק גז שמתכווץ כשהדג יורד. הדג מוסיף גז כדי לשמור על הנפח, או מוציא ממנו בדרך למעלה. לכרישים ולבטאים אין שלפוחית שחייה. רובם צריכים להמשיך לשחות כדי לשמור על העומק, ולחלקם עוזרים שמנים קלים שבגוף.",
        },
        {
          en: "Air is a fluid too, so it also pushes things up, though about 800 times more weakly than water. A cubic metre of air at 20 °C weighs 1.2 kg. Helium is about seven times lighter than air, and a cubic metre of it can lift roughly 1 kg, its bag included. A hot-air balloon uses ordinary air that has spread out. Heated to 99 °C, a cubic metre weighs about 0.95 kg, so it takes 4 m³ of hot air to lift one kilogram. That is why such balloons are so big.",
          he: "גם האוויר דוחף דברים למעלה, אבל חלש פי 800 בערך ממים. מטר מעוקב של אוויר ב־⁦20 °C⁩ שוקל ⁦1.2 kg⁩. הליום קל פי שבעה בערך מאוויר, ומטר מעוקב ממנו יכול להרים ⁦1 kg⁩ בערך, כולל השק שלו. בלון אוויר חם משתמש באוויר רגיל שהתפשט. כשמחממים אותו ל־⁦99 °C⁩, מטר מעוקב שוקל ⁦0.95 kg⁩ בערך, ולכן צריך ⁦4 m³⁩ של אוויר חם כדי להרים קילוגרם אחד. לכן הבלונים האלה כל כך גדולים.",
        },
      ],
    },
    {
      title: { en: "Two puzzles about the water level", he: "שתי חידות על גובה המים" },
      blocks: [
        {
          heading: {
            en: "Does a melting ice cube raise the water in a glass?",
            he: "האם קוביית קרח נמסה מעלה את המים בכוס?",
          },
        },
        {
          en: "No. The floating ice pushes aside its own weight of water, and when it melts it becomes exactly that weight of water. It fills the hole it was sitting in. In the sea the answer changes slightly. Meltwater is fresh and sea water is salty and denser, so the melt takes up about 2.6% more room than the sea water the ice had pushed aside. Ice that slides into the sea from land is another matter: it raises the level as soon as it starts to float.",
          he: "לא. הקרח הצף דוחק מים במשקל שלו עצמו, וכשהוא נמס הוא נעשה בדיוק משקל כזה של מים. הוא ממלא את השקע שישב בו. בים התשובה משתנה מעט. מי ההמסה מתוקים ומי הים מלוחים וצפופים יותר, ולכן מי ההמסה תופסים כ־2.6% יותר מקום ממי הים שהקרח דחק. קרח שגולש לים מהיבשה הוא עניין אחר: הוא מעלה את המפלס ברגע שהוא מתחיל לצוף.",
        },
        {
          heading: {
            en: "What happens when a boat drops its anchor in a pond?",
            he: "מה קורה כשסירה מטילה עוגן בבריכה?",
          },
        },
        {
          en: "The level of the pond goes *down*. While a 20 kg iron anchor is in the boat, the boat has to push aside an extra 20 litres of water to carry it. On the bottom the anchor pushes aside only its own volume, about 2.5 litres. The boat rises by more than the anchor makes up for. An anchor with the same density as water would leave the level alone.",
          he: "מפלס הבריכה *יורד*. כל עוד עוגן ברזל של ⁦20 kg⁩ נמצא בסירה, הסירה צריכה לדחוק עוד 20 ליטר מים כדי לשאת אותו. על הקרקעית העוגן דוחק רק את הנפח שלו עצמו, 2.5 ליטר בערך. הסירה מפנה יותר מקום ממה שהעוגן תופס. עוגן בצפיפות של מים לא היה משנה את המפלס.",
        },
      ],
    },
    {
      title: { en: "Why some floating things tip over", he: "למה יש דברים צפים שמתהפכים" },
      blocks: [
        {
          en: "Floating and staying upright are separate questions. The weight of a boat acts at its centre of mass, and the upthrust acts at the centre of the space it fills under water. When the boat leans, that second point moves towards the lower side. If the upthrust then turns the boat back, it is stable. If the load is stacked too high, the two forces turn it further and it capsizes. The [[/classical-mechanics/pressure-and-buoyancy|topic on pressure and buoyancy]] explains the measure that shipbuilders use, the metacentric height.",
          he: "לצוף ולהישאר זקוף הן שתי שאלות נפרדות. המשקל של סירה פועל במרכז המסה שלה, וכוח הציפה פועל במרכז הנפח שהיא תופסת מתחת למים. כשהסירה נוטה, הנקודה השנייה זזה לצד הנמוך. אם כוח הציפה מסובב אז את הסירה בחזרה, היא יציבה. אם המטען נערם גבוה מדי, שני הכוחות מסובבים אותה עוד והיא מתהפכת. [[/classical-mechanics/pressure-and-buoyancy|הנושא על לחץ וציפה]] מסביר את המדד שבו משתמשים בוני ספינות, הגובה המטצנטרי.",
        },
      ],
    },
    {
      title: { en: "Archimedes, the crown and the bath", he: "ארכימדס, הכתר והאמבט" },
      blocks: [
        {
          en: "The rule comes from *On Floating Bodies*, written by [[person:archimedes|Archimedes]] of Syracuse in the 3rd century BC. It is the oldest known work on fluids at rest. He proves that a solid lighter than the fluid sinks in until the fluid it displaces weighs as much as the solid, and that a heavier one, weighed in the fluid, is lighter by the weight of the fluid displaced. In his drawings the surface of the water is curved, part of a sphere round the centre of the Earth. The second half studies how solids of one particular shape float and when they right themselves.",
          he: "הכלל בא מהחיבור *על גופים צפים*, שכתב [[person:archimedes|ארכימדס]] מסירקוזה במאה ה־3 לפני הספירה. זה החיבור הקדום ביותר הידוע על נוזלים במנוחה. הוא מוכיח שמוצק קל מהנוזל שוקע עד שהנוזל שהוא דוחק שוקל כמוהו, ושמוצק כבד ממנו, כששוקלים אותו בתוך הנוזל, קל יותר במשקל הנוזל שנדחק. בציורים שלו פני המים מעוקלים, חלק מכדור סביב מרכז הארץ. החלק השני חוקר איך צפים מוצקים מצורה מסוימת אחת ומתי הם מתיישרים מעצמם.",
        },
        {
          en: "The book says nothing about a crown or a bath. That story was written down about two centuries later by the Roman architect Vitruvius. King Hiero suspected that his goldsmith had mixed silver into a gold crown. Archimedes saw his bath overflow, ran home naked shouting *eureka*, and then compared how much water the crown and an equal weight of gold spilled from a full vessel.",
          he: "החיבור לא אומר דבר על כתר או על אמבט. הסיפור הזה נכתב כמאתיים שנה מאוחר יותר בידי האדריכל הרומי ויטרוביוס. המלך היירון חשד שהצורף ערבב כסף בכתר זהב. ארכימדס ראה את האמבט שלו עולה על גדותיו, רץ הביתה ערום וצעק *אאורקה*, ואז השווה כמה מים שפכו הכתר ומשקל שווה של זהב מכלי מלא.",
        },
        {
          en: "In that form the story measures volume and does not use upthrust at all. It would also have been hard to do. For a 1 kg crown with 30% silver in a bowl 20 cm across, the levels differ by 0.4 mm. In 1586 the 22-year-old [[person:galileo-galilei|Galileo]] called the method crude and proposed a better one: balance the crown against gold in air, then weigh in water. The same crown would then seem 13 g lighter than the gold. Galileo thought this was probably what Archimedes had done. No one knows whether the event took place.",
          he: "בצורה הזאת הסיפור מודד נפח ולא משתמש בכוח הציפה כלל. גם היה קשה לבצע אותו. לכתר של ⁦1 kg⁩ עם 30% כסף, בקערה ברוחב ⁦20 cm⁩, ההבדל בין המפלסים הוא ⁦0.4 mm⁩. ב־1586 קרא [[person:galileo-galilei|גלילאו]] בן ה־22 לשיטה גסה והציע טובה ממנה: לאזן את הכתר מול זהב באוויר, ואז לשקול במים. אותו כתר היה נראה אז קל מהזהב ב־⁦13 g⁩. גלילאו חשב שכנראה כך עשה ארכימדס. איש לא יודע אם המקרה אכן קרה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F = \\rho_{\\text{fluid}}\\,V g",
      text: {
        en: "The upthrust, equal to the weight of the fluid pushed aside. ρ is the density of the fluid, not of the object, and V is the volume under the surface. One litre in fresh water gives 9.8 N.",
        he: "כוח הציפה, ששווה למשקל הנוזל שנדחק. ρ היא הצפיפות של הנוזל (⁦fluid⁩), לא של הגוף, ו־V הוא הנפח שמתחת לפני הנוזל. ליטר אחד במים מתוקים נותן ⁦9.8 N⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    },
    {
      tex: "F = (p_{\\text{bottom}} - p_{\\text{top}})\\,A",
      text: {
        en: "Where the force comes from, for an upright block with top and bottom faces of area A. The pressure difference is ρgH for a block of height H, which brings back the first formula.",
        he: "מאיפה בא הכוח, לגוש זקוף שלפאה העליונה (⁦top⁩) ולתחתונה (⁦bottom⁩) שלו שטח A. הפרש הלחצים הוא ⁦ρgH⁩ לגוש בגובה H, וכך חוזרים לנוסחה הראשונה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    },
    {
      tex: "\\frac{V_{\\text{under}}}{V} = \\frac{\\rho_{\\text{object}}}{\\rho_{\\text{fluid}}}",
      text: {
        en: "The share of a floating object that is under the surface. Use the average density of the whole object. If the fraction is above 1, it sinks.",
        he: "החלק של גוף צף שנמצא מתחת לפני הנוזל (⁦under⁩). השתמשו בצפיפות הממוצעת של הגוף כולו (⁦object⁩). אם השבר גדול מ־1, הגוף שוקע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    },
    {
      tex: "F_{\\text{net}} = (\\rho_{\\text{fluid}} - \\rho_{\\text{object}})\\,V g",
      text: {
        en: "The force left over, counted upwards, when the object is fully under and let go. Positive means it rises, negative means it sinks, zero means it hovers.",
        he: "הכוח שנשאר, בכיוון מעלה, כשהגוף כולו מתחת למים ומשחררים אותו. חיובי פירושו שהוא עולה, שלילי שהוא שוקע, ואפס שהוא מרחף.",
      },
    },
    {
      tex: "\\frac{\\rho_{\\text{object}}}{\\rho_{\\text{fluid}}} = \\frac{W}{W - W_{\\text{in fluid}}}",
      text: {
        en: "Density from two weighings, one in air and one under water. No volume has to be measured, so it works for a crown as well as a cube.",
        he: "צפיפות משתי שקילות, אחת באוויר ואחת בתוך הנוזל (⁦in fluid⁩). לא צריך למדוד שום נפח, ולכן זה עובד לכתר כמו לקובייה.",
      },
    },
  ],
  table: {
    title: { en: "How much of it is under water", he: "כמה ממנו מתחת למים" },
    intro: {
      en: "Share of the volume below the surface, calculated from the densities shown. Fresh water is taken as 1000 kg/m³, sea water as 1025 and the Dead Sea as 1240. Wood varies a lot from tree to tree. In mercury, at 13,546 kg/m³, even steel floats, with 58% under, and gold still sinks.",
      he: "החלק מהנפח שמתחת לפני המים, מחושב לפי הצפיפויות הרשומות. מים מתוקים נלקחו כ־⁦1000 kg/m³⁩, מי ים כ־1025 וים המלח כ־1240. צפיפות העץ משתנה מאוד מעץ לעץ. בכספית, ב־⁦13,546 kg/m³⁩, גם פלדה צפה, כש־58% ממנה מתחת, וזהב עדיין שוקע.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Density (kg/m³)", he: "צפיפות (⁦kg/m³⁩)" },
      { en: "Fresh water", he: "מים מתוקים" },
      { en: "Sea water", he: "מי ים" },
      { en: "Dead Sea", he: "ים המלח" },
    ],
    rows: [
      [{ en: "Cork", he: "שעם" }, "240", "24%", "23%", "19%"],
      [{ en: "Pine", he: "אורן" }, "373", "37%", "36%", "30%"],
      [{ en: "Oak", he: "אלון" }, "710", "71%", "69%", "57%"],
      [{ en: "Ice", he: "קרח" }, "917", "92%", "89%", "74%"],
      [{ en: "A person with full lungs", he: "אדם עם ריאות מלאות" }, "970", "97%", "95%", "78%"],
      [
        { en: "Granite", he: "גרניט" },
        "2,700",
        { en: "sinks", he: "שוקע" },
        { en: "sinks", he: "שוקע" },
        { en: "sinks", he: "שוקע" },
      ],
      [
        { en: "Steel", he: "פלדה" },
        "7,850",
        { en: "sinks", he: "שוקעת" },
        { en: "sinks", he: "שוקעת" },
        { en: "sinks", he: "שוקעת" },
      ],
      [
        { en: "Gold", he: "זהב" },
        "19,320",
        { en: "sinks", he: "שוקע" },
        { en: "sinks", he: "שוקע" },
        { en: "sinks", he: "שוקע" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "3rd century BC", he: "המאה ה־3 לפני הספירה" },
      title: { en: "On Floating Bodies", he: "על גופים צפים" },
      text: {
        en: "[[person:archimedes|Archimedes]] proves how deep solids float and how much weight they lose in a fluid.",
        he: "[[person:archimedes|ארכימדס]] מוכיח באיזה עומק צפים מוצקים וכמה ממשקלם הם מאבדים בנוזל.",
      },
    },
    {
      year: { en: "1st century BC", he: "המאה ה־1 לפני הספירה" },
      title: { en: "The crown story is written down", he: "סיפור הכתר עולה על הכתב" },
      text: {
        en: "Vitruvius tells it in the introduction to the ninth book of *On Architecture*.",
        he: "ויטרוביוס מספר אותו במבוא לספר התשיעי של *על אודות האדריכלות*.",
      },
    },
    {
      year: "1586",
      title: { en: "Galileo's little balance", he: "המאזניים הקטנים של גלילאו" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] describes a balance for finding the mix of two metals by weighing them in air and in water.",
        he: "[[person:galileo-galilei|גלילאו]] מתאר מאזניים שמוצאים את היחס בתערובת של שתי מתכות, בשקילה באוויר ובמים.",
      },
    },
    {
      year: "1586",
      title: { en: "Stevin founds modern hydrostatics", he: "סטווין מייסד את ההידרוסטטיקה המודרנית" },
      text: {
        en: "In the same year [[person:simon-stevin|Simon Stevin]] publishes his book on the weight of water. He shows that the pressure on a surface depends on the depth, not on the shape of the vessel.",
        he: "באותה שנה מפרסם [[person:simon-stevin|סימון סטווין]] את ספרו על משקל המים. הוא מראה שהלחץ על משטח תלוי בעומק, לא בצורת הכלי.",
      },
    },
    {
      year: "1746",
      title: { en: "When a ship will right itself", he: "מתי ספינה מתיישרת מעצמה" },
      text: {
        en: "Pierre Bouguer explains the metacentre in *Traité du navire*, his book on the design of ships.",
        he: "פייר בוגה מסביר את המטצנטר בספרו על תכנון ספינות, ⁦*Traité du navire*⁩.",
      },
    },
    {
      year: "1783",
      title: { en: "People fly", he: "בני אדם טסים" },
      text: {
        en: "On 21 November Pilâtre de Rozier and the Marquis d'Arlandes make the first free flight by humans, in a Montgolfier hot-air balloon over Paris. On 1 December Jacques Charles goes up with hydrogen.",
        he: "ב־21 בנובמבר עורכים פילאטר דה רוזייה והמרקיז ד׳ארלאנד את הטיסה החופשית הראשונה של בני אדם, בבלון אוויר חם של האחים מונגולפייה מעל פריז. ב־1 בדצמבר ז׳אק שארל עולה עם מימן.",
      },
    },
    {
      year: "1876",
      title: { en: "A line on every hull", he: "קו על כל ספינה" },
      text: {
        en: "After a campaign by Samuel Plimsoll, British ships of more than 80 tons must carry a mark showing how deep they may be loaded. At first the owner chooses where to paint it. The law fixes the height only in 1894.",
        he: "אחרי מאבק של סמואל פלימסול, ספינות בריטיות של יותר מ־80 טון חייבות לשאת סימן שמראה עד כמה מותר להעמיס אותן. בתחילה הבעלים בוחר איפה לצייר אותו. החוק קובע את הגובה רק ב־1894.",
      },
    },
    {
      year: "1906",
      title: { en: "A lost Greek text turns up", he: "טקסט יווני אבוד מתגלה" },
      text: {
        en: "Johan Heiberg studies a prayer book in Constantinople. Under the prayers is a 10th-century copy of Archimedes, with the only surviving Greek text of *On Floating Bodies*.",
        he: "יוהאן הייברג חוקר ספר תפילות בקונסטנטינופול. מתחת לתפילות נמצא עותק מהמאה ה־10 של כתבי ארכימדס, עם הטקסט היווני היחיד ששרד של *על גופים צפים*.",
      },
    },
    {
      year: "1960",
      title: { en: "To the deepest point and back", he: "לנקודה העמוקה ביותר ובחזרה" },
      text: {
        en: "Jacques Piccard and Don Walsh reach the bottom of the Mariana Trench in the *Trieste*. The craft floats on tanks of petrol, which is lighter than water and hardly squeezed by the pressure.",
        he: "ז׳אק פיקאר ודון וולש מגיעים לתחתית שקע מריאנה בכלי הצלילה *טרייסטה*. הציפה שלו באה ממכלי בנזין, שקל ממים וכמעט לא נדחס בלחץ.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "Why do things float, in simple terms?",
        he: "למה דברים צפים, במילים פשוטות?",
      },
      answer: {
        en: "Water pushes up on anything that takes its place. If the object is lighter than the same volume of water, the push wins and it floats.",
        he: "מים דוחפים למעלה כל דבר שתופס את מקומם. אם הגוף קל יותר מאותו נפח של מים, הדחיפה מנצחת והוא צף.",
      },
    },
    {
      question: {
        en: "What is the difference between positive, negative and neutral buoyancy?",
        he: "מה ההבדל בין ציפה חיובית, שלילית וניטרלית?",
      },
      answer: {
        en: "Positive means the upthrust on the whole object is greater than its weight, so it rises. Negative means it is smaller, so it sinks. Neutral means the two are equal and it stays at its depth, as divers and submarines aim to do.",
        he: "חיובית פירושה שכוח הציפה על הגוף כולו גדול ממשקלו, ולכן הוא עולה. שלילית פירושה שהוא קטן ממנו, ולכן הגוף שוקע. ניטרלית פירושה שהשניים שווים והגוף נשאר בעומקו, כמו שצוללנים וצוללות שואפים לעשות.",
      },
    },
    {
      question: {
        en: "Do heavy objects get less buoyancy than light ones?",
        he: "האם כוח הציפה על גופים כבדים קטן יותר מעל קלים?",
      },
      answer: {
        en: "No. The push depends on the volume under water and on the fluid. A lead ball and a wooden ball of the same size, both held under water, are pushed up equally hard. The lead one sinks because its weight is far greater than the push.",
        he: "לא. הדחיפה תלויה בנפח שמתחת למים ובנוזל. כדור עופרת וכדור עץ באותו גודל, ששניהם מוחזקים מתחת למים, נדחפים למעלה באותה עוצמה. כדור העופרת שוקע כי משקלו גדול בהרבה מהדחיפה.",
      },
    },
    {
      question: { en: "Is there buoyancy in air?", he: "האם יש ציפה באוויר?" },
      answer: {
        en: "Yes. A person of 60 kg pushes aside about 60 litres of air and is held up by its weight, some 75 grams. That is too little to notice, but the same push is enough to lift a balloon filled with helium or hot air.",
        he: "כן. אדם של ⁦60 kg⁩ דוחק כ־60 ליטר אוויר ונתמך במשקל שלו, כ־75 גרם. זה מעט מכדי להרגיש, אבל אותה דחיפה מספיקה כדי להרים בלון מלא הליום או אוויר חם.",
      },
    },
    {
      question: { en: "Does buoyancy depend on gravity?", he: "האם הציפה תלויה בכבידה?" },
      answer: {
        en: "The force does. Where gravity is weaker, both the object and the water weigh less, in the same proportion. So an object floats just as deep as it does on Earth. In an orbiting spacecraft, where things are weightless, there is no up and no buoyancy.",
        he: "הכוח כן. במקום שהכבידה בו חלשה יותר, גם הגוף וגם המים שוקלים פחות, באותו יחס. לכן גוף צף בדיוק באותו עומק כמו על כדור הארץ. בחללית במסלול, שבה הדברים חסרי משקל, אין מעלה ואין ציפה.",
      },
    },
    {
      question: {
        en: "Is buoyancy the same as Archimedes' principle?",
        he: "האם ציפה וחוק ארכימדס הם אותו דבר?",
      },
      answer: {
        en: "Not quite. Buoyancy is the upward push itself. Archimedes' principle is the rule that says how big it is: the weight of the fluid displaced.",
        he: "לא בדיוק. ציפה היא הדחיפה עצמה כלפי מעלה. חוק ארכימדס הוא הכלל שאומר כמה היא גדולה: משקל הנוזל שנדחק.",
      },
    },
  ],
  related: [
    "hydrostatic",
    "pressure",
    "atmospheric-pressure",
    "static-equilibrium",
    "stokes-law",
    "terminal-velocity",
    "pascal-unit",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
      label: {
        en: "Archimedes' principle, ships, and a person floating",
        he: "חוק ארכימדס, ספינות ואדם שצף",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://archive.org/stream/worksofarchimede00arch/worksofarchimede00arch_djvu.txt",
      label: {
        en: "Archimedes, On Floating Bodies, in the English of T. L. Heath (from page 253)",
        he: "ארכימדס, על גופים צפים, בתרגום לאנגלית של ת׳ ל׳ הית׳ (מעמוד 253)",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/On_Floating_Bodies",
      label: {
        en: "On Floating Bodies, its contents and how it survived",
        he: "על גופים צפים, תוכנו ואיך שרד",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/9*.html",
      label: {
        en: "Vitruvius, On Architecture, book 9, with the story of the crown",
        he: "ויטרוביוס, על אודות האדריכלות, ספר 9, עם סיפור הכתר",
      },
      publisher: "University of Chicago",
    },
    {
      url: "https://math.nyu.edu/~crorres/Archimedes/Crown/CrownIntro.html",
      label: {
        en: "The golden crown: why the bath method would hardly work",
        he: "כתר הזהב: למה שיטת האמבט כמעט לא הייתה עובדת",
      },
      publisher: "Chris Rorres, New York University",
    },
    {
      url: "https://math.nyu.edu/~crorres/Archimedes/Crown/bilancetta.html",
      label: {
        en: "Galileo, The Little Balance, full text in Italian and English",
        he: "גלילאו, המאזניים הקטנים, הטקסט המלא באיטלקית ובאנגלית",
      },
      publisher: "Chris Rorres, New York University",
    },
    {
      url: "https://www.archimedespalimpsest.org/about/",
      label: { en: "The Archimedes Palimpsest", he: "הפלימפססט של ארכימדס" },
      publisher: "The Archimedes Palimpsest Project",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/",
      label: { en: "Archimedes, and Heiberg's find of 1906", he: "ארכימדס, והתגלית של הייברג ב־1906" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/",
      label: { en: "Simon Stevin and his book on hydrostatics", he: "סימון סטווין וספרו על הידרוסטטיקה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://arxiv.org/pdf/1110.5264",
      label: {
        en: "Archimedes' law checked, and the block that touches the bottom",
        he: "חוק ארכימדס בבדיקה, והגוש שנוגע בקרקעית",
      },
      publisher: "F. M. S. Lima, via arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Archimedes%27_principle",
      label: { en: "Archimedes' principle, floating and gravity", he: "חוק ארכימדס, ציפה וכבידה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Density",
      label: { en: "Densities of materials, water and air", he: "צפיפויות של חומרים, מים ואוויר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Seawater",
      label: {
        en: "The density of sea water, at the surface and deep down",
        he: "הצפיפות של מי ים, למעלה ובעומק",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Iceberg",
      label: {
        en: "Icebergs, their density and their air bubbles",
        he: "קרחונים, הצפיפות שלהם ובועות האוויר שבהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dead_Sea",
      label: { en: "The Dead Sea, its salt and its density", he: "ים המלח, המלח שבו והצפיפות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nsidc.org/learn/ask-scientist/does-sea-ice-melt-raise-sea-level",
      label: {
        en: "Does melting sea ice raise sea level?",
        he: "האם המסת קרח ים מעלה את פני הים?",
      },
      publisher: "National Snow and Ice Data Center",
    },
    {
      url: "https://lecdem.physics.umd.edu/question-of-the-week-archive/115-qotw-003-with-answer.html",
      label: {
        en: "The rock in the boat, with photographs of the experiment",
        he: "האבן שבסירה, עם תצלומים של הניסוי",
      },
      publisher: "University of Maryland",
    },
    {
      url: "https://physicsqanda.sites.amherst.edu/Boatans.htm",
      label: {
        en: "The anchor in the boat, tried out and explained",
        he: "העוגן שבסירה, ניסוי והסבר",
      },
      publisher: "Amherst College",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ballast_tank",
      label: { en: "Ballast tanks, and how submarines dive", he: "מכלי נטל, ואיך צוללות צוללות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Swim_bladder",
      label: { en: "The swim bladder of fish", he: "שלפוחית השחייה של דגים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cartesian_diver",
      label: { en: "The Cartesian diver", he: "הצוללן של דקארט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hot_air_balloon",
      label: { en: "How much a hot-air balloon lifts", he: "כמה מרים בלון אוויר חם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lifting_gas",
      label: { en: "Helium and hydrogen as lifting gases", he: "הליום ומימן כגזים נושאים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Montgolfier_brothers",
      label: { en: "The balloon flights of 1783", he: "טיסות הבלונים של 1783" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Metacentric_height",
      label: { en: "The metacentre and the stability of ships", he: "המטצנטר והיציבות של ספינות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pierre_Bouguer",
      label: { en: "Pierre Bouguer and his treatise on ships", he: "פייר בוגה וחיבורו על ספינות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Load_line_(watercraft)",
      label: { en: "Load lines, and the laws of 1876 and 1894", he: "קווי טעינה, והחוקים מ־1876 ומ־1894" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Samuel_Plimsoll",
      label: { en: "Samuel Plimsoll and his campaign", he: "סמואל פלימסול והמאבק שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bathyscaphe_Trieste",
      label: { en: "The bathyscaphe Trieste", he: "הבתיסקף טרייסטה" },
      publisher: "Wikipedia",
    },
  ],
};
