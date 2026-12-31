import fingerprint from './fingerprint.js'

export default class Dictionary {
  #index = {};

  constructor(words) {
    // Indexing by fingerprint doesn't help much: in our word list, there are
    // 135,042 distinct words with 117,881 distinct fingerprints.
    for (const word of words) {
      this.#index[word] = fingerprint(word);
    }
  }

  lookup(letters) {
    return Array.from(lookup(fingerprint(letters), this.#index));
  }
}

function* lookup(fingerprint, index) {
  for (const [word, wordFingerprint] of Object.entries(index)) {
    if ((fingerprint | wordFingerprint) === fingerprint) {
      yield word;
    }
  }
}
