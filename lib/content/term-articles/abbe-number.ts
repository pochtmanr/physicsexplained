import type { TermArticle } from "./types";

const DISPERSION = { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" } as const;
const OPTICS = { branchSlug: "electromagnetism", topicSlug: "geometric-optics" } as const;

export const abbeNumber: TermArticle = {
  seo: {
    title: {
      en: "Abbe Number: Formula, Glass Diagram and Achromats",
      he: "מספר אבה: נוסחה, תרשים זכוכיות ועדשות אכרומטיות",
    },
    description: {
      en: "The Abbe number says how little a glass spreads colours: 64 for N-BK7, 26 for N-SF11. Explore the glass diagram and build a colour-corrected lens.",
      he: "מספר אבה אומר כמה מעט זכוכית מפזרת צבעים: 64 ל־⁦N-BK7⁩, ‏26 ל־⁦N-SF11⁩. חקרו את תרשים הזכוכיות ובנו עדשה מתוקנת צבע.",
    },
  },
  definition: [
    {
      en: "The Abbe number is a single number that tells how weakly a transparent material spreads colours. A high value, such as 64 for the common optical glass N-BK7, means that all colours bend almost equally. A low value, such as 26 for a dense flint glass, means that they separate strongly.",
      he: "מספר אבה הוא מספר יחיד שאומר עד כמה חלש פיזור הצבעים בחומר שקוף. ערך גבוה, למשל 64 בזכוכית האופטית הנפוצה ⁦N-BK7⁩, פירושו שכל הצבעים נשברים כמעט באותה מידה. ערך נמוך, למשל 26 בזכוכית פלינט כבדה, פירושו שהם נפרדים בחוזקה.",
    },
    {
      en: "It is a ratio of two things a lens designer cares about. On top is the bending of light, given by the [[term:refractive-index|refractive index]] minus one. Below is the unwanted part, the difference between the index for blue light and the index for red. The symbol is $V$ or $\\nu$, and it has no unit.",
      he: "זה יחס בין שני דברים שחשובים למי שמתכנן עדשות. במונה נמצאת שבירת האור, כלומר [[term:refractive-index|מקדם השבירה]] פחות אחת. במכנה נמצא החלק הלא רצוי, ההפרש בין מקדם השבירה לאור כחול למקדם השבירה לאור אדום. הסימן הוא $V$ או $\\nu$, ואין לו יחידה.",
    },
    {
      en: "The figure shows both sides of the number for real glasses. The graph is the index of one glass at every visible wavelength. The diagram places that glass among all the others from the same maker.",
      he: "האיור מראה את שני הצדדים של המספר בזכוכיות אמיתיות. הגרף הוא מקדם השבירה של זכוכית אחת בכל אורך גל נראה. התרשים ממקם את אותה זכוכית בין כל האחרות של אותו יצרן.",
    },
    {
      scene: "AbbeDiagramScene",
      caption: {
        en: "Pick a glass and find it on the Abbe diagram. The bracket on the graph is the spread of the index between a blue and a red line of hydrogen. The steeper the curve, the longer the bracket and the lower the Abbe number.",
        he: "בחרו זכוכית ומצאו אותה בתרשים אבה. הסוגר שבגרף הוא ההפרש במקדם השבירה בין קו כחול לקו אדום של מימן. ככל שהעקומה תלולה יותר, הסוגר ארוך יותר ומספר אבה נמוך יותר.",
      },
    },
    {
      en: "The three wavelengths are not arbitrary. They are [[term:spectral-line|spectral lines]] that a gas lamp gives in any laboratory, so every maker measures at exactly the same colours. The letters F, d and C come from the list that began with [[person:joseph-fraunhofer|Fraunhofer]].",
      he: "שלושת אורכי הגל אינם שרירותיים. אלה [[term:spectral-line|קווים ספקטרליים]] שמנורת גז נותנת בכל מעבדה, ולכן כל היצרנים מודדים בדיוק באותם צבעים. האותיות ⁦F⁩, ⁦d⁩ ו־⁦C⁩ באות מהרשימה שהתחיל [[person:joseph-fraunhofer|פראונהופר]].",
    },
  ],
  sections: [
    {
      title: { en: "How to read the glass diagram", he: "איך קוראים את תרשים הזכוכיות" },
      blocks: [
        {
          en: "Each point of the diagram is a glass you can order. The index rises upwards, and the Abbe number falls along the horizontal axis, a habit that all glass catalogues share. Makers call the glasses with $V$ above 50 *crowns* and the rest *flints*. In the names of the maker Schott, K stands for the German word for crown and F for flint, and SF is a heavy flint.",
          he: "כל נקודה בתרשים היא זכוכית שאפשר להזמין. מקדם השבירה עולה כלפי מעלה, ומספר אבה יורד לאורך הציר האופקי, הרגל שמשותף לכל הקטלוגים. היצרנים קוראים לזכוכיות עם $V$ מעל 50 *זכוכיות כתר* ולשאר *זכוכיות פלינט*. בשמות של היצרן שוט, האות ⁦K⁩ באה מהמילה הגרמנית לכתר, ⁦F⁩ מפלינט, ו־⁦SF⁩ היא זכוכית פלינט כבדה.",
        },
        {
          en: "The points do not fill the page. Most of them follow a band: what bends light more usually also spreads it more. The valuable glasses are those that leave the band. Some bend strongly and still spread little, and others have an unusually high Abbe number. The far end of the axis belongs to calcium fluoride, a crystal with $V = 95$.",
          he: "הנקודות לא ממלאות את כל התרשים. רובן מסודרות ברצועה: מה ששובר את האור חזק יותר בדרך כלל גם מפזר אותו יותר. הזכוכיות היקרות הן אלה שיוצאות מהרצועה. חלקן שוברות חזק ועדיין מפזרות מעט, ולאחרות יש מספר אבה גבוה במיוחד. הקצה הרחוק של הציר שייך לסידן פלואורי, גביש עם $V = 95$.",
        },
        {
          en: "For a single thin lens the number has a direct meaning. The focus for blue light and the focus for red light are separated by about the [[term:focal-length|focal length]] divided by $V$. A lens of N-BK7 with a focal length of 100 mm has them 1.6 mm apart. The same lens in N-SF11 has them 3.9 mm apart.",
          he: "בעדשה דקה אחת יש למספר משמעות ישירה. המרחק בין המוקד של האור הכחול למוקד של האור האדום הוא בערך [[term:focal-length|אורך המוקד]] חלקי $V$. בעדשה מ־⁦N-BK7⁩ עם אורך מוקד של ⁦100 mm⁩ הם רחוקים ⁦1.6 mm⁩ זה מזה. באותה עדשה מ־⁦N-SF11⁩ המרחק הוא ⁦3.9 mm⁩.",
        },
      ],
    },
    {
      title: { en: "Two bad lenses make a good one", he: "שתי עדשות עם שגיאה נותנות אחת טובה" },
      blocks: [
        {
          en: "No glass has an infinite Abbe number, so no single lens is free of coloured edges. Two lenses can be. Take a strong converging lens of crown glass and cement to it a weaker diverging lens of flint. The flint undoes part of the bending, but because its Abbe number is low it undoes all of the colour difference between blue and red. The pair is an *achromat*.",
          he: "לאף זכוכית אין מספר אבה אינסופי, ולכן אין עדשה יחידה בלי שוליים צבעוניים. לשתי עדשות זה אפשרי. לוקחים עדשה מרכזת חזקה מזכוכית כתר ומדביקים לה עדשה מפזרת חלשה יותר מזכוכית פלינט. הפלינט מבטל חלק מהשבירה, אבל בגלל מספר אבה הנמוך שלו הוא מבטל את כל הפרש הצבע בין הכחול לאדום. הזוג הזה נקרא *אכרומט*.",
        },
        {
          scene: "AchromatScene",
          caption: {
            en: "Add a flint lens and bring blue and red to one focus. The upper part shows three colours meeting the axis behind the lens. The graph shows the focus of every visible wavelength on the same horizontal scale.",
            he: "הוסיפו עדשת פלינט והביאו את הכחול והאדום למוקד אחד. החלק העליון מראה שלושה צבעים שפוגשים את הציר מאחורי העדשה. הגרף מראה את המוקד של כל אורך גל נראה, באותו קנה מידה אופקי.",
          },
        },
        {
          en: "With the usual pair, N-BK7 and N-F2, the colour error drops from 1.55 mm to 0.06 mm for a focal length of 100 mm. What is left has a name, the *secondary spectrum*: blue and red agree, but green does not. The Abbe number cannot predict it, because it says nothing about how the index changes between its three lines. Designers then look at a second number, the partial dispersion, and pick a glass such as N-FK51A.",
          he: "בזוג המקובל, ⁦N-BK7⁩ ו־⁦N-F2⁩, שגיאת הצבע יורדת מ־⁦1.55 mm⁩ ל־⁦0.06 mm⁩ באורך מוקד של ⁦100 mm⁩. למה שנשאר יש שם, *הספקטרום המשני*: הכחול והאדום מסכימים, אבל הירוק לא. מספר אבה לא יכול לחזות אותו, כי הוא לא אומר איך מקדם השבירה משתנה בין שלושת הקווים שלו. אז המתכננים מסתכלים על מספר שני, הנפיצה החלקית, ובוחרים זכוכית כמו ⁦N-FK51A⁩.",
        },
        {
          picture: 0,
          size: [883, 616],
          works: "AchromatScene",
          caption: {
            en: "An achromatic close-up lens for a camera. Two glasses with different Abbe numbers work together inside the ring as one weak converging lens of +2 dioptres. Photo: Darkone, CC BY-SA 2.5.",
            he: "עדשת תקריב אכרומטית למצלמה. בתוך הטבעת שתי זכוכיות עם מספרי אבה שונים פועלות יחד כעדשה מרכזת חלשה אחת של ‎+2 דיופטר. צילום: ⁦Darkone, CC BY-SA 2.5⁩.",
          },
        },
      ],
    },
    {
      title: { en: "What the number leaves out", he: "מה המספר לא אומר" },
      blocks: [
        {
          en: "The Abbe number describes visible light only, and only far from any colour that the glass absorbs. There the index always falls smoothly from blue to red. Close to an absorption line it can run the other way, which is called [[term:anomalous-dispersion|anomalous dispersion]], and a single ratio no longer describes it.",
          he: "מספר אבה מתאר רק אור נראה, ורק רחוק מכל צבע שהזכוכית בולעת. שם מקדם השבירה תמיד יורד בהדרגה מהכחול לאדום. קרוב לקו בליעה הוא יכול להשתנות בכיוון ההפוך, תופעה שנקראת [[term:anomalous-dispersion|נפיצה אנומלית]], ויחס אחד כבר לא מתאר אותה.",
        },
        {
          en: "Catalogues also give a twin of the number, $V_e$. It uses the green mercury line e at 546.1 nm in the middle and two cadmium lines, F′ and C′, at the ends. The two values differ slightly, so compare like with like. Why the index depends on colour at all is the subject of [[/electromagnetism/optical-dispersion|optical dispersion]].",
          he: "בקטלוגים מופיע גם תאום של המספר, $V_e$. הוא משתמש בקו הירוק ⁦e⁩ של כספית ב־⁦546.1 nm⁩ באמצע, ובשני קווים של קדמיום, ⁦F′⁩ ו־⁦C′⁩, בקצוות. שני הערכים שונים מעט, ולכן צריך להשוות בין ערכים מאותו סוג. למה בכלל מקדם השבירה תלוי בצבע הוא הנושא של [[/electromagnetism/optical-dispersion|נפיצה אופטית]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V_d = \\frac{n_d - 1}{n_F - n_C}",
      text: {
        en: "The Abbe number. The index is measured at three spectral lines: F at 486.1 nm (blue), d at 587.6 nm (yellow) and C at 656.3 nm (red). For N-BK7 it is 0.5168 / 0.00805 = 64.2.",
        he: "מספר אבה. מקדם השבירה נמדד בשלושה קווים ספקטרליים: ⁦F⁩ ב־⁦486.1 nm⁩ (כחול), ⁦d⁩ ב־⁦587.6 nm⁩ (צהוב) ו־⁦C⁩ ב־⁦656.3 nm⁩ (אדום). ל־⁦N-BK7⁩ הוא ⁦0.5168 / 0.00805 = 64.2⁩.",
      },
      topic: DISPERSION,
    },
    {
      tex: "n^2(\\lambda) - 1 = \\frac{B_1\\lambda^2}{\\lambda^2 - C_1} + \\frac{B_2\\lambda^2}{\\lambda^2 - C_2} + \\frac{B_3\\lambda^2}{\\lambda^2 - C_3}",
      text: {
        en: "The Sellmeier equation, with λ in micrometres. For N-BK7, B = 1.03961212, 0.231792344, 1.01046945 and C = 0.00600069867, 0.0200179144, 103.560653 µm².",
        he: "משוואת זלמאייר, עם λ במיקרומטרים. ל־⁦N-BK7⁩: ⁦B = 1.03961212, 0.231792344, 1.01046945⁩ ו־⁦C = 0.00600069867, 0.0200179144, 103.560653 µm²⁩.",
      },
      topic: DISPERSION,
    },
    {
      tex: "f_C - f_F \\approx \\frac{f}{V_d}",
      text: {
        en: "The distance between the red and the blue focus of a single thin lens with focal length f.",
        he: "המרחק בין המוקד האדום למוקד הכחול של עדשה דקה אחת עם אורך מוקד f.",
      },
      topic: OPTICS,
    },
    {
      tex: "f_1 V_1 + f_2 V_2 = 0",
      text: {
        en: "The condition for an achromat of two thin lenses in contact. With 1/f = 1/f₁ + 1/f₂ it fixes both focal lengths: f₁ = f (V₁ − V₂)/V₁ and f₂ = −f (V₁ − V₂)/V₂.",
        he: "התנאי לאכרומט משתי עדשות דקות צמודות. יחד עם ⁦1/f = 1/f₁ + 1/f₂⁩ הוא קובע את שני אורכי המוקד: ⁦f₁ = f (V₁ − V₂)/V₁⁩ ו־⁦f₂ = −f (V₁ − V₂)/V₂⁩.",
      },
      topic: OPTICS,
    },
  ],
  table: {
    title: { en: "Abbe numbers of common materials", he: "מספרי אבה של חומרים נפוצים" },
    intro: {
      en: "Sorted from the weakest spread of colours to the strongest. The names that begin with N- are Schott glasses.",
      he: "מסודר מפיזור הצבעים החלש ביותר לחזק ביותר. השמות שמתחילים ב־⁦N-⁩ הם זכוכיות של שוט.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Index n_d", he: "מקדם שבירה ⁦n_d⁩" },
      { en: "n_F − n_C", he: "⁦n_F − n_C⁩" },
      { en: "Abbe number", he: "מספר אבה" },
    ],
    rows: [
      [{ en: "Calcium fluoride (crystal)", he: "סידן פלואורי (גביש)" }, "1.4338", "0.0046", "95.0"],
      [{ en: "N-FK51A, fluorine crown", he: "⁦N-FK51A⁩, כתר עם פלואור" }, "1.4866", "0.0058", "84.5"],
      [{ en: "Fused silica", he: "סיליקה מותכת" }, "1.4585", "0.0068", "67.8"],
      [{ en: "N-BK7, borosilicate crown", he: "⁦N-BK7⁩, כתר בורוסיליקטית" }, "1.5168", "0.0081", "64.2"],
      [{ en: "Acrylic (PMMA)", he: "אקריליק (PMMA)" }, "1.491", "0.0083", "59.2"],
      [{ en: "CR-39, spectacle plastic", he: "⁦CR-39⁩, פלסטיק למשקפיים" }, "1.498", "0.0086", "58"],
      [{ en: "Water at 20 °C", he: "מים ב־⁦20 °C⁩" }, "1.3334", "0.0060", "55.8"],
      [{ en: "Diamond", he: "יהלום" }, "2.417", "0.0256", "55.3"],
      [{ en: "N-F2, flint", he: "⁦N-F2⁩, פלינט" }, "1.6200", "0.0170", "36.4"],
      [{ en: "Polycarbonate", he: "פוליקרבונט" }, "1.585", "0.0201", "29.1"],
      [{ en: "N-SF11, dense flint", he: "⁦N-SF11⁩, פלינט כבדה" }, "1.7847", "0.0306", "25.7"],
      [{ en: "N-SF66, very dense flint", he: "⁦N-SF66⁩, פלינט כבדה מאוד" }, "1.9229", "0.0442", "20.9"],
    ],
  },
  timeline: [
    {
      year: { en: "About 1733", he: "סביב 1733" },
      title: { en: "Hall's secret lens", he: "העדשה הסודית של הול" },
      text: {
        en: "[[person:isaac-newton|Newton]] had concluded that a combination of lenses could not remove colour. The English lawyer Chester Moor Hall has crown and flint lenses ground to do exactly that, but he does not publish it.",
        he: "[[person:isaac-newton|ניוטון]] הסיק ששילוב של עדשות לא יכול לסלק את הצבע. עורך הדין האנגלי צ׳סטר מור הול מזמין עדשות כתר ופלינט שעושות בדיוק את זה, אבל לא מפרסם דבר.",
      },
    },
    {
      year: "1758",
      title: { en: "Dollond's patent", he: "הפטנט של דולונד" },
      text: {
        en: "After [[person:leonhard-euler|Euler]] and the Swede Klingenstierna reopen the question, the London optician John Dollond repeats Newton's experiment and finds a different result. He patents the achromatic lens and receives the Copley Medal.",
        he: "אחרי ש[[person:leonhard-euler|אוילר]] וקלינגנשטיירנה השוודי פותחים את השאלה מחדש, האופטיקאי הלונדוני ג׳ון דולונד חוזר על הניסוי של ניוטון ומקבל תוצאה אחרת. הוא רושם פטנט על העדשה האכרומטית ומקבל את מדליית קופלי.",
      },
    },
    {
      year: "1814",
      title: { en: "Marks in the spectrum", he: "סימנים בספקטרום" },
      text: {
        en: "Fraunhofer maps over 570 dark lines in sunlight and marks the strongest with letters. Now an index can be given for an exact colour instead of for “red” or “blue”.",
        he: "פראונהופר ממפה יותר מ־570 קווים כהים באור השמש ומסמן את החזקים באותיות. מעכשיו אפשר לתת מקדם שבירה לצבע מדויק ולא ל״אדום״ או ל״כחול״.",
      },
    },
    {
      year: "1881",
      title: { en: "Abbe and Schott", he: "אבה ושוט" },
      text: {
        en: "In January Ernst Abbe, a physicist in Jena, and the chemist Otto Schott begin to test how each chemical element changes the index and the dispersion of glass. Schott melts samples of 20 to 60 grams and Abbe measures them.",
        he: "בינואר מתחילים ארנסט אבה, פיזיקאי ביינה, והכימאי אוטו שוט לבדוק איך כל יסוד כימי משנה את מקדם השבירה ואת הנפיצה של זכוכית. שוט מתיך דוגמאות של 20 עד 60 גרם, ואבה מודד אותן.",
      },
    },
    {
      year: "1884",
      title: { en: "A glassworks in Jena", he: "מפעל זכוכית ביינה" },
      text: {
        en: "Schott, Abbe and Carl and Roderich Zeiss found the glass laboratory that later becomes the company Schott.",
        he: "שוט, אבה, קרל צייס ורודריך צייס מקימים את מעבדת הזכוכית שתהפוך לחברת שוט.",
      },
    },
    {
      year: "1886",
      title: { en: "The first catalogue", he: "הקטלוג הראשון" },
      text: {
        en: "In July the works publishes a list of 44 optical glasses, 19 of them essentially new. It gives the number ν for each glass, then with the yellow sodium line D in the middle instead of today's helium line d.",
        he: "ביולי המפעל מפרסם רשימה של 44 זכוכיות אופטיות, ו־19 מהן חדשות לגמרי. לכל זכוכית מופיע המספר ν, אז עם הקו הצהוב ⁦D⁩ של נתרן באמצע ולא עם קו ההליום ⁦d⁩ של ימינו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is a higher Abbe number better?", he: "האם מספר אבה גבוה יותר הוא טוב יותר?" },
      answer: {
        en: "For a single lens, yes: it gives weaker coloured edges. For a prism that should spread light into a spectrum, a low number is better. An achromat needs both kinds, and the further apart their numbers are, the better.",
        he: "בעדשה יחידה כן: השוליים הצבעוניים חלשים יותר. במנסרה שאמורה לפזר אור לספקטרום עדיף מספר נמוך. לאכרומט צריך את שני הסוגים, וככל שהמספרים שלהם רחוקים זה מזה, כך טוב יותר.",
      },
    },
    {
      question: {
        en: "What does the Abbe number mean for glasses?",
        he: "מה המשמעות של מספר אבה במשקפיים?",
      },
      answer: {
        en: "It tells how much colour you may see at the edges of objects when you look through the side of the lens. The common plastic CR-39 has 58. Polycarbonate, chosen because it is hard to break, has about 30. The effect grows with the strength of the lens and with the distance from its centre.",
        he: "הוא אומר כמה צבע אפשר לראות בשולי עצמים כשמסתכלים דרך צד העדשה. לפלסטיק הנפוץ ⁦CR-39⁩ יש 58. לפוליקרבונט, שנבחר כי קשה לשבור אותו, יש בערך 30. האפקט גדל עם חוזק העדשה ועם המרחק ממרכזה.",
      },
    },
    {
      question: {
        en: "Why does a diamond sparkle with colours if its Abbe number is 55?",
        he: "למה יהלום מנצנץ בצבעים אם מספר אבה שלו הוא 55?",
      },
      answer: {
        en: "Because the Abbe number is a ratio. The index of diamond changes by 0.026 between blue and red, three times as much as that of N-BK7. But the index itself is so high, 2.42, that the ratio stays in the range of crown glass.",
        he: "כי מספר אבה הוא יחס. מקדם השבירה של יהלום משתנה ב־0.026 בין הכחול לאדום, פי שלושה מאשר ב־⁦N-BK7⁩. אבל מקדם השבירה עצמו כל כך גבוה, 2.42, שהיחס נשאר בתחום של זכוכית כתר.",
      },
    },
    {
      question: {
        en: "What is the difference between crown glass and flint glass?",
        he: "מה ההבדל בין זכוכית כתר לזכוכית פלינט?",
      },
      answer: {
        en: "By the traditional rule, crown glass has an Abbe number above 50 and flint glass a lower one. Classic flint got its high index and strong dispersion from lead oxide. In many modern flints other oxides, such as that of titanium, take its place.",
        he: "לפי הכלל המסורתי, לזכוכית כתר יש מספר אבה מעל 50 ולזכוכית פלינט מספר נמוך יותר. הפלינט הקלאסית קיבלה את מקדם השבירה הגבוה ואת הנפיצה החזקה מתחמוצת עופרת. בהרבה זכוכיות פלינט מודרניות באות במקומה תחמוצות אחרות, למשל של טיטניום.",
      },
    },
  ],
  related: [
    "optical-dispersion-term",
    "refractive-index",
    "thin-lens",
    "focal-length",
    "anomalous-dispersion",
    "spectral-line",
    "telescope",
  ],
  links: [
    {
      url: "https://media.schott.com/api/public/content/aaa572afd854434fb7b3faa4bc46103f",
      label: {
        en: "TIE-29: Refractive index and dispersion",
        he: "⁦TIE-29⁩: מקדם שבירה ונפיצה",
      },
      publisher: "SCHOTT",
    },
    {
      url: "https://github.com/polyanskiy/refractiveindex.info-database",
      label: {
        en: "Sellmeier coefficients of the Schott glasses, calcium fluoride, silica, water and diamond",
        he: "מקדמי זלמאייר של זכוכיות שוט, סידן פלואורי, סיליקה, מים ויהלום",
      },
      publisher: "refractiveindex.info",
    },
    {
      url: "https://doi.org/10.12693/APhysPolA.116.585",
      label: { en: "Dispersion properties of optical polymers", he: "תכונות הנפיצה של פולימרים אופטיים" },
      publisher: "Acta Physica Polonica A",
    },
    {
      url: "https://archive.org/details/jenaglassitsscie00hoveuoft",
      label: {
        en: "Hovestadt, Jena Glass: the work of Abbe and Schott and the catalogue of 1886",
        he: "הובשטאט, ⁦Jena Glass⁩: העבודה של אבה ושוט והקטלוג מ־1886",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/Dollond,_John",
      label: { en: "John Dollond and Chester Moor Hall", he: "ג׳ון דולונד וצ׳סטר מור הול" },
      publisher: "Dictionary of National Biography",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fraunhofer_lines",
      label: { en: "The Fraunhofer lines and their letters", he: "קווי פראונהופר והאותיות שלהם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://history.aip.org/catalog/icos/2702.html",
      label: { en: "The Jena glassworks, 1884 onwards", he: "מפעל הזכוכית ביינה, מ־1884" },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://en.wikipedia.org/wiki/CR-39",
      label: { en: "CR-39, the plastic of spectacle lenses", he: "⁦CR-39⁩, הפלסטיק של עדשות משקפיים" },
      publisher: "Wikipedia",
    },
  ],
};
