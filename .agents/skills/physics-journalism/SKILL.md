---
name: physics-journalism
description: Report, draft or edit original science journalism for the Physics.explained blog. Use for news, hands-on explainers, headlines, ledes, source checks or blind editorial comparisons. Excludes topic MDX and dictionary rewrites.
---

# Physics.explained science desk

Give the reader a small piece of the investigation. The best sentence in the story should let someone see something in a plot or predict something in a figure that they couldn't before. If you have only an announcement and a label for its significance, hold the story.

## Reusable assignment

> Write for a curious reader who can follow an argument but may never have seen [instrument]. Using [primary records], identify the smallest observation that makes [question] interesting. Show me where to look, what to compare and how the instrument could fool me. Try a direct result, a concrete puzzle and a consequence as headlines. Pick the one the evidence and body can pay off. Return the draft in Physics blog blocks, a separate claim ledger, and one reason an editor might hold the piece. Aim for one discovery the reader can make. Cut anything that merely announces wonder.

Choose the route that fits. A failed prediction makes a good opening for a hands-on story. A news lead can give the result immediately, then reconstruct how anyone could know it. A history piece can turn on a choice that made sense with the evidence available then. Don't march every story through identical headings or finish with a generic call for more research. Stop at a changed prediction, an unresolved discrepancy or the next discriminating measurement.

## Report before composing

- Read the current database copy before editing. Files in docs/blog-launch are historical. See docs/blog.md for publishing and permissions.
- For each consequential claim write down the primary URL, version/date, figure or page, observable, units, comparison, interval, uncertainty and what is inferred. Seek a separate check. Distinguish an independent dataset from a second account of the same experiment. Check errata, later versions and credible competing evidence. Label any gap.
- Name the instrument's output before translating it. A missing line constrains flux. Converting that to abundance needs a model. Give the best rival explanation a fair test. Which observation weakens it? What would change the verdict? Separate a group pattern from an individual event.
- Read the headline and caption alone. Keep the scope of the comparison and words like “could” wherever dropping them changes the claim. Verify every quotation against its record. Cite reporting accurately. Never invent dialogue, an interview, an eyewitness detail or first-person experience.
- Check the actual scene in lib/ask/scene-meta.generated.ts and its component. Identify a reachable control value, what stays fixed and a visible result. Invite a prediction before the change. Label schematic scales and analogies. Skip a scene that doesn't do useful work. An equation belongs when the reader can use it to settle something. Define symbols, units and approximation, and check one number independently.

## Edit by ear, then by evidence

Original examples of the move, unrelated to the evaluation set.

- “A remarkable mystery emerged from the data.” → “The second microphone heard the clap first. Which microphone did you measure the distance from?” This works only if the timing and geometry are documented.
- “The experiment proves there is no friction.” → “Over ten laps the cart lost less speed than the camera could resolve.” Give the actual resolution if known.
- “As we have seen, refraction is everywhere.” → “Move your eye back to the mark on the glass. Does the coin disappear again?” Use only if the reader really has that setup.

Cut stock suspense, vague superlatives, habitual rhetorical questions and rehearsed three-part endings. Put the facts back beside the edited copy. Recheck every number, negative, quantifier and attribution. Use third-party pieces for craft analysis only. Write in our own voice.

## Delivery and scoring

Use lib/content/blocks.ts, lib/blog/validate.ts and lib/blog/publish-checks.ts. Return Block[] for replacements with explicit boundaries. A complete new post uses the PostInput shape. Run parsePostInput and runPublishChecks, report failures and never invent a cover, author or source to pass. Keep work for review unless publication is explicitly requested. Preserve slug, shared fields and confirmation gates. English first, Hebrew by hand.

Blind the headline and opening together with a baseline, randomly switch sides, and give the reviewer the same evidence sheet for both. Score each 1–5. A 1 fails the criterion, 3 is serviceable and 5 earns its place.

| Criterion | What earns a 5 |
|---|---|
| Accuracy | Every claim, unit and population matches the evidence |
| Headline specificity | Names the concrete finding or a question the story answers |
| Narrative interest | A detail changes the reader's expectation or invites a test |
| Clarity | A newcomer can explain the comparison aloud |
| Uncertainty | Distinguishes observation, inference and limits in ordinary language |

Record a preference and the sentence that decided it before unblinding. A factual error or unsupported certainty blocks release regardless of the total. Keep a human editor responsible for selection. Use fresh topics withheld from prompt development to judge changes.
