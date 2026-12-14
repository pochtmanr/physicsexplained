import type { TermArticle } from "./types";

export const telescope: TermArticle = {
  seo: {
    title: {
      en: "Telescope: How It Works, Types, Resolution and History",
      he: "טלסקופ: איך הוא עובד, סוגים, כושר הפרדה והיסטוריה",
    },
    description: {
      en: "How a telescope works: lenses against mirrors, magnification, light gathering and the diffraction limit, from Lippershey and Galileo to Hubble and Webb.",
      he: "איך עובד טלסקופ: עדשות מול מראות, הגדלה, איסוף אור וגבול העקיפה, מליפרסהיי וגלילאו ועד האבל ו־Webb.",
    },
  },
  definition: [
    {
      en: "A telescope is an instrument that collects light from something distant and forms a sharp image of it. It shows things too faint and too finely detailed for the eye alone.",
      he: "טלסקופ הוא מכשיר שאוסף אור מגוף רחוק ויוצר ממנו תמונה חדה. הוא מראה דברים חלשים מדי ופרטים קטנים מדי לעין לבדה.",
    },
    {
      en: "Magnification is the least important thing about it. The number that matters is the *aperture*, the diameter $D$ of the main lens or mirror. A wider aperture collects more light, in proportion to $D^2$, so it shows fainter things. It also separates finer detail, because the spreading of light at the edge of the opening sets a smallest angle of about $1.22\\,\\lambda/D$. Magnify beyond that and you only get a bigger blur.",
      he: "ההגדלה היא הדבר הכי פחות חשוב בו. המספר שקובע הוא *המפתח*, הקוטר $D$ של העדשה או המראה הראשית. מפתח רחב יותר אוסף יותר אור, ביחס ישר ל־$D^2$, ולכן מראה דברים חלשים יותר. הוא גם מפריד פרטים קטנים יותר, כי האור מתפזר בשולי הפתח, וההתפזרות הזאת קובעת זווית קטנה ביותר של בערך $1.22\\,\\lambda/D$. הגדילו מעבר לזה, ותקבלו רק מריחה גדולה יותר.",
    },
    {
      en: "A telescope for the eye has two parts. The *objective*, a lens or a curved mirror, gathers the light and brings it to a focus. The *eyepiece* is a small lens used as a magnifying glass on that image. Swap the eyepiece and the magnification changes; the aperture stays what it was.",
      he: "בטלסקופ שמסתכלים דרכו בעין יש שני חלקים. *העצמית*, עדשה או מראה קעורה, אוספת את האור וממקדת אותו. *העינית* היא עדשה קטנה שמשמשת זכוכית מגדלת לתמונה הזאת. החליפו את העינית וההגדלה תשתנה; המפתח יישאר כפי שהיה.",
    },
    {
      scene: "TelescopeRaysScene",
      caption: {
        en: "Light paths through a refractor and a Newtonian reflector. Two stars half a degree apart send in parallel beams. The telescope brings each to its own focus, and they leave with the angle between them magnified.",
        he: "מסלולי האור בטלסקופ עדשות ובטלסקופ ניוטוני. שני כוכבים במרחק חצי מעלה זה מזה שולחים אלומות מקבילות. הטלסקופ ממקד כל אחת בנקודה משלה, והן יוצאות כשהזווית ביניהן מוגדלת.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Lenses or mirrors", he: "עדשות או מראות" },
      blocks: [
        {
          en: "A *refractor* uses a lens. Galileo's had a concave eyepiece, which gives an upright view but a narrow field. [[person:johannes-kepler|Kepler]] showed in 1611 that two convex lenses give a wider field. The image is upside down, which matters little for a star. This is the refractor in the figure.",
          he: "*רפרקטור* הוא טלסקופ עם עדשה. בטלסקופ של גלילאו הייתה עינית קעורה, שנותנת תמונה ישרה אבל שדה ראייה צר. [[person:johannes-kepler|קפלר]] הראה ב־1611 ששתי עדשות קמורות נותנות שדה רחב יותר. התמונה הפוכה, אבל לכוכב זה לא ממש משנה. זה הרפרקטור שבאיור.",
        },
        {
          en: "Early refractors had a fault no lens maker could polish away. Glass bends blue light more than red, an effect called [[term:optical-dispersion-term|dispersion]], so a single lens brings each colour to a different focus and every bright star wears a coloured fringe. Very long telescopes hid the problem, and by the 1670s some were over 40 m long and hung from masts. A pair of matched lenses, crown and flint glass, removes most of the fringe, but that came only in the eighteenth century.",
          he: "ברפרקטורים המוקדמים היה פגם ששום ליטוש לא יכול היה לסלק. זכוכית שוברת אור כחול יותר מאור אדום, תופעה שנקראת [[term:optical-dispersion-term|נפיצה]], ולכן עדשה יחידה ממקדת כל צבע במקום אחר, וסביב כל כוכב בהיר נוצרת הילה צבעונית. טלסקופים ארוכים מאוד הסתירו את הבעיה, ובשנות ה־70 של המאה ה־17 היו כאלה באורך של יותר מ־40 מטרים, תלויים על תרנים. זוג עדשות מותאמות, מזכוכית קראון ומזכוכית פלינט, מסלק את רוב ההילה, אבל זה הגיע רק במאה ה־18.",
        },
        {
          en: "[[person:isaac-newton|Newton]] went round the problem. A mirror reflects every colour at the same angle, so it has no colour fringe at all. In 1668 he built a telescope about 16 cm long around a concave metal mirror with an opening of 1.3 inches, or 33 mm. A small flat mirror at 45 degrees turned the light out through the side of the tube to the eyepiece. He reported a magnification of 35 to 40. His second one, shown to the Royal Society at the end of 1671, made his name.",
          he: "[[person:isaac-newton|ניוטון]] עקף את הבעיה. מראה מחזירה כל צבע באותה זווית, ולכן אין לה הילה צבעונית כלל. ב־1668 הוא בנה טלסקופ באורך של כ־16 ס״מ סביב מראת מתכת קעורה עם מפתח של 1.3 אינץ׳, כלומר 33 מ״מ. מראה שטוחה קטנה בזווית של 45 מעלות הוציאה את האור דרך דופן הצינור אל העינית. הוא דיווח על הגדלה של פי 35 עד 40. הטלסקופ השני שלו, שהוצג לחברה המלכותית בסוף 1671, עשה לו שם.",
        },
        {
          picture: 0,
          size: [1357, 1536],
          focus: "50% 15%",
          works: "TelescopeRaysScene",
          caption: {
            en: "A small reflector of Newton's design. Light enters the open end, returns from the mirror at the closed end and leaves through the eyepiece on the side of the tube. The whole instrument sits on a ball joint.",
            he: "טלסקופ מראות קטן לפי התכנון של ניוטון. האור נכנס בקצה הפתוח, חוזר מהמראה שבקצה הסגור ויוצא דרך העינית שבדופן הצינור. המכשיר כולו יושב על מפרק כדורי.",
          },
        },
        {
          en: "Nearly every large telescope since the early twentieth century has been a reflector, for three reasons. A mirror has no colour fringe. It can be supported across its whole back, while a lens is held only by its rim and sags under its own weight. And light never passes through it, so the glass need not be flawless inside and absorbs nothing. The largest refractor for astronomy, at Yerkes Observatory, stopped at 1.02 m in 1897. Single mirrors now exceed 8 m.",
          he: "כמעט כל טלסקופ גדול מאז תחילת המאה ה־20 הוא *רפלקטור*, טלסקופ מראות, משלוש סיבות. למראה אין הילה צבעונית. אפשר לתמוך בה לכל רוחב הגב שלה, בעוד שעדשה נתמכת רק בשפה ושוקעת תחת משקלה. והאור אף פעם לא עובר דרכה, ולכן הזכוכית לא צריכה להיות מושלמת בפנים והיא לא בולעת דבר. הרפרקטור האסטרונומי הגדול ביותר, במצפה יירקס, נעצר ב־1.02 מ׳ ב־1897. היום יש מראות יחידות של יותר מ־8 מ׳.",
        },
        {
          picture: 1,
          size: [2000, 1500],
          works: "TelescopeRaysScene",
          caption: {
            en: "A home telescope on its mount. The long tube is a refractor, with the lens at the top and the eyepiece at the bottom. The small tube beside it is a finder, with low power and a wide field for aiming.",
            he: "טלסקופ ביתי על הכן שלו. הצינור הארוך הוא רפרקטור, שהעדשה שלו למעלה והעינית למטה. הצינור הקטן שלצידו הוא טלסקופ כוונת, עם הגדלה קטנה ושדה רחב לכיוון.",
          },
        },
        {
          en: "Most reflectors fold the light differently from Newton's. In a *Cassegrain* a small convex mirror sends the beam back through a hole in the main one, which packs a long [[term:focal-length|focal length]] into a short tube. The *Ritchey–Chrétien* version, with two hyperbolic mirrors, keeps stars sharp across a wider field; Hubble is one. Compact amateur telescopes often add a thin corrector plate in front, which allows a cheaper spherical mirror.",
          he: "ברוב הרפלקטורים האור מתקפל אחרת מאשר אצל ניוטון. ב*קסגריין* מראה קמורה קטנה שולחת את האלומה בחזרה דרך חור במראה הראשית, וכך [[term:focal-length|אורך מוקד]] גדול נכנס לצינור קצר. בגרסת *ריצ׳י–קרטיין*, עם שתי מראות היפרבוליות, הכוכבים נשארים חדים בשדה רחב יותר; האבל הוא כזה. בטלסקופים קומפקטיים לחובבים מוסיפים לעיתים קרובות לוח תיקון דק מלפנים, שמאפשר מראה כדורית וזולה יותר.",
        },
        {
          en: "For a beginner both kinds work well. A small refractor is sturdy and needs little care. A Newtonian gives the most aperture for the money.",
          he: "למתחילים שני הסוגים טובים. רפרקטור קטן הוא עמיד ודורש מעט טיפול. טלסקופ ניוטוני נותן את המפתח הגדול ביותר במחיר נתון.",
        },
      ],
    },
    {
      title: { en: "What limits the detail", he: "מה מגביל את הפרטים" },
      blocks: [
        {
          en: "Light is a wave, and it spreads when it passes through an opening. This is [[term:diffraction-em|diffraction]]. Even a perfect telescope turns a star into a small disc with faint rings round it, called the Airy pattern. The wider the aperture, the smaller the disc. The longer the [[term:wavelength|wavelength]], the larger.",
          he: "אור הוא גל, והוא מתפזר כשהוא עובר דרך פתח. זו [[term:diffraction-em|עקיפה]]. גם טלסקופ מושלם הופך כוכב לדיסקה קטנה עם טבעות חלשות סביבה, שנקראת תבנית איירי. ככל שהמפתח רחב יותר, הדיסקה קטנה יותר. ככל ש[[term:wavelength|אורך הגל]] ארוך יותר, היא גדולה יותר.",
        },
        {
          en: "Two stars count as just resolved when the centre of one disc falls on the first dark ring of the other. [[person:john-william-strutt-rayleigh|Lord Rayleigh]] chose this rule, and it gives the factor 1.22. Between the two peaks the light then dips by about a quarter, enough for the eye to see two stars.",
          he: "שני כוכבים נחשבים מופרדים בקושי כשמרכז הדיסקה של האחד נופל על הטבעת הכהה הראשונה של השני. [[person:john-william-strutt-rayleigh|לורד ריילי]] בחר בכלל הזה, והוא נותן את הגורם 1.22. בין שני השיאים האור יורד אז בכרבע, וזה מספיק כדי שהעין תראה שני כוכבים.",
        },
        {
          scene: "TelescopeResolutionScene",
          caption: {
            en: "Two stars merge and split. Above, the pattern a round aperture makes of two equal stars, and the brightness along the line through them. The graph compares real telescopes with the limit set by diffraction and the limit set by the air.",
            he: "שני כוכבים מתמזגים ונפרדים. למעלה, התבנית שמפתח עגול יוצר משני כוכבים שווים, והבהירות לאורך הקו שעובר דרכם. הגרף משווה טלסקופים אמיתיים לגבול שקובעת העקיפה ולגבול שקובע האוויר.",
          },
        },
        {
          en: "From the ground the air is usually the stricter limit. Moving cells of warm and cool air bend the light by changing amounts, and a star becomes a trembling patch. Astronomers call this *seeing*. At the best mountain sites the patch is a little under one arcsecond wide; at a back garden it is often two or more. A 20 cm telescope already matches the first figure, so a 10 m telescope without help sees far fainter things but hardly finer ones.",
          he: "מהקרקע האוויר הוא בדרך כלל הגבול המחמיר יותר. תאים נעים של אוויר חם וקר שוברים את האור במידה משתנה, והכוכב הופך לכתם רועד. האסטרונומים קוראים לזה *ראות* (seeing). באתרי ההרים הטובים ביותר רוחב הכתם קצת פחות משניית קשת אחת; בחצר הבית הוא לרוב שתיים או יותר. טלסקופ של 20 ס״מ כבר מגיע למספר הראשון, ולכן טלסקופ של 10 מ׳ בלי עזרה רואה דברים חלשים הרבה יותר, אבל כמעט לא פרטים קטנים יותר.",
        },
        {
          en: "Help exists. *Adaptive optics* measures the distortion on a bright star, or on an artificial star made by a laser high in the atmosphere, and bends a thin mirror hundreds of times a second to undo it. In 2018 the 8.2 m Very Large Telescope took pictures of Neptune this way that were sharper than Hubble's. The correction works over a small patch of sky and is easiest in the infrared.",
          he: "יש עזרה. *אופטיקה מסתגלת* מודדת את העיוות על כוכב בהיר, או על כוכב מלאכותי שלייזר יוצר גבוה באטמוספרה, ומכופפת מראה דקה מאות פעמים בשנייה כדי לבטל אותו. ב־2018 צילם כך ה־Very Large Telescope, שקוטר מראתו 8.2 מ׳, תמונות של נפטון חדות מאלה של האבל. התיקון פועל על אזור קטן של השמיים, והכי קל לבצע אותו באינפרה־אדום.",
        },
      ],
    },
    {
      title: { en: "Telescopes in space", he: "טלסקופים בחלל" },
      blocks: [
        {
          en: "Going above the air solves more than the blur. The atmosphere stops X-rays and most ultraviolet light, lets infrared through only in certain bands, and glows in the infrared itself.",
          he: "היציאה אל מעבר לאוויר פותרת יותר מאשר את הטשטוש. האטמוספרה עוצרת קרני X ואת רוב האור העל־סגול, מעבירה אינפרה־אדום רק בתחומים מסוימים, וזוהרת בעצמה באינפרה־אדום.",
        },
        {
          en: "The Hubble Space Telescope has circled the Earth since 1990. Its 2.4 m mirror can separate about 0.05 arcseconds in visible light. The mirror had been ground precisely to slightly the wrong shape, too flat at the edge by a small fraction of the width of a hair. Astronauts fitted corrective optics in 1993, and serviced the telescope four more times up to 2009.",
          he: "טלסקופ החלל האבל מקיף את כדור הארץ מאז 1990. המראה שלו, בקוטר 2.4 מ׳, מפרידה כ־0.05 שניות קשת באור נראה. המראה לוטשה בדייקנות לצורה מעט שגויה, שטוחה מדי בשוליים בחלק זעיר מעוביה של שערה. אסטרונאוטים התקינו אופטיקה מתקנת ב־1993, וטיפלו בטלסקופ עוד ארבע פעמים עד 2009.",
        },
        {
          en: "The James Webb Space Telescope, launched on 25 December 2021, was built for the infrared. Light from the first galaxies set out as ultraviolet and visible light and has been stretched by the [[term:cosmological-redshift|expansion of the universe]]. Infrared also passes through dust that hides young stars, and carries the marks of gases such as water vapour and carbon dioxide in the atmospheres of distant planets.",
          he: "טלסקופ החלל ג׳יימס וב, ששוגר ב־25 בדצמבר 2021, נבנה לאינפרה־אדום. האור מהגלקסיות הראשונות יצא לדרך כאור על־סגול ונראה, ו[[term:cosmological-redshift|התפשטות היקום]] מתחה אותו. אינפרה־אדום גם עובר דרך אבק שמסתיר כוכבים צעירים, ונושא את הסימנים של גזים כמו אדי מים ופחמן דו־חמצני באטמוספרות של כוכבי לכת רחוקים.",
        },
        {
          en: "A warm telescope would be blinded by its own infrared glow, so Webb hides behind a five-layer sunshield of about 21 by 14 m. The sunlit side can pass 100 °C, while the mirror stays below 50 K, or −223 °C. The mirror was too wide for any rocket. It flew folded and was aligned in space, segment by segment, until 18 mirrors acted as one.",
          he: "טלסקופ חם היה מסתנוור מהזוהר האינפרה־אדום של עצמו, ולכן וב מסתתר מאחורי מגן שמש בן חמש שכבות, בגודל של כ־21 על 14 מ׳. הצד המואר יכול לעבור 100 °C, בעוד שהמראה נשארת מתחת ל־50 K, כלומר ⁦−223 °C⁩. המראה הייתה רחבה מדי לכל רקטה. היא טסה מקופלת ויושרה בחלל, מקטע אחר מקטע, עד ש־18 מראות פעלו כאחת.",
        },
        {
          picture: 2,
          size: [2560, 1920],
          works: "TelescopeResolutionScene",
          caption: {
            en: "The James Webb Space Telescope. Eighteen gold-coated segments of beryllium work as one mirror 6.5 m across. The layered sheet below is the sunshield, which always faces the Sun.",
            he: "טלסקופ החלל ג׳יימס וב. שמונה־עשר מקטעי בריליום מצופים זהב פועלים כמראה אחת בקוטר 6.5 מ׳. היריעה הרב־שכבתית שמתחת היא מגן השמש, שפונה תמיד אל השמש.",
          },
        },
        {
          en: "Webb orbits around L2, one of the [[term:lagrange-points|Lagrange points]], 1.5 million km from Earth on the side away from the Sun. From there the Sun, Earth and Moon all lie in roughly the same direction, so one shield blocks all three. L2 is not a resting place. It is an unstable balance, like a ball on a saddle, and Webb fires its thrusters every few weeks to stay near it. Nor does it hide in the Earth's shadow: its wide loop round L2 is chosen to avoid the shadow, because it runs on sunlight.",
          he: "וב נע סביב L2, אחת מ[[term:lagrange-points|נקודות לגראנז׳]], במרחק 1.5 מיליון ק״מ מכדור הארץ, בצד הרחוק מהשמש. משם השמש, כדור הארץ והירח נמצאים בערך באותו כיוון, ולכן מגן אחד חוסם את שלושתם. L2 אינה מקום מנוחה. זה שיווי משקל לא יציב, כמו כדור על אוכף, ווב מפעיל את המנועים שלו כל כמה שבועות כדי להישאר קרוב אליה. הוא גם לא מסתתר בצל של כדור הארץ: הלולאה הרחבה שלו סביב L2 נבחרה כדי להתרחק מהצל, כי הוא פועל על אור שמש.",
        },
        {
          en: "In 2025 Webb confirmed a galaxy whose light left it about 280 million years after the Big Bang, the most distant known at the time.",
          he: "ב־2025 אישר וב גלקסיה שהאור שלה יצא לדרך כ־280 מיליון שנה אחרי המפץ הגדול, הרחוקה ביותר שהייתה ידועה אז.",
        },
      ],
    },
    {
      title: { en: "Beyond visible light", he: "מעבר לאור הנראה" },
      blocks: [
        {
          en: "The same idea works across the [[term:em-spectrum|electromagnetic spectrum]]. Radio waves are long, so radio telescopes must be huge, or must combine many dishes as an [[term:interferometer|interferometer]]. The Event Horizon Telescope links observatories on several continents into one aperture nearly as wide as the Earth. X-rays go straight into an ordinary mirror, so X-ray telescopes let them graze nested metal surfaces at very small angles.",
          he: "אותו רעיון עובד בכל [[term:em-spectrum|הספקטרום האלקטרומגנטי]]. גלי רדיו הם ארוכים, ולכן טלסקופי רדיו חייבים להיות ענקיים, או לחבר צלחות רבות ל[[term:interferometer|אינטרפרומטר]]. טלסקופ אופק האירועים מחבר מצפים בכמה יבשות למפתח אחד, רחב כמעט ככדור הארץ. קרני X חודרות ישר לתוך מראה רגילה, ולכן בטלסקופים של קרני X הן מחליקות בזוויות קטנות מאוד על משטחי מתכת המסודרים זה בתוך זה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\theta_{\\min} = 1.22\\,\\dfrac{\\lambda}{D}",
      text: {
        en: "The diffraction limit: the smallest angle, in radians, that an aperture D can separate at wavelength λ. For green light this is about 0.14 arcseconds divided by the aperture in metres.",
        he: "גבול העקיפה: הזווית הקטנה ביותר, ברדיאנים, שמפתח D יכול להפריד באורך גל λ. באור ירוק זה בערך 0.14 שניות קשת חלקי המפתח במטרים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    },
    {
      tex: "M = \\dfrac{f_{\\text{o}}}{f_{\\text{e}}}",
      text: {
        en: "Magnification is the focal length of the objective divided by that of the eyepiece. A shorter eyepiece magnifies more.",
        he: "ההגדלה היא אורך המוקד של העצמית חלקי אורך המוקד של העינית. עינית קצרה יותר מגדילה יותר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    },
    {
      tex: "\\dfrac{P}{P_{\\text{eye}}} = \\left(\\dfrac{D}{d_{\\text{pupil}}}\\right)^{2}",
      text: {
        en: "Light gathered compared with the eye. A dark-adapted pupil is about 7 mm wide, so a 70 mm telescope collects 100 times as much.",
        he: "כמות האור שנאספת לעומת העין. אישון שהסתגל לחושך הוא ברוחב של כ־7 מ״מ, ולכן טלסקופ של 70 מ״מ אוסף פי 100.",
      },
    },
    {
      tex: "d_{\\text{exit}} = \\dfrac{D}{M}",
      text: {
        en: "The width of the beam that leaves the eyepiece, called the exit pupil. If it is wider than the pupil of the eye, some of the light is wasted.",
        he: "רוחב האלומה שיוצאת מהעינית, שנקרא אישון היציאה. אם הוא רחב מאישון העין, חלק מהאור מתבזבז.",
      },
    },
  ],
  table: {
    title: { en: "Famous telescopes and their limits", he: "טלסקופים מפורסמים והגבולות שלהם" },
    intro: {
      en: "The last column is the diffraction limit in arcseconds, 1.22 λ/D, for green light of 550 nm, except Webb, which is given at 2 µm in the infrared. For a telescope on the ground it is what the optics would allow without the air. One arcsecond is the width of a hair seen from about 15 m.",
      he: "העמודה האחרונה היא גבול העקיפה בשניות קשת, 1.22 λ/D, לאור ירוק של 550 nm, מלבד וב, שהערך שלו ניתן ל־2 µm באינפרה־אדום. לטלסקופ על הקרקע זה מה שהאופטיקה הייתה מאפשרת בלי האוויר. שניית קשת אחת היא הרוחב של שערה ממרחק של כ־15 מ׳.",
    },
    header: [
      { en: "Telescope", he: "טלסקופ" },
      { en: "Year", he: "שנה" },
      { en: "Aperture", he: "מפתח" },
      { en: "Type", he: "סוג" },
      { en: "Diffraction limit", he: "גבול העקיפה" },
    ],
    rows: [
      [
        { en: "Galileo (lens stopped down)", he: "גלילאו (עדשה מוצרת)" },
        { en: "about 1610", he: "סביב 1610" },
        "15 mm",
        { en: "Refractor", he: "רפרקטור" },
        "9.2″",
      ],
      [{ en: "Newton", he: "ניוטון" }, "1668", "33 mm", { en: "Reflector", he: "רפלקטור" }, "4.2″"],
      [
        { en: "Herschel's 40-foot", he: "טלסקופ 40 הרגל של הרשל" },
        "1789",
        "1.22 m",
        { en: "Reflector", he: "רפלקטור" },
        "0.11″",
      ],
      [{ en: "Yerkes", he: "יירקס" }, "1897", "1.02 m", { en: "Refractor", he: "רפרקטור" }, "0.14″"],
      [
        { en: "Hooker, Mount Wilson", he: "הוקר, הר וילסון" },
        "1917",
        "2.54 m",
        { en: "Reflector", he: "רפלקטור" },
        "0.054″",
      ],
      [{ en: "Hale, Palomar", he: "הייל, פאלומר" }, "1948", "5.08 m", { en: "Reflector", he: "רפלקטור" }, "0.027″"],
      [{ en: "Hubble", he: "האבל" }, "1990", "2.4 m", { en: "Reflector, in space", he: "רפלקטור, בחלל" }, "0.058″"],
      [
        { en: "Keck I, Hawaii", he: "קק 1, הוואי" },
        "1993",
        "10 m",
        { en: "Reflector, 36 segments", he: "רפלקטור, 36 מקטעים" },
        "0.014″",
      ],
      [
        { en: "James Webb (at 2 µm)", he: "ג׳יימס וב (ב־2 µm)" },
        "2021",
        "6.5 m",
        { en: "Reflector, 18 segments, in space", he: "רפלקטור, 18 מקטעים, בחלל" },
        "0.077″",
      ],
    ],
  },
  timeline: [
    {
      year: "1608",
      title: { en: "A patent application", he: "בקשת פטנט" },
      text: {
        en: "On 2 October the spectacle maker Hans Lippershey asks the Dutch States General for a patent on a device for seeing distant things as if nearby. It is refused: others claim the invention too, and it is easy to copy.",
        he: "ב־2 באוקטובר יצרן המשקפיים הנס ליפרסהיי מבקש מאספת המעמדות ההולנדית פטנט על מכשיר שמראה דברים רחוקים כאילו הם קרובים. הבקשה נדחית: גם אחרים טוענים להמצאה, וקל להעתיק אותה.",
      },
    },
    {
      year: { en: "1609 to 1610", he: "1609 עד 1610" },
      title: { en: "Galileo looks up", he: "גלילאו מביט למעלה" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] builds his own, reaching a magnification of about 20. His *Sidereus Nuncius* of 1610 reports mountains on the Moon, four moons of Jupiter and countless new stars. He sees the phases of Venus later that year.",
        he: "[[person:galileo-galilei|גלילאו]] בונה טלסקופים משלו ומגיע להגדלה של כפי 20. ספרו *Sidereus Nuncius* מ־1610 מדווח על הרים בירח, על ארבעה ירחים של צדק ועל אינספור כוכבים חדשים. מאוחר יותר באותה שנה הוא רואה את המופעים של נוגה.",
      },
    },
    {
      year: "1611",
      title: { en: "Kepler's design", he: "התכנון של קפלר" },
      text: {
        en: "In *Dioptrice* Kepler explains how lenses form images and describes a telescope of two convex lenses. Others build it.",
        he: "ב־*Dioptrice* קפלר מסביר איך עדשות יוצרות תמונות, ומתאר טלסקופ משתי עדשות קמורות. אחרים בונים אותו.",
      },
    },
    {
      year: "1668",
      title: { en: "Newton's reflector", he: "הרפלקטור של ניוטון" },
      text: {
        en: "The first working telescope with a mirror in place of the main lens.",
        he: "הטלסקופ הפעיל הראשון עם מראה במקום העדשה הראשית.",
      },
    },
    {
      year: { en: "1781 to 1789", he: "1781 עד 1789" },
      title: { en: "Herschel", he: "הרשל" },
      text: {
        en: "William Herschel finds Uranus on 13 March 1781 with a reflector of 6.2 inches that he made himself. His 40-foot telescope of 1789, with a mirror four feet wide, is the largest in the world for half a century, but clumsy and little used.",
        he: "ויליאם הרשל מגלה את אורנוס ב־13 במרץ 1781 ברפלקטור של 6.2 אינץ׳ שבנה בעצמו. טלסקופ 40 הרגל שלו מ־1789, עם מראה ברוחב ארבע רגל, הוא הגדול בעולם במשך חצי מאה, אבל מסורבל וכמעט לא בשימוש.",
      },
    },
    {
      year: { en: "1897 to 1948", he: "1897 עד 1948" },
      title: { en: "Yerkes, Hooker, Hale", he: "יירקס, הוקר, הייל" },
      text: {
        en: "The refractor reaches its limit at Yerkes. With the 2.5 m Hooker mirror [[person:edwin-hubble|Edwin Hubble]] shows in the 1920s that Andromeda is another galaxy. The 5.1 m Hale telescope opens at Palomar in 1948.",
        he: "הרפרקטור מגיע לגבול שלו ביירקס. בעזרת מראת הוקר, בקוטר 2.5 מ׳, [[person:edwin-hubble|אדווין האבל]] מראה בשנות ה־20 של המאה ה־20 שאנדרומדה היא גלקסיה אחרת. טלסקופ הייל, בקוטר 5.1 מ׳, נפתח בפאלומר ב־1948.",
      },
    },
    {
      year: "1990",
      title: { en: "Hubble", he: "האבל" },
      text: {
        en: "A 2.4 m telescope above the air. Smaller observatories had gone before it, starting with NASA's OAO-2 in 1968.",
        he: "טלסקופ של 2.4 מ׳ מעל האוויר. לפניו שוגרו מצפים קטנים יותר, החל ב־OAO-2 של נאס״א ב־1968.",
      },
    },
    {
      year: { en: "2021 to 2022", he: "2021 עד 2022" },
      title: { en: "James Webb", he: "ג׳יימס וב" },
      text: {
        en: "Launched on 25 December 2021, it reaches L2 a month later and begins science in July 2022. On the ground, the 39 m Extremely Large Telescope is planned to see first light in 2029.",
        he: "הוא משוגר ב־25 בדצמבר 2021, מגיע ל־L2 חודש אחר כך ומתחיל לאסוף נתונים מדעיים ביולי 2022. על הקרקע, ה־Extremely Large Telescope, בקוטר 39 מ׳, אמור לראות אור ראשון ב־2029.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How does a telescope work?", he: "איך עובד טלסקופ?" },
      answer: {
        en: "A large lens or curved mirror collects light and brings it to a focus, forming a small image. An eyepiece magnifies that image, or a camera records it.",
        he: "עדשה גדולה או מראה קעורה אוספת אור וממקדת אותו, וכך נוצרת תמונה קטנה. עינית מגדילה את התמונה, או שמצלמה קולטת אותה.",
      },
    },
    {
      question: {
        en: "What is the difference between a refractor and a reflector?",
        he: "מה ההבדל בין רפרקטור לרפלקטור?",
      },
      answer: {
        en: "A refractor gathers light with a lens, a reflector with a curved mirror. Mirrors show no colour fringes and can be made much larger, so all big modern telescopes are reflectors.",
        he: "רפרקטור אוסף אור בעדשה, ורפלקטור במראה קעורה. למראות אין הילות צבעוניות ואפשר לייצר אותן גדולות הרבה יותר, ולכן כל הטלסקופים הגדולים המודרניים הם רפלקטורים.",
      },
    },
    {
      question: { en: "Who invented the telescope?", he: "מי המציא את הטלסקופ?" },
      answer: {
        en: "Nobody knows for certain. The first record is Hans Lippershey's patent application in the Netherlands in October 1608. Galileo improved it in 1609 and was the first to publish what it showed in the sky.",
        he: "אף אחד לא יודע בוודאות. התיעוד הראשון הוא בקשת הפטנט של הנס ליפרסהיי בהולנד באוקטובר 1608. גלילאו שיפר אותו ב־1609, והיה הראשון שפרסם מה רואים בו בשמיים.",
      },
    },
    {
      question: {
        en: "What magnification do I need to see Saturn's rings?",
        he: "איזו הגדלה צריך כדי לראות את הטבעות של שבתאי?",
      },
      answer: {
        en: "About 25 to 50 times is enough, with a steady mount and an aperture of 50 mm or more. More power helps only up to about twice the aperture in millimetres, so 120 times for a 60 mm telescope.",
        he: "הגדלה של פי 25 עד 50 מספיקה, עם כן יציב ומפתח של 50 מ״מ או יותר. הגדלה נוספת עוזרת רק עד כפליים מהמפתח במילימטרים, כלומר פי 120 לטלסקופ של 60 מ״מ.",
      },
    },
  ],
  related: ["focal-length", "diffraction-em", "thin-lens", "optical-dispersion-term", "lagrange-points", "interferometer", "em-spectrum", "cosmological-redshift"],
  links: [
    {
      url: "https://imss.fi.it/news/cielimedicei/01/estrumento3.html",
      label: {
        en: "Galileo's telescope: lenses, aperture and power",
        he: "הטלסקופ של גלילאו: עדשות, מפתח והגדלה",
      },
      publisher: "Museo Galileo",
    },
    {
      url: "https://history.aip.org/exhibits/cosmology/tools/tools-early-reflectors.htm",
      label: { en: "The first reflecting telescopes", he: "טלסקופי המראות הראשונים" },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://www.rmg.co.uk/stories/space-astronomy/astronomy/discovery-uranus",
      label: { en: "The discovery of Uranus", he: "גילוי אורנוס" },
      publisher: "Royal Museums Greenwich",
    },
    {
      url: "https://sites.astro.caltech.edu/palomar/about/telescopes/hale.html",
      label: { en: "The 200-inch Hale Telescope", he: "טלסקופ הייל, 200 אינץ׳" },
      publisher: "Palomar Observatory, Caltech",
    },
    {
      url: "https://science.nasa.gov/mission/webb/webbs-sunshield/",
      label: { en: "Webb's sunshield", he: "מגן השמש של וב" },
      publisher: "NASA",
    },
    {
      url: "https://jwst-docs.stsci.edu/jwst-observatory-characteristics/jwst-orbit",
      label: { en: "Webb's orbit around L2", he: "המסלול של וב סביב L2" },
      publisher: "Space Telescope Science Institute",
    },
  ],
};
