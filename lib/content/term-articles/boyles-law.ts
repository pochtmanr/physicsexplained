import type { TermArticle } from "./types";

export const boylesLaw: TermArticle = {
  seo: {
    title: { en: "Boyle's Law: Definition, Formula and Everyday Examples", he: "חוק בויל: הגדרה, נוסחה ודוגמאות מחיי היומיום" },
    description: { en: "Boyle's law: at a fixed temperature, halving the volume of a gas doubles its pressure. The formula, Boyle's own data, and what it means for a diver.", he: "חוק בויל: בטמפרטורה קבועה, חצי מהנפח פירושו פי שניים לחץ. הנוסחה, המדידות של בויל עצמו, ומה החוק אומר לצוללנים." },
  },
  definition: [
    { en: "Boyle's law says that the pressure of a fixed amount of gas is inversely proportional to its volume, as long as the temperature does not change. Squeeze a gas into half the space and its pressure doubles. Give it three times the space and the pressure falls to a third. The product of the two, $PV$, stays the same.", he: "חוק בויל אומר שהלחץ של כמות קבועה של גז נמצא ביחס הפוך לנפח שלה, כל עוד הטמפרטורה לא משתנה. דחסו גז לחצי מהמקום, והלחץ שלו מוכפל. תנו לו פי שלושה מקום, והלחץ יורד לשליש. המכפלה של השניים, $PV$, נשארת אותו דבר." },
    { en: "You can feel it with a syringe. Pull the plunger back to 20 millilitres, close the tip with a finger, and push. At 10 millilitres the air inside presses twice as hard as the air of the room, and at 5 millilitres four times as hard. Let go and the plunger comes back out.", he: "אפשר להרגיש את זה במזרק. משכו את הבוכנה עד 20 מיליליטר, סתמו את הפתח באצבע ולחצו. ב־10 מיליליטר האוויר שבפנים לוחץ פי שניים מאוויר החדר, וב־5 מיליליטר פי ארבעה. הרפו, והבוכנה חוזרת החוצה." },
    { en: "The law has two conditions: no gas may get in or out, and the [[term:temperature|temperature]] must stay the same. A gas squeezed fast grows hot, and its pressure then rises by more than the law says.", he: "לחוק יש שני תנאים: אסור שגז ייכנס או ייצא, ו[[term:temperature|הטמפרטורה]] חייבת להישאר קבועה. גז שדוחסים מהר מתחמם, ואז הלחץ שלו עולה יותר ממה שהחוק אומר." },
    {
      scene: "BoyleTubeScene",
      caption: { en: "Robert Boyle's readings of 1662, step by step. Mercury poured into the open arm of a bent tube squeezes the air sealed in the short one. Plotted against one over the volume, his pressures fall on a straight line that aims at zero. That is what inversely proportional looks like on a graph. Heights are in inches of mercury.", he: "הקריאות של רוברט בויל מ־1662, צעד אחר צעד. כספית שנמזגת לזרוע הפתוחה של צינור כפוף דוחסת את האוויר הסגור בזרוע הקצרה. כשמציירים את הלחצים שלו מול אחד חלקי הנפח, הם שוכבים על קו ישר שמכוון אל האפס. כך נראה יחס הפוך בגרף. הגבהים נתונים באינץ׳ של כספית." },
    },
    { en: "These are the numbers behind the law. [[person:robert-boyle|Robert Boyle]] printed 25 readings, from 12 inches of trapped air down to 3. A quarter of the space went with four times the pressure, and no reading is more than 1.2% off.", he: "אלה המספרים שמאחורי החוק. [[person:robert-boyle|רוברט בויל]] הדפיס 25 קריאות, מ־12 אינץ׳ של אוויר כלוא ועד 3. ברבע מהמקום הלחץ היה גדול פי ארבעה, ואף קריאה לא סוטה ביותר מ־1.2%." },
  ],
  sections: [
    {
      title: { en: "Boyle's law under water", he: "חוק בויל מתחת למים" },
      blocks: [
        { en: "The sea is the best place to meet the law. Every ten metres of depth add almost one more atmosphere of pressure, so a soft bag of air that is closed at the surface has half its volume at 10 metres, a third at 20 and a quarter at 30.", he: "הים הוא המקום הטוב ביותר לפגוש את החוק. כל עשרה מטרים של עומק מוסיפים כמעט עוד אטמוספרה אחת של לחץ. לכן לשקית רכה של אוויר שנסגרה על פני המים יש חצי מהנפח בעומק 10 מטרים, שליש בעומק 20 ורבע בעומק 30." },
        {
          scene: "BagAtDepthScene",
          caption: { en: "A closed bag of air shrinks on the way down and swells on the way up. Bag and graph share the depth scale. The first ten metres change the volume most. Fill the bag at 30 metres and raise it, and one litre becomes almost four.", he: "שקית אוויר סגורה מתכווצת בירידה ומתנפחת בעלייה. לשקית ולגרף יש סולם עומק משותף. עשרת המטרים הראשונים משנים את הנפח יותר מכול. מלאו את השקית בעומק 30 מטרים והעלו אותה, וליטר אחד נעשה כמעט ארבעה." },
        },
        { en: "Read the graph upwards and it turns into a safety rule. A diver breathes air at the pressure of the water around. Someone who fills the lungs at 10 metres and rises to the surface holding that breath carries air that wants to take twice the room, and lungs can tear. That is why divers are taught never to hold their breath on the way up. A person who dives on a single breath from the surface does not have this problem: the air shrinks and then returns to the volume it had.", he: "קראו את הגרף מלמטה למעלה, והוא הופך לכלל בטיחות. צוללן נושם אוויר בלחץ של המים שסביבו. מי שממלא את הריאות בעומק 10 מטרים ועולה אל פני המים בלי לנשוף נושא אוויר שרוצה לתפוס פי שניים מקום, והריאות עלולות להיקרע. לכן מלמדים צוללנים לא לעצור את הנשימה אף פעם בדרך למעלה. למי שצולל בנשימה אחת שלקח על פני המים אין הבעיה הזאת: האוויר מתכווץ, ואחר כך חוזר לנפח שהיה לו." },
        { en: "The same law works in the chest with every breath. The muscles make the chest a little larger, the pressure in the lungs drops slightly below that of the room, and air flows in.", he: "אותו חוק פועל בחזה בכל נשימה. השרירים מגדילים מעט את בית החזה, הלחץ בריאות יורד קצת מתחת ללחץ בחדר, ואוויר זורם פנימה." },
      ],
    },
    {
      title: { en: "Why it is true", he: "למה זה נכון" },
      blocks: [
        { en: "A gas presses on a wall because its molecules hit it. Put the same molecules into half the space, and there are twice as many in every cubic centimetre. At the same temperature they are just as fast as before, so each blow is as hard as it was, but twice as many land each second. Twice the blows make twice the [[term:pressure|pressure]].", he: "גז לוחץ על קיר כי המולקולות שלו פוגעות בו. הכניסו את אותן מולקולות לחצי מהמקום, ובכל סנטימטר מעוקב יהיו פי שניים מהן. באותה טמפרטורה הן מהירות בדיוק כמו קודם, ולכן כל מכה חזקה כפי שהייתה, אבל בכל שנייה נוחתות פי שניים מכות. פי שניים מכות הן פי שניים [[term:pressure|לחץ]]." },
        { en: "[[person:daniel-bernoulli|Daniel Bernoulli]] argued in this way in 1738. The page on [[/thermodynamics/pressure-from-molecular-collisions|pressure from molecular collisions]] carries it through. Boyle himself pictured the air as a crowd of tiny springs that push back when pressed.", he: "[[person:daniel-bernoulli|דניאל ברנולי]] טען כך ב־1738. העמוד על [[/thermodynamics/pressure-from-molecular-collisions|לחץ מהתנגשויות של מולקולות]] מפתח את הטיעון עד הסוף. בויל עצמו דמיין את האוויר כהמון קפיצים זעירים שדוחפים בחזרה כשלוחצים עליהם." },
      ],
    },
    {
      title: { en: "How to use it", he: "איך משתמשים בו" },
      blocks: [
        { en: "Write the law for two states of the same gas: $P_1V_1 = P_2V_2$. Any unit of pressure will do, and any unit of volume, as long as both sides use the same ones. The pressure must be absolute. A tyre gauge shows only the excess over the atmosphere, so add about 1 bar to its reading first.", he: "כתבו את החוק לשני מצבים של אותו גז: $P_1V_1 = P_2V_2$. כל יחידת לחץ מתאימה וכל יחידת נפח, כל עוד משתמשים באותן יחידות בשני האגפים. הלחץ חייב להיות מוחלט. מד לחץ של צמיגים מראה רק את העודף מעל האטמוספרה, ולכן הוסיפו קודם בערך ⁦1 bar⁩ לקריאה שלו." },
        { en: "Take a diver's bottle of 12 litres at 200 bar. Let out at 1 bar, the air would fill $12 \\times 200 = 2400$ litres by Boyle's law, a cube of air 1.3 metres wide. At a depth of 20 metres, where the pressure is three times higher, the same air fills only a third of that, and the bottle lasts a third as long.", he: "קחו מכל צלילה של 12 ליטר ב־⁦200 bar⁩. אילו שחררו את האוויר ללחץ של ⁦1 bar⁩, הוא היה ממלא לפי חוק בויל $12 \\times 200 = 2400$ ליטר, קובייה של אוויר ברוחב 1.3 מטר. בעומק 20 מטרים הלחץ גבוה פי שלושה, אותו אוויר ממלא רק שליש מזה, והמכל מספיק לשליש מהזמן." },
      ],
    },
    {
      title: { en: "Where it stops being true", he: "היכן הוא מפסיק להיות נכון" },
      blocks: [
        { en: "Boyle's law is one slice of the [[term:ideal-gas-law|ideal gas law]] and has the same limits. For a thin gas far from turning liquid it is excellent: nitrogen at 300 K, squeezed from 1 to 40 bar, takes only 0.3% less room than the law says. Carbon dioxide at the same temperature takes 23% less, because its molecules attract one another more strongly. Squeeze it a little further, to 67 bar, and it turns liquid.", he: "חוק בויל הוא פרוסה אחת של [[term:ideal-gas-law|חוק הגז האידאלי]], ויש לו אותם גבולות. בגז דליל שרחוק מלהפוך לנוזל הוא מצוין: חנקן ב־⁦300 K⁩ שנדחס מ־1 ל־⁦40 bar⁩ תופס רק 0.3% פחות מקום ממה שהחוק אומר. פחמן דו־חמצני באותה טמפרטורה תופס 23% פחות, כי המולקולות שלו מושכות זו את זו חזק יותר. דחסו אותו עוד קצת, עד ⁦67 bar⁩, והוא הופך לנוזל." },
        { en: "The other limit is time. To keep its temperature, a gas that is being squeezed must give off heat, and that needs a slow hand and walls that conduct. Then the change is an [[term:isothermal-process|isothermal process]]. In a quick stroke the heat stays inside, and the change is closer to an [[term:adiabatic-process|adiabatic]] one. A bicycle pump gets hot for this reason.", he: "הגבול האחר הוא הזמן. כדי לשמור על הטמפרטורה שלו, גז שנדחס חייב לפלוט חום, ולשם כך צריך יד איטית וקירות שמוליכים. אז השינוי הוא [[term:isothermal-process|תהליך איזותרמי]]. במהלך מהיר החום נשאר בפנים, והשינוי קרוב יותר לתהליך [[term:adiabatic-process|אדיאבטי]]. זאת הסיבה שמשאבת אופניים מתחממת." },
      ],
    },
  ],
  formulas: [
    {
      tex: "P_1V_1 = P_2V_2",
      text: { en: "Boyle's law for two states of the same gas at the same temperature. The pressures are absolute. Air of 1 bar pressed from 20 mL into 5 mL has 4 bar.", he: "חוק בויל לשני מצבים של אותו גז באותה טמפרטורה. הלחצים מוחלטים. לאוויר של ⁦1 bar⁩ שנדחס מ־⁦20 mL⁩ ל־⁦5 mL⁩ יש ⁦4 bar⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "P = \\frac{nRT}{V}",
      text: { en: "The same law from the ideal gas law. With the amount n and the temperature T fixed, everything on top is one constant.", he: "אותו חוק מתוך חוק הגז האידאלי. כשהכמות n והטמפרטורה T קבועות, כל מה שבמונה הוא קבוע אחד." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "P \\propto \\frac{1}{V}",
      text: { en: "The form for a graph: pressure against one over the volume is a straight line through zero.", he: "הצורה שמתאימה לגרף: לחץ מול אחד חלקי הנפח הוא קו ישר שעובר דרך האפס." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "V(d) = V_0\\,\\frac{P_0}{P_0 + \\rho g d}",
      text: { en: "A soft closed bag at depth d. P₀ is the pressure of the air above the sea, ρ the density of the water and V₀ the volume at the surface. With ρ = 1025 kg/m³ the volume halves in 10 metres.", he: "שקית רכה וסגורה בעומק d. ⁦P₀⁩ הוא לחץ האוויר שמעל הים, ρ צפיפות המים ו־⁦V₀⁩ הנפח על פני המים. עם ⁦ρ = 1025 kg/m³⁩ הנפח יורד לחצי בתוך 10 מטרים." },
    },
  ],
  table: {
    title: { en: "What becomes of one litre of air", he: "מה קורה לליטר אחד של אוויר" },
    intro: { en: "A soft closed bag is filled with one litre at sea level and taken elsewhere. The pressures at height are those of the standard atmosphere, and those under water are for sea water of 1025 kg/m³. The air is assumed to stay at the temperature it had, although high mountains and deep water are colder.", he: "ממלאים שקית רכה וסגורה בליטר אחד בגובה פני הים ולוקחים אותה למקום אחר. הלחצים בגובה הם של האטמוספרה התקנית, ואלה שמתחת למים הם למי ים בצפיפות ⁦1025 kg/m³⁩. ההנחה היא שהאוויר נשאר בטמפרטורה שהייתה לו, אף שבהרים גבוהים ובמים עמוקים קר יותר." },
    header: [{ en: "Where", he: "איפה" }, { en: "Pressure", he: "לחץ" }, { en: "Volume", he: "נפח" }],
    rows: [
      [{ en: "Airliner at 10,000 m, outside", he: "מחוץ למטוס נוסעים בגובה ⁦10,000 m⁩" }, "0.26 atm", "3.83 L"],
      [{ en: "Top of Everest, 8849 m", he: "פסגת האוורסט, ⁦8849 m⁩" }, "0.31 atm", "3.22 L"],
      [{ en: "Mountain village at 2000 m", he: "כפר הררי בגובה ⁦2000 m⁩" }, "0.79 atm", "1.27 L"],
      [{ en: "Sea level", he: "גובה פני הים" }, "1 atm", "1 L"],
      [{ en: "10 m under water", he: "⁦10 m⁩ מתחת למים" }, "1.99 atm", "0.50 L"],
      [{ en: "20 m", he: "⁦20 m⁩" }, "2.98 atm", "0.34 L"],
      [{ en: "30 m", he: "⁦30 m⁩" }, "3.98 atm", "0.25 L"],
      [{ en: "40 m", he: "⁦40 m⁩" }, "4.97 atm", "0.20 L"],
      [{ en: "100 m", he: "⁦100 m⁩" }, "10.9 atm", "0.09 L"],
    ],
  },
  timeline: [
    {
      year: "1661",
      title: { en: "A tube on a staircase", he: "צינור בחדר המדרגות" },
      text: { en: "In September [[person:robert-boyle|Robert Boyle]] shows the scientists who meet in London how air is squeezed by mercury in a bent glass tube.", he: "בספטמבר מראה [[person:robert-boyle|רוברט בויל]] לאנשי המדע שנפגשים בלונדון איך כספית דוחסת אוויר בצינור זכוכית כפוף." },
    },
    {
      year: "1662",
      title: { en: "The table is printed", he: "הטבלה נדפסת" },
      text: { en: "Boyle publishes 25 readings in a reply to Franciscus Linus, who doubted the strength of the air. He credits Richard Towneley with making sense of a companion experiment, in which air was stretched. Towneley and Henry Power had been working on the same question.", he: "בויל מפרסם 25 קריאות בתשובה לפרנסיס ליינוס, שפקפק בכוחו של האוויר. הוא מציין שריצ׳רד טאונלי הוא שמצא את ההיגיון בניסוי נלווה, שבו האוויר נמתח. טאונלי והנרי פאוור עבדו על אותה שאלה." },
    },
    {
      year: "1679",
      title: { en: "Mariotte's law", he: "חוק מריוט" },
      text: { en: "Edme Mariotte prints the same rule in France, in an essay on the nature of the air. In France it is still called Mariotte's law, and in some countries it has both names.", he: "אדם מריוט מדפיס את אותו כלל בצרפת, במאמר על טבעו של האוויר. בצרפת הוא נקרא עד היום חוק מריוט, ובכמה ארצות הוא נושא את שני השמות." },
    },
    {
      year: "1687",
      title: { en: "Newton tries springs", he: "ניוטון מנסה קפיצים" },
      text: { en: "In the *Principia* [[person:isaac-newton|Isaac Newton]] shows that particles at rest which repel each other by a certain rule would obey the same law. It was good mathematics, but not what a gas does.", he: "ב*פרינקיפיה* מראה [[person:isaac-newton|אייזק ניוטון]] שחלקיקים במנוחה, שדוחים זה את זה לפי כלל מסוים, היו מצייתים לאותו חוק. זו הייתה מתמטיקה טובה, אבל לא מה שגז עושה." },
    },
    {
      year: "1738",
      title: { en: "Molecules in motion", he: "מולקולות בתנועה" },
      text: { en: "[[person:daniel-bernoulli|Daniel Bernoulli]] derives the law from tiny particles that fly about and strike the walls. The idea is neglected for about a century.", he: "[[person:daniel-bernoulli|דניאל ברנולי]] גוזר את החוק מחלקיקים זעירים שמתעופפים ופוגעים בקירות. במשך כמאה שנה כמעט לא שמים לב לרעיון." },
    },
    {
      year: "1834",
      title: { en: "Part of a larger law", he: "חלק מחוק גדול יותר" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] joins it with the law of expansion by heat in one equation, the first form of the ideal gas law.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] מחבר אותו עם חוק ההתפשטות בחום למשוואה אחת, הצורה הראשונה של חוק הגז האידאלי." },
    },
  ],
  questions: [
    {
      question: { en: "What is Boyle's law in simple terms?", he: "מהו חוק בויל במילים פשוטות?" },
      answer: { en: "Squeeze a gas into a smaller space and it pushes back harder, in exact proportion: half the space, twice the pressure. This holds as long as no gas escapes and the temperature stays the same.", he: "דחסו גז למקום קטן יותר, והוא דוחף בחזרה חזק יותר, ביחס מדויק: חצי מהמקום, פי שניים לחץ. זה נכון כל עוד שום גז לא בורח והטמפרטורה נשארת אותו דבר." },
    },
    {
      question: { en: "What stays constant in Boyle's law?", he: "מה נשאר קבוע בחוק בויל?" },
      answer: { en: "The temperature and the amount of gas. The product of pressure and volume then stays constant too.", he: "הטמפרטורה וכמות הגז. אז גם המכפלה של הלחץ בנפח נשארת קבועה." },
    },
    {
      question: { en: "What is an everyday example of Boyle's law?", he: "מהי דוגמה לחוק בויל מחיי היומיום?" },
      answer: { en: "A closed syringe that resists your thumb, a bag of crisps that swells on a mountain road, air bubbles that grow as they rise from a diver, and every breath you take.", he: "מזרק סתום שמתנגד לאגודל, שקית חטיפים שמתנפחת בכביש הררי, בועות אוויר שגדלות כשהן עולות מצוללן, וכל נשימה שלכם." },
    },
    {
      question: { en: "Is Boyle's law true for all gases?", he: "האם חוק בויל נכון לכל הגזים?" },
      answer: { en: "Nearly, when the gas is thin and far from turning liquid. At a few tens of bar carbon dioxide already strays by tens of per cent. The [[term:compressibility-factor|compressibility factor]] measures by how much.", he: "כמעט, כשהגז דליל ורחוק מלהפוך לנוזל. בכמה עשרות ⁦bar⁩ פחמן דו־חמצני כבר סוטה בעשרות אחוזים. [[term:compressibility-factor|גורם הדחיסות]] מודד בכמה." },
    },
    {
      question: { en: "Why is it called Mariotte's law in some countries?", he: "למה בכמה ארצות קוראים לו חוק מריוט?" },
      answer: { en: "Edme Mariotte published it in 1679, seventeen years after Boyle, and stressed that the temperature must stay the same. French textbooks kept his name.", he: "אדם מריוט פרסם אותו ב־1679, שבע־עשרה שנה אחרי בויל, והדגיש שהטמפרטורה חייבת להישאר קבועה. ספרי הלימוד בצרפת שמרו על שמו." },
    },
  ],
  related: ["charles-law", "ideal-gas-law", "isothermal-process", "pressure", "compressibility-factor", "kinetic-theory", "atmospheric-pressure"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Boyle%27s_law",
      label: { en: "Boyle's law: Towneley, Power, Boyle, Mariotte and Newton", he: "חוק בויל: טאונלי, פאוור, בויל, מריוט וניוטון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law",
      label: { en: "The gas laws, with the syringe, breathing and diving", he: "חוקי הגזים, עם המזרק, הנשימה והצלילה" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas",
      label: { en: "Boyle's data and absolute pressure", he: "המדידות של בויל ולחץ מוחלט" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Edme_Mariotte",
      label: { en: "Edme Mariotte and his essay on the nature of the air", he: "אדם מריוט והמאמר שלו על טבעו של האוויר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hydrodynamica",
      label: { en: "Daniel Bernoulli's Hydrodynamica, 1738", he: "ההידרודינמיקה של דניאל ברנולי, 1738" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pulmonary_barotrauma",
      label: { en: "Injuries of the lungs in divers", he: "פגיעות ריאה אצל צוללנים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Seawater",
      label: { en: "The density of sea water", he: "הצפיפות של מי ים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Volumes of nitrogen and carbon dioxide at 300 K", he: "נפחים של חנקן ופחמן דו־חמצני ב־⁦300 K⁩" },
      publisher: "NIST Chemistry WebBook",
    },
  ],
};
