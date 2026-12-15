import katex from "katex";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";

const GREEK = new Set([
  "alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "kappa", "lambda",
  "mu", "nu", "xi", "pi", "rho", "sigma", "tau", "phi", "chi", "psi", "omega",
  "Gamma", "Delta", "Theta", "Lambda", "Sigma", "Phi", "Psi", "Omega",
]);

function partTex(part: string): string {
  if (GREEK.has(part)) return `\\${part}`;
  return part.length > 1 ? `\\mathrm{${part}}` : part;
}

/**
 * TeX for a variable name as the problem files write it: `theta_0` → θ₀,
 * `T_small` → T with an upright subscript, `omega` → ω.
 */
export function symbolTex(name: string): string {
  const [base, ...rest] = name.split("_");
  const sub = rest.join("\\_");
  return sub ? `${partTex(base)}_{${GREEK.has(sub) ? `\\${sub}` : `\\mathrm{${sub}}`}}` : partTex(base);
}

/** Inline maths. Always left-to-right, also inside Hebrew text. */
export function Tex({ tex, className }: { tex: string; className?: string }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: false });
  return <span dir="ltr" className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Text in which `$…$` spans are maths: "the period is $2\pi\sqrt{L/g}$". */
export function MathText({ text }: { text: string }) {
  const parts = text.split(/\$([^$]+)\$/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <Tex key={i} tex={part} /> : part))}
    </>
  );
}
