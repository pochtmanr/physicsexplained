// The share-image renderer (satori, inside next/og) draws every character
// left to right in the order it is stored, so Hebrew comes out mirrored:
// letters reversed inside each word and the words in the wrong order. These
// helpers put a line of right-to-left text into the order it is seen, so that
// drawing it left to right, aligned right, reads correctly.
//
// A small part of the Unicode bidirectional algorithm, enough for titles:
// Hebrew runs, Latin runs and numbers, one level of embedding, no explicit
// marks. Pure.

type Direction = "R" | "L";

const HEBREW = /[\u0590-\u05FF\uFB1D-\uFB4F]/;
const LEFT_TO_RIGHT = /[\p{L}\p{N}]/u;
const MIRRORED: Record<string, string> = { "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<" };

function strongDirection(char: string): Direction | null {
  if (HEBREW.test(char)) return "R";
  if (LEFT_TO_RIGHT.test(char)) return "L";
  return null;
}

/** One line of right-to-left text, from stored order to the order it is seen. */
export function visualOrder(line: string): string {
  const chars = Array.from(line);
  const strong = chars.map(strongDirection);
  // Spaces and punctuation belong to a left-to-right run only when it has
  // left-to-right text on both sides ("Physics.explained", "E = mc²").
  const direction: Direction[] = chars.map((_, i) => {
    if (strong[i]) return strong[i] as Direction;
    let before: Direction | null = null;
    for (let j = i - 1; j >= 0 && !before; j--) before = strong[j];
    let after: Direction | null = null;
    for (let j = i + 1; j < chars.length && !after; j++) after = strong[j];
    return before === "L" && after === "L" ? "L" : "R";
  });

  const runs: { direction: Direction; chars: string[] }[] = [];
  chars.forEach((char, i) => {
    const last = runs.at(-1);
    if (last && last.direction === direction[i]) last.chars.push(char);
    else runs.push({ direction: direction[i], chars: [char] });
  });

  return runs
    .reverse()
    .map((run) =>
      run.direction === "L"
        ? run.chars.join("")
        : run.chars
            .reverse()
            .map((char) => MIRRORED[char] ?? char)
            .join(""),
    )
    .join("");
}

/** Text broken at spaces into lines of at most `width` characters, in stored order. */
export function wrapLines(text: string, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/)) {
    if (line && Array.from(line).length + 1 + Array.from(word).length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}
