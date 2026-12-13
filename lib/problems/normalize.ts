/**
 * Pre-parse normalizer. Converts common student input forms into
 * mathjs-parseable expressions. Used by `verifyStep` before parsing.
 *
 * Conventions:
 *   - `pi`, `π` → `PI` (mathjs constant)
 *   - `**` → `^`
 *   - `45°` → `45*deg`
 *   - `30cos(x)` → `30*cos(x)` (implicit multiplication)
 *   - `vx = ... = 21.2` → `21.2` (drop equals-tail)
 *   - trig function names lowercased
 *   - trailing unit token stripped (e.g. `m/s`, `deg`, `rad`, `Hz`),
 *     also when glued to a plain number (`3.1s`)
 *   - decimal comma in a plain number → point (`3,12` → `3.12`)
 */

const TRIG = /\b(SIN|COS|TAN|ASIN|ACOS|ATAN|SINH|COSH|TANH|LOG|LN|SQRT|EXP|ABS)\b/gi;
const UNIT = "(?:m\\/s\\^?2?|m\\/s|m|km|cm|mm|s|ms|N|J|W|Hz|deg|rad|kg|g)";
// Only after a value: in "v_0 * sin(theta) / g" the last token is the variable g.
const TRAIL_UNITS = new RegExp(`(?<=[0-9).])\\s+${UNIT}\\s*$`, "i");
// A lone number with the unit glued on: "3.1s", "-2e3 m/s". Only when the whole
// input is that, so "2g" inside a formula keeps meaning 2*g.
const NUMBER_WITH_UNIT = new RegExp(`^([-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?)\\s*${UNIT}$`, "i");
// A lone number written with a decimal comma: "3,12".
const DECIMAL_COMMA = /^([-+]?\d+),(\d+)$/;

export function normalizeStudentExpr(raw: string): string {
  let s = raw.trim();
  if (!s) return "";

  // Drop everything before the LAST `=` so "vx = 30cos(45) = 21.2" → "21.2".
  const lastEq = s.lastIndexOf("=");
  if (lastEq >= 0) s = s.slice(lastEq + 1).trim();

  // Strip trailing unit token.
  s = s.replace(TRAIL_UNITS, "");
  s = s.replace(DECIMAL_COMMA, "$1.$2");
  s = s.replace(NUMBER_WITH_UNIT, "$1");

  // pi / π → PI.
  s = s.replace(/π/g, "PI").replace(/\bpi\b/g, "PI");

  // ** → ^.
  s = s.replace(/\*\*/g, "^");

  // 45° → 45*deg.
  s = s.replace(/°/g, "*deg");

  // Lowercase trig and other math function names.
  s = s.replace(TRIG, (m) => m.toLowerCase());

  // Implicit multiplication: digit/closeparen followed by letter or openparen.
  // Run twice to catch chains like "2pi r" → "2*pi*r".
  for (let i = 0; i < 2; i++) {
    // `8.86e+3` is one number, not 8.86 times e.
    s = s.replace(/([0-9)])\s*(?![eE][-+]?\d)([a-zA-Z_(])/g, "$1*$2");
  }

  // Implicit multiplication: identifier followed directly by `(`.
  s = s.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\(/g, (match, name) => {
    // Don't insert `*` after a known function name.
    const known = new Set([
      "sin","cos","tan","asin","acos","atan","sinh","cosh","tanh",
      "log","ln","sqrt","exp","abs","min","max","atan2",
    ]);
    return known.has(name) ? `${name}(` : `${name}*(`;
  });

  // Collapse repeated whitespace.
  s = s.replace(/\s+/g, " ");

  return s.trim();
}
