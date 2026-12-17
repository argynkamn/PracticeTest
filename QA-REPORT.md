# QA report — Practice Test KM01 / KM02

## KM02 updates
- Added a dedicated “Нұсқалармен тапсыру” entry on the KM02 home screen.
- Added nine fixed variants sourced in document order from the KM02 2026–2027 exam DOCX.
- Each variant starts a 40-minute timed attempt, with a countdown, saved progress, and exam-style scoring (2.5 points per correct answer).
- Removed the “Қателермен жұмыс” home-screen tile and the repeat-mistakes action from the result screen.
- Preserved practice mode and the full question bank.

## Source limitation
The KM02 source DOCX contains 360 numbered question slots, of which 3 are blank. The application therefore contains 357 actual questions. The nine variants preserve the source's 40-slot boundaries and contain 40, 39, 40, 40, 40, 40, 40, 40, and 38 actual questions respectively. No missing question text was invented.

## Automated checks
- `node --check src.js` — passed.
- `node --check result-utils.js` — passed.
- `node --test` — passed (21 tests).
- `npm run build` — not run successfully because Vite is not installed in this runtime (`vite: not found`).

## Answer-key note
Answer keys and generated multiple-choice options retain their existing statuses. This update does not represent an instructor-approved official answer key.
