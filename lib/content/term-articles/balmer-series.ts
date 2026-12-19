import type { TermArticle } from "./types";

export const balmerSeries: TermArticle = {
  seo: {
    title: {
      en: "Balmer Series: Hydrogen's Visible Lines Hα to Hδ",
      he: "סדרת באלמר: הקווים הנראים של המימן מ־⁦Hα⁩ עד ⁦Hδ⁩",
    },
    description: {
      en: "What the Balmer series is, the wavelengths of Hα, Hβ, Hγ and Hδ, Balmer's 1885 formula and how Bohr explained it, and why astronomers use these lines.",
      he: "מהי סדרת באלמר, אורכי הגל של ⁦Hα⁩, ⁦Hβ⁩, ⁦Hγ⁩ ו־⁦Hδ⁩, הנוסחה של באלמר מ־1885 ואיך בור הסביר אותה, ומדוע אסטרונומים משתמשים בקווים האלה.",
    },
  },
  definition: [
    {
      en: "The Balmer series is the family of hydrogen spectral lines given out when the electron falls from a higher level $n = 3, 4, 5, \\dots$ to the level $n = 2$, or taken in by the reverse jumps. Its first four lines are the only hydrogen lines the eye can see.",
      he: "סדרת באלמר היא משפחת הקווים הספקטרליים של המימן שנפלטים כשהאלקטרון נופל מרמה גבוהה יותר $n = 3, 4, 5, \\dots$ לרמה $n = 2$, או נבלעים בקפיצות ההפוכות. ארבעת הקווים הראשונים שלה הם קווי המימן היחידים שהעין יכולה לראות.",
    },
    {
      en: "Those four are Hα at 656.28 nm, Hβ at 486.13 nm, Hγ at 434.05 nm and Hδ at 410.17 nm, wavelengths in air from the NIST tables. Above them the lines crowd closer and closer in the near ultraviolet, towards the series limit at 364.6 nm, where the electron is no longer bound. All of them follow $1/\\lambda = R_{\\mathrm H}(1/2^2 - 1/n^2)$, the case $n_1 = 2$ of the [[term:rydberg-formula|Rydberg formula]].",
      he: "הארבעה הם ⁦Hα⁩ ב־⁦656.28 nm⁩, ⁦Hβ⁩ ב־⁦486.13 nm⁩, ⁦Hγ⁩ ב־⁦434.05 nm⁩ ו־⁦Hδ⁩ ב־⁦410.17 nm⁩, אורכי גל באוויר מטבלאות NIST. מעליהם הקווים מצטופפים יותר ויותר בעל־סגול הקרוב, לעבר גבול הסדרה ב־⁦364.6 nm⁩, שבו האלקטרון כבר אינו קשור. כולם עוקבים אחרי $1/\\lambda = R_{\\mathrm H}(1/2^2 - 1/n^2)$, המקרה $n_1 = 2$ של [[term:rydberg-formula|נוסחת רידברג]].",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "The Balmer arrows end on n = 2, between the Lyman and Paschen series. The strip places each line by wavelength. Select Hα and compare its two wavelengths, 656.47 nm in vacuum and 656.29 nm in air.",
        he: "חיצי באלמר מסתיימים ב־⁦n = 2⁩, בין סדרות ליימן ופאשן. הרצועה ממקמת כל קו לפי אורך גל. בחרו את ⁦Hα⁩ והשוו את שני אורכי הגל שלו, ⁦656.47 nm⁩ בריק ו־⁦656.29 nm⁩ באוויר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Balmer's formula", he: "הנוסחה של באלמר" },
      blocks: [
        {
          en: "Anders Ångström in Uppsala had measured the four visible hydrogen lines carefully for his 1868 atlas of the solar spectrum. [[person:johann-balmer|Johann Balmer]], a mathematics teacher at a girls' school in Basel and nearly sixty, looked for the rule behind them. In 1885 he published it: every wavelength is $\\lambda = B\\,m^2/(m^2 - 4)$, with $m = 3, 4, 5, 6$ and one constant $B = 364.56$ nm.",
          he: "אנדרס אונגסטרם באופסלה מדד בקפידה את ארבעת קווי המימן הנראים לאטלס ספקטרום השמש שלו מ־1868. [[person:johann-balmer|יוהאן באלמר]], מורה למתמטיקה בבית ספר לבנות בבזל וכמעט בן שישים, חיפש את הכלל שמאחוריהם. ב־1885 פרסם אותו: כל אורך גל הוא $\\lambda = B\\,m^2/(m^2 - 4)$, עם $m = 3, 4, 5, 6$ וקבוע אחד ⁦B = 364.56 nm⁩.",
        },
        {
          en: "It matched Ångström's values to a few parts in 100 000, and it predicted more. Balmer computed the next lines and learned that lines close to them had already been seen in the ultraviolet spectra of hot white stars. A rule found by trial in four numbers had given the fifth and those after it.",
          he: "היא התאימה לערכים של אונגסטרם בדיוק של כמה חלקים ל־100 000, והיא חזתה יותר. באלמר חישב את הקווים הבאים ולמד שקווים קרובים אליהם כבר נראו בספקטרומים העל־סגולים של כוכבים לבנים חמים. כלל שנמצא בניסוי וטעייה בארבעה מספרים נתן את החמישי ואת אלה שאחריו.",
        },
        {
          en: "Written for $1/\\lambda$, his formula is $1/\\lambda = (4/B)(1/2^2 - 1/m^2)$. [[person:johannes-rydberg|Johannes Rydberg]] saw from 1888 that replacing the 2 by any whole number describes other series. The constant $4/B$ is the Rydberg constant for hydrogen, up to the small difference between Balmer's air wavelengths and vacuum.",
          he: "כשכותבים אותה ל־$1/\\lambda$, הנוסחה שלו היא $1/\\lambda = (4/B)(1/2^2 - 1/m^2)$. [[person:johannes-rydberg|יוהנס רידברג]] ראה מ־1888 שהחלפת ה־2 בכל מספר שלם מתארת סדרות אחרות. הקבוע $4/B$ הוא קבוע רידברג של המימן, עד להבדל הקטן בין אורכי הגל של באלמר באוויר לבין הריק.",
        },
      ],
    },
    {
      title: { en: "Why n = 2", he: "מדוע ⁦n = 2⁩" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] heard of Balmer's formula early in 1913 and said later that once he saw it, everything became clear to him. In his [[term:bohr-model|model]] hydrogen's [[term:energy-level|energy levels]] are $E_n = -13.6\\ \\mathrm{eV}/n^2$, and each Balmer line is one jump that ends on the second level. Hα, from 3 to 2, carries $13.6\\,(1/4 - 1/9) = 1.89$ eV. The series limit is the energy to free an electron from $n = 2$, 3.40 eV.",
          he: "[[person:niels-bohr|נילס בור]] שמע על הנוסחה של באלמר בתחילת 1913 ואמר מאוחר יותר שברגע שראה אותה, הכול התבהר לו. ב[[term:bohr-model|מודל]] שלו [[term:energy-level|רמות האנרגיה]] של המימן הן ⁦E_n = −13.6 eV/n²⁩, וכל קו באלמר הוא קפיצה אחת שמסתיימת ברמה השנייה. ⁦Hα⁩, מ־3 ל־2, נושא ⁦13.6 (1/4 − 1/9) = 1.89 eV⁩. גבול הסדרה הוא האנרגיה לשחרור אלקטרון מ־⁦n = 2⁩, ⁦3.40 eV⁩.",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "A Balmer jump in Bohr's model: set the lower level to 2 and raise the upper level. Each step adds less energy, and the lines crowd towards the series limit near 365 nm. The radii are in their true ratio.",
            he: "קפיצת באלמר במודל בור: קבעו את הרמה התחתונה על 2 והעלו את העליונה. כל צעד מוסיף פחות אנרגיה, והקווים מצטופפים לעבר גבול הסדרה ליד ⁦365 nm⁩. הרדיוסים ביחס האמיתי שלהם.",
          },
        },
        {
          en: "Why are these lines visible when the others are not? The jumps to $n = 1$, the Lyman series, all carry more than 10.2 eV, far in the ultraviolet. Those to $n = 3$ and above all carry less than 1.51 eV, in the infrared. Only the drops to $n = 2$ carry between 1.89 and 3.40 eV, and the first four fall well inside the band, about 1.65 to 3.26 eV, that human eyes respond to. Hε, at 397 nm, sits at its violet edge. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] shows all three series side by side.",
          he: "מדוע הקווים האלה נראים כשהאחרים לא? הקפיצות ל־⁦n = 1⁩, סדרת ליימן, נושאות כולן יותר מ־⁦10.2 eV⁩, הרחק בעל־סגול. אלה ל־⁦n = 3⁩ ומעלה נושאות כולן פחות מ־⁦1.51 eV⁩, בתת־אדום. רק הנפילות ל־⁦n = 2⁩ נושאות בין ⁦1.89⁩ ל־⁦3.40 eV⁩, והארבע הראשונות נופלות היטב בתוך הפס, כ־⁦1.65⁩ עד ⁦3.26 eV⁩, שעין האדם מגיבה אליו. ⁦Hε⁩, ב־⁦397 nm⁩, יושב בקצה הסגול שלו. [[/quantum/the-bohr-atom|הפרק על אטום בור]] מראה את שלוש הסדרות זו לצד זו.",
        },
      ],
    },
    {
      title: { en: "In the sky and in the laboratory", he: "בשמיים ובמעבדה" },
      blocks: [
        {
          en: "Hydrogen is three quarters of the ordinary matter in the universe, and the Balmer lines are the most observed atomic lines in astronomy. Hα glows wherever hot stars ionise the hydrogen around them, in nebulae such as Orion's, and in the Sun's chromosphere, seen at the edge of the Moon in a total eclipse. Solar telescopes with narrow Hα filters watch flares and prominences every day.",
          he: "מימן הוא שלושה רבעים מהחומר הרגיל ביקום, וקווי באלמר הם הקווים האטומיים הנצפים ביותר באסטרונומיה. ⁦Hα⁩ זוהר בכל מקום שבו כוכבים חמים מיננים את המימן סביבם, בערפיליות כמו זו של אוריון, ובכרומוספרה של השמש, הנראית בשולי הירח בליקוי מלא. טלסקופי שמש עם מסנני ⁦Hα⁩ צרים צופים בהתפרצויות ובבליטות בכל יום.",
        },
        {
          en: "In stellar spectra the Balmer lines are dark, and their strength is a thermometer. To absorb a Balmer photon an atom must already sit in $n = 2$, 10.2 eV above the ground. In cool stars almost none do; in the hottest most hydrogen is ionised. The lines are strongest in stars of about 10 000 K. The Harvard classes of stars were first lettered by the strength of these lines, A for the strongest, before they were reordered by temperature.",
          he: "בספקטרומים של כוכבים קווי באלמר כהים, והעוצמה שלהם היא מדחום. כדי לבלוע פוטון באלמר אטום חייב כבר לשבת ב־⁦n = 2⁩, ⁦10.2 eV⁩ מעל היסוד. בכוכבים קרירים כמעט אף אטום אינו שם; בחמים ביותר רוב המימן מיונן. הקווים חזקים ביותר בכוכבים של כ־⁦10 000 K⁩. מחלקות הכוכבים של הרווארד סומנו בתחילה באותיות לפי עוצמת הקווים האלה, A לחזקים ביותר, לפני שסודרו מחדש לפי טמפרטורה.",
        },
        {
          en: "In the laboratory, Hα showed early that the simple formula is not the end. [[person:albert-michelson|Albert Michelson]] saw in 1887 that it is two close lines, the fine structure. In 1947 Willis Lamb and Robert Retherford found that the 2s and 2p states, equal in Dirac's theory, differ by about 1058 MHz, the Lamb shift, which launched quantum electrodynamics.",
          he: "במעבדה, ⁦Hα⁩ הראה מוקדם שהנוסחה הפשוטה אינה הסוף. [[person:albert-michelson|אלברט מייקלסון]] ראה ב־1887 שהוא שני קווים קרובים, המבנה הדק. ב־1947 מצאו וויליס לאמב ורוברט רתרפורד שמצבי ⁦2s⁩ ו־⁦2p⁩, השווים בתורה של דיראק, נבדלים בכ־⁦1058 MHz⁩, הסטת לאמב, שהניעה את האלקטרודינמיקה הקוונטית.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = B\\,\\frac{m^2}{m^2 - 4}, \\qquad B = 364.56\\ \\mathrm{nm},\\ m = 3, 4, 5, \\dots",
      text: {
        en: "Balmer's original formula of 1885, in wavelength. B is the series limit, in air.",
        he: "הנוסחה המקורית של באלמר מ־1885, באורך גל. ⁦B⁩ הוא גבול הסדרה, באוויר.",
      },
    },
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{2^2} - \\frac{1}{n^2}\\right), \\qquad n = 3, 4, 5, \\dots",
      text: {
        en: "The same series in Rydberg's form, with vacuum wavelengths and R_H = 10 967 758 m⁻¹.",
        he: "אותה סדרה בצורה של רידברג, עם אורכי גל בריק ו־⁦R_H = 10 967 758 m⁻¹⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "h\\nu = E_n - E_2 = 13.6\\ \\mathrm{eV}\\left(\\frac{1}{4} - \\frac{1}{n^2}\\right)",
      text: {
        en: "Photon energy of a Balmer line from Bohr's energy levels: from 1.89 eV for Hα up to 3.40 eV at the series limit.",
        he: "אנרגיית הפוטון של קו באלמר מרמות האנרגיה של בור: מ־⁦1.89 eV⁩ ל־⁦Hα⁩ ועד ⁦3.40 eV⁩ בגבול הסדרה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The Balmer lines", he: "קווי באלמר" },
    intro: {
      en: "Wavelengths in standard air from the NIST tables, photon energies from the Bohr levels with the proton's mass. Letters are Fraunhofer's names for the matching dark lines of the Sun. Hε lies almost on top of the calcium line H at 396.85 nm.",
      he: "אורכי גל באוויר תקני מטבלאות NIST, אנרגיות פוטון מרמות בור עם מסת הפרוטון. האותיות הן השמות של פראונהופר לקווים הכהים המתאימים של השמש. ⁦Hε⁩ שוכב כמעט על קו הסידן ⁦H⁩ ב־⁦396.85 nm⁩.",
    },
    header: [
      { en: "Line", he: "קו" },
      { en: "Jump", he: "קפיצה" },
      { en: "Wavelength in air (nm)", he: "אורך גל באוויר ⁦(nm)⁩" },
      { en: "Photon energy (eV)", he: "אנרגיית פוטון ⁦(eV)⁩" },
      { en: "Fraunhofer", he: "פראונהופר" },
    ],
    rows: [
      ["Hα", "3 → 2", "656.28", "1.889", "C"],
      ["Hβ", "4 → 2", "486.13", "2.550", "F"],
      ["Hγ", "5 → 2", "434.05", "2.856", "G′"],
      ["Hδ", "6 → 2", "410.17", "3.022", "h"],
      ["Hε", "7 → 2", "397.01", "3.122", "—"],
      ["H8", "8 → 2", "388.91", "3.187", "—"],
      [{ en: "Series limit", he: "גבול הסדרה" }, "∞ → 2", "364.60", "3.400", "—"],
    ],
  },
  timeline: [
    {
      year: "1814",
      title: { en: "Dark lines in the Sun", he: "קווים כהים בשמש" },
      text: {
        en: "[[person:joseph-fraunhofer|Fraunhofer]] labels the strongest solar lines. His C and F are the first two Balmer lines, seen in absorption.",
        he: "[[person:joseph-fraunhofer|פראונהופר]] מתייג את קווי השמש החזקים ביותר. ה־⁦C⁩ וה־⁦F⁩ שלו הם שני קווי באלמר הראשונים, הנראים בבליעה.",
      },
    },
    {
      year: "1868",
      title: { en: "Ångström's measurements", he: "המדידות של אונגסטרם" },
      text: {
        en: "Anders Ångström's atlas of the solar spectrum gives the four visible hydrogen lines to a fraction of a tenth of a nanometre.",
        he: "אטלס ספקטרום השמש של אנדרס אונגסטרם נותן את ארבעת קווי המימן הנראים בדיוק של חלק מעשירית ננומטר.",
      },
    },
    {
      year: "1885",
      title: { en: "Balmer's formula", he: "הנוסחה של באלמר" },
      text: {
        en: "[[person:johann-balmer|Balmer]] publishes λ = B m²/(m² − 4) in Basel and in the *Annalen der Physik*, and predicts further lines.",
        he: "[[person:johann-balmer|באלמר]] מפרסם את ⁦λ = B m²/(m² − 4)⁩ בבזל וב־*Annalen der Physik*, וחוזה קווים נוספים.",
      },
    },
    {
      year: "1887",
      title: { en: "Hα is double", he: "⁦Hα⁩ כפול" },
      text: {
        en: "[[person:albert-michelson|Michelson]] and Edward Morley's interferometer shows Hα as two close components.",
        he: "האינטרפרומטר של [[person:albert-michelson|מייקלסון]] ואדוארד מורלי מראה את ⁦Hα⁩ כשני רכיבים קרובים.",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr explains it", he: "בור מסביר אותה" },
      text: {
        en: "[[person:niels-bohr|Bohr]] derives the series as jumps ending on the second stationary state of hydrogen.",
        he: "[[person:niels-bohr|בור]] גוזר את הסדרה כקפיצות שמסתיימות במצב העומד השני של המימן.",
      },
    },
    {
      year: "1947",
      title: { en: "The Lamb shift", he: "הסטת לאמב" },
      text: {
        en: "Lamb and Retherford measure the small gap between the 2s and 2p levels, the lower level of every Balmer line.",
        he: "לאמב ורתרפורד מודדים את הפער הקטן בין רמות ⁦2s⁩ ו־⁦2p⁩, הרמה התחתונה של כל קו באלמר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Balmer series in simple terms?", he: "מהי סדרת באלמר במילים פשוטות?" },
      answer: {
        en: "The set of light wavelengths hydrogen gives out when its electron drops to the second energy level. Four of them are visible, at 656, 486, 434 and 410 nm, and the rest are in the near ultraviolet.",
        he: "קבוצת אורכי הגל של האור שהמימן פולט כשהאלקטרון שלו יורד לרמת האנרגיה השנייה. ארבעה מהם נראים, ב־⁦656⁩, ⁦486⁩, ⁦434⁩ ו־⁦410 nm⁩, והשאר בעל־סגול הקרוב.",
      },
    },
    {
      question: { en: "Why is the Balmer series visible?", he: "מדוע סדרת באלמר נראית?" },
      answer: {
        en: "Drops to the second level release between 1.89 and 3.40 eV, and photons of 1.65 to 3.26 eV are visible light. Drops to the first level release more than 10 eV (ultraviolet), and drops to the third level less than 1.51 eV (infrared).",
        he: "נפילות לרמה השנייה משחררות בין ⁦1.89⁩ ל־⁦3.40 eV⁩, ופוטונים של ⁦1.65⁩ עד ⁦3.26 eV⁩ הם אור נראה. נפילות לרמה הראשונה משחררות יותר מ־⁦10 eV⁩ (על־סגול), ונפילות לרמה השלישית פחות מ־⁦1.51 eV⁩ (תת־אדום).",
      },
    },
    {
      question: { en: "What is the wavelength of H-alpha?", he: "מהו אורך הגל של ⁦H-alpha⁩?" },
      answer: {
        en: "656.28 nm in air, as the NIST tables list it, and 656.47 nm in vacuum. It is the jump from n = 3 to n = 2, with a photon energy of 1.89 eV.",
        he: "⁦656.28 nm⁩ באוויר, כפי שטבלאות NIST מציגות אותו, ו־⁦656.47 nm⁩ בריק. זו הקפיצה מ־⁦n = 3⁩ ל־⁦n = 2⁩, עם אנרגיית פוטון של ⁦1.89 eV⁩.",
      },
    },
    {
      question: { en: "What is the Balmer series limit?", he: "מהו גבול סדרת באלמר?" },
      answer: {
        en: "364.6 nm in air (364.7 nm in vacuum): the wavelength of a photon whose energy, 3.40 eV, just frees an electron from the n = 2 level. Beyond it the spectrum is continuous.",
        he: "⁦364.6 nm⁩ באוויר (⁦364.7 nm⁩ בריק): אורך הגל של פוטון שהאנרגיה שלו, ⁦3.40 eV⁩, בדיוק משחררת אלקטרון מרמת ⁦n = 2⁩. מעבר לו הספקטרום רציף.",
      },
    },
  ],
  related: [
    "rydberg-formula",
    "spectral-line",
    "energy-level",
    "bohr-model",
    "excited-state",
    "ionization-energy",
  ],
  links: [
    {
      url: "https://doi.org/10.1002/andp.18852610506",
      label: { en: "J. J. Balmer, Notiz über die Spectrallinien des Wasserstoffs (1885)", he: "י׳ י׳ באלמר, הערה על הקווים הספקטרליים של המימן (1885)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "קווים חזקים של מימן, נתונים ספקטרוסקופיים בסיסיים" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786449008619945",
      label: { en: "J. R. Rydberg, On the structure of the line-spectra of the chemical elements (1890)", he: "י׳ ר׳ רידברג, על מבנה ספקטרומי הקווים של היסודות הכימיים (1890)" },
      publisher: "Philosophical Magazine",
    },
  ],
};
