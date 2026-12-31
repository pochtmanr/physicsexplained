import type { TermArticle } from "./types";

const CRITICAL = { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" } as const;

export const criticalPoint: TermArticle = {
  seo: {
    title: { en: "What Is a Critical Point? Water, CO₂ and Other Values", he: "מהי נקודה קריטית? מים, ⁦CO₂⁩ וערכים נוספים" },
    description: {
      en: "The critical point is the temperature and pressure at which a liquid and its vapour become the same. What happens there, and values for ten substances.",
      he: "הנקודה הקריטית היא הטמפרטורה והלחץ שבהם נוזל והאדים שלו נעשים זהים. מה קורה שם, וערכים לעשרה חומרים.",
    },
  },
  definition: [
    {
      en: "The critical point is the temperature and pressure at which a liquid and its vapour become the same substance in every respect. For water it lies at 647.1 K (374 °C) and 22.06 MPa, 218 times the pressure of the air around us. Above the critical temperature no pressure, however high, produces a liquid with a surface.",
      he: "הנקודה הקריטית היא הטמפרטורה והלחץ שבהם נוזל והאדים שלו נעשים אותו חומר מכל בחינה. במים היא נמצאת ב־⁦647.1 K⁩ (⁦374 °C⁩) וב־⁦22.06 MPa⁩, פי 218 מלחץ האוויר שסביבנו. מעל הטמפרטורה הקריטית שום לחץ, גבוה ככל שיהיה, לא יוצר נוזל שיש לו פני שטח.",
    },
    {
      en: "To see how two things can become one, seal some carbon dioxide in a strong glass tube, so that liquid stands under its vapour. Now warm it. The liquid expands and grows thinner. The vapour above it grows denser, because more and more molecules leave the liquid and have nowhere else to go. At 31.0 °C both have the same density, 468 kg/m³, and the surface between them is gone.",
      he: "איך שני דברים יכולים להפוך לאחד? אטמו מעט פחמן דו־חמצני בצינור זכוכית חזק, כך שנוזל עומד מתחת לאדים שלו. עכשיו חממו. הנוזל מתפשט ונעשה דליל יותר. האדים שמעליו נעשים צפופים יותר, כי עוד ועוד מולקולות עוזבות את הנוזל ואין להן לאן ללכת. ב־⁦31.0 °C⁩ הצפיפות של שניהם זהה, ⁦468 kg/m³⁩, ופני השטח שביניהם נעלמו.",
    },
    {
      scene: "SealedTubeScene",
      caption: {
        en: "A closed tube of carbon dioxide loses the surface of its liquid. Warm the tube and follow the two densities in the graph until they meet. The filling decides what you see: the surface leaves at the top, sinks to the bottom, or fades away in the middle.",
        he: "בצינור סגור של פחמן דו־חמצני נעלמים פני הנוזל. חממו את הצינור ועקבו בגרף אחרי שתי הצפיפויות עד שהן נפגשות. המילוי קובע מה תראו: פני השטח יוצאים מלמעלה, שוקעים לתחתית או דוהים באמצע.",
      },
    },
    {
      en: "Only a tube filled close to the critical density shows the surface fading in the middle. With more in it the liquid fills the tube first, and with less it boils away first. The critical point therefore has three values that belong together: a critical temperature $T_c$, a critical pressure $P_c$ and a critical density $\\rho_c$.",
      he: "רק בצינור שמולא בקירוב לצפיפות הקריטית רואים את פני השטח דוהים באמצע. אם יש בו יותר, הנוזל ממלא את הצינור קודם. אם יש בו פחות, הנוזל מתאדה כולו קודם. לכן לנקודה הקריטית יש שלושה ערכים ששייכים זה לזה: טמפרטורה קריטית $T_c$, לחץ קריטי $P_c$ וצפיפות קריטית $\\rho_c$.",
    },
  ],
  sections: [
    {
      title: { en: "The end of boiling", he: "סוף הרתיחה" },
      blocks: [
        {
          en: "On a [[term:phase-diagram|phase diagram]], the map of pressure against temperature, the critical point is where the line between liquid and vapour stops. That line gives the [[term:vapour-pressure|vapour pressure]], the pressure at which the two can exist side by side. The line between solid and liquid has no such end that anyone has found.",
          he: "ב[[term:phase-diagram|דיאגרמת הפאזות]], המפה של הלחץ מול הטמפרטורה, הנקודה הקריטית היא המקום שבו נגמר הקו שבין הנוזל לאדים. הקו הזה נותן את [[term:vapour-pressure|לחץ האדים]], הלחץ שבו השניים יכולים להתקיים זה לצד זה. לקו שבין המוצק לנוזל אין קצה כזה, לפחות לא כזה שמישהו מצא.",
        },
        {
          en: "Crossing the line means boiling. The temperature stands still while the [[term:latent-heat|latent heat]] goes in, and the density falls at one stroke. The higher the pressure, the smaller that fall is, and the less heat it takes. At the critical pressure both are zero.",
          he: "לחצות את הקו פירושו לרתוח. הטמפרטורה עומדת במקומה בזמן שה[[term:latent-heat|חום הכמוס]] נקלט, והצפיפות יורדת בבת אחת. ככל שהלחץ גבוה יותר, הירידה הזאת קטנה יותר ודורשת פחות חום. בלחץ הקריטי שתיהן אפס.",
        },
        {
          scene: "DensityIsobarsScene",
          caption: {
            en: "The jump at the boiling point shrinks and disappears. Each curve is the density of carbon dioxide warmed at one fixed pressure. Raise the pressure through 7.38 MPa: the broken curve becomes whole, and the dense fluid turns thin without ever boiling.",
            he: "הקפיצה בנקודת הרתיחה מתכווצת ונעלמת. כל עקומה היא הצפיפות של פחמן דו־חמצני שמחממים בלחץ קבוע אחד. העלו את הלחץ אל מעבר ל־⁦7.38 MPa⁩: העקומה השבורה נעשית שלמה, והזורם הצפוף נעשה דליל בלי לרתוח אף פעם.",
          },
        },
        {
          en: "At 11 MPa carbon dioxide goes from the density of a liquid to that of a gas between 280 and 330 K, and at no moment does a bubble form. Liquid and gas can thus be joined by a path round the end of the line. They are two ends of one fluid [[term:phase|phase]].",
          he: "ב־⁦11 MPa⁩ פחמן דו־חמצני עובר מצפיפות של נוזל לצפיפות של גז בין 280 ל־⁦330 K⁩, ובשום רגע לא נוצרת בו בועה. אפשר אפוא לחבר נוזל וגז במסלול שעוקף את קצה הקו. הם שני קצוות של [[term:phase|פאזה]] זורמת אחת.",
        },
        {
          en: "On the curve for 7.38 MPa the density drops almost vertically at the critical temperature. The fluid there gives way to the slightest change. At one kelvin above the critical temperature, a rise in pressure of a hundredth of an atmosphere already makes carbon dioxide nearly 1% denser. Water in a glass would need some 200 atmospheres for that.",
          he: "בעקומה של ⁦7.38 MPa⁩ הצפיפות צונחת כמעט אנכית בטמפרטורה הקריטית. הזורם נענה שם לשינוי הקל ביותר. קלווין אחד מעל הטמפרטורה הקריטית, עלייה של מאית האטמוספרה בלחץ כבר מצופפת את הפחמן הדו־חמצני בכמעט 1%. למים בכוס היו דרושות לשם כך כ־200 אטמוספרות.",
        },
      ],
    },
    {
      title: { en: "Why there is a highest temperature for a liquid", he: "למה לנוזל יש טמפרטורה מרבית" },
      blocks: [
        {
          en: "Molecules attract each other over short distances, and this is what holds a liquid together. Heat makes them fly about. When the energy of motion is small compared with the attraction, molecules can stay together in a dense crowd with a surface. Above the critical temperature they cannot. Pressure still pushes them close, but it squeezes the whole fluid evenly and never separates it into two parts.",
          he: "מולקולות מושכות זו את זו בטווח קצר, וזה מה שמחזיק נוזל יחד. החום גורם להן להתעופף. כשאנרגיית התנועה קטנה לעומת המשיכה, המולקולות יכולות להישאר יחד בקהל צפוף שיש לו פני שטח. מעל הטמפרטורה הקריטית הן לא יכולות. הלחץ עדיין דוחק אותן זו אל זו, אבל הוא דוחס את הזורם כולו באופן אחיד, ואף פעם לא מפריד אותו לשני חלקים.",
        },
        {
          en: "[[person:johannes-van-der-waals|Johannes van der Waals]] made this into a calculation in 1873. His [[term:van-der-waals-equation|equation]] has two constants for each gas, $a$ for the attraction and $b$ for the room the molecules take up. It gives $T_c = 8a/27Rb$. Strong attraction means a high critical temperature. Helium atoms hardly attract each other, and helium has the lowest of all, 5.2 K. Water molecules hold each other tightly, and water keeps its surface up to 647 K.",
          he: "[[person:johannes-van-der-waals|יוהנס ואן דר ואלס]] הפך את זה לחישוב ב־1873. ב[[term:van-der-waals-equation|משוואה]] שלו יש שני קבועים לכל גז, $a$ למשיכה ו־$b$ למקום שהמולקולות תופסות. היא נותנת $T_c = 8a/27Rb$. משיכה חזקה פירושה טמפרטורה קריטית גבוהה. אטומי הליום כמעט לא מושכים זה את זה, ולהליום יש הטמפרטורה הקריטית הנמוכה מכולן, ⁦5.2 K⁩. מולקולות מים מחזיקות זו בזו בחוזקה, ולמים יש פני שטח עד ⁦647 K⁩.",
        },
        {
          en: "This decides what is in a gas bottle. Propane has a critical temperature of 370 K, so at room temperature a moderate pressure turns it liquid, and you can hear it slosh. Oxygen has 155 K. In a steel bottle at room temperature it is never liquid, at any pressure.",
          he: "זה קובע מה יש בבלון גז. לפרופאן יש טמפרטורה קריטית של ⁦370 K⁩, ולכן בטמפרטורת החדר לחץ מתון הופך אותו לנוזל, ואפשר לשמוע אותו משתכשך. לחמצן היא ⁦155 K⁩. בבלון פלדה בטמפרטורת החדר הוא אף פעם לא נוזלי, בשום לחץ.",
        },
      ],
    },
    {
      title: { en: "Near the point, and beyond it", he: "ליד הנקודה ומעבר לה" },
      blocks: [
        {
          en: "Close to the critical point a clear fluid turns milky, which is called [[term:critical-opalescence|critical opalescence]]. The difference in density between liquid and vapour closes in a way that is nearly the same for all substances, described by [[term:critical-exponent|critical exponents]]. The page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]] explains why.",
          he: "קרוב לנקודה הקריטית זורם צלול נעשה חלבי, תופעה שנקראת [[term:critical-opalescence|אופלסצנציה קריטית]]. הפרש הצפיפות בין הנוזל לאדים נסגר בדרך שכמעט זהה בכל החומרים, ואותה מתארים [[term:critical-exponent|מעריכים קריטיים]]. העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]] מסביר למה.",
        },
        {
          en: "Above both the critical temperature and the critical pressure a substance is called a *supercritical fluid*. It can be as dense as a liquid, and it fills its container like a gas. Supercritical carbon dioxide soaks through coffee beans and carries their caffeine away. The air at the ground of Venus, mostly carbon dioxide at a pressure of more than 90 atmospheres, is in this state too.",
          he: "חומר שנמצא גם מעל הטמפרטורה הקריטית וגם מעל הלחץ הקריטי נקרא *זורם על־קריטי*. הוא יכול להיות צפוף כמו נוזל, והוא ממלא את הכלי שלו כמו גז. פחמן דו־חמצני על־קריטי חודר לפולי קפה ונושא איתו החוצה את הקפאין שלהם. גם האוויר על פני הקרקע של נוגה, שרובו פחמן דו־חמצני בלחץ של יותר מ־90 אטמוספרות, נמצא במצב הזה.",
        },
        {
          en: "Other systems have critical points as well. Two liquids that mix when warm and separate when cold have one, and a magnet has one at its [[term:curie-temperature|Curie temperature]], where its magnetism fades to zero.",
          he: "גם למערכות אחרות יש נקודות קריטיות. לשני נוזלים שמתערבבים בחום ונפרדים בקור יש נקודה כזאת, ולמגנט יש אחת ב[[term:curie-temperature|טמפרטורת קירי]] שלו, שבה המגנטיות שלו דועכת לאפס.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\rho_{\\text{liq}} = \\rho_{\\text{gas}} = \\rho_c \\quad \\text{at } T = T_c,\\; P = P_c",
      text: { en: "What defines the critical point of a fluid: the two densities become equal.", he: "מה שמגדיר את הנקודה הקריטית של זורם: שתי הצפיפויות נעשות שוות." },
      topic: CRITICAL,
    },
    {
      tex: "\\left(\\frac{\\partial P}{\\partial V}\\right)_{T_c} = 0, \\qquad \\left(\\frac{\\partial^2 P}{\\partial V^2}\\right)_{T_c} = 0",
      text: {
        en: "The same in a graph of pressure P against volume V. The curve for the critical temperature has one flat point, where it also changes the direction in which it bends.",
        he: "אותו דבר בגרף של הלחץ P מול הנפח V. לעקומה של הטמפרטורה הקריטית יש נקודה שטוחה אחת, ובה היא גם מחליפה את כיוון הכיפוף שלה.",
      },
    },
    {
      tex: "T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}, \\qquad V_c = 3b",
      text: {
        en: "Where the van der Waals equation puts the critical point. a measures the attraction of the molecules, b the volume they take up per mole, and R is the gas constant.",
        he: "המקום שבו משוואת ואן דר ואלס שמה את הנקודה הקריטית. a מודד את המשיכה בין המולקולות, b את הנפח שהן תופסות למול, ו־R הוא קבוע הגזים.",
      },
      topic: CRITICAL,
    },
    {
      tex: "t = \\frac{T - T_c}{T_c}",
      text: { en: "The reduced temperature t: the distance from the critical temperature as a fraction of it.", he: "הטמפרטורה המצומצמת t: המרחק מהטמפרטורה הקריטית כחלק ממנה." },
      topic: CRITICAL,
    },
  ],
  table: {
    title: { en: "Critical points of ten substances", he: "נקודות קריטיות של עשרה חומרים" },
    intro: { en: "From the NIST Chemistry WebBook, in order of critical temperature.", he: "מתוך ⁦NIST Chemistry WebBook⁩, לפי סדר הטמפרטורה הקריטית." },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "Critical temperature", he: "טמפרטורה קריטית" },
      { en: "Critical pressure", he: "לחץ קריטי" },
      { en: "Critical density", he: "צפיפות קריטית" },
    ],
    rows: [
      [{ en: "Helium", he: "הליום" }, "5.20 K (−268.0 °C)", "0.228 MPa", "69.6 kg/m³"],
      [{ en: "Hydrogen", he: "מימן" }, "33.1 K (−240.0 °C)", "1.30 MPa", "31.3 kg/m³"],
      [{ en: "Nitrogen", he: "חנקן" }, "126.2 K (−147.0 °C)", "3.40 MPa", "313 kg/m³"],
      [{ en: "Oxygen", he: "חמצן" }, "154.6 K (−118.6 °C)", "5.04 MPa", "436 kg/m³"],
      [{ en: "Methane", he: "מתאן" }, "190.6 K (−82.6 °C)", "4.60 MPa", "163 kg/m³"],
      [{ en: "Xenon", he: "קסנון" }, "289.7 K (16.6 °C)", "5.84 MPa", "1100 kg/m³"],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "304.1 K (31.0 °C)", "7.38 MPa", "468 kg/m³"],
      [{ en: "Propane", he: "פרופאן" }, "369.9 K (96.7 °C)", "4.25 MPa", "220 kg/m³"],
      [{ en: "Ammonia", he: "אמוניה" }, "405.6 K (132.4 °C)", "11.4 MPa", "233 kg/m³"],
      [{ en: "Water", he: "מים" }, "647.1 K (373.9 °C)", "22.06 MPa", "322 kg/m³"],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "The splashing stops", he: "השכשוך נפסק" },
      text: {
        en: "Charles Cagniard de la Tour rolls a flint ball in a closed vessel partly filled with liquid. Heated far enough, the vessel falls silent: there is no surface left to splash through. He then watches the liquid vanish in glass tubes.",
        he: "שארל קניאר דה לה טור מגלגל כדור צור בכלי סגור שחלקו מלא בנוזל. כשמחממים אותו מספיק, הכלי משתתק: לא נשארו פני שטח שאפשר להתיז דרכם. אחר כך הוא צופה בנוזל נעלם בצינורות זכוכית.",
      },
    },
    {
      year: "1844",
      title: { en: "Faraday looks for a name", he: "פאראדיי מחפש שם" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] asks William Whewell what to call the point at which a fluid and its vapour become one. Whewell offers *the Tourian state* and *the point of vaporiscience*.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] שואל את ויליאם יואל איך לקרוא לנקודה שבה זורם והאדים שלו נעשים אחד. יואל מציע *המצב הטוריאני* ו*נקודת ההתאדות* (⁦vaporiscience⁩).",
      },
    },
    {
      year: "1861",
      title: { en: "An absolute boiling point", he: "נקודת רתיחה מוחלטת" },
      text: { en: "Dmitri Mendeleev writes of an *absolute boiling temperature*, above which a liquid is always vapour.", he: "דמיטרי מנדלייב כותב על *טמפרטורת רתיחה מוחלטת*, שמעליה נוזל הוא תמיד אדים." },
    },
    {
      year: "1869",
      title: { en: "The name that stayed", he: "השם שנשאר" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] measures carbon dioxide with care, finds 30.92 °C and calls it the critical point. The modern value is 30.98 °C.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] מודד בקפידה פחמן דו־חמצני, מוצא ⁦30.92 °C⁩ וקורא לזה הנקודה הקריטית. הערך המודרני הוא ⁦30.98 °C⁩.",
      },
    },
    {
      year: "1873",
      title: { en: "A theory with a critical point in it", he: "תאוריה שיש בה נקודה קריטית" },
      text: {
        en: "Van der Waals derives liquid, gas and critical point from one equation. [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] later uses his work to estimate where helium can become liquid.",
        he: "ואן דר ואלס גוזר נוזל, גז ונקודה קריטית ממשוואה אחת. [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] משתמש אחר כך בעבודתו כדי להעריך איפה הליום יכול להפוך לנוזל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the critical point in simple words?", he: "מהי הנקודה הקריטית במילים פשוטות?" },
      answer: {
        en: "The temperature and pressure above which there is no longer any difference between a liquid and its vapour. The surface between them disappears and one fluid is left.",
        he: "הטמפרטורה והלחץ שמעליהם כבר אין שום הבדל בין נוזל לאדים שלו. פני השטח שביניהם נעלמים ונשאר זורם אחד.",
      },
    },
    {
      question: { en: "Can a gas be turned into a liquid above its critical temperature?", he: "האם אפשר להפוך גז לנוזל מעל הטמפרטורה הקריטית שלו?" },
      answer: {
        en: "Not with a surface forming. Pressure makes it as dense as a liquid, but gradually and evenly. If it is then cooled below the critical temperature under pressure, it is a liquid, although nothing ever condensed. At much higher pressures it can become a solid.",
        he: "לא כך שייווצרו פני שטח. הלחץ מצופף אותו עד לצפיפות של נוזל, אבל בהדרגה ובאופן אחיד. אם מקררים אותו אחר כך תחת לחץ אל מתחת לטמפרטורה הקריטית, הוא נוזל, אף ששום דבר לא התעבה. בלחצים גבוהים הרבה יותר הוא יכול להפוך למוצק.",
      },
    },
    {
      question: { en: "What is the difference between the critical point and the triple point?", he: "מה ההבדל בין הנקודה הקריטית לנקודה המשולשת?" },
      answer: {
        en: "They are the two ends of the line between liquid and vapour. At the lower end, the [[term:triple-point|triple point]], ice, water and vapour exist together: 273.16 K and 612 Pa. At the upper end, the critical point, liquid and vapour become one.",
        he: "הן שני הקצוות של הקו שבין הנוזל לאדים. בקצה התחתון, [[term:triple-point|הנקודה המשולשת]], קרח, מים ואדים קיימים יחד: ⁦273.16 K⁩ ו־⁦612 Pa⁩. בקצה העליון, הנקודה הקריטית, הנוזל והאדים נעשים אחד.",
      },
    },
    {
      question: { en: "Does water at its critical point boil?", he: "האם מים בנקודה הקריטית שלהם רותחים?" },
      answer: {
        en: "No. Boiling means that bubbles of thin vapour form in dense liquid. At 374 °C and 22.06 MPa the two are equally dense, and the [[term:latent-heat-of-vaporisation|latent heat of vaporisation]] is zero.",
        he: "לא. ברתיחה נוצרות בועות של אדים דלילים בתוך נוזל צפוף. ב־⁦374 °C⁩ וב־⁦22.06 MPa⁩ השניים צפופים באותה מידה, ו[[term:latent-heat-of-vaporisation|החום הכמוס של האידוי]] הוא אפס.",
      },
    },
  ],
  related: [
    "critical-opalescence",
    "critical-exponent",
    "coexistence-curve",
    "phase-diagram",
    "triple-point",
    "phase-transition",
    "van-der-waals-equation",
    "vapour-pressure",
    "universality",
  ],
  links: [
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Critical constants, and densities of carbon dioxide along isobars and at saturation", he: "קבועים קריטיים, וצפיפויות של פחמן דו־חמצני לאורך איזוברות וברוויה" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://arxiv.org/abs/0905.1886",
      label: { en: "B. Berche, M. Henkel and R. Kenna, Critical phenomena: 150 years since Cagniard de la Tour", he: "ב׳ ברש, מ׳ הנקל ור׳ קנה, תופעות קריטיות: 150 שנה מאז קניאר דה לה טור" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Supercritical_carbon_dioxide",
      label: { en: "Supercritical carbon dioxide and decaffeination", he: "פחמן דו־חמצני על־קריטי והוצאת קפאין" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Atmosphere_of_Venus",
      label: { en: "The surface of Venus and its supercritical air", he: "פני השטח של נוגה והאוויר העל־קריטי שלו" },
      publisher: "Wikipedia",
    },
  ],
};
