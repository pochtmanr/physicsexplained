import type { TermArticle } from "./types";

export const thermalConduction: TermArticle = {
  seo: {
    title: {
      en: "Thermal Conduction: What It Is, With Conductivity Table",
      he: "הולכת חום: מהי, חוק פורייה וטבלת מוליכות תרמית",
    },
    description: {
      en: "Thermal conduction is heat passing through matter that stays in place. Why metal feels cold, what conductivity measures, and values for 16 materials.",
      he: "הולכת חום היא מעבר של חום דרך חומר שנשאר במקומו. למה מתכת מרגישה קרה, מה מודדת המוליכות התרמית, וערכים ל־16 חומרים.",
    },
  },
  definition: [
    {
      en: "Thermal conduction is the passage of [[term:heat|heat]] through a material, or between two bodies that touch, while the material itself stays where it is. The energy moves from the hotter part to the colder part, handed on from each atom to its neighbours.",
      he: "הולכת חום היא מעבר של [[term:heat|חום]] דרך חומר, או בין שני גופים שנוגעים זה בזה, כשהחומר עצמו נשאר במקומו. האנרגיה עוברת מהחלק החם אל החלק הקר, וכל אטום מוסר אותה לשכניו.",
    },
    {
      en: "A spoon left in hot soup shows it. The handle warms, although no metal has travelled along the spoon. Conduction is one of [[/thermodynamics/how-heat-travels|three ways in which heat travels]]. In [[term:convection|convection]] a moving fluid carries the energy with it, and in [[term:thermal-radiation|thermal radiation]] the energy crosses empty space as electromagnetic waves. Inside a solid that light cannot pass through, conduction is the only one of the three at work.",
      he: "כפית ששכחו במרק חם מראה זאת. הידית מתחממת, אף ששום מתכת לא נעה לאורך הכפית. הולכה היא אחת מ[[/thermodynamics/how-heat-travels|שלוש הדרכים שבהן חום עובר ממקום למקום]]. ב[[term:convection|הסעה]] זורם נע נושא איתו את האנרגיה, וב[[term:thermal-radiation|קרינת חום]] האנרגיה חוצה חלל ריק כגלים אלקטרומגנטיים. בתוך מוצק שאור אינו עובר דרכו, ההולכה היא היחידה מהשלוש שפועלת.",
    },
    {
      en: "How much heat flows depends on three things: the material, how thick it is, and the difference in [[term:temperature|temperature]] between its two faces. Take a wall with 20 °C on one side and 0 °C on the other. Once the flow is steady, the temperature inside the wall falls in a straight line from the warm face to the cold one. A thicker wall makes the line less steep, and less heat flows. A better conductor passes more heat on the same slope.",
      he: "כמות החום שזורמת תלויה בשלושה דברים: בחומר, בעובי שלו ובהפרש ה[[term:temperature|טמפרטורה]] בין שתי הפאות שלו. קחו קיר עם ⁦20 °C⁩ מצד אחד ו־⁦0 °C⁩ מהצד האחר. אחרי שהזרימה מתייצבת, הטמפרטורה בתוך הקיר יורדת בקו ישר מהפאה החמה אל הקרה. קיר עבה יותר עושה את הקו תלול פחות, ופחות חום זורם. מוליך טוב יותר מעביר יותר חום באותו שיפוע.",
    },
    {
      scene: "HeatConductionBarScene",
      caption: {
        en: "The temperature across a wall, from warm room to cold street. One slab stands between room air at 20 °C and the air outside, in a steady state. Choose the material and the thickness and read the heat that crosses each square metre. With the air layers on, most of the temperature drop is in the still air beside the two faces. Layer widths are not to scale.",
        he: "הטמפרטורה לרוחב קיר, מחדר חם אל רחוב קר. לוח אחד עומד בין אוויר החדר ב־⁦20 °C⁩ לאוויר שבחוץ, במצב יציב. בחרו את החומר ואת העובי, וקראו כמה חום חוצה כל מטר רבוע. כששכבות האוויר מופעלות, רוב הירידה בטמפרטורה היא באוויר העומד שליד שתי הפאות. רוחב השכבות אינו בקנה מידה.",
      },
    },
    {
      en: "The figure also shows why a single window pane loses far less heat than its glass alone would allow. Glass 4 mm thick with 20 degrees across it would pass 4800 watts through each square metre. A real pane passes about 115, because a thin layer of nearly still air clings to each face, and air conducts some forty times worse than glass.",
      he: "האיור מראה גם מדוע שמשה אחת של חלון מאבדת הרבה פחות חום ממה שהזכוכית לבדה הייתה מעבירה. זכוכית בעובי ⁦4 mm⁩ עם הפרש של 20 מעלות הייתה מעבירה 4800 ואט בכל מטר רבוע. שמשה אמיתית מעבירה בערך 115, מפני שלכל פאה נצמדת שכבה דקה של אוויר כמעט עומד, והאוויר מוליך חום גרוע מזכוכית בערך פי ארבעים.",
    },
  ],
  sections: [
    {
      title: { en: "What carries the heat", he: "מי נושא את החום" },
      blocks: [
        {
          en: "In a solid the atoms sit in fixed places and vibrate about them. Where the solid is hotter they vibrate harder, and because each atom is bound to its neighbours, the extra motion spreads outwards as waves of vibration. A quantum of such a wave is called a [[term:phonon|phonon]]. In glass, brick, wood and other electrical insulators this is the whole story.",
          he: "במוצק האטומים יושבים במקומות קבועים ורוטטים סביבם. היכן שהמוצק חם יותר הם רוטטים חזק יותר, ומפני שכל אטום קשור לשכניו, התנועה הנוספת מתפשטת כגלי רטט. קוונט של גל כזה נקרא [[term:phonon|פונון]]. בזכוכית, בלבנים, בעץ ובמבודדים חשמליים אחרים זה כל הסיפור.",
        },
        {
          en: "A metal has a second carrier, and a much faster one: the electrons that are free to wander through it. They are the same electrons that carry electric current, which is why good conductors of electricity are good conductors of heat. In 1853 Gustav Wiedemann and Rudolph Franz reported that the ratio of the two conductivities is nearly the same for different metals at one temperature, and in 1872 Ludvig Lorenz found that the ratio grows in proportion to the absolute temperature.",
          he: "במתכת יש נושא שני, מהיר בהרבה: האלקטרונים שחופשיים לנדוד בה. אלה אותם אלקטרונים שנושאים זרם חשמלי, ולכן מוליכי חשמל טובים הם גם מוליכי חום טובים. ב־1853 דיווחו גוסטב וידמן ורודולף פרנץ שהיחס בין שתי המוליכויות כמעט זהה במתכות שונות באותה טמפרטורה, וב־1872 מצא לודוויג לורנץ שהיחס גדל באופן פרופורציוני לטמפרטורה המוחלטת.",
        },
        {
          en: "Diamond is the exception that shows the rule is about carriers, not about metals. It has no free electrons, but its lattice is so stiff and so regular that vibrations pass almost unhindered, and a pure natural diamond conducts heat about five times better than copper.",
          he: "היהלום הוא היוצא מן הכלל, והוא מראה שהעיקר הוא הנושאים ולא היותו של החומר מתכת. אין בו אלקטרונים חופשיים, אבל הסריג שלו קשיח וסדור כל כך שתנודות עוברות בו כמעט בלי הפרעה. יהלום טבעי טהור מוליך חום טוב מנחושת בערך פי חמישה.",
        },
        {
          en: "In a gas the molecules are far apart and carry energy only when they collide, so gases conduct poorly. Air conducts about 15,000 times worse than copper. Most thermal insulation is therefore trapped air. Wool, feathers, cork and foam do little themselves; they hold air in pockets too small for it to circulate, so that only its poor conduction is left.",
          he: "בגז המולקולות רחוקות זו מזו ומוסרות אנרגיה רק כשהן מתנגשות, ולכן גזים מוליכים חום גרוע. האוויר מוליך גרוע מנחושת בערך פי 15,000. לכן רוב הבידוד התרמי הוא אוויר כלוא. צמר, נוצות, שעם וקצף אינם עושים הרבה בעצמם; הם מחזיקים אוויר בכיסים קטנים מכדי שיוכל להסתובב, ואז נשארת רק ההולכה הגרועה שלו.",
        },
      ],
    },
    {
      title: { en: "Thermal conductivity and Fourier's law", he: "מוליכות תרמית וחוק פורייה" },
      blocks: [
        {
          en: "Start with numbers. A brick wall 200 mm thick has 20 °C on one face and 0 °C on the other, so the temperature falls by 100 degrees for each metre of depth. Brick passes 0.8 watts through each square metre for every degree per metre of that slope. The wall therefore passes $0.8 \\times 100 = 80$ watts per square metre.",
          he: "נתחיל במספרים. לקיר לבנים בעובי ⁦200 mm⁩ יש ⁦20 °C⁩ על פאה אחת ו־⁦0 °C⁩ על האחרת, ולכן הטמפרטורה יורדת ב־100 מעלות לכל מטר של עומק. לבנים מעבירות 0.8 ואט דרך כל מטר רבוע על כל מעלה למטר של השיפוע הזה. הקיר מעביר אפוא $0.8 \\times 100 = 80$ ואט למטר רבוע.",
        },
        {
          en: "The 0.8 is the *thermal conductivity* of brick, written $k$ and measured in W/(m·K). The slope is the temperature [[term:gradient|gradient]], $dT/dx$. The heat crossing each square metre per second is the heat flux $q$. The rule that ties them together, $q = -k\\,dT/dx$, is Fourier's law, after [[person:joseph-fourier|Joseph Fourier]]. The minus sign records the direction: heat flows down the slope, from hot to cold.",
          he: "ה־0.8 הוא *המוליכות התרמית* של הלבנים, שמסומנת $k$ ונמדדת ב־⁦W/(m·K)⁩. השיפוע הוא ה[[term:gradient|גרדיאנט]] של הטמפרטורה, $dT/dx$. החום שחוצה כל מטר רבוע בשנייה הוא שטף החום $q$. הכלל שקושר ביניהם, $q = -k\\,dT/dx$, הוא חוק פורייה, על שם [[person:joseph-fourier|ז׳וזף פורייה]]. סימן המינוס רושם את הכיוון: חום זורם במורד השיפוע, מחם לקר.",
        },
        {
          en: "For a flat slab of area $A$ and thickness $d$ with a difference $\\Delta T$ between its faces, the law gives the power $P = kA\\,\\Delta T/d$. Layers that the heat must cross one after another, such as plaster, brick, insulation and the films of air on both sides, are handled as resistances in series. Each layer has a thermal resistance $R = d/(kA)$, the resistances add, and the power is the total temperature difference divided by their sum. The layer with the largest resistance decides the result. In a single-glazed window that layer is the air, not the glass.",
          he: "בלוח שטוח ששטחו $A$ ועוביו $d$, עם הפרש $\\Delta T$ בין הפאות, החוק נותן את ההספק $P = kA\\,\\Delta T/d$. בשכבות שהחום חייב לחצות בזו אחר זו, כמו טיח, לבנים, בידוד ושכבות האוויר משני הצדדים, מטפלים כמו בנגדים בטור. לכל שכבה יש התנגדות תרמית $R = d/(kA)$, ההתנגדויות מתחברות, וההספק הוא הפרש הטמפרטורות הכולל חלקי הסכום שלהן. השכבה שההתנגדות שלה גדולה ביותר מכריעה את התוצאה. בחלון בזיגוג יחיד השכבה הזאת היא האוויר, לא הזכוכית.",
        },
      ],
    },
    {
      title: { en: "Why metal feels colder than wood", he: "למה מתכת מרגישה קרה יותר מעץ" },
      blocks: [
        {
          en: "A steel railing and a wooden bench that have stood in the same room overnight are at the same temperature. The steel still feels much colder. A hand does not read the temperature of the object. It reads the temperature of its own skin, and that depends on how fast heat is leaving.",
          he: "מעקה פלדה וספסל עץ שעמדו כל הלילה באותו חדר נמצאים באותה טמפרטורה. ובכל זאת הפלדה מרגישה קרה בהרבה. היד אינה קוראת את הטמפרטורה של העצם. היא קוראת את הטמפרטורה של העור שלה עצמה, וזו תלויה בקצב שבו החום עוזב אותו.",
        },
        {
          en: "When two thick bodies touch, the surface where they meet takes up one temperature at once and keeps it, while the change spreads slowly into both. That contact temperature lies between the two starting temperatures, closer to the body with the larger *thermal effusivity*, $e = \\sqrt{k\\rho c}$: conductivity times density $\\rho$ times [[term:specific-heat-capacity|specific heat capacity]] $c$, under a square root. Skin has an effusivity of about 1000 in SI units, steel about 13,000 and pine about 390.",
          he: "כששני גופים עבים נוגעים זה בזה, המשטח שבו הם נפגשים מגיע מיד לטמפרטורה אחת ונשאר בה, בזמן שהשינוי מתפשט לאט אל תוך שניהם. טמפרטורת המגע הזאת נמצאת בין שתי הטמפרטורות ההתחלתיות, קרוב יותר לגוף ש*האפוסיביות התרמית* שלו גדולה יותר, $e = \\sqrt{k\\rho c}$: המוליכות כפול הצפיפות $\\rho$ כפול [[term:specific-heat-capacity|החום הסגולי]] $c$, מתחת לשורש ריבועי. האפוסיביות של העור היא בערך 1000 ביחידות SI, של פלדה בערך 13,000 ושל עץ אורן בערך 390.",
        },
        {
          scene: "HeatTransferRateScene",
          caption: {
            en: "A hand on a block: temperature against depth, on both sides. Skin at 33 °C touches a thick block of the chosen material. The curve shows the temperature inside the skin and inside the block a set time after the touch. The point where they meet is the contact temperature, which is set at once and then holds.",
            he: "יד על גוש: טמפרטורה כנגד עומק, משני הצדדים. עור ב־⁦33 °C⁩ נוגע בגוש עבה מהחומר שנבחר. העקומה מראה את הטמפרטורה בתוך העור ובתוך הגוש זמן נתון אחרי המגע. הנקודה שבה הם נפגשים היא טמפרטורת המגע, שנקבעת מיד ואינה משתנה.",
          },
        },
        {
          en: "With skin at 33 °C and both objects at 20 °C, the contact settles at 20.9 °C on steel and at 29.3 °C on pine. The skin on the steel has been cooled by 12 degrees in an instant, the skin on the wood by fewer than 4. Above skin temperature the same rule works in reverse, which is why a sauna has wooden benches: steel at 60 °C brings the skin to 58 °C and burns, while cork at 60 °C leaves it at 36 °C.",
          he: "כשהעור ב־⁦33 °C⁩ ושני העצמים ב־⁦20 °C⁩, המגע מתייצב ב־⁦20.9 °C⁩ על פלדה וב־⁦29.3 °C⁩ על אורן. העור שעל הפלדה התקרר כהרף עין ב־12 מעלות, והעור שעל העץ בפחות מ־4. מעל הטמפרטורה של העור אותו כלל פועל בכיוון ההפוך, ולכן בסאונה הספסלים עשויים מעץ: פלדה ב־⁦60 °C⁩ מביאה את העור ל־⁦58 °C⁩ וגורמת כווייה, ושעם ב־⁦60 °C⁩ משאיר אותו ב־⁦36 °C⁩.",
        },
      ],
    },
    {
      title: { en: "How fast a change of temperature spreads", he: "באיזו מהירות מתפשט שינוי בטמפרטורה" },
      blocks: [
        {
          en: "Conductivity says how much heat flows once the temperatures have settled. How long they take to settle is a separate question. A material warms quickly when it conducts well and needs little heat for each degree, and the measure of that is the *thermal diffusivity*, $\\alpha = k/(\\rho c)$, in m²/s.",
          he: "המוליכות אומרת כמה חום זורם אחרי שהטמפרטורות התייצבו. כמה זמן לוקח להן להתייצב היא שאלה נפרדת. חומר מתחמם מהר כשהוא מוליך היטב וצריך מעט חום לכל מעלה, והמידה לכך היא *הדיפוזיביות התרמית*, $\\alpha = k/(\\rho c)$, ביחידות ⁦m²/s⁩.",
        },
        {
          en: "The time for a change to cross a thickness $L$ is roughly $L^2/\\alpha$. For 10 cm of copper that is about a minute and a half, and for 10 cm of pine more than a day. The square matters: a layer twice as thick takes four times as long. This is the mark of [[term:diffusion|diffusion]], and the equation that describes it, $\\partial T/\\partial t = \\alpha\\,\\partial^2 T/\\partial x^2$, is the heat equation that Fourier wrote down and solved.",
          he: "הזמן שבו שינוי חוצה עובי $L$ הוא בערך $L^2/\\alpha$. ב־⁦10 cm⁩ של נחושת זו בערך דקה וחצי, וב־⁦10 cm⁩ של אורן יותר מיממה. הריבוע חשוב: שכבה עבה פי שניים צריכה זמן ארוך פי ארבעה. זה סימן ההיכר של [[term:diffusion|דיפוזיה]], והמשוואה שמתארת אותה, $\\partial T/\\partial t = \\alpha\\,\\partial^2 T/\\partial x^2$, היא משוואת החום שפורייה כתב ופתר.",
        },
        {
          en: "The two properties need not go together. Expanded polystyrene is one of the worst conductors in the table below, yet a change of temperature crosses it faster than it crosses brick, because the foam holds so little heat. Air is the extreme case: a very poor conductor in which a change of temperature spreads faster than in steel.",
          he: "שתי התכונות אינן חייבות ללכת יחד. פוליסטירן מוקצף הוא אחד המוליכים הגרועים ביותר בטבלה שבהמשך, ובכל זאת שינוי בטמפרטורה חוצה אותו מהר יותר משהוא חוצה לבנים, כי הקצף צריך מעט מאוד חום כדי להתחמם. האוויר הוא המקרה הקיצוני: מוליך גרוע מאוד, ושינוי בטמפרטורה מתפשט בו מהר יותר מאשר בפלדה.",
        },
      ],
    },
    {
      title: { en: "Where conduction is not the whole story", he: "היכן ההולכה אינה כל הסיפור" },
      blocks: [
        {
          en: "In liquids and gases conduction rarely acts alone. As soon as the fluid can move, convection carries far more heat than conduction does, and conduction is left to the thin film of fluid that clings to a wall. Across a gap that holds no matter at all there is nothing to conduct. [[person:james-dewar|James Dewar]] used this in 1892 for the vacuum flask: two walls with the air pumped out from between them, silvered to hold back radiation as well.",
          he: "בנוזלים ובגזים ההולכה כמעט אף פעם אינה פועלת לבדה. ברגע שהזורם יכול לנוע, ההסעה נושאת הרבה יותר חום ממנה, ולהולכה נשארת רק השכבה הדקה של זורם שנצמדת לדופן. במרווח שאין בו שום חומר אין מה שיוליך. [[person:james-dewar|ג׳יימס דיואר]] השתמש בזה ב־1892 בתרמוס: שתי דפנות שהאוויר נשאב מביניהן, מוכספות כדי לעצור גם את הקרינה.",
        },
        {
          en: "Two surfaces pressed together touch only at the high points of their roughness, and the gaps between hold air. The joint therefore resists the flow of heat, and the temperature jumps across it. This is why a processor is joined to its cooler with a thin layer of paste: the paste conducts far better than the air it pushes out.",
          he: "שני משטחים שלוחצים זה אל זה נוגעים רק בפסגות של החספוס שלהם, ובמרווחים שביניהן יש אוויר. לכן החיבור מתנגד לזרימת החום, והטמפרטורה קופצת לרוחבו. מהסיבה הזאת מחברים מעבד אל גוף הקירור שלו בשכבה דקה של משחה: היא מוליכה חום הרבה יותר טוב מהאוויר שהיא דוחקת החוצה.",
        },
        {
          en: "Conduction is also not the same as heating. A material that conducts well does not contain more heat, and one that conducts badly is not a source of warmth. A blanket warms nothing. It slows the loss of the heat that the body makes.",
          he: "הולכה גם אינה אותו דבר כמו חימום. בחומר שמוליך היטב אין יותר חום, וחומר שמוליך גרוע אינו מקור של חום. שמיכה אינה מחממת דבר. היא מאטה את אובדן החום שהגוף מייצר.",
        },
      ],
    },
    {
      title: { en: "How the law was found", he: "איך נמצא החוק" },
      blocks: [
        {
          en: "On 21 December 1807 Joseph Fourier presented a memoir to the Paris Institute, *On the Propagation of Heat in Solid Bodies*. He was then Napoleon's prefect in Grenoble and had been working on heat since about 1804. The memoir gave the law of conduction, the equation that follows from it, and a way to solve the equation by adding up sines and cosines.",
          he: "ב־21 בדצמבר 1807 הציג ז׳וזף פורייה בפני המכון בפריז חיבור בשם *על התפשטות החום בגופים מוצקים*. הוא היה אז הפרפקט של נפוליאון בגרנובל, ועסק בחום מאז 1804 בערך. בחיבור היו חוק ההולכה, המשוואה שנובעת ממנו, ודרך לפתור את המשוואה בסכום של סינוסים וקוסינוסים.",
        },
        {
          en: "It was not well received. Lagrange and Laplace objected to the sums of sines and cosines, and [[person:jean-baptiste-biot|Jean-Baptiste Biot]], who had written on conduction in 1804, objected to the derivation. Fourier won the Institute's prize on the subject for 1811, but the judges' report still found his analysis wanting in generality and rigour. The work was printed only in 1822, as *Théorie analytique de la chaleur*. The sums that the judges distrusted are now called Fourier series, and they are used far beyond the study of heat.",
          he: "הוא לא התקבל יפה. לגראנז׳ ולפלס התנגדו לסכומי הסינוסים והקוסינוסים, ו[[person:jean-baptiste-biot|ז׳אן־בטיסט ביו]], שכתב על הולכה ב־1804, התנגד לדרך הגזירה. פורייה זכה בפרס המכון בנושא לשנת 1811, אבל דוח השופטים עדיין מצא שבניתוח שלו חסרות כלליות וקפדנות. העבודה נדפסה רק ב־1822, בשם *Théorie analytique de la chaleur*. הסכומים שהשופטים לא בטחו בהם נקראים היום טורי פורייה, ומשתמשים בהם הרבה מעבר לחקר החום.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "q = -k\\,\\frac{dT}{dx}",
      text: {
        en: "Fourier's law. The heat flux q, in watts per square metre, is the thermal conductivity k times the temperature gradient. The minus sign says that heat flows towards the lower temperature.",
        he: "חוק פורייה. שטף החום q, בוואט למטר רבוע, הוא המוליכות התרמית k כפול גרדיאנט הטמפרטורה. סימן המינוס אומר שחום זורם אל הטמפרטורה הנמוכה יותר.",
      },
    },
    {
      tex: "P = \\frac{kA\\,\\Delta T}{d}",
      text: {
        en: "Power through a flat slab of area A and thickness d in a steady state, with a temperature difference ΔT between its faces. One square metre of brick 200 mm thick with 20 K across it passes 80 W.",
        he: "ההספק דרך לוח שטוח ששטחו A ועוביו d במצב יציב, כשהפרש הטמפרטורות בין הפאות הוא ΔT. מטר רבוע אחד של לבנים בעובי ⁦200 mm⁩ עם הפרש של ⁦20 K⁩ מעביר ⁦80 W⁩.",
      },
    },
    {
      tex: "R = \\frac{d}{kA}, \\qquad P = \\frac{\\Delta T}{R_1 + R_2 + \\dots}",
      text: {
        en: "Thermal resistance of a layer, in kelvin per watt. Layers crossed one after another add their resistances, as electrical resistors in series do.",
        he: "ההתנגדות התרמית של שכבה, בקלווין לוואט. שכבות שהחום חוצה בזו אחר זו מחברות את ההתנגדויות שלהן, כמו נגדים חשמליים בטור.",
      },
    },
    {
      tex: "T_c = \\frac{e_1 T_1 + e_2 T_2}{e_1 + e_2}, \\qquad e = \\sqrt{k\\rho c}",
      text: {
        en: "Contact temperature of two thick bodies that start at T₁ and T₂. Each is weighted by its thermal effusivity e, so the body with the larger effusivity pulls the contact towards its own temperature.",
        he: "טמפרטורת המגע של שני גופים עבים שמתחילים ב־T₁ וב־T₂. כל אחד משוקלל לפי האפוסיביות התרמית e שלו, ולכן הגוף שהאפוסיביות שלו גדולה יותר מושך את המגע אל הטמפרטורה שלו.",
      },
    },
    {
      tex: "\\frac{\\partial T}{\\partial t} = \\alpha\\,\\frac{\\partial^2 T}{\\partial x^2}, \\qquad \\alpha = \\frac{k}{\\rho c}",
      text: {
        en: "The heat equation in one dimension. The temperature at a point changes at a rate set by how sharply the temperature profile bends there and by the thermal diffusivity α. A change needs a time of about L²/α to cross a thickness L.",
        he: "משוואת החום בממד אחד. הטמפרטורה בנקודה משתנה בקצב שנקבע לפי מידת העיקול של פרופיל הטמפרטורה שם ולפי הדיפוזיביות התרמית α. שינוי צריך זמן של ⁦L²/α⁩ בערך כדי לחצות עובי L.",
      },
    },
    {
      tex: "\\frac{k}{\\sigma} = L\\,T, \\qquad L \\approx 2.44\\times10^{-8}\\ \\mathrm{V^2/K^2}",
      text: {
        en: "The Wiedemann–Franz law for metals. Thermal conductivity k divided by electrical conductivity σ is proportional to the absolute temperature T. The constant L is the Lorenz number.",
        he: "חוק וידמן–פרנץ למתכות. המוליכות התרמית k חלקי המוליכות החשמלית σ פרופורציונית לטמפרטורה המוחלטת T. הקבוע L הוא מספר לורנץ.",
      },
    },
  ],
  table: {
    title: {
      en: "Thermal conductivity of common materials near room temperature",
      he: "המוליכות התרמית של חומרים נפוצים ליד טמפרטורת החדר",
    },
    intro: {
      en: "Conductivity k says how much heat flows in a steady state. Diffusivity says how fast a change of temperature spreads, and effusivity how cold or warm the material feels to the touch. Values are typical ones; real samples differ by tens of percent.",
      he: "המוליכות k אומרת כמה חום זורם במצב יציב. הדיפוזיביות אומרת באיזו מהירות מתפשט שינוי בטמפרטורה, והאפוסיביות כמה קר או חם החומר מרגיש במגע. הערכים אופייניים; דגימות אמיתיות נבדלות בעשרות אחוזים.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "k, W/(m·K)", he: "⁦k, W/(m·K)⁩" },
      { en: "Diffusivity, mm²/s", he: "דיפוזיביות, ⁦mm²/s⁩" },
      { en: "Effusivity, W·s½/(m²·K)", he: "אפוסיביות, ⁦W·s½/(m²·K)⁩" },
    ],
    rows: [
      [{ en: "Diamond, pure natural", he: "יהלום טבעי טהור" }, "2200", "–", "–"],
      [{ en: "Silver", he: "כסף" }, "429", "–", "–"],
      [{ en: "Copper", he: "נחושת" }, "401", "116", "37,000"],
      [{ en: "Aluminium", he: "אלומיניום" }, "237", "98", "24,000"],
      [{ en: "Carbon steel", he: "פלדת פחמן" }, "45", "12", "13,000"],
      [{ en: "Stainless steel", he: "פלדת אל־חלד" }, "16–24", "–", "–"],
      [{ en: "Ice", he: "קרח" }, "1.6–2.2", "–", "–"],
      [{ en: "Window glass", he: "זכוכית חלון" }, "0.96", "0.46", "1400"],
      [{ en: "Brick", he: "לבנים" }, "0.8", "0.47", "1200"],
      [{ en: "Water", he: "מים" }, "0.59", "0.14", "1600"],
      [{ en: "Pine", he: "עץ אורן" }, "0.12", "0.094", "390"],
      [{ en: "Cork", he: "שעם" }, "0.043", "0.10", "140"],
      [{ en: "Expanded polystyrene", he: "פוליסטירן מוקצף" }, "0.033", "1.0", "33"],
      [{ en: "Air", he: "אוויר" }, "0.026", "22", "6"],
      [{ en: "Argon", he: "ארגון" }, "0.016–0.018", "–", "–"],
      [{ en: "Silica aerogel", he: "אירוג׳ל סיליקה" }, "0.009", "–", "–"],
    ],
  },
  timeline: [
    {
      year: "1804",
      title: { en: "Biot on a heated bar", he: "ביו על מוט מחומם" },
      text: {
        en: "[[person:jean-baptiste-biot|Jean-Baptiste Biot]] publishes a paper on the conduction of heat. Fourier does not cite it in 1807, and Biot holds that against him.",
        he: "[[person:jean-baptiste-biot|ז׳אן־בטיסט ביו]] מפרסם מאמר על הולכת חום. פורייה אינו מזכיר אותו ב־1807, וביו שומר לו על כך טינה.",
      },
    },
    {
      year: "1807",
      title: { en: "Fourier's memoir", he: "החיבור של פורייה" },
      text: {
        en: "On 21 December [[person:joseph-fourier|Joseph Fourier]] presents *On the Propagation of Heat in Solid Bodies* to the Paris Institute. Lagrange and Laplace object to its mathematics.",
        he: "ב־21 בדצמבר מציג [[person:joseph-fourier|ז׳וזף פורייה]] בפני המכון בפריז את *על התפשטות החום בגופים מוצקים*. לגראנז׳ ולפלס מתנגדים למתמטיקה שלו.",
      },
    },
    {
      year: "1822",
      title: { en: "The Analytical Theory of Heat", he: "התאוריה האנליטית של החום" },
      text: {
        en: "Fourier's work is printed at last, as *Théorie analytique de la chaleur*. It contains the law of conduction, the heat equation and Fourier series.",
        he: "עבודתו של פורייה נדפסת סוף סוף, בשם *Théorie analytique de la chaleur*. יש בה חוק ההולכה, משוואת החום וטורי פורייה.",
      },
    },
    {
      year: "1853",
      title: { en: "Heat and electricity go together", he: "חום וחשמל הולכים יחד" },
      text: {
        en: "Gustav Wiedemann and Rudolph Franz report that thermal and electrical conductivity have nearly the same ratio in different metals.",
        he: "גוסטב וידמן ורודולף פרנץ מדווחים שהיחס בין המוליכות התרמית לחשמלית כמעט זהה במתכות שונות.",
      },
    },
    {
      year: "1872",
      title: { en: "The ratio grows with temperature", he: "היחס גדל עם הטמפרטורה" },
      text: {
        en: "Ludvig Lorenz finds that the ratio of the two conductivities is proportional to the absolute temperature.",
        he: "לודוויג לורנץ מוצא שהיחס בין שתי המוליכויות פרופורציוני לטמפרטורה המוחלטת.",
      },
    },
    {
      year: "1892",
      title: { en: "The vacuum flask", he: "התרמוס" },
      text: {
        en: "[[person:james-dewar|James Dewar]] removes the air from between two walls, so that nothing is left to conduct or convect across the gap.",
        he: "[[person:james-dewar|ג׳יימס דיואר]] מוציא את האוויר מבין שתי דפנות, ולא נשאר דבר שיוליך או יסיע חום דרך המרווח.",
      },
    },
    {
      year: "1931",
      title: { en: "Aerogel", he: "אירוג׳ל" },
      text: {
        en: "Samuel Kistler reports in *Nature* a gel whose liquid has been replaced by gas. Silica aerogel, about 97% air in pores too small for it to move, conducts less than still air.",
        he: "סמואל קיסטלר מדווח ב־*Nature* על ג׳ל שהנוזל שבו הוחלף בגז. אירוג׳ל סיליקה, שכ־97% ממנו הם אוויר בנקבוביות קטנות מכדי שינוע בהן, מוליך חום פחות מאוויר עומד.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is thermal conduction in simple terms?", he: "מהי הולכת חום במילים פשוטות?" },
      answer: {
        en: "Heat passing through something that does not itself move. Atoms in the hot part jostle their neighbours, and the energy works its way to the cold part. A pan handle that grows hot is conduction.",
        he: "מעבר של חום דרך משהו שאינו נע בעצמו. אטומים בחלק החם דוחפים את שכניהם, והאנרגיה מתקדמת אל החלק הקר. ידית של מחבת שמתחממת היא הולכה.",
      },
    },
    {
      question: { en: "Why are metals good conductors of heat?", he: "מדוע מתכות הן מוליכות חום טובות?" },
      answer: {
        en: "Because they contain electrons that are free to move through the whole piece, and these carry energy much faster than vibrating atoms pass it on. The same electrons carry electric current, so the best electrical conductors, silver and copper, are also the best metallic conductors of heat.",
        he: "מפני שיש בהן אלקטרונים שחופשיים לנוע בכל החתיכה, ואלה נושאים אנרגיה הרבה יותר מהר משאטומים רוטטים מוסרים אותה. אותם אלקטרונים נושאים זרם חשמלי, ולכן מוליכי החשמל הטובים ביותר, כסף ונחושת, הם גם המתכות שמוליכות חום הכי טוב.",
      },
    },
    {
      question: { en: "Why does metal feel colder than wood at the same temperature?", he: "מדוע מתכת מרגישה קרה יותר מעץ באותה טמפרטורה?" },
      answer: {
        en: "Metal draws heat out of the skin faster. With skin at 33 °C and both at 20 °C, the surface of the skin drops to about 21 °C on steel but only to about 29 °C on pine. The nerves in the skin sense that temperature, not the object's.",
        he: "מתכת מוציאה חום מהעור מהר יותר. כשהעור ב־⁦33 °C⁩ ושני העצמים ב־⁦20 °C⁩, פני העור יורדים ל־⁦21 °C⁩ בערך על פלדה, אבל רק ל־⁦29 °C⁩ בערך על אורן. העצבים שבעור חשים בטמפרטורה הזאת, לא בזו של העצם.",
      },
    },
    {
      question: { en: "What is the difference between conduction and convection?", he: "מה ההבדל בין הולכה להסעה?" },
      answer: {
        en: "In conduction the material stays in place and energy passes from atom to atom. In [[term:convection|convection]] a liquid or gas flows and takes its energy along. A solid can only conduct. A fluid does both, and convection usually carries more.",
        he: "בהולכה החומר נשאר במקומו והאנרגיה עוברת מאטום לאטום. ב[[term:convection|הסעה]] נוזל או גז זורם ולוקח איתו את האנרגיה שלו. מוצק יכול רק להוליך. זורם עושה את שני הדברים, ובדרך כלל ההסעה נושאת יותר.",
      },
    },
    {
      question: { en: "Is air a good insulator?", he: "האם האוויר הוא מבודד טוב?" },
      answer: {
        en: "Still air is one of the best: it conducts about 0.026 W/(m·K), some forty times worse than glass. The difficulty is keeping it still. Wool, foam and double glazing work by holding air in spaces narrow enough to stop it circulating.",
        he: "אוויר עומד הוא מהטובים שיש: הוא מוליך ⁦0.026 W/(m·K)⁩ בערך, גרוע מזכוכית בערך פי ארבעים. הקושי הוא להשאיר אותו עומד. צמר, קצף וזיגוג כפול פועלים בכך שהם מחזיקים אוויר במרווחים צרים מספיק כדי שלא יסתובב.",
      },
    },
  ],
  related: [
    "convection",
    "thermal-radiation",
    "heat",
    "temperature",
    "gradient",
    "specific-heat-capacity",
    "thermal-equilibrium",
    "phonon",
    "diffusion",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermal_conduction",
      label: {
        en: "Thermal conduction: carriers of heat in solids and gases, Fourier's law, thermal resistance and contact",
        he: "הולכת חום: נושאי החום במוצקים ובגזים, חוק פורייה, התנגדות תרמית ומגע",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/",
      label: {
        en: "Joseph Fourier: the memoir of 1807, its critics, the prize of 1811 and the book of 1822",
        he: "ז׳וזף פורייה: החיבור מ־1807, מבקריו, הפרס של 1811 והספר מ־1822",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Fourier",
      label: { en: "Joseph Fourier, with the date of the memoir on heat in solid bodies", he: "ז׳וזף פורייה, עם התאריך של החיבור על חום בגופים מוצקים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/List_of_thermal_conductivities",
      label: {
        en: "Thermal conductivities of diamond, metals, ice, water, gases and insulators",
        he: "מוליכות תרמית של יהלום, מתכות, קרח, מים, גזים ומבודדים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermal_effusivity",
      label: {
        en: "Thermal effusivity, the contact temperature of two bodies and the value for skin",
        he: "אפוסיביות תרמית, טמפרטורת המגע של שני גופים והערך של העור",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermal_diffusivity",
      label: { en: "Thermal diffusivity and the heat equation", he: "דיפוזיביות תרמית ומשוואת החום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wiedemann%E2%80%93Franz_law",
      label: {
        en: "The Wiedemann–Franz law of 1853, Lorenz's addition of 1872 and the Lorenz number",
        he: "חוק וידמן–פרנץ מ־1853, התוספת של לורנץ מ־1872 ומספר לורנץ",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Vacuum_flask",
      label: { en: "The vacuum flask of James Dewar, 1892", he: "התרמוס של ג׳יימס דיואר, 1892" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Aerogel",
      label: { en: "Aerogel: Kistler's report of 1931 and the conductivity of silica aerogel", he: "אירוג׳ל: הדיווח של קיסטלר מ־1931 והמוליכות של אירוג׳ל סיליקה" },
      publisher: "Wikipedia",
    },
  ],
};
