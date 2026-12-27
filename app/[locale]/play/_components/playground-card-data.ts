/** One playground as the index, the popup and the description page show it. */
export interface PlaygroundCardData {
  slug: string;
  title: string;
  tagline: string;
  /** One short line, for a small card. */
  line: string;
  summary: string;
  branch: string;
  branchLabel: string;
  is3D: boolean;
  featured?: number;
  added: string;
  image: string;
  focus?: "bottom" | "right";
  tries: { id: string; title: string; text: string; href: string }[];
  topics: { href: string; title: string }[];
  terms: { href: string; title: string }[];
}
