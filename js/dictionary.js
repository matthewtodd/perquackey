import fingerprint from './fingerprint.js'

export default class Dictionary {
  #fingerprints = {};

  constructor(words) {
    // Indexing by fingerprint doesn't help much: in our word list, there are
    // 135,042 distinct words with 117,881 distinct fingerprints.
    words.forEach(word => this.#fingerprints[word] = fingerprint(word));
  }

  lookup(letters) {
    const mask = fingerprint(letters);

    // TODO explore generator functions?
    return Object.entries(this.#fingerprints)
      .filter(([_, b]) => (mask | b) === mask)
      .map(([a, _]) => a);
  }
}
