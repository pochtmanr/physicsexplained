import { BRANCHES } from "@/lib/content/branches";

/** The branches a reader can pick in the profile questions, in the site's order. Server side: the branch list is large. */
export const BRANCH_SLUGS: readonly string[] = BRANCHES.map((b) => b.slug);
