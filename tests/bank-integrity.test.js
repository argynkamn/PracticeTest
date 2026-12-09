import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const questions = JSON.parse(readFileSync(new URL('../public/questions.json', import.meta.url), 'utf8'));
const keys = JSON.parse(readFileSync(new URL('../public/answer-key.json', import.meta.url), 'utf8'));

test('question bank has 357 non-empty unique questions', () => {
  assert.equal(questions.length, 357);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(Number.isInteger(q.id));
    assert.ok(typeof q.text === 'string' && q.text.trim());
    assert.ok(typeof q.topic === 'string' && q.topic.trim());
  }
});

test('answer keys match every question ID exactly once', () => {
  assert.equal(keys.length, questions.length);
  assert.equal(new Set(keys.map(k => k.id)).size, keys.length);
  assert.deepEqual(keys.map(k => k.id).sort((a,b) => a-b), questions.map(q => q.id).sort((a,b) => a-b));
});

test('answer key statuses and accepted answers are structurally valid', () => {
  const allowed = new Set(['verified', 'review', 'needs_review']);
  for (const key of keys) {
    assert.ok(allowed.has(key.status), `Unexpected status for question ${key.id}`);
    assert.ok(Array.isArray(key.accepted));
    if (key.status === 'verified') assert.ok(key.accepted.length > 0, `Verified key ${key.id} has no accepted answer`);
  }
});
