// The prompts the MCP server offers. Each tells the assistant which tools to
// call first, so the lesson is built from the article and not from memory.

const FIND = (topic: string) =>
  `Find "${topic}" on Physics.explained with the search tool (skip this if it is already a path).`;
const RULES =
  "Use only what the article says for facts, numbers and equations, keep its notation, and give the article's address at the end.";

export function lessonPrompt(topic: string, level?: string, minutes?: string): string {
  return [
    `I am a physics teacher. Plan a ${minutes?.trim() || "45"}-minute lesson on "${topic}" for ${level?.trim() || "students aged 15 to 17"}.`,
    "",
    `1. ${FIND(topic)}`,
    "2. Call get_lesson_outline for it, and get_article (or get_term) for the full text.",
    "3. Write the lesson slide by slide: a title slide, three learning goals, eight to twelve content slides with one idea each (a heading, at most four short points, the equation in LaTeX where there is one), two questions for the class with answers in the speaker notes, and a summary slide.",
    "4. Say on which slides to open a live figure, and give me the class mode link from the outline so I can present the article's own slides.",
    "",
    RULES,
  ].join("\n");
}

export function worksheetPrompt(topic: string, level?: string): string {
  return [
    `I am a physics teacher. Write a one-page worksheet on "${topic}" for ${level?.trim() || "students aged 15 to 17"}.`,
    "",
    `1. ${FIND(topic)}`,
    "2. Call get_article (or get_term) for the full text.",
    "3. Write a short recap of the key idea, then eight exercises that go from recall to calculation to one open question, with space cues for answers. Put a full answer key with worked steps on a separate page.",
    "",
    RULES,
  ].join("\n");
}

export function quizPrompt(topic: string, questions?: string): string {
  return [
    `I am a physics teacher. Write a ${questions?.trim() || "8"}-question multiple-choice quiz on "${topic}".`,
    "",
    `1. ${FIND(topic)}`,
    "2. Call get_article (or get_term) for the full text.",
    "3. Give each question four options with one correct answer, wrong options that reflect common mistakes, and a one-sentence explanation of the right answer. List the answer key at the end.",
    "",
    RULES,
  ].join("\n");
}

export function calculationPrompt(problem: string): string {
  return [
    `Work through this problem with Physics.explained: ${problem}`,
    "",
    "1. Find the equation with the search tool, kind \"equation\", and call show_equation. Check that its \"holds when\" fits the problem, and say so.",
    "2. List what is known, with units converted to SI, then call solve_equation.",
    "3. Pick the input that matters most and call plot_function to show how the result changes with it over a sensible range.",
    "4. State the result with a sensible number of figures, the assumptions behind it, and which are most likely to be wrong in practice.",
    "",
    RULES,
  ].join("\n");
}

export function experimentPrompt(phenomenon: string): string {
  return [
    `Help me explore "${phenomenon}" with a live experiment.`,
    "",
    "1. Find a figure or playground with the search tool, kind \"figure\", and call show_figure.",
    "2. Call show_equation for the equation that governs it, and say which control or part of the figure stands for which symbol.",
    "3. Give me three things to try, each with a prediction from the equation first and what to look for in the figure.",
    "",
    RULES,
  ].join("\n");
}
