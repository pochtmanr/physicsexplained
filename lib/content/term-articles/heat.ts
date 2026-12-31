import type { TermArticle } from "./types";

export const heat: TermArticle = {
  seo: {
    title: { en: "Heat in Physics: Definition, Units, Heat vs Temperature", he: "חום בפיזיקה: הגדרה, יחידות וההבדל בין חום לטמפרטורה" },
    description: {
      en: "Heat is energy that passes from a hotter body to a colder one. It is measured in joules, it is not temperature, and no body contains it. With examples.",
      he: "חום הוא אנרגיה שעוברת מגוף חם לגוף קר ממנו. מודדים אותו בג׳אול, הוא אינו טמפרטורה, ושום גוף אינו מכיל אותו. עם דוגמאות.",
    },
  },
  definition: [
    {
      en: "Heat is energy that passes from one body to another because their temperatures differ. It always goes from the hotter body to the colder one, and it is measured in [[term:joule|joules]], like every other amount of energy.",
      he: "חום הוא אנרגיה שעוברת מגוף אחד לגוף אחר משום שהטמפרטורות שלהם שונות. הוא עובר תמיד מהגוף החם יותר אל הקר יותר, ומודדים אותו ב[[term:joule|ג׳אול]], כמו כל כמות אחרת של אנרגיה.",
    },
    {
      en: "The word names the crossing, not something stored. A hot cup of tea does not hold heat. It holds [[term:internal-energy|internal energy]], the energy of the motion and arrangement of its molecules. While the tea cools, some of that energy leaves through the cup and the surface, and that energy on its way out is heat. Once it has arrived in the air of the room it is internal energy again, now of the air.",
      he: "המילה מציינת את המעבר, לא דבר שנאגר. כוס תה חם אינה מכילה חום. יש לה [[term:internal-energy|אנרגיה פנימית]], האנרגיה של התנועה ושל הסידור של המולקולות שלה. כשהתה מתקרר, חלק מהאנרגיה הזאת יוצא דרך הכוס ודרך פני הנוזל, והאנרגיה שבדרך החוצה היא חום. מרגע שהגיעה לאוויר החדר היא שוב אנרגיה פנימית, עכשיו של האוויר.",
    },
    {
      en: "There is a second way to change the internal energy of a body, which is to do [[term:work|work]] on it: push it, rub it, stir it, squeeze it. The figure shows a cup of water that receives energy both ways at once. A heater underneath gives it heat, and a stirrer does work on it.",
      he: "יש דרך שנייה לשנות את האנרגיה הפנימית של גוף, והיא לעשות עליו [[term:work|עבודה]]: לדחוף אותו, לשפשף, לבחוש, לדחוס. באיור כוס מים שמקבלת אנרגיה בשתי הדרכים בבת אחת. גוף חימום מתחתיה נותן לה חום, ובוחש עושה עליה עבודה.",
    },
    {
      scene: "HeatOrWorkScene",
      caption: {
        en: "One cup of water, warmed by heat and by work. The heater passes heat into the water; the stirrer does work on it. The graph stacks the two amounts, and the thermometer follows their sum. A cup of 250 g, perfectly insulated.",
        he: "כוס מים אחת, שמתחממת בחום ובעבודה. גוף החימום מעביר חום אל המים; הבוחש עושה עליהם עבודה. הגרף עורם את שתי הכמויות זו על זו, ומד־החום הולך אחרי הסכום. כוס של ⁦250 g⁩, מבודדת לחלוטין.",
      },
    },
    {
      en: "Set the heater to 100 W for five minutes, and then the stirrer instead. Each time the water takes in 30 kJ and ends at 48.7 °C. Afterwards nothing about the water records which way the energy came in. That is the reason physics refuses to say that a body has heat: only the total, the internal energy, belongs to the body.",
      he: "כוונו את גוף החימום ל־⁦100 W⁩ לחמש דקות, ואחר כך את הבוחש במקומו. בכל פעם המים מקבלים ⁦30 kJ⁩ ומגיעים ל־⁦48.7 °C⁩. אחר כך שום דבר במים אינו מגלה באיזו דרך נכנסה האנרגיה. זו הסיבה שהפיזיקה מסרבת לומר שיש לגוף חום: רק הסך הכול, האנרגיה הפנימית, שייך לגוף.",
    },
  ],
  sections: [
    {
      title: { en: "Heat is not temperature", he: "חום אינו טמפרטורה" },
      blocks: [
        {
          en: "[[term:temperature|Temperature]] says how hot a body is. Heat says how much energy has moved. A spark from a grinding wheel is far hotter than a bath, yet it can land on your hand without harm, because it has very little energy to give. The bath is only at 40 °C, but warming its 150 litres from 15 °C took about 16 million joules.",
          he: "[[term:temperature|טמפרטורה]] אומרת כמה חם הגוף. חום אומר כמה אנרגיה עברה. ניצוץ מאבן משחזת חם הרבה יותר מאמבטיה, ובכל זאת הוא יכול לנחות על היד בלי להזיק, כי יש לו מעט מאוד אנרגיה לתת. האמבטיה היא רק ב־⁦40 °C⁩, אבל כדי לחמם את 150 הליטרים שלה מ־⁦15 °C⁩ נדרשו כ־16 מיליון ג׳אול.",
        },
        {
          en: "Temperature decides the direction. Put two bodies in contact and heat flows from the one at the higher temperature to the one at the lower, whatever their sizes, until the two temperatures are equal. They are then in [[term:thermal-equilibrium|thermal equilibrium]] and the flow stops. It is the temperatures that become equal, not the energies.",
          he: "הטמפרטורה קובעת את הכיוון. הצמידו שני גופים, וחום זורם מהגוף שהטמפרטורה שלו גבוהה יותר אל זה שהטמפרטורה שלו נמוכה יותר, בלי קשר לגודלם, עד ששתי הטמפרטורות שוות. אז הם ב[[term:thermal-equilibrium|שיווי משקל תרמי]] והזרימה נפסקת. מה שמשתווה הוא הטמפרטורות, לא האנרגיות.",
        },
        {
          scene: "ThermalEquilibriumScene",
          caption: {
            en: "Two blocks in contact: heat flows until the temperatures agree. Block A starts hot and block B cold. The graph shows both temperatures against time. Give B a larger heat capacity and the common temperature ends nearer to where B began.",
            he: "שני גושים במגע: חום זורם עד שהטמפרטורות משתוות. גוש A מתחיל חם וגוש B מתחיל קר. הגרף מראה את שתי הטמפרטורות לאורך הזמן. תנו ל־B קיבול חום גדול יותר, והטמפרטורה המשותפת תהיה קרובה יותר לנקודה שבה התחיל B.",
          },
        },
        {
          en: "How far each temperature moves depends on the [[term:specific-heat-capacity|heat capacity]] of the body. The same heat that cools a small block by 30 degrees may warm a large one by 3. What one loses the other gains, as long as nothing else takes part. The topic page [[/thermodynamics/what-is-temperature|what temperature is]] takes this distinction apart.",
          he: "כמה תזוז כל טמפרטורה תלוי ב[[term:specific-heat-capacity|קיבול החום]] של הגוף. אותו חום שמקרר גוש קטן ב־30 מעלות עשוי לחמם גוש גדול ב־3. מה שהאחד מאבד השני מקבל, כל עוד שום דבר אחר אינו משתתף. עמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]] מפרק את ההבחנה הזאת.",
        },
      ],
    },
    {
      title: { en: "Why a body does not contain heat", he: "למה גוף אינו מכיל חום" },
      blocks: [
        {
          en: "Everyday speech treats heat as a thing in the body: the stone holds the heat of the day, the coat keeps the heat in. For a long time science spoke the same way. The [[term:caloric-theory|caloric theory]] held that heat was a weightless fluid, and that a hot body simply had more of it.",
          he: "בלשון היומיום החום הוא דבר שנמצא בתוך הגוף: האבן שומרת את חום היום, המעיל שומר את החום בפנים. זמן רב גם המדע דיבר כך. לפי [[term:caloric-theory|תאוריית הקלוריק]] החום הוא נוזל חסר משקל, ובגוף חם פשוט יש ממנו יותר.",
        },
        {
          en: "The trouble is that motion alone can warm a body. In 1798 [[person:count-rumford|Count Rumford]] boiled 18.77 pounds of water with the friction of a blunt borer turning in a brass cylinder, and the supply showed no sign of running out. If heat were a quantity stored in bodies, you could say how much a body has. But the same body can be brought to the same state with much heat and little work, or with no heat at all, so the question has no answer.",
          he: "הקושי הוא שתנועה לבדה יכולה לחמם גוף. ב־1798 הרתיח [[person:count-rumford|הרוזן רמפורד]] 18.77 ליברות מים בחיכוך של מקדח קהה שהסתובב בתוך גליל פליז, ולא נראה שום סימן שהאספקה עומדת להיגמר. אילו היה החום כמות שאגורה בגופים, אפשר היה לומר כמה ממנו יש לגוף. אבל אפשר להביא אותו גוף לאותו מצב בהרבה חום ומעט עבודה, או בלי חום כלל, ולכן לשאלה אין תשובה.",
        },
        {
          en: "What a body does have is internal energy $U$. Heat $Q$ and work $W$ are the two ways of changing it, and the [[term:first-law-of-thermodynamics|first law of thermodynamics]] is the bookkeeping: $\\Delta U = Q - W$, where $Q$ is the heat that comes in and $W$ the work the body does on its surroundings. Heat and work exist only while the change is happening. Rain and a river can both fill a lake, but the lake afterwards contains water, not so much rain and so much river.",
          he: "מה שכן יש לגוף הוא אנרגיה פנימית $U$. חום $Q$ ועבודה $W$ הם שתי הדרכים לשנות אותה, ו[[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]] הוא הנהלת החשבונות: $\\Delta U = Q - W$, כאשר $Q$ הוא החום שנכנס ו־$W$ היא העבודה שהגוף עושה על סביבתו. חום ועבודה קיימים רק בזמן שהשינוי מתרחש. גשם ונהר יכולים שניהם למלא אגם, אבל אחר כך יש באגם מים, ולא כמות כזאת של גשם וכמות כזאת של נהר.",
        },
      ],
    },
    {
      title: { en: "How heat is measured", he: "איך מודדים חום" },
      blocks: [
        {
          en: "Nobody measures heat directly. A thermometer shows what the heat did, and the amount is worked out from that. To warm 1 g of water by 1 °C takes 4.186 J, so a kettle that brings 250 g of water from 20 °C to 100 °C has passed on $250 \\times 80 \\times 4.186$ J, which is 83.7 kJ. The older unit, the [[term:calorie|calorie]], was defined as exactly that heat for one gram and one degree.",
          he: "איש אינו מודד חום ישירות. מד־חום מראה מה החום עשה, ומזה מחשבים את הכמות. כדי לחמם ⁦1 g⁩ של מים ב־⁦1 °C⁩ נדרשים ⁦4.186 J⁩, ולכן קומקום שמביא ⁦250 g⁩ של מים מ־⁦20 °C⁩ ל־⁦100 °C⁩ העביר להם $250 \\times 80 \\times 4.186$ ג׳אול, שהם ⁦83.7 kJ⁩. היחידה הישנה יותר, [[term:calorie|הקלוריה]], הוגדרה בדיוק כחום הזה, לגרם אחד ולמעלה אחת.",
        },
        {
          en: "Other substances need less. A gram of copper takes 0.385 J for each degree and a gram of lead 0.130 J. This is the idea of specific heat capacity, and measuring heat with it is called [[term:calorimetry|calorimetry]].",
          he: "חומרים אחרים צריכים פחות. לגרם נחושת דרושים ⁦0.385 J⁩ לכל מעלה, ולגרם עופרת ⁦0.130 J⁩. זהו הרעיון של קיבול חום סגולי, ומדידת חום בעזרתו נקראת [[term:calorimetry|קלורימטריה]].",
        },
        {
          en: "Heat does not always raise the temperature. Ice at 0 °C takes in 334 J for every gram while it melts and stays at 0 °C until the last piece is gone. Boiling water takes 2260 J for every gram that turns to steam, at a steady 100 °C. This is [[term:latent-heat|latent heat]]: the energy goes into loosening or separating the molecules, not into making them move faster.",
          he: "חום אינו מעלה תמיד את הטמפרטורה. קרח ב־⁦0 °C⁩ מקבל ⁦334 J⁩ לכל גרם בזמן שהוא נמס, ונשאר ב־⁦0 °C⁩ עד שהחתיכה האחרונה נעלמת. מים רותחים מקבלים ⁦2260 J⁩ לכל גרם שהופך לקיטור, בטמפרטורה קבועה של ⁦100 °C⁩. זהו [[term:latent-heat|חום כמוס]]: האנרגיה הולכת להרפיה או להפרדה של המולקולות, ולא להאצה שלהן.",
        },
      ],
    },
    {
      title: { en: "Three ways across", he: "שלוש דרכים לעבור" },
      blocks: [
        {
          en: "Heat crosses from hot to cold in three ways. In [[term:thermal-conduction|conduction]] it passes through matter that stays in place, molecule jostling molecule, as along a spoon standing in soup. In [[term:convection|convection]] a warm fluid carries its energy with it as it moves, as the air does above a radiator. In [[term:thermal-radiation|thermal radiation]] it crosses as electromagnetic waves and needs no matter at all, which is how the Sun warms the Earth. The page on [[/thermodynamics/how-heat-travels|how heat travels]] works out all three.",
          he: "חום עובר מחם לקר בשלוש דרכים. ב[[term:thermal-conduction|הולכה]] הוא עובר דרך חומר שנשאר במקומו, מולקולה דוחפת מולקולה, כמו לאורך כף שעומדת במרק. ב[[term:convection|הסעה]] זורם חם נושא איתו את האנרגיה שלו בתנועתו, כמו האוויר שמעל רדיאטור. ב[[term:thermal-radiation|קרינת חום]] הוא עובר כגלים אלקטרומגנטיים ואינו צריך חומר כלל, וכך השמש מחממת את כדור הארץ. העמוד [[/thermodynamics/how-heat-travels|איך חום עובר ממקום למקום]] מחשב את שלושתן.",
        },
        {
          en: "All three obey the same rule of direction. Left alone, heat goes from the higher temperature to the lower. To move it the other way, as a refrigerator does, work has to be supplied. That one-way habit is the subject of the [[term:second-law-of-thermodynamics|second law of thermodynamics]].",
          he: "שלושתן מצייתות לאותו כלל של כיוון. כשאין התערבות, חום עובר מהטמפרטורה הגבוהה לנמוכה. כדי להעביר אותו בכיוון ההפוך, כמו במקרר, צריך להשקיע עבודה. החד־כיווניות הזאת היא הנושא של [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]].",
        },
      ],
    },
    {
      title: { en: "Motion, fluid, then energy in transit", he: "תנועה, נוזל, ולבסוף אנרגיה במעבר" },
      blocks: [
        {
          en: "The idea that heat is motion of the small parts of bodies is old. Francis Bacon wrote in 1620 that the very essence of heat is motion and nothing else, and John Locke that what in our sensation is heat, in the object is nothing but motion. These writers did not yet separate heat from temperature. That step was taken in the middle of the 18th century, above all by [[person:joseph-black|Joseph Black]] in Glasgow, who found around 1760 that equal amounts of heat change the temperatures of different substances by different amounts.",
          he: "הרעיון שחום הוא תנועה של החלקים הקטנים של הגופים הוא ישן. פרנסיס בייקון כתב ב־1620 שעצם מהותו של החום היא תנועה ותו לא, וג׳ון לוק כתב שמה שבתחושה שלנו הוא חום, בגוף עצמו אינו אלא תנועה. הכותבים האלה עוד לא הבחינו בין חום לטמפרטורה. הצעד הזה נעשה באמצע המאה ה־18, בעיקר בידי [[person:joseph-black|ג׳וזף בלק]] בגלזגו, שמצא בסביבות 1760 שכמויות שוות של חום משנות את הטמפרטורה של חומרים שונים במידות שונות.",
        },
        {
          en: "Black's careful measurements suited a different picture, heat as a conserved fluid, and that picture ruled until the 1840s. Then [[person:julius-von-mayer|Julius von Mayer]] and [[person:james-prescott-joule|James Joule]] showed that a fixed amount of work always yields the same amount of heat, the [[term:mechanical-equivalent-of-heat|mechanical equivalent of heat]]. In 1850 [[person:rudolf-clausius|Rudolf Clausius]] gave up the conservation of heat and put the conservation of energy in its place. The story is told on the topic page [[/thermodynamics/heat-and-the-caloric-theory|heat and the caloric theory]].",
          he: "המדידות הקפדניות של בלק התאימו לתמונה אחרת, חום כנוזל שנשמר, והתמונה הזאת שלטה עד שנות ה־40 של המאה ה־19. אז הראו [[person:julius-von-mayer|יוליוס פון מאייר]] ו[[person:james-prescott-joule|ג׳יימס ג׳ול]] שכמות קבועה של עבודה נותנת תמיד אותה כמות של חום, [[term:mechanical-equivalent-of-heat|השקול המכני של החום]]. ב־1850 ויתר [[person:rudolf-clausius|רודולף קלאוזיוס]] על שימור החום והציב במקומו את שימור האנרגיה. הסיפור מסופר בעמוד הנושא [[/thermodynamics/heat-and-the-caloric-theory|חום ותאוריית הקלוריק]].",
        },
        {
          en: "The strict modern wording came later. [[person:james-clerk-maxwell|James Clerk Maxwell]] insisted in his *Theory of Heat* of 1871 that heat cannot be treated as a substance, because it can be turned into something that is not one, namely work. In 1909 the mathematician Constantin Carathéodory showed how to define heat without mentioning hot or cold at all: it is whatever change in a body's internal energy is not accounted for by work.",
          he: "הניסוח המודרני המדויק בא מאוחר יותר. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] עמד על כך בספרו *Theory of Heat* מ־1871 שאי אפשר להתייחס לחום כאל חומר, כי אפשר להפוך אותו למשהו שאינו חומר, כלומר לעבודה. ב־1909 הראה המתמטיקאי קונסטנטין קרתאודורי איך להגדיר חום בלי להזכיר כלל חם או קר: הוא כל שינוי באנרגיה הפנימית של גוף שהעבודה אינה מסבירה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,c\\,\\Delta T",
      text: {
        en: "Heat that changes the temperature of a mass m by ΔT. The specific heat capacity c is 4186 J/(kg·K) for water and about a tenth of that for most metals.",
        he: "חום שמשנה ב־ΔT את הטמפרטורה של מסה m. קיבול החום הסגולי c הוא ⁦4186 J/(kg·K)⁩ במים, ובערך עשירית מזה ברוב המתכות.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "Q = m\\,L",
      text: {
        en: "Heat that melts or boils a mass m without changing its temperature. For water L is 334 kJ/kg at melting and 2260 kJ/kg at boiling.",
        he: "חום שמתיך או מרתיח מסה m בלי לשנות את הטמפרטורה שלה. במים L הוא ⁦334 kJ/kg⁩ בהתכה ו־⁦2260 kJ/kg⁩ ברתיחה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "The first law. The internal energy U of a body rises by the heat Q that comes in and falls by the work W the body does. Chemistry books often count W as work done on the body and write a plus sign.",
        he: "החוק הראשון. האנרגיה הפנימית U של גוף עולה בחום Q שנכנס ויורדת בעבודה W שהגוף עושה. בספרי כימיה W היא לעתים קרובות העבודה שנעשית על הגוף, ואז כותבים סימן פלוס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\Delta T = \\frac{W}{m\\,c}",
      text: {
        en: "Work W turned into internal energy by friction or stirring warms a body exactly as the same amount of heat would.",
        he: "עבודה W שהופכת לאנרגיה פנימית בחיכוך או בבחישה מחממת גוף בדיוק כמו אותה כמות של חום.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "P = \\frac{Q}{t}",
      text: {
        en: "Rate of heating: heat passed in each second, in watts. A person at rest gives off roughly 60 W.",
        he: "קצב החימום: החום שעובר בכל שנייה, בוואט. אדם במנוחה פולט בערך ⁦60 W⁩.",
      },
    },
  ],
  table: {
    title: { en: "How much heat everyday things take or give", he: "כמה חום דברים יומיומיים מקבלים או נותנים" },
    intro: {
      en: "Worked out from the specific heat of water, 4186 J/(kg·K), and its latent heats, 334 and 2260 kJ/kg. The last three rows are round figures.",
      he: "מחושב מהחום הסגולי של מים, ⁦4186 J/(kg·K)⁩, ומהחומים הכמוסים שלהם, 334 ו־⁦2260 kJ/kg⁩. שלוש השורות האחרונות הן מספרים עגולים.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Heat", he: "חום" },
      { en: "In kilocalories", he: "בקילו־קלוריות" },
    ],
    rows: [
      [{ en: "Warm 1 g of water by 1 °C", he: "לחמם ⁦1 g⁩ של מים ב־⁦1 °C⁩" }, "4.186 J", "0.001 kcal"],
      [{ en: "Bring a cup of water (250 g) from 20 °C to the boil", he: "להביא כוס מים (⁦250 g⁩) מ־⁦20 °C⁩ לרתיחה" }, "83.7 kJ", "20 kcal"],
      [{ en: "Melt 1 kg of ice at 0 °C", he: "להתיך ⁦1 kg⁩ של קרח ב־⁦0 °C⁩" }, "334 kJ", "80 kcal"],
      [{ en: "Bring 1 litre of water from 20 °C to the boil", he: "להביא ⁦1⁩ ליטר מים מ־⁦20 °C⁩ לרתיחה" }, "335 kJ", "80 kcal"],
      [{ en: "Boil away 1 kg of water at 100 °C", he: "לאדות ברתיחה ⁦1 kg⁩ של מים ב־⁦100 °C⁩" }, "2260 kJ", "540 kcal"],
      [{ en: "Warm a bath of 150 litres from 15 °C to 40 °C", he: "לחמם אמבטיה של 150 ליטר מ־⁦15 °C⁩ ל־⁦40 °C⁩" }, "15.7 MJ", "3750 kcal"],
      [{ en: "Given off by a person at rest in a day", he: "מה שאדם במנוחה פולט ביממה" }, { en: "About 5 MJ", he: "כ־⁦5 MJ⁩" }, { en: "About 1200 kcal", he: "כ־⁦1200 kcal⁩" }],
      [{ en: "Released by burning 1 g of fat", he: "מה שמשתחרר בשרפה של ⁦1 g⁩ שומן" }, { en: "About 37 kJ", he: "כ־⁦37 kJ⁩" }, { en: "About 9 kcal", he: "כ־⁦9 kcal⁩" }],
      [
        { en: "Sunlight on 1 m² above the atmosphere, each second", he: "אור השמש על ⁦1 m²⁩ מעל האטמוספרה, בכל שנייה" },
        { en: "About 1.4 kJ", he: "כ־⁦1.4 kJ⁩" },
        { en: "About 0.33 kcal", he: "כ־⁦0.33 kcal⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1620",
      title: { en: "Heat as motion", he: "חום כתנועה" },
      text: {
        en: "Francis Bacon writes that the very essence of heat is motion of the small particles of a body. Heat and temperature are not yet told apart.",
        he: "פרנסיס בייקון כותב שעצם מהותו של החום היא תנועה של החלקיקים הקטנים של הגוף. עדיין אין הבחנה בין חום לטמפרטורה.",
      },
    },
    {
      year: { en: "About 1760", he: "בסביבות 1760" },
      title: { en: "Heat is not temperature", he: "חום אינו טמפרטורה" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] finds that equal amounts of heat warm different substances by different numbers of degrees, and separates the quantity of heat from its intensity.",
        he: "[[person:joseph-black|ג׳וזף בלק]] מוצא שכמויות שוות של חום מחממות חומרים שונים במספר שונה של מעלות, ומפריד בין כמות החום לעוצמתו.",
      },
    },
    {
      year: "1783–1789",
      title: { en: "Heat as a fluid", he: "חום כנוזל" },
      text: {
        en: "Antoine Lavoisier describes heat as a subtle fluid, named caloric in 1787, and makes the idea widely known through his textbook of 1789.",
        he: "אנטואן לבואזיה מתאר את החום כנוזל דק, שקיבל את השם קלוריק ב־1787, ומפיץ את הרעיון בספר הלימוד שלו מ־1789.",
      },
    },
    {
      year: "1798",
      title: { en: "Heat without limit", he: "חום בלי גבול" },
      text: {
        en: "[[person:count-rumford|Count Rumford]] boils water by friction alone and argues that what can be supplied without limit cannot be a substance.",
        he: "[[person:count-rumford|הרוזן רמפורד]] מרתיח מים בחיכוך בלבד, וטוען שמה שאפשר לספק בלי גבול אינו יכול להיות חומר.",
      },
    },
    {
      year: "1842–1850",
      title: { en: "A fixed price in work", he: "מחיר קבוע בעבודה" },
      text: {
        en: "[[person:julius-von-mayer|Mayer]] works out, and [[person:james-prescott-joule|Joule]] measures, how much work makes a unit of heat. Joule's result of 1850 is within 1% of today's value.",
        he: "[[person:julius-von-mayer|מאייר]] מחשב, ו[[person:james-prescott-joule|ג׳ול]] מודד, כמה עבודה נותנת יחידה של חום. התוצאה של ג׳ול מ־1850 קרובה לערך של היום עד כדי 1%.",
      },
    },
    {
      year: "1850",
      title: { en: "Energy is conserved, heat is not", he: "האנרגיה נשמרת, החום לא" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] drops the conservation of heat and builds the theory on the conservation of energy. The symbol Q for an amount of heat comes from him.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מוותר על שימור החום ובונה את התאוריה על שימור האנרגיה. הסימן Q לכמות חום בא ממנו.",
      },
    },
    {
      year: "1871",
      title: { en: "Not a substance", he: "לא חומר" },
      text: {
        en: "[[person:james-clerk-maxwell|Maxwell]]'s *Theory of Heat* states that heat is a measurable quantity that passes from body to body and is one of the forms of energy.",
        he: "הספר *Theory of Heat* של [[person:james-clerk-maxwell|מקסוול]] קובע שחום הוא גודל מדיד שעובר מגוף לגוף, ושהוא אחת הצורות של האנרגיה.",
      },
    },
    {
      year: "1909",
      title: { en: "Heat defined through work", he: "חום מוגדר בעזרת עבודה" },
      text: {
        en: "Constantin Carathéodory defines heat as the change of internal energy that work does not account for.",
        he: "קונסטנטין קרתאודורי מגדיר חום כשינוי באנרגיה הפנימית שהעבודה אינה מסבירה.",
      },
    },
    {
      year: "1948",
      title: { en: "One unit", he: "יחידה אחת" },
      text: {
        en: "The General Conference on Weights and Measures makes the [[term:joule|joule]] the unit of quantity of heat, and asks that calorimetric results be given in joules.",
        he: "הוועידה הכללית למידות ולמשקלות קובעת את [[term:joule|הג׳אול]] כיחידה של כמות חום, ומבקשת שתוצאות קלורימטריות יימסרו בג׳אול.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is heat in simple words?", he: "מהו חום במילים פשוטות?" },
      answer: {
        en: "Energy moving from something hotter to something colder. When the two reach the same temperature the movement stops.",
        he: "אנרגיה שעוברת מדבר חם יותר לדבר קר יותר. כששניהם מגיעים לאותה טמפרטורה, המעבר נפסק.",
      },
    },
    {
      question: { en: "What is the difference between heat and temperature?", he: "מה ההבדל בין חום לטמפרטורה?" },
      answer: {
        en: "Temperature tells how hot a body is and is measured in degrees or kelvin. Heat is an amount of energy that has passed between bodies and is measured in joules. A lit match is hotter than a warm bath, but the bath took far more heat to warm.",
        he: "טמפרטורה אומרת כמה חם הגוף, ומודדים אותה במעלות או בקלווין. חום הוא כמות של אנרגיה שעברה בין גופים, ומודדים אותו בג׳אול. גפרור בוער חם יותר מאמבטיה חמה, אבל כדי לחמם את האמבטיה נדרש הרבה יותר חום.",
      },
    },
    {
      question: { en: "Is heat a form of energy?", he: "האם חום הוא צורה של אנרגיה?" },
      answer: {
        en: "It is energy being transferred, in the same sense that work is. The energy a hot body holds is called internal energy; heat is the part of it that crosses to a colder body.",
        he: "הוא אנרגיה שמועברת, באותו מובן שבו גם עבודה היא כזאת. האנרגיה שיש לגוף חם נקראת אנרגיה פנימית; חום הוא החלק ממנה שעובר לגוף קר יותר.",
      },
    },
    {
      question: { en: "What is heat measured in?", he: "באילו יחידות מודדים חום?" },
      answer: {
        en: "In joules. Older units are still met: one [[term:calorie|calorie]] is about 4.19 J, the Calorie of food labels is 1000 of those, and one British thermal unit is about 1055 J.",
        he: "בג׳אול. עדיין פוגשים יחידות ישנות יותר: [[term:calorie|קלוריה]] אחת היא בערך ⁦4.19 J⁩, הקלוריה של תוויות המזון היא 1000 כאלה, ויחידת חום בריטית (BTU) אחת היא בערך ⁦1055 J⁩.",
      },
    },
    {
      question: { en: "Does cold flow into a warm room when a window is open?", he: "האם קור נכנס לחדר חם כשפותחים חלון?" },
      answer: {
        en: "No. There is no flow of cold. Heat leaves the warm room for the colder air outside, and cold air may come in and be warmed, which takes heat from everything else in the room.",
        he: "לא. אין זרימה של קור. חום יוצא מהחדר החם אל האוויר הקר יותר שבחוץ, ואוויר קר יכול להיכנס ולהתחמם, וזה לוקח חום מכל מה שבחדר.",
      },
    },
  ],
  related: [
    "temperature",
    "internal-energy",
    "work",
    "first-law-of-thermodynamics",
    "specific-heat-capacity",
    "latent-heat",
    "thermal-equilibrium",
    "caloric-theory",
    "mechanical-equivalent-of-heat",
    "joule",
    "calorie",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Heat",
      label: {
        en: "Heat: the definition in thermodynamics, and Bacon, Locke, Black, Clausius, Maxwell and Carathéodory on it",
        he: "חום: ההגדרה בתרמודינמיקה, ומה אמרו עליו בייקון, לוק, בלק, קלאוזיוס, מקסוול וקרתאודורי",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.av8n.com/physics/refs/rumford-1798.html",
      label: { en: "Count Rumford, An Inquiry concerning the Source of the Heat which is excited by Friction (1798)", he: "הרוזן רמפורד, An Inquiry concerning the Source of the Heat which is excited by Friction ‏(1798)" },
      publisher: "av8n.com",
    },
    {
      url: "https://www.jstor.org/stable/108427",
      label: { en: "James Prescott Joule, On the Mechanical Equivalent of Heat, Philosophical Transactions 140 (1850)", he: "ג׳יימס פרסקוט ג׳ול, On the Mechanical Equivalent of Heat, Philosophical Transactions 140 ‏(1850)" },
      publisher: "Royal Society, via JSTOR",
    },
    {
      url: "https://en.wikipedia.org/wiki/Caloric_theory",
      label: { en: "The caloric theory: Lavoisier's fluid of heat and how Clausius replaced it", he: "תאוריית הקלוריק: נוזל החום של לבואזיה, ואיך החליף אותו קלאוזיוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/9-1948/resolution-3",
      label: { en: "The decision of 1948 that made the joule the unit of quantity of heat", he: "ההחלטה מ־1948 שקבעה את הג׳אול כיחידה של כמות חום" },
      publisher: "BIPM",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9",
      label: { en: "Calories and British thermal units in joules (SP 811, Appendix B.9)", he: "קלוריות ויחידות חום בריטיות בג׳אול (SP 811, נספח B.9)" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Food_energy",
      label: { en: "Energy released by fat, carbohydrate and protein", he: "האנרגיה שמשתחררת משומן, מפחמימות ומחלבון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule",
      label: { en: "Everyday amounts of energy in joules, among them the heat a person gives off", he: "כמויות אנרגיה יומיומיות בג׳אול, ובהן החום שאדם פולט" },
      publisher: "Wikipedia",
    },
  ],
};
