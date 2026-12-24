# § 04 Relativity — scientific charter

The rules every upgraded relativity topic, figure, problem, formula and dictionary article follows.
It sits on top of the site-wide standard (`docs/article-upgrade.md`, `docs/figure-full-view.md`,
`components/physics/_shared/README.md`, `docs/dictionary-articles.md`): those documents say *how*,
this one says *what is physically said*. Progress: [`status.md`](status.md).

## 1. What the branch is for

A reader who finishes it can follow a first university course in special relativity, meets general relativity honestly, and knows
which experiments force each step. Results are derived from the postulates with school algebra where that is possible.
Where a famous story is doubtful, the text says so or leaves it out.

Anti-goals: "everything is relative", paradoxes left as marvels, "moving clocks appear to run slow" as if it were an illusion, history told as a
straight march to 1905, drama in place of argument.

## 2. Notation

| Quantity | Write | Notes |
|---|---|---|
| Frames | $S$ and $S'$; $S'$ moves at $+v$ along $x$ of $S$, origins meet at $t = t' = 0$ | Name them too (platform, train). |
| Speed of light | $c$ | Exactly 299 792 458 m/s since 1983; $3.00 \times 10^8$ m/s in estimates. |
| Speed ratio, Lorentz factor | $\beta = v/c$, $\gamma = 1/\sqrt{1-\beta^2}$ | $v$ between frames, $u$ for a body inside one. |
| Galilean rule | $x' = x - vt$, $t' = t$; $u' = u - v$ | Same primes on every page. |
| Lorentz rule | $x' = \gamma(x - vt)$, $t' = \gamma(t - vx/c^2)$ | Quoted in Module 1, derived in Module 2. |
| Proper time, proper length | $\tau$ or $\Delta\tau$, $L_0$ | $\Delta t = \gamma\,\Delta\tau$, $L = L_0/\gamma$. |
| Interval | $s^2 = (ct)^2 - x^2 - y^2 - z^2$ | Timelike positive. State the sign choice wherever it matters. |
| Spacetime diagram | $ct$ upward, $x$ along; light at 45° | The $x'$ axis has slope $\beta$. |
| Fringe shift | $\Delta N$ | Arm length $L$ is one way, after folding. |

Vectors are bold upright (`\mathbf`). Formulas stay left-to-right in Hebrew.

## 3. Constants and data

Code reads constants from `lib/physics/constants.ts`. Since 2019 $\mu_0$ and $\varepsilon_0$ are measured and $c$ is exact, so $1/\sqrt{\mu_0\varepsilon_0}$ gives $c$ by definition of the units, to their
measured precision: it is not a measurement of $c$ today, though it was in 1856.
Earth's orbital speed 29.8 km/s, $\beta \approx 10^{-4}$, $\beta^2 \approx 10^{-8}$. Michelson and Morley, Cleveland, 8 to 12 July 1887: $L \approx 11$ m one way, or $2\times10^7$ wavelengths, so 550 nm;
expected change on turning through 90° about 0.4 fringe (amplitude 0.2), found certainly less than a twentieth of that, probably less than a fortieth.

The same case has the same numbers on every page.

## 4. Physics that is easily said wrong

- **Galilean invariance is not "no such thing as motion"**: velocity is relative, acceleration is not.
- **An inertial frame** is one where free bodies move straight at constant speed, not "a frame moving at constant velocity" with nothing said about relative to what.
- **Fringe shift**: turning by 90° swaps the arms, so the *change* is $\Delta N = 2Lv^2/(\lambda c^2)$. As a curve in the angle its amplitude is **half** of that, $\frac{L v^2}{\lambda c^2}\cos 2\theta$.
  The effect is of **second** order in $v/c$.
- **The 1887 result** was a limit, not a zero, and was taken on a few days in July; the check at other seasons was planned and not made. Later repeats did it.
- **What it ruled out**: a stationary aether with Galilean addition. It did not by itself prove the postulates. A fully dragged aether is excluded by stellar aberration; partial drag (Fizeau 1851) is what relativity's velocity addition gives.
- **Einstein's debt to Michelson and Morley** is disputed by historians: his paper mentions "unsuccessful attempts" and rests on electrodynamics.
- **Second postulate**: light's speed does not depend on the motion of the source. That it is the same for every inertial observer follows with the first postulate.
- **Simultaneity**: observers do not disagree because light reaches them at different times. They correct for travel time and *still* disagree. In the train's frame the passenger is at rest, midway between the marks, and light from both
  moves at $c$ relative to them; the flashes arrive one after the other, therefore the strikes were not simultaneous **in that frame**. Never say that the passenger "runs into" the light in their own frame.
- **Order in time** can be reversed only for spacelike separation. Cause and effect keep their order.
- **Sign check**: events simultaneous in $S$: in $S'$, moving toward the front, the front event is earlier, $\Delta t' = -\gamma v\,\Delta x/c^2$.
- **Time dilation** is mutual, and needs one clock present at both events. **Length contraction** compares ends at one time in the frame that measures. It is not what a photograph shows.
- **Lorentz and Poincaré** had the transformation before Einstein's paper; what each meant by it differs. Say what each published and when.
- **Maxwell** wrote about twenty equations in 1865; the four are Heaviside's form. Keep his 1862 and 1865 sentences apart.

## 5. Sources

Primary: Galileo, *Dialogo* (1632); Newton, *Principia*, Scholium; Bradley (1729); Fizeau (1849, 1851); Weber and Kohlrausch (1856); Foucault, *Comptes rendus* 55 (1862);
Maxwell (1861–62, 1865); Michelson (1881); Michelson and Morley, *Am. J. Sci.* 34 (1887) 333; FitzGerald, *Science* 13 (1889) 390; Hertz, *Electric Waves*; Lorentz (1892, 1895, 1904); Poincaré (1898, 1904, 1905);
Einstein, *Ann. Phys.* 17 (1905) 891; Minkowski (1908).
Modern: Taylor and Wheeler, *Spacetime Physics*; Morin, *Special Relativity*; French, *Special Relativity*; Rindler; Will, *Living Reviews*.
History: Pais, *Subtle is the Lord*; Swenson, *The Ethereal Aether*; Darrigol, *Electrodynamics from Ampère to Einstein*; Norton; Stachel (ed.), *Einstein's Miraculous Year*; Galison.
A quotation needs a published source, given in the guide or article; a translation is named.

## 6. Formulas

Every formula an upgraded topic teaches is an entry in `lib/content/relativity/<topic>.ts` with all optional fields of
`Equation` filled (`kind`, `symbols`, `forms`, `relatedEquations`, `terms`) and strings in
`messages/<locale>/equations/<slug>.json`, `validity` and `symbols` included. `tests/content/equation-details.test.ts` checks it.
The formulas page, the app and the tutor read this data, so an entry must make sense without its article:
every symbol explained, units given, conditions stated. Those strings are plain text, without TeX.

- `kind`: *definition* (true by naming), *law* (found by experiment), *derived* (follows from others), *approximation* (holds within limits).
- `forms`: only rearrangements a reader would use; empty for a definition that has none.

## 7. Figures

1. Every curve and number is computed from `lib/physics/`, tested against a hand calculation or a published value.
2. A figure states whose frame it is drawn in. Two frames are two pictures, or one picture with a switch.
3. In every frame light moves at $c$ in that frame's picture. A moving length is drawn contracted.
4. What is slowed, exaggerated or not to scale is said in the guide, above all the speeds.
5. No left/right and no colour names in captions or guide text.
6. Data and prediction are told apart by more than colour. Measured points come from a published table, never invented.

## 8. Review checklist

- [ ] Every number matches `lib/physics/` and a source; limits behave (β → 0 gives Galileo, β → 1 diverges as stated, equal events).
- [ ] Signs and orders of events match between text, figure and formula. Every control does something; every "try this" step gives the stated result.
- [ ] Solvers reproduce the answers; each wrong choice has a "why" that names a real misconception.
- [ ] Every date, name, number and "first" is checked against an opened source.
- [ ] Seven sections and "What's next"; formulas are TeX; terms, scientists and formulas are linked.
- [ ] The same case has the same numbers on every page.
