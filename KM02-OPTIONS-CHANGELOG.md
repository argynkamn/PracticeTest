# KM02 option quality update — v6

- Updated 58 KM02 source-question option sets to remove obvious unrelated fillers and use alternatives from the same topic or API family.
- Kept the correct answer letter in its existing position and synchronized repeated source questions across all nine variants.
- KM02 remains 9 variants × 40 questions. No new question stems were added.
- KM01 files were preserved byte-for-byte from the preceding archive: `km01-variants.json`, `km01-answer-key.json`, `km01.js`, and `km01.html`.
- Existing practice flow continues to reveal the correct answer and explanation only after the user clicks **Жауапты тексеру**.

## Validation

- `npm test`: 21 tests passed.
- ZIP integrity: verified with `unzip -t`.
- Vite production build was not run: Vite is not installed in this runtime (`vite: not found`). Run `npm install` before `npm run build` locally.

Note: this update improves the identified weak option sets; it is not an official validation of the answer key against an instructor-provided key.

- 1-нұсқа, 18-сұрақ: жауаптар функция атауларынан функция әрекеттерінің параллель сипаттамаларына ауыстырылды.
- 1-нұсқа, 25-сұрақ: позициялық параметр туралы сұрақ нақтыланды; `?` дұрыс жауап ретінде белгіленді, `:name` атаулы параметрден ажыратылды.
