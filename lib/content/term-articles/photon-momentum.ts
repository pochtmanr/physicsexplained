import type { TermArticle } from "./types";

export const photonMomentum: TermArticle = {
  seo: {
    title: {
      en: "Photon Momentum p = h/λ: Formula, Values and Uses",
      he: "תנע הפוטון ⁦p = h/λ⁩: נוסחה, ערכים ושימושים",
    },
    description: {
      en: "A photon carries momentum p = h/λ = E/c even though it has no mass. See why, how large it is from radio to gamma rays, and how one kick was first measured.",
      he: "פוטון נושא תנע ⁦p = h/λ = E/c⁩ אף שאין לו מסה. מדוע, כמה גדול הוא מרדיו ועד קרני גמא, ואיך נמדדה לראשונה בעיטה אחת.",
    },
  },
  definition: [
    {
      en: "Photon momentum is the momentum carried by a single [[term:photon|photon]]. A photon of wavelength $\\lambda$ carries momentum of size $p = h/\\lambda$, where $h$ is the [[term:planck-constant|Planck constant]], pointing along its direction of travel. Since its energy is $E = hc/\\lambda$, the same momentum can be written $p = E/c$.",
      he: "תנע הפוטון הוא התנע שנושא [[term:photon|פוטון]] יחיד. פוטון באורך גל $\\lambda$ נושא תנע בגודל $p = h/\\lambda$, כאשר $h$ הוא [[term:planck-constant|קבוע פלאנק]], המכוון לאורך כיוון התנועה שלו. מכיוון שהאנרגיה שלו $E = hc/\\lambda$, אפשר לכתוב את אותו תנע כ־$p = E/c$.",
    },
    {
      en: "A photon has no mass, so the everyday rule $p = mv$ cannot apply. The rule that does apply comes from relativity: for any particle $E^2 = (pc)^2 + (mc^2)^2$, and with $m = 0$ this leaves $E = pc$. A massless particle that carries energy must carry momentum too.",
      he: "לפוטון אין מסה, ולכן הכלל היומיומי $p = mv$ אינו יכול לחול. הכלל שכן חל בא מהיחסות: לכל חלקיק $E^2 = (pc)^2 + (mc^2)^2$, ועם $m = 0$ נשאר $E = pc$. חלקיק חסר מסה שנושא אנרגיה חייב לשאת גם תנע.",
    },
    {
      en: "One photon's momentum is tiny. A photon of visible light at 500 nm has $p \\approx 1.33 \\times 10^{-27}$ kg·m/s. An X-ray photon is about ten thousand times shorter in wavelength and carries ten thousand times more, enough to knock an electron aside. That collision, measured by [[person:arthur-compton|Arthur Compton]] in 1922, is how photon momentum was first seen one photon at a time.",
      he: "התנע של פוטון אחד זעיר. לפוטון של אור נראה ב־⁦500 nm⁩ יש $p \\approx 1.33 \\times 10^{-27}$ kg·m/s. פוטון רנטגן קצר בערך פי עשרת אלפים באורך הגל ונושא פי עשרת אלפים, מספיק כדי להדוף אלקטרון הצידה. ההתנגשות הזאת, שנמדדה על ידי [[person:arthur-compton|ארתור קומפטון]] ב־1922, היא הדרך שבה תנע הפוטון נראה לראשונה פוטון אחד בכל פעם.",
    },
    {
      scene: "ComptonCollisionScene",
      caption: {
        en: "One photon's momentum is shared with the electron it hits. The triangle draws the three momenta to scale: the incoming photon's equals the scattered photon's plus the electron's. Shorten the wavelength and every arrow grows, because p = h/λ.",
        he: "התנע של פוטון אחד מתחלק עם האלקטרון שהוא פוגע בו. המשולש מצייר את שלושת התנעים בקנה מידה: של הפוטון הנכנס שווה לזה של הפוטון המפוזר ועוד זה של האלקטרון. קצרו את אורך הגל וכל חץ גדל, כי ⁦p = h/λ⁩.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a massless particle pushes", he: "מדוע חלקיק חסר מסה דוחף" },
      blocks: [
        {
          en: "Light carried momentum long before anyone spoke of photons. [[person:james-clerk-maxwell|James Clerk Maxwell]]'s theory of 1873 says that an electromagnetic wave carrying energy $U$ also carries momentum $U/c$. A beam that is absorbed hands that momentum to the surface, and the push per unit area is the [[term:radiation-pressure-term|radiation pressure]]. Pyotr Lebedev in Moscow and Ernest Nichols with Gordon Hull at Dartmouth measured it in 1900 and 1901.",
          he: "לאור היה תנע הרבה לפני שמישהו דיבר על פוטונים. התאוריה של [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מ־1873 אומרת שגל אלקטרומגנטי הנושא אנרגיה $U$ נושא גם תנע $U/c$. אלומה שנבלעת מוסרת את התנע הזה למשטח, והדחיפה ליחידת שטח היא [[term:radiation-pressure-term|לחץ הקרינה]]. פיוטר לבדב במוסקבה וארנסט ניקולס עם גורדון האל בדארטמות׳ מדדו אותו ב־1900 וב־1901.",
        },
        {
          en: "The quantum picture keeps the same ratio and splits it into pieces. A beam of power $P$ and frequency $\\nu$ carries $P/h\\nu$ photons per second, each with momentum $h\\nu/c$, so it delivers momentum at the rate $P/c$: exactly Maxwell's answer. What the photon adds is that the momentum arrives in whole units of $h/\\lambda$, each in one definite direction, in single events.",
          he: "התמונה הקוונטית שומרת על אותו יחס ומחלקת אותו לחתיכות. אלומה בהספק $P$ ובתדירות $\\nu$ נושאת $P/h\\nu$ פוטונים בשנייה, כל אחד עם תנע $h\\nu/c$, ולכן היא מוסרת תנע בקצב $P/c$: בדיוק התשובה של מקסוול. מה שהפוטון מוסיף הוא שהתנע מגיע ביחידות שלמות של $h/\\lambda$, כל אחת בכיוון מוגדר אחד, באירועים בודדים.",
        },
        {
          en: "[[person:albert-einstein|Albert Einstein]] reached this in 1916. He asked how molecules bathed in thermal radiation could reach the right equilibrium, and found that they do only if every emission and every absorption transfers momentum $h\\nu/c$ in one direction. A spherical wave spreading evenly from an atom would not do it. The paper appeared in *Physikalische Zeitschrift* in 1917.",
          he: "[[person:albert-einstein|אלברט איינשטיין]] הגיע לכך ב־1916. הוא שאל איך מולקולות שטובלות בקרינה תרמית יכולות להגיע לשיווי המשקל הנכון, ומצא שהן מגיעות אליו רק אם כל פליטה וכל בליעה מעבירות תנע $h\\nu/c$ בכיוון אחד. גל כדורי שמתפשט באופן שווה מאטום לא היה עושה זאת. המאמר הופיע ב־*Physikalische Zeitschrift* ב־1917.",
        },
      ],
    },
    {
      title: { en: "Seeing one kick", he: "לראות בעיטה אחת" },
      blocks: [
        {
          en: "Classical radiation pressure is an average over enormous numbers of photons, so it cannot tell a smooth flow of momentum from a hail of separate kicks. A single kick shows up only when it is large compared with the momentum of the thing it hits. X-rays striking loosely held electrons meet that condition.",
          he: "לחץ קרינה קלאסי הוא ממוצע על פני מספרים עצומים של פוטונים, ולכן אינו יכול להבחין בין זרימה חלקה של תנע לברד של בעיטות נפרדות. בעיטה בודדת מתגלה רק כשהיא גדולה לעומת התנע של הדבר שהיא פוגעת בו. קרני רנטגן שפוגעות באלקטרונים קשורים ברפיון עומדות בתנאי הזה.",
        },
        {
          en: "A photon of molybdenum K-alpha X-rays, wavelength 71.1 pm, carries $p = h/\\lambda \\approx 9.3 \\times 10^{-24}$ kg·m/s, as much as an electron moving at about 3% of the speed of light. When it scatters through an angle, it must give the electron the difference between its old and new momentum, and the energy that goes with it. The scattered photon therefore comes out with a longer wavelength. This is the [[term:compton-shift|Compton shift]], and the [[/quantum/the-momentum-of-light|topic page on the momentum of light]] tells how Compton measured it.",
          he: "פוטון של קרני רנטגן ⁦K-alpha⁩ של מוליבדן, באורך גל ⁦71.1 pm⁩, נושא $p = h/\\lambda \\approx 9.3 \\times 10^{-24}$ kg·m/s, כמו אלקטרון שנע בכ־3% ממהירות האור. כשהוא מתפזר בזווית, עליו לתת לאלקטרון את ההפרש בין התנע הישן לחדש, ואת האנרגיה שבאה איתו. לכן הפוטון המפוזר יוצא עם אורך גל ארוך יותר. זו [[term:compton-shift|הסטת קומפטון]], ו[[/quantum/the-momentum-of-light|הפרק על התנע של האור]] מספר איך קומפטון מדד אותה.",
        },
        {
          scene: "ComptonShiftGraphScene",
          caption: {
            en: "The momentum handed over sets the change of wavelength. The curve is Δλ = λ_C(1 − cos θ): no shift for a glancing hit, the most for a photon sent straight back. Slide the incident wavelength and only the fractional shift changes. Computed values.",
            he: "התנע שנמסר קובע את השינוי באורך הגל. העקומה היא ⁦Δλ = λ_C(1 − cos θ)⁩: אין הסטה בפגיעה משיקה, הכי הרבה לפוטון שנשלח ישר לאחור. הזיזו את אורך הגל הנכנס ורק ההסטה היחסית משתנה. ערכים מחושבים.",
          },
        },
        {
          en: "In 1925 Walther Bothe and Hans Geiger caught the scattered photon and its recoil electron arriving together in two counters, and Compton and Alfred Simon photographed single events in a cloud chamber. Momentum is conserved in each scattering, not only on average.",
          he: "ב־1925 תפסו ולטר בותה והנס גייגר את הפוטון המפוזר ואת אלקטרון הרתיעה שלו מגיעים יחד לשני מונים, וקומפטון ואלפרד סיימון צילמו אירועים בודדים בתא ערפל. התנע נשמר בכל פיזור, לא רק בממוצע.",
        },
      ],
    },
    {
      title: { en: "Where photon momentum matters", he: "היכן תנע הפוטון חשוב" },
      blocks: [
        {
          en: "**Laser cooling.** An atom that absorbs a photon from a laser beam recoils by $h/(\\lambda M)$, where $M$ is its mass: about 3 cm/s for sodium at 589 nm, about 6 mm/s for rubidium-87 at 780 nm. Tuned so that atoms moving towards the beam absorb more, thousands of such kicks a millisecond slow a gas from hundreds of metres per second to a standstill. The method earned Steven Chu, Claude Cohen-Tannoudji and William Phillips the 1997 Nobel Prize.",
          he: "**קירור בלייזר.** אטום שבולע פוטון מאלומת לייזר נרתע ב־$h/(\\lambda M)$, כאשר $M$ המסה שלו: כ־⁦3 cm/s⁩ לנתרן ב־⁦589 nm⁩, כ־⁦6 mm/s⁩ לרובידיום־87 ב־⁦780 nm⁩. בכוונון כזה שאטומים שנעים לעבר האלומה בולעים יותר, אלפי בעיטות כאלה במילישנייה מאטות גז ממאות מטרים בשנייה עד לעצירה. השיטה זיכתה את סטיבן צ׳ו, קלוד כהן־טנוג׳י וויליאם פיליפס בפרס נובל לשנת 1997.",
        },
        {
          en: "**Optical tweezers.** A tightly focused laser beam bends as it passes through a small transparent bead, and the change in the light's momentum pulls the bead towards the focus. Arthur Ashkin demonstrated a single-beam trap in 1986; it now holds living cells and single molecules, and won him a share of the 2018 Nobel Prize.",
          he: "**פינצטה אופטית.** אלומת לייזר ממוקדת היטב מתכופפת כשהיא עוברת דרך חרוז שקוף קטן, והשינוי בתנע של האור מושך את החרוז לעבר המוקד. ארתור אשקין הדגים מלכודת של אלומה אחת ב־1986; היום היא מחזיקה תאים חיים ומולקולות בודדות, וזיכתה אותו בחלק מפרס נובל לשנת 2018.",
        },
        {
          en: "**Solar sails.** Sunlight near the Earth delivers about 1361 W/m², which is a pressure of about 4.5 µN/m² on a black surface and twice that, about 9.1 µN/m², on a perfect mirror. Japan's IKAROS, launched on 21 May 2010, measured a thrust of about 1.12 mN on its 196 m² sail, the first solar sail to fly between planets.",
          he: "**מפרשים סולריים.** אור השמש ליד כדור הארץ מספק כ־⁦1361 W/m²⁩, שהם לחץ של כ־⁦4.5 µN/m²⁩ על משטח שחור ופי שניים, כ־⁦9.1 µN/m²⁩, על מראה מושלמת. IKAROS היפנית, ששוגרה ב־21 במאי 2010, מדדה דחף של כ־⁦1.12 mN⁩ על המפרש שלה בשטח ⁦196 m²⁩, המפרש הסולרי הראשון שטס בין כוכבי לכת.",
        },
        {
          en: "**Stars.** In the most massive stars the outward flow of photon momentum supports a large part of the outer layers against gravity. It sets an upper limit on how bright a star of given mass can be, the Eddington luminosity.",
          he: "**כוכבים.** בכוכבים המסיביים ביותר זרימת תנע הפוטונים החוצה תומכת בחלק גדול מהשכבות החיצוניות נגד הכבידה. היא קובעת גבול עליון לבהירות של כוכב במסה נתונה, בהירות אדינגטון.",
        },
      ],
    },
    {
      title: { en: "Absorbed or reflected", he: "נבלע או מוחזר" },
      blocks: [
        {
          en: "A photon that is absorbed gives up all its momentum, $p$. A photon that bounces straight back from a mirror reverses its momentum, so the mirror takes $2p$. This is why a reflecting sail feels twice the push of a black one, and why the [[/electromagnetism/radiation-pressure|radiation pressure]] of a beam of intensity $I$ is $I/c$ on an absorber and $2I/c$ on a mirror.",
          he: "פוטון שנבלע מוסר את כל התנע שלו, $p$. פוטון שמוחזר ישר לאחור ממראה הופך את התנע שלו, ולכן המראה מקבלת $2p$. לכן מפרש מחזיר מרגיש פי שניים דחיפה ממפרש שחור, ולכן [[/electromagnetism/radiation-pressure|לחץ הקרינה]] של אלומה בעוצמה $I$ הוא $I/c$ על בולע ו־$2I/c$ על מראה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c} = \\frac{E}{c}",
      text: {
        en: "The momentum of one photon of wavelength λ, frequency ν and energy E. It points along the direction the photon travels.",
        he: "התנע של פוטון אחד באורך גל ⁦λ⁩, בתדירות ⁦ν⁩ ובאנרגיה ⁦E⁩. הוא מכוון לאורך כיוון התנועה של הפוטון.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "E^2 = (pc)^2 + (mc^2)^2 \\;\\Rightarrow\\; E = pc \\quad (m = 0)",
      text: {
        en: "The relativistic link between energy and momentum. For a massless particle it gives E = pc, which is why light can carry momentum without mass.",
        he: "הקשר היחסותי בין אנרגיה לתנע. לחלקיק חסר מסה הוא נותן ⁦E = pc⁩, ולכן אור יכול לשאת תנע בלי מסה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "four-momentum" },
    },
    {
      tex: "P_{\\text{rad}} = \\frac{I}{c}\\ \\text{(absorbed)},\\qquad P_{\\text{rad}} = \\frac{2I}{c}\\ \\text{(reflected)}",
      text: {
        en: "Radiation pressure of a beam of intensity I striking a surface head-on: the photon momenta delivered per second per square metre.",
        he: "לחץ הקרינה של אלומה בעוצמה ⁦I⁩ הפוגעת במשטח חזיתית: תנעי הפוטונים שנמסרים בכל שנייה לכל מטר רבוע.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "radiation-pressure" },
    },
    {
      tex: "v_{\\text{rec}} = \\frac{h}{M\\lambda}",
      text: {
        en: "The recoil speed of an atom of mass M that absorbs one photon of wavelength λ. It is the single step of laser cooling.",
        he: "מהירות הרתיעה של אטום במסה ⁦M⁩ שבולע פוטון אחד באורך גל ⁦λ⁩. זה הצעד הבודד של קירור בלייזר.",
      },
    },
  ],
  table: {
    title: { en: "The momentum of one photon, from radio to gamma rays", he: "התנע של פוטון אחד, מרדיו ועד קרני גמא" },
    intro: {
      en: "Calculated from p = h/λ and E = hc/λ with the exact SI values of h and c. The last column is the Compton shift at 90° as a share of the wavelength, λ_C/λ: it shows why the photon's kick was first seen with X-rays.",
      he: "מחושב מ־⁦p = h/λ⁩ ו־⁦E = hc/λ⁩ עם הערכים המדויקים ב־SI של ⁦h⁩ ו־⁦c⁩. העמודה האחרונה היא הסטת קומפטון ב־⁦90°⁩ כחלק מאורך הגל, ⁦λ_C/λ⁩: היא מראה מדוע הבעיטה של הפוטון נראתה לראשונה בקרני רנטגן.",
    },
    header: [
      { en: "Radiation", he: "קרינה" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Photon energy", he: "אנרגיית פוטון" },
      { en: "Momentum (kg·m/s)", he: "תנע ⁦(kg·m/s)⁩" },
      { en: "Compton shift at 90°, share of λ", he: "הסטת קומפטון ב־⁦90°⁩, חלק מ־⁦λ⁩" },
    ],
    rows: [
      [{ en: "FM radio, 100 MHz", he: "רדיו FM, ⁦100 MHz⁩" }, "3.00 m", "4.1 × 10⁻⁷ eV", "2.2 × 10⁻³⁴", "8 × 10⁻¹³"],
      [{ en: "Microwave oven, 2.45 GHz", he: "תנור מיקרוגל, ⁦2.45 GHz⁩" }, "12.2 cm", "1.0 × 10⁻⁵ eV", "5.4 × 10⁻³³", "2 × 10⁻¹¹"],
      [{ en: "Nd:YAG laser, infrared", he: "לייזר ⁦Nd:YAG⁩, תת־אדום" }, "1064 nm", "1.17 eV", "6.2 × 10⁻²⁸", "2.3 × 10⁻⁶"],
      [{ en: "Visible light", he: "אור נראה" }, "500 nm", "2.48 eV", "1.33 × 10⁻²⁷", "4.9 × 10⁻⁶"],
      [{ en: "Hydrogen Lyman-alpha, ultraviolet", he: "⁦Lyman-alpha⁩ של מימן, על־סגול" }, "121.6 nm", "10.2 eV", "5.45 × 10⁻²⁷", "2.0 × 10⁻⁵"],
      [{ en: "Copper K-alpha X-rays", he: "קרני רנטגן ⁦K-alpha⁩ של נחושת" }, "154.1 pm", "8.05 keV", "4.30 × 10⁻²⁴", "1.6%"],
      [{ en: "Molybdenum K-alpha X-rays", he: "קרני רנטגן ⁦K-alpha⁩ של מוליבדן" }, "71.1 pm", "17.4 keV", "9.32 × 10⁻²⁴", "3.4%"],
      [{ en: "Caesium-137 gamma rays", he: "קרני גמא של צזיום־137" }, "1.87 pm", "662 keV", "3.54 × 10⁻²²", "129%"],
    ],
  },
  timeline: [
    {
      year: "1873",
      title: { en: "Maxwell predicts light pressure", he: "מקסוול חוזה לחץ אור" },
      text: {
        en: "In his *Treatise on Electricity and Magnetism* [[person:james-clerk-maxwell|Maxwell]] shows that an electromagnetic wave presses on a surface it strikes, with momentum equal to its energy divided by c.",
        he: "ב־*Treatise on Electricity and Magnetism* [[person:james-clerk-maxwell|מקסוול]] מראה שגל אלקטרומגנטי לוחץ על משטח שהוא פוגע בו, עם תנע השווה לאנרגיה שלו חלקי ⁦c⁩.",
      },
    },
    {
      year: "1900–1901",
      title: { en: "Radiation pressure is measured", he: "לחץ הקרינה נמדד" },
      text: {
        en: "Pyotr Lebedev in Moscow, and Ernest Nichols and Gordon Hull at Dartmouth (*Phys. Rev.* 13, 307, 1901), measure the tiny push of a light beam on thin vanes in a vacuum.",
        he: "פיוטר לבדב במוסקבה, וארנסט ניקולס וגורדון האל בדארטמות׳ (*Phys. Rev.* 13, 307, 1901), מודדים את הדחיפה הזעירה של אלומת אור על כנפיים דקות בריק.",
      },
    },
    {
      year: "1916–1917",
      title: { en: "Einstein gives the light quantum a direction", he: "איינשטיין נותן לקוונט האור כיוון" },
      text: {
        en: "In \"Zur Quantentheorie der Strahlung\" [[person:albert-einstein|Einstein]] shows that thermal equilibrium requires each act of emission or absorption to transfer momentum hν/c in one direction.",
        he: "ב־״Zur Quantentheorie der Strahlung״ [[person:albert-einstein|איינשטיין]] מראה ששיווי משקל תרמי מחייב שכל פעולת פליטה או בליעה תעביר תנע ⁦hν/c⁩ בכיוון אחד.",
      },
    },
    {
      year: "1923",
      title: { en: "Compton sees the kick", he: "קומפטון רואה את הבעיטה" },
      text: {
        en: "[[person:arthur-compton|Compton]] explains the longer wavelength of X-rays scattered by graphite as a photon of momentum h/λ colliding with an electron (*Phys. Rev.* 21, 483). [[person:peter-debye|Peter Debye]] derives the same formula independently.",
        he: "[[person:arthur-compton|קומפטון]] מסביר את אורך הגל הארוך יותר של קרני רנטגן שפוזרו מגרפיט כפוטון בתנע ⁦h/λ⁩ שמתנגש באלקטרון (*Phys. Rev.* 21, 483). [[person:peter-debye|פטר דבאי]] גוזר את אותה נוסחה באופן עצמאי.",
      },
    },
    {
      year: "1925",
      title: { en: "Conserved in every event", he: "נשמר בכל אירוע" },
      text: {
        en: "Bothe and Geiger find the scattered photon and the recoil electron counted together, and Compton and Simon see single events in a cloud chamber. Momentum is conserved collision by collision.",
        he: "בותה וגייגר מוצאים שהפוטון המפוזר ואלקטרון הרתיעה נספרים יחד, וקומפטון וסיימון רואים אירועים בודדים בתא ערפל. התנע נשמר התנגשות אחר התנגשות.",
      },
    },
    {
      year: "1986",
      title: { en: "Optical tweezers", he: "פינצטה אופטית" },
      text: {
        en: "Arthur Ashkin and colleagues at Bell Labs trap small particles in a single focused laser beam, using the momentum of light to hold matter in place.",
        he: "ארתור אשקין ועמיתיו במעבדות בל לוכדים חלקיקים קטנים באלומת לייזר ממוקדת אחת, ומשתמשים בתנע של האור כדי להחזיק חומר במקומו.",
      },
    },
    {
      year: "2010",
      title: { en: "A spacecraft sails on sunlight", he: "חללית מפליגה על אור השמש" },
      text: {
        en: "JAXA's IKAROS unfurls a 196 m² sail on its way to Venus and confirms that the momentum of sunlight is accelerating it.",
        he: "IKAROS של JAXA פורשת מפרש בשטח ⁦196 m²⁩ בדרכה לנוגה ומאשרת שהתנע של אור השמש מאיץ אותה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How can a photon have momentum if it has no mass?", he: "איך לפוטון יש תנע אם אין לו מסה?" },
      answer: {
        en: "Momentum is not always mass times velocity. In relativity energy and momentum are linked by E² = (pc)² + (mc²)², and with no mass this gives p = E/c. Anything that carries energy at the speed of light carries momentum.",
        he: "תנע אינו תמיד מסה כפול מהירות. ביחסות אנרגיה ותנע קשורים ב־⁦E² = (pc)² + (mc²)²⁩, ובלי מסה זה נותן ⁦p = E/c⁩. כל דבר שנושא אנרגיה במהירות האור נושא תנע.",
      },
    },
    {
      question: { en: "What is the formula for the momentum of a photon?", he: "מהי הנוסחה לתנע של פוטון?" },
      answer: {
        en: "p = h/λ, where h = 6.62607015 × 10⁻³⁴ J·s is the Planck constant and λ the wavelength. Equivalently p = hν/c = E/c.",
        he: "⁦p = h/λ⁩, כאשר ⁦h = 6.62607015 × 10⁻³⁴ J·s⁩ הוא קבוע פלאנק ו־⁦λ⁩ אורך הגל. באופן שקול ⁦p = hν/c = E/c⁩.",
      },
    },
    {
      question: { en: "Can light push an object?", he: "האם אור יכול לדחוף עצם?" },
      answer: {
        en: "Yes. The push is small: sunlight presses on a mirror near the Earth with about 9 µN per square metre. It is enough to steer solar sails, trap beads in optical tweezers and slow atoms in laser cooling.",
        he: "כן. הדחיפה קטנה: אור השמש לוחץ על מראה ליד כדור הארץ בכ־⁦9 µN⁩ למטר רבוע. זה מספיק כדי לנווט מפרשים סולריים, ללכוד חרוזים בפינצטה אופטית ולהאט אטומים בקירור בלייזר.",
      },
    },
    {
      question: { en: "Does a photon lose momentum when it changes direction?", he: "האם פוטון מאבד תנע כשהוא משנה כיוון?" },
      answer: {
        en: "Its momentum changes direction, and whatever turned it takes up the difference. If it scatters off a free electron it also loses part of its size, so its wavelength grows: that is the Compton shift.",
        he: "התנע שלו משנה כיוון, ומה שסובב אותו לוקח את ההפרש. אם הוא מתפזר מאלקטרון חופשי הוא מאבד גם חלק מהגודל שלו, ולכן אורך הגל שלו גדל: זו הסטת קומפטון.",
      },
    },
  ],
  related: [
    "photon",
    "compton-shift",
    "compton-wavelength",
    "radiation-pressure-term",
    "planck-constant",
    "momentum",
    "four-momentum",
    "field-momentum",
  ],
  links: [
    {
      url: "https://doi.org/10.1103/PhysRev.21.483",
      label: { en: "A. H. Compton, A Quantum Theory of the Scattering of X-rays by Light Elements (1923)", he: "א׳ ה׳ קומפטון, תאוריה קוונטית של פיזור קרני רנטגן על ידי יסודות קלים (1923)" },
      publisher: "Physical Review",
    },
    {
      url: "https://doi.org/10.1103/PhysRevSeriesI.13.307",
      label: { en: "E. F. Nichols and G. F. Hull, The pressure of heat and light radiation (1901)", he: "א׳ פ׳ ניקולס וג׳ פ׳ האל, הלחץ של קרינת חום ואור (1901)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1997/summary/",
      label: { en: "The Nobel Prize in Physics 1997: laser cooling and trapping of atoms", he: "פרס נובל לפיזיקה 1997: קירור ולכידה של אטומים בלייזר" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/2018/summary/",
      label: { en: "The Nobel Prize in Physics 2018: optical tweezers", he: "פרס נובל לפיזיקה 2018: פינצטה אופטית" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://global.jaxa.jp/projects/sas/ikaros/",
      label: { en: "Small Solar Power Sail Demonstrator IKAROS", he: "מדגים המפרש הסולרי הקטן IKAROS" },
      publisher: "JAXA",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?h",
      label: { en: "CODATA value of the Planck constant", he: "ערך CODATA של קבוע פלאנק" },
      publisher: "NIST",
    },
  ],
};
