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


## KM01 answer-key audit (v40)
- Reopened the original KM01 DOCX and compared variant 1 with the generated key.
- Corrected 10 mismatches in variant 1: Q2 D, Q9 C, Q17 C, Q19 D, Q22 D, Q23 B, Q30 B, Q32 B, Q33 E, Q37 E.
- These are independently reasoned study suggestions, not a teacher-provided official key. Remaining variants still require audit.


## Variant 2 answer-key review (v41)
- Reviewed all 40 questions and their A–E choices in variant 2.
- Replaced the prior heuristic answer choices with subject-matter answers and concise explanations.
- All 40 entries are marked as model-suggested, not teacher-confirmed.
- Note: questions/options originate from the supplied KM01 document; the document does not provide an official answer key.


## Variant 3 answer-key audit (v42)
- Rechecked all 40 questions against the original KM01 Word document and each A–E option.
- Replaced the previous automatically guessed key for variant 3 with a manually reasoned key and question-specific explanations.
- Variant 3 is still a model-prepared study key, not an instructor-approved official answer key.
- Variants 1 and 2 retain the corrections from earlier versions; variants 4–9 still require audit.
- JavaScript syntax, JSON integrity, and archive integrity checks are performed for this release; a full Vite browser deployment test is not claimed.
