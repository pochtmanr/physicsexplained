# A physics story the reader can check

The most useful unit of a Physics.explained article is the moment a reader can point at the same thing the scientist measured. A coloured stripe can be a prediction drawn over data. A pair of arrows can cancel and still favour a direction. A clock can lose a measurable effect when you average all its pixels. Let the reader catch one of these distinctions in the act.

Use [the project skill](../../.agents/skills/physics-journalism/SKILL.md) with a reporting question and evidence. See [the nine headline choices and science checks](headlines.md). Only the headlines and corresponding search titles have been edited in the database.

## Six pieces studied for craft

These are writing examples. Use the actual papers and instrument records to establish results.

| Publication and piece | Byline and date | Decision to borrow |
|---|---|---|
| Physics World · [The secret of the synchronized pendulums](https://physicsworld.com/a/the-secret-of-the-synchronized-pendulums/) | Jonatan Pena Ramirez and Henk Nijmeijer, 21 January 2020 | Explain why anyone wanted two clocks on a ship in the first place. A backup should be independent, which makes the behaviour of linked clocks consequential. |
| Quanta · [Astronomers Say They Have Spotted the Universe’s First Stars](https://www.quantamagazine.org/astronomers-say-they-have-spotted-the-universes-first-stars-20230130/) | Jonathan O’Callaghan, 30 January 2023 | Place the helium emission in surrounding gas and recount a previous candidate undermined by oxygen evidence. A rival explanation gets real evidence. The headline is more conclusive than I’d choose for Hebe. |
| Quanta · [In LHC’s Shadow, America’s Collider Awakens](https://www.quantamagazine.org/rhic-relativistic-heavy-ion-collider-photos-20150306/) | Natalie Wolchover, 6 March 2015 | Move from the scale of the STAR detector to the event on a monitor. Let the reader distinguish the hardware, the display and the inferred fluid. RHIC used gold in this example. |
| The Open Notebook · [Four Editors Give Tips on Writing Headlines](https://www.theopennotebook.com/2014/09/09/writing-headlines/) | Tiên Nguyễn, 9 September 2014 | Try the most memorable line from inside the article, then vary the verb. “Detected”, “favours” and “confirmed” make three different promises. Compare their accuracy before comparing appeal. |
| Science in School · [A fresh look at light](https://scienceinschool.org/article/2007/spectrometer/) | Mark Tiele Westra, 9 March 2007 | The cereal-box and CD experiment compares two ostensibly white lamps. The difference between their spectra gives the theory a job. A caption even flags a camera artefact. |
| APS Physics · [Satellite Mishap Provides Chance for Relativity Test](https://physics.aps.org/articles/v11/s139) | Matteo Rini, 4 December 2018 | The wrong orbit supplies the height variation the experiment needs. State the engineering problem first so the reader can work out the experimental opportunity. |

## A small workflow

1. Produce a claim ledger and three angles. Hold stories for which the result, rival explanation or source trail is too weak. No posting quota.
2. Draft in the editor's blocks. Compare the headline to the strongest sentence the results support. Use the existing parser and publish checklist. Give a human editor both the copy and the sources.
3. Read one last time for unnecessary ceremony. [Humanizer](https://github.com/blader/humanizer) identifies recurring filler and permits leaving good writing alone. Use that idea manually. A general rewrite can quietly remove an upper limit or put invented experience in a reporter’s mouth.
4. Save the approved diff. If a repeatable error emerges, [Vale](https://docs.vale.sh/) can warn on a specific phrase in prose extracted from blocks, excluding quotes, links and TeX. Don't enforce nuance with a blacklist. If there are multiple prompts and enough cases, [Promptfoo](https://www.promptfoo.dev/docs/configuration/expected-outputs/) can compare versions with deterministic checks on numbers, links and block validity. A model judge cannot certify scientific truth or decide whether a story is worth running.

None of these three tools was installed. Start with the skill, existing checks and a blind desk read.

## Review copy and blind read

[Three replacements](openings.json) each cover **only the two paragraphs before section 1**. Read the transition into the existing section before approving. The ALICE handoff to the current body repeats the almond example. A full edit should decide whether to keep the original visual lead or shorten that later example. Reintroduce the date in the news body if an opening containing it is replaced. Do not silently drop reporting dates.

[Inside a single atomic clock](clock.json) is a new, unpublished explainer. The editor parser accepts it. The cover is deliberately empty pending artwork and credit review. Keep it out of the news feed. The headline and introduction were tightened after scoring.

- [Bothwell et al., Nature](https://www.nature.com/articles/s41586-021-04349-7) reports a gradient consistent with gravitational redshift. [The manuscript](https://arxiv.org/pdf/2109.12238), figure 3 and the systematic-shift analysis, supplies 14 measurements in ten days, density and magnetic corrections and a signed slope of −9.8(2.3) × 10⁻²⁰ per mm in the paper’s coordinates. The draft states the magnitude going upward. It avoids substituting the 7.6 × 10⁻²¹ comparison uncertainty for the signal. The two-region estimate in figure 4 is a separate analysis.
- [NIST’s account](https://www.nist.gov/news-events/news/2022/02/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale) supplies the approximate atom count and lab context. It describes the same work. A separate numerical check gives 9.81 × 0.001 / 299792458² ≈ 1.09 × 10⁻¹⁹. A fractional shift is dimensionless.
- The [tower figure](../../components/physics/gravitational-redshift/mossbauer-resonance-scene.tsx) illustrates a different experiment. Its slider advances by 0.05 μm/s, so +0.75 is the nearest setting to gh/c ≈ 0.736 μm/s. The figure exaggerates resolution. It does not show the JILA dataset.

An independent AI reviewer received [four unlabelled pairs](blind.md) with the same science facts for both sides, no provenance and no answer key. Each pair combined a title with two paragraphs. The first three baselines were live originals, the fourth a newly written straight summary. Scores were frozen before revealing the order. The assessment measures the package, so it cannot isolate the effect of the headline. It is a small pilot with one reviewer, not evidence of reader preference.

| Pair and version | Accuracy | Specificity | Interest | Clarity | Uncertainty |
|---|---:|---:|---:|---:|---:|
| 1A ALICE revision | 4 | 4 | 5 | 4 | 4 |
| 1B baseline | 4 | 3 | 4 | 5 | 3 |
| 2A Hebe baseline | 3 | 3 | 4 | 4 | 3 |
| 2B revision | 5 | 5 | 5 | 5 | 5 |
| 3A swing revision | 5 | 5 | 5 | 4 | 5 |
| 3B baseline | 5 | 2 | 4 | 5 | 5 |
| 4A clock baseline | 5 | 4 | 2 | 4 | 5 |
| 4B revision | 4 | 5 | 5 | 4 | 4 |

The reviewer picked 1A, 2B, 3A and 4B. Two revisions lost clarity and the clock analogy lost accuracy. The working drafts now specify a fixed page for the arrows, a full round trip for the swing and a series of images for the clock. The Hebe draft distinguishes the computed line position from the detection. These later changes have not been rescored. The next editor should judge them against the complete articles.

## Holdout and learning

Reserve [these briefs](holdout.md) for a later evaluation. Keep related stories and language versions in the same split. Never include a test case in prompt examples or fit decisions. Retire a case once its results influence revisions.

For each human-approved edit keep the assignment, dated source ledger, original and approved blocks, editor rationale, prompt and model versions, rights basis, approval date and any correction history. Collect only our own explicitly cleared writing or material with training rights. Exclude reader comments, third-party stories, private editor data and unapproved drafts. A publication licence alone may not include training.

A skill changes instructions at inference time. Actual fine-tuning changes model weights and might make good comparison choices and concise explanations more consistent. It cannot supply fresh observations, verify papers or replace reporting. Once enough varied cleared cases exist, compare the same base model with the skill against a trained variant on unseen beats with identical evidence. Randomize order, have two human editors score independently, adjudicate disagreements and record preference, factual corrections, dropped caveats and editing minutes. Track paired results with uncertainty by story type. Reject regressions in accuracy or calibration even if the prose is faster to edit. No training or uploads were performed.
