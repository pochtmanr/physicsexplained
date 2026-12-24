# § 01 Classical Mechanics — scientific charter

The rules every upgraded mechanics topic, figure, problem, formula and dictionary article follows.
It sits on top of the site-wide standard (`docs/article-upgrade.md`, `docs/figure-full-view.md`,
`components/physics/_shared/README.md`, `docs/dictionary-articles.md`): those documents say *how*,
this one says *what is physically said*. Progress: [`status.md`](status.md).

## 1. What the branch is for

A reader who finishes it can follow a first university mechanics course and knows why its laws are
believed. Each law arrives with the observation or experiment behind it, then is derived or stated
plainly as a law. Where a famous story is doubtful, the text says so or leaves it out.

Anti-goals: formulas announced without a reason, legends told as history, forces that nobody can
point to, idealisations (no friction, point mass, constant g) that are not named.

## 2. Notation

| Quantity | Write | Notes |
|---|---|---|
| Position, velocity, acceleration | $x$, $v$, $a$ in one dimension; $\mathbf r$, $\mathbf v$, $\mathbf a$ as vectors | Start values $x_0$, $v_0$. Vectors are bold upright (`\mathbf`), never arrows, in new text and formulas. |
| Acceleration of free fall | $g$ | $g = 9.81\ \text{m/s}^2$ in the text and in problems that say so. Code uses standard gravity 9.80665 m/s². $g$ is a positive number; the direction is stated. |
| Force | $\mathbf F$; $\sum\mathbf F$ or $F_{\text{net}}$ for the net force | The second law is always written for the **net** force. |
| Weight, normal force | $W = mg$, $N$ | $N$ is not equal to $mg$ in general; say where it comes from. |
| Friction | $f_s \le \mu_s N$, $f_k = \mu_k N$ | Static friction is an inequality. |
| Drag | $F_d = b v$ (linear), $F_d = \tfrac12 \rho C_d A v^2$ (quadratic) | $\eta$ is the dynamic viscosity, $r$ the sphere's radius. |
| Angular velocity | $\omega$ for a body, $\Omega$ for a rotating frame | Radians per second. |
| Latitude | $\varphi$ | |
| Launch angle, slope angle | $\theta$ | |
| Terminal speed | $v_t$ | |

Formulas stay left-to-right in Hebrew.

## 3. Constants and data

Code reads constants from `lib/physics/constants.ts`: standard gravity 9.80665 m/s², sidereal day
86 164.09 s (Ω = 7.2921 × 10⁻⁵ rad/s), mean Earth radius 6371 km, GM of the Earth 3.986 × 10¹⁴ m³/s².
Local gravity runs from 9.780 m/s² at the equator to 9.832 m/s² at the poles. Moon 1.62 m/s², Mars 3.71 m/s² (NASA fact sheets).
Friction coefficients and drag coefficients are typical values and are called that; name the source.

The same case has the same numbers on every page.

## 4. Physics that is easily said wrong

- **First law**: no *net* force. It also says which frames the other laws hold in.
- **Second law**: $\mathbf F_{\text{net}} = d\mathbf p/dt$ holds for a system that no matter enters or leaves. For a
  rocket or a growing raindrop the momentum of the matter that joins or leaves must be counted too.
- **Third-law pairs** act on two different bodies and are of the same kind. Weight and normal force on one body are not such a pair.
- **Rolling is not sliding**: a solid ball rolling down a slope has $a = \tfrac57 g\sin\theta$.
- **Centripetal force** is a role played by real forces, not an extra force in a diagram.
- **Total drag** is the sum of its parts, not the larger one.
- **Kinetic friction** independent of speed and area is an approximation with limits.
- **Fictitious forces** depend on the frame, are proportional to mass and have no partner under the third law.
- **Coriolis**: to the right in the northern hemisphere for horizontal motion; it does no work; it does not set the swirl of a sink.
- **Foucault's pendulum**: $T = T_{\text{sid}}/\sin\varphi$ with the sidereal day of 23.93 h.

## 5. Sources

Primary: Galileo, *Discorsi* (1638); Newton, *Principia* (1687, 1713, 1726; Cohen and Whitman's translation) and
*A Treatise of the System of the World* (1728); Huygens, *Horologium Oscillatorium* (1673); Amontons, *Mém. Acad. R. Sci.* (1699);
Coulomb, *Théorie des machines simples* (1785); d'Alembert, *Traité de dynamique* (1743);
Coriolis, *J. École Polytechnique* 15 (1835); Foucault, *Comptes rendus* 32 (1851) 135; Stokes, *Trans. Camb. Phil. Soc.* 9 (1851).
Modern: Kleppner and Kolenkow, *An Introduction to Mechanics*; Taylor, *Classical Mechanics*; Feynman, *Lectures* Vol. I.
History: Drake, *Galileo at Work*; Westfall, *Never at Rest*; Dowson, *History of Tribology*.
A quotation needs a published source, given in the guide or article.

## 6. Formulas

Every formula an upgraded topic teaches is an entry in `lib/content/classical-mechanics/<topic>.ts` with all optional fields of
`Equation` filled (`kind`, `symbols`, `forms`, `relatedEquations`, `terms`) and strings in
`messages/<locale>/equations/<slug>.json`, `validity` and `symbols` included. `tests/content/equation-details.test.ts` checks it.
The formulas page, the app and the tutor will read this data, so an entry must make sense without its article:
every symbol explained, units given, conditions stated. Those strings are plain text, without TeX.

- `kind`: *definition* (true by naming), *law* (found by experiment), *derived* (follows from others), *approximation* (holds within limits).
- `forms`: only rearrangements a reader would use; empty for a definition that has none.

## 7. Figures

1. Every curve and number is computed from `lib/physics/`, tested against a hand calculation or a published value.
2. Force arrows on one figure share one scale; a net force drawn is the sum of the arrows drawn.
3. What is not to scale, slowed or idealised is said in the guide.
4. No left/right and no colour names in captions or guide text.

## 8. Review checklist

- [ ] Every number matches `lib/physics/` and a source; limits behave (no air, no friction, θ = 0 and 90°, Ω = 0, equator and pole).
- [ ] Directions and signs match the text. Every control does something; every "try this" step gives the stated result.
- [ ] Solvers reproduce the answers; each wrong choice has a "why" that names a real misconception.
- [ ] Every date, name, number and "first" is checked against an opened source.
- [ ] Seven sections and "What's next"; formulas are TeX; terms, scientists and formulas are linked.
- [ ] The same case has the same numbers on every page.
