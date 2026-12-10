# QA report — Practice Test KM01 + KM02

## Checks passed
- `src.js` and `km01.js` pass `node --check`.
- Existing KM02 Node test suite: 19/19 passed.
- KM01 source extraction: 9 variants, 40 questions per variant (360 total).
- Every extracted KM01 question has a question statement and exactly five options (A–E).
- KM02 data files retained: 357 questions, 357 answer-key entries, 357 choice-option entries.

## Known limitation
The KM01 source DOCX contains answer choices but does not mark the correct choices. KM01 therefore does not grade or claim a correct answer; it records selections and displays them in the attempt summary. Add an approved answer key before enabling automatic grading.

## Not yet verified
A Vite production build and full browser end-to-end test were not completed in this environment because `npm install` timed out. Vercel should install dependencies and build using the repository's existing Vite configuration.


## v37 visual fix
- Added an explicit stylesheet link to both HTML entry points (`index.html` and `km01.html`) so the shared design is included for both Vite multi-page outputs.
- Vite production build could not be run in this environment because npm dependency installation timed out; verify the Vercel deployment after pushing.

## KM01 answer checking update
- Added per-question answer confirmation and immediate explanation for all 360 questions.
- Candidate key count: 360; higher-confidence suggestions: 119; review-required: 241.
- Keys are model-generated from the supplied A–E choices, not official teacher answers. Low-confidence items are explicitly flagged and excluded from the score.
