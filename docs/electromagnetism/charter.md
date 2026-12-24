# § 02 Electromagnetism — scientific charter

The rules every upgraded electromagnetism topic, figure, problem, formula and dictionary article follows.
It sits on top of the site-wide standard (`docs/article-upgrade.md`, `docs/figure-full-view.md`,
`components/physics/_shared/README.md`, `docs/dictionary-articles.md`): those documents say *how*,
this one says *what is physically said*. Progress: [`status.md`](status.md).

## 1. What the branch is for

A reader who finishes it can follow a first university course in electricity and magnetism and knows why its
laws are believed. Each law arrives with the experiment behind it, then is derived or stated plainly as a law.
Where a famous story is doubtful, the text says so or leaves it out.

Anti-goals: formulas announced without a reason, legends told as history, "it turns out", the field explained
only by metaphor, idealisations (point charge, infinite plane, perfect conductor, statics) that are not named.

## 2. Notation

| Quantity | Write | Notes |
|---|---|---|
| Charge | $q$ for a small or point charge, $Q$ for the charge on a body | Signed. $\lvert q\rvert$ where only size is meant. |
| Elementary charge | $e$ | Positive. The electron has charge $-e$. |
| Coulomb's constant | $k = \dfrac{1}{4\pi\varepsilon_0}$ | Both forms are shown once on FIG.01; later pages use $\dfrac{1}{4\pi\varepsilon_0}$ in derivations and $k$ for numbers. |
| Vacuum permittivity | $\varepsilon_0$ | `\varepsilon`, never `\epsilon`. |
| Electric field, force | $\mathbf E$, $\mathbf F$; sizes $E$, $F$ | Vectors are bold upright (`\mathbf`), never arrows. Unit N/C or V/m, said once to be the same. |
| Distance, unit vector | $r$, $\hat{\mathbf r}$ | $\hat{\mathbf r}$ points from the source to the field point. |
| Potential, voltage | $V$; $\Delta V$ or $V_{AB} = V_A - V_B$ | A voltage is a difference. Say where $V = 0$ is. |
| Potential energy, stored energy | $U$; density $u$ | |
| Dipole moment | $\mathbf p = q\,\mathbf d$ | $\mathbf d$ from the negative to the positive charge. |
| Flux | $\Phi_E$ | Outward normal positive for a closed surface; $d\mathbf A$. |
| Charge densities | $\lambda$ (C/m), $\sigma$ (C/m²), $\rho$ (C/m³) | |
| Capacitance, dielectric constant | $C$, $\kappa$ | $\kappa$ is the same number as $\varepsilon_r$; say so once. |
| Image charge | $q'$ at distance $b$ from the centre | $R$ sphere radius, $a$ distance of the real charge. |

Formulas stay left-to-right in Hebrew.

## 3. Constants and data

Code reads constants from `lib/physics/constants.ts`: $\varepsilon_0$ = 8.8541878128 × 10⁻¹² F/m,
$k$ = 8.9875518 × 10⁹ N·m²/C² (8.99 × 10⁹ in the text), $e$ = 1.602176634 × 10⁻¹⁹ C (exact since 2019),
electron mass 9.109 × 10⁻³¹ kg. Since 2019 $\varepsilon_0$ and $k$ are measured, not exact.
One coulomb is 6.24 × 10¹⁸ elementary charges. Dry air at sea level breaks down near 3 MV/m over gaps of about a
centimetre (more over smaller gaps). Electron and proton in hydrogen: the electric pull is 2.27 × 10³⁹ times the
gravitational one. Dielectric constants are typical values at low frequency and room temperature; name the source.

The same case has the same numbers on every page.

## 4. Physics that is easily said wrong

- **Coulomb's law** holds for point charges at rest. Charged metal balls that are close move each other's charge about, and the law between centres fails.
- **Superposition** is an experimental fact, not logic. A conductor nearby changes where charges sit; it does not break superposition.
- **Rubbing** moves electrons. Franklin's sign was a guess and electrons came out negative; positive charge in a wire is a convention, not a mistake in the sums.
- **Field lines** are a drawing. In a flat drawing of a three-dimensional field the gap between lines does not follow $1/r^2$: a page shows $1/r$. Density means strength only in space. A released charge does not in general follow a field line.
- **A dipole's lines** return to the negative charge, except the ones along the axis.
- **Flux** through a closed surface depends on the charge inside; the **field** on the surface depends on all charges.
- **Gauss's law** is always true; it gives the field only with symmetry.
- **Zero field is not zero potential**, and the reverse. A field follows the slope of $V$, not its value.
- **Potential energy** belongs to the pair or the system. Building a charge distribution counts each pair once, hence the factor ½.
- **The lost half** when a capacitor is charged from a fixed voltage in one step is independent of $R$. Charging in steps or through an inductor avoids it.
- **A capacitor stores separated charge**; its net charge is zero.
- **With the battery connected** $V$ is fixed; disconnected, $Q$ is fixed. Every "what if" says which.
- **Inside a conductor** $\mathbf E = 0$ only in equilibrium. Just outside $E = \sigma/\varepsilon_0$, so $\sigma = \varepsilon_0 E$ (multiply, do not divide).
- **Shielding** by a closed conductor is exact for static outside fields. A charge *inside* a cage is felt outside unless the cage is grounded. Waves and meshes are another argument: skin depth and hole size.
- **A sharp point** has a high field because its curvature is high, on a conductor at one potential. The potential there is no higher.
- **A grounded plane or sphere is not neutral**: the induced charge came from the ground. An isolated sphere needs a second image.
- **Image charges**: the force on the real charge is that of the image; the energy is **half** that of the pair of real charges, because the image moves too and the field fills only half of space.

## 5. Sources

Primary: Franklin, *Experiments and Observations on Electricity* (1751 and later) and founders.archives.gov; Priestley, *History and Present State of Electricity* (1767);
Coulomb, *Mém. Acad. R. Sci.* (1785, printed 1788); Cavendish, *Electrical Researches*, ed. Maxwell (1879); Volta, *Phil. Trans.* 90 (1800) 403;
Faraday, *Experimental Researches in Electricity*; Thomson (Kelvin), *Reprint of Papers on Electrostatics and Magnetism* (1872);
Gauss, *Allgemeine Lehrsätze* (1839) and *Werke* V; Millikan, *Phys. Rev.* 2 (1913) 109; Williams, Faller and Hill, *Phys. Rev. Lett.* 26 (1971) 721.
Modern: Purcell and Morin, *Electricity and Magnetism*; Griffiths, *Introduction to Electrodynamics*; Feynman, *Lectures* Vol. II; Jackson.
History: Heilbron, *Electricity in the 17th and 18th Centuries*; Gillmor, *Coulomb*; Whittaker, *History of the Theories of Aether and Electricity*.
A quotation needs a published source, given in the guide or article.

## 6. Formulas

Every formula an upgraded topic teaches is an entry in `lib/content/electromagnetism/<topic>.ts` with all optional fields of
`Equation` filled (`kind`, `symbols`, `forms`, `relatedEquations`, `terms`) and strings in
`messages/<locale>/equations/<slug>.json`, `validity` and `symbols` included. `tests/content/equation-details.test.ts` checks it.
The formulas page, the app and the tutor read this data, so an entry must make sense without its article:
every symbol explained, units given, conditions stated. Those strings are plain text, without TeX.

- `kind`: *definition* (true by naming), *law* (found by experiment), *derived* (follows from others), *approximation* (holds within limits).
- `forms`: only rearrangements a reader would use; empty for a definition that has none.

## 7. Figures

1. Every curve and number is computed from `lib/physics/`, tested against a hand calculation or a published value.
2. Arrows on one figure share one scale, or the figure says that only direction is shown.
3. Field lines are integrated, start and end where charge is, and their number per charge is the same for every charge in the figure.
4. What is not to scale, slowed, cut in half or idealised is said in the guide. A figure of an infinite line or plane is not called a point charge.
5. The sign of a charge is shown by + and −, never by colour alone. No left/right and no colour names in captions or guide text.

## 8. Review checklist

- [ ] Every number matches `lib/physics/` and a source; limits behave (far away, at contact, κ = 1, zero charge, infinite plane, a → R).
- [ ] Directions and signs match the text. Every control does something; every "try this" step gives the stated result.
- [ ] Solvers reproduce the answers; each wrong choice has a "why" that names a real misconception.
- [ ] Every date, name, number and "first" is checked against an opened source.
- [ ] Seven sections and "What's next"; formulas are TeX; terms, scientists and formulas are linked.
- [ ] The same case has the same numbers on every page.
