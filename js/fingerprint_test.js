import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import fingerprint from './fingerprint.js';

describe('Fingerprint', () => {
  const positiveExamples = [
    ['', ''],
    ['act', 'cat'],
    ['Act', 'CAT'],
    ['ceeeehhsss', 'cheese'],
  ];

  for (const example of positiveExamples) {
    it(`${example[0]} includes ${example[1]}`, () => {
      const one = fingerprint(example[0]);
      const two = fingerprint(example[1]);
      assert((one | two) === one);
    });
  }

  const negativeExamples = [
    ['act', 'cab'],
    ['act', 'tact'],
    ['cehs', 'cheese'],
  ];

  for (const example of negativeExamples) {
    it(`${example[0]} does not include ${example[1]}`, () => {
      const one = fingerprint(example[0]);
      const two = fingerprint(example[1]);
      assert((one | two) !== one);
    });
  }
});
