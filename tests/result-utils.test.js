import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateResults, gradeFor } from '../result-utils.js';

const questions = Array.from({ length: 40 }, (_, i) => ({ id: i + 1 }));
const keys = questions.map(q => ({ id: q.id, status: 'verified', accepted: [`answer-${q.id}`] }));

test('exam score uses 2.5 points per correct answer without rounding up', () => {
  const answers = Object.fromEntries(questions.map(q => [q.id, `answer-${q.id}`]));
  answers[40] = 'wrong';
  const result = calculateResults(questions, answers, keys, 'exam');
  assert.equal(result.correct, 39);
  assert.equal(result.wrong, 1);
  assert.equal(result.score, 97.5);
  assert.equal(result.grade, 'A');
});

test('unanswered verified questions are not counted as wrong', () => {
  const result = calculateResults(questions.slice(0, 2), { 1: 'answer-1' }, keys, 'exam');
  assert.equal(result.correct, 1);
  assert.equal(result.wrong, 0);
  assert.equal(result.answered, 1);
  assert.equal(result.unanswered, 1);
  assert.equal(result.score, 2.5);
});

test('unverified questions are excluded from automatic scoring and withhold grade', () => {
  const mixedKeys = [keys[0], { id: 2, status: 'review', accepted: ['answer-2'] }];
  const result = calculateResults(questions.slice(0, 2), { 1: 'answer-1', 2: 'answer-2' }, mixedKeys, 'exam');
  assert.equal(result.correct, 1);
  assert.equal(result.ungraded, 1);
  assert.equal(result.score, 2.5);
  assert.equal(result.grade, null);
});

test('practice score is a percentage of assessed questions', () => {
  const result = calculateResults(questions.slice(0, 4), {
    1: 'answer-1', 2: 'wrong', 3: '', 4: 'answer-4'
  }, keys.slice(0, 4), 'practice');
  assert.equal(result.correct, 2);
  assert.equal(result.wrong, 1);
  assert.equal(result.score, 50);
});

test('grade boundaries match the original grading scale', () => {
  assert.equal(gradeFor(95), 'A');
  assert.equal(gradeFor(94.9), 'A−');
  assert.equal(gradeFor(90), 'A−');
  assert.equal(gradeFor(50), 'D');
  assert.equal(gradeFor(24), 'F');
});

test('KM02 fixed variant uses exam scoring at 2.5 points per correct answer', () => {
  const result = calculateResults(questions.slice(0, 4), {
    1: 'answer-1', 2: 'answer-2', 3: 'wrong', 4: ''
  }, keys.slice(0, 4), 'variant');
  assert.equal(result.correct, 2);
  assert.equal(result.wrong, 1);
  assert.equal(result.score, 5);
});
