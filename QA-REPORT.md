# QA audit — Practice Test KM02 v34

## Fix in this release
- Fixed the catalog question row layout. The previous CSS used a pseudo-element as a grid item before the question number and text; this could cause the number/toggle to overlap and force the question text into a very narrow column (as in the supplied screenshot).
- Replaced the pseudo-element toggle with an explicit toggle element and a three-column grid: toggle, question number, question content.
- Added `min-width: 0`, `minmax(0, 1fr)`, and safe wrapping so long code/questions do not squeeze the content column.

## Project audit
- 357 non-empty question records, unique IDs.
- 357 answer-key records, matching the question IDs exactly.
- 357 A–D option records, each with four distinct non-empty options.
- 355 items currently marked for automatic scoring; questions 168 and 247 remain ungraded pending review.
- All answer keys and generated A–D distractors are model-prepared, not an official instructor answer sheet. Structural tests do not prove factual correctness of every key/distractor; teacher review is still recommended before a real exam.
- UI language is Kazakh; the question bank retains its source wording.

## Checks run
- `node --check src.js`: passed.
- `npm test`: 19/19 passed.
- ZIP integrity: passed.
- `npm run build`: not run successfully in this container because Vite is not installed (`vite: not found`). Vercel previously built v33 successfully; v34 should be pushed and checked in Vercel Deployments.
- Full browser end-to-end test: not performed in this environment.
