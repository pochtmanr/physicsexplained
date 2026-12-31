import type { TermArticle } from "./types";

export const convection: TermArticle = {
  seo: {
    title: {
      en: "Convection: What It Is, How It Starts, With Examples",
      he: "הסעת חום: מהי, איך היא מתחילה, ודוגמאות",
    },
    description: {
      en: "Convection is heat carried by a liquid or gas that moves. Why warm fluid rises, natural and forced convection, when the motion starts, and examples.",
      he: "הסעה היא חום שנוזל או גז נע נושא איתו. למה זורם חם עולה, מהן הסעה טבעית והסעה מאולצת, מתי התנועה מתחילה, ודוגמאות מהבית ומהטבע.",
    },
  },
  definition: [
    {
      en: "Convection is the transfer of [[term:heat|heat]] by a liquid or a gas that moves and takes its energy along. Warm fluid flows to a colder place and gives up heat there, and cooler fluid flows back to be warmed in its turn.",
      he: "הסעה היא מעבר של [[term:heat|חום]] בעזרת נוזל או גז שנע ולוקח איתו את האנרגיה שלו. זורם חם מגיע למקום קר יותר ומוסר שם חום, וזורם קריר יותר חוזר ומתחמם בתורו.",
    },
    {
      en: "It is one of [[/thermodynamics/how-heat-travels|three ways in which heat travels]]. In [[term:thermal-conduction|conduction]] the material stays in place and energy passes from atom to atom, and in [[term:thermal-radiation|thermal radiation]] the energy crosses empty space. Convection needs a fluid that is free to flow, so it does not happen inside a solid. Where it does happen it usually carries far more heat than conduction would, because liquids and gases conduct poorly. Air conducts no better than foam insulation, and still a radiator warms a whole room.",
      he: "זו אחת מ[[/thermodynamics/how-heat-travels|שלוש הדרכים שבהן חום עובר ממקום למקום]]. ב[[term:thermal-conduction|הולכה]] החומר נשאר במקומו והאנרגיה עוברת מאטום לאטום, וב[[term:thermal-radiation|קרינת חום]] האנרגיה חוצה חלל ריק. הסעה צריכה זורם שחופשי לזרום, ולכן היא אינה מתרחשת בתוך מוצק. היכן שהיא מתרחשת היא נושאת בדרך כלל הרבה יותר חום משההולכה הייתה נושאת, מפני שנוזלים וגזים מוליכים חום גרוע. האוויר אינו מוליך טוב יותר מקצף בידוד, ובכל זאת רדיאטור מחמם חדר שלם.",
    },
    {
      en: "Left to itself, the flow is driven by weight. A fluid expands when it is warmed, so a litre of warm water weighs slightly less than a litre of cool water. Gravity pulls harder on the denser, cooler fluid, which sinks and pushes the warm fluid up. This is [[term:buoyancy|buoyancy]], the same effect that lifts a cork. Heat a layer of water from below and it turns over in steady loops, rising where it is warm and sinking where it is cool.",
      he: "בלי התערבות, המשקל הוא שמניע את הזרימה. זורם מתפשט כשהוא מתחמם, ולכן ליטר של מים חמים שוקל מעט פחות מליטר של מים קרירים. כוח הכובד מושך חזק יותר את הזורם הצפוף והקריר, והוא שוקע ודוחף את החם למעלה. זהו [[term:buoyancy|כוח הציפה]], אותו אפקט שמרים פקק שעם. חממו שכבת מים מלמטה, והיא מתהפכת בלולאות קבועות: עולה היכן שהיא חמה ושוקעת היכן שהיא קרירה.",
    },
    {
      scene: "ConvectionCellScene",
      caption: {
        en: "A layer of water heated from below, at rest or turning in rolls. Set the temperature difference between the plates and the depth of the layer. Below a threshold the specks stand still and heat crosses by conduction alone. Above it the water circulates. The threshold is computed; the pattern and the speed of the flow are a schematic drawing.",
        he: "שכבת מים שמחוממת מלמטה, במנוחה או מסתובבת בגלילים. קבעו את הפרש הטמפרטורות בין הלוחות ואת עומק השכבה. מתחת לסף הגרגירים עומדים והחום חוצה בהולכה בלבד. מעליו המים מסתובבים. הסף מחושב; הדפוס והמהירות של הזרימה הם ציור סכמטי.",
      },
    },
    {
      en: "The figure shows that the motion does not begin with the smallest difference in temperature. A layer of water 5 mm deep stays still until the bottom plate is about 1 K warmer than the top one. A layer 2 mm deep needs 15 K. Switch the gravity to free fall and nothing moves, whatever the difference.",
      he: "האיור מראה שהתנועה אינה מתחילה בהפרש הטמפרטורות הקטן ביותר. שכבת מים בעומק ⁦5 mm⁩ נשארת במנוחה עד שהלוח התחתון חם מהעליון ב־⁦1 K⁩ בערך. שכבה בעומק ⁦2 mm⁩ צריכה ⁦15 K⁩. העבירו את הכבידה לנפילה חופשית, ושום דבר לא זז, יהיה ההפרש אשר יהיה.",
    },
  ],
  sections: [
    {
      title: { en: "Why warm fluid rises", he: "למה זורם חם עולה" },
      blocks: [
        {
          en: "Water at 20 °C grows by about 0.02% in volume for each kelvin, and air at room temperature by about 0.3%. That is a small change, but a parcel of fluid that is lighter than its surroundings feels a net upward push equal to the difference in weight. Nothing more is needed to keep a current going for as long as the heating lasts.",
          he: "נפחם של מים ב־⁦20 °C⁩ גדל בערך ב־0.02% לכל קלווין, ונפחו של אוויר בטמפרטורת החדר בערך ב־0.3%. זה שינוי קטן, אבל על גוש זורם שקל מסביבתו פועלת דחיפה נטו כלפי מעלה, ששווה להפרש המשקלים. לא צריך יותר מזה כדי לקיים זרם כל עוד החימום נמשך.",
        },
        {
          en: "\"Heat rises\" is a loose way to say it. Warm *fluid* rises. Heat itself goes from hot to cold in any direction: the underside of a hot pan warms a hand held below it, by radiation and conduction. And when the warm fluid is at the top to begin with, nothing moves at all. A layer of water heated from above stays at rest and passes heat only by conduction.",
          he: "״חום עולה למעלה״ הוא ניסוח רשלני. *זורם* חם עולה. החום עצמו עובר מחם לקר בכל כיוון: תחתית של מחבת חמה מחממת יד שמתחתיה, בקרינה ובהולכה. וכשהזורם החם נמצא למעלה מלכתחילה, שום דבר לא זז. שכבת מים שמחממים מלמעלה נשארת במנוחה ומעבירה חום רק בהולכה.",
        },
        {
          en: "Water has an exception of its own. It is densest near 4 °C, so below that temperature cooling makes it lighter. When a lake has cooled to 4 °C the turning over stops. The coldest water then stays on top and freezes there, and the ice that forms protects the water below.",
          he: "למים יש יוצא מן הכלל משלהם. הם צפופים ביותר ליד ⁦4 °C⁩, ולכן מתחת לטמפרטורה הזאת קירור עושה אותם קלים יותר. כשאגם התקרר ל־⁦4 °C⁩ ההתהפכות נפסקת. המים הקרים ביותר נשארים אז למעלה וקופאים שם, והקרח שנוצר מגן על המים שמתחתיו.",
        },
        {
          en: "Because the push comes from weight, natural convection needs gravity. In a spacecraft in orbit everything falls together, warm air does not rise, and a candle flame is a small sphere and not a tall pointed one.",
          he: "הדחיפה באה מהמשקל, ולכן הסעה טבעית צריכה כוח כובד. בחללית במסלול הכול נופל יחד, אוויר חם אינו עולה, ולהבת נר היא כדור קטן ולא להבה גבוהה ומחודדת.",
        },
      ],
    },
    {
      title: { en: "When the motion starts", he: "מתי התנועה מתחילה" },
      blocks: [
        {
          en: "Two things hold a warm parcel back. [[term:viscosity|Viscosity]], the fluid's internal friction, resists its motion. Conduction lets its extra heat leak into the surroundings before it has moved far, and then it is no longer lighter. The fluid turns over only when buoyancy beats both.",
          he: "שני דברים מעכבים גוש חם. ה[[term:viscosity|צמיגות]], החיכוך הפנימי של הזורם, מתנגדת לתנועה שלו. ההולכה נותנת לחום העודף שלו לדלוף לסביבה לפני שהספיק להתרחק, ואז הוא כבר אינו קל יותר. הזורם מתהפך רק כשהציפה גוברת על שניהם.",
        },
        {
          en: "One number compares them, the Rayleigh number: $\\mathrm{Ra} = g\\beta\\,\\Delta T\\,d^3/(\\nu\\alpha)$. On top are gravity $g$, the expansion coefficient $\\beta$, the temperature difference $\\Delta T$ and the cube of the depth $d$. Below are the kinematic viscosity $\\nu$ and the thermal diffusivity $\\alpha$. For a layer between two rigid plates, heated from below, the fluid starts to move when Ra passes about 1708.",
          he: "מספר אחד משווה ביניהם, מספר ריילי: $\\mathrm{Ra} = g\\beta\\,\\Delta T\\,d^3/(\\nu\\alpha)$. במונה נמצאים תאוצת הכובד $g$, מקדם ההתפשטות $\\beta$, הפרש הטמפרטורות $\\Delta T$ והעומק $d$ בחזקת שלוש. במכנה נמצאות הצמיגות הקינמטית $\\nu$ והדיפוזיביות התרמית $\\alpha$. בשכבה בין שני לוחות קשיחים שמחוממת מלמטה, הזורם מתחיל לנוע כש־Ra עובר את 1708 בערך.",
        },
        {
          en: "The cube of the depth dominates. For water at 20 °C the threshold comes at 0.97 K for a 5 mm layer and at 0.12 K for a 10 mm layer. In a pan of water on a stove the Rayleigh number is thousands of times the threshold, and in a room or the atmosphere it is many millions of times, so there convection is the rule and still fluid the exception.",
          he: "החזקה השלישית של העומק היא המכריעה. במים ב־⁦20 °C⁩ הסף הוא ⁦0.97 K⁩ בשכבה של ⁦5 mm⁩ ו־⁦0.12 K⁩ בשכבה של ⁦10 mm⁩. בסיר מים על הכיריים מספר ריילי גדול מהסף פי אלפים, ובחדר או באטמוספרה פי מיליונים רבים, ולכן שם ההסעה היא הכלל וזורם עומד הוא היוצא מן הכלל.",
        },
        {
          en: "Just above the threshold the flow is orderly: parallel rolls, or six-sided cells seen from above. Henri Bénard observed such cells in a thin heated layer in 1900, and [[person:john-william-strutt-rayleigh|Lord Rayleigh]] worked out the threshold in 1916. Bénard's layer was open to the air on top, and it was later understood that in such thin open layers differences in surface tension help to drive the cells. Far above the threshold the order breaks up into plumes and turbulence.",
          he: "מעט מעל הסף הזרימה מסודרת: גלילים מקבילים, או תאים משושים במבט מלמעלה. אנרי בנאר צפה בתאים כאלה בשכבה דקה מחוממת ב־1900, ו[[person:john-william-strutt-rayleigh|לורד ריילי]] חישב את הסף ב־1916. השכבה של בנאר הייתה פתוחה לאוויר מלמעלה, ומאוחר יותר הובן שבשכבות דקות ופתוחות כאלה הפרשים במתח הפנים עוזרים להניע את התאים. הרבה מעל הסף הסדר מתפרק לתמרות ולמערבולות.",
        },
      ],
    },
    {
      title: { en: "Natural and forced convection", he: "הסעה טבעית והסעה מאולצת" },
      blocks: [
        {
          en: "Convection driven by buoyancy alone is called *natural* or *free*. When a fan, a pump or the wind moves the fluid, it is *forced*. Forced convection carries more, because the flow no longer depends on how warm the surface is. Blowing on soup, a hair dryer, the fan on a computer chip and the water pumped round a car engine are all forced convection.",
          he: "הסעה שרק הציפה מניעה נקראת *טבעית* או *חופשית*. כשמאוורר, משאבה או רוח מזיזים את הזורם, היא *מאולצת*. הסעה מאולצת נושאת יותר, מפני שהזרימה כבר אינה תלויה בכמה המשטח חם. נשיפה על מרק, מייבש שיער, המאוורר שעל שבב מחשב והמים שנשאבים סביב מנוע של מכונית הם כולם הסעה מאולצת.",
        },
        {
          en: "Engineers describe both with one formula. The power leaving a surface of area $A$ at temperature $T_s$ into a fluid at temperature $T_f$ is $P = hA\\,(T_s - T_f)$. The heat-transfer coefficient $h$ hides all the detail of the flow. For a small cup at 80 °C in still air at 20 °C it comes to about 7 W/(m²·K). In a draught of 3 m/s it is about 23.",
          he: "מהנדסים מתארים את שתיהן בנוסחה אחת. ההספק שיוצא ממשטח ששטחו $A$ בטמפרטורה $T_s$ אל זורם בטמפרטורה $T_f$ הוא $P = hA\\,(T_s - T_f)$. מקדם מעבר החום $h$ מסתיר את כל הפרטים של הזרימה. בכוס קטנה ב־⁦80 °C⁩ באוויר עומד ב־⁦20 °C⁩ הוא בערך ⁦7 W/(m²·K)⁩. ברוח של ⁦3 m/s⁩ הוא בערך 23.",
        },
        {
          scene: "CoolingCupScene",
          caption: {
            en: "A cup of tea cooling, with its three heat losses side by side. A lidded cup stands on a cork mat in a room. The bars show how much energy has left by conduction, by convection and by radiation, and the curve shows the temperature of the tea. Raise the speed of the air past the cup to see what a draught does. A model, not a measurement.",
            he: "כוס תה מתקררת, ושלושת הפסדי החום שלה זה לצד זה. כוס מכוסה עומדת בחדר על תחתית שעם. העמודות מראות כמה אנרגיה יצאה בהולכה, בהסעה ובקרינה, והעקומה מראה את טמפרטורת התה. העלו את מהירות האוויר שחולף על פני הכוס כדי לראות מה רוח עושה. מודל, לא מדידה.",
          },
        },
        {
          en: "In still air the cup in the figure starts by losing 10.5 W by convection, about as much as by radiation. Set the air speed to 3 m/s and convection jumps to 35 W. That is all that wind chill is. Moving air strips heat from warm skin faster, so the skin is colder than in still air at the same temperature. It cannot cool a dry object below the temperature of the air.",
          he: "באוויר עומד הכוס שבאיור מתחילה באיבוד של ⁦10.5 W⁩ בהסעה, בערך כמו בקרינה. קבעו את מהירות האוויר ל־⁦3 m/s⁩, וההסעה קופצת ל־⁦35 W⁩. זה כל מה שיש בצינת הרוח. אוויר נע מסלק חום מעור חם מהר יותר, ולכן העור קר יותר מאשר באוויר עומד באותה טמפרטורה. הוא אינו יכול לקרר עצם יבש אל מתחת לטמפרטורת האוויר.",
        },
        {
          en: "Newton's law of cooling, that the rate of cooling is proportional to the difference in temperature, holds well for forced convection, where the fan fixes $h$. In natural convection a larger difference drives a faster flow, so $h$ itself grows, roughly as the fourth root of the difference, and the law is only approximate.",
          he: "חוק הקירור של ניוטון, שלפיו קצב ההתקררות פרופורציוני להפרש הטמפרטורות, מתאים היטב להסעה מאולצת, שבה המאוורר קובע את $h$. בהסעה טבעית הפרש גדול יותר מניע זרימה מהירה יותר, ולכן $h$ עצמו גדל, בערך כמו השורש הרביעי של ההפרש, והחוק נכון רק בקירוב.",
        },
      ],
    },
    {
      title: { en: "Stopping convection: how insulation works", he: "לעצור את ההסעה: איך בידוד עובד" },
      blocks: [
        {
          en: "Since still air conducts so poorly, keeping warm is mostly a matter of keeping air from moving. Fur, feathers, wool, foam and the fibres of a quilt all hold air in spaces too small for it to circulate. [[person:count-rumford|Count Rumford]] measured how well such materials hold back heat in the 1780s and 1790s and reached this explanation: they work by hindering the motion of the air. A blanket therefore warms nothing. It stops the air next to the body from carrying heat away.",
          he: "אוויר עומד מוליך חום גרוע כל כך, שכדי להישאר חמים צריך בעיקר למנוע מהאוויר לנוע. פרווה, נוצות, צמר, קצף והסיבים של שמיכת פוך מחזיקים כולם אוויר במרווחים קטנים מכדי שיסתובב. [[person:count-rumford|הרוזן רמפורד]] מדד בשנות ה־80 וה־90 של המאה ה־18 כמה טוב חומרים כאלה עוצרים חום, והגיע להסבר הזה: הם פועלים בכך שהם מעכבים את תנועת האוויר. שמיכה אינה מחממת אפוא דבר. היא מונעת מהאוויר שצמוד לגוף לשאת ממנו חום.",
        },
        {
          en: "Double glazing uses the same idea. The gap between the panes is kept narrow, so that the gas in it cannot set up a strong circulation. A vacuum flask goes further and removes the gas altogether.",
          he: "זיגוג כפול משתמש באותו רעיון. המרווח בין השמשות נשאר צר, כדי שהגז שבו לא יוכל ליצור סחרור חזק. תרמוס הולך רחוק יותר ומסלק את הגז לגמרי.",
        },
        {
          en: "Rumford took the idea too far. In an essay of 1797 on the propagation of heat in fluids he claimed that liquids and gases do not conduct heat at all and pass it on only by moving. That is wrong. They conduct weakly, and when they are kept still, conduction is what remains.",
          he: "רמפורד הלך עם הרעיון רחוק מדי. במאמר מ־1797 על התפשטות החום בזורמים הוא טען שנוזלים וגזים אינם מוליכים חום כלל, ומעבירים אותו רק כשהם נעים. זה שגוי. הם מוליכים חלש, וכשמחזיקים אותם במנוחה, ההולכה היא מה שנשאר.",
        },
      ],
    },
    {
      title: { en: "Convection in nature", he: "הסעה בטבע" },
      blocks: [
        {
          en: "Most of the weather is convection. Ground warmed by the Sun heats the air above it, the air rises, cools and drops its moisture as cloud, and a thunderstorm is one such column about 24 km across. On the largest scale, air rises near the equator, flows towards the poles at a height of 12 to 15 km, sinks in the subtropics and returns along the surface as the trade winds. George Hadley proposed this circulation in 1735, and it carries his name.",
          he: "רוב מזג האוויר הוא הסעה. קרקע שהשמש חיממה מחממת את האוויר שמעליה, האוויר עולה, מתקרר ומשאיר את הלחות שלו כענן, וסופת רעמים היא עמוד כזה ברוחב ⁦24 km⁩ בערך. בקנה המידה הגדול ביותר, אוויר עולה ליד קו המשווה, זורם אל הקטבים בגובה של 12 עד ⁦15 km⁩, שוקע באזורים הסובטרופיים וחוזר לאורך פני השטח כרוחות הסחר. ג׳ורג׳ הדלי הציע את המחזור הזה ב־1735, והוא נקרא על שמו.",
        },
        {
          en: "By the sea the same thing happens every day on a small scale. Land warms faster than water, the air over it rises, and cooler air flows in from the sea as a breeze.",
          he: "ליד הים אותו דבר קורה בכל יום בקנה מידה קטן. היבשה מתחממת מהר יותר מהמים, האוויר שמעליה עולה, ואוויר קריר יותר זורם מהים כבריזה.",
        },
        {
          en: "The solid Earth convects as well. The rock of the mantle creeps at a few centimetres a year, rising where it is hot and sinking where it is cold, and one circuit takes hundreds of millions of years. In the Sun, the outer layers carry the energy to the surface by convection. The tops of the cells are visible as a grainy pattern: each granule is about 1000 km across and lasts 8 to 20 minutes.",
          he: "גם כדור הארץ המוצק מסיע חום. הסלע של המעטפת זוחל כמה סנטימטרים בשנה, עולה היכן שהוא חם ושוקע היכן שהוא קר, וסיבוב אחד אורך מאות מיליוני שנים. בשמש, השכבות החיצוניות נושאות את האנרגיה אל פני השטח בהסעה. את ראשי התאים רואים כדגם גרגירי: כל גרנולה היא ברוחב ⁦1000 km⁩ בערך ומתקיימת 8 עד 20 דקות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P = hA\\,(T_s - T_f)",
      text: {
        en: "Power carried away from a surface of area A at temperature T_s by a fluid at temperature T_f. The heat-transfer coefficient h, in W/(m²·K), depends on the fluid and on how it flows, not only on the materials.",
        he: "ההספק שזורם בטמפרטורה T_f נושא ממשטח ששטחו A בטמפרטורה T_s. מקדם מעבר החום h, ביחידות ⁦W/(m²·K)⁩, תלוי בזורם ובדרך שבה הוא זורם, ולא רק בחומרים.",
      },
    },
    {
      tex: "\\mathrm{Ra} = \\frac{g\\,\\beta\\,\\Delta T\\,d^{3}}{\\nu\\,\\alpha}",
      text: {
        en: "The Rayleigh number of a layer of depth d with a temperature difference ΔT across it. It compares buoyancy with the two things that resist it, the viscosity ν and the thermal diffusivity α. β is the expansion coefficient and g is gravity.",
        he: "מספר ריילי של שכבה בעומק d עם הפרש טמפרטורות ΔT. הוא משווה את הציפה לשני הדברים שמתנגדים לה, הצמיגות ν והדיפוזיביות התרמית α. ‏β הוא מקדם ההתפשטות ו־g תאוצת הכובד.",
      },
    },
    {
      tex: "\\mathrm{Ra} > \\mathrm{Ra}_c \\approx 1708",
      text: {
        en: "The condition for a layer between two rigid plates, heated from below, to start turning over. With a free surface above it is about 1101, and with two free surfaces 657.5, the case Rayleigh solved.",
        he: "התנאי לכך ששכבה בין שני לוחות קשיחים, שמחוממת מלמטה, תתחיל להתהפך. כשהפנים העליונים חופשיים הערך הוא 1101 בערך, וכשגם העליונים וגם התחתונים חופשיים 657.5, המקרה שריילי פתר.",
      },
    },
    {
      tex: "\\Delta\\rho = -\\rho\\,\\beta\\,\\Delta T",
      text: {
        en: "Change of density when a fluid of density ρ is warmed by ΔT. The upward push on each cubic metre of warmer fluid is g times this difference.",
        he: "השינוי בצפיפות כשזורם בצפיפות ρ מתחמם ב־ΔT. הדחיפה כלפי מעלה על כל מטר מעוקב של זורם חם יותר היא g כפול ההפרש הזה.",
      },
    },
    {
      tex: "\\mathrm{Nu} = \\frac{h\\,d}{k}",
      text: {
        en: "The Nusselt number: the heat a moving fluid carries across a layer of depth d, divided by what conduction alone would carry through the same fluid at rest. It is 1 below the threshold and grows above it. k is the thermal conductivity of the fluid.",
        he: "מספר נוסלט: החום שזורם נע נושא לרוחב שכבה בעומק d, חלקי מה שההולכה לבדה הייתה נושאת באותו זורם במנוחה. הוא 1 מתחת לסף וגדל מעליו. k היא המוליכות התרמית של הזורם.",
      },
    },
  ],
  table: {
    title: { en: "Convection from a layer of water to the Sun", he: "הסעה משכבת מים ועד השמש" },
    intro: {
      en: "The first four rows are computed for water at 20 °C and for the cup in the figure. The others are typical sizes and times from the sources listed below.",
      he: "ארבע השורות הראשונות מחושבות למים ב־⁦20 °C⁩ ולכוס שבאיור. השאר הם גדלים וזמנים אופייניים מהמקורות שבהמשך.",
    },
    header: [
      { en: "Where", he: "היכן" },
      { en: "Size", he: "גודל" },
      { en: "Number to remember", he: "מספר לזכור" },
    ],
    rows: [
      [
        { en: "Water between plates, heated from below", he: "מים בין לוחות, מחוממים מלמטה" },
        { en: "2 mm deep", he: "עומק ⁦2 mm⁩" },
        { en: "starts at 15 K difference", he: "מתחילה בהפרש של ⁦15 K⁩" },
      ],
      [
        { en: "The same", he: "אותו דבר" },
        { en: "5 mm deep", he: "עומק ⁦5 mm⁩" },
        { en: "starts at 0.97 K", he: "מתחילה ב־⁦0.97 K⁩" },
      ],
      [
        { en: "The same", he: "אותו דבר" },
        { en: "10 mm deep", he: "עומק ⁦10 mm⁩" },
        { en: "starts at 0.12 K", he: "מתחילה ב־⁦0.12 K⁩" },
      ],
      [
        { en: "Cup of tea at 80 °C, room at 20 °C", he: "כוס תה ב־⁦80 °C⁩, חדר ב־⁦20 °C⁩" },
        { en: "9 cm tall", he: "גובה ⁦9 cm⁩" },
        { en: "10.5 W in still air, 35 W at 3 m/s", he: "⁦10.5 W⁩ באוויר עומד, ⁦35 W⁩ ב־⁦3 m/s⁩" },
      ],
      [
        { en: "Thunderstorm", he: "סופת רעמים" },
        { en: "about 24 km across", he: "רוחב ⁦24 km⁩ בערך" },
        { en: "its three stages take about 30 minutes", he: "שלושת השלבים שלה אורכים כ־30 דקות" },
      ],
      [
        { en: "Hadley circulation of the atmosphere", he: "מחזור הדלי באטמוספרה" },
        { en: "equator to the subtropics, 12–15 km high", he: "מקו המשווה עד האזורים הסובטרופיים, בגובה ⁦12–15 km⁩" },
        { en: "winds of about 5 m/s on average", he: "רוחות של ⁦5 m/s⁩ בממוצע בערך" },
      ],
      [
        { en: "Earth's mantle", he: "המעטפת של כדור הארץ" },
        { en: "the whole mantle", he: "המעטפת כולה" },
        { en: "centimetres per year", he: "סנטימטרים בשנה" },
      ],
      [
        { en: "Granule on the Sun", he: "גרנולה על השמש" },
        { en: "about 1000 km across", he: "רוחב ⁦1000 km⁩ בערך" },
        { en: "lasts 8 to 20 minutes", he: "מתקיימת 8 עד 20 דקות" },
      ],
      [
        { en: "Supergranule on the Sun", he: "סופר־גרנולה על השמש" },
        { en: "up to 30,000 km across", he: "רוחב עד ⁦30,000 km⁩" },
        { en: "lasts up to 24 hours", he: "מתקיימת עד 24 שעות" },
      ],
    ],
  },
  timeline: [
    {
      year: "1735",
      title: { en: "The trade winds explained", he: "ההסבר לרוחות הסחר" },
      text: {
        en: "George Hadley proposes that air rising near the equator and sinking farther from it, in a great loop, makes the trade winds.",
        he: "ג׳ורג׳ הדלי מציע שאוויר שעולה ליד קו המשווה ושוקע הרחק ממנו, בלולאה גדולה, יוצר את רוחות הסחר.",
      },
    },
    {
      year: "1786–1797",
      title: { en: "Rumford on fur, feathers and fluids", he: "רמפורד על פרווה, נוצות וזורמים" },
      text: {
        en: "[[person:count-rumford|Count Rumford]] finds that fur, wool and feathers insulate by keeping air from moving. In 1797 he argues, wrongly, that fluids carry heat only by moving and do not conduct at all.",
        he: "[[person:count-rumford|הרוזן רמפורד]] מוצא שפרווה, צמר ונוצות מבודדים בכך שהם מונעים מהאוויר לנוע. ב־1797 הוא טוען, בטעות, שזורמים נושאים חום רק כשהם נעים ואינם מוליכים כלל.",
      },
    },
    {
      year: "1834",
      title: { en: "The word", he: "המילה" },
      text: {
        en: "William Prout, in his Bridgewater Treatise, needs a name for heat carried by moving fluid: \"we venture to propose for that purpose, the term *convection*\".",
        he: "ויליאם פראוט, בספרו בסדרת Bridgewater Treatises, צריך שם לחום שזורם נע נושא: ״אנו מעזים להציע למטרה זו את המונח *convection*״.",
      },
    },
    {
      year: "1900",
      title: { en: "Bénard's cells", he: "התאים של בנאר" },
      text: {
        en: "Henri Bénard heats a thin layer of liquid from below and sees it divide into regular cells.",
        he: "אנרי בנאר מחמם שכבה דקה של נוזל מלמטה ורואה אותה מתחלקת לתאים סדירים.",
      },
    },
    {
      year: "1916",
      title: { en: "Rayleigh's threshold", he: "הסף של ריילי" },
      text: {
        en: "[[person:john-william-strutt-rayleigh|Lord Rayleigh]] shows that a layer heated from below stays at rest until buoyancy overcomes viscosity and conduction, and calculates where that happens.",
        he: "[[person:john-william-strutt-rayleigh|לורד ריילי]] מראה ששכבה שמחוממת מלמטה נשארת במנוחה עד שהציפה גוברת על הצמיגות ועל ההולכה, ומחשב היכן זה קורה.",
      },
    },
    {
      year: "1958",
      title: { en: "Surface tension joins in", he: "גם מתח הפנים משתתף" },
      text: {
        en: "John Pearson reworks the problem for a layer with a free surface and shows that differences in surface tension can drive the cells.",
        he: "ג׳ון פירסון פותר מחדש את הבעיה לשכבה שהפנים שלה חופשיים, ומראה שהפרשים במתח הפנים יכולים להניע את התאים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is convection in simple terms?", he: "מהי הסעה במילים פשוטות?" },
      answer: {
        en: "Heat moved by a liquid or gas that is itself moving. Water warmed at the bottom of a pan rises and carries its heat up with it, and cooler water sinks to take its place.",
        he: "חום שנוזל או גז מעבירים כשהם עצמם נעים. מים שהתחממו בתחתית הסיר עולים ונושאים איתם את החום, ומים קרירים יותר שוקעים ותופסים את מקומם.",
      },
    },
    {
      question: { en: "Does heat rise?", he: "האם חום עולה למעלה?" },
      answer: {
        en: "Warm air and warm water rise, because they are less dense than the cooler fluid around them. Heat itself has no preferred direction. It goes from hot to cold, downwards as readily as upwards.",
        he: "אוויר חם ומים חמים עולים, מפני שהם פחות צפופים מהזורם הקריר שסביבם. לחום עצמו אין כיוון מועדף. הוא עובר מחם לקר, כלפי מטה באותה קלות כמו כלפי מעלה.",
      },
    },
    {
      question: { en: "What is the difference between natural and forced convection?", he: "מה ההבדל בין הסעה טבעית להסעה מאולצת?" },
      answer: {
        en: "In natural convection the fluid moves only because warm parts are lighter than cool parts. In forced convection a fan, a pump or the wind moves it. Forced convection removes heat faster: the cup in the second figure loses 10.5 W in still air and 35 W in a draught of 3 m/s.",
        he: "בהסעה טבעית הזורם נע רק מפני שחלקים חמים קלים מחלקים קרירים. בהסעה מאולצת מאוורר, משאבה או רוח מזיזים אותו. הסעה מאולצת מסלקת חום מהר יותר: הכוס שבאיור השני מאבדת ⁦10.5 W⁩ באוויר עומד ו־⁦35 W⁩ ברוח של ⁦3 m/s⁩.",
      },
    },
    {
      question: { en: "Is there convection in space?", he: "האם יש הסעה בחלל?" },
      answer: {
        en: "Not natural convection inside an orbiting spacecraft. There everything is in free fall, so warm air is not pushed up. Convection does happen wherever gravity acts on a fluid, as in the outer layers of the Sun.",
        he: "הסעה טבעית בתוך חללית במסלול אין. שם הכול בנפילה חופשית, ולכן שום דבר לא דוחף אוויר חם למעלה. הסעה כן מתרחשת בכל מקום שבו כוח כובד פועל על זורם, כמו בשכבות החיצוניות של השמש.",
      },
    },
    {
      question: { en: "Why does a blanket keep you warm?", he: "מדוע שמיכה שומרת על החום?" },
      answer: {
        en: "It holds a layer of air still. Still air conducts heat very poorly, and air that cannot move cannot carry heat away by convection. The warmth comes from the body, not from the blanket.",
        he: "היא מחזיקה שכבת אוויר במנוחה. אוויר עומד מוליך חום גרוע מאוד, ואוויר שאינו יכול לנוע אינו יכול לשאת חום בהסעה. מקור החום הוא הגוף, לא השמיכה.",
      },
    },
  ],
  related: [
    "thermal-conduction",
    "thermal-radiation",
    "heat",
    "buoyancy",
    "viscosity",
    "thermal-expansion",
    "temperature",
    "diffusion",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Convection",
      label: {
        en: "Convection: Prout's proposal of the word, gravity, the atmosphere, the mantle and the Sun's granules",
        he: "הסעה: המילה שהציע פראוט, כוח הכובד, האטמוספרה, המעטפת והגרנולות של השמש",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rayleigh%E2%80%93B%C3%A9nard_convection",
      label: {
        en: "Rayleigh–Bénard convection: Bénard 1900, Rayleigh 1916, the critical Rayleigh numbers, Pearson 1958",
        he: "הסעת ריילי–בנאר: בנאר 1900, ריילי 1916, מספרי ריילי הקריטיים, פירסון 1958",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Natural_convection",
      label: {
        en: "Natural convection: thunderstorms, supergranules and the density maximum of water",
        he: "הסעה טבעית: סופות רעמים, סופר־גרנולות והצפיפות המרבית של המים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Benjamin_Thompson",
      label: {
        en: "Count Rumford on the insulation of fur, wool and feathers and on heat in fluids",
        he: "הרוזן רמפורד על הבידוד של פרווה, צמר ונוצות ועל חום בזורמים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hadley_cell",
      label: { en: "The Hadley cell and George Hadley's proposal of 1735", he: "תא הדלי וההצעה של ג׳ורג׳ הדלי מ־1735" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Flame",
      label: { en: "Flames without gravity: spherical, because natural convection stops", he: "להבות בלי כוח כובד: כדוריות, מפני שההסעה הטבעית נפסקת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Properties_of_water",
      label: { en: "The density of water and its maximum near 4 °C", he: "צפיפות המים והשיא שלה ליד ⁦4 °C⁩" },
      publisher: "Wikipedia",
    },
  ],
};
