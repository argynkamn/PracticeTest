export function gradeFor(score) {
  if (score >= 95) return 'A';
  if (score >= 90) return 'A−';
  if (score >= 85) return 'B+';
  if (score >= 80) return 'B';
  if (score >= 75) return 'B−';
  if (score >= 70) return 'C+';
  if (score >= 65) return 'C';
  if (score >= 60) return 'C−';
  if (score >= 55) return 'D+';
  if (score >= 50) return 'D';
  if (score >= 25) return 'F+';
  return 'F';
}

export function calculateResults(items, answers, answerKeys, mode = 'practice') {
  const keysById = new Map(answerKeys.map(key => [key.id, key]));
  let correct = 0;
  let wrong = 0;
  let ungraded = 0;

  for (const question of items) {
    const key = keysById.get(question.id);
    const answer = String(answers[question.id] ?? '');
    if (!key || key.status !== 'verified' || !Array.isArray(key.accepted) || key.accepted.length === 0) {
      ungraded++;
      continue;
    }
    if (answer.trim() && key.accepted.some(expected => normalizeAnswer(expected) === normalizeAnswer(answer))) {
      correct++;
    } else if (answer.trim()) {
      wrong++;
    }
  }

  const answered = items.filter(question => String(answers[question.id] ?? '').trim()).length;
  const unanswered = items.length - answered;
  const assessed = items.length - ungraded;
  const score = ['exam', 'variant'].includes(mode) ? correct * 2.5 : assessed ? Math.round(correct / assessed * 100) : 0;

  return {
    correct, wrong, ungraded, answered, unanswered, assessed, score,
    grade: ungraded === 0 ? gradeFor(score) : null,
  };
}

function normalizeAnswer(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[\u00a0\u2007\u202f]/g, ' ')
    .replace(/[«»‘’'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
