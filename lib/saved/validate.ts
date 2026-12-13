// Does a saved-item key name something that is really on the site?
import { getEquation } from "@/lib/content/equations";
import { getProblem } from "@/lib/content/problems";
import { isPublished } from "@/lib/seo/published";
import { parseKey } from "./keys";

export function isSaveable(key: string): boolean {
  const parsed = parseKey(key);
  if (!parsed) return false;
  switch (parsed.kind) {
    case "topic":
      return isPublished("topic", parsed.id);
    case "figure":
      // The figure number is not checked: captions live in the article text.
      return isPublished("topic", parsed.id.split("#")[0]);
    case "dictionary":
      return isPublished("glossary", parsed.id);
    case "physicist":
      return isPublished("physicist", parsed.id);
    case "equation":
      return getEquation(parsed.id) !== undefined;
    case "problem":
      return getProblem(parsed.id) !== undefined;
  }
}
