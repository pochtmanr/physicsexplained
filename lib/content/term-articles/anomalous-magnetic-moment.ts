import type { TermArticle } from "./types";

export const anomalousMagneticMoment: TermArticle = {
  seo: {
    title: {
      en: "Anomalous Magnetic Moment: What Muon g − 2 Means",
      he: "המומנט המגנטי האנומלי: מה המשמעות של ⁦g − 2⁩",
    },
    description: {
      en: "The electron and the muon are magnets about 0.1% stronger than expected. See how g − 2 is measured in a ring, and where theory and experiment stand now.",
      he: "האלקטרון והמואון הם מגנטים חזקים ב־0.1% בערך מהצפוי. ראו איך מודדים את ⁦g − 2⁩ בטבעת, ואיפה עומדים היום הניסוי והתאוריה.",
    },
  },
  definition: [
    {
      en: "The anomalous magnetic moment is the small extra strength of a particle's own magnet beyond what [[person:paul-dirac|Dirac's]] equation predicts. For the electron and the muon the extra is about 0.1%. It is written $a = (g-2)/2$, and it comes from the restless quantum fields around the particle.",
      he: "המומנט המגנטי האנומלי הוא התוספת הקטנה לחוזק המגנט העצמי של חלקיק, מעבר למה שמנבאת המשוואה של [[person:paul-dirac|דיראק]]. באלקטרון ובמואון התוספת היא בערך 0.1%. כותבים אותה $a = (g-2)/2$, והיא נובעת מהשדות הקוונטיים שרוחשים סביב החלקיק.",
    },
    {
      en: "The number $g$ says how strong a magnet a particle is for the spin it has. An ordinary charged body that spins, with its charge spread like its mass, has $g = 1$. Dirac's theory of a point particle gives exactly 2. The measured value for the electron is 2.00231930436, and the *anomaly* is half of what lies beyond the 2.",
      he: "המספר $g$ אומר כמה חזק המגנט של החלקיק ביחס לספין שלו. לגוף טעון רגיל שמסתובב, כשהמטען שלו מפוזר כמו המסה, יש $g = 1$. התאוריה של דיראק לחלקיק נקודתי נותנת בדיוק 2. הערך שנמדד לאלקטרון הוא 2.00231930436, וה*אנומליה* היא חצי ממה שנמצא מעבר ל־2.",
    },
    {
      en: "The figure shows how such a tiny excess is made visible. In a magnetic field, both the path of a charged particle and its [[term:magnetic-moment|magnetic moment]] turn. If $g$ were exactly 2, the two would turn together for ever. Because $g$ is slightly larger, the spin slowly gets ahead.",
      he: "האיור מראה איך הופכים עודף זעיר כזה למשהו שאפשר לראות. בשדה מגנטי מסתובבים גם המסלול של חלקיק טעון וגם [[term:magnetic-moment|המומנט המגנטי]] שלו. אילו $g$ היה בדיוק 2, שניהם היו מסתובבים יחד לתמיד. $g$ קצת יותר גדול, ולכן הספין מקדים לאט לאט.",
    },
    {
      scene: "MuonSpinRingScene",
      caption: {
        en: "In the storage ring, the spin of a muon outruns its motion. The dial in the middle holds the direction of motion still, so the lead of the spin can be read off. It gains one full turn in about 29 laps, and the count of fast positrons from muon decays rises and falls in step.",
        he: "בטבעת האגירה, הספין של המואון מקדים את התנועה שלו. החוגה במרכז מחזיקה את כיוון התנועה במקום, כך שאפשר לקרוא בכמה הספין מקדים. הוא מרוויח סיבוב שלם אחד בכל 29 הקפות בערך, ומספר הפוזיטרונים המהירים שנוצרים כשמואונים מתפרקים עולה ויורד באותו קצב.",
      },
    },
    {
      en: "Subtracting the two motions is the trick behind the name *g minus 2*. The experiment measures the small difference directly, so an error of one part in a thousand in that difference is only about one part in a million in $g$.",
      he: "החיסור בין שתי התנועות הוא התעלול שמאחורי השם *g מינוס 2*. הניסוי מודד ישירות את ההפרש הקטן, ולכן שגיאה של אלפית בהפרש הזה היא רק מיליונית בערך ב־$g$.",
    },
  ],
  sections: [
    {
      title: { en: "Where the extra comes from", he: "מאיפה באה התוספת" },
      blocks: [
        {
          en: "In quantum electrodynamics a charged particle is never quite alone. It keeps giving off [[term:photon|photons]] and taking them back, and while one is out, the particle responds to a magnet a little differently. These passing photons are called *virtual*: they are terms in the calculation, and no detector ever catches one.",
          he: "באלקטרודינמיקה קוונטית חלקיק טעון אף פעם לא לגמרי לבד. הוא פולט שוב ושוב [[term:photon|פוטונים]] ובולע אותם חזרה, ובזמן שאחד מהם בחוץ החלקיק מגיב למגנט קצת אחרת. הפוטונים החולפים האלה נקראים *וירטואליים*: הם איברים בחישוב, ואף גלאי לא תופס אותם.",
        },
        {
          en: "In 1948 Julian Schwinger worked out the simplest case, one photon out and back. The answer is the fine-structure constant divided by 2π, or 0.00116. That single term already gives the electron's anomaly to within about 0.2%. Everything after it is a correction to a correction, with more photons and with pairs of particles that come and go. The number of possible processes grows fast: the fifth step in the series alone has 12,672 of them. Our page on [[/electromagnetism/classical-limit-of-qed|the classical limit of QED]] shows how the steps close in on the measured value.",
          he: "ב־1948 חישב ג׳וליאן שווינגר את המקרה הפשוט ביותר, פוטון אחד שיוצא וחוזר. התשובה היא קבוע המבנה הדק חלקי 2π, כלומר 0.00116. האיבר היחיד הזה כבר נותן את האנומליה של האלקטרון בדיוק של 0.2% בערך. כל מה שבא אחריו הוא תיקון לתיקון, עם עוד פוטונים ועם זוגות חלקיקים שמופיעים ונעלמים. מספר התהליכים האפשריים גדל מהר: רק בצעד החמישי של הסדרה יש 12,672. העמוד שלנו על [[/electromagnetism/classical-limit-of-qed|הגבול הקלאסי של QED]] מראה איך הצעדים מתכנסים אל הערך המדוד.",
        },
        {
          en: "Every kind of particle that exists can take part, including ones nobody has discovered. That is why the number matters. The heavier the particle you measure, the more it feels heavy visitors, and the muon weighs about 207 times as much as the electron. For most kinds of new physics the muon's anomaly is some 40,000 times more sensitive, although the electron's is measured about a thousand times more precisely.",
          he: "כל סוג של חלקיק שקיים יכול להשתתף, גם כאלה שאיש עוד לא גילה. לכן המספר הזה חשוב. ככל שהחלקיק שמודדים כבד יותר, הוא מרגיש יותר אורחים כבדים, והמואון כבד מהאלקטרון פי 207 בערך. לרוב הסוגים של פיזיקה חדשה האנומליה של המואון רגישה פי 40,000 בערך, אף שזו של האלקטרון נמדדה בדיוק טוב פי אלף.",
        },
      ],
    },
    {
      title: { en: "How g − 2 is measured", he: "איך מודדים את ⁦g − 2⁩" },
      blocks: [
        {
          en: "For the electron, one is enough. A single electron is held in a *Penning trap*, a small metal cavity where a strong magnetic field and a weak electric one keep it in place, cooled to 0.05 kelvin. At that temperature it sits in the lowest of its quantum steps. Radio waves and microwaves then find two frequencies, the one of its circling and the slightly higher one of its spin. Their ratio gives $g/2$ directly, because the electron itself serves as the gauge of the field.",
          he: "לאלקטרון, אחד מספיק. אלקטרון בודד מוחזק ב*מלכודת פנינג*, חלל מתכת קטן שבו שדה מגנטי חזק ושדה חשמלי חלש שומרים אותו במקום, בקירור ל־0.05 קלווין. בטמפרטורה הזאת הוא נמצא במדרגה הקוונטית הנמוכה ביותר שלו. גלי רדיו ומיקרוגל מאתרים אז שתי תדירויות, זו של ההקפה וזו של הספין, שגבוהה ממנה מעט. היחס ביניהן נותן ישירות את $g/2$, כי האלקטרון עצמו משמש מד לשדה.",
        },
        {
          en: "The muon lives for 2.2 microseconds, so it has to be caught in flight. At Fermilab, positive muons circled a ring 14 metres across at more than 99.9% of the speed of light, where [[term:time-dilation|time dilation]] stretches their lives to 64 microseconds, or some 430 laps. Each one decays into a positron that carries off a hint of the direction of its spin, and 24 detectors around the ring recorded the rise and fall.",
          he: "המואון חי 2.2 מיקרו־שניות, ולכן צריך לתפוס אותו תוך כדי תנועה. בפרמילאב הקיפו מואונים חיוביים טבעת שקוטרה 14 מטר ביותר מ־99.9% ממהירות האור. במהירות כזאת [[term:time-dilation|התארכות הזמן]] מאריכה את חייהם ל־64 מיקרו־שניות, שהן כ־430 הקפות. כל אחד מהם מתפרק לפוזיטרון שנושא איתו רמז לכיוון הספין, ו־24 גלאים סביב הטבעת רשמו את העלייה והירידה.",
        },
        {
          picture: 0,
          size: [1600, 1067],
          works: "MuonSpinRingScene",
          caption: {
            en: "The Muon g − 2 storage ring at Fermilab. The magnet, 15 metres across, was built for an earlier experiment at Brookhaven and moved to Fermilab in 2013. Photo: Reidar Hahn, Fermilab, CC BY-SA 4.0.",
            he: "טבעת האגירה של ניסוי ⁦Muon g − 2⁩ בפרמילאב. המגנט, שקוטרו 15 מטר, נבנה לניסוי קודם בברוקהייבן והועבר לפרמילאב ב־2013. צילום: Reidar Hahn, פרמילאב, CC BY-SA 4.0.",
          },
        },
        {
          en: "The energy was chosen with care. The electric fields that keep the beam from spreading would normally disturb the spin as well. At one special energy, where γ is 29.3, that effect cancels, so the ring ran at this *magic momentum*. The magnetic field was measured with the spins of protons in water.",
          he: "האנרגיה נבחרה בקפידה. השדות החשמליים ששומרים שהאלומה לא תתפזר אמורים להפריע גם לספין. באנרגיה מיוחדת אחת, שבה γ הוא 29.3, ההשפעה הזאת מתבטלת, ולכן הטבעת פעלה ב*תנע הקסום* הזה. את השדה המגנטי מדדו בעזרת הספינים של פרוטונים במים.",
        },
      ],
    },
    {
      title: { en: "Does the muon break the Standard Model?", he: "האם המואון שובר את המודל הסטנדרטי?" },
      blocks: [
        {
          en: "For twenty years it looked as if it might. Brookhaven's result came out higher than the prediction. In 2020 a worldwide group of theorists agreed on a predicted value, and when Fermilab confirmed Brookhaven in 2021 the gap stood at 4.2 standard deviations. Fermilab's later results, in 2023 and June 2025, only made the measured number firmer.",
          he: "במשך עשרים שנה זה נראה אפשרי. התוצאה של ברוקהייבן יצאה גבוהה מהתחזית. ב־2020 הסכימה קבוצה עולמית של תאורטיקנים על ערך חזוי, וכשפרמילאב אישר את ברוקהייבן ב־2021 הפער עמד על 4.2 סטיות תקן. התוצאות הבאות של פרמילאב, ב־2023 וביוני 2025, רק חיזקו את הערך המדוד.",
        },
        {
          scene: "MagneticMomentTestScene",
          caption: {
            en: "Measurement against prediction, for the muon and for the electron. The bars show one standard uncertainty. For the muon the measurements agree with one another, while the prediction moved between 2020 and 2025. For the electron the prediction depends on which value of the fine-structure constant goes in.",
            he: "מדידה מול תחזית, למואון ולאלקטרון. הקווים מראים אי־ודאות תקנית אחת. במואון המדידות מסכימות זו עם זו, והתחזית היא שזזה בין 2020 ל־2025. באלקטרון התחזית תלויה בערך של קבוע המבנה הדק שמכניסים אליה.",
          },
        },
        {
          en: "What moved was the hard part of the theory: the effect of quarks, which cannot be worked out with pen and paper. There are two ways to get it. One takes it from measured collisions of electrons with positrons, and the 2020 value rested on that. The other computes it on supercomputers from the equations of the strong force, on a grid of points called a *lattice*. The lattice results came out higher, and a new collision experiment in Novosibirsk, CMD-3, disagreed with the older ones.",
          he: "מה שזז הוא החלק הקשה של התאוריה: ההשפעה של הקווארקים, שאי אפשר לחשב בעט ובנייר. יש שתי דרכים להגיע אליה. האחת לוקחת אותה ממדידות של התנגשויות בין אלקטרונים לפוזיטרונים, ועליה נשען הערך מ־2020. השנייה מחשבת אותה במחשבי־על מתוך המשוואות של הכוח החזק, על רשת נקודות שנקראת *סריג*. תוצאות הסריג יצאו גבוהות יותר, וניסוי התנגשויות חדש בנובוסיבירסק, CMD-3, לא הסכים עם קודמיו.",
        },
        {
          en: "In 2025 the same group of theorists judged that the collision data no longer fitted together well enough to be combined, and used the lattice instead. The new prediction agrees with experiment: the gap is 0.6 standard deviations. As of December 2026 that is where things stand. There is no sign of new physics at the present precision, but the prediction is about four times less precise than the measurement, and why the two routes differ is still an open question.",
          he: "ב־2025 קבעה אותה קבוצה של תאורטיקנים שנתוני ההתנגשויות כבר לא מסתדרים זה עם זה מספיק טוב כדי לשלב אותם, ועברה לסריג. התחזית החדשה מסכימה עם הניסוי: הפער הוא 0.6 סטיות תקן. זה המצב נכון לדצמבר 2026. אין סימן לפיזיקה חדשה ברמת הדיוק הנוכחית, אבל התחזית מדויקת פחות מהמדידה פי ארבעה בערך, והשאלה למה שתי הדרכים נותנות תוצאות שונות עדיין פתוחה.",
        },
        {
          en: "The electron has a smaller puzzle of its own. Its prediction needs the fine-structure constant, and the two best measurements of that constant, with caesium and with rubidium atoms, disagree with each other by more than five standard deviations. Until that is settled, theory and experiment can be compared only to about one part in 10¹², which is still among the sharpest tests in science.",
          he: "גם לאלקטרון יש חידה קטנה משלו. התחזית שלו צריכה את קבוע המבנה הדק, ושתי המדידות הטובות ביותר של הקבוע הזה, באטומי צזיום ובאטומי רובידיום, חלוקות זו על זו ביותר מחמש סטיות תקן. עד שזה ייפתר אפשר להשוות בין תאוריה לניסוי רק עד חלק אחד ב־10¹², וגם זה אחד המבחנים החדים ביותר במדע.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\vec\\mu = g\\,\\frac{q}{2m}\\,\\vec S, \\qquad a = \\frac{g-2}{2}",
      text: {
        en: "What g means. The magnetic moment μ of a particle is its spin S times q/2m, times the pure number g. The anomaly a is what is left of g after Dirac's 2, divided by 2.",
        he: "המשמעות של g. המומנט המגנטי μ של חלקיק הוא הספין שלו S כפול ⁦q/2m⁩, כפול המספר הטהור g. האנומליה a היא מה שנשאר מ־g אחרי ה־2 של דיראק, חלקי 2.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "magnetic-dipoles" },
    },
    {
      tex: "a \\approx \\frac{\\alpha}{2\\pi} \\approx 0.00116141",
      text: {
        en: "Schwinger's result of 1948, the first and by far the largest correction. α is the fine-structure constant, about 1/137. It is the same for the electron and the muon.",
        he: "התוצאה של שווינגר מ־1948, התיקון הראשון והגדול ביותר בהרבה. α הוא קבוע המבנה הדק, בערך 1/137. התיקון הזה זהה לאלקטרון ולמואון.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    },
    {
      tex: "\\omega_a = \\omega_s - \\omega_c = a\\,\\frac{eB}{m}",
      text: {
        en: "The rate at which the spin gets ahead of the motion in a magnetic field B: the spin frequency minus the frequency of the circling. Measure this and B, and you have a.",
        he: "הקצב שבו הספין מקדים את התנועה בשדה מגנטי B: תדירות הספין פחות תדירות ההקפה. מודדים אותו ואת B, ומקבלים את a.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
    },
    {
      tex: "\\gamma_{\\text{magic}} = \\sqrt{1 + \\frac{1}{a_\\mu}} \\approx 29.3",
      text: {
        en: "The energy at which electric fields leave the difference between spin and motion alone. For the muon it means a momentum of 3.1 GeV/c.",
        he: "האנרגיה שבה שדות חשמליים לא משפיעים על ההפרש בין הספין לתנועה. במואון פירוש הדבר תנע של ⁦3.1 GeV/c⁩.",
      },
    },
  ],
  table: {
    title: { en: "The g of some particles", he: "ה־g של כמה חלקיקים" },
    intro: {
      en: "Uncertainties in the last digits are in brackets. Signs are left out for the electron and the muon.",
      he: "אי־הוודאות בספרות האחרונות מופיעה בסוגריים. באלקטרון ובמואון הסימן הושמט.",
    },
    header: [
      { en: "Particle", he: "חלקיק" },
      { en: "g", he: "g" },
      { en: "Anomaly a", he: "האנומליה a" },
      { en: "What it says", he: "מה זה אומר" },
    ],
    rows: [
      [
        { en: "Point particle, Dirac's equation", he: "חלקיק נקודתי, משוואת דיראק" },
        "2",
        "0",
        { en: "The starting point", he: "נקודת ההתחלה" },
      ],
      [
        { en: "Electron", he: "אלקטרון" },
        { en: "2.00231930436118(26)", he: "⁦2.00231930436118(26)⁩" },
        { en: "0.00115965218059(13)", he: "⁦0.00115965218059(13)⁩" },
        { en: "Northwestern, 2023; the most precise", he: "נורת׳ווסטרן, 2023; המדויק ביותר" },
      ],
      [
        { en: "Muon", he: "מואון" },
        { en: "2.00233184143(29)", he: "⁦2.00233184143(29)⁩" },
        { en: "0.001165920715(145)", he: "⁦0.001165920715(145)⁩" },
        { en: "World average, 2025", he: "ממוצע עולמי, 2025" },
      ],
      [
        { en: "Proton", he: "פרוטון" },
        { en: "5.5856946893(16)", he: "⁦5.5856946893(16)⁩" },
        { en: "1.79", he: "1.79" },
        { en: "Far from 2: it is made of quarks", he: "רחוק מ־2: הוא עשוי מקווארקים" },
      ],
      [
        { en: "Neutron", he: "נויטרון" },
        { en: "−3.82608552(90)", he: "⁦−3.82608552(90)⁩" },
        "–",
        { en: "No charge, yet a magnet: also quarks", he: "בלי מטען, ובכל זאת מגנט: גם כאן קווארקים" },
      ],
    ],
  },
  timeline: [
    {
      year: "1947",
      title: { en: "Not quite 2", he: "לא בדיוק 2" },
      text: {
        en: "At Columbia University, Polykarp Kusch and Henry Foley compare the magnetism of gallium, indium and sodium atoms and find that the electron's g is slightly larger than 2. Their full paper gives 2 × 1.00119. Kusch shares the Nobel Prize in 1955.",
        he: "באוניברסיטת קולומביה משווים פוליקרפ קוש והנרי פולי את המגנטיות של אטומי גליום, אינדיום ונתרן, ומוצאים שה־g של האלקטרון גדול מעט מ־2. המאמר המלא שלהם נותן ⁦2 × 1.00119⁩. קוש חולק את פרס נובל ב־1955.",
      },
    },
    {
      year: "1948",
      title: { en: "Schwinger's α/2π", he: "‏α/2π של שווינגר" },
      text: {
        en: "Julian Schwinger explains the excess in a short note received on 30 December 1947 and published in February. It becomes a founding result of quantum electrodynamics.",
        he: "ג׳וליאן שווינגר מסביר את העודף במכתב קצר שהתקבל ב־30 בדצמבר 1947 ופורסם בפברואר. הוא הופך לאחת מתוצאות היסוד של האלקטרודינמיקה הקוונטית.",
      },
    },
    {
      year: "1962–1979",
      title: { en: "Muons at CERN", he: "מואונים ב־CERN" },
      text: {
        en: "Three experiments measure the muon's anomaly, the second and third in storage rings. The precision goes from 0.4% to 7 parts in a million, and the magic momentum is used for the first time.",
        he: "שלושה ניסויים מודדים את האנומליה של המואון, השני והשלישי בטבעות אגירה. הדיוק משתפר מ־0.4% ל־7 חלקים במיליון, והתנע הקסום נכנס לשימוש לראשונה.",
      },
    },
    {
      year: "2006",
      title: { en: "Brookhaven's surprise", he: "ההפתעה של ברוקהייבן" },
      text: {
        en: "The final report of the Brookhaven experiment gives a value for the muon higher than theory, to 0.54 parts in a million. Later calculations widen the gap to more than 3 standard deviations.",
        he: "הדוח הסופי של ניסוי ברוקהייבן נותן למואון ערך גבוה מהתאוריה, בדיוק של 0.54 חלקים במיליון. חישובים מאוחרים יותר מרחיבים את הפער ליותר מ־3 סטיות תקן.",
      },
    },
    {
      year: "2021",
      title: { en: "Fermilab agrees", he: "פרמילאב מסכים" },
      text: {
        en: "The first Fermilab result confirms Brookhaven. Set against the prediction of 2020, the two together are 4.2 standard deviations too high.",
        he: "התוצאה הראשונה של פרמילאב מאשרת את ברוקהייבן. מול התחזית מ־2020, שתיהן יחד גבוהות ב־4.2 סטיות תקן.",
      },
    },
    {
      year: "2023",
      title: { en: "One electron, 13 digits", he: "אלקטרון אחד, 13 ספרות" },
      text: {
        en: "The group of Gerald Gabrielse at Northwestern University publishes the electron's magnetic moment to 0.13 parts in a trillion, 2.2 times better than its own record of 2008.",
        he: "הקבוצה של ג׳רלד גבריאלסה באוניברסיטת נורת׳ווסטרן מפרסמת את המומנט המגנטי של האלקטרון בדיוק של 0.13 חלקים בטריליון, טוב פי 2.2 מהשיא הקודם שלה מ־2008.",
      },
    },
    {
      year: "2025",
      title: { en: "The last word from the ring", he: "המילה האחרונה של הטבעת" },
      text: {
        en: "In May the theorists publish a new prediction, based on lattice calculations. On 3 June Fermilab gives its final result, to 127 parts in a billion. The two agree.",
        he: "במאי מפרסמים התאורטיקנים תחזית חדשה, שמבוססת על חישובי סריג. ב־3 ביוני מפרסם פרמילאב את התוצאה הסופית, בדיוק של 127 חלקים במיליארד. השתיים מסכימות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why is g not exactly 2?", he: "למה g לא שווה בדיוק 2?" },
      answer: {
        en: "Because the particle is surrounded by quantum fields. Dirac's 2 is for a particle that meets the magnet and nothing else. A real electron also exchanges photons with itself, and the simplest such exchange raises $g$ by about 0.1%.",
        he: "כי החלקיק מוקף בשדות קוונטיים. ה־2 של דיראק נכון לחלקיק שפוגש את המגנט ושום דבר אחר. אלקטרון אמיתי גם מחליף פוטונים עם עצמו, והחילוף הפשוט ביותר כזה מגדיל את $g$ ב־0.1% בערך.",
      },
    },
    {
      question: { en: "Did the muon g − 2 experiment find new physics?", he: "האם ניסוי ⁦g − 2⁩ של המואון מצא פיזיקה חדשה?" },
      answer: {
        en: "Not as far as anyone can tell now. The measurement is secure, and it agrees with the prediction published in 2025. The older prediction, which gave the famous gap, relied on collision data that no longer agree with one another. A more precise prediction could still reveal something.",
        he: "ככל שאפשר לומר היום, לא. המדידה מבוססת, והיא מסכימה עם התחזית שפורסמה ב־2025. התחזית הישנה, שנתנה את הפער המפורסם, נשענה על נתוני התנגשויות שכבר לא מסכימים ביניהם. תחזית מדויקת יותר עדיין יכולה לגלות משהו.",
      },
    },
    {
      question: { en: "Why use muons and not only electrons?", he: "למה להשתמש במואונים ולא רק באלקטרונים?" },
      answer: {
        en: "The influence of a heavy unknown particle grows with the square of the mass of the one you measure. The muon is about 207 times heavier than the electron, so for the same precision it is roughly 40,000 times more revealing. The tau particle is heavier still, but it decays far too soon to be stored in a ring.",
        he: "ההשפעה של חלקיק כבד לא מוכר גדלה עם ריבוע המסה של החלקיק שמודדים. המואון כבד מהאלקטרון פי 207 בערך, ולכן באותו דיוק הוא חושף בערך פי 40,000 יותר. חלקיק הטאו כבד עוד יותר, אבל הוא מתפרק מהר מכדי לאגור אותו בטבעת.",
      },
    },
    {
      question: { en: "How precisely is the electron's g known?", he: "באיזה דיוק ידוע ה־g של האלקטרון?" },
      answer: {
        en: "To 0.13 parts in a trillion. That is like knowing the distance from the Earth to the Moon to within the width of a human hair. The authors of the measurement call it the most precisely determined property of an elementary particle.",
        he: "בדיוק של 0.13 חלקים בטריליון. זה כמו לדעת את המרחק מכדור הארץ לירח עד כדי עובי של שערה. מחברי המדידה מכנים אותו התכונה שנקבעה בדיוק הרב ביותר של חלקיק יסודי.",
      },
    },
  ],
  related: [
    "magnetic-moment",
    "classical-limit-of-qed",
    "precession",
    "photon",
    "time-dilation",
    "magnetic-dipole-term",
  ],
  links: [
    {
      url: "https://arxiv.org/abs/2506.03069",
      label: { en: "The final Fermilab result for the muon, 2025", he: "התוצאה הסופית של פרמילאב למואון, 2025" },
      publisher: "Muon g−2 Collaboration",
    },
    {
      url: "https://arxiv.org/abs/2505.21476",
      label: { en: "The prediction of 2025", he: "התחזית מ־2025" },
      publisher: "Muon g−2 Theory Initiative",
    },
    {
      url: "https://arxiv.org/abs/2006.04822",
      label: { en: "The prediction of 2020", he: "התחזית מ־2020" },
      publisher: "Muon g−2 Theory Initiative",
    },
    {
      url: "https://arxiv.org/abs/2611.23043",
      label: { en: "Precision muon physics, a review of November 2026", he: "פיזיקה מדויקת של מואונים, סקירה מנובמבר 2026" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2209.13084",
      label: { en: "Measurement of the electron magnetic moment, 2023", he: "מדידת המומנט המגנטי של האלקטרון, 2023" },
      publisher: "Northwestern University",
    },
    {
      url: "https://physics.aps.org/articles/v16/22",
      label: { en: "The electron's magnetic moment and new physics", he: "המומנט המגנטי של האלקטרון ופיזיקה חדשה" },
      publisher: "APS Physics",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.73.416",
      label: { en: "Schwinger's note of 1948", he: "המכתב של שווינגר מ־1948" },
      publisher: "Physical Review",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.74.250",
      label: { en: "Kusch and Foley: the magnetic moment of the electron", he: "קוש ופולי: המומנט המגנטי של האלקטרון" },
      publisher: "Physical Review",
    },
    {
      url: "https://arxiv.org/abs/1205.5368",
      label: { en: "The fifth step of the electron's series", he: "הצעד החמישי בסדרה של האלקטרון" },
      publisher: "arXiv",
    },
    {
      url: "https://news.fnal.gov/?p=333767",
      label: { en: "The announcement of 3 June 2025", he: "ההודעה מ־3 ביוני 2025" },
      publisher: "Fermilab",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?gp",
      label: { en: "g factors: CODATA 2022 values", he: "ערכי g: ‏CODATA 2022" },
      publisher: "NIST",
    },
  ],
};
