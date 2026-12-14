import type { TermArticle } from "./types";

export const redshift: TermArticle = {
  seo: {
    title: {
      en: "Redshift Explained: What z Means and Its Three Causes",
      he: "הסחה לאדום: מה אומר z ומהן שלוש הסיבות שלה",
    },
    description: {
      en: "Redshift is light arriving with a longer wavelength than it was sent with. See what z = 1 means, the three causes, and the largest redshift known.",
      he: "הסחה לאדום היא אור שמגיע באורך גל ארוך מזה שנשלח. ראו מה פירוש z = 1, מהן שלוש הסיבות, ומהי ההסחה הגדולה ביותר הידועה.",
    },
  },
  definition: [
    {
      en: "Redshift is the lengthening of light's wavelength between the moment it is sent and the moment it arrives. It is written $z$: the change in wavelength divided by the original wavelength, so $z = 0.1$ means that every wave arrives 10% longer.",
      he: "הסחה לאדום היא התארכות של אורך הגל של האור בין הרגע שנשלח לרגע שהגיע. מסמנים אותה ב־$z$: השינוי באורך הגל חלקי אורך הגל המקורי, ולכן $z = 0.1$ אומר שכל גל מגיע ארוך ב־10%.",
    },
    {
      en: "Three things can cause it. The source may be moving away from us, the space between may have expanded while the light was travelling, or the light may have climbed out of strong gravity. The opposite, light that arrives with a shorter wavelength, is called a [[term:blueshift|blueshift]] and gets a negative $z$.",
      he: "שלושה דברים יכולים לגרום לה. ייתכן שהמקור מתרחק מאיתנו, שהמרחב שבינינו התפשט בזמן שהאור היה בדרך, או שהאור טיפס החוצה מכבידה חזקה. ההפך, אור שמגיע באורך גל קצר יותר, נקרא [[term:blueshift|הסחה לכחול]] ומקבל $z$ שלילי.",
    },
    {
      en: "The name comes from visible light, where red has the longest waves. It does not mean that the light turns red. The whole spectrum moves towards longer waves, invisible parts included, and the same word is used for radio waves and X-rays.",
      he: "השם בא מהאור הנראה, שבו לאדום יש הגלים הארוכים ביותר. הוא לא אומר שהאור נעשה אדום. כל הספקטרום זז לעבר גלים ארוכים יותר, כולל החלקים הבלתי נראים, ואותה מילה משמשת גם לגלי רדיו ולקרני רנטגן.",
    },
    {
      scene: "RedshiftSpectrumScene",
      caption: {
        en: "The spectrum of a galaxy, as sent and as received. Raise the redshift and every line moves by the same factor, 1 + z. The pattern keeps its shape, and that is how astronomers recognise lines that are far from their usual places.",
        he: "הספקטרום של גלקסיה, כפי שנשלח וכפי שהתקבל. הגדילו את ההסחה וכל קו זז באותו גורם, ⁦1 + z⁩. הדפוס שומר על צורתו, וכך אסטרונומים מזהים קווים שנמצאים רחוק מהמקום הרגיל שלהם.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What z = 1 means", he: "מה פירוש ⁦z = 1⁩" },
      blocks: [
        {
          en: "At $z = 1$ the light arrives with twice its original wavelength. The useful number is $1 + z$, the stretch factor: 2 at $z = 1$, and 4 at $z = 3$.",
          he: "ב־$z = 1$ האור מגיע באורך גל כפול מהמקורי. המספר השימושי הוא $1 + z$, גורם המתיחה: 2 ב־$z = 1$, ו־4 ב־$z = 3$.",
        },
        {
          en: "For distant galaxies the same number measures the universe. Light on its way through expanding space stretches along with it, so the stretch factor also tells how much space has grown. Light with $z = 1$ left when galaxies far apart from each other were half as distant as they are now. This reading needs no model of how fast the expansion went.",
          he: "בגלקסיות רחוקות אותו מספר מודד את היקום. אור שעובר במרחב מתפשט נמתח יחד איתו, ולכן גורם המתיחה אומר גם כמה המרחב גדל. אור עם $z = 1$ יצא לדרך כשגלקסיות רחוקות זו מזו היו בחצי מהמרחק שבו הן היום. הקריאה הזאת לא דורשת שום מודל של קצב ההתפשטות.",
        },
        {
          en: "To turn a redshift into a time you do need a model. With the values measured by the Planck satellite, light with $z = 1$ has travelled for almost 8 billion years. From there the curve flattens. Going from $z = 2$ to $z = 15$ adds only 3 billion years, because the travel time can never exceed the age of the universe.",
          he: "כדי להפוך הסחה לאדום לזמן כן צריך מודל. לפי הערכים שמדד הלוויין פלאנק, אור עם $z = 1$ היה בדרך כמעט 8 מיליארד שנים. משם העקומה משתטחת. המעבר מ־$z = 2$ ל־$z = 15$ מוסיף רק 3 מיליארד שנים, כי זמן המסע אף פעם לא יכול לעבור את גיל היקום.",
        },
        {
          scene: "RedshiftTravelTimeScene",
          caption: {
            en: "Light-travel time and the size of the universe, against redshift. The time climbs steeply and then levels off just under 13.8 billion years. The size falls to one half at z = 1 and to one sixteenth at z = 15.",
            he: "זמן המסע של האור וגודל היקום, מול ההסחה לאדום. הזמן עולה בתלילות ואז מתייצב מעט מתחת ל־13.8 מיליארד שנים. הגודל יורד לחצי ב־⁦z = 1⁩ ולחלק השישה עשר ב־⁦z = 15⁩.",
          },
        },
        {
          en: "As of December 2026, the largest redshift of any galaxy confirmed from its spectrum is 14.44. It belongs to MoM-z14, observed with the James Webb Space Telescope. The result was announced in May 2025, and a review from October 2026 still names it as the record. The universe was about 280 million years old when that light left. Candidates with higher redshifts exist, but they rest on brightness in a few colour filters and not on a spectrum. The oldest light of all, the [[term:cosmic-microwave-background|cosmic microwave background]], has a redshift of about 1090.",
          he: "נכון לדצמבר 2026, ההסחה הגדולה ביותר של גלקסיה שאושרה לפי הספקטרום שלה היא 14.44. היא שייכת ל־⁦MoM-z14⁩, שנצפתה בטלסקופ החלל ג׳יימס וב. התוצאה פורסמה במאי 2025, וסקירה מאוקטובר 2026 עדיין מציינת אותה כשיא. היקום היה בן 280 מיליון שנה בערך כשהאור הזה יצא לדרך. יש מועמדות עם הסחות גדולות יותר, אבל הן מסתמכות על הבהירות בכמה מסנני צבע ולא על ספקטרום. לאור העתיק מכולם, [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], יש הסחה של 1090 בערך.",
        },
      ],
    },
    {
      title: { en: "Three causes, one kind of shift", he: "שלוש סיבות, סוג אחד של הסחה" },
      blocks: [
        {
          en: "**Motion.** A source that moves away sends each wave from a little farther off than the last, so the waves arrive spread out. This is the [[term:doppler-effect|Doppler effect]]. Well below the speed of light, $z$ is simply the speed divided by the [[term:speed-of-light|speed of light]]. At high speed the slow running of a moving clock adds to the shift, as the [[/relativity/relativistic-doppler|topic on the relativistic Doppler effect]] explains.",
          he: "**תנועה.** מקור שמתרחק שולח כל גל ממקום קצת יותר רחוק מהקודם, ולכן הגלים מגיעים מרווחים. זהו [[term:doppler-effect|אפקט דופלר]]. הרבה מתחת למהירות האור, $z$ הוא פשוט המהירות חלקי [[term:speed-of-light|מהירות האור]]. במהירות גבוהה גם הפיגור של שעון נע מוסיף להסחה, כפי שמסביר [[/relativity/relativistic-doppler|הנושא על אפקט דופלר היחסותי]].",
        },
        {
          scene: "RedshiftBlueshiftScene",
          caption: {
            en: "A source of green light that moves away or comes closer. The crests are spread out behind it and crowded ahead of it. Change the speed and see how quickly the light leaves the visible band, on the infrared side or on the ultraviolet side.",
            he: "מקור של אור ירוק שמתרחק או מתקרב. פסגות הגל מרווחות מאחוריו וצפופות לפניו. שנו את המהירות וראו כמה מהר האור יוצא מהתחום הנראה, לצד התת־אדום או לצד העל־סגול.",
          },
        },
        {
          en: "**Expanding space.** This is the [[term:cosmological-redshift|cosmological redshift]]. It builds up along the whole journey, and it depends only on how much space has grown in the meantime. For galaxies hundreds of millions of light-years away and farther, it is by far the largest part. The [[/relativity/hubble-and-cosmological-redshift|topic on Hubble's law]] follows it from the first measurements to the modern picture.",
          he: "**מרחב מתפשט.** זו [[term:cosmological-redshift|ההסחה הקוסמולוגית לאדום]]. היא נבנית לאורך כל הדרך, ותלויה רק בכמה המרחב גדל בינתיים. בגלקסיות במרחק של מאות מיליוני שנות אור ויותר, זה החלק הגדול ביותר בהפרש ניכר. [[/relativity/hubble-and-cosmological-redshift|הנושא על חוק האבל]] עוקב אחריה מהמדידות הראשונות ועד התמונה המודרנית.",
        },
        {
          en: "**Gravity.** Light that climbs away from a mass arrives with a longer wavelength. The [[term:gravitational-redshift|gravitational redshift]] is tiny in everyday surroundings: about 2 parts in a million for light leaving the Sun. From the dense white dwarf Sirius B it is over a hundred times larger, as much as a speed of 80 km/s would give.",
          he: "**כבידה.** אור שמטפס ומתרחק ממסה מגיע באורך גל ארוך יותר. [[term:gravitational-redshift|ההסחה הכבידתית לאדום]] זעירה בסביבה היומיומית: בערך 2 חלקים למיליון באור שעוזב את השמש. מהננס הלבן הדחוס סיריוס B היא גדולה פי יותר ממאה, כמו שהייתה נותנת מהירות של ⁦80 km/s⁩.",
        },
        {
          en: "Can the light itself show which cause was at work? No. Each of them multiplies every wavelength by one factor, and the factors multiply together. The surroundings have to decide. Galaxies in a large cluster move at around a thousand kilometres per second in all directions, which scatters their redshifts around one shared value: the shared part is the expansion, the scatter is motion. A star with a companion shifts back and forth as it orbits. A dense star shows the effect of gravity when its redshift is compared with that of a companion travelling along with it.",
          he: "האם האור עצמו יכול להראות איזו סיבה פעלה? לא. כל אחת מהן מכפילה את כל אורכי הגל בגורם אחד, והגורמים מוכפלים זה בזה. הסביבה היא שצריכה להכריע. גלקסיות בצביר גדול נעות בערך באלף קילומטרים לשנייה לכל הכיוונים, וזה מפזר את ההסחות שלהן סביב ערך משותף אחד: החלק המשותף הוא ההתפשטות, והפיזור הוא תנועה. כוכב שיש לו בן זוג מוסח הלוך ושוב במהלך ההקפה. כוכב דחוס מראה את השפעת הכבידה כשמשווים את ההסחה שלו לזו של בן זוג שנע יחד איתו.",
        },
        {
          en: "Physicists even disagree about how best to describe the second cause. Many textbooks say that space stretches the wave. Others add up countless tiny Doppler shifts between neighbouring points along the way. Both give the same number.",
          he: "פיזיקאים אפילו חלוקים בשאלה איך הכי נכון לתאר את הסיבה השנייה. ספרי לימוד רבים אומרים שהמרחב מותח את הגל. אחרים מצרפים אינספור הסחות דופלר זעירות בין נקודות שכנות לאורך הדרך. שתי הדרכים נותנות אותו מספר.",
        },
      ],
    },
    {
      title: { en: "How do we know the star is not just red?", he: "איך יודעים שהכוכב לא פשוט אדום?" },
      blocks: [
        {
          en: "Colour alone would not tell. A cool star is red without any shift, and dust on the way removes blue light and makes things look redder. That is called *reddening*. It changes the strength of the colours but leaves each spectral line where it was.",
          he: "הצבע לבדו לא היה אומר זאת. כוכב קר הוא אדום בלי שום הסחה, ואבק בדרך מסלק אור כחול וגורם לדברים להיראות אדומים יותר. זה נקרא *האדמה*. היא משנה את עוצמת הצבעים, אבל משאירה כל קו בספקטרום במקומו.",
        },
        {
          en: "The lines give the answer. Atoms absorb and emit light at fixed wavelengths that can be measured in a laboratory. Hydrogen has lines at 486.3 and 656.5 nm, and calcium has a dark pair at 393.5 and 397.0 nm. The ratios between them never change. If the two hydrogen lines turn up at 563 and 760 nm, their ratio is still 1.35, and each is longer by 15.8%. These are the numbers for 3C 273, the first object recognised as a quasar.",
          he: "הקווים נותנים את התשובה. אטומים בולעים ופולטים אור באורכי גל קבועים שאפשר למדוד במעבדה. למימן יש קווים ב־486.3 וב־⁦656.5 nm⁩, ולסידן צמד כהה ב־393.5 וב־⁦397.0 nm⁩. היחסים ביניהם לא משתנים אף פעם. אם שני קווי המימן מופיעים ב־563 וב־⁦760 nm⁩, היחס ביניהם עדיין 1.35, וכל אחד ארוך ב־15.8%. אלה המספרים של ⁦3C 273⁩, הגוף הראשון שזוהה כקוואזר.",
        },
        {
          en: "One line by itself can mislead, because it could be a different line with a different shift. That is why astronomers want at least two features. In MoM-z14 they are a sharp edge, where hydrogen cuts off the ultraviolet light, and several faint lines of nitrogen, carbon and helium. The edge belongs at 121.6 nm, in the ultraviolet. It arrives near 1880 nm, in the infrared.",
          he: "קו יחיד עלול להטעות, כי ייתכן שהוא קו אחר עם הסחה אחרת. לכן אסטרונומים רוצים לפחות שני סימנים. ב־⁦MoM-z14⁩ אלה קצה חד, במקום שבו המימן חותך את האור העל־סגול, וכמה קווים חלשים של חנקן, פחמן והליום. מקומו של הקצה הוא ב־⁦121.6 nm⁩, בעל־סגול. הוא מגיע ליד ⁦1880 nm⁩, בתת־אדום.",
        },
      ],
    },
    {
      title: {
        en: "Does a redshift above 1 mean faster than light?",
        he: "האם הסחה גדולה מ־1 אומרת מהר מהאור?",
      },
      blocks: [
        {
          en: "No. The rule “redshift equals speed over the speed of light” works only for small shifts. A source that moves away through space at 60% of the speed of light already has $z = 1$, and at 95% it has $z = 5.2$. Motion through space can give any redshift without ever reaching the speed of light.",
          he: "לא. הכלל ״ההסחה שווה למהירות חלקי מהירות האור״ עובד רק בהסחות קטנות. למקור שמתרחק דרך המרחב ב־60% ממהירות האור כבר יש $z = 1$, וב־95% יש לו $z = 5.2$. תנועה דרך המרחב יכולה לתת כל הסחה בלי להגיע אף פעם למהירות האור.",
        },
        {
          en: "For galaxies there is a second answer. Their distance from us grows because space grows, and that rate has no speed limit. In the standard model, galaxies beyond a redshift of about 1.5 are receding faster than light today. We see them all the same, and relativity is not broken, because nothing overtakes a beam of light in its own neighbourhood. So the redshift of a distant galaxy is best read as a stretch and not as a speed.",
          he: "לגלקסיות יש תשובה שנייה. המרחק שלהן מאיתנו גדל כי המרחב גדל, ולקצב הזה אין מגבלת מהירות. במודל המקובל, גלקסיות מעבר להסחה של 1.5 בערך מתרחקות היום מהר מהאור. אנחנו רואים אותן בכל זאת, ותורת היחסות לא מופרת, כי שום דבר לא עוקף קרן אור בסביבה הקרובה שלה. לכן עדיף לקרוא את ההסחה של גלקסיה רחוקה כמתיחה ולא כמהירות.",
        },
      ],
    },
    {
      title: {
        en: "The first galaxy measured had a blueshift",
        he: "בגלקסיה הראשונה שנמדדה הייתה הסחה לכחול",
      },
      blocks: [
        {
          en: "William Huggins tried the idea on a star in 1868. By eye, he judged that a hydrogen line of Sirius was displaced towards the red, and concluded that the star was receding at about 40 km/s. The method had a great future, but the result was wrong: Sirius is approaching at 5.5 km/s.",
          he: "ויליאם האגינס ניסה את הרעיון על כוכב ב־1868. במראה עיניים הוא העריך שקו מימן של סיריוס זז לעבר האדום, והסיק שהכוכב מתרחק ב־⁦40 km/s⁩ בערך. לשיטה היה עתיד גדול, אבל התוצאה הייתה שגויה: סיריוס מתקרב ב־⁦5.5 km/s⁩.",
        },
        {
          en: "In September 1912 [[person:vesto-slipher|Vesto Slipher]] photographed the spectrum of the Andromeda nebula at the Lowell Observatory. The lines were shifted to the blue, by an amount that means 300 km/s towards us. Most of that is the Sun's own motion around our galaxy. The two galaxies approach each other at about 110 km/s. Andromeda turned out to be the exception. By 1917 Slipher had 25 nebulae, and 21 of them were receding.",
          he: "בספטמבר 1912 צילם [[person:vesto-slipher|וסטו סלייפר]] את הספקטרום של ערפילית אנדרומדה במצפה לואל. הקווים היו מוסחים לכחול, במידה שפירושה ⁦300 km/s⁩ לעברנו. רוב זה הוא התנועה של השמש עצמה סביב הגלקסיה שלנו. שתי הגלקסיות מתקרבות זו לזו ב־⁦110 km/s⁩ בערך. אנדרומדה התגלתה כיוצאת מן הכלל. עד 1917 היו לסלייפר 25 ערפיליות, ו־21 מהן התרחקו.",
        },
        {
          en: "He took this as a sign that our own galaxy was drifting. [[person:georges-lemaitre|Georges Lemaître]] gave the modern reading in 1927: the shift compares the size of the universe when the light was received with its size when the light was sent. In 1929 [[person:edwin-hubble|Edwin Hubble]] showed that redshift grows with distance, largely with Slipher's velocities, and he did not claim that space expands. Milton Humason, who had first come to Mount Wilson as a mule driver, took the new spectra. The two spectra of one faint galaxy took exposures of 33 and 45 hours.",
          he: "הוא ראה בכך סימן שהגלקסיה שלנו נסחפת. [[person:georges-lemaitre|ז׳ורז׳ למטר]] נתן את הפירוש המודרני ב־1927: ההסחה משווה את גודל היקום כשהאור התקבל לגודלו כשהאור נשלח. ב־1929 הראה [[person:edwin-hubble|אדווין האבל]] שההסחה גדלה עם המרחק, בעיקר לפי המהירויות של סלייפר, ולא טען שהמרחב מתפשט. מילטון יומסון, שהגיע למאונט וילסון לראשונה כנהג פרדות, צילם את הספקטרומים החדשים. שני הספקטרומים של גלקסיה חלשה אחת דרשו חשיפות של 33 ו־45 שעות.",
        },
        {
          en: "The word came after the discovery. [[person:arthur-eddington|Arthur Eddington]] wrote of a *red shift* in 1923, and the single word *redshift* appeared in 1934, from Willem de Sitter. An older claim, that the term was printed in 1908, could not be confirmed in the paper named as its source.",
          he: "המילה באה אחרי התגלית. [[person:arthur-eddington|ארתור אדינגטון]] כתב באנגלית על *red shift* ב־1923, והמילה האחת *redshift* הופיעה ב־1934 אצל וילם דה סיטר. טענה ותיקה, שהמונח נדפס כבר ב־1908, לא אוששה במאמר שמצוין כמקור שלה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "z = \\frac{\\lambda_{\\text{received}} - \\lambda_{\\text{sent}}}{\\lambda_{\\text{sent}}}",
      text: {
        en: "The definition. λ is the wavelength of any one line in the spectrum. All lines give the same z.",
        he: "ההגדרה. λ הוא אורך הגל של קו כלשהו בספקטרום, כפי שהתקבל (⁦received⁩) וכפי שנשלח (⁦sent⁩). כל הקווים נותנים אותו z.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    },
    {
      tex: "1 + z = \\frac{a_{\\text{now}}}{a_{\\text{then}}}",
      text: {
        en: "Expansion of space. The scale factor a measures how far apart galaxies are, now and when the light left.",
        he: "התפשטות המרחב. גורם קנה המידה a מודד כמה הגלקסיות רחוקות זו מזו, עכשיו (⁦now⁩) וכשהאור יצא לדרך (⁦then⁩).",
      },
      topic: { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
    },
    {
      tex: "1 + z = \\sqrt{\\frac{1 + v/c}{1 - v/c}}",
      text: {
        en: "Motion straight away from us at speed v. For a source that comes closer, v is negative.",
        he: "תנועה ישר מאיתנו והלאה במהירות v. למקור שמתקרב v שלילי.",
      },
      topic: { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
    },
    {
      tex: "z \\approx \\frac{v}{c}",
      text: {
        en: "The same, for speeds far below that of light. At a tenth of the speed of light it is about 5% too low.",
        he: "אותו דבר, במהירויות נמוכות בהרבה ממהירות האור. בעשירית ממהירות האור התוצאה נמוכה מדי ב־5% בערך.",
      },
    },
    {
      tex: "z \\approx \\frac{g h}{c^2}",
      text: {
        en: "Gravity: light that climbs a height h near the ground, with g = 9.8 m/s². For 22.5 m it gives 2.5 × 10⁻¹⁵.",
        he: "כבידה: אור שמטפס לגובה h ליד הקרקע, עם ⁦g = 9.8 m/s²⁩. ל־⁦22.5 m⁩ מתקבל ⁦2.5 × 10⁻¹⁵⁩.",
      },
      topic: { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
    },
  ],
  table: {
    title: {
      en: "Redshifts from the Sun to the oldest light",
      he: "הסחות לאדום, מהשמש ועד האור העתיק ביותר",
    },
    intro: {
      en: "From the Coma Cluster on, the travel times are computed for a flat universe with the Planck satellite's values. For the Sun and Sirius B only the part caused by gravity is listed.",
      he: "מצביר קומה והלאה, זמני המסע חושבו ליקום שטוח עם הערכים של הלוויין פלאנק. לשמש ולסיריוס B מופיע רק החלק שהכבידה גורמת לו.",
    },
    header: [
      { en: "Source of the light", he: "מקור האור" },
      { en: "Redshift z", he: "הסחה לאדום z" },
      { en: "Wavelengths multiplied by", he: "אורכי הגל מוכפלים ב־" },
      { en: "Light has travelled for", he: "האור היה בדרך" },
      { en: "Main cause", he: "הסיבה העיקרית" },
    ],
    rows: [
      [
        { en: "Andromeda Galaxy", he: "גלקסיית אנדרומדה" },
        "−0.0010",
        "0.9990",
        { en: "2.5 million years", he: "2.5 מיליון שנה" },
        { en: "Motion towards us", he: "תנועה לעברנו" },
      ],
      [
        { en: "Surface of the Sun", he: "פני השמש" },
        "0.0000021",
        "1.0000021",
        { en: "8.3 minutes", he: "8.3 דקות" },
        { en: "Gravity", he: "כבידה" },
      ],
      [
        { en: "White dwarf Sirius B", he: "הננס הלבן סיריוס B" },
        "0.00027",
        "1.00027",
        { en: "8.6 years", he: "8.6 שנים" },
        { en: "Gravity", he: "כבידה" },
      ],
      [
        { en: "Galaxy M87", he: "הגלקסיה ⁦M87⁩" },
        "0.0043",
        "1.0043",
        { en: "About 53 million years", he: "בערך 53 מיליון שנה" },
        { en: "Expansion, with some motion", he: "התפשטות, עם מעט תנועה" },
      ],
      [
        { en: "Coma Cluster of galaxies", he: "צביר הגלקסיות קומה" },
        "0.023",
        "1.023",
        { en: "0.33 billion years", he: "0.33 מיליארד שנים" },
        { en: "Expansion", he: "התפשטות" },
      ],
      [
        { en: "Quasar 3C 273", he: "הקוואזר ⁦3C 273⁩" },
        "0.158",
        "1.158",
        { en: "2.0 billion years", he: "2.0 מיליארד שנים" },
        { en: "Expansion", he: "התפשטות" },
      ],
      [
        { en: "Quasar J0313−1806", he: "הקוואזר ⁦J0313−1806⁩" },
        "7.64",
        "8.64",
        { en: "13.1 billion years", he: "13.1 מיליארד שנים" },
        { en: "Expansion", he: "התפשטות" },
      ],
      [
        { en: "Galaxy MoM-z14", he: "הגלקסיה ⁦MoM-z14⁩" },
        "14.44",
        "15.44",
        { en: "13.5 billion years", he: "13.5 מיליארד שנים" },
        { en: "Expansion", he: "התפשטות" },
      ],
      [
        { en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" },
        { en: "About 1090", he: "בערך 1090" },
        { en: "About 1090", he: "בערך 1090" },
        { en: "13.8 billion years", he: "13.8 מיליארד שנים" },
        { en: "Expansion", he: "התפשטות" },
      ],
    ],
  },
  timeline: [
    {
      year: "1868",
      title: { en: "Huggins looks for a shift in Sirius", he: "האגינס מחפש הסחה בסיריוס" },
      text: {
        en: "He compares a line of the star with the same line from glowing hydrogen and reports that Sirius is receding. Later measurements show that it is approaching.",
        he: "הוא משווה קו של הכוכב לאותו קו ממימן זוהר ומדווח שסיריוס מתרחק. מדידות מאוחרות יותר מראות שהוא מתקרב.",
      },
    },
    {
      year: "1912",
      title: {
        en: "The first spectrum of a galaxy with a shift",
        he: "הספקטרום הראשון של גלקסיה עם הסחה",
      },
      text: {
        en: "[[person:vesto-slipher|Slipher]] finds that the Andromeda nebula is blueshifted. Four plates, finished by January 1913, give 300 km/s.",
        he: "[[person:vesto-slipher|סלייפר]] מוצא שערפילית אנדרומדה מוסחת לכחול. ארבעה לוחות צילום, שהושלמו עד ינואר 1913, נותנים ⁦300 km/s⁩.",
      },
    },
    {
      year: "1917",
      title: { en: "Redshifts are the rule", he: "ההסחה לאדום היא הכלל" },
      text: {
        en: "Slipher's list grows to 25 spiral nebulae. Four are blueshifted and the rest are redshifted, at speeds of up to 1100 km/s.",
        he: "הרשימה של סלייפר גדלה ל־25 ערפיליות ספירליות. ארבע מוסחות לכחול והשאר לאדום, במהירויות של עד ⁦1100 km/s⁩.",
      },
    },
    {
      year: "1927",
      title: { en: "Lemaître connects redshift with expansion", he: "למטר מקשר בין ההסחה להתפשטות" },
      text: {
        en: "[[person:georges-lemaitre|Lemaître]] describes an “apparent Doppler effect” that comes from the changing radius of the universe, and estimates the rate of expansion from 42 nebulae.",
        he: "[[person:georges-lemaitre|למטר]] מתאר ״אפקט דופלר לכאורה״ שבא מהרדיוס המשתנה של היקום, ומעריך את קצב ההתפשטות לפי 42 ערפיליות.",
      },
    },
    {
      year: "1929",
      title: { en: "Redshift grows with distance", he: "ההסחה גדלה עם המרחק" },
      text: {
        en: "[[person:edwin-hubble|Hubble]] plots 24 nebulae of known distance. In the same year Humason publishes 3779 km/s for the galaxy NGC 7619, twice the largest speed known until then.",
        he: "[[person:edwin-hubble|האבל]] משרטט 24 ערפיליות שמרחקן ידוע. באותה שנה יומסון מפרסם ⁦3779 km/s⁩ לגלקסיה ⁦NGC 7619⁩, פי שניים מהמהירות הגדולה ביותר שהייתה ידועה עד אז.",
      },
    },
    {
      year: { en: "1959 to 1960", he: "1959 עד 1960" },
      title: { en: "Gravity's share, measured in a tower", he: "חלקה של הכבידה, נמדד במגדל" },
      text: {
        en: "[[person:pound-rebka|Robert Pound and Glen Rebka]] propose and carry out a test with gamma rays over a height of 22.5 m at Harvard. The result agrees with Einstein's prediction to 10%. A team at Harwell had announced a rougher measurement shortly before.",
        he: "[[person:pound-rebka|רוברט פאונד וגלן רבקה]] מציעים ומבצעים בהרווארד בדיקה בקרני גמא לאורך גובה של ⁦22.5 m⁩. התוצאה מתאימה לתחזית של איינשטיין עד כדי 10%. צוות בהארוול הודיע זמן קצר קודם לכן על מדידה גסה יותר.",
      },
    },
    {
      year: "1963",
      title: { en: "A “star” with a large redshift", he: "״כוכב״ עם הסחה גדולה לאדום" },
      text: {
        en: "Maarten Schmidt explains the puzzling spectrum of 3C 273 with a redshift of 0.158. It is no star in our galaxy but the first object recognised as a quasar.",
        he: "מארטן שמידט מסביר את הספקטרום המוזר של ⁦3C 273⁩ בהסחה לאדום של 0.158. זה לא כוכב בגלקסיה שלנו, אלא הגוף הראשון שזוהה כקוואזר.",
      },
    },
    {
      year: "2018",
      title: {
        en: "A star passes the black hole at the galactic centre",
        he: "כוכב חולף ליד החור השחור במרכז הגלקסיה",
      },
      text: {
        en: "At its closest approach the star S2 shows an extra redshift of about 200 km/s, from gravity and from the slowing of its moving clock together. Newton's theory predicts neither.",
        he: "בנקודה הקרובה ביותר הכוכב ⁦S2⁩ מראה הסחה נוספת לאדום של ⁦200 km/s⁩ בערך, מהכבידה ומהפיגור של השעון הנע שלו יחד. התאוריה של ניוטון לא חוזה אף אחד מהשניים.",
      },
    },
    {
      year: "2025",
      title: { en: "Redshift 14.44", he: "הסחה לאדום של 14.44" },
      text: {
        en: "A spectrum from the Webb telescope confirms MoM-z14 as the most distant galaxy known.",
        he: "ספקטרום מטלסקופ וב מאשר את ⁦MoM-z14⁩ כגלקסיה הרחוקה ביותר הידועה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is redshift in simple terms?", he: "מהי הסחה לאדום במילים פשוטות?" },
      answer: {
        en: "Light arrives with longer waves than it started with. It happens when the source moves away, when space expands while the light is on its way, or when the light climbs out of strong gravity.",
        he: "האור מגיע עם גלים ארוכים מאלה שיצא איתם. זה קורה כשהמקור מתרחק, כשהמרחב מתפשט בזמן שהאור בדרך, או כשהאור מטפס החוצה מכבידה חזקה.",
      },
    },
    {
      question: { en: "What does a redshift of 1 mean?", he: "מה פירוש הסחה לאדום של 1?" },
      answer: {
        en: "The wavelength has doubled. For a distant galaxy it means that the light left when the universe was half its present size, almost 8 billion years ago.",
        he: "אורך הגל הוכפל. בגלקסיה רחוקה זה אומר שהאור יצא כשהיקום היה בחצי מגודלו היום, לפני כמעט 8 מיליארד שנים.",
      },
    },
    {
      question: { en: "Does redshift make things look red?", he: "האם הסחה לאדום גורמת לדברים להיראות אדומים?" },
      answer: {
        en: "Not usually. Most shifts are far too small to see. With a large one, visible light can move out of sight into the infrared while ultraviolet light moves into view. Objects that look red are mostly cool, or seen through dust.",
        he: "בדרך כלל לא. רוב ההסחות קטנות מכדי שיראו אותן. בהסחה גדולה, אור נראה יכול לצאת לתת־אדום שאיננו רואים, ואור על־סגול להיכנס לתחום הנראה. גופים שנראים אדומים הם ברובם קרים, או שרואים אותם דרך אבק.",
      },
    },
    {
      question: {
        en: "What is the highest redshift ever measured?",
        he: "מהי ההסחה לאדום הגדולה ביותר שנמדדה?",
      },
      answer: {
        en: "For a galaxy confirmed by its spectrum it is 14.44, for MoM-z14, as of December 2026. The cosmic microwave background, which comes from hot gas and not from a galaxy, has a redshift of about 1090.",
        he: "לגלקסיה שאושרה לפי הספקטרום שלה היא 14.44, של ⁦MoM-z14⁩, נכון לדצמבר 2026. לקרינת הרקע הקוסמית, שבאה מגז חם ולא מגלקסיה, יש הסחה של 1090 בערך.",
      },
    },
    {
      question: {
        en: "Why is the Andromeda Galaxy blueshifted?",
        he: "למה גלקסיית אנדרומדה מוסחת לכחול?",
      },
      answer: {
        en: "It is so near that gravity between it and our galaxy wins over the expansion of space, and the two are approaching. Seen from the Sun it comes closer at about 300 km/s, so its light arrives with waves 0.1% shorter.",
        he: "היא כל כך קרובה שהכבידה בינה לבין הגלקסיה שלנו גוברת על התפשטות המרחב, והשתיים מתקרבות. במבט מהשמש היא מתקרבת ב־⁦300 km/s⁩ בערך, ולכן האור שלה מגיע עם גלים קצרים ב־0.1%.",
      },
    },
  ],
  related: [
    "blueshift",
    "doppler-effect",
    "cosmological-redshift",
    "gravitational-redshift",
    "relativistic-doppler",
    "hubble-constant",
    "scale-factor",
    "cosmic-microwave-background",
  ],
  links: [
    {
      url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/",
      label: {
        en: "Cosmological redshift and how it is read from a spectrum",
        he: "ההסחה הקוסמולוגית לאדום ואיך קוראים אותה מספקטרום",
      },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Redshift",
      label: { en: "Redshift, with the history of the word", he: "הסחה לאדום, עם תולדות המילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://classic.sdss.org/dr7/algorithms/linestable.html",
      label: {
        en: "Table of spectral lines, wavelengths in vacuum",
        he: "טבלה של קווי ספקטרום, אורכי גל בריק",
      },
      publisher: "Sloan Digital Sky Survey",
    },
    {
      url: "https://arxiv.org/abs/2505.11263",
      label: {
        en: "The discovery of MoM-z14 at redshift 14.44 (2025)",
        he: "גילוי ⁦MoM-z14⁩ בהסחה לאדום של 14.44 (2025)",
      },
      publisher: "Naidu et al., Open Journal of Astrophysics",
    },
    {
      url: "https://esawebb.org/news/weic2603/",
      label: {
        en: "Webb and MoM-z14, news release of January 2026",
        he: "וב ו־⁦MoM-z14⁩, הודעה לעיתונות מינואר 2026",
      },
      publisher: "ESA/Webb",
    },
    {
      url: "https://arxiv.org/html/2610.18960",
      label: {
        en: "Review of early galaxies, with the record of October 2026",
        he: "סקירה על גלקסיות מוקדמות, עם השיא נכון לאוקטובר 2026",
      },
      publisher: "R. J. Bouwens, arXiv",
    },
    {
      url: "https://arxiv.org/abs/1807.06209",
      label: {
        en: "Planck 2018 results: the values used for the travel times",
        he: "תוצאות פלאנק 2018: הערכים ששימשו לזמני המסע",
      },
      publisher: "Planck Collaboration, arXiv",
    },
    {
      url: "https://ar5iv.labs.arxiv.org/html/astro-ph/0310808",
      label: {
        en: "Expanding confusion: galaxies that recede faster than light",
        he: "בלבול מתפשט: גלקסיות שמתרחקות מהר מהאור",
      },
      publisher: "Davis and Lineweaver, arXiv",
    },
    {
      url: "https://arxiv.org/abs/0808.1081",
      label: {
        en: "The case for reading cosmological redshift as a Doppler shift",
        he: "הטיעון בעד קריאת ההסחה הקוסמולוגית כהסחת דופלר",
      },
      publisher: "Bunn and Hogg, arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gravitational_redshift",
      label: {
        en: "Gravitational redshift of the Sun and Sirius B",
        he: "ההסחה הכבידתית לאדום של השמש ושל סיריוס B",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.aps.org/story/v16/st1",
      label: { en: "The experiment of Pound and Rebka", he: "הניסוי של פאונד ורבקה" },
      publisher: "American Physical Society",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pound%E2%80%93Rebka_experiment",
      label: { en: "Pound–Rebka experiment, with the rival team", he: "ניסוי פאונד־רבקה, עם הצוות המתחרה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1807.09409",
      label: {
        en: "Gravitational redshift in the orbit of the star S2 (2018)",
        he: "הסחה כבידתית לאדום במסלול הכוכב ⁦S2⁩ (2018)",
      },
      publisher: "GRAVITY Collaboration, arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Interstellar_reddening",
      label: {
        en: "Reddening by dust, and why it is not redshift",
        he: "האדמה על ידי אבק, ולמה היא לא הסחה לאדום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://history.aip.org/exhibits/cosmology/tools/tools-measure-velocities.htm",
      label: {
        en: "Measuring velocities from spectra: Huggins and Sirius",
        he: "מדידת מהירויות מספקטרומים: האגינס וסיריוס",
      },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sirius",
      label: {
        en: "Sirius, with Huggins's result and the modern velocity",
        he: "סיריוס, עם התוצאה של האגינס והמהירות המודרנית",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://ar5iv.arxiv.org/html/1212.5499",
      label: {
        en: "Slipher's part in the discovery of the expanding universe",
        he: "חלקו של סלייפר בגילוי היקום המתפשט",
      },
      publisher: "C. O'Raifeartaigh, arXiv",
    },
    {
      url: "https://www.roe.ac.uk/~jap/slipher/",
      label: { en: "Vesto Slipher's papers of 1913 to 1917", he: "המאמרים של וסטו סלייפר מ־1913 עד 1917" },
      publisher: "Royal Observatory Edinburgh",
    },
    {
      url: "https://ar5iv.arxiv.org/html/1305.6470",
      label: {
        en: "Lemaître's paper of 1927 in a full English translation",
        he: "המאמר של למטר מ־1927 בתרגום מלא לאנגלית",
      },
      publisher: "J.-P. Luminet, arXiv",
    },
    {
      url: "https://science.nasa.gov/apod/a-relation-between-distance-and-radial-velocity-among-extra-galactic-nebulae/",
      label: { en: "Hubble's paper of 1929", he: "המאמר של האבל מ־1929" },
      publisher: "NASA",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4371983",
      label: {
        en: "Hubble's law and the expanding universe, looking back",
        he: "חוק האבל והיקום המתפשט, מבט לאחור",
      },
      publisher: "Neta A. Bahcall, PNAS",
    },
    {
      url: "https://science.nasa.gov/apod/the-large-radial-velocity-of-ngc-7619/",
      label: { en: "Humason's paper on the galaxy NGC 7619", he: "המאמר של יומסון על הגלקסיה ⁦NGC 7619⁩" },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Milton_L._Humason",
      label: {
        en: "Milton Humason, from mule driver to astronomer",
        he: "מילטון יומסון, מנהג פרדות לאסטרונום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://listserv.linguistlist.org/pipermail/ads-l/2024-June/165581.html",
      label: { en: "A check of the first use of the word", he: "בדיקה של השימוש הראשון במילה" },
      publisher: "American Dialect Society mailing list",
    },
    {
      url: "https://en.wikipedia.org/wiki/Andromeda_Galaxy",
      label: {
        en: "Andromeda Galaxy: distance, blueshift and approach",
        he: "גלקסיית אנדרומדה: מרחק, הסחה לכחול והתקרבות",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Messier_87",
      label: { en: "The galaxy M87: distance and redshift", he: "הגלקסיה ⁦M87⁩: מרחק והסחה לאדום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Coma_Cluster",
      label: {
        en: "Coma Cluster, with the spread of its galaxies' speeds",
        he: "צביר קומה, עם פיזור המהירויות של הגלקסיות בו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/3C_273",
      label: { en: "The quasar 3C 273 and its redshift", he: "הקוואזר ⁦3C 273⁩ וההסחה שלו לאדום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/2101.03179",
      label: {
        en: "The quasar J0313−1806 at redshift 7.64",
        he: "הקוואזר ⁦J0313−1806⁩ בהסחה לאדום של 7.64",
      },
      publisher: "Wang et al., arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cosmic_microwave_background",
      label: { en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" },
      publisher: "Wikipedia",
    },
  ],
};
