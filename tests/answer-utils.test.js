import test from 'node:test';
import assert from 'node:assert/strict';
import { norm, sampleWithoutReplacement } from '../answer-utils.js';

test('ignores letter case and repeated whitespace', () => {
  assert.equal(norm('  Hello   WORLD '), norm('hello world'));
});

test('normalizes ё to е', () => {
  assert.equal(norm('всё'), norm('все'));
});

test('normalizes compatibility characters', () => {
  assert.equal(norm('ＡＢＣ'), norm('ABC'));
});

test('preserves meaningful punctuation and operators', () => {
  assert.notEqual(norm('a,b'), norm('ab'));
  assert.notEqual(norm('3.14'), norm('314'));
  assert.notEqual(norm('x+y'), norm('xy'));
  assert.notEqual(norm('a:b'), norm('ab'));
});


test('samples the requested number of unique items', () => {
  const result = sampleWithoutReplacement([1, 2, 3, 4, 5], 4, () => 0.5);
  assert.equal(result.length, 4);
  assert.equal(new Set(result).size, 4);
});

test('does not mutate the source bank', () => {
  const source = ['a', 'b', 'c'];
  sampleWithoutReplacement(source, 2, () => 0.25);
  assert.deepEqual(source, ['a', 'b', 'c']);
});

test('clamps sample size to the available items', () => {
  assert.equal(sampleWithoutReplacement([1, 2], 10).length, 2);
  assert.equal(sampleWithoutReplacement([1, 2], -3).length, 0);
});
