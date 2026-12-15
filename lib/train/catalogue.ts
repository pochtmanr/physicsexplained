// Every practice problem on the site, grouped by the topic it belongs to, in
// the order the topics appear in their branch.
import { BRANCHES } from "@/lib/content/branches";
import { compareByDifficulty } from "@/lib/content/difficulty";
import { deriveProblemTitle } from "@/lib/content/problem-title";
import { PROBLEMS } from "@/lib/content/problems";
import type { ProblemDifficulty } from "@/lib/content/types";

export interface TrainProblem {
  id: string;
  title: string;
  difficulty: ProblemDifficulty;
  /** Path without the locale. */
  href: string;
  /** How many checked steps the problem has. */
  steps: number;
  /** The step whose correct answer counts the problem as solved. */
  finalStepId: string;
  /** Opening of the statement, where it exists in the page's language. */
  excerpt?: string;
}

export interface TrainGroup {
  branchSlug: string;
  topicSlug: string;
  /** English title from the registry; pages may swap in a translation. */
  topicTitle: string;
  problems: TrainProblem[];
}

export function getTrainGroups(): TrainGroup[] {
  const groups: TrainGroup[] = [];
  for (const branch of BRANCHES) {
    for (const topic of branch.topics) {
      const problems = PROBLEMS.filter((p) => p.primaryTopicSlug === topic.slug)
        .sort(compareByDifficulty)
        .map((p) => ({
          id: p.id,
          title: deriveProblemTitle(p.id, p.primaryTopicSlug, p.difficulty),
          difficulty: p.difficulty,
          href: `/${branch.slug}/${topic.slug}/problems/${p.id}`,
          steps: p.steps.length,
          finalStepId: p.finalAnswerStepId,
        }));
      if (problems.length > 0) {
        groups.push({ branchSlug: branch.slug, topicSlug: topic.slug, topicTitle: topic.title, problems });
      }
    }
  }
  return groups;
}
