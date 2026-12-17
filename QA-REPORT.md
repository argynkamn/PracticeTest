# QA report — KM02 v9

- Preserved 9 variants × 40 question slots (360 slots); the source bank has 357 unique questions and repeats source questions 1–3 in the final three slots of variant 9.
- Reconciled every scored choice against the canonical accepted-answer bank; all 357 source questions have exactly one matching correct option.
- Fixed all specifically documented content defects: four questions with no valid answer, thirteen questions with duplicate/equivalent correct choices, the reserved SQL identifier, and two algorithm-termination terminology items.
- Updated all repeated appearances of each corrected source question consistently across variants.
- Synchronized `km02-variants.json`, `questions.json`, `answer-key.json`, and `choice-options.json`.
- Added clear explanations for corrected high-risk questions.
- KM01 files are preserved byte-for-byte from v8: `km01.js`, `km01.html`, `km01-variants.json`, `km01-answer-key.json`.
- This is a technical and content QA pass based on the supplied error report and canonical answer records. Instructor-specific terminology should still be confirmed where course materials use a different translation.

- Cross-checked all 47 answer-letter corrections listed in the supplied audit report; fixed the remaining Variant 2, Question 36 mismatch (`currentIndex()` is A, not D).
