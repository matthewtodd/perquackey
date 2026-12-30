import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Dictionary from './dictionary.js'

describe('Dictionary', () => {
  describe('lookup', () => {
    const dictionary = Dictionary.build([
      'act',
      'bat',
      'cab',
      'cat',
      'tab',
    ]);

    it('is empty with empty letters', () => {
      assert.deepEqual(dictionary.lookup(''), [])
    })

    it('returns words that can be spelled with the given letters', () => {
      assert.deepEqual(dictionary.lookup('act'), ['act', 'cat'])
    })
  });

  describe('roundtrip', () => {
    it('foo', () => {
      const d = Dictionary.build(['act']);

      const s = JSON.stringify(d);
      const r = new Dictionary(JSON.parse(s));

      assert.deepEqual(r, d);
    });
  });
});
