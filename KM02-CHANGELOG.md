# KM02 update

- KM02 is now a standalone page with the same variant-first flow as KM01.
- Removed practice, topic selection, question catalog, mistake review, and old exam flows from the KM02 interface.
- Added 9 variants with 40 questions each, A–D multiple-choice options, immediate green/red answer feedback, and result review.
- The source DOCX contains 357 non-empty questions; to meet the requested 9 × 40 format, the last variant repeats source questions 1–3 in its final three slots. No new question text was invented.
- Two items with unverified choice keys are saved but excluded from automatic scoring.


## v8 full answer audit
- Reconciled 49 incorrect answer-letter selections with the canonical answer records.
- Clarified ambiguous items and verified formerly ungraded items 168 and 247.
- Regenerated choice-options.json and added an answer-alignment regression test.
- KM01 files were not modified.


## v9 content corrections
- Corrected the four questions with no valid answer and all identified multiple-correct-answer ambiguities.
- Fixed SQL reserved-word usage and algorithm property terminology.
- Synchronized repeated question instances and all KM02 answer banks.
- KM01 files remain unchanged.
